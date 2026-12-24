import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { TechId } from '../../../core/models/catalog.models';
import { CatalogService } from '../../../core/services/catalog.service';

@Component({
  selector: 'app-tech-badge',
  template: `{{ tech().short }}`,
  host: {
    '[style.--c]': 'tech().color',
    '[attr.title]': 'tech().label',
    '[class]': '"size-" + size()',
    role: 'img',
    '[attr.aria-label]': 'tech().label',
  },
  styles: `
    :host {
      --c: var(--accent);
      display: inline-grid;
      place-items: center;
      flex: none;
      width: 44px;
      height: 44px;
      border-radius: 12px;
      font-family: var(--font-mono);
      font-size: 13px;
      font-weight: 700;
      letter-spacing: -0.02em;
      color: color-mix(in srgb, var(--c) 75%, var(--text));
      background:
        linear-gradient(145deg, color-mix(in srgb, var(--c) 22%, transparent), color-mix(in srgb, var(--c) 6%, transparent));
      border: 1px solid color-mix(in srgb, var(--c) 32%, transparent);
      box-shadow: inset 0 1px 0 color-mix(in srgb, white 12%, transparent);
    }
    :host(.size-sm) { width: 28px; height: 28px; border-radius: 8px; font-size: 10px; }
    :host(.size-lg) { width: 56px; height: 56px; border-radius: 16px; font-size: 16px; }
    :host(.size-xl) { width: 72px; height: 72px; border-radius: 20px; font-size: 20px; }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TechBadge {
  private readonly catalog = inject(CatalogService);
  readonly id = input.required<TechId>();
  readonly size = input<'sm' | 'md' | 'lg' | 'xl'>('md');
  protected readonly tech = computed(() => this.catalog.tech[this.id()]);
}
