import { Component, HostListener, inject, signal } from '@angular/core';
import { I18nService } from '../../core/i18n.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.scss',
})
export class NavbarComponent {
  i18n = inject(I18nService);
  ids = ['home', 'about', 'projects', 'experience', 'path', 'contact'];
  active = signal('home');
  scrolled = signal(false);
  open = signal(false);

  @HostListener('window:scroll')
  onScroll() {
    const y = window.scrollY;
    this.scrolled.set(y > 10);
    let current = this.ids[0];
    for (const id of this.ids) {
      const el = document.getElementById(id);
      if (el && el.getBoundingClientRect().top + y - 180 <= y) current = id;
    }
    this.active.set(current);
  }
}
