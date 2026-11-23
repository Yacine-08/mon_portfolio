import {
  AfterViewInit,
  Component,
  ElementRef,
  HostListener,
  OnDestroy,
  computed,
  inject,
  signal,
} from '@angular/core';
import { I18nService } from '../../core/i18n.service';
import { HEADER, PROJECTS, UI } from './projects.data';

@Component({
  selector: 'app-projects',
  standalone: true,
  templateUrl: './projects.component.html',
  styleUrl: './projects.component.scss',
})
export class ProjectsComponent implements AfterViewInit, OnDestroy {
  i18n = inject(I18nService);
  private host = inject<ElementRef<HTMLElement>>(ElementRef);

  header = computed(() => HEADER[this.i18n.lang()]);
  ui = computed(() => UI[this.i18n.lang()]);
  items = computed(() => PROJECTS.map((p) => ({ id: p.id, ...p[this.i18n.lang()] })));

  // Pastilles de l'illustration TouchTrack (4 couches × 6 plateformes)
  tiles = Array.from({ length: 24 }, (_, k) => ({
    k,
    x: 67 + (k % 6) * 46,
    y: 30 + Math.floor(k / 6) * 34,
    s: k === 8 ? 'warn' : k === 17 ? 'crit' : 'ok',
  }));

  current = signal(0);
  manual = signal(false);
  inView = signal(false);

  // Pop-up
  openIdx = signal<number | null>(null);
  closing = signal(false);
  activeList = computed(() => {
    const i = this.openIdx();
    return i === null ? [] : [{ ...this.items()[i], idx: i }];
  });

  private timer: ReturnType<typeof setInterval> | null = null;
  private io?: IntersectionObserver;
  private listObserver?: ResizeObserver;
  private reduced = false;
  private opener: HTMLElement | null = null;
  private prevOverflow = '';

  ngAfterViewInit() {
    if (typeof window === 'undefined') return;
    this.reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;

    if (typeof IntersectionObserver === 'undefined') {
      this.inView.set(true);
      this.start();
      return;
    }
    this.io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            this.inView.set(true);
            this.start();
            requestAnimationFrame(() => {
              const list = this.host.nativeElement.querySelector<HTMLElement>('.list');
              if (list) this.syncPreviewHeight(list);
            });
          } else {
            this.stop();
          }
        }),
      { threshold: 0.25 }
    );
    this.io.observe(this.host.nativeElement);

    const list = this.host.nativeElement.querySelector<HTMLElement>('.list');
    if (list && typeof ResizeObserver !== 'undefined') {
      this.listObserver = new ResizeObserver(() => this.syncPreviewHeight(list));
      this.listObserver.observe(list);
    }
    if (list) this.syncPreviewHeight(list);
  }

  ngOnDestroy() {
    this.stop();
    this.io?.disconnect();
    this.listObserver?.disconnect();
    if (this.openIdx() !== null) document.body.style.overflow = this.prevOverflow;
  }

  private syncPreviewHeight(list: HTMLElement) {
    if (window.innerWidth <= 920) {
      this.host.nativeElement.style.removeProperty('--project-list-height');
      return;
    }
    this.host.nativeElement.style.setProperty('--project-list-height', `${list.getBoundingClientRect().height}px`);
  }

  /** Aperçu au survol / focus (stoppe l'auto-play) */
  select(i: number) {
    this.manual.set(true);
    this.stop();
    this.current.set(i);
  }

  /** Ouvre le pop-up */
  open(i: number) {
    if (this.openIdx() !== null) return;
    this.select(i);
    this.opener = document.activeElement as HTMLElement | null;
    this.prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    this.openIdx.set(i);
    setTimeout(() => this.host.nativeElement.querySelector<HTMLElement>('.x')?.focus(), 60);
  }

  close() {
    if (this.openIdx() === null || this.closing()) return;
    this.closing.set(true);
    setTimeout(() => {
      this.openIdx.set(null);
      this.closing.set(false);
      document.body.style.overflow = this.prevOverflow;
      this.opener?.focus?.();
    }, 240);
  }

  /** Projet précédent / suivant dans le pop-up */
  go(d: number) {
    const n = this.items().length;
    const i = (((this.openIdx() ?? 0) + d) % n + n) % n;
    this.openIdx.set(i);
    this.current.set(i);
  }

  neighbor(i: number, d: number) {
    const n = this.items().length;
    return this.items()[(((i + d) % n) + n) % n].title;
  }

  pad(n: number) {
    return String(n).padStart(2, '0');
  }

  @HostListener('document:keydown', ['$event'])
  onKey(e: KeyboardEvent) {
    if (this.openIdx() === null) return;
    if (e.key === 'Escape') this.close();
    else if (e.key === 'ArrowRight') this.go(1);
    else if (e.key === 'ArrowLeft') this.go(-1);
    else if (e.key === 'Tab') this.trap(e);
  }

  private trap(e: KeyboardEvent) {
    const panel = this.host.nativeElement.querySelector<HTMLElement>('.panel');
    if (!panel) return;
    const f = Array.from(
      panel.querySelectorAll<HTMLElement>('button, [href], [tabindex]:not([tabindex="-1"])')
    );
    if (!f.length) return;
    const first = f[0];
    const last = f[f.length - 1];
    const active = document.activeElement;
    if (!panel.contains(active) || (e.shiftKey && active === first)) {
      e.preventDefault();
      (e.shiftKey ? last : first).focus();
    } else if (!e.shiftKey && active === last) {
      e.preventDefault();
      first.focus();
    }
  }

  private start() {
    if (this.reduced || this.manual() || this.timer) return;
    this.timer = setInterval(() => this.current.update((c) => (c + 1) % PROJECTS.length), 5200);
  }

  private stop() {
    if (this.timer) clearInterval(this.timer);
    this.timer = null;
  }
}
