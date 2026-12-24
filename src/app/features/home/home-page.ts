import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CatalogService } from '../../core/services/catalog.service';
import { CourseCard } from '../../shared/components/course-card/course-card';
import { Icon } from '../../shared/components/icon/icon';
import { SectionHeading } from '../../shared/components/section-heading/section-heading';
import { TrackCard } from '../../shared/components/track-card/track-card';
import { Reveal } from '../../shared/directives/reveal';
import { Bento } from './bento/bento';
import { Hero } from './hero/hero';
import { TechMarquee } from './tech-marquee/tech-marquee';

@Component({
  selector: 'app-home-page',
  imports: [RouterLink, Hero, TechMarquee, Bento, SectionHeading, TrackCard, CourseCard, Icon, Reveal],
  template: `
    <app-hero />
    <app-tech-marquee />

    <section class="section" id="destaques">
      <div class="container">
        <app-section-heading
          kicker="Destaques"
          title="Uma visão rápida da jornada"
          description="Os números por trás de cada certificado: onde investi meu tempo e o que mais estudei."
        />
        <app-bento />
      </div>
    </section>

    <section class="section alt">
      <div class="container">
        <div class="head-row">
          <app-section-heading
            kicker="Trilhas"
            title="Trilhas concluídas"
            description="Sequências completas de cursos que constroem uma competência do básico ao avançado."
          />
          <a routerLink="/trilhas" class="btn btn--ghost see-all" appReveal>
            Ver todas <app-icon name="arrow-right" />
          </a>
        </div>
        <div class="tracks">
          @for (t of featuredTracks; track t.id; let i = $index) {
            <app-track-card [track]="t" appReveal [revealDelay]="i * 90" />
          }
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="head-row">
          <app-section-heading
            kicker="Recentes"
            title="Últimos cursos concluídos"
            description="Os certificados mais novos do portfólio. Clique em um curso para ver os detalhes."
          />
          <a routerLink="/cursos" class="btn btn--ghost see-all" appReveal>
            Todos os {{ catalog.courses.length }} cursos <app-icon name="arrow-right" />
          </a>
        </div>
        <div class="courses">
          @for (c of recent; track c.slug; let i = $index) {
            <app-course-card [course]="c" appReveal [revealDelay]="(i % 3) * 80" />
          }
        </div>
      </div>
    </section>
  `,
  styles: `
    .alt {
      background: linear-gradient(to bottom, transparent, color-mix(in srgb, var(--bg-alt) 85%, transparent) 20%, color-mix(in srgb, var(--bg-alt) 85%, transparent) 80%, transparent);
    }
    .head-row {
      display: flex; align-items: flex-end; justify-content: space-between; gap: 24px;
    }
    .see-all { flex: none; margin-bottom: clamp(32px, 5vw, 52px); }
    .tracks {
      display: grid; grid-template-columns: repeat(3, 1fr); gap: 18px;
    }
    .courses {
      display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px;
    }
    @media (max-width: 1000px) {
      .tracks, .courses { grid-template-columns: repeat(2, 1fr); }
    }
    @media (max-width: 680px) {
      .head-row { flex-direction: column; align-items: stretch; gap: 0; }
      .see-all { order: 2; margin: 20px 0 0; }
      .head-row + * { margin-top: 0; }
      .courses { grid-template-columns: 1fr; }
      /* Trilhas em carrossel horizontal com snap no celular */
      .tracks {
        display: flex; overflow-x: auto; scroll-snap-type: x mandatory;
        margin-inline: calc(-1 * clamp(18px, 4vw, 32px));
        padding: 4px clamp(18px, 4vw, 32px) 16px;
        scrollbar-width: none;
      }
      .tracks::-webkit-scrollbar { display: none; }
      .tracks app-track-card { flex: 0 0 86%; scroll-snap-align: center; }
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HomePage {
  protected readonly catalog = inject(CatalogService);
  protected readonly featuredTracks = this.catalog.tracks.slice(0, 3);
  protected readonly recent = this.catalog.chronological.slice(-6).reverse();
}
