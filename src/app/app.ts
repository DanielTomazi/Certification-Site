import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Router, RouterOutlet } from '@angular/router';
import { ThemeService } from './core/services/theme.service';
import { UiService } from './core/services/ui.service';
import { Background } from './layout/background/background';
import { CommandPalette } from './layout/command-palette/command-palette';
import { Footer } from './layout/footer/footer';
import { Header } from './layout/header/header';
import { ScrollProgress } from './layout/scroll-progress/scroll-progress';
import { ShortcutsDialog } from './layout/shortcuts-dialog/shortcuts-dialog';
import { Toasts } from './layout/toasts/toasts';

const GO_TO: Record<string, string> = { h: '/', t: '/trilhas', c: '/cursos', j: '/jornada' };

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Background, Header, Footer, ScrollProgress, CommandPalette, ShortcutsDialog, Toasts],
  template: `
    <a class="skip-link" href="#conteudo">Pular para o conteúdo</a>
    <app-background />
    <app-scroll-progress />
    <app-header />
    <main id="conteudo">
      <router-outlet />
    </main>
    <app-footer />
    <app-command-palette />
    <app-shortcuts-dialog />
    <app-toasts />
  `,
  host: { '(document:keydown)': 'onKeydown($event)' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App {
  private readonly ui = inject(UiService);
  private readonly theme = inject(ThemeService);
  private readonly router = inject(Router);
  private pendingG = 0;

  /** Atalhos globais: Ctrl/⌘+K, "/", "?", "T" e sequências "G + letra". */
  protected onKeydown(e: KeyboardEvent): void {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      this.ui.togglePalette();
      return;
    }

    const target = e.target as HTMLElement;
    const typing = target.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName);
    if (typing || e.ctrlKey || e.metaKey || e.altKey) return;
    if (this.ui.paletteOpen()) return;

    if (e.key === 'Escape' && this.ui.shortcutsOpen()) {
      this.ui.shortcutsOpen.set(false);
      return;
    }

    const key = e.key.toLowerCase();

    if (this.pendingG && Date.now() - this.pendingG < 1200 && GO_TO[key]) {
      e.preventDefault();
      this.pendingG = 0;
      this.router.navigateByUrl(GO_TO[key]);
      return;
    }
    this.pendingG = 0;

    switch (key) {
      case '/':
        e.preventDefault();
        this.ui.openPalette();
        break;
      case '?':
        e.preventDefault();
        this.ui.openShortcuts();
        break;
      case 'g':
        this.pendingG = Date.now();
        break;
      case 't':
        this.theme.toggle();
        break;
    }
  }
}
