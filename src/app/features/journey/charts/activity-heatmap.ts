import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { Course } from '../../../core/models/catalog.models';
import { CatalogService } from '../../../core/services/catalog.service';
import { formatDate, monthShort, toIsoDate } from '../../../core/utils/format';

interface Cell {
  iso: string;
  hours: number;
  courses: Course[];
  level: number;
  inYear: boolean;
}

const DAYS = ['Dom', '', 'Ter', '', 'Qui', '', 'Sáb'];

/** Calendário de atividade ao estilo GitHub: um quadrado por dia, cor pela carga concluída. */
@Component({
  selector: 'app-activity-heatmap',
  template: `
    <div class="head">
      <div class="segmented" role="tablist" aria-label="Ano">
        @for (y of years; track y) {
          <button type="button" role="tab" [attr.aria-pressed]="year() === y" [attr.aria-selected]="year() === y" (click)="year.set(y)">{{ y }}</button>
        }
      </div>
      <div class="kpis">
        <span><b class="mono">{{ summary().days }}</b> dias com conclusões</span>
        <span><b class="mono">{{ summary().hours }}h</b> no ano</span>
      </div>
    </div>

    <div class="scroller">
      <div class="cal" [style.--weeks]="weeks().length">
        <div class="months">
          @for (m of monthLabels(); track m.col) {
            <span [style.grid-column]="m.col + 1">{{ m.label }}</span>
          }
        </div>
        <div class="days">
          @for (d of dayLabels; track $index) {
            <span>{{ d }}</span>
          }
        </div>
        <div class="grid" role="grid" [attr.aria-label]="'Atividade em ' + year()">
          @for (week of weeks(); track $index) {
            @for (c of week; track c.iso) {
              <button
                type="button"
                class="cell"
                [class.out]="!c.inYear"
                [attr.data-level]="c.level"
                [attr.aria-label]="label(c)"
                [attr.tabindex]="c.hours ? 0 : -1"
                (pointerenter)="hovered.set(c)"
                (pointerleave)="hovered.set(null)"
                (focus)="hovered.set(c)"
                (blur)="hovered.set(null)"
              ></button>
            }
          }
        </div>
      </div>
    </div>

    <div class="foot">
      <p class="info" aria-live="polite">
        @if (hovered(); as h) {
          <b>{{ fmt(h.iso) }}</b>:
          @if (h.hours) {
            {{ h.courses.length }} {{ h.courses.length === 1 ? 'curso concluído' : 'cursos concluídos' }}, {{ h.hours }}h
            <span class="muted">({{ titles(h) }})</span>
          } @else {
            <span class="muted">nenhuma conclusão</span>
          }
        } @else {
          <span class="muted">Passe o mouse sobre um dia para ver os detalhes.</span>
        }
      </p>
      <div class="scale">
        Menos
        @for (l of [0, 1, 2, 3, 4]; track l) {
          <i class="cell" [attr.data-level]="l"></i>
        }
        Mais
      </div>
    </div>
  `,
  styles: `
    :host { display: block; }
    .head { display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 12px; margin-bottom: 18px; }
    .segmented button { height: 34px; }
    .kpis { display: flex; gap: 18px; font-size: 13px; color: var(--text-soft); }
    .kpis b { color: var(--text); }
    .scroller { overflow-x: auto; padding-bottom: 6px; }
    .cal {
      --cell: 13px; --gap: 3px;
      display: grid; grid-template-columns: 32px auto; grid-template-rows: 18px auto;
      width: max-content;
    }
    .months {
      grid-column: 2; display: grid;
      grid-template-columns: repeat(var(--weeks), var(--cell)); column-gap: var(--gap);
      font-size: 11px; color: var(--text-muted);
    }
    .months span { white-space: nowrap; }
    .days { display: grid; grid-template-rows: repeat(7, var(--cell)); row-gap: var(--gap); font-size: 10.5px; color: var(--text-muted); line-height: var(--cell); }
    .grid {
      display: grid; grid-auto-flow: column;
      grid-template-rows: repeat(7, var(--cell)); grid-auto-columns: var(--cell); gap: var(--gap);
    }
    .cell {
      width: var(--cell); height: var(--cell); border-radius: 3px; padding: 0;
      background: var(--surface-3); display: block;
      transition: transform .15s var(--ease), box-shadow .15s;
    }
    button.cell:hover, button.cell:focus-visible { transform: scale(1.35); outline: none; box-shadow: 0 0 0 2px var(--text); z-index: 1; position: relative; }
    .cell.out { opacity: 0.25; }
    .cell[data-level='1'] { background: color-mix(in srgb, #7c6cff 35%, var(--surface-3)); }
    .cell[data-level='2'] { background: color-mix(in srgb, #7c6cff 60%, var(--surface-3)); }
    .cell[data-level='3'] { background: #8b7dff; }
    .cell[data-level='4'] { background: linear-gradient(135deg, #a78bfa, #22d3ee); box-shadow: 0 0 10px rgba(124,108,255,.6); }
    .foot { display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 12px; margin-top: 14px; font-size: 13px; }
    .info { min-height: 20px; color: var(--text-soft); }
    .info b { color: var(--text); }
    .scale { display: inline-flex; align-items: center; gap: 4px; font-size: 11.5px; color: var(--text-muted); }
    .scale .cell { --cell: 11px; }
    @media (min-width: 1100px) { .cal { --cell: 15px; --gap: 4px; } }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ActivityHeatmap {
  private readonly catalog = inject(CatalogService);
  protected readonly years = this.catalog.years.map((y) => y.year);
  protected readonly year = signal(
    [...this.catalog.years].sort((a, b) => b.hours - a.hours)[0].year,
  );
  protected readonly hovered = signal<Cell | null>(null);
  protected readonly dayLabels = DAYS;
  protected readonly fmt = formatDate;

  private readonly byDay = (() => {
    const map = new Map<string, Course[]>();
    for (const c of this.catalog.courses) map.set(c.end, [...(map.get(c.end) ?? []), c]);
    return map;
  })();

  protected readonly weeks = computed(() => {
    const y = this.year();
    const start = new Date(y, 0, 1);
    start.setDate(start.getDate() - start.getDay()); // domingo anterior
    const end = new Date(y, 11, 31);
    end.setDate(end.getDate() + (6 - end.getDay()));

    const weeks: Cell[][] = [];
    const d = new Date(start);
    while (d <= end) {
      const week: Cell[] = [];
      for (let i = 0; i < 7; i++) {
        const iso = toIsoDate(d);
        const courses = this.byDay.get(iso) ?? [];
        const hours = courses.reduce((s, c) => s + c.hours, 0);
        week.push({ iso, hours, courses, level: this.level(hours), inYear: d.getFullYear() === y });
        d.setDate(d.getDate() + 1);
      }
      weeks.push(week);
    }
    return weeks;
  });

  protected readonly monthLabels = computed(() => {
    const out: { col: number; label: string }[] = [];
    this.weeks().forEach((week, col) => {
      const first = week.find((c) => c.inYear && c.iso.endsWith('-01'));
      if (first) out.push({ col, label: monthShort(Number(first.iso.slice(5, 7)) - 1) });
    });
    return out;
  });

  protected readonly summary = computed(() => {
    const cells = this.weeks().flat().filter((c) => c.inYear && c.hours);
    return { days: cells.length, hours: cells.reduce((s, c) => s + c.hours, 0) };
  });

  private level(h: number): number {
    if (!h) return 0;
    if (h <= 6) return 1;
    if (h <= 10) return 2;
    if (h <= 24) return 3;
    return 4;
  }

  protected label(c: Cell): string {
    return c.hours ? `${formatDate(c.iso)}: ${c.hours} horas concluídas` : `${formatDate(c.iso)}: sem conclusões`;
  }

  protected titles(c: Cell): string {
    const names = c.courses.map((x) => x.title.split(':')[0]);
    return [...new Set(names)].slice(0, 3).join(', ') + (c.courses.length > 3 ? '…' : '');
  }
}
