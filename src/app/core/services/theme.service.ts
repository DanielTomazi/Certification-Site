import { DOCUMENT } from '@angular/common';
import { Injectable, effect, inject, signal } from '@angular/core';

export type Theme = 'dark' | 'light';

const STORAGE_KEY = 'theme';

/**
 * Controla o tema claro/escuro. A troca usa a View Transitions API para
 * revelar o novo tema em um círculo que nasce no ponto do clique.
 */
@Injectable({ providedIn: 'root' })
export class ThemeService {
  private readonly doc = inject(DOCUMENT);
  readonly theme = signal<Theme>(this.initialTheme());

  constructor() {
    effect(() => {
      const theme = this.theme();
      const root = this.doc.documentElement;
      root.dataset['theme'] = theme;
      root.style.colorScheme = theme;
      this.doc
        .querySelector('meta[name="theme-color"]')
        ?.setAttribute('content', theme === 'dark' ? '#07080d' : '#f6f7fb');
      try {
        localStorage.setItem(STORAGE_KEY, theme);
      } catch {
        /* armazenamento indisponível */
      }
    });
  }

  toggle(origin?: { x: number; y: number }): void {
    const next: Theme = this.theme() === 'dark' ? 'light' : 'dark';
    const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const doc = this.doc as Document & {
      startViewTransition?: (cb: () => void) => { ready: Promise<void> };
    };

    if (!doc.startViewTransition || reduceMotion) {
      this.theme.set(next);
      return;
    }

    const x = origin?.x ?? innerWidth / 2;
    const y = origin?.y ?? 0;
    const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));

    this.doc.documentElement.classList.add('theme-transition');
    const transition = doc.startViewTransition(() => {
      this.theme.set(next);
      // aplica imediatamente para a captura do novo estado
      this.doc.documentElement.dataset['theme'] = next;
    });

    transition.ready
      .then(() => {
        this.doc.documentElement.animate(
          { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
          { duration: 650, easing: 'cubic-bezier(0.65, 0, 0.35, 1)', pseudoElement: '::view-transition-new(root)' },
        );
      })
      .catch(() => undefined);

    setTimeout(() => this.doc.documentElement.classList.remove('theme-transition'), 800);
  }

  private initialTheme(): Theme {
    const fromDom = this.doc.documentElement.dataset['theme'];
    if (fromDom === 'light' || fromDom === 'dark') return fromDom;
    return matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
  }
}
