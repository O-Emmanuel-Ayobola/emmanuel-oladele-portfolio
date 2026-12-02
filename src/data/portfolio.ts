/* =============================================================================
   PORTFOLIO SINGLE SOURCE OF TRUTH
   Edit profile details, projects, metrics, skills, experience, or image paths
   here. If you add real screenshots to `public/images/`, simply keep or update
   the `coverImage` / `gallery` paths—each slot automatically shows real media
   when present and falls back to the bespoke interactive diagram otherwise.
   ============================================================================= */

export type SkillCategoryId = 'data-bi' | 'web-eng' | 'cloud-systems';

export type ProjectId = 'eon-next' | 'sudd-studio' | 'property-radar';

export interface ProfileData {
  name: string;
  shortName: string;
  title: string;
  headlinePrefix: string;
  headlineSignalWord: string;
  roleAvailability: string;
  location: string;
  coordinates: string;
  timezone: string;
  email: string;
  linkedin: string;
  github: string;
  cvUrl: string;
  portraitImage: string;
  credentialsLine: string;
  web3formsAccessKey: string;
}

export interface ImpactMetric {
  id: string;
  index: string;
  prefix?: string;
  value: number;
  suffix?: string;
  displayOverride?: string;
  label: string;
  context: string;
  accent?: 'green' | 'blue' | 'ink';
}

export interface ProjectOutcomeStat {
  value: string;
  label: string;
}

export interface ProjectGalleryItem {
  fig: string;
  src: string;
  alt: string;
  caption: string;
  layout: 'full' | 'inset' | 'two-up';
}

export interface Project {
  id: ProjectId;
  hash: string;
  index: string;
  title: string;
  shortTitle: string;
  summary: string;
  role: string;
  period: string;
  domain: string;
  stack: string[];
  categories: SkillCategoryId[];
  coverImage: string;
  coverAlt: string;
  outcomes: ProjectOutcomeStat[];
  problem: string;
  problemCallout: string;
  whatIDidP1: string;
  whatIDidP2: string;
  architectureHighlights: string[];
  outcomeNarrative: string;
  links: { label: string; href: string; external?: boolean }[];
  gallery: ProjectGalleryItem[];
  nextId: ProjectId;
}

export interface SkillGroup {
  id: SkillCategoryId;
  label: string;
  shortDesc: string;
  items: string[];
  linkedProjects: ProjectId[];
}

export interface ExperienceItem {
  id: string;
  period: string;
  location: string;
  role: string;
  company: string;
  scope: string;
  summary: string;
  categories: SkillCategoryId[];
  expandable?: boolean;
}

export const PROFILE: ProfileData = {
  name: 'Emmanuel Ayobola Oladele',
  shortName: 'Emmanuel Oladele',
  title: 'Data & BI Engineer · Full-Stack Web Engineer',
  headlinePrefix: 'I turn messy business data into systems people can actually',
  headlineSignalWord: 'use.',
  roleAvailability: 'Data, BI & Full-Stack Engineering',
  location: 'Oakland, California',
  coordinates: '37.8044° N, 122.2712° W',
  timezone: 'America/Los_Angeles',
  email: 'emmayobola@gmail.com',
  linkedin: 'https://www.linkedin.com/in/oladele-emmanuel-ayobola-9b91621b4',
  github: 'https://github.com/O-Emmanuel-Ayobola',
  cvUrl: '/Emmanuel-Oladele-CV.pdf',
  portraitImage: '/images/emmanuel-portrait.webp',
  credentialsLine:
    'Emmanuel Ayobola Oladele · MSc MIS candidate, Lincoln University · BSc First Class, Middlesex · AWS Certified Cloud Practitioner',
  web3formsAccessKey: import.meta.env.VITE_WEB3FORMS_ACCESS_KEY || '',
};

export const IMPACT_METRICS: ImpactMetric[] = [
  {
    id: 'bills',
    index: 'M.01',
    prefix: '-',
    value: 10,
    suffix: '%',
    label: 'Customer Energy Bills',
    context: 'Consumption trend analytics supporting efficiency initiatives at E.ON Next',
    accent: 'green',
  },
  {
    id: 'debt',
    index: 'M.02',
    prefix: '+',
    value: 15,
    suffix: '%',
    label: 'Debt Recovery Lift',
    context: 'Targeted analytical segmentation models for enterprise debt resolution',
    accent: 'green',
  },
  {
    id: 'academics',
    index: 'M.03',
    value: 1,
    displayOverride: '1st Class',
    label: 'BSc · MSc MIS (2027)',
    context: 'Middlesex University Honours + Lincoln University graduate candidate',
    accent: 'ink',
  },
  {
    id: 'cloud',
    index: 'M.04',
    value: 100,
    displayOverride: 'AWS CCP',
    label: 'Cloud Certified',
    context: 'Certified Cloud Practitioner bridging BI pipelines & production web apps',
    accent: 'blue',
  },
];

export const PROJECTS: Project[] = [
  {
    id: 'eon-next',
    hash: '#case-eon-next',
    index: '01',
    title: 'E.ON Next',
    shortTitle: 'E.ON Next Energy Analytics',
    summary:
      'Turning enterprise energy data into decisions on customer bills and debt recovery.',
    role: 'Data Analyst',
    period: 'Dec 2022 – Sep 2024',
    domain: 'Enterprise Energy · BI & Analytics',
    stack: ['SQL', 'Python (Pandas)', 'SAP BI / Business Objects', 'Tableau', 'Advanced Excel'],
    categories: ['data-bi', 'cloud-systems'],
    coverImage: '/images/eon-next-cover.webp',
    coverAlt:
      'E.ON Next enterprise energy consumption and billing analytics overview in Tableau and SAP BI',
    outcomes: [
      { value: '-10%', label: 'Customer Energy Bill Reduction' },
      { value: '+15%', label: 'Debt Recovery Performance Lift' },
      { value: 'Zero', label: 'Critical Reconciliation Drops in CRM Migration' },
    ],
    problem:
      'E.ON Next operated across high-volume residential consumption, tariff, and arrears datasets distributed across legacy billing platforms. Operations and debt-resolution teams lacked unified, trustworthy segmentation—making it difficult to spot anomalous consumption patterns early or prioritize outreach where intervention would actually move outcomes.',
    problemCallout:
      'Enterprise datasets were rich in raw meter and account records, but fragmented reporting slowed both customer-efficiency programs and debt-recovery prioritization.',
    whatIDidP1:
      'I queried, cleaned, and modeled multi-source enterprise datasets using SQL and Python (Pandas), then surfaced repeatable executive and operational views in SAP BI / Business Objects and Tableau. By isolating tariff mismatches, seasonal consumption spikes, and historical payment behavior, I built clear analytical inputs that front-line and strategy teams could act on immediately.',
    whatIDidP2:
      'In parallel, I supported a large-scale enterprise CRM migration—authoring reconciliation checks across account balances, meter history, and billing flags to verify transfer integrity and prevent workflow disruption across customer-facing operations.',
    architectureHighlights: [
      'SQL + Pandas ETL validation scripts catching billing anomalies prior to dashboard refresh',
      'Cohort-based debt risk scoring enabling targeted, high-yield recovery workflows',
      'Automated SAP BI & Tableau executive views replacing manual spreadsheet merges',
      'End-to-end CRM migration audit checks verifying record parity across legacy & target schemas',
    ],
    outcomeNarrative:
      'The consumption trends I uncovered supported targeted energy-efficiency initiatives associated with a 10% reduction in customer energy bills. Simultaneously, the debt-resolution segmentation models contributed to a 15% increase in debt recovery while maintaining data integrity throughout the CRM platform transition.',
    links: [
      {
        label: 'Enterprise NDA — Anonymized Interactive Walkthrough Above',
        href: '',
      },
    ],
    gallery: [
      {
        fig: 'Fig. 01',
        src: '/images/eon-next-cover.webp',
        alt: 'Enterprise energy consumption & debt analytics overview',
        caption: 'Anonymized consumption & arrears telemetry overview',
        layout: 'full',
      },
    ],
    nextId: 'sudd-studio',
  },
  {
    id: 'sudd-studio',
    hash: '#case-sudd-studio',
    index: '02',
    title: 'Catering & Order Management Platform (Sudd Studio)',
    shortTitle: 'Sudd Studio Catering Platform',
    summary:
      'An end-to-end catering booking and live-menu platform for food-service clients.',
    role: 'Founder & Lead Web Developer',
    period: 'Jan 2023 – Present',
    domain: 'Food-Service SaaS · Full-Stack Web',
    stack: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Firestore'],
    categories: ['web-eng', 'cloud-systems'],
    coverImage: '/images/sudd-studio-cover.webp',
    coverAlt: 'Sudd Studio catering booking and live-menu platform main interface',
    outcomes: [
      { value: 'Real-time', label: 'Firestore Menu & Queue Synchronization' },
      { value: 'Mobile-First', label: 'End-to-End Customer Booking Flow' },
      { value: 'Full Lifecycle', label: 'Discovery, UX, Engineering & Ops' },
    ],
    problem:
      'Independent food-service and catering clients relied on scattered phone calls, DMs, and static PDF menus to quote events and manage dietary availability. When kitchen stock changed mid-day, customers still submitted invalid requests—creating manual back-and-forth and dropped bookings.',
    problemCallout:
      'Replacing manual DM/spreadsheet order intake with a single live-synced storefront and kitchen queue.',
    whatIDidP1:
      'Through Sudd Studio, I led the entire product lifecycle—from client discovery and operational workflow mapping through Figma prototyping, full-stack TypeScript engineering, and deployment. The storefront and admin panel share a real-time Firestore state model so menu items, package pricing, and availability flags update instantly across every customer viewport.',
    whatIDidP2:
      'I engineered an automated structured order-intake pipeline that validates headcount, event date constraints, and dietary modifiers before pushing confirmed requests directly into the kitchen queue—eliminating manual reconciliation and reducing friction on mobile devices.',
    architectureHighlights: [
      'Real-time Firestore snapshot listeners keeping kitchen inventory & public menus in lockstep',
      'Type-safe Next.js + TypeScript booking engine with automated request validation',
      'Mobile-first editorial UX tailored for fast package selection and quote submission',
      'Modular multi-client architecture reusable across boutique SMB hospitality engagements',
    ],
    outcomeNarrative:
      'Delivered a fast, reliable catering booking and live-menu platform that replaced fragmented manual outreach with structured digital intake—giving kitchen teams instant menu control and clients a seamless mobile booking experience.',
    links: [
      {
        label: 'Built via Sudd Studio — Request Live Demo',
        href: '#contact',
        external: false,
      },
    ],
    gallery: [
      {
        fig: 'Fig. 01',
        src: '/images/sudd-studio-cover.webp',
        alt: 'Sudd Studio catering booking and live-menu platform',
        caption: 'Live menu availability and real-time Firestore booking queue',
        layout: 'full',
      },
    ],
    nextId: 'property-radar',
  },
  {
    id: 'property-radar',
    hash: '#case-property-radar',
    index: '03',
    title: 'Property Radar',
    shortTitle: 'Property Radar Platform',
    summary:
      'A database-backed real-estate management platform, from user research to working build.',
    role: 'Full-Stack Developer & UX Designer',
    period: '2024',
    domain: 'PropTech · Relational Systems & UI',
    stack: ['Python', 'SQL', 'React', 'Figma'],
    categories: ['data-bi', 'web-eng'],
    coverImage: '/images/property-radar-cover.webp',
    coverAlt: 'Property Radar real-estate listing and tenant management platform overview',
    outcomes: [
      { value: '4-Entity', label: 'Normalized Relational SQL Architecture' },
      { value: 'End-to-End', label: 'User Research → Schema → React Build' },
      { value: 'Unified', label: 'Listings, Leases & Tenant Occupancy Ledger' },
    ],
    problem:
      'Small portfolio landlords and property managers frequently juggle listings, lease renewal dates, maintenance requests, and tenant histories across disconnected spreadsheets and email threads—leading to missed renewals, slow vacancy turnaround, and poor visibility into unit-level occupancy.',
    problemCallout:
      'Designing the relational data model first so listing filters, lease lifecycles, and tenant records stay strictly consistent.',
    whatIDidP1:
      'I started with user research and workflow mapping in Figma to pinpoint where property managers lost time during unit onboarding and lease tracking. From those flows, I designed a normalized SQL schema connecting properties, units, leases, and tenants with clear foreign-key integrity and status constraints.',
    whatIDidP2:
      'I then built the Python/SQL backend and React interface featuring searchable property listing modules, occupancy-status filters, and tenant lease ledgers—ensuring the interface reflected real operational states rather than superficial mock forms.',
    architectureHighlights: [
      'Normalized SQL schema linking Properties (1:N) → Units (1:N) → Leases (N:1) ← Tenants',
      'Python API layer enforcing lease overlap checks and occupancy state transitions',
      'Filterable React portfolio dashboard with unit-level status and renewal alerts',
      'Research-validated Figma flows translating messy landlord tasks into clear screens',
    ],
    outcomeNarrative:
      'Produced a cohesive, database-backed real-estate management build that demonstrates systems-first product engineering—bridging UX research, clean relational modeling, and responsive frontend execution.',
    links: [
      {
        label: 'Architecture & Code Walkthrough Available on Request',
        href: '#contact',
        external: false,
      },
    ],
    gallery: [
      {
        fig: 'Fig. 01',
        src: '/images/property-radar-cover.webp',
        alt: 'Property Radar relational schema and dashboard view',
        caption: 'Relational property schema and tenant occupancy interface',
        layout: 'full',
      },
    ],
    nextId: 'eon-next',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'data-bi',
    label: 'Data & BI',
    shortDesc: 'Querying, modeling, reconciliation, and executive storytelling.',
    items: ['SQL', 'Python (Pandas)', 'Tableau', 'SAP BI / Business Objects', 'Advanced Excel'],
    linkedProjects: ['eon-next', 'property-radar'],
  },
  {
    id: 'web-eng',
    label: 'Web Engineering',
    shortDesc: 'Type-safe interfaces, design systems, and full-stack product delivery.',
    items: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Figma / UX Systems'],
    linkedProjects: ['sudd-studio', 'property-radar'],
  },
  {
    id: 'cloud-systems',
    label: 'Cloud & Systems',
    shortDesc: 'Real-time state, cloud foundations, migrations, and versioned workflows.',
    items: ['AWS (Certified CCP)', 'Firestore', 'Relational Schema Design', 'CRM Migrations', 'Git'],
    linkedProjects: ['eon-next', 'sudd-studio'],
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: 'exp-1',
    period: 'Jan 2023 – Present',
    location: 'Oakland, CA / Remote',
    role: 'Web Developer / Founder',
    company: 'Sudd Studio',
    scope: 'Next.js, React, TypeScript, Tailwind CSS, Firestore',
    summary:
      'Founded and operate a boutique digital studio delivering bespoke web applications and operational platforms for small-to-medium businesses. Direct the full lifecycle—from client discovery, user research, and requirements gathering to UI/UX design, full-stack implementation, deployment, and ongoing maintenance. Built high-performance, mobile-first solutions including real-time catering booking and order-intake engines.',
    categories: ['web-eng', 'cloud-systems'],
  },
  {
    id: 'exp-2',
    period: 'Dec 2022 – Sep 2024',
    location: 'Nottingham, United Kingdom',
    role: 'Data Analyst',
    company: 'E.ON Next Energy Ltd.',
    scope: 'SQL, Python (Pandas), SAP BI / Business Objects, Tableau, Advanced Excel',
    summary:
      'Evaluated complex enterprise customer consumption and billing data to uncover operational bottlenecks and power data-driven decision-making. Uncovered usage trends supporting efficiency initiatives linked to a 10% reduction in customer energy bills, and built analytical models for targeted debt collection contributing to a 15% increase in debt recovery. Supported a large-scale enterprise CRM migration, safeguarding data integrity and workflow continuity across platforms.',
    categories: ['data-bi', 'cloud-systems'],
  },
  {
    id: 'exp-3',
    period: '2022',
    location: 'Nottingham, United Kingdom',
    role: 'Energy Specialist',
    company: 'E.ON Next Energy Ltd.',
    scope: 'Enterprise customer account platforms, consumption tracking, dispute resolution',
    summary:
      'Managed residential customer accounts across billing, tariffs, meter readings, direct debits, and escalations. Audited consumption histories to resolve complex billing discrepancies, applying structured analytical problem-solving to elevate front-line data accuracy and service standards.',
    categories: ['data-bi'],
  },
  {
    id: 'exp-4',
    period: 'May 2022 – Sep 2022',
    location: 'London, United Kingdom',
    role: 'Visual Designer (Apprenticeship)',
    company: 'Gradprentice',
    scope: 'Figma, Miro, Agile/Scrum, User-Centered Design',
    summary:
      'Conducted user research interviews and usability testing sessions to validate UX and interface decisions for web and mobile products. Produced wireframes, user flows, and interactive high-fidelity prototypes in Figma while collaborating closely with developers and product leads within Agile sprints.',
    categories: ['web-eng'],
    expandable: true,
  },
  {
    id: 'exp-5',
    period: 'Feb 2021 – Oct 2021',
    location: 'Remote, United Kingdom',
    role: 'Software Designer & Website Manager',
    company: 'Jemmadave Global Ventures',
    scope: 'Web architecture, Android prototyping, usability testing',
    summary:
      'Designed, built, and maintained the corporate web presence with a focus on accessibility and cross-device responsiveness. Researched, conceptualized, and prototyped an Android application, validating architectural trade-offs directly with business stakeholders.',
    categories: ['web-eng'],
    expandable: true,
  },
  {
    id: 'exp-6',
    period: 'Oct 2020 – Sep 2021',
    location: 'Lagos, Nigeria',
    role: 'IT Consultant (Internship)',
    company: 'Lightsome Private Academy',
    scope: 'Web portal deployment, systems analysis, process digitization',
    summary:
      'Designed and deployed a responsive institutional web portal to streamline academic communication across parents, teachers, and students. Audited administrative workflows, introducing digital tooling to eliminate paper-based bottlenecks and providing ongoing technical support.',
    categories: ['web-eng', 'cloud-systems'],
    expandable: true,
  },
];

export const EDUCATION = [
  {
    degree: 'MSc Management Information Systems',
    institution: 'Lincoln University, Oakland, CA',
    period: 'Expected 2027',
  },
  {
    degree: 'BSc (First Class Honours)',
    institution: 'Middlesex University',
    period: 'Completed',
  },
  {
    degree: 'AWS Certified Cloud Practitioner',
    institution: 'Amazon Web Services',
    period: 'Certified',
  },
];
