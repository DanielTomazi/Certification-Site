import { ChangeDetectionStrategy, Component, computed, effect, inject, input, untracked } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { Router, RouterLink } from '@angular/router';
import { CatalogService } from '../../../core/services/catalog.service';
import { daysBetween, formatDate, formatMonthYear, parseIsoDate } from '../../../core/utils/format';
import { Icon } from '../../../shared/components/icon/icon';
import { TechBadge } from '../../../shared/components/tech-badge/tech-badge';
import { CountUp } from '../../../shared/directives/count-up';
import { Reveal } from '../../../shared/directives/reveal';

@Component({
  selector: 'app-track-detail-page',
  imports: [RouterLink, Icon, TechBadge, Reveal, CountUp],
  templateUrl: './track-detail-page.html',
  styleUrl: './track-detail-page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TrackDetailPage {
  protected readonly catalog = inject(CatalogService);
  private readonly router = inject(Router);
  private readonly title = inject(Title);

  /** Parâmetro de rota :id */
  readonly id = input.required<string>();

  protected readonly track = computed(() => this.catalog.track(this.id()));
  // lista de 0 ou 1 item: recria o conteúdo (e as animações) ao trocar de trilha
  protected readonly trackList = computed(() => (this.track() ? [this.track()!] : []));
  protected readonly color = computed(() => (this.track() ? this.catalog.tech[this.track()!.tech].color : ''));
  protected readonly fmt = formatDate;
  protected readonly fmtMonth = formatMonthYear;

  protected readonly days = computed(() => (this.track() ? daysBetween(this.track()!.start, this.track()!.end) : 0));

  /** Barras do cronograma (Gantt) em porcentagem do período da trilha. */
  protected readonly gantt = computed(() => {
    const t = this.track();
    if (!t) return { bars: [], ticks: [] };
    const t0 = parseIsoDate(t.start).getTime();
    const t1 = parseIsoDate(t.end).getTime() + 86_400_000;
    const span = t1 - t0;
    const bars = t.courses.map((c) => {
      const s = parseIsoDate(c.start).getTime();
      const e = parseIsoDate(c.end).getTime() + 86_400_000;
      const left = ((s - t0) / span) * 100;
      const width = Math.max(((e - s) / span) * 100, 2.5);
      return { course: c, left: Math.min(left, 100 - width), width };
    });
    // marcas de tempo: início, meio e fim
    const [start, mid, end] = [0, 0.5, 1].map((p) => ({
      p: p * 100,
      label: formatDate(new Date(t0 + span * p - (p === 1 ? 86_400_000 : 0))),
    }));
    // em trilhas curtas as datas se repetem: mostra cada data uma vez só
    const ticks = [start];
    if (mid.label !== start.label && mid.label !== end.label) ticks.push(mid);
    if (end.label !== start.label) ticks.push(end);
    return { bars, ticks };
  });

  protected readonly siblings = computed(() => {
    const list = this.catalog.tracks;
    const i = list.findIndex((t) => t.id === this.id());
    return { prev: list[(i - 1 + list.length) % list.length], next: list[(i + 1) % list.length] };
  });

  constructor() {
    effect(() => {
      const t = this.track();
      untracked(() => {
        if (!t) this.router.navigate(['/trilhas'], { replaceUrl: true });
        else this.title.setTitle(`${t.name} · Daniel Tomazi`);
      });
    });
  }
}
