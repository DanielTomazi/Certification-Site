import { Directive, ElementRef, OnDestroy, OnInit, inject, input } from '@angular/core';

/** Anima um número de 0 até o valor quando o elemento aparece na tela. */
@Directive({ selector: '[appCountUp]' })
export class CountUp implements OnInit, OnDestroy {
  private readonly el = inject<ElementRef<HTMLElement>>(ElementRef);
  private observer?: IntersectionObserver;
  private frame = 0;

  readonly appCountUp = input.required<number>();
  readonly duration = input(1600);

  ngOnInit(): void {
    const node = this.el.nativeElement;
    const target = this.appCountUp();
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce || typeof IntersectionObserver === 'undefined') {
      node.textContent = String(target);
      return;
    }
    node.textContent = '0';
    this.observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      this.observer?.disconnect();
      const start = performance.now();
      const tick = (now: number) => {
        const p = Math.min((now - start) / this.duration(), 1);
        const eased = 1 - Math.pow(1 - p, 4);
        node.textContent = String(Math.round(target * eased));
        if (p < 1) this.frame = requestAnimationFrame(tick);
      };
      this.frame = requestAnimationFrame(tick);
    });
    this.observer.observe(node);
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
    cancelAnimationFrame(this.frame);
  }
}
