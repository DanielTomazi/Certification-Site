import { Injectable, signal } from '@angular/core';
import { IconName } from '../../shared/components/icon/icons';

export interface Toast {
  id: number;
  message: string;
  icon: IconName;
}

@Injectable({ providedIn: 'root' })
export class ToastService {
  private nextId = 1;
  readonly toasts = signal<Toast[]>([]);

  show(message: string, icon: IconName = 'check', duration = 2800): void {
    const toast: Toast = { id: this.nextId++, message, icon };
    this.toasts.update((list) => [...list.slice(-2), toast]);
    setTimeout(() => this.dismiss(toast.id), duration);
  }

  dismiss(id: number): void {
    this.toasts.update((list) => list.filter((t) => t.id !== id));
  }
}
