import { AfterViewInit, Component, ElementRef, OnDestroy, computed, inject, signal } from '@angular/core';
import { I18nService } from '../../core/i18n.service';
import { EXPERIENCES, UI, HEADER } from './experiences.data';

@Component({
  selector: 'app-experiences',
  standalone: true,
  templateUrl: './experiences.component.html',
  styleUrl: './experiences.component.scss',
})
export class ExperiencesComponent implements AfterViewInit, OnDestroy {
  i18n = inject(I18nService);
  private host = inject<ElementRef<HTMLElement>>(ElementRef);

  header = computed(() => HEADER[this.i18n.lang()]);
  ui = computed(() => UI[this.i18n.lang()]);
  items = computed(() =>
    EXPERIENCES.map((e) => ({
      id: e.id,
      current: e.current,
      delay: e.delay,
      ...e[this.i18n.lang()],
    }))
  );

  tlIn = signal(false);
  cardIn = signal<boolean[]>(EXPERIENCES.map(() => false));

  private io?: IntersectionObserver;

  ngAfterViewInit() {
    if (typeof window === 'undefined') return;

    if (typeof IntersectionObserver === 'undefined') {
      this.tlIn.set(true);
      this.cardIn.set(EXPERIENCES.map(() => true));
      return;
    }

    const root = this.host.nativeElement;
    const tl = root.querySelector<HTMLElement>('.tl');
    const cards = Array.from(root.querySelectorAll<HTMLElement>('.xp'));
    if (!tl) return;

    this.io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          if (e.target === tl) {
            this.tlIn.set(true);
          } else {
            const i = cards.indexOf(e.target as HTMLElement);
            if (i > -1) this.cardIn.update((a) => a.map((v, k) => (k === i ? true : v)));
          }
          this.io?.unobserve(e.target);
        }),
      { threshold: 0.18 }
    );

    this.io.observe(tl);
    cards.forEach((c) => this.io!.observe(c));
  }

  ngOnDestroy() {
    this.io?.disconnect();
  }

  pad(n: number) {
    return String(n).padStart(2, '0');
  }
}
