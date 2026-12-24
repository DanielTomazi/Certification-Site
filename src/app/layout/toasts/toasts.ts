import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { ToastService } from '../../core/services/toast.service';
import { Icon } from '../../shared/components/icon/icon';

@Component({
  selector: 'app-toasts',
  imports: [Icon],
  template: `
    @for (t of toast.toasts(); track t.id) {
      <div class="toast" role="status">
        <span class="ico"><app-icon [name]="t.icon" [size]="16" /></span>
        <span>{{ t.message }}</span>
        <button type="button" (click)="toast.dismiss(t.id)" aria-label="Fechar aviso">
          <app-icon name="close" [size]="14" />
        </button>
      </div>
    }
  `,
  styles: `
    :host {
      position: fixed;
      left: 50%;
      bottom: max(24px, env(safe-area-inset-bottom));
      z-index: 120;
      display: grid;
      gap: 10px;
      transform: translateX(-50%);
      width: min(420px, calc(100vw - 32px));
    }
    .toast {
      display: flex; align-items: center; gap: 12px;
      padding: 12px 12px 12px 14px;
      border-radius: 14px;
      background: var(--glass);
      backdrop-filter: blur(16px);
      border: 1px solid var(--border-strong);
      box-shadow: var(--shadow-lg);
      font-size: 14px; font-weight: 500;
      animation: toast-in 0.5s var(--spring) both;
      span:nth-child(2) { flex: 1; }
    }
    .ico {
      display: grid; place-items: center; width: 28px; height: 28px; border-radius: 8px;
      color: #fff; background: var(--accent-grad);
    }
    button { display: grid; place-items: center; width: 28px; height: 28px; border-radius: 8px; color: var(--text-muted); }
    button:hover { background: var(--surface-3); color: var(--text); }
    @keyframes toast-in { from { opacity: 0; transform: translateY(16px) scale(0.96); } }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Toasts {
  protected readonly toast = inject(ToastService);
}
