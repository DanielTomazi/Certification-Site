import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CatalogService } from '../../core/services/catalog.service';
import { Icon } from '../../shared/components/icon/icon';
import { SectionHeading } from '../../shared/components/section-heading/section-heading';
import { TechBadge } from '../../shared/components/tech-badge/tech-badge';
import { TrackCard } from '../../shared/components/track-card/track-card';
import { Reveal } from '../../shared/directives/reveal';

@Component({
  selector: 'app-tracks-page',
  imports: [RouterLink, TrackCard, Reveal, SectionHeading, TechBadge, Icon],
  template: `
    <section class="page-head">
      <div class="container">
        <span class="kicker" appReveal>Aprendizado estruturado</span>
        <h1 appReveal [revealDelay]="60">Trilhas <span class="serif-accent gradient-text">concluídas</span></h1>
        <p class="soft" appReveal [revealDelay]="120">
          {{ catalog.tracks.length }} trilhas completas somando {{ trackHours }} horas e {{ trackCourses }} cursos.
          Cada trilha é uma sequência pensada para levar uma competência do zero ao avançado.
        </p>
      </div>
    </section>

    <section class="container grid-wrap">
      <div class="grid">
        @for (t of catalog.tracks; track t.id; let i = $index) {
          <app-track-card [track]="t" appReveal [revealDelay]="(i % 3) * 90" />
        }
      </div>
    </section>

    <section class="section">
      <div class="container">
        <app-section-heading
          kicker="Comparativo"
          title="Peso de cada trilha"
          description="Quanto cada trilha representa no total de horas estudadas."
        />
        <div class="compare panel" appReveal>
          @for (t of catalog.tracks; track t.id) {
            <a class="row" [routerLink]="['/trilhas', t.id]" [style.--c]="catalog.tech[t.tech].color">
              <app-tech-badge [id]="t.tech" size="sm" />
              <span class="name">{{ t.shortName }}</span>
              <span class="bar"><span [style.width.%]="(t.hours / maxHours) * 100"></span></span>
              <span class="val mono">{{ t.hours }}h</span>
              <span class="pct mono">{{ ((t.hours / catalog.totalHours) * 100).toFixed(0) }}%</span>
            </a>
          }
          <a class="row standalone" routerLink="/cursos" [queryParams]="{ trilha: 'avulso' }">
            <span class="ico"><app-icon name="sparkles" [size]="14" /></span>
            <span class="name">Cursos avulsos</span>
            <span class="bar"><span [style.width.%]="(standaloneHours / maxHours) * 100"></span></span>
            <span class="val mono">{{ standaloneHours }}h</span>
            <span class="pct mono">{{ ((standaloneHours / catalog.totalHours) * 100).toFixed(0) }}%</span>
          </a>
        </div>
      </div>
    </section>
  `,
  styles: `
    .page-head { padding: calc(var(--header-h) + clamp(48px, 8vw, 96px)) 0 clamp(32px, 5vw, 48px); }
    .kicker { font-family: var(--font-mono); font-size: 12.5px; font-weight: 700; letter-spacing: .08em; text-transform: uppercase; color: var(--accent-soft); }
    h1 { margin-top: 12px; font-size: clamp(2.4rem, 6vw, 4rem); font-weight: 800; letter-spacing: -0.045em; line-height: 1.05; }
    h1 .serif-accent { font-size: 1.1em; }
    .page-head p { margin-top: 16px; max-width: 640px; font-size: 1.075rem; }
    .grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 18px; }
    .compare { display: grid; gap: 4px; padding: 14px; }
    .row {
      --c: var(--accent);
      display: grid; grid-template-columns: 28px 170px 1fr 52px 44px; align-items: center; gap: 14px;
      padding: 10px 12px; border-radius: 12px; font-size: 14px; transition: background-color .2s;
    }
    .row:hover { background: var(--surface-2); }
    .name { font-weight: 600; }
    .bar { height: 10px; border-radius: 99px; background: var(--surface-3); overflow: hidden; }
    .bar span { display: block; height: 100%; border-radius: inherit; background: linear-gradient(90deg, var(--c), color-mix(in srgb, var(--c) 50%, white)); transition: width 1.2s var(--ease); }
    .val { text-align: right; font-size: 13px; }
    .pct { text-align: right; font-size: 12px; color: var(--text-muted); }
    .standalone { --c: var(--text-muted); border-top: 1px dashed var(--border); border-radius: 0 0 12px 12px; margin-top: 6px; padding-top: 14px; }
    .ico { display: grid; place-items: center; width: 28px; height: 28px; border-radius: 8px; background: var(--surface-3); color: var(--text-soft); }
    @media (max-width: 1000px) { .grid { grid-template-columns: repeat(2, 1fr); } }
    @media (max-width: 680px) {
      .grid { grid-template-columns: 1fr; }
      .row { grid-template-columns: 28px 1fr 48px; row-gap: 8px; }
      .bar { grid-column: 1 / -1; order: 5; }
      .pct { display: none; }
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TracksPage {
  protected readonly catalog = inject(CatalogService);
  protected readonly trackHours = this.catalog.tracks.reduce((s, t) => s + t.hours, 0);
  protected readonly trackCourses = this.catalog.tracks.reduce((s, t) => s + t.courses.length, 0);
  protected readonly standaloneHours = this.catalog.totalHours - this.trackHours;
  protected readonly maxHours = Math.max(this.standaloneHours, ...this.catalog.tracks.map((t) => t.hours));
}
