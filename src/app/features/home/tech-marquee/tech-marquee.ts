import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { CatalogService } from '../../../core/services/catalog.service';
import { TechBadge } from '../../../shared/components/tech-badge/tech-badge';

/** Faixa infinita de tecnologias em duas linhas, em sentidos opostos. */
@Component({
  selector: 'app-tech-marquee',
  imports: [TechBadge],
  template: `
    <div class="wrap" aria-label="Tecnologias estudadas">
      @for (row of rows(); track $index; let odd = $odd) {
        <div class="row" [class.reverse]="odd">
          <!-- o conteúdo é duplicado para o laço ficar contínuo -->
          @for (copy of [0, 1]; track copy) {
            <ul class="track" [attr.aria-hidden]="copy === 1">
              @for (t of row; track t.id) {
                <li>
                  <app-tech-badge [id]="t.id" size="sm" />
                  <span>{{ catalog.tech[t.id].label }}</span>
                  <em class="mono">{{ t.hours }}h</em>
                </li>
              }
            </ul>
          }
        </div>
      }
    </div>
  `,
  styles: `
    :host { display: block; padding-block: 8px 24px; }
    .wrap {
      display: grid; gap: 14px;
      mask-image: linear-gradient(90deg, transparent, #000 12%, #000 88%, transparent);
    }
    .row { display: flex; overflow: hidden; }
    .track {
      display: flex; gap: 14px; padding-right: 14px; flex: none;
      animation: scroll 48s linear infinite;
    }
    .row.reverse .track { animation-direction: reverse; animation-duration: 56s; }
    .wrap:hover .track { animation-play-state: paused; }
    li {
      display: inline-flex; align-items: center; gap: 10px;
      padding: 8px 16px 8px 8px; border-radius: 14px;
      background: var(--surface); border: 1px solid var(--border);
      font-size: 14px; font-weight: 500; white-space: nowrap;
      transition: border-color .2s, transform .3s var(--ease);
    }
    li:hover { border-color: var(--border-strong); transform: translateY(-2px); }
    em { font-style: normal; font-size: 12px; color: var(--text-muted); }
    @keyframes scroll { to { transform: translateX(-100%); } }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TechMarquee {
  protected readonly catalog = inject(CatalogService);
  protected readonly rows = computed(() => {
    const all = this.catalog.byTech;
    const half = Math.ceil(all.length / 2);
    return [all.slice(0, half), all.slice(half)];
  });
}
