import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CatalogService } from '../../core/services/catalog.service';
import { daysBetween, formatDate, formatMonthYear, formatMonthYearLong } from '../../core/utils/format';
import { Icon } from '../../shared/components/icon/icon';
import { SectionHeading } from '../../shared/components/section-heading/section-heading';
import { TechBadge } from '../../shared/components/tech-badge/tech-badge';
import { CountUp } from '../../shared/directives/count-up';
import { Reveal } from '../../shared/directives/reveal';
import { ActivityHeatmap } from './charts/activity-heatmap';
import { AreaDonut } from './charts/area-donut';
import { CumulativeChart } from './charts/cumulative-chart';

@Component({
  selector: 'app-journey-page',
  imports: [RouterLink, Icon, SectionHeading, TechBadge, Reveal, CountUp, CumulativeChart, ActivityHeatmap, AreaDonut],
  templateUrl: './journey-page.html',
  styleUrl: './journey-page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class JourneyPage {
  protected readonly catalog = inject(CatalogService);
  protected readonly fmt = formatDate;
  protected readonly fmtMonth = formatMonthYear;

  protected readonly totalDays = daysBetween(this.catalog.firstDate, this.catalog.lastDate);
  protected readonly avgHours = (this.catalog.totalHours / this.catalog.courses.length).toFixed(1);

  protected readonly facts = [
    { icon: 'calendar' as const, value: this.totalDays, suffix: '', label: 'dias de jornada', hint: `de ${formatMonthYear(this.catalog.firstDate)} a ${formatMonthYear(this.catalog.lastDate)}` },
    { icon: 'target' as const, value: this.catalog.peakMonth.hours, suffix: 'h', label: 'no mês mais intenso', hint: formatMonthYearLong(this.catalog.peakMonth.month + '-01') },
    { icon: 'clock' as const, value: this.catalog.longestCourse.hours, suffix: 'h', label: 'no curso mais longo', hint: this.catalog.longestCourse.title.split(':')[0] },
    { icon: 'layers' as const, value: this.catalog.byArea.length, suffix: '', label: 'áreas de conhecimento', hint: 'do hardware ao design' },
  ];

  protected readonly maxTech = this.catalog.byTech[0].hours;

  protected readonly intro: Record<number, string> = {};

  constructor() {
    const years = this.catalog.years;
    years.forEach((y, i) => {
      this.intro[y.year] =
        i === 0 ? 'Início da jornada' : i === years.length - 1 ? 'Ano mais recente' : 'Ano de maior evolução';
    });
  }
}
