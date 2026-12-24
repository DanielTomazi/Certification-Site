import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { UiService } from '../../core/services/ui.service';
import { Icon } from '../../shared/components/icon/icon';

@Component({
  selector: 'app-shortcuts-dialog',
  imports: [Icon],
  template: `
    @if (ui.shortcutsOpen()) {
      <div class="backdrop" (click)="ui.shortcutsOpen.set(false)"></div>
      <div class="dialog" role="dialog" aria-modal="true" aria-labelledby="sc-title" (keydown.escape)="ui.shortcutsOpen.set(false)" tabindex="-1" #dlg>
        <header>
          <span class="ico"><app-icon name="keyboard" /></span>
          <h2 id="sc-title">Atalhos de teclado</h2>
          <button type="button" class="btn btn--subtle btn--icon" (click)="ui.shortcutsOpen.set(false)" aria-label="Fechar">
            <app-icon name="close" />
          </button>
        </header>
        @for (section of sections; track section.title) {
          <h3>{{ section.title }}</h3>
          <ul>
            @for (s of section.items; track s.label) {
              <li>
                <span>{{ s.label }}</span>
                <span class="keys">@for (k of s.keys; track $index) {<kbd>{{ k }}</kbd>}</span>
              </li>
            }
          </ul>
        }
      </div>
    }
  `,
  styles: `
    .backdrop { position: fixed; inset: 0; z-index: 100; background: rgba(3,4,10,.55); backdrop-filter: blur(6px); }
    .dialog {
      position: fixed; z-index: 101; top: 50%; left: 50%;
      width: min(520px, calc(100vw - 32px)); max-height: 86vh; overflow-y: auto;
      transform: translate(-50%, -50%);
      padding: 24px; border-radius: var(--radius-lg);
      background: var(--glass); backdrop-filter: blur(24px);
      border: 1px solid var(--border-strong); box-shadow: var(--shadow-lg);
      animation: pop .35s var(--spring) both; outline: none;
    }
    header { display: flex; align-items: center; gap: 12px; margin-bottom: 8px; }
    header h2 { flex: 1; font-size: 18px; letter-spacing: -0.02em; }
    .ico { display: grid; place-items: center; width: 36px; height: 36px; border-radius: 10px; color: #fff; background: var(--accent-grad); }
    h3 { margin: 18px 0 6px; font-size: 11.5px; letter-spacing: .07em; text-transform: uppercase; color: var(--text-muted); }
    li { display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 9px 0; border-bottom: 1px dashed var(--border); font-size: 14px; }
    li:last-child { border-bottom: 0; }
    .keys { display: inline-flex; gap: 4px; }
    @keyframes pop { from { opacity: 0; transform: translate(-50%, -46%) scale(.97); } }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ShortcutsDialog {
  protected readonly ui = inject(UiService);

  protected readonly sections = [
    {
      title: 'Geral',
      items: [
        { label: 'Abrir busca rápida', keys: ['Ctrl', 'K'] },
        { label: 'Buscar (alternativo)', keys: ['/'] },
        { label: 'Alternar tema', keys: ['T'] },
        { label: 'Mostrar atalhos', keys: ['?'] },
        { label: 'Fechar janelas e painéis', keys: ['Esc'] },
      ],
    },
    {
      title: 'Navegação (pressione G e depois a letra)',
      items: [
        { label: 'Ir para o início', keys: ['G', 'H'] },
        { label: 'Ir para trilhas', keys: ['G', 'T'] },
        { label: 'Ir para cursos', keys: ['G', 'C'] },
        { label: 'Ir para jornada', keys: ['G', 'J'] },
      ],
    },
    {
      title: 'Painel de curso',
      items: [
        { label: 'Curso anterior / próximo', keys: ['←', '→'] },
      ],
    },
  ];
}
