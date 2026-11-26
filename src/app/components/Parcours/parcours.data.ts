export interface MedalText {
  title: string;
  text: string;
  tag: string;
  sup: string;
}

export interface Medal {
  id: 'pas' | 'repfis' | 'skytech';
  rank: string; // vide = médaille avec une étoile
  c: [string, string, string]; // dégradé du métal
  r: [string, string]; // rubans
  clasp: string;
  ink: string;
  fr: MedalText;
  en: MedalText;
}

export const TEXT = {
  fr: {
    badge: 'Parcours',
    // title1: 'Se former, ',
    // title2: 'se mesurer.',
    // intro:
    //   'Des bancs de l’école aux podiums des hackathons : la formation d’ingénieure et les distinctions qui la prolongent.',
    education: 'Formation',
    awards: 'Distinctions',
    ept: {
      title: 'École Polytechnique de Thiès (EPT)',
      sub: 'Génie Informatique et Télécommunications',
      status: 'Diplôme d’ingénieur · En cours',
    },
    bac: {
      title: 'Lycée Seydina Limamou Laye',
      sub: 'Baccalauréat scientifique – Série S1',
      status: 'Mention Bien',
    },
  },
  en: {
    badge: 'Journey',
    title1: 'Learning, ',
    title2: 'competing.',
    intro:
      'From the school benches to hackathon podiums: an engineer’s training and the distinctions that extend it.',
    education: 'Education',
    awards: 'Awards',
    ept: {
      title: 'École Polytechnique de Thiès (EPT)',
      sub: 'Computer Engineering and Telecommunications',
      status: 'Engineering degree · In progress',
    },
    bac: {
      title: 'Lycée Seydina Limamou Laye',
      sub: 'Scientific baccalaureate – S1 track',
      status: 'Mention Bien (with merit)',
    },
  },
};

export const MEDALS: Medal[] = [
  {
    id: 'pas',
    rank: '2',
    c: ['#F1F3F8', '#B9C0CF', '#8A93A8'],
    r: ['#6B46D6', '#4B2FB0'],
    clasp: '#8A93A8',
    ink: '#4A5166',
    fr: { title: '2ᵉ place – PAS Challenge', text: 'Projet Fast Move', tag: 'Fast Move', sup: 'e' },
    en: { title: '2nd place – PAS Challenge', text: 'Fast Move project', tag: 'Fast Move', sup: 'nd' },
  },
  {
    id: 'repfis',
    rank: '3',
    c: ['#F3D2AE', '#CC8A52', '#9A5F2F'],
    r: ['#6B46D6', '#4B2FB0'],
    clasp: '#9A5F2F',
    ink: '#6E4120',
    fr: { title: '3ᵉ place – REPFIS', text: 'Projet Fast Move', tag: 'Fast Move', sup: 'e' },
    en: { title: '3rd place – REPFIS', text: 'Fast Move project', tag: 'Fast Move', sup: 'rd' },
  },
  {
    id: 'skytech',
    rank: '',
    c: ['#B9A0FF', '#7A55E6', '#4B2FB0'],
    r: ['#2E1F6B', '#1B1250'],
    clasp: '#4B2FB0',
    ink: '#ffffff',
    fr: {
      title: 'Finaliste – SkyTech Days Hackathon',
      text: 'Participation à un challenge d’innovation technologique',
      tag: 'Hackathon',
      sup: '',
    },
    en: {
      title: 'Finalist – SkyTech Days Hackathon',
      text: 'Took part in a technology innovation challenge',
      tag: 'Hackathon',
      sup: '',
    },
  },
];
