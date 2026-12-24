import { ChangeDetectionStrategy, Component, DestroyRef, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TechId } from '../../../core/models/catalog.models';
import { CatalogService } from '../../../core/services/catalog.service';
import { UiService } from '../../../core/services/ui.service';
import { formatMonthYear } from '../../../core/utils/format';
import { CountUp } from '../../../shared/directives/count-up';
import { Icon } from '../../../shared/components/icon/icon';
import { TechBadge } from '../../../shared/components/tech-badge/tech-badge';

interface OrbitRing {
  radius: number;
  duration: number;
  techs: TechId[];
}

@Component({
  selector: 'app-hero',
  imports: [RouterLink, Icon, TechBadge, CountUp],
  templateUrl: './hero.html',
  styleUrl: './hero.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Hero {
  protected readonly catalog = inject(CatalogService);
  protected readonly ui = inject(UiService);

  /** Palavras que se alternam no título. */
  protected readonly words = ['Java', 'C++', 'Python', 'JavaScript', 'SQL', 'Spring Boot'];
  protected readonly wordIndex = signal(0);
  protected readonly word = computed(() => this.words[this.wordIndex()]);

  protected readonly since = formatMonthYear(this.catalog.firstDate);

  protected readonly stats = [
    { value: this.catalog.courses.length, suffix: '', label: 'cursos concluídos' },
    { value: this.catalog.totalHours, suffix: 'h', label: 'de estudo' },
    { value: this.catalog.tracks.length, suffix: '', label: 'trilhas completas' },
    { value: this.catalog.byTech.length, suffix: '', label: 'tecnologias' },
  ];

  protected readonly rings: OrbitRing[] = [
    { radius: 92, duration: 28, techs: ['java', 'python', 'cpp'] },
    { radius: 150, duration: 42, techs: ['js', 'htmlcss', 'sql', 'git', 'spring'] },
    { radius: 208, duration: 60, techs: ['c', 'csharp', 'php', 'figma', 'linux', 'excel', 'maven'] },
  ];

  constructor() {
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!reduce) {
      const id = setInterval(() => this.wordIndex.update((i) => (i + 1) % this.words.length), 2400);
      inject(DestroyRef).onDestroy(() => clearInterval(id));
    }
  }
}
