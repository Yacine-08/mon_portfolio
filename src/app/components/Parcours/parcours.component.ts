import { AfterViewInit, Component, ElementRef, OnDestroy, computed, inject, signal } from '@angular/core';
import { I18nService } from '../../core/i18n.service';
import { MEDALS, TEXT } from './parcours.data';

@Component({
  selector: 'app-parcours',
  standalone: true,
  templateUrl: './parcours.component.html',
  styleUrl: './parcours.component.scss',
})
export class ParcoursComponent implements AfterViewInit, OnDestroy {
  i18n = inject(I18nService);
  private host = inject<ElementRef<HTMLElement>>(ElementRef);

  t = computed(() => TEXT[this.i18n.lang()]);
  medals = computed(() => MEDALS.map((m) => ({ ...m, ...m[this.i18n.lang()] })));

  inView = signal(false);
  caseIn = signal(false);

  private io?: IntersectionObserver;

  ngAfterViewInit() {
    if (typeof window === 'undefined') return;

    if (typeof IntersectionObserver === 'undefined') {
      this.inView.set(true);
      this.caseIn.set(true);
      return;
    }

    const root = this.host.nativeElement;
    const sec = root.querySelector<HTMLElement>('.sec');
    const vitrine = root.querySelector<HTMLElement>('.case');
    if (!sec || !vitrine) return;

    this.io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          if (e.target === sec) this.inView.set(true);
          else this.caseIn.set(true);
          this.io?.unobserve(e.target);
        }),
      { threshold: 0.15 }
    );

    this.io.observe(sec);
    this.io.observe(vitrine);
  }

  ngOnDestroy() {
    this.io?.disconnect();
  }
}
