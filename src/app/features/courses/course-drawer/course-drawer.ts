import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  computed,
  effect,
  inject,
  input,
  signal,
  untracked,
  viewChild,
} from '@angular/core';
import { DOCUMENT } from '@angular/common';
import { Title } from '@angular/platform-browser';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { CatalogService } from '../../../core/services/catalog.service';
import { ShareService } from '../../../core/services/share.service';
import { UiService } from '../../../core/services/ui.service';
import { daysBetween, formatDate } from '../../../core/utils/format';
import { Icon } from '../../../shared/components/icon/icon';
import { TechBadge } from '../../../shared/components/tech-badge/tech-badge';

@Component({
  selector: 'app-course-drawer',
  imports: [RouterLink, Icon, TechBadge],
  templateUrl: './course-drawer.html',
  styleUrl: './course-drawer.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '(document:keydown)': 'onKey($event)',
    '[class.closing]': 'closing()',
  },
})
export class CourseDrawer {
  protected readonly catalog = inject(CatalogService);
  protected readonly share = inject(ShareService);
  private readonly ui = inject(UiService);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);
  private readonly doc = inject(DOCUMENT);
  private readonly title = inject(Title);
  private readonly panel = viewChild<ElementRef<HTMLElement>>('panel');

  /** Vem do parâmetro de rota :slug (withComponentInputBinding). */
  readonly slug = input.required<string>();

  protected readonly course = computed(() => this.catalog.course(this.slug()));
  protected readonly tech = computed(() => (this.course() ? this.catalog.tech[this.course()!.tech] : null));
  protected readonly area = computed(() => (this.course() ? this.catalog.areas[this.course()!.area] : null));
  protected readonly track = computed(() => {
    const id = this.course()?.track;
    return id ? this.catalog.track(id) : undefined;
  });
  protected readonly stepIndex = computed(() =>
    this.track() ? this.track()!.courses.findIndex((c) => c.slug === this.slug()) : -1,
  );
  protected readonly related = computed(() => (this.course() ? this.catalog.related(this.course()!) : []));
  protected readonly neighbors = computed(() => (this.course() ? this.catalog.neighbors(this.course()!) : {}));
  protected readonly duration = computed(() =>
    this.course() ? daysBetween(this.course()!.start, this.course()!.end) : 0,
  );
  protected readonly position = computed(() => {
    const i = this.catalog.chronological.findIndex((c) => c.slug === this.slug());
    return { n: i + 1, total: this.catalog.chronological.length };
  });

  protected readonly fmt = formatDate;
  protected readonly closing = signal(false);

  /** Arrastar para fechar (gaveta inferior no celular). */
  protected readonly dragY = signal(0);
  protected readonly dragging = signal(false);
  private dragStart = 0;
  private dragStartTime = 0;
  private previousTitle = this.title.getTitle();
  private lastFocused = this.doc.activeElement as HTMLElement | null;

  constructor() {
    this.doc.body.classList.add('no-scroll');

    effect(() => {
      const c = this.course();
      untracked(() => {
        if (!c) {
          this.router.navigate(['/cursos'], { queryParamsHandling: 'preserve', replaceUrl: true });
          return;
        }
        this.title.setTitle(`${c.title} · Daniel Tomazi`);
        this.panel()?.nativeElement.scrollTo({ top: 0 });
        setTimeout(() => this.panel()?.nativeElement.focus({ preventScroll: true }));
      });
    });

    inject(DestroyRef).onDestroy(() => {
      this.doc.body.classList.remove('no-scroll');
      this.title.setTitle(this.previousTitle);
      this.lastFocused?.focus?.({ preventScroll: true });
    });
  }

  protected close(): void {
    if (this.closing()) return;
    this.closing.set(true);
    setTimeout(
      () => this.router.navigate(['../'], { relativeTo: this.route, queryParamsHandling: 'preserve' }),
      220,
    );
  }

  protected go(slug?: string): void {
    if (slug) this.router.navigate(['../', slug], { relativeTo: this.route, queryParamsHandling: 'preserve', replaceUrl: true });
  }

  protected onKey(e: KeyboardEvent): void {
    if (this.ui.paletteOpen() || this.ui.shortcutsOpen()) return;
    if (e.key === 'Escape') {
      e.preventDefault();
      this.close();
    } else if (e.key === 'ArrowRight' && !e.altKey) {
      this.go(this.neighbors().next?.slug);
    } else if (e.key === 'ArrowLeft' && !e.altKey) {
      this.go(this.neighbors().prev?.slug);
    }
  }

  protected copy(): void {
    this.share.copyLink();
  }

  protected onDragStart(e: PointerEvent): void {
    if (innerWidth > 760 || (e.target as HTMLElement).closest("button")) return;
    this.dragging.set(true);
    this.dragStart = e.clientY;
    this.dragStartTime = performance.now();
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
  }

  protected onDragMove(e: PointerEvent): void {
    if (!this.dragging()) return;
    this.dragY.set(Math.max(0, e.clientY - this.dragStart));
  }

  protected onDragEnd(): void {
    if (!this.dragging()) return;
    const dy = this.dragY();
    const velocity = dy / Math.max(1, performance.now() - this.dragStartTime);
    this.dragging.set(false);
    if (dy > 140 || velocity > 0.6) this.close();
    else this.dragY.set(0);
  }
}
