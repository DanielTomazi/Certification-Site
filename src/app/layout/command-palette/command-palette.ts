import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  computed,
  effect,
  inject,
  signal,
  untracked,
  viewChild,
} from '@angular/core';
import { Router } from '@angular/router';
import { Course, TrackSummary } from '../../core/models/catalog.models';
import { CatalogService } from '../../core/services/catalog.service';
import { ShareService } from '../../core/services/share.service';
import { ThemeService } from '../../core/services/theme.service';
import { UiService } from '../../core/services/ui.service';
import { formatDate, formatMonthYear } from '../../core/utils/format';
import { fuzzyMatch } from '../../core/utils/text';
import { Highlight } from '../../shared/components/highlight/highlight';
import { Icon } from '../../shared/components/icon/icon';
import { IconName } from '../../shared/components/icon/icons';
import { TechBadge } from '../../shared/components/tech-badge/tech-badge';

type Group = 'Páginas' | 'Ações' | 'Trilhas' | 'Cursos';

interface PaletteItem {
  id: string;
  group: Group;
  label: string;
  hint: string;
  icon?: IconName;
  course?: Course;
  track?: TrackSummary;
  shortcut?: string;
  run: () => void;
}

interface RankedItem extends PaletteItem {
  indices: number[];
  score: number;
}

const GROUP_ORDER: Group[] = ['Páginas', 'Ações', 'Trilhas', 'Cursos'];

@Component({
  selector: 'app-command-palette',
  imports: [Icon, TechBadge, Highlight],
  templateUrl: './command-palette.html',
  styleUrl: './command-palette.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CommandPalette {
  protected readonly ui = inject(UiService);
  protected readonly catalog = inject(CatalogService);
  private readonly router = inject(Router);
  private readonly theme = inject(ThemeService);
  private readonly share = inject(ShareService);

  private readonly input = viewChild<ElementRef<HTMLInputElement>>('input');
  private readonly listEl = viewChild<ElementRef<HTMLElement>>('list');

  protected readonly query = signal('');
  protected readonly activeIndex = signal(0);
  private lastFocused: HTMLElement | null = null;

  protected readonly fmtDate = formatDate;
  protected readonly fmtMonth = formatMonthYear;

  private readonly items: PaletteItem[] = [
    ...[
      { path: '/', label: 'Início', icon: 'home' as const, hint: 'Visão geral do portfólio', key: 'G H' },
      { path: '/trilhas', label: 'Trilhas', icon: 'route' as const, hint: 'Trilhas de aprendizagem concluídas', key: 'G T' },
      { path: '/cursos', label: 'Cursos', icon: 'book' as const, hint: 'Todos os cursos com filtros', key: 'G C' },
      { path: '/jornada', label: 'Jornada', icon: 'chart' as const, hint: 'Linha do tempo e estatísticas', key: 'G J' },
    ].map<PaletteItem>((p) => ({
      id: `page:${p.path}`,
      group: 'Páginas',
      label: p.label,
      hint: p.hint,
      icon: p.icon,
      shortcut: p.key,
      run: () => this.router.navigateByUrl(p.path),
    })),
    {
      id: 'action:theme',
      group: 'Ações',
      label: 'Alternar tema claro/escuro',
      hint: 'Muda a aparência do site',
      icon: 'sun',
      shortcut: 'T',
      run: () => this.theme.toggle(),
    },
    {
      id: 'action:copy',
      group: 'Ações',
      label: 'Copiar link desta página',
      hint: 'Compartilhe a visualização atual',
      icon: 'link',
      run: () => this.share.copyLink(),
    },
    {
      id: 'action:csv',
      group: 'Ações',
      label: 'Exportar cursos em CSV',
      hint: 'Planilha com todos os certificados',
      icon: 'download',
      run: () => this.share.exportCsv(),
    },
    {
      id: 'action:cert',
      group: 'Ações',
      label: 'Abrir certificado oficial',
      hint: `Verificação na ${this.catalog.profile.issuer}`,
      icon: 'shield',
      run: () => window.open(this.catalog.profile.certificateUrl, '_blank', 'noopener'),
    },
    {
      id: 'action:shortcuts',
      group: 'Ações',
      label: 'Ver atalhos de teclado',
      hint: 'Navegue sem tirar as mãos do teclado',
      icon: 'keyboard',
      shortcut: '?',
      run: () => this.ui.openShortcuts(),
    },
    ...this.catalog.tracks.map<PaletteItem>((t) => ({
      id: `track:${t.id}`,
      group: 'Trilhas',
      label: t.name,
      hint: `${t.courses.length} cursos · ${t.hours}h`,
      track: t,
      run: () => this.router.navigate(['/trilhas', t.id]),
    })),
    ...this.catalog.chronological
      .slice()
      .reverse()
      .map<PaletteItem>((c) => ({
        id: `course:${c.slug}`,
        group: 'Cursos',
        label: c.title,
        hint: `${this.catalog.tech[c.tech].label} · ${c.hours}h`,
        course: c,
        run: () => this.router.navigate(['/cursos', c.slug], { queryParamsHandling: 'preserve' }),
      })),
  ];

  /** Resultados ranqueados e agrupados. */
  protected readonly groups = computed(() => {
    const q = this.query().trim();
    const ranked: RankedItem[] = [];

    for (const item of this.items) {
      if (!q) {
        // Sem busca: páginas, ações, trilhas e os 5 cursos mais recentes
        if (item.group === 'Cursos' && ranked.filter((r) => r.group === 'Cursos').length >= 5) continue;
        ranked.push({ ...item, indices: [], score: 0 });
        continue;
      }
      const extra = item.course
        ? ` ${this.catalog.tech[item.course.tech].label} ${this.catalog.areas[item.course.area].label}`
        : '';
      const m = fuzzyMatch(q, item.label);
      const m2 = !m && extra ? fuzzyMatch(q, item.label + extra) : null;
      const best = m ?? m2;
      if (!best) continue;
      ranked.push({
        ...item,
        indices: m ? best.indices.filter((i) => i < item.label.length) : [],
        score: best.score - (m ? 0 : 50),
      });
    }

    return GROUP_ORDER.map((group) => ({
      group,
      items: ranked
        .filter((r) => r.group === group)
        .sort((a, b) => b.score - a.score)
        .slice(0, group === 'Cursos' ? 12 : 8),
    })).filter((g) => g.items.length);
  });

  protected readonly flat = computed(() => this.groups().flatMap((g) => g.items));
  protected readonly active = computed(() => this.flat()[this.activeIndex()]);
  protected readonly total = computed(() => this.flat().length);

  constructor() {
    // Abrir: guarda o foco anterior e foca o campo. Fechar: devolve o foco.
    effect(() => {
      const open = this.ui.paletteOpen();
      untracked(() => {
        if (open) {
          this.lastFocused = document.activeElement as HTMLElement | null;
          this.query.set('');
          this.activeIndex.set(0);
          document.body.classList.add('no-scroll');
          setTimeout(() => this.input()?.nativeElement.focus(), 20);
        } else {
          document.body.classList.remove('no-scroll');
          this.lastFocused?.focus?.();
        }
      });
    });

    effect(() => {
      this.query();
      untracked(() => this.activeIndex.set(0));
    });
  }

  protected flatIndex(item: RankedItem): number {
    return this.flat().indexOf(item);
  }

  protected onKeydown(e: KeyboardEvent): void {
    const total = this.total();
    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault();
        if (total) this.setActive((this.activeIndex() + 1) % total);
        break;
      case 'ArrowUp':
        e.preventDefault();
        if (total) this.setActive((this.activeIndex() - 1 + total) % total);
        break;
      case 'Home':
        if (e.ctrlKey) { e.preventDefault(); this.setActive(0); }
        break;
      case 'End':
        if (e.ctrlKey) { e.preventDefault(); this.setActive(total - 1); }
        break;
      case 'Enter':
        e.preventDefault();
        if (this.active()) this.execute(this.active()!);
        break;
      case 'Escape':
        e.preventDefault();
        this.ui.closePalette();
        break;
      case 'Tab':
        e.preventDefault(); // mantém o foco dentro da paleta
        break;
    }
  }

  protected setActive(i: number): void {
    this.activeIndex.set(i);
    queueMicrotask(() =>
      this.listEl()?.nativeElement.querySelector(`[data-index="${i}"]`)?.scrollIntoView({ block: 'nearest' }),
    );
  }

  protected execute(item: PaletteItem): void {
    const keepOpen = item.id === 'action:shortcuts';
    if (!keepOpen) this.ui.closePalette();
    // espera a paleta fechar para a navegação/ação acontecer de forma limpa
    setTimeout(() => item.run(), keepOpen ? 0 : 60);
  }
}
