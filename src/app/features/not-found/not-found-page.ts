import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { UiService } from '../../core/services/ui.service';
import { Icon } from '../../shared/components/icon/icon';

@Component({
  selector: 'app-not-found-page',
  imports: [RouterLink, Icon],
  template: `
    <section class="wrap container">
      <span class="code mono" aria-hidden="true">404</span>
      <h1>Página não encontrada</h1>
      <p class="soft">O endereço pode ter mudado ou nunca ter existido. Que tal procurar pelo que você precisa?</p>
      <div class="actions">
        <a routerLink="/" class="btn btn--primary"><app-icon name="home" /> Voltar ao início</a>
        <button type="button" class="btn btn--ghost" (click)="ui.openPalette()"><app-icon name="search" /> Buscar</button>
      </div>
    </section>
  `,
  styles: `
    .wrap {
      min-height: 80vh; display: grid; place-content: center; justify-items: center; text-align: center;
      padding-top: var(--header-h);
    }
    .code {
      font-size: clamp(6rem, 22vw, 12rem); font-weight: 700; line-height: 1; letter-spacing: -0.06em;
      background: var(--accent-grad); -webkit-background-clip: text; background-clip: text; color: transparent;
      filter: drop-shadow(0 20px 60px rgba(124, 108, 255, 0.45));
    }
    h1 { margin-top: 12px; font-size: clamp(1.6rem, 4vw, 2.2rem); letter-spacing: -0.03em; }
    p { margin-top: 12px; max-width: 440px; }
    .actions { display: flex; flex-wrap: wrap; justify-content: center; gap: 12px; margin-top: 28px; }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NotFoundPage {
  protected readonly ui = inject(UiService);
}
