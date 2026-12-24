import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { AreaId } from '../../../core/models/catalog.models';
import { CatalogService } from '../../../core/services/catalog.service';

const R = 80;
const STROKE = 26;
const C = 2 * Math.PI * R;
const GAP = 3;

/** Rosca interativa: destaca a fatia ao passar o mouse e leva aos cursos da área ao clicar. */
@Component({
  selector: 'app-area-donut',
  template: `
    <div class="wrap">
      <div class="donut">
        <svg viewBox="0 0 200 200" role="img" aria-label="Distribuição de horas por área">
          <circle cx="100" cy="100" [attr.r]="r" class="track" [attr.stroke-width]="stroke" />
          @for (s of slices(); track s.id) {
            <circle
              cx="100"
              cy="100"
              [attr.r]="r"
              class="slice"
              [class.dim]="active() && active() !== s.id"
              [class.on]="active() === s.id"
              [attr.stroke]="s.color"
              [attr.stroke-width]="stroke"
              [attr.stroke-dasharray]="s.len + ' ' + (circ - s.len)"
              [attr.stroke-dashoffset]="-s.offset"
              (pointerenter)="active.set(s.id)"
              (pointerleave)="active.set(null)"
              (click)="open(s.id)"
            >
              <title>{{ s.label }}: {{ s.hours }}h</title>
            </circle>
          }
        </svg>
        <div class="center">
          @if (current(); as c) {
            <strong class="mono">{{ c.hours }}h</strong>
            <span>{{ c.label }}</span>
            <em class="mono">{{ c.pct }}%</em>
          } @else {
            <strong class="mono">{{ catalog.totalHours }}h</strong>
            <span>em {{ slices().length }} áreas</span>
          }
        </div>
      </div>

      <ul class="legend">
        @for (s of slices(); track s.id) {
          <li>
            <button
              type="button"
              [class.on]="active() === s.id"
              [class.dim]="active() && active() !== s.id"
              (pointerenter)="active.set(s.id)"
              (pointerleave)="active.set(null)"
              (focus)="active.set(s.id)"
              (blur)="active.set(null)"
              (click)="open(s.id)"
            >
              <i [style.background]="s.color"></i>
              <span class="name">{{ s.label }}</span>
              <span class="mono h">{{ s.hours }}h</span>
              <span class="mono p">{{ s.pct }}%</span>
            </button>
          </li>
        }
      </ul>
    </div>
  `,
  styles: `
    :host { display: block; container-type: inline-size; }
    .wrap { display: grid; grid-template-columns: 220px 1fr; gap: 28px; align-items: center; }
    .donut { position: relative; width: 220px; aspect-ratio: 1; }
    svg { transform: rotate(-90deg); overflow: visible; }
    .track { fill: none; stroke: var(--surface-2); }
    .slice {
      fill: none; cursor: pointer;
      transition: opacity .25s, stroke-width .3s var(--spring), filter .25s;
      animation: draw 1.2s var(--ease) both;
    }
    .slice.on { stroke-width: 32; filter: drop-shadow(0 0 8px currentColor); }
    .slice.dim { opacity: .3; }
    .center { position: absolute; inset: 0; display: grid; place-content: center; text-align: center; pointer-events: none; }
    .center strong { font-size: 1.9rem; line-height: 1; letter-spacing: -0.04em; }
    .center span { margin-top: 6px; font-size: 12.5px; color: var(--text-soft); max-width: 110px; }
    .center em { font-style: normal; font-size: 12px; color: var(--text-muted); }
    .legend { display: grid; gap: 2px; }
    .legend button {
      display: grid; grid-template-columns: 12px 1fr auto 44px; align-items: center; gap: 12px;
      width: 100%; padding: 9px 10px; border-radius: 10px; text-align: left; font-size: 14px;
      transition: background-color .2s, opacity .2s;
    }
    .legend button:hover, .legend button.on { background: var(--surface-2); }
    .legend button.dim { opacity: .45; }
    .legend i { width: 12px; height: 12px; border-radius: 4px; }
    .name { font-weight: 500; }
    .h { font-size: 13px; }
    .p { font-size: 12px; color: var(--text-muted); text-align: right; }
    @keyframes draw { from { stroke-dasharray: 0 503; } }
    @container (max-width: 560px) {
      .wrap { grid-template-columns: 1fr; justify-items: center; }
      .legend { width: 100%; }
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AreaDonut {
  protected readonly catalog = inject(CatalogService);
  private readonly router = inject(Router);
  protected readonly r = R;
  protected readonly stroke = STROKE;
  protected readonly circ = C;
  protected readonly active = signal<AreaId | null>(null);

  protected readonly slices = computed(() => {
    let acc = 0;
    return this.catalog.byArea.map((a) => {
      const frac = a.hours / this.catalog.totalHours;
      const slice = {
        id: a.id,
        label: this.catalog.areas[a.id].label,
        color: this.catalog.areas[a.id].color,
        hours: a.hours,
        pct: Math.round(frac * 100),
        len: Math.max(0.5, frac * C - GAP),
        offset: acc,
      };
      acc += frac * C;
      return slice;
    });
  });

  protected readonly current = computed(() => this.slices().find((s) => s.id === this.active()));

  protected open(area: AreaId): void {
    this.router.navigate(['/cursos'], { queryParams: { area } });
  }
}
