import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { Reveal } from '../../directives/reveal';

@Component({
  selector: 'app-section-heading',
  imports: [Reveal],
  template: `
    <div class="heading" appReveal [class.center]="align() === 'center'">
      @if (kicker()) {
        <span class="kicker">{{ kicker() }}</span>
      }
      <h2 class="title">{{ title() }}</h2>
      @if (description()) {
        <p class="desc">{{ description() }}</p>
      }
      <ng-content />
    </div>
  `,
  styles: `
    .heading { max-width: 720px; margin-bottom: clamp(32px, 5vw, 52px); }
    .center { margin-inline: auto; text-align: center; }
    .kicker {
      display: inline-flex; align-items: center; gap: 10px;
      font-family: var(--font-mono); font-size: 12.5px; font-weight: 700;
      letter-spacing: 0.08em; text-transform: uppercase; color: var(--accent-soft);
    }
    .kicker::before {
      content: ''; width: 22px; height: 2px; border-radius: 2px;
      background: var(--accent-grad);
    }
    .center .kicker::after {
      content: ''; width: 22px; height: 2px; border-radius: 2px;
      background: var(--accent-grad);
    }
    .title {
      margin-top: 14px;
      font-size: clamp(1.9rem, 3.6vw, 2.75rem);
      font-weight: 800; letter-spacing: -0.035em; line-height: 1.1;
      text-wrap: balance;
    }
    .desc { margin-top: 14px; color: var(--text-soft); font-size: 1.075rem; text-wrap: pretty; }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SectionHeading {
  readonly kicker = input<string>('');
  readonly title = input.required<string>();
  readonly description = input<string>('');
  readonly align = input<'left' | 'center'>('left');
}
