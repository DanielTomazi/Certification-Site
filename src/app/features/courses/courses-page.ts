import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  computed,
  inject,
  signal,
} from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router, RouterOutlet } from '@angular/router';
import { map } from 'rxjs';
import { AreaId, Course, TechId, TrackId } from '../../core/models/catalog.models';
import { CatalogService } from '../../core/services/catalog.service';
import { ShareService } from '../../core/services/share.service';
import { normalize } from '../../core/utils/text';
import { CourseCard } from '../../shared/components/course-card/course-card';
import { Icon } from '../../shared/components/icon/icon';
import { TechBadge } from '../../shared/components/tech-badge/tech-badge';
import { Reveal } from '../../shared/directives/reveal';

type SortKey = 'recent' | 'oldest' | 'hours' | 'name';
type GroupKey = 'none' | 'year' | 'area';
type ViewKey = 'grid' | 'list';

interface Filters {
  q: string;
  area: AreaId | null;
  tech: TechId | null;
  track: TrackId | 'avulso' | null;
  year: number | null;
  sort: SortKey;
  group: GroupKey;
  view: ViewKey;
}

interface Token {
  key: keyof Filters;
  label: string;
}

const SORTS: Record<SortKey, (a: Course, b: Course) => number> = {
  recent: (a, b) => b.end.localeCompare(a.end) || a.title.localeCompare(b.title),
  oldest: (a, b) => a.end.localeCompare(b.end) || a.title.localeCompare(b.title),
  hours: (a, b) => b.hours - a.hours || b.end.localeCompare(a.end),
  name: (a, b) => a.title.localeCompare(b.title, 'pt-BR'),
};

@Component({
  selector: 'app-courses-page',
  imports: [RouterOutlet, CourseCard, Icon, TechBadge, Reveal],
  templateUrl: './courses-page.html',
  styleUrl: './courses-page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CoursesPage {
  protected readonly catalog = inject(CatalogService);
  protected readonly share = inject(ShareService);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);

  protected readonly sortOptions: { id: SortKey; label: string }[] = [
    { id: 'recent', label: 'Recentes' },
    { id: 'oldest', label: 'Antigos' },
    { id: 'hours', label: 'Mais horas' },
    { id: 'name', label: 'Nome (A a Z)' },
  ];
  protected readonly groupOptions: { id: GroupKey; label: string }[] = [
    { id: 'none', label: 'Sem agrupar' },
    { id: 'year', label: 'Por ano' },
    { id: 'area', label: 'Por área' },
  ];
  protected readonly yearsAvailable = this.catalog.years.map((y) => y.year);

  /** Estado dos filtros lido diretamente da URL (fonte da verdade). */
  protected readonly filters = toSignal(
    this.route.queryParamMap.pipe(
      map((p): Filters => {
        const year = Number(p.get('ano'));
        return {
          q: p.get('q') ?? '',
          area: (p.get('area') as AreaId) || null,
          tech: (p.get('tech') as TechId) || null,
          track: (p.get('trilha') as Filters['track']) || null,
          year: Number.isFinite(year) && year > 0 ? year : null,
          sort: (p.get('ordem') as SortKey) || 'recent',
          group: (p.get('agrupar') as GroupKey) || 'none',
          view: (p.get('modo') as ViewKey) || 'grid',
        };
      }),
    ),
    { requireSync: true },
  );

  /** Texto digitado (atualiza na hora); a URL é atualizada com atraso. */
  protected readonly searchText = signal(this.filters().q);
  protected readonly filtersOpen = signal(false);
  private searchTimer?: ReturnType<typeof setTimeout>;

  /** Cursos que passam em todos os filtros, menos o de área (para contar os chips). */
  private readonly baseFiltered = computed(() => {
    const f = this.filters();
    const q = normalize(this.searchText().trim());
    const terms = q.split(/\s+/).filter(Boolean);
    return this.catalog.courses.filter((c) => {
      if (f.tech && c.tech !== f.tech) return false;
      if (f.track === 'avulso' && c.track) return false;
      if (f.track && f.track !== 'avulso' && c.track !== f.track) return false;
      if (f.year && c.year !== f.year) return false;
      if (terms.length && !terms.every((t) => c.searchText.includes(t))) return false;
      return true;
    });
  });

  protected readonly results = computed(() => {
    const f = this.filters();
    const list = this.baseFiltered().filter((c) => !f.area || c.area === f.area);
    return list.sort(SORTS[f.sort] ?? SORTS.recent);
  });

  protected readonly resultHours = computed(() => this.results().reduce((s, c) => s + c.hours, 0));

  protected readonly areaChips = computed(() => {
    const base = this.baseFiltered();
    return Object.values(this.catalog.areas)
      .map((a) => ({ ...a, count: base.filter((c) => c.area === a.id).length }))
      .filter((a) => a.count > 0 || this.filters().area === a.id)
      .sort((a, b) => b.count - a.count);
  });

  protected readonly techOptions = this.catalog.byTech.map((t) => this.catalog.tech[t.id]);

  /** Resultados agrupados conforme a opção escolhida. */
  protected readonly groups = computed(() => {
    const f = this.filters();
    const list = this.results();
    if (f.group === 'none') return [{ key: 'all', label: '', hours: 0, items: list }];
    const keyOf = (c: Course) => (f.group === 'year' ? String(c.year) : c.area);
    const keys = [...new Set(list.map(keyOf))];
    if (f.group === 'year') keys.sort((a, b) => (f.sort === 'oldest' ? a.localeCompare(b) : b.localeCompare(a)));
    return keys.map((key) => {
      const items = list.filter((c) => keyOf(c) === key);
      return {
        key,
        label: f.group === 'year' ? key : this.catalog.areas[key as AreaId].label,
        hours: items.reduce((s, c) => s + c.hours, 0),
        items,
      };
    });
  });

  /** Filtros ativos, exibidos como etiquetas removíveis. */
  protected readonly tokens = computed<Token[]>(() => {
    const f = this.filters();
    const out: Token[] = [];
    if (f.q) out.push({ key: 'q', label: `“${f.q}”` });
    if (f.area) out.push({ key: 'area', label: this.catalog.areas[f.area]?.label ?? f.area });
    if (f.tech) out.push({ key: 'tech', label: this.catalog.tech[f.tech]?.label ?? f.tech });
    if (f.track) out.push({ key: 'track', label: f.track === 'avulso' ? 'Cursos avulsos' : (this.catalog.track(f.track)?.shortName ?? f.track) });
    if (f.year) out.push({ key: 'year', label: String(f.year) });
    return out;
  });

  protected readonly advancedCount = computed(() => {
    const f = this.filters();
    return [f.tech, f.track, f.year].filter(Boolean).length;
  });

  constructor() {
    inject(DestroyRef).onDestroy(() => clearTimeout(this.searchTimer));
  }

  protected onSearch(value: string): void {
    this.searchText.set(value);
    clearTimeout(this.searchTimer);
    this.searchTimer = setTimeout(() => this.update({ q: value.trim() || null }), 300);
  }

  protected setArea(area: AreaId | null): void {
    this.update({ area: this.filters().area === area ? null : area });
  }

  protected setTech(tech: TechId | null): void {
    this.update({ tech: this.filters().tech === tech ? null : tech });
  }

  protected setTrack(value: string): void {
    this.update({ trilha: value || null });
  }

  protected setYear(year: number | null): void {
    this.update({ ano: this.filters().year === year ? null : year });
  }

  protected setSort(value: string): void {
    this.update({ ordem: value === 'recent' ? null : value });
  }

  protected setGroup(value: GroupKey): void {
    this.update({ agrupar: value === 'none' ? null : value });
  }

  protected setView(view: ViewKey): void {
    this.update({ modo: view === 'grid' ? null : view });
  }

  protected removeToken(key: keyof Filters): void {
    const param: Record<string, string> = { q: 'q', area: 'area', tech: 'tech', track: 'trilha', year: 'ano' };
    if (key === 'q') this.searchText.set('');
    this.update({ [param[key]]: null });
  }

  protected clearAll(): void {
    this.searchText.set('');
    this.update({ q: null, area: null, tech: null, trilha: null, ano: null });
  }

  /** Atualiza os parâmetros de busca sem empilhar histórico. */
  private update(params: Record<string, string | number | null>): void {
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: params,
      queryParamsHandling: 'merge',
      replaceUrl: true,
      preserveFragment: true,
    });
  }
}
