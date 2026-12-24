import { Injectable, signal } from '@angular/core';

/** Estado global de sobreposições (paleta de comandos e atalhos). */
@Injectable({ providedIn: 'root' })
export class UiService {
  readonly paletteOpen = signal(false);
  readonly shortcutsOpen = signal(false);

  openPalette(): void {
    this.shortcutsOpen.set(false);
    this.paletteOpen.set(true);
  }

  closePalette(): void {
    this.paletteOpen.set(false);
  }

  togglePalette(): void {
    this.paletteOpen() ? this.closePalette() : this.openPalette();
  }

  openShortcuts(): void {
    this.paletteOpen.set(false);
    this.shortcutsOpen.set(true);
  }
}
