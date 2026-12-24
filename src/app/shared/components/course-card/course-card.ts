import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Course } from '../../../core/models/catalog.models';
import { CatalogService } from '../../../core/services/catalog.service';
import { formatDate } from '../../../core/utils/format';
import { Spotlight } from '../../directives/spotlight';
import { Highlight } from '../highlight/highlight';
import { Icon } from '../icon/icon';
import { TechBadge } from '../tech-badge/tech-badge';

@Component({
  selector: 'app-course-card',
  imports: [RouterLink, TechBadge, Icon, Highlight, Spotlight],
  template: `
    <a
      class="card"
      [class.list]="layout() === 'list'"
      [routerLink]="['/cursos', course().slug]"
      queryParamsHandling="preserve"
      appSpotlight
      [style.--c]="tech().color"
      [attr.aria-label]="course().title"
    >
      <app-tech-badge [id]="course().tech" />
      <div class="main">
        <div class="top">
          <span class="pill" [style.--c]="area().color">{{ area().label }}</span>
          @if (track(); as t) {
            <span class="track"><app-icon name="route" [size]="12" />{{ t.shortName }}</span>
          }
        </div>
        <h3><app-highlight [text]="course().title" [query]="query()" /></h3>
      </div>
      <div class="meta">
        <span><app-icon name="calendar" [size]="14" />{{ date() }}</span>
        <span><app-icon name="clock" [size]="14" />{{ course().hours }}h</span>
        <span class="go" aria-hidden="true"><app-icon name="arrow-up-right" [size]="16" /></span>
      </div>
    </a>
  `,
  styleUrl: './course-card.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CourseCard {
  private readonly catalog = inject(CatalogService);

  readonly course = input.required<Course>();
  readonly query = input('');
  readonly layout = input<'grid' | 'list'>('grid');

  protected readonly tech = computed(() => this.catalog.tech[this.course().tech]);
  protected readonly area = computed(() => this.catalog.areas[this.course().area]);
  protected readonly track = computed(() => {
    const id = this.course().track;
    return id ? this.catalog.track(id) : undefined;
  });
  protected readonly date = computed(() => formatDate(this.course().end));
}
