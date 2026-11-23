export interface Mission {
  verb: string;
  rest: string;
}

export interface ExperienceText {
  company: string;
  kind: string;
  period: string;
  duration: string;
  live: string;
  title1: string;
  title2: string;
  project: string;
  projectText: string;
  tags: string[];
  missions: Mission[];
}

export interface Experience {
  id: 'touchtrack' | 'guichet';
  current: boolean;
  delay: string;
  fr: ExperienceText;
  en: ExperienceText;
}

export const HEADER = {
  fr: {
    badge: 'Expériences',
    intro:
      'Du back office d’une application métier à la supervision des données sur Google Cloud : deux stages complémentaires, du développement backend à l’ingénierie des données.',
  },
  en: {
    badge: 'Experience',
    title1: 'Two experiences ',
    title2: 'at InTouch.',
    intro:
      'From the back office of a business application to data monitoring on Google Cloud: two complementary internships, from backend development to data engineering.',
  },
};

export const UI = {
  fr: { project: 'Projet', achievements: 'Réalisations' },
  en: { project: 'Project', achievements: 'Achievements' },
};

export const EXPERIENCES: Experience[] = [
  {
    id: 'touchtrack',
    current: true,
    delay: '.2s',
    fr: {
      company: 'InTouch SA',
      kind: 'Stage en entreprise',
      period: 'Juillet 2026 – Novembre 2026',
      duration: '5 mois',
      live: 'Expérience actuelle',
      title1: 'Stage – ',
      title2: 'Data Engineering & Cloud',
      project: 'TouchTrack',
      projectText:
        'Participation au développement d’une plateforme de supervision et d’observabilité des données sur Google Cloud.',
      tags: ['BigQuery', 'Dataform', 'GCP', 'Spring-Boot', 'Angular', 'Terraform'],
      missions: [
        { verb: 'Concevoir et créer', rest: 'les tables dans BigQuery.' },
        { verb: 'Développer', rest: 'les mécanismes d’ingestion et de centralisation des données.' },
        { verb: 'Développer', rest: 'des API pour exposer les données et les fonctionnalités de la plateforme.' },
        { verb: 'Concevoir et développer', rest: 'des tableaux de bord de supervision.' },
        { verb: 'Contribuer', rest: 'à la mise en place des règles de monitoring.' },
      ],
    },
    en: {
      company: 'InTouch SA',
      kind: 'Company internship',
      period: 'July 2026 – November 2026',
      duration: '5 months',
      live: 'Current experience',
      title1: 'Internship – ',
      title2: 'Data Engineering & Cloud',
      project: 'TouchTrack',
      projectText:
        'Contributing to the development of a data monitoring and observability platform on Google Cloud.',
      tags: ['BigQuery', 'Dataform', 'GCP', 'Spring-Boot', 'Angular', 'Terraform'],
      missions: [
        { verb: 'Design and build', rest: 'tables in BigQuery.' },
        { verb: 'Develop', rest: 'the data ingestion and centralisation mechanisms.' },
        { verb: 'Develop', rest: 'APIs exposing the platform’s data and features.' },
        { verb: 'Design and build', rest: 'monitoring dashboards.' },
        { verb: 'Contribute', rest: 'to setting up the monitoring rules.' },
      ],
    },
  },
  {
    id: 'guichet',
    current: false,
    delay: '.5s',
    fr: {
      company: 'InTouch',
      kind: 'Stage en entreprise',
      period: 'Juillet 2025 – Octobre 2025',
      duration: '4 mois',
      live: '',
      title1: 'Stage – ',
      title2: 'Développement Backend',
      project: 'Back Office Guichet Unique, TotalEnergies',
      projectText:
        'Participation à la modernisation d’une application métier, avec migration progressive d’une architecture ZK/JEE vers un environnement Spring Boot et Vaadin.',
      tags: ['Java', 'Spring Boot', 'Vaadin', 'Keycloak', 'Spring Security', 'Spring Data JPA'],
      missions: [
        { verb: 'Développer et moderniser', rest: 'des fonctionnalités Backend.' },
        { verb: 'Participer', rest: 'à la mise en place de l’authentification et de la gestion des accès.' },
        { verb: 'Développer', rest: 'des fonctionnalités liées aux opérations transactionnelles.' },
        { verb: 'Contribuer', rest: 'aux tableaux de bord KPI et aux exports Excel.' },
      ],
    },
    en: {
      company: 'InTouch',
      kind: 'Company internship',
      period: 'July 2025 – October 2025',
      duration: '4 months',
      live: '',
      title1: 'Internship – ',
      title2: 'Backend Development',
      project: 'Guichet Unique Back Office, TotalEnergies',
      projectText:
        'Contributing to the modernisation of a business application, with a gradual migration from a ZK/JEE architecture to a Spring Boot and Vaadin environment.',
      tags: ['Java', 'Spring Boot', 'Vaadin', 'Keycloak', 'Spring Security', 'Spring Data JPA'],
      missions: [
        { verb: 'Develop and modernise', rest: 'Backend features.' },
        { verb: 'Take part', rest: 'in setting up authentication and access management.' },
        { verb: 'Develop', rest: 'features related to transactional operations.' },
        { verb: 'Contribute', rest: 'to the KPI dashboards and Excel exports.' },
      ],
    },
  },
];
