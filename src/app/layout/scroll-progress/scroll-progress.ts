import { ChangeDetectionStrategy, Component, signal } from '@angular/core';

/** Barra fina no topo indicando o progresso de leitura da página. */
@Component({
  selector: 'app-scroll-progress',
  template: `<span [style.transform]="'scaleX(' + progress() + ')'"></span>`,
  host: { '(window:scroll)': 'update()', '(window:resize)': 'update()' },
  styles: `
    :host { position: fixed; inset: 0 0 auto; z-index: 70; height: 2px; pointer-events: none; }
    span {
      display: block; height: 100%;
      background: var(--accent-grad);
      transform-origin: 0 50%;
      box-shadow: 0 0 12px rgba(124, 108, 255, 0.8);
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ScrollProgress {
  protected readonly progress = signal(0);

  protected update(): void {
    const max = document.documentElement.scrollHeight - innerHeight;
    this.progress.set(max > 0 ? Math.min(1, scrollY / max) : 0);
  }
}
