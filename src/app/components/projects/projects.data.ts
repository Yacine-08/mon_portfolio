export type Lang = 'fr' | 'en';

export interface ProjectText {
  title: string;
  heading: string;
  subtitle: string;
  category: string;
  pitch: string;
  details: { label: string; value: string }[];
  tags: string[];
  art: string[];
  stats: { value: string; label: string }[];
  context: string[];
  goals: string[];
  contribution: string[];
  stack: { label: string; items: string[] }[];
}

export interface Project {
  id: 'waveguard' | 'fastmove' | 'mediconnect' | 'stenoses' | 'touchtrack';
  fr: ProjectText;
  en: ProjectText;
}

export const HEADER = {
  fr: {
    badge: 'Mes projets',
    title1: 'Des idées, ',
    title2: 'construites de bout en bout.',
    intro:
      'Cinq projets, du temps réel à l’IA médicale, de la mobilité au monitoring cloud. Passe d’un projet à l’autre, puis clique pour en découvrir les coulisses.',
  },
  en: {
    badge: 'My projects',
    title1: 'Ideas, ',
    title2: 'built end to end.',
    intro:
      'Five projects, from real time to medical AI, from mobility to cloud monitoring. Move from one project to the next, then click to see what goes on behind the scenes.',
  },
};

export const UI = {
  fr: {
    list: 'Projets',
    more: 'Voir le détail',
    close: 'Fermer',
    context: 'Contexte et problématique',
    goals: 'Objectifs et fonctionnalités',
    contribution: 'Ma contribution',
    stack: 'Environnement technique',
  },
  en: {
    list: 'Projects',
    more: 'See details',
    close: 'Close',
    context: 'Context and challenge',
    goals: 'Goals and features',
    contribution: 'My contribution',
    stack: 'Technical environment',
  },
};

export const PROJECTS: Project[] = [
  /* ------------------------------ WAVEGUARD ------------------------------ */
  {
    id: 'waveguard',
    fr: {
      title: 'WaveGuard',
      heading: 'WaveGuard',
      subtitle: 'Temps réel et streaming',
      category: 'Temps réel',
      pitch: 'Repérer les transactions Mobile Money suspectes au moment où elles se produisent.',
      details: [
        { label: 'Résultat', value: 'Traitement visé sous 2 secondes, reprise après panne sans perte de données.' },
        { label: 'Rôle', value: 'Pipeline de bout en bout et rapport technique de l’architecture.' },
      ],
      tags: ['Kafka', 'Spark Structured Streaming', 'Parquet', 'Grafana'],
      art: ['alerte'],
      stats: [
        { value: '< 2 s', label: 'Latence visée' },
        { value: '2', label: 'Types de fraude détectés' },
        { value: 'Exactly-once', label: 'Reprise après panne' },
      ],
      context: [
        'Au Sénégal, le Mobile Money voit transiter des flux massifs de transactions, et la fraude se joue en quelques secondes : une rafale de transferts depuis un même compte, ou des montants anormalement élevés.',
        'WaveGuard répond à un besoin de TechFinSN : repérer ces fraudes au moment où elles se produisent, en moins de 2 secondes, sans jamais perdre ni rejouer une transaction après une panne, avec un pipeline sécurisé et supervisé en continu.',
      ],
      goals: [
        'Ingestion Kafka : trois topics (transactions sur 3 partitions, alertes, audit), avec le compte émetteur comme clé pour garder dans l’ordre les transactions d’un même compte.',
        'Détection par vélocité : plus de 5 transactions d’un même compte en 5 minutes, sur une fenêtre glissante d’une minute.',
        'Détection par volume : plus de 500 000 FCFA cumulés en 10 minutes, avec tolérance aux messages en retard (watermark de 2 minutes).',
        'Alertes publiées en temps réel dans Kafka et archivées au format Parquet dans un Data Lake pour l’audit.',
        'Tolérance aux pannes : checkpoints Spark et reprise exacte des offsets après un crash simulé.',
        'Dashboard Grafana (alertes, top fraudeur, transactions par minute), notification Slack au-delà de 10 alertes en 5 minutes, et Kafka sécurisé par authentification SASL et ACL.',
      ],
      contribution: [
        'Conception du pipeline de bout en bout, de l’ingestion Kafka au monitoring, et justification de chaque choix (Kafka plutôt que RabbitMQ, fenêtres glissantes, modes de sortie).',
        'Développement d’un producteur qui simule des transactions Mobile Money avec des rafales frauduleuses injectées.',
        'Implémentation du job Spark Structured Streaming de détection (vélocité et volume) et de ses sorties Kafka et Parquet.',
        'Simulation d’un crash et preuve de la reprise exactly-once:',
        'Création du dashboard Grafana et de l’alerte Slack, puis sécurisation du pipeline avec SASL et ACL.',
      ],
      stack: [
        { label: 'Streaming', items: ['Apache Kafka', 'Zookeeper', 'Spark Structured Streaming', 'PySpark'] },
        { label: 'Stockage', items: ['Data Lake Parquet', 'Checkpoints Spark'] },
        { label: 'Monitoring', items: ['Grafana', 'Slack (webhook)'] },
        { label: 'Sécurité', items: ['SASL/PLAIN', 'ACL Kafka'] },
        { label: 'Infrastructure', items: ['Docker Compose', 'Python'] },
      ],
    },
    en: {
      title: 'WaveGuard',
      heading: 'WaveGuard',
      subtitle: 'Real-time and streaming',
      category: 'Real time',
      pitch: 'Spotting suspicious Mobile Money transactions the moment they happen.',
      details: [
        { label: 'Result', value: 'Processing targeted in under 2 seconds, recovery after failure with no data loss.' },
        { label: 'Role', value: 'End-to-end pipeline and technical report on the architecture.' },
      ],
      tags: ['Kafka', 'Spark Structured Streaming', 'Parquet', 'Grafana'],
      art: ['alert'],
      stats: [
        { value: '< 2 s', label: 'Target latency' },
        { value: '2', label: 'Fraud types detected' },
        { value: 'Exactly-once', label: 'Recovery after failure' },
      ],
      context: [
        'In Senegal, Mobile Money carries massive flows of transactions, and fraud plays out in seconds: a burst of transfers from a single account, or abnormally large amounts.',
        'WaveGuard answers a need from TechFinSN: spot these frauds as they happen, in under 2 seconds, without ever losing or replaying a transaction after a failure, on a pipeline that is secured and monitored around the clock.',
      ],
      goals: [
        'Kafka ingestion: three topics (transactions on 3 partitions, alerts, audit), keyed by sender account so one account’s transactions stay in order.',
        'Velocity detection: more than 5 transactions from the same account within 5 minutes, on a sliding window with a 1-minute step.',
        'Volume detection: more than 500,000 FCFA within 10 minutes, tolerating late messages (2-minute watermark).',
        'Alerts published in real time to Kafka and archived as Parquet files in a Data Lake for auditing.',
        'Fault tolerance: Spark checkpoints and exact offset recovery after a simulated crash.',
        'Grafana dashboard (alerts, top fraudster, transactions per minute), Slack notification beyond 10 alerts in 5 minutes, and Kafka secured with SASL authentication and ACLs.',
      ],
      contribution: [
        'Designed the pipeline end to end, from Kafka ingestion to monitoring, and justified each choice (Kafka over RabbitMQ, sliding windows, output modes).',
        'Built a producer that simulates Mobile Money transactions with injected fraud bursts.',
        'Implemented the Spark Structured Streaming detection job (velocity and volume) and its Kafka and Parquet sinks.',
        'Simulated a crash and demonstrated exactly-once recovery',
        'Built the Grafana dashboard and the Slack alert, then secured the pipeline with SASL and ACLs.',
      ],
      stack: [
        { label: 'Streaming', items: ['Apache Kafka', 'Zookeeper', 'Spark Structured Streaming', 'PySpark'] },
        { label: 'Storage', items: ['Parquet Data Lake', 'Spark checkpoints'] },
        { label: 'Monitoring', items: ['Grafana', 'Slack (webhook)'] },
        { label: 'Security', items: ['SASL/PLAIN', 'Kafka ACLs'] },
        { label: 'Infrastructure', items: ['Docker Compose', 'Python'] },
      ],
    },
  },

  /* ------------------------------ FAST MOVE ------------------------------ */
  {
    id: 'fastmove',
    fr: {
      title: 'Fast Move',
      heading: 'Fast Move',
      subtitle: 'Mobilité et tourisme',
      category: 'Mobilité',
      pitch:
        'Un compagnon de déplacement et de tourisme pour les JOJ Dakar 2026 : itinéraires, calendrier des jeux, chatbot.',
      details: [
        { label: 'Résultat', value: 'Deux hackathons remportés : PAS Challenge et REPFIS.' },
        { label: 'Rôle', value: 'Tout le front-end et une partie du back-end, en équipe de quatre.' },
      ],
      tags: ['517 arrêts', '59 lignes de bus', 'API propre'],
      art: [],
      stats: [
        { value: '2', label: 'Hackathons remportés' },
        { value: '517', label: 'Arrêts référencés' },
        { value: '59', label: 'Lignes de bus' },
      ],
      context: [
        'Les Jeux Olympiques de la Jeunesse (JOJ) Dakar 2026 amènent athlètes, délégations et visiteurs à se déplacer dans une ville qu’ils ne connaissent pas forcément : quel bus prendre, où descendre, où et quand se déroulent les épreuves ?',
        'Fast Move répond à ce besoin avec un compagnon unique de déplacement et de tourisme, pensé pour être utile dès l’arrivée dans la ville.',
      ],
      goals: [
        'Calcul d’itinéraires en transport en commun à partir de 517 arrêts et 59 lignes de bus.',
        'Calendrier des jeux pour retrouver les épreuves, leurs lieux et leurs horaires.',
        'Chatbot pour répondre aux questions pratiques des visiteurs.',
        'Une API propre qui expose ces services à l’application.',
      ],
      contribution: [
        'Conception et développement de l’intégralité du front-end.',
        'Participation au développement du back-end et de l’intégration des API',
      ],
      stack: [
        { label: 'Développement', items: ['Flutter', 'Spring Boot'] },
        { label: 'Données', items: ['517 arrêts', '59 lignes de bus', 'Calendrier des JOJ'] },
      ],
    },
    en: {
      title: 'Fast Move',
      heading: 'Fast Move',
      subtitle: 'Mobility and tourism',
      category: 'Mobility',
      pitch:
        'A travel and tourism companion for the Dakar 2026 Youth Olympic Games: routes, games schedule, chatbot.',
      details: [
        { label: 'Result', value: 'Two hackathons won: PAS Challenge and REPFIS.' },
        { label: 'Role', value: 'All of the front end and part of the back end, in a team of four.' },
      ],
      tags: ['517 stops', '59 bus lines', 'Clean API'],
      art: [],
      stats: [
        { value: '2', label: 'Hackathons won' },
        { value: '517', label: 'Stops mapped' },
        { value: '59', label: 'Bus lines' },
      ],
      context: [
        'The Dakar 2026 Youth Olympic Games (YOG) bring athletes, delegations and visitors into a city they may not know: which bus to take, where to get off, where and when the events take place.',
        'Fast Move answers this need with a single travel and tourism companion, designed to be useful from the moment visitors arrive in the city.',
      ],
      goals: [
        'Public transport route planning based on 517 stops and 59 bus lines.',
        'Games calendar to find events, venues and times.',
        'Chatbot answering visitors’ practical questions.',
        'A clean API exposing these services to the application.',
      ],
      contribution: [
        'Designed and built the entire front end.',
        'Contributed to back-end development and API integration.',
      ],
      stack: [
        { label: 'Development', items: ['Flutter', 'Spring Boot'] },
        { label: 'Data', items: ['517 stops', '59 bus lines', 'YOG calendar'] },
      ],
    },
  },

  /* ----------------------------- MEDICONNECT ----------------------------- */
  {
    id: 'mediconnect',
    fr: {
      title: 'MediConnect Sénégal',
      heading: 'MediConnect Sénégal',
      subtitle: 'Télémédecine et IA cardiovasculaire',
      category: 'Télémédecine',
      pitch: 'Une plateforme de télémédecine cardiovasculaire assistée par IA, du dossier patient à l’analyse de l’ECG.',
      details: [
        { label: 'Résultat', value: 'Macro-AUROC de 0,911 sur 19 classes diagnostiques (base PTB-XL).' },
        { label: 'Cadre', value: 'Projet de l’équipe CardioCode avec l’Hôpital Général de Grand Yoff.' },
      ],
      tags: ['Spring Boot', 'FastAPI', 'PostgreSQL', 'React'],
      art: ['React', 'PostgreSQL', 'FastAPI', 'Colab', 'JWT · MFA', 'Backend'],
      stats: [
        { value: '0,911', label: 'Macro-AUROC' },
        { value: '19', label: 'Classes diagnostiques' },
        { value: '21 837', label: 'ECG d’entraînement' },
      ],
      context: [
        'Au Sénégal, les maladies cardiovasculaires sont la première cause de décès parmi les maladies non transmissibles, et près d’un adulte sur trois est hypertendu. Face à cela, on compte environ 150 cardiologues pour 18 millions d’habitants.',
        'Les dossiers restent dispersés sur papier, la coordination entre établissements est difficile et aucune surveillance épidémiologique n’est exploitable. Comment, avec peu de ressources et une faible bande passante, centraliser les données, assister le diagnostic de façon fiable et explicable, et fluidifier la coordination des soins ? Le projet est mené avec l’Hôpital Général de Grand Yoff, dans le cadre de SIPREC-SEN.',
      ],
      goals: [
        'Dossier médical électronique créé dès l’inscription du patient, avec gestion des consentements.',
        'Parcours de consultation complet : constantes par l’infirmier, ECG, puis diagnostic, compte rendu, ordonnance et téléconsultation par le cardiologue.',
        'Analyse de l’ECG par IA (signal ou photo du tracé) : 19 pathologies, score de confiance et explicabilité par Grad-CAM.',
        'Moteur d’alerte (INFO, URGENT, CRITIQUE) qui tient compte des constantes vitales du patient.',
        'Transferts inter-établissements, cartographie des hôpitaux et tableau de bord épidémiologique.',
        'Sécurité : contrôle d’accès par rôle, JWT et authentification multi-facteurs pour les professionnels de santé.',
      ],
      contribution: [
        'Conception UML',
        'Développement du backend',
        'Intégration des API et Gestion de la base de données',
      ],
      stack: [
        { label: 'Frontend', items: ['React.js', 'Axios'] },
        { label: 'Backend', items: ['Spring Boot', 'Spring Security (JWT, RBAC, MFA)', 'Spring Data JPA'] },
        { label: 'Données', items: ['PostgreSQL 17', 'PostGIS'] },
        { label: 'Intelligence artificielle', items: ['FastAPI', 'ResNet 1D + MLP', 'Grad-CAM', 'PTB-XL', 'Google Colab'] },
        { label: 'Conception', items: ['UML'] },
      ],
    },
    en: {
      title: 'MediConnect Sénégal',
      heading: 'MediConnect Sénégal',
      subtitle: 'Telemedicine and cardiovascular AI',
      category: 'Telemedicine',
      pitch: 'An AI-assisted cardiovascular telemedicine platform, from the patient record to ECG analysis.',
      details: [
        { label: 'Result', value: 'Macro-AUROC of 0.911 across 19 diagnostic classes (PTB-XL dataset).' },
        { label: 'Context', value: 'Cross-disciplinary project by team CardioCode, with Grand Yoff General Hospital.' },
      ],
      tags: ['Spring Boot', 'FastAPI', 'PostgreSQL', 'React'],
      art: ['React', 'PostgreSQL', 'FastAPI', 'Colab', 'JWT · MFA', 'Backend'],
      stats: [
        { value: '0.911', label: 'Macro-AUROC' },
        { value: '19', label: 'Diagnostic classes' },
        { value: '21,837', label: 'Training ECGs' },
      ],
      context: [
        'In Senegal, cardiovascular disease is the leading cause of death among non-communicable diseases, and nearly one adult in three has hypertension. Yet there are only about 150 cardiologists for 18 million people.',
        'Records are scattered on paper, coordination between hospitals is difficult and there is no usable epidemiological surveillance. How can we, with limited resources and low bandwidth, centralise data, assist diagnosis in a reliable and explainable way, and smooth care coordination? The project is carried out with Grand Yoff General Hospital, as part of SIPREC-SEN.',
      ],
      goals: [
        'Electronic medical record created at patient registration, with consent management.',
        'Full consultation workflow: vitals by the nurse, ECG, then diagnosis, report, prescription and teleconsultation by the cardiologist.',
        'AI analysis of the ECG (signal or photo of the trace): 19 conditions, confidence score and Grad-CAM explainability.',
        'Alert engine (INFO, URGENT, CRITICAL) that takes the patient’s vital signs into account.',
        'Inter-hospital transfers, hospital map and epidemiological dashboard.',
        'Security: role-based access control, JWT and multi-factor authentication for healthcare professionals.',
      ],
      contribution: [
        'UML design',
        'Back-end development',
        'API integration and database management',
      ],
      stack: [
        { label: 'Frontend', items: ['React.js', 'Axios'] },
        { label: 'Backend', items: ['Spring Boot', 'Spring Security (JWT, RBAC, MFA)', 'Spring Data JPA'] },
        { label: 'Data', items: ['PostgreSQL 17', 'PostGIS'] },
        { label: 'Artificial intelligence', items: ['FastAPI', 'ResNet 1D + MLP', 'Grad-CAM', 'PTB-XL', 'Google Colab'] },
        { label: 'Design', items: ['UML'] },
      ],
    },
  },

  /* ------------------------------- STÉNOSES ------------------------------ */
  {
    id: 'stenoses',
    fr: {
      title: 'Détection de sténoses',
      heading: 'Détection de sténoses coronaires',
      subtitle: 'Intelligence artificielle médicale',
      category: 'IA médicale',
      pitch:
        'Repérer automatiquement les rétrécissements des artères sur des scanners 3D, grâce à des réseaux de neurones sur graphes.',
      details: [
        { label: 'Résultat', value: 'ROC-AUC de 0,936 avec GraphSAGE, comparé à GCN et GAT.' },
      ],
      tags: ['GraphSAGE', 'PyTorch Geometric', 'ImageCAS', 'GNNExplainer'],
      art: [],
      stats: [
        { value: '0,936', label: 'ROC-AUC (GraphSAGE)' },
        { value: '200', label: 'Patients ImageCAS' },
        { value: '3', label: 'Architectures GNN comparées' },
      ],
      context: [
        'La maladie coronarienne est la première cause de mortalité dans le monde. Son diagnostic repose sur l’analyse manuelle de scanners coronariens (CCTA) : un travail long, coûteux et subjectif, où les branches secondaires sont souvent écartées faute de temps.',
        'L’arbre coronarien est une structure arborescente, différente d’un patient à l’autre, qui se prête mal aux CNN classiques. Les travaux de Hampe et al. extraient et étiquettent cet arbre sous forme de graphe, mais ne prédisent pas les sténoses : c’est le manque que ce projet comble.',
      ],
      goals: [
        'Extraire le squelette de l’arbre artériel à partir des masques de segmentation d’ImageCAS (200 patients).',
        'Le transformer en graphe anatomique : des nœuds aux extrémités et aux bifurcations, décrits par 5 features (position 3D, degré, rayon local).',
        'Classer chaque nœud (sain ou sténosé) avec trois GNN : GCN, GAT et GraphSAGE.',
        'Évaluer avec F1, ROC-AUC et PR-AUC, puis tester la robustesse au bruit : le F1 ne baisse que de 10,6 %.',
        'Expliquer les prédictions avec GNNExplainer (le rayon vasculaire domine) et les visualiser dans un graphe 3D interactif.',
      ],
      contribution: [
        'Analyse critique de l’article de Hampe et al. et identification du manque : l’absence de prédiction de sténoses.',
        'Construction du pipeline complet : skeletonisation, graphe anatomique, extraction des features et génération des labels par transformée de distance.',
        'Implémentation, entraînement et comparaison des trois architectures GNN (GraphSAGE l’emporte avec un F1 de 0,707).',
        'Évaluation : courbes ROC et précision-rappel, test de robustesse, interprétabilité avec GNNExplainer.',
        'Visualisation 3D interactive avec Plotly et rédaction du rapport.',
      ],
      stack: [
        { label: 'Deep learning', items: ['PyTorch Geometric', 'GCN', 'GAT', 'GraphSAGE', 'GNNExplainer'] },
        { label: 'Imagerie médicale', items: ['ImageCAS', 'nibabel', 'scikit-image', 'SciPy'] },
        { label: 'Visualisation', items: ['Plotly'] },
        { label: 'Langage', items: ['Python'] },
      ],
    },
    en: {
      title: 'Stenosis detection',
      heading: 'Coronary stenosis detection',
      subtitle: 'Medical artificial intelligence',
      category: 'Medical AI',
      pitch: 'Automatically spotting artery narrowing on 3D scans, using graph neural networks.',
      details: [
        { label: 'Result', value: 'ROC-AUC of 0.936 with GraphSAGE, compared with GCN and GAT.' },
        { label: 'Context', value: 'CYFA team project, supervised by Prof. N.F. Ngom.' },
      ],
      tags: ['GraphSAGE', 'PyTorch Geometric', 'ImageCAS', 'GNNExplainer'],
      art: [],
      stats: [
        { value: '0.936', label: 'ROC-AUC (GraphSAGE)' },
        { value: '200', label: 'ImageCAS patients' },
        { value: '3', label: 'GNN architectures compared' },
      ],
      context: [
        'Coronary artery disease is the leading cause of death worldwide. Its diagnosis relies on manual analysis of coronary CT angiography (CCTA): a long, costly and subjective task in which secondary branches are often skipped for lack of time.',
        'The coronary tree is a branching structure that differs from one patient to another, which makes it a poor fit for classic CNNs. Hampe et al. extract and label this tree as a graph, but do not predict stenoses: this project fills that gap.',
      ],
      goals: [
        'Extract the skeleton of the arterial tree from ImageCAS segmentation masks (200 patients).',
        'Turn it into an anatomical graph: nodes at endpoints and bifurcations, described by 5 features (3D position, degree, local radius).',
        'Classify each node (healthy or stenotic) with three GNNs: GCN, GAT and GraphSAGE.',
        'Evaluate with F1, ROC-AUC and PR-AUC, then test robustness to noise: F1 drops by only 10.6%.',
        'Explain predictions with GNNExplainer (vessel radius dominates) and visualise them in an interactive 3D graph.',
      ],
      contribution: [
        'Critical analysis of Hampe et al.’s paper and identification of the gap: no stenosis prediction.',
        'Built the full pipeline: skeletonisation, anatomical graph, feature extraction and label generation through distance transform.',
        'Implemented, trained and compared the three GNN architectures (GraphSAGE wins with an F1 of 0.707).',
        'Evaluation: ROC and precision-recall curves, robustness test, interpretability with GNNExplainer.',
        'Interactive 3D visualisation with Plotly and writing of the report.',
      ],
      stack: [
        { label: 'Deep learning', items: ['PyTorch Geometric', 'GCN', 'GAT', 'GraphSAGE', 'GNNExplainer'] },
        { label: 'Medical imaging', items: ['ImageCAS', 'nibabel', 'scikit-image', 'SciPy'] },
        { label: 'Visualisation', items: ['Plotly'] },
        { label: 'Language', items: ['Python'] },
      ],
    },
  },

  /* ------------------------------ TOUCHTRACK ----------------------------- */
  {
    id: 'touchtrack',
    fr: {
      title: 'TouchTrack',
      heading: 'TouchTrack',
      subtitle: 'Monitoring d’une plateforme data',
      category: 'Monitoring',
      pitch:
        'Superviser une plateforme de données BigQuery pour détecter pannes, retards et dérives avant qu’ils n’atteignent le BI.',
      details: [
        { label: 'Cadre', value: 'Stage chez InTouch Group.' },
        { label: 'Rôle', value: 'Data et back-end du dispositif de supervision : contrôles SQL, collecte des métriques et alerting.' },
      ],
      tags: ['BigQuery', 'Datastream', 'Dataform', 'Terraform'],
      art: [],
      stats: [
        { value: '9', label: 'Plateformes supervisées' },
        { value: '11', label: 'Exigences fonctionnelles' },
        { value: '< 15 min', label: 'Détection d’une anomalie critique' },
      ],
      context: [
        'InTouch Group exploite sur Google Cloud une plateforme data qui centralise les transactions de 9 plateformes de paiement mobile : réplication CDC avec Datastream, transformations Dataform en quatre couches (RAW, Bronze, Silver, Gold) et BigQuery. La donnée doit atteindre le BI en moins de 10 minutes.',
        'Mais rien ne la supervise. Un flux en panne n’empêche pas Dataform de tourner sur des données figées, un mécanisme CDC défaillant corrompt la couche Silver sans erreur, et une requête mal calibrée fait grimper la facture BigQuery. Comment détecter ces pannes silencieuses avant qu’elles n’affectent le métier ?',
      ],
      goals: [
        'Détecter les pannes Datastream et les retards de réplication, et vérifier la fraîcheur des données couche par couche selon des SLA.',
        'Contrôler l’intégrité du CDC (doublons, avant-images orphelines) et réconcilier les volumes entre Bronze, Silver et Gold.',
        'Surveiller l’exécution des pipelines Dataform, les jobs BigQuery en erreur et les KPIs métier (taux d’échec, volume en attente, montants).',
        'Maîtriser les coûts BigQuery : budget avec seuils d’alerte et audit des requêtes par utilisateur.',
        'Alerter selon trois niveaux de criticité sur Teams, avec déduplication, message de résolution et runbooks.',
        'Offrir un dashboard interne qui consolide la santé de chaque plateforme, et automatiser l’intégration des nouvelles plateformes dans le monitoring.',
      ],
      contribution: [
        'Conception du dataset de monitoring dans BigQuery et historisation de tous les contrôles, y compris ceux qui ne détectent rien.',
        'Écriture des contrôles SQL : fraîcheur par couche, intégrité du CDC, réconciliation Bronze, Silver et Gold, qualité des données et coûts BigQuery.',
        'Développement des exporteurs qui collectent l’état de Datastream, l’exécution de Dataform et les jobs BigQuery.',
        'Mise en place du back-end : moteur de règles, alertes vers Teams via Alertmanager et API qui alimente le dashboard.',
      ],
      stack: [
        { label: 'Cloud', items: ['Google Cloud Platform', 'BigQuery', 'Datastream', 'Dataform (SQLX)', 'Terraform'] },
        { label: 'Données', items: ['SQL', 'INFORMATION_SCHEMA', 'Sources MySQL (CDC)', 'Architecture Medallion'] },
        { label: 'Alerting', items: ['Exporteurs custom', 'Moteur de règles', 'Alertmanager', 'Microsoft Teams'] },
        { label: 'Restitution', items: ['Application web interne'] },
      ],
    },
    en: {
      title: 'TouchTrack',
      heading: 'TouchTrack',
      subtitle: 'Data platform monitoring',
      category: 'Monitoring',
      pitch:
        'Supervising a BigQuery data platform to catch failures, delays and drifts before they reach BI.',
      details: [
        { label: 'Context', value: 'Internship at InTouch Group.' },
        { label: 'Role', value: 'Data and back end of the monitoring system: SQL checks, metric collection and alerting.' },
      ],
      tags: ['BigQuery', 'Datastream', 'Dataform', 'Terraform'],
      art: [],
      stats: [
        { value: '9', label: 'Platforms supervised' },
        { value: '11', label: 'Functional requirements' },
        { value: '< 15 min', label: 'Critical anomaly detection' },
      ],
      context: [
        'InTouch Group runs a data platform on Google Cloud that centralises transactions from 9 mobile payment platforms: CDC replication with Datastream, Dataform transformations across four layers (RAW, Bronze, Silver, Gold) and BigQuery. Data must reach BI in under 10 minutes.',
        'Yet nothing supervises it. A failed stream does not stop Dataform from running on frozen data, a faulty CDC mechanism corrupts the Silver layer without any error, and a badly tuned query inflates the BigQuery bill. How can these silent failures be caught before they affect the business?',
      ],
      goals: [
        'Detect Datastream failures and replication lag, and check data freshness layer by layer against SLAs.',
        'Check CDC integrity (duplicates, orphan before-images) and reconcile row counts across Bronze, Silver and Gold.',
        'Monitor Dataform pipeline runs, failed BigQuery jobs and business KPIs (failure rate, pending volume, amounts).',
        'Keep BigQuery costs under control: budget with alert thresholds and per-user query auditing.',
        'Alert on three severity levels through Teams, with deduplication, resolution messages and runbooks.',
        'Provide an internal dashboard consolidating the health of each platform, and automate the onboarding of new platforms into monitoring.',
      ],
      contribution: [
        'Designed the monitoring dataset in BigQuery and the history of every check, including those that find nothing.',
        'Wrote the SQL checks: freshness per layer, CDC integrity, Bronze, Silver and Gold reconciliation, data quality and BigQuery costs.',
        'Built the exporters collecting Datastream state, Dataform runs and BigQuery jobs.',
        'Set up the back end: rules engine, alerts to Teams through Alertmanager, and the API feeding the dashboard.',
      ],
      stack: [
        { label: 'Cloud', items: ['Google Cloud Platform', 'BigQuery', 'Datastream', 'Dataform (SQLX)', 'Terraform'] },
        { label: 'Data', items: ['SQL', 'INFORMATION_SCHEMA', 'MySQL sources (CDC)', 'Medallion architecture'] },
        { label: 'Alerting', items: ['Custom exporters', 'Rules engine', 'Alertmanager', 'Microsoft Teams'] },
        { label: 'Presentation', items: ['Internal web application'] },
      ],
    },
  },
];
