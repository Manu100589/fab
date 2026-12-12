export interface ExpertiseItem {
  id: string;
  number: string;
  title: string;
  shortDescription: string;
  detailedDescription: string;
  deliverables: string[];
  image: string;
  icon:
    | 'Compass'
    | 'Layers'
    | 'Mountain'
    | 'Ruler'
    | 'Zap'
    | 'Droplets'
    | 'Drill'
    | 'Landmark';
}

export type ProjectCategory = 'Tous' | 'Bâtiments' | 'Génie civil' | 'Études techniques';

export interface RealizationItem {
  id: string;
  title: string;
  projectGroup: string;
  category: Exclude<ProjectCategory, 'Tous'>;
  subtitle: string;
  description: string;
  image: string;
  aspect: 'wide' | 'tall' | 'square';
}

export interface MethodologyStep {
  number: string;
  title: string;
  description: string;
  focus: string;
}

export interface CommitmentItem {
  number: string;
  title: string;
  description: string;
  tag: string;
}

export const NAV_LINKS = [
  { label: 'Accueil', href: '#accueil' },
  { label: 'À propos', href: '#apropos' },
  { label: 'Expertises', href: '#expertises' },
  { label: 'Réalisations', href: '#realisations' },
  { label: 'Méthodologie', href: '#methodologie' },
  { label: 'Contact', href: '#contact' },
] as const;

export const EXPERTISES: ExpertiseItem[] = [
  {
    id: 'consultation-btp',
    number: '01',
    title: 'CONSULTATION BTP',
    shortDescription:
      'Conseil et accompagnement technique pour vos projets de construction.',
    detailedDescription:
      'Nous intervenons en amont et tout au long de vos opérations pour sécuriser vos choix techniques, optimiser les coûts de construction et coordonner les décisions stratégiques du chantier.',
    deliverables: [
      'Audit technique de faisabilité',
      'Assistance à la maîtrise d’ouvrage',
      'Évaluation budgétaire et planning prévisionnel',
      'Appui au choix des procédés constructifs',
    ],
    image: '/images/exp-consultation.webp',
    icon: 'Compass',
  },
  {
    id: 'etude-structurale',
    number: '02',
    title: 'ÉTUDE STRUCTURALE',
    shortDescription:
      'Études et analyses techniques des structures de construction.',
    detailedDescription:
      'Dimensionnement rigoureux des ouvrages en béton armé, charpente métallique et structures mixtes pour garantir stabilité, durabilité et conformité aux normes techniques.',
    deliverables: [
      'Notes de calcul et modélisation structurale',
      'Plans de coffrage et de ferraillage',
      'Vérification de portance et stabilité d’ensemble',
      'Diagnostic et renforcement de structures existantes',
    ],
    image: '/images/exp-structural.webp',
    icon: 'Layers',
  },
  {
    id: 'etude-geotechnique',
    number: '03',
    title: 'ÉTUDE GÉOTECHNIQUE',
    shortDescription:
      'Analyse des caractéristiques du sol pour sécuriser vos projets.',
    detailedDescription:
      'Reconnaissance des sols et caractérisation mécanique des terrains afin de définir des fondations adaptées, prévenir les tassements et maîtriser les risques géologiques.',
    deliverables: [
      'Campagnes de sondages et prélèvements',
      'Essais de portance et analyse des couches',
      'Préconisations de fondations superficielles ou profondes',
      'Rapports géotechniques détaillés',
    ],
    image: '/images/exp-geotechnical.webp',
    icon: 'Mountain',
  },
  {
    id: 'conception-plans',
    number: '04',
    title: 'CONCEPTION DES PLANS ET RÉALISATION',
    shortDescription:
      'Conception technique et accompagnement dans la réalisation des ouvrages.',
    detailedDescription:
      'De l’esquisse architecturale aux plans d’exécution détaillés, nous assurons la continuité entre la conception bureau d’études et la mise en œuvre sur le terrain.',
    deliverables: [
      'Plans architecturaux et techniques d’exécution',
      'Modélisation et visualisation des ouvrages',
      'Pilotage et exécution du gros œuvre et second œuvre',
      'Contrôle qualité à chaque étape clé',
    ],
    image: '/images/exp-plans.webp',
    icon: 'Ruler',
  },
  {
    id: 'electricite',
    number: '05',
    title: 'ÉLECTRICITÉ DOMESTIQUE ET INDUSTRIELLE',
    shortDescription:
      'Solutions d’installation électrique adaptées aux bâtiments et aux infrastructures.',
    detailedDescription:
      'Conception, câblage et mise en service de réseaux électriques fiables, sécurisés et évolutifs pour les résidences, immeubles tertiaires et installations industrielles.',
    deliverables: [
      'Tableaux de distribution et armoires électriques',
      'Réseaux courants forts et courants faibles',
      'Mise à la terre et systèmes de protection',
      'Maintenance préventive et mise aux normes',
    ],
    image: '/images/exp-electrical.webp',
    icon: 'Zap',
  },
  {
    id: 'plomberie',
    number: '06',
    title: 'PLOMBERIE GÉNÉRALE',
    shortDescription:
      'Installation et équipements de plomberie.',
    detailedDescription:
      'Mise en place complète des réseaux d’alimentation en eau potable, d’évacuation et des équipements sanitaires avec un haut niveau d’étanchéité et de durabilité.',
    deliverables: [
      'Réseaux d’adduction et distribution d’eau',
      'Systèmes d’évacuation et assainissement',
      'Installation d’équipements sanitaires et surpresseurs',
      'Tests de pression et contrôles d’étanchéité',
    ],
    image: '/images/exp-plumbing.webp',
    icon: 'Droplets',
  },
  {
    id: 'geophysique-forages',
    number: '07',
    title: 'ÉTUDE GÉOPHYSIQUE ET RÉALISATION DES FORAGES',
    shortDescription:
      'Études géophysiques et travaux de forage.',
    detailedDescription:
      'Prospection hydrogéologique et implantation scientifique des points d’eau, suivies de la réalisation et de l’équipement complet de forages durables.',
    deliverables: [
      'Prospection géophysique et détection des nappes',
      'Foration, tubage et développement du puits',
      'Essais de pompage et évaluation de débit',
      'Équipement de pompage et systèmes de stockage',
    ],
    image: '/images/exp-forage.webp',
    icon: 'Drill',
  },
  {
    id: 'genie-civil',
    number: '08',
    title: 'GÉNIE CIVIL',
    shortDescription:
      'Solutions techniques pour les travaux de génie civil.',
    detailedDescription:
      'Réalisation d’infrastructures structurantes, voiries, ouvrages d’art, soutènements et plateformes techniques répondant aux exigences de robustesse et de longévité.',
    deliverables: [
      'Terrassements généraux et voiries (VRD)',
      'Ouvrages en béton armé et soutènements',
      'Réseaux de drainage et gestion des eaux pluviales',
      'Supervision technique des chantiers d’infrastructure',
    ],
    image: '/images/exp-genie-civil.webp',
    icon: 'Landmark',
  },
];

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  'Tous',
  'Bâtiments',
  'Génie civil',
  'Études techniques',
];

export const REALIZATIONS: RealizationItem[] = [
  // Dossier Projet 1 (racine fabimg) — 5 photos
  {
    id: 'projet1-01',
    title: 'Immeuble R+2 sur poteaux béton armé',
    projectGroup: 'Chantier R+2 · Gros Œuvre',
    category: 'Bâtiments',
    subtitle: 'Structure & Élévation',
    description:
      'Élévation complète d’un immeuble résidentiel sur portiques en béton armé et maçonnerie de remplissage.',
    image: '/images/realisations/projet1-01.webp',
    aspect: 'wide',
  },
  {
    id: 'projet1-02',
    title: 'Coffrage des balcons & façades',
    projectGroup: 'Chantier R+2 · Gros Œuvre',
    category: 'Bâtiments',
    subtitle: 'Béton Armé & Coffrage',
    description:
      'Mise en œuvre des coffrages d’ouvertures, poutres de rive et dalles en porte-à-faux sur plusieurs niveaux.',
    image: '/images/realisations/projet1-02.webp',
    aspect: 'square',
  },
  {
    id: 'projet1-03',
    title: 'Préparation de dalle à poutrelles et hourdis',
    projectGroup: 'Chantier R+2 · Gros Œuvre',
    category: 'Bâtiments',
    subtitle: 'Plancher Technique',
    description:
      'Intervention coordonnée des équipes sur la plateforme supérieure avant coulage du plancher haut.',
    image: '/images/realisations/projet1-03.webp',
    aspect: 'wide',
  },
  {
    id: 'projet1-04',
    title: 'Pose et ferraillage de plancher hourdis',
    projectGroup: 'Chantier R+2 · Gros Œuvre',
    category: 'Bâtiments',
    subtitle: 'Exécution Structurale',
    description:
      'Alignement rigoureux des entrevous et armatures de répartition par les techniciens sur site.',
    image: '/images/realisations/projet1-04.webp',
    aspect: 'square',
  },
  {
    id: 'projet1-05',
    title: 'Détail d’armatures & nervures de dalle',
    projectGroup: 'Chantier R+2 · Gros Œuvre',
    category: 'Bâtiments',
    subtitle: 'Contrôle Ferraillage',
    description:
      'Vérification de la trame des poutrelles, des chapeaux de continuité et du chaînage périphérique.',
    image: '/images/realisations/projet1-05.webp',
    aspect: 'square',
  },

  // Dossier P4 — 4 photos (Études techniques, topographie & suivi terrain)
  {
    id: 'p4-09',
    title: 'Relevé & implantation à la station totale',
    projectGroup: 'Pôle Études & Topographie',
    category: 'Études techniques',
    subtitle: 'Topographie de Précision',
    description:
      'Implantation altimétrique et planimétrique sur terrain à l’aide d’une station totale optique.',
    image: '/images/realisations/p4-09.webp',
    aspect: 'tall',
  },
  {
    id: 'p4-07',
    title: 'Lecture de plans & coordination chantier',
    projectGroup: 'Pôle Études & Topographie',
    category: 'Études techniques',
    subtitle: 'Suivi Technique Terrain',
    description:
      'Validation des axes d’implantation et briefing technique directement sur le site des travaux.',
    image: '/images/realisations/p4-07.webp',
    aspect: 'tall',
  },
  {
    id: 'p4-08',
    title: 'Pose des chaises d’implantation',
    projectGroup: 'Pôle Études & Topographie',
    category: 'Études techniques',
    subtitle: 'Implantation d’Ouvrage',
    description:
      'Matérialisation au sol des axes de fondation et contrôle des équerrages d’après les plans d’exécution.',
    image: '/images/realisations/p4-08.webp',
    aspect: 'tall',
  },
  {
    id: 'p4-06',
    title: 'Ferraillage & amorce de poteau béton armé',
    projectGroup: 'Pôle Études & Topographie',
    category: 'Études techniques',
    subtitle: 'Contrôle Structural',
    description:
      'Assemblage des cadres, ligatures et coffrage de pied de poteau conformément aux notes de calcul.',
    image: '/images/realisations/p4-06.webp',
    aspect: 'tall',
  },

  // Dossier projet2 — 4 photos (Immeuble contemporain R+2)
  {
    id: 'projet2-10',
    title: 'Façade contemporaine à brise-soleil',
    projectGroup: 'Projet 2 · Immeuble R+2',
    category: 'Bâtiments',
    subtitle: 'Architecture & Gros Œuvre',
    description:
      'Réalisation de lames verticales architecturales en béton et coffrage soigné des baies de façade.',
    image: '/images/realisations/projet2-10.webp',
    aspect: 'wide',
  },
  {
    id: 'projet2-11',
    title: 'Structure sur poteaux circulaires',
    projectGroup: 'Projet 2 · Immeuble R+2',
    category: 'Bâtiments',
    subtitle: 'Portiques & Étaiement',
    description:
      'Exécution des niveaux supérieurs appuyés sur colonnes cylindriques et système d’étaiement renforcé.',
    image: '/images/realisations/projet2-11.webp',
    aspect: 'square',
  },
  {
    id: 'projet2-12',
    title: 'Chantier multi-niveaux en activité',
    projectGroup: 'Projet 2 · Immeuble R+2',
    category: 'Bâtiments',
    subtitle: 'Pilotage & Logistique',
    description:
      'Organisation de l’approvisionnement en matériaux, échafaudages et montée simultanée des murs porteurs.',
    image: '/images/realisations/projet2-12.webp',
    aspect: 'wide',
  },
  {
    id: 'projet2-13',
    title: 'Vue d’angle de l’élévation R+2',
    projectGroup: 'Projet 2 · Immeuble R+2',
    category: 'Bâtiments',
    subtitle: 'Gros Œuvre Avancé',
    description:
      'Continuité des chaînages horizontaux et verticaux assurant la rigidité globale de la construction.',
    image: '/images/realisations/projet2-13.webp',
    aspect: 'square',
  },

  // Dossier PROJET3 — 4 photos (Génie civil, terrassements & fondations en moellons)
  {
    id: 'projet3-14',
    title: 'Coffrage de longrines sur mur de fondation',
    projectGroup: 'Projet 3 · Fondations & Génie Civil',
    category: 'Génie civil',
    subtitle: 'Infrastructure & Fondation',
    description:
      'Préparation des coffrages de chaînage bas et attentes d’armatures sur maçonnerie de fondation.',
    image: '/images/realisations/projet3-14.webp',
    aspect: 'square',
  },
  {
    id: 'projet3-15',
    title: 'Terrassement & soubassement en moellons',
    projectGroup: 'Projet 3 · Fondations & Génie Civil',
    category: 'Génie civil',
    subtitle: 'Terrassement & Soutènement',
    description:
      'Ouverture des fouilles, réglage de plateforme et montée des murs de soutènement en pierre naturelle.',
    image: '/images/realisations/projet3-15.webp',
    aspect: 'wide',
  },
  {
    id: 'projet3-16',
    title: 'Chaînage béton armé sur maçonnerie de moellons',
    projectGroup: 'Projet 3 · Fondations & Génie Civil',
    category: 'Génie civil',
    subtitle: 'Soutènement & Stabilité',
    description:
      'Liaison structurale par ceinture en béton armé garantissant la tenue des murs de fondation sur terrain en pente.',
    image: '/images/realisations/projet3-16.webp',
    aspect: 'square',
  },
  {
    id: 'projet3-17',
    title: 'Vue d’ensemble des fondations & amorces',
    projectGroup: 'Projet 3 · Fondations & Génie Civil',
    category: 'Génie civil',
    subtitle: 'Emprise d’Ouvrage',
    description:
      'Achèvement du périmètre de fondation en moellons et mise en place des fers d’attente pour l’élévation.',
    image: '/images/realisations/projet3-17.webp',
    aspect: 'wide',
  },
];

export const METHODOLOGY_STEPS: MethodologyStep[] = [
  {
    number: '01',
    title: 'Analyse du besoin',
    description: 'Comprendre les objectifs et les contraintes du projet.',
    focus: 'Cadrage fonctionnel, visite de site et définition des priorités techniques.',
  },
  {
    number: '02',
    title: 'Études techniques',
    description: 'Élaborer les analyses et solutions adaptées.',
    focus: 'Études structurales, géotechniques, plans détaillés et dimensionnement des réseaux.',
  },
  {
    number: '03',
    title: 'Planification',
    description: 'Définir les étapes d’intervention.',
    focus: 'Ordonnancement des travaux, mobilisation des ressources et calendrier d’exécution.',
  },
  {
    number: '04',
    title: 'Exécution',
    description: 'Accompagner la réalisation du projet.',
    focus: 'Mise en œuvre sur chantier dans le respect des normes, des plans et de la sécurité.',
  },
  {
    number: '05',
    title: 'Suivi',
    description: 'Assurer le suivi technique des travaux.',
    focus: 'Contrôle qualité continu, vérifications d’avancement et accompagnement jusqu’à la réception.',
  },
];

export const COMMITMENTS: CommitmentItem[] = [
  {
    number: '01',
    title: 'Approche technique et professionnelle',
    description:
      'Chaque intervention repose sur une démarche d’ingénierie rigoureuse, des études préalables documentées et une exécution méthodique.',
    tag: 'Rigueur d’ingénierie',
  },
  {
    number: '02',
    title: 'Solutions adaptées aux besoins',
    description:
      'Nous concevons des réponses sur mesure tenant compte de la nature du terrain, des usages visés et des contraintes propres à chaque maître d’ouvrage.',
    tag: 'Sur-mesure technique',
  },
  {
    number: '03',
    title: 'Accompagnement des projets',
    description:
      'De la consultation initiale au suivi des travaux, un interlocuteur dédié coordonne les expertises pour assurer cohérence et sérénité.',
    tag: 'Continuité opérationnelle',
  },
  {
    number: '04',
    title: 'Vision durable de la construction',
    description:
      'Nous privilégions la qualité des structures, la fiabilité des installations et la pérennité des ouvrages pour bâtir durablement en Afrique.',
    tag: 'Pérennité des ouvrages',
  },
];

export const CONTACT_INFO = {
  company: 'FIABILITY AFRICA BUILDING CONSTRUCTION',
  shortName: 'FAB CONSTRUCTION',
  tagline: 'Ensemble Bâtissons l’Afrique',
  phones: [
    { display: '+237 658 853 747', href: 'tel:+237658853747' },
    { display: '+237 651 979 312', href: 'tel:+237651979312' },
    { display: '+237 675 700 034', href: 'tel:+237675700034' },
  ],
  email: 'fabconstruction03@gmail.com',
  emailHref: 'mailto:fabconstruction03@gmail.com',
  location: 'Yaoundé – Douala, Cameroun',
};
