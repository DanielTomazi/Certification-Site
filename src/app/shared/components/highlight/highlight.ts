import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { fuzzyMatch, segmentsFromIndices } from '../../../core/utils/text';

/** Destaca no texto os trechos que casam com a busca, sem usar innerHTML. */
@Component({
  selector: 'app-highlight',
  template: `@for (s of segments(); track $index) {@if (s.match) {<mark>{{ s.text }}</mark>} @else {<ng-container>{{ s.text }}</ng-container>}}`,
  styles: `
    mark {
      background: color-mix(in srgb, var(--accent) 28%, transparent);
      color: inherit;
      border-radius: 3px;
      padding: 0 1px;
      box-shadow: 0 0 0 1px color-mix(in srgb, var(--accent) 35%, transparent);
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Highlight {
  readonly text = input.required<string>();
  readonly query = input<string>('');
  readonly indices = input<readonly number[] | null>(null);

  protected readonly segments = computed(() => {
    const given = this.indices();
    if (given) return segmentsFromIndices(this.text(), given);
    const q = this.query().trim();
    if (!q) return [{ text: this.text(), match: false }];
    const m = fuzzyMatch(q, this.text());
    return segmentsFromIndices(this.text(), m && m.score > 0 ? m.indices : []);
  });
}
