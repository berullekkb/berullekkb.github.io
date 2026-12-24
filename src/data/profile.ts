/**
 * ============================================================
 *  TOUTES TES INFOS PERSONNELLES SONT ICI
 * ============================================================
 *  Modifie ce fichier pour mettre à jour le site.
 *  Les projets sont dans src/content/.
 *
 *  ⚠️ Règle d'or : un texte qui contient une apostrophe (') doit être
 *  entouré de guillemets doubles ("...") et pas de guillemets simples.
 */

export const site = {
  // Texte du logo dans la barre de navigation
  logo: 'BK.',
  // URL finale du site (sert au SEO et au sitemap)
  url: 'https://berullekkb.github.io',
  // Description utilisée par Google et les aperçus LinkedIn
  description:
    "Portfolio de Berulle KAMDEM KAMDEM : élève ingénieur IA & Data (UTC) et apprenti chez EDF. Projets, parcours et compétences.",
};

export const profile = {
  firstName: 'Berulle',
  lastName: 'KAMDEM KAMDEM',
  fullName: 'Berulle KAMDEM KAMDEM',
  initials: 'BK',
  title: 'Apprenti ingénieur IA & Data',
  tagline: 'emlyon business school',
  phone: '+33 7 57 67 51 60',
  phoneLink: '+33757675160',
  // Petit badge au-dessus du nom. Mets `null` pour le cacher.
  availability: 'Recherche une alternance dès septembre 2027',
  location: 'Île-de-France',
  // Photo : remplace public/photo.svg par ta photo (ex. public/photo.jpg) et change ce chemin
  photo: '/photo.jpg',
  cv: '/cv.pdf', // À COMPLÉTER : mets ton CV général dans public/cv.pdf
};

export const links = {
  github: 'https://github.com/berullekkb',
  linkedin: 'https://www.linkedin.com/in/berulle-kamdem-kamdem-79859a27a',
  email: 'berullekkb@gmail.com',
};

// Les 3 chiffres clés de la page d'accueil (animés au scroll)
export const stats = [
  { value: 6, suffix: '', label: 'Projets IA & Data' }, // calculé automatiquement d'après src/content/projects/
  { value: 2, suffix: '+', label: "Ans d'alternance" },
  { value: 8, suffix: '', label: 'Certifications' },
];

// Présentation de l'onglet « À propos » (un paragraphe par élément)
export const about = [
  "Je m'appelle Berulle KAMDEM et mon objectif est de pouvoir accompagner de grandes organisations dans leurs projets de data et d'IA de bout en bout, du cadrage du besoin à l'analyse de l'existant, puis à la mise en œuvre, en veillant surtout à ce que la donnée reste la référence de base et que sa qualité soit maîtrisée.",
  "Mon souhait est de continuer à travailler sur des sujets stimulants et variés, ce qui me permettra aussi d'apprendre rapidement et de monter en compétences. C'est ce qui me motive à rejoindre le conseil, et c'est la raison pour laquelle, après mon diplôme d'ingénieur, je continuerai avec le Master IA & Management stratégique de l'emlyon à partir de septembre 2027.",
  "Sur le long terme, j'aimerais continuer à travailler sur ces sujets, avec l'ambition de m'orienter vers la gouvernance de la data et de l'IA à grande échelle, ce pour quoi je prépare notamment la certification internationale CDMP (Certified Data Management Professional).",
];

// Frise chronologique : formation + expériences (du plus récent au plus ancien)
export type TimelineItem = {
  type: 'formation' | 'experience';
  title: string;
  org: string;
  period: string;
  description?: string;
  // Blocs repliés derrière « … plus » (titre + liste). **mot** = mot en gras.
  details?: { title?: string; items: string[] }[];
};

export const timeline: TimelineItem[] = [
  {
    type: 'experience',
    title: 'Apprenti ingénieur IA & Data',
    org: 'EDF, Division Production Nucléaire, Île-de-France',
    period: 'Depuis sept. 2024',
    description:
      "Au sein de la Division Production Nucléaire d'EDF, je pilote des projets Data & IA au service de la conformité industrielle des centrales nucléaires, en collaboration avec les équipes métiers et la R&D.",
    details: [
      {
        title: 'Pilotage de projets',
        items: [
          'Cadrage des besoins métiers, planification des activités et définition des priorités.',
          "Coordination des parties prenantes et suivi de l'avancement des projets.",
          "Animation d'ateliers d'expertise avec les équipes métiers et la R&D.",
        ],
      },
      {
        title: 'Data & IA',
        items: [
          "Conception d'une architecture d'extraction et d'intégration des données issues du Data Warehouse et de différents systèmes d'information (**Data Architecture** & **Data Integration**).",
          'Contrôle de la qualité, de la cohérence et de la fiabilité des données (**Data Quality**).',
          'Automatisation des processus de traitement et de consolidation des données pour le pilotage d\'un programme national de mise en conformité.',
          "Conception d'un système expert (**IA symbolique**) traduisant le savoir-faire métier en règles de décision explicables.",
          "Développement de solutions **NLP et Text Mining** pour l'analyse automatisée de données textuelles.",
          "Développement d'une approche de classification des contrôles préventifs basée sur les **LLM et le Prompt Engineering**.",
        ],
      },
    ],
  },
  {
    type: 'experience',
    title: 'Data & AI Researcher',
    org: 'ASN (Alcatel Submarine Networks), Compiègne',
    period: 'Sept. 2026 à janv. 2027',
    description:
      "Dans le cadre d'un projet de recherche exploratoire à l'UTC, en binôme et en partenariat avec ASN, nous avons étudié l'apport de l'intelligence artificielle dans l'exploitation des archives de pose de câbles sous-marins pour évaluer la tranchabilité réelle des fonds.",
    details: [
      {
        items: [
          "Conception d'un workflow automatisé de lecture et de fusion de données hétérogènes (PDF, Word, Excel) (**Data Integration**).",
          'Développement de règles de classement et comparaison avec la prédiction du survey (**Rule-based Classification** & **Data Analysis**).',
          "Exploration d'un modèle de langage local, déployé avec n8n, Docker et Ollama, sans envoi de données vers un service externe (**LLM** & **Data Privacy**).",
          "Production de fichiers pour un SIG et formalisation d'une **méthodologie reproductible** (**Geospatial Data**).",
        ],
      },
    ],
  },
  {
    type: 'experience',
    title: 'Machine Learning Researcher',
    org: 'Université de technologie de Compiègne (UTC)',
    period: 'Mars à juin 2026',
    description:
      "Dans le cadre d'un projet de recherche en tracéologie à l'UTC, j'ai étudié l'apport de l'intelligence artificielle dans la classification des traces d'usure à partir de données issues de la microscopie confocale.",
    details: [
      {
        items: [
          "Conception d'un pipeline de préparation et de traitement des données (**Data Preprocessing** & **Data Quality**).",
          'Analyse statistique univariée et multivariée des **paramètres de rugosité surfacique** (ISO 25178).',
          "Identification des paramètres discriminants et étude de leur complémentarité face aux problématiques d'équifinalité.",
          'Sélection et construction de combinaisons de paramètres (**Feature Selection** & **Feature Engineering**).',
          'Développement et évaluation comparative de modèles de classification supervisée (**Machine Learning**).',
          'Interprétation scientifique des résultats et formalisation d\'une **méthodologie de recherche reproductible**.',
        ],
      },
    ],
  },
  {
    type: 'formation',
    title: 'Master IA & Management stratégique',
    org: 'emlyon business school (Paris)',
    period: 'À partir de sept. 2027',
    description: 'Cours clés : Stratégie Data & IA, Gestion de projet Data & IA, IA générative & agentique, MLOps & LLMOps, AI Act.',
  },
  {
    type: 'formation',
    title: "Diplôme d'ingénieur, spécialité IA & Data",
    org: 'UTC, Université de technologie de Compiègne',
    period: 'Sept. 2024 à août 2027',
    description: 'Cours clés : Machine Learning, Moteurs de recherche et RAG, Statistiques, Réseaux avancés et Cloud.',
  },
  {
    type: 'formation',
    title: 'Classe préparatoire CPGE MPSI / MP',
    org: 'Lycée Notre-Dame de Grâce',
    period: '2022 à 2024',
  },
];

// Compétences regroupées par catégorie
export const skills: { category: string; items: string[] }[] = [
  {
    category: 'IA & agents',
    items: ['LangChain', 'LangGraph', 'MCP', 'CrewAI', 'API Mistral', 'Ollama', 'Hugging Face', 'n8n', 'Microsoft Copilot'],
  },
  {
    category: 'Data & cloud',
    items: ['Python', 'SQL', 'Streamlit', 'Docker', 'Snowflake', 'dbt', 'Airflow', 'AWS', 'Power BI', 'Git / GitHub / GitLab'],
  },
  { category: 'Librairies', items: ['pandas', 'NumPy', 'scikit-learn', 'PyTorch', 'spaCy'] },
  { category: 'Collaboration', items: ['Microsoft 365 (SharePoint, Excel, PowerPoint)', 'Méthode Agile'] },
];

export const languages = [
  { name: 'Français', level: 'Langue maternelle' },
  { name: 'Anglais', level: 'Professionnel (B2)' },
];

// Certifications (onglet « À propos »), de la plus récente à la plus ancienne.
// Pour en ajouter une : copie un bloc { ... }, colle-le en haut de la liste et change les textes.
// `url` = lien de vérification officiel (facultatif : supprime la ligne s'il n'y en a pas).
export const certifications: {
  name: string;
  issuer: string;
  date?: string;
  url?: string;
  kind?: string;
  image?: string; // image dans public/cert-
}[] = [
  {
    name: 'Oracle Cloud Infrastructure Certified AI Foundations Associate',
    issuer: 'Oracle',
    date: 'Déc. 2026',
    image: '/cert-oracle-ai-foundations.jpg',
  },
  {
    name: 'Agile Project Management',
    issuer: 'Google',
    date: 'Août 2026',
    url: 'https://coursera.org/verify/D079UPLOYZ55',
    image: '/cert-agile-project-management.jpg',
  },
  {
    name: 'Agentic AI with LangChain and LangGraph',
    issuer: 'IBM',
    date: 'Août 2026',
    url: 'https://coursera.org/verify/H8U5T2BN1R1I',
    image: '/cert-agentic.jpg',
  },
  {
    name: 'Fundamentals of Building AI Agents',
    issuer: 'IBM',
    date: 'Août 2026',
    url: 'https://coursera.org/verify/CE124SGZOTNN',
    image: '/cert-agents-fundamentals.jpg',
  },
  {
    name: 'Introduction to Generative AI Learning Path',
    issuer: 'Google Cloud',
    date: 'Août 2026',
    url: 'https://coursera.org/verify/specialization/8M6ZKRZQRWKL',
    image: '/cert-google-genai.jpg',
  },
  {
    name: 'Machine Learning with Python: Build Real-World ML Models',
    issuer: 'IBM',
    date: 'Juil. 2026',
    url: 'https://coursera.org/verify/X1TT7K5SH6OI',
    image: '/cert-machine-learning-python.jpg',
  },
  {
    name: 'MOOC Intelligence Artificielle Responsable',
    issuer: 'Institut du Numérique Responsable',
    date: 'Mai 2026',
    kind: 'Attestation de suivi',
    image: '/cert-inr-ia-responsable.jpg',
  },
  {
    name: 'Data Analysis with Python',
    issuer: 'IBM',
    date: 'Déc. 2025',
    url: 'https://coursera.org/verify/MXC12ULEROGG',
    image: '/cert-data-analysis-python.jpg',
  },
];

// Engagements associatifs (onglet « À propos »)
// - images : 1 ou 2 images (dans public/). Avec 2 images, elles s'affichent côte à côte au-dessus du texte.
// - summary : un paragraphe par élément
// - highlights : liste à puces de réalisations (laisse [] pour ne rien afficher)
export type Engagement = {
  name: string;
  fullName: string;
  roles: { title: string; period: string }[];
  images: { src: string; alt: string }[];
  summary: string[];
  highlights: string[];
  link?: { label: string; url: string };
};

export const engagements: Engagement[] = [
  {
    name: 'DéCiDE',
    fullName: 'Défense et Citoyenneté de Demain en Europe',
    roles: [{ title: 'Responsable communication', period: 'Bureau 2026 à 2027' }],
    images: [
      { src: '/asso-decide-profil.jpg', alt: 'Berulle KAMDEM, responsable de la communication de DéCiDE, bureau 2026 à 2027' },
      { src: '/asso-decide-bureau.jpg', alt: 'Le bureau 2026 à 2027 de l’association DéCiDE' },
    ],
    summary: [
      "DéCiDE est une association étudiante de l'UTC, fondée en 2023. Elle donne aux futurs ingénieurs des clés pour comprendre les enjeux de défense européens, avec une approche factuelle et pluraliste, pour développer leur autonomie de réflexion.",
      "Elle organise des conférences (un ancien numéro deux de la DGA, l'Armée de Terre, les drones), des visites de sites militaires (centre d'entraînement au combat, ravitaillement en vol sur A330 MRTT, base aéronavale de Landivisiau) et participe aux commémorations du 11 novembre. Elle publie aussi des articles et des vidéos, et anime des débats.",
      "Au sein du bureau 2026 à 2027, je suis responsable de la communication de l'association.",
    ],
    highlights: [], // À COMPLÉTER (facultatif) : ex. "Animation des réseaux sociaux", "Création des visuels du bureau"
    link: {
      label: "Lire la présentation de l'association (UTC Alumni)",
      url: 'https://alumni.utc.fr/fr/article/decide-comprendre-la-defense-et-la-citoyennete-europeenne-depuis-l-utc/26/02/2026/1587',
    },
  },
  {
    name: 'ANECC',
    fullName: 'Association des anciens et nouveaux étudiants camerounais de Compiègne',
    roles: [
      { title: 'Conseiller au bureau', period: 'Bureau 2026 à 2027' },
      { title: 'Président', period: '2024 à 2026' },
    ],
    images: [{ src: '/asso-anecc.jpg', alt: 'Berulle KAMDEM, conseiller au bureau de l’ANECC, bureau 2026 à 2027' }],
    summary: [
      "L'ANECC rassemble les étudiants camerounais de Compiègne, anciens comme nouveaux. Elle facilite l'intégration des nouveaux arrivants, entretient un réseau d'entraide entre les générations d'étudiants et organise des événements culturels et professionnels.",
      "J'ai présidé l'association de 2024 à 2026. Je reste engagé auprès du bureau 2026 à 2027 en tant que conseiller, pour transmettre l'expérience acquise et accompagner la nouvelle équipe.",
    ],
    highlights: [], // À COMPLÉTER (facultatif) : ex. "Organisation de X événements", "Y membres accompagnés", "Partenariats"
  },
];

// Catégories utilisées pour filtrer la page Projets
export const projectCategories = ['IA', 'Data', 'Web', 'Autre'] as const;
