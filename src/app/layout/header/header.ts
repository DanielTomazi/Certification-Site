import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  afterNextRender,
  effect,
  inject,
  signal,
  viewChildren,
} from '@angular/core';
import { DOCUMENT } from '@angular/common';
import { NavigationEnd, Router, RouterLink, RouterLinkActive } from '@angular/router';
import { filter } from 'rxjs';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ThemeService } from '../../core/services/theme.service';
import { UiService } from '../../core/services/ui.service';
import { CatalogService } from '../../core/services/catalog.service';
import { Icon } from '../../shared/components/icon/icon';
import { IconName } from '../../shared/components/icon/icons';

interface NavItem {
  path: string;
  label: string;
  icon: IconName;
  exact: boolean;
}

@Component({
  selector: 'app-header',
  imports: [RouterLink, RouterLinkActive, Icon],
  templateUrl: './header.html',
  styleUrl: './header.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '[class.is-scrolled]': 'scrolled()',
    '[class.is-hidden]': 'hidden() && !menuOpen()',
    '[class.menu-open]': 'menuOpen()',
    '(window:scroll)': 'onScroll()',
    '(window:resize)': 'moveIndicator()',
  },
})
export class Header {
  protected readonly theme = inject(ThemeService);
  protected readonly ui = inject(UiService);
  protected readonly catalog = inject(CatalogService);
  private readonly router = inject(Router);
  private readonly doc = inject(DOCUMENT);
  private readonly links = viewChildren<ElementRef<HTMLAnchorElement>>('navLink');

  protected readonly nav: NavItem[] = [
    { path: '/', label: 'Início', icon: 'home', exact: true },
    { path: '/trilhas', label: 'Trilhas', icon: 'route', exact: false },
    { path: '/cursos', label: 'Cursos', icon: 'book', exact: false },
    { path: '/jornada', label: 'Jornada', icon: 'chart', exact: false },
  ];

  protected readonly scrolled = signal(false);
  protected readonly hidden = signal(false);
  protected readonly menuOpen = signal(false);
  protected readonly indicator = signal({ x: 0, w: 0, visible: false });
  protected readonly isMac = /Mac|iPhone|iPad/.test(navigator.platform);

  private lastY = 0;

  constructor() {
    this.router.events
      .pipe(filter((e) => e instanceof NavigationEnd), takeUntilDestroyed(inject(DestroyRef)))
      .subscribe(() => {
        this.menuOpen.set(false);
        this.hidden.set(false);
        requestAnimationFrame(() => this.moveIndicator());
      });

    afterNextRender(() => {
      this.moveIndicator();
      // as fontes mudam a largura dos links quando carregam
      this.doc.fonts?.ready.then(() => this.moveIndicator());
    });

    effect(() => this.doc.body.classList.toggle('no-scroll', this.menuOpen()));
  }

  protected onScroll(): void {
    const y = window.scrollY;
    this.scrolled.set(y > 12);
    if (Math.abs(y - this.lastY) > 6) {
      this.hidden.set(y > this.lastY && y > 320);
      this.lastY = y;
    }
  }

  /** Move a "pílula" de destaque para o link ativo. */
  protected moveIndicator(): void {
    const active = this.links().find((l) => l.nativeElement.classList.contains('is-active'));
    if (!active) {
      this.indicator.update((i) => ({ ...i, visible: false }));
      return;
    }
    const el = active.nativeElement;
    this.indicator.set({ x: el.offsetLeft, w: el.offsetWidth, visible: true });
  }

  protected toggleTheme(event: MouseEvent): void {
    this.theme.toggle({ x: event.clientX, y: event.clientY });
  }

  protected toggleMenu(): void {
    this.menuOpen.update((v) => !v);
  }
}
