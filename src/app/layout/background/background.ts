import { ChangeDetectionStrategy, Component } from '@angular/core';

/** Fundo fixo: aurora animada, grade com máscara e textura de ruído. */
@Component({
  selector: 'app-background',
  template: `
    <div class="aurora">
      <span class="blob b1"></span>
      <span class="blob b2"></span>
      <span class="blob b3"></span>
    </div>
    <div class="grid"></div>
    <svg class="noise" aria-hidden="true">
      <filter id="noise-filter">
        <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="3" stitchTiles="stitch" />
      </filter>
      <rect width="100%" height="100%" filter="url(#noise-filter)" />
    </svg>
  `,
  styles: `
    :host {
      position: fixed;
      inset: 0;
      z-index: -1;
      pointer-events: none;
      overflow: hidden;
    }
    .aurora {
      position: absolute;
      inset: -20% -10% auto;
      height: 110vh;
      opacity: var(--aurora-opacity);
      filter: blur(90px) saturate(140%);
      mask-image: linear-gradient(to bottom, #000 30%, transparent 85%);
    }
    .blob {
      position: absolute;
      border-radius: 50%;
      mix-blend-mode: screen;
      animation: drift 22s var(--ease-in-out) infinite alternate;
    }
    [data-theme='light'] :host .blob { mix-blend-mode: multiply; }
    .b1 { width: 46vw; height: 46vw; left: 8%; top: 4%; background: #6d5dfc; }
    .b2 { width: 38vw; height: 38vw; right: 6%; top: 0; background: #0ea5e9; animation-duration: 26s; animation-delay: -6s; }
    .b3 { width: 32vw; height: 32vw; left: 42%; top: 28%; background: #c026d3; opacity: 0.6; animation-duration: 30s; animation-delay: -12s; }
    .grid {
      position: absolute;
      inset: 0;
      background-image:
        linear-gradient(var(--grid-line) 1px, transparent 1px),
        linear-gradient(90deg, var(--grid-line) 1px, transparent 1px);
      background-size: 64px 64px;
      mask-image: radial-gradient(ellipse 80% 55% at 50% 0%, #000 35%, transparent 75%);
    }
    .noise {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      opacity: var(--noise-opacity);
    }
    @keyframes drift {
      0% { transform: translate3d(0, 0, 0) scale(1); }
      50% { transform: translate3d(6vw, 4vh, 0) scale(1.12); }
      100% { transform: translate3d(-4vw, 8vh, 0) scale(0.95); }
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Background {}
