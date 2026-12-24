import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CatalogService } from '../../../core/services/catalog.service';
import { formatDate, formatMonthYearLong, parseIsoDate } from '../../../core/utils/format';
import { Reveal } from '../../../shared/directives/reveal';
import { Spotlight } from '../../../shared/directives/spotlight';
import { CountUp } from '../../../shared/directives/count-up';
import { Icon } from '../../../shared/components/icon/icon';
import { TechBadge } from '../../../shared/components/tech-badge/tech-badge';

/** Grade "bento" com os principais destaques do portfólio. */
@Component({
  selector: 'app-bento',
  imports: [RouterLink, Reveal, Spotlight, CountUp, Icon, TechBadge],
  templateUrl: './bento.html',
  styleUrl: './bento.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Bento {
  protected readonly catalog = inject(CatalogService);

  protected readonly topTech = this.catalog.byTech[0];
  protected readonly topTechShare = Math.round((this.topTech.hours / this.catalog.totalHours) * 100);
  protected readonly peak = {
    label: formatMonthYearLong(this.catalog.peakMonth.month + '-01'),
    hours: this.catalog.peakMonth.hours,
    count: this.catalog.courses.filter((c) => c.end.startsWith(this.catalog.peakMonth.month)).length,
  };
  protected readonly latest = this.catalog.chronological.at(-1)!;
  protected readonly latestDate = formatDate(this.latest.end);
  protected readonly longest = this.catalog.longestCourse;

  /** Área do gráfico de horas acumuladas (SVG 300x110). */
  protected readonly spark = computed(() => {
    const pts = this.catalog.cumulative;
    const t0 = pts[0].date.getTime();
    const t1 = pts.at(-1)!.date.getTime();
    const max = this.catalog.totalHours;
    const W = 300;
    const H = 110;
    const xy = pts.map((p) => [
      ((p.date.getTime() - t0) / (t1 - t0)) * W,
      H - (p.total / max) * (H - 8) - 2,
    ]);
    const line = xy.map(([x, y], i) => `${i ? 'L' : 'M'}${x.toFixed(1)},${y.toFixed(1)}`).join(' ');
    return { line, area: `${line} L${W},${H} L0,${H} Z`, last: xy.at(-1)! };
  });

  protected readonly areaBars = this.catalog.byArea.map((a) => ({
    ...a,
    area: this.catalog.areas[a.id],
    pct: (a.hours / this.catalog.totalHours) * 100,
  }));

  protected readonly years = (() => {
    const first = parseIsoDate(this.catalog.firstDate).getFullYear();
    const last = parseIsoDate(this.catalog.lastDate).getFullYear();
    return `${first} a ${last}`;
  })();
}
