import { Injectable, computed, signal } from '@angular/core';

export type Lang = 'fr' | 'en';

const DICT = {
  fr: {
    nav: ['Accueil', 'À propos', 'Projets', 'Expériences', 'Parcours', 'Contact'],
    hero: {
      role: 'DATA ENGINEERING, CLOUD & IA',
      title1: 'De la donnée brute',
      title2: 'à des solutions concrètes',
      text: 'Je conçois des pipelines et des architectures Cloud pour transformer les données en ressources fiables, prêtes à être analysées et exploitées.',
      cta1: 'Voir mes projets',
      cta2: 'Me contacter',
    },
    about: {
      badge: 'A propos',
      title: 'Au delà du code, une <em>passion</em> pour la conception',
      p1: 'Élève ingénieur en Génie Informatique et Télécommunications à l’École Polytechnique de Thiès, je m’intéresse à la conception et au développement de solutions numériques.',
      p2: 'Du <strong>design</strong> des interfaces à la conception des API, en passant par l’<strong>ingénierie des données</strong> et les infrastructures <strong>Cloud</strong>, j’interviens sur différentes facettes de la construction d’applications et de systèmes intelligents.',
      p3: 'J’explore également le traitement des données en temps réel et les applications de l’<strong>intelligence artificielle</strong> dans des domaines tels que la santé, la mobilité et la finance.',
      traits: ['Curieuse', 'Rigoureuse', 'Créative', 'Autonome', 'Persévérante', 'Esprit d’analyse'],
    },
  },
  en: {
    nav: ['Home', 'About', 'Projects', 'Experience', 'Journey', 'Contact'],
    hero: {
      role: 'DATA ENGINEERING, CLOUD & AI',
      title1: 'From raw data',
      title2: 'to concrete solutions',
      text: 'I design pipelines and Cloud architectures that turn data into reliable resources, ready to be analysed and put to use.',
      cta1: 'See my projects',
      cta2: 'Contact me',
    },
    about: {
      badge: 'About',
      title: 'Beyond code, a <em>passion</em> for design',
      p1: 'Engineering student in Computer and Telecommunications Engineering at École Polytechnique de Thiès, I am interested in designing and building digital solutions.',
      p2: 'From interface <strong>design</strong> to API design, through <strong>data engineering</strong> and <strong>Cloud</strong> infrastructure, I work on many facets of building applications and intelligent systems.',
      p3: 'I also explore real-time data processing and applications of <strong>artificial intelligence</strong> in fields such as healthcare, mobility and finance.',
      traits: ['Curious', 'Rigorous', 'Creative', 'Autonomous', 'Persevering', 'Analytical mind'],
    },
  },
};

@Injectable({ providedIn: 'root' })
export class I18nService {
  lang = signal<Lang>(this.initial());
  t = computed(() => DICT[this.lang()]);

  set(l: Lang) {
    this.lang.set(l);
    try { localStorage.setItem('lang', l); } catch {}
    if (typeof document !== 'undefined') document.documentElement.lang = l;
  }

  private initial(): Lang {
    try {
      const v = localStorage.getItem('lang');
      return v === 'en' ? 'en' : 'fr';
    } catch {
      return 'fr';
    }
  }
}
