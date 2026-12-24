import { Directive, ElementRef, inject, input } from '@angular/core';

/**
 * Efeito de holofote que segue o cursor e, opcionalmente, inclinação 3D (tilt).
 * Expõe --mx/--my (posição do mouse) como variáveis CSS para o estilo do card.
 * Desligado em telas de toque e com "reduzir movimento".
 */
@Directive({
  selector: '[appSpotlight]',
  host: {
    class: 'spotlight',
    '(pointermove)': 'onMove($event)',
    '(pointerleave)': 'onLeave()',
  },
})
export class Spotlight {
  private readonly el = inject<ElementRef<HTMLElement>>(ElementRef);
  private frame = 0;
  private readonly fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  private readonly reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /** Inclinação máxima em graus (0 desliga o tilt). */
  readonly tilt = input(0);

  protected onMove(e: PointerEvent): void {
    if (!this.fine || e.pointerType !== 'mouse') return;
    cancelAnimationFrame(this.frame);
    this.frame = requestAnimationFrame(() => {
      const node = this.el.nativeElement;
      const r = node.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width;
      const y = (e.clientY - r.top) / r.height;
      node.style.setProperty('--mx', `${x * 100}%`);
      node.style.setProperty('--my', `${y * 100}%`);
      const t = this.tilt();
      if (t && !this.reduce) {
        node.style.transform = `perspective(900px) rotateX(${(0.5 - y) * t}deg) rotateY(${(x - 0.5) * t}deg) translateY(-4px)`;
      }
    });
  }

  protected onLeave(): void {
    cancelAnimationFrame(this.frame);
    if (this.tilt()) this.el.nativeElement.style.transform = '';
  }
}
