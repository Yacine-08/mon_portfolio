import { Component, computed, inject } from '@angular/core';
import { I18nService } from '../../core/i18n.service';

const EMAIL = 'mbayey@ept.edu.sn';
const LINKEDIN = 'https://www.linkedin.com/in/yacine-mbaye-9b45602b7';
const GITHUB = 'https://github.com/Yacine-08'; 

const TEXT = {
  fr: {
    section: 'Contact',
    tagline:
      'Concevoir des systèmes de données fiables et des architectures cloud qui servent des usages concrets.',
    quick: 'Liens rapides',
    info: 'Informations de contact',
    location: 'Sénégal, Dakar',
    social: 'Restons connectés',
    mailLabel: 'Envoyer un e-mail',
    subject: 'Prise de contact depuis votre portfolio',
    rights: 'Tous droits réservés.',
  },
  en: {
    section: 'Contact',
    tagline:
      'Designing reliable data systems and cloud architectures that serve real-world needs.',
    quick: 'Quick links',
    info: 'Contact information',
    location: 'Senegal, Dakar',
    social: 'Let’s stay connected',
    mailLabel: 'Send an email',
    subject: 'Getting in touch from your portfolio',
    rights: 'All rights reserved.',
  },
};

@Component({
  selector: 'app-contact',
  standalone: true,
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.scss',
})
export class ContactComponent {
  i18n = inject(I18nService);

  email = EMAIL;
  linkedin = LINKEDIN;
  github = GITHUB
  year = new Date().getFullYear();

  // i = position du libellé dans la liste `nav` du service de traduction
  links = [
    { id: 'home', i: 0 },
    { id: 'experience', i: 3 },
    { id: 'about', i: 1 },
    { id: 'path', i: 4 },
    { id: 'projects', i: 2 },
    { id: 'contact', i: 5 },
  ];

  t = computed(() => TEXT[this.i18n.lang()]);
  mailto = computed(() => `mailto:${EMAIL}?subject=${encodeURIComponent(this.t().subject)}`);
}