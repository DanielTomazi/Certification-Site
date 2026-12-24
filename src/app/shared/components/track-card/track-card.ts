import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TrackSummary } from '../../../core/models/catalog.models';
import { CatalogService } from '../../../core/services/catalog.service';
import { formatMonthYear } from '../../../core/utils/format';
import { Spotlight } from '../../directives/spotlight';
import { Icon } from '../icon/icon';
import { TechBadge } from '../tech-badge/tech-badge';

@Component({
  selector: 'app-track-card',
  imports: [RouterLink, TechBadge, Icon, Spotlight],
  templateUrl: './track-card.html',
  styleUrl: './track-card.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TrackCard {
  private readonly catalog = inject(CatalogService);
  readonly track = input.required<TrackSummary>();

  protected readonly color = computed(() => this.catalog.tech[this.track().tech].color);
  protected readonly period = computed(
    () => `${formatMonthYear(this.track().start)} a ${formatMonthYear(this.track().end)}`,
  );
  /** Participação da trilha no total de horas estudadas (para o anel). */
  protected readonly share = computed(() => this.track().hours / this.catalog.totalHours);
  protected readonly circumference = 2 * Math.PI * 26;
}
