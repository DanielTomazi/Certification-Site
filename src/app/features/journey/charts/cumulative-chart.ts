import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  afterNextRender,
  computed,
  inject,
  signal,
} from '@angular/core';
import { Router } from '@angular/router';
import { CatalogService, CumulativePoint } from '../../../core/services/catalog.service';
import { formatDate, monthShort, parseIsoDate } from '../../../core/utils/format';

const PAD = { top: 24, right: 20, bottom: 34, left: 44 };

/**
 * Gráfico de horas acumuladas (degraus), com mira que segue o cursor,
 * tooltip, marcos de trilhas concluídas e navegação por teclado.
 */
@Component({
  selector: 'app-cumulative-chart',
  templateUrl: './cumulative-chart.html',
  styleUrl: './charts.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'chart-host' },
})
export class CumulativeChart {
  protected readonly catalog = inject(CatalogService);
  private readonly router = inject(Router);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);

  protected readonly width = signal(800);
  protected readonly height = computed(() => (this.width() < 560 ? 240 : 320));
  protected readonly hover = signal<number | null>(null);
  protected readonly drawn = signal(false);

  private readonly points = this.catalog.cumulative;
  private readonly t0 = parseIsoDate(this.catalog.firstDate).getTime();
  private readonly t1 = parseIsoDate(this.catalog.lastDate).getTime();
  private readonly yMax = Math.ceil(this.catalog.totalHours / 100) * 100;

  protected readonly pad = PAD;

  private x = (t: number) => PAD.left + ((t - this.t0) / (this.t1 - this.t0)) * (this.width() - PAD.left - PAD.right);
  private y = (v: number) => PAD.top + (1 - v / this.yMax) * (this.height() - PAD.top - PAD.bottom);

  protected readonly geometry = computed(() => {
    this.width();
    this.height();
    const xy = this.points.map((p) => ({ x: this.x(p.date.getTime()), y: this.y(p.total), p }));
    let line = `M${PAD.left},${this.y(0)}`;
    for (const pt of xy) line += ` H${pt.x.toFixed(1)} V${pt.y.toFixed(1)}`;
    line += ` H${this.width() - PAD.right}`;
    const base = this.y(0);
    const area = `${line} V${base} H${PAD.left} Z`;

    const yTicks = Array.from({ length: this.yMax / 100 + 1 }, (_, i) => ({ v: i * 100, y: this.y(i * 100) }));

    const xTicks: { x: number; label: string; major: boolean }[] = [];
    const start = new Date(this.t0);
    const d = new Date(start.getFullYear(), start.getMonth() - (start.getMonth() % 3) + 3, 1);
    while (d.getTime() <= this.t1) {
      const major = d.getMonth() === 0;
      xTicks.push({ x: this.x(d.getTime()), label: major ? String(d.getFullYear()) : monthShort(d.getMonth()), major });
      d.setMonth(d.getMonth() + 3);
    }

    const milestones = this.catalog.tracks.map((t) => {
      const total = this.points.filter((p) => p.iso <= t.end).at(-1)!.total;
      return { x: this.x(parseIsoDate(t.end).getTime()), y: this.y(total), track: t };
    });

    return { xy, line, area, base, yTicks, xTicks, milestones };
  });

  protected readonly active = computed(() => {
    const i = this.hover();
    return i === null ? null : this.geometry().xy[i];
  });

  protected readonly tooltipLeft = computed(() => {
    const a = this.active();
    if (!a) return 0;
    return Math.min(Math.max(a.x, 110), this.width() - 110);
  });

  protected readonly fmt = formatDate;

  constructor() {
    afterNextRender(() => {
      const el = this.host.nativeElement;
      const ro = new ResizeObserver(([entry]) => this.width.set(Math.max(300, entry.contentRect.width)));
      ro.observe(el);
      const io = new IntersectionObserver(([e]) => {
        if (e.isIntersecting) {
          this.drawn.set(true);
          io.disconnect();
        }
      }, { threshold: 0.3 });
      io.observe(el);
      this.destroy.onDestroy(() => {
        ro.disconnect();
        io.disconnect();
      });
    });
  }

  private readonly destroy = inject(DestroyRef);

  protected onMove(e: PointerEvent): void {
    const svg = e.currentTarget as SVGElement;
    const rect = svg.getBoundingClientRect();
    const mx = e.clientX - rect.left;
    const xy = this.geometry().xy;
    // busca binária pelo ponto mais próximo no eixo x
    let lo = 0;
    let hi = xy.length - 1;
    while (hi - lo > 1) {
      const mid = (lo + hi) >> 1;
      if (xy[mid].x < mx) lo = mid;
      else hi = mid;
    }
    this.hover.set(Math.abs(xy[lo].x - mx) <= Math.abs(xy[hi].x - mx) ? lo : hi);
  }

  protected onKey(e: KeyboardEvent): void {
    const n = this.points.length;
    const cur = this.hover() ?? -1;
    if (e.key === 'ArrowRight') this.hover.set(Math.min(n - 1, cur + 1));
    else if (e.key === 'ArrowLeft') this.hover.set(Math.max(0, cur < 0 ? n - 1 : cur - 1));
    else if (e.key === 'Enter' && this.active()) this.open(this.active()!.p);
    else return;
    e.preventDefault();
  }

  protected open(p: CumulativePoint): void {
    this.router.navigate(['/cursos', p.course.slug]);
  }
}
