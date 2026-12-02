/* =============================================================================
   PORTFOLIO DATA — GROUNDED DIRECTLY IN EMMANUEL A. OLADELE'S CV
   Plain, concrete, recruiter-verifiable copy. Zero filler or buzzword fluff.
   ============================================================================= */

export type SkillCategoryId = 'data-bi' | 'systems' | 'web-cloud' | 'tools';

export type ProjectId =
  | 'eon-next'
  | 'omni-tool'
  | 'sudd-studio'
  | 'jumia-bis'
  | 'property-radar';

export interface ProfileData {
  name: string;
  shortName: string;
  cvName: string;
  title: string;
  headlinePrefix: string;
  headlineSignalWord: string;
  roleAvailability: string;
  location: string;
  coordinates: string;
  timezone: string;
  phone: string;
  email: string;
  linkedin: string;
  github: string;
  cvUrl: string;
  portraitImage: string;
  credentialsLine: string;
  summary: string;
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
  bullets: string[];
  categories: SkillCategoryId[];
  expandable?: boolean;
}

export const PROFILE: ProfileData = {
  name: 'Emmanuel Ayobola Oladele',
  shortName: 'Emmanuel A. Oladele',
  cvName: 'EMMANUEL A. OLADELE',
  title: 'Business Intelligence · Data & Systems Analyst · MBA Candidate (MIS)',
  headlinePrefix: 'Turning messy operational data into reporting and web systems teams can',
  headlineSignalWord: 'rely on.',
  roleAvailability: 'Business Intelligence, Data & Systems Analyst Internships',
  location: 'Oakland, California',
  coordinates: 'Oakland, CA · Pacific Time',
  timezone: 'America/Los_Angeles',
  phone: '(678) 592-6766',
  email: 'emmayobola@gmail.com',
  linkedin: 'https://www.linkedin.com/in/emmanuel-a-oladele/',
  github: 'https://github.com/O-Emmanuel-Ayobola',
  cvUrl: '/Emmanuel-Oladele-CV.pdf',
  portraitImage: '/images/emmanuel-portrait.jpg',
  credentialsLine:
    'MBA (MIS), Lincoln University (Expected Aug 2027) · BSc (Hons) First Class, Middlesex · AWS Cloud Practitioner',
  summary:
    'MBA candidate in Management Information Systems at Lincoln University (Oakland, CA) with a First-Class Honours BSc in IT & Business Information Systems. Two years analyzing billing, debt, and CRM migration data at E.ON Next Energy in the UK, alongside leading web and database architecture for clients at Sudd Studio. Seeking an internship before returning to full-time degree completion.',
  web3formsAccessKey: import.meta.env.VITE_WEB3FORMS_ACCESS_KEY || '',
};

export const IMPACT_METRICS: ImpactMetric[] = [
  {
    id: 'mba',
    index: '01',
    value: 2027,
    displayOverride: 'MBA (MIS)',
    label: 'Lincoln University · Expected Aug 2027',
    context: 'Seeking BI, Data & Systems Analyst internships in the Bay Area or remote',
    accent: 'ink',
  },
  {
    id: 'honours',
    index: '02',
    value: 1,
    displayOverride: 'First-Class',
    label: 'BSc (Hons) IT & Business Information Systems',
    context: 'Middlesex University, London (Class of 2022) · Real Estate Systems Capstone',
    accent: 'ink',
  },
  {
    id: 'omni',
    index: '03',
    value: 43,
    suffix: '+',
    label: 'Local WebAssembly Utilities',
    context: 'OmniTool (omnitool.suddstudio.com) — PDF, image & data tools with zero uploads',
    accent: 'ink',
  },
  {
    id: 'aws',
    index: '04',
    value: 100,
    displayOverride: 'AWS CCP',
    label: 'Certified Cloud Practitioner · Jun 2024',
    context: 'Paired with Aptech Advanced Diploma in Software Engineering (2021)',
    accent: 'ink',
  },
];

export const PROJECTS: Project[] = [
  {
    id: 'eon-next',
    hash: '#case-eon-next',
    index: '01',
    title: 'E.ON Next Energy Analytics & CRM Migration',
    shortTitle: 'E.ON Next BI & CRM',
    summary:
      'Billing discrepancy auditing, Tableau & SAP BI reporting, and account reconciliation during a large-scale CRM migration.',
    role: 'Data Analyst',
    period: 'Sep 2022 – Sep 2024',
    domain: 'Enterprise Energy',
    stack: ['SQL', 'Python', 'Tableau', 'SAP BI', 'Advanced Excel'],
    categories: ['data-bi', 'systems'],
    coverImage: '',
    coverAlt: 'E.ON Next billing analytics and CRM account reconciliation view',
    outcomes: [
      { value: 'Thousands', label: 'Customer accounts validated during CRM migration' },
      { value: 'Automated', label: 'Tableau & SAP BI reporting for leadership' },
      { value: 'Streamlined', label: 'Cross-team debt recovery workflows' },
    ],
    problem:
      'Residential billing extracts contained recurring tariff and balance discrepancies across legacy tables, creating manual spreadsheet reporting cycles and slowing debt-resolution handoffs.',
    problemCallout:
      'Reconciling fragmented billing records into reliable executive dashboards and validated CRM migrations.',
    whatIDidP1:
      'Queried, cleaned, and modeled consumer transaction datasets with SQL, Python, and Excel to surface billing discrepancies and prioritize debt-recovery queues. Built Tableau and SAP BI dashboards tracking portfolio health for department leaders.',
    whatIDidP2:
      'Wrote pre- and post-migration validation queries across thousands of customer accounts during CRM cutovers, verifying balance parity and compliance without interrupting customer service.',
    architectureHighlights: [
      'SQL & Python exception scripts flagging tariff and balance mismatches prior to billing runs',
      'Self-serve Tableau and SAP BI views replacing recurring manual spreadsheet exports',
      'Multi-stage CRM migration reconciliation scripts across thousands of accounts',
      'Operational reporting supporting faster cross-departmental debt resolution',
    ],
    outcomeNarrative:
      'Gave department leaders dependable portfolio reporting, shortened manual reporting cycles, and maintained account accuracy across CRM system migrations.',
    links: [
      {
        label: 'Enterprise NDA — Interactive BI & SQL walkthrough shown above',
        href: '',
      },
    ],
    nextId: 'omni-tool',
  },
  {
    id: 'omni-tool',
    hash: '#case-omni-tool',
    index: '02',
    title: 'Client-Side Productivity & Utility Suite (OmniTool)',
    shortTitle: 'OmniTool (WASM)',
    summary:
      '43+ browser-native PDF, image, data conversion, and encryption utilities running 100% locally via WebAssembly with zero file uploads.',
    role: 'Lead Architect',
    period: '2025 – 2026',
    domain: 'WebAssembly Tools',
    stack: ['TypeScript', 'React', 'Next.js', 'WebAssembly', 'Tailwind CSS'],
    categories: ['web-cloud', 'systems'],
    coverImage: '/images/omnitool-live.jpg',
    coverAlt: 'Live screenshot of OmniTool at omnitool.suddstudio.com — privacy-first local browser utilities',
    outcomes: [
      { value: '43+ Tools', label: 'PDF, image, data formatting & encryption utilities' },
      { value: '0% Server', label: 'All compute runs locally via WebAssembly' },
      { value: '100% Offline', label: 'Files never leave the user’s device' },
    ],
    problem:
      'Analysts and everyday teams routinely upload sensitive CSVs, PDFs, and config files to ad-heavy third-party websites just to compress a PDF, convert an image, or format data.',
    problemCallout:
      'Running heavy file and data utilities directly in the browser so sensitive files never leave the device.',
    whatIDidP1:
      'Architected and shipped OmniTool (omnitool.suddstudio.com), a unified client-side web suite bundling 43+ everyday utilities—covering PDF compression/editing, OCR text extraction, image conversion, QR generation, and developer data transforms.',
    whatIDidP2:
      'Used WebAssembly and browser-native APIs to execute compute-heavy processing locally at near-native speed, eliminating backend server compute costs while enforcing strict on-device privacy.',
    architectureHighlights: [
      'WebAssembly modules handling PDF, image, and data transforms inside the browser',
      'Zero-upload offline architecture keeping private files strictly on-device',
      'Searchable 43-tool modular TypeScript registry with installable PWA support',
      'Live in production at omnitool.suddstudio.com',
    ],
    outcomeNarrative:
      'Shipped a live, privacy-first utility suite running 43+ tools locally in the browser with zero server compute overhead.',
    links: [
      {
        label: 'Open Live App (omnitool.suddstudio.com)',
        href: 'https://omnitool.suddstudio.com',
        external: true,
      },
      {
        label: 'View Source on GitHub',
        href: 'https://github.com/O-Emmanuel-Ayobola/omnitool',
        external: true,
      },
    ],
    nextId: 'sudd-studio',
  },
  {
    id: 'sudd-studio',
    hash: '#case-sudd-studio',
    index: '03',
    title: 'Sudd Studio — Client Digital Platforms & Operations',
    shortTitle: 'Sudd Studio Builds',
    summary:
      'Systems architecture, conversion-focused web portals, and cloud data models shipped for Swahili Spot, Triple Chris Logistics, Damos Animal Hospital, and Lightsome Academy.',
    role: 'Digital Operations & Technical Lead',
    period: 'Jan 2024 – Present',
    domain: 'Client Systems & Web',
    stack: ['Next.js', 'TypeScript', 'PostgreSQL', 'Firebase / GCP', 'Tailwind CSS'],
    categories: ['systems', 'web-cloud', 'data-bi'],
    coverImage: '/images/suddstudio-live.jpg',
    coverAlt: 'Live screenshot of Sudd Studio at suddstudio.com',
    outcomes: [
      { value: '5+ Live Sites', label: 'Hospitality, logistics, healthcare & education builds' },
      { value: 'Firebase & SQL', label: 'Sub-second cloud & relational schemas' },
      { value: 'End-to-End', label: 'Discovery, funnel audits, build & stakeholder signoff' },
    ],
    problem:
      'Growing local businesses across logistics, hospitality, veterinary care, and education often rely on fragmented inquiry forms, manual booking sheets, and slow template websites that leak conversions.',
    problemCallout:
      'Pairing data audits and clean cloud architecture with bespoke, fast client web platforms.',
    whatIDidP1:
      'Direct client discovery, funnel audits, and technical architecture across multi-industry engagements—including Swahili Spot (Oakland hospitality), Triple Chris LLC (Forney, TX freight logistics), Damos Animal Hospital, and Lightsome Private Academy.',
    whatIDidP2:
      'Engineered Next.js, TypeScript, PostgreSQL, and Firebase/GCP architectures delivering fast inquiry workflows, structured quote/booking pipelines, and clean editorial UI.',
    architectureHighlights: [
      'Triple Chris Logistics (triplechrislogistic.web.app) — freight quoting & owner-operator onboarding',
      'Swahili Spot (suddstudio.com/work/swahili-spot) — Oakland hospitality & menu showcase',
      'Damos Animal Hospital — Next.js + Motion veterinary hub & intake experience',
      'Lightsome Private Academy — Next.js + PostgreSQL admissions & school platform',
    ],
    outcomeNarrative:
      'Delivered production client platforms across four industries with clear conversion funnels, clean data models, and fast page performance.',
    links: [
      {
        label: 'Visit Sudd Studio (suddstudio.com)',
        href: 'https://suddstudio.com',
        external: true,
      },
      {
        label: 'Triple Chris Logistics Live',
        href: 'https://triplechrislogistic.web.app',
        external: true,
      },
    ],
    nextId: 'jumia-bis',
  },
  {
    id: 'jumia-bis',
    hash: '#case-jumia-bis',
    index: '04',
    title: 'Enterprise BIS & User Sentiment Analysis (Jumia)',
    shortTitle: 'Jumia BIS & Sentiment',
    summary:
      'WEKA text mining on unstructured e-commerce reviews paired with Tableau dashboards mapping logistics and CRM pain points.',
    role: 'BI & Systems Analyst',
    period: 'Academic Case Study',
    domain: 'E-Commerce BIS',
    stack: ['WEKA', 'Tableau', 'Text Mining', 'Sentiment Analysis', 'BIS'],
    categories: ['data-bi', 'systems'],
    coverImage: '',
    coverAlt: 'Jumia sentiment classification and Tableau dashboard study',
    outcomes: [
      { value: 'WEKA NLP', label: 'Text mining & polarity classification on reviews' },
      { value: 'Tableau', label: 'Dashboards linking sentiment to fulfillment stages' },
      { value: 'BIS Strategy', label: 'Supply chain & CRM improvement roadmap' },
    ],
    problem:
      'High-volume consumer reviews hold clear signals about delivery delays, stockouts, and refund friction, but unstructured text rarely reaches operational decision-makers in a structured format.',
    problemCallout:
      'Turning unstructured customer reviews into categorized operational failure points.',
    whatIDidP1:
      'Evaluated how Business Information Systems support Jumia’s logistics tracking and executive reporting. Processed unstructured consumer reviews in WEKA using tokenization, stop-word filtering, and sentiment classification to group operational issues.',
    whatIDidP2:
      'Built Tableau dashboards connecting negative sentiment clusters directly to last-mile delivery, third-party stockouts, and post-purchase CRM touchpoints.',
    architectureHighlights: [
      'WEKA text preprocessing and polarity classification pipeline',
      'Issue taxonomy separating logistics tracking, fulfillment, and CRM refund speed',
      'Tableau executive views highlighting highest-friction customer touchpoints',
      'Concrete BIS recommendations for carrier visibility and vendor inventory alerts',
    ],
    outcomeNarrative:
      'Converted raw review text into a structured diagnostic dashboard showing leadership exactly where supply-chain and CRM workflows were eroding customer trust.',
    links: [
      {
        label: 'Request full written report via Contact',
        href: '#contact',
        external: false,
      },
    ],
    nextId: 'property-radar',
  },
  {
    id: 'property-radar',
    hash: '#case-property-radar',
    index: '05',
    title: 'Real Estate Management Solution & Property Radar',
    shortTitle: 'Property Radar & REMS',
    summary:
      'Normalized 3NF relational database, BPMN process models, Figma prototypes, and UAT-tested real estate leasing software.',
    role: 'Systems Analyst & Developer',
    period: 'BSc Capstone & Concept',
    domain: 'PropTech & Relational DB',
    stack: ['SQL / 3NF ERD', 'BPMN', 'React', 'Figma', 'UAT'],
    categories: ['systems', 'web-cloud', 'tools'],
    coverImage: '',
    coverAlt: 'Real Estate Management Solution relational schema and lease ledger',
    outcomes: [
      { value: '3NF ERD', label: 'Normalized schema for properties, leases & payments' },
      { value: 'Full SDLC', label: 'User research → wireframes → build → UAT' },
      { value: 'First-Class', label: 'BSc Honours Capstone recognition' },
    ],
    problem:
      'Emerging-market property leasing relies heavily on informal brokers and scattered spreadsheets, leading to unclear lease terms, manual payment tracking, and high tenant onboarding friction.',
    problemCallout:
      'Pairing clean relational database design with user-tested mobile workflows.',
    whatIDidP1:
      'Engineered a Real Estate Management System (First-Class BSc Capstone) using functional decomposition, BPMN process mapping, and 3NF entity-relationship modeling to track properties, units, leases, and payment ledgers.',
    whatIDidP2:
      'Extended the work into Property Radar—a commercial real estate concept grounded in qualitative user interviews, detailed functional specifications, interactive Figma prototypes, and unit/integration/UAT testing.',
    architectureHighlights: [
      '3NF relational schema linking Properties, Units, Leases, Tenants, and Payments',
      'User-centered interviews translated into BPMN flows and Figma prototypes',
      'Documented unit, integration, and User Acceptance Testing (UAT) signoff',
      'Mobile-first interface designed around real emerging-market constraints',
    ],
    outcomeNarrative:
      'Earned First-Class Honours and showed how disciplined requirements analysis, clean SQL modeling, and usability testing reduce administrative errors in property operations.',
    links: [
      {
        label: 'View repository on GitHub',
        href: 'https://github.com/O-Emmanuel-Ayobola/Real-estate-management-system',
        external: true,
      },
    ],
    nextId: 'eon-next',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'data-bi',
    label: 'Data Analytics & BI',
    shortDesc: 'SQL querying, Python modeling, ETL workflows, and executive dashboards.',
    items: [
      'SQL',
      'Python (Pandas, NumPy)',
      'Tableau',
      'SAP BI / Business Objects',
      'Excel (VBA, Power Query)',
      'WEKA (Text & Data Mining)',
      'ETL & Data Reconciliation',
    ],
    linkedProjects: ['eon-next', 'jumia-bis'],
  },
  {
    id: 'systems',
    label: 'Business & Systems Analysis',
    shortDesc: 'Process mapping, requirements specs, CRM migrations, and governance.',
    items: [
      'Requirements Gathering',
      'BPMN Process Modeling',
      'ERD & Relational Modeling',
      'Functional Specifications',
      'CRM Migration & Auditing',
      'Gap Analysis',
      'Agile / Scrum',
    ],
    linkedProjects: ['eon-next', 'jumia-bis', 'property-radar'],
  },
  {
    id: 'web-cloud',
    label: 'Software & Cloud Architecture',
    shortDesc: 'Database-backed web portals, REST APIs, WebAssembly, and cloud hosting.',
    items: [
      'TypeScript & JavaScript',
      'React & Next.js',
      'WebAssembly',
      'REST APIs',
      'Firebase & GCP',
      'AWS (Cloud Practitioner)',
      'Git & GitHub',
    ],
    linkedProjects: ['omni-tool', 'property-radar'],
  },
  {
    id: 'tools',
    label: 'Design & Delivery',
    shortDesc: 'Usability research, Figma prototypes, SDLC, and UAT signoff.',
    items: ['Figma', 'Miro', 'User Research', 'Usability Testing', 'SDLC', 'UAT Testing'],
    linkedProjects: ['property-radar', 'omni-tool'],
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: 'exp-1',
    period: 'Jan 2024 – Present',
    location: 'Oakland, CA · Remote',
    role: 'Digital Operations & Technical Lead',
    company: 'Sudd Studio',
    scope: 'Systems Architecture, Funnel Audits, Firebase/GCP, REST APIs, React & Next.js',
    summary:
      'Lead client discovery, systems architecture, and web delivery across client engagements. Run funnel data audits, design Firebase/GCP schemas for low-latency queries, and manage sprint signoffs.',
    bullets: [
      'Direct client discovery, systems architecture, and end-to-end digital delivery across multi-industry clients.',
      'Conduct data audits and funnel performance analyses to build conversion-focused web applications and portals.',
      'Design schema models, REST API integrations, and Firebase/GCP cloud storage for real-time sync and fast query response.',
      'Manage sprint workflows, milestones, and stakeholder signoffs under clear code and data governance.',
    ],
    categories: ['systems', 'web-cloud', 'data-bi'],
  },
  {
    id: 'exp-2',
    period: 'Sep 2022 – Sep 2024',
    location: 'Nottingham, United Kingdom',
    role: 'Data Analyst',
    company: 'E.ON Next Energy Ltd.',
    scope: 'SQL, Python, Tableau, SAP BI / Business Objects, Advanced Excel, CRM Migration',
    summary:
      'Modeled consumer billing datasets with SQL, Python, and Excel to catch billing discrepancies and improve debt recovery. Built Tableau and SAP BI leadership dashboards and validated CRM migrations.',
    bullets: [
      'Extracted, cleaned, and modeled residential transaction datasets (SQL, Python, Excel) to uncover billing discrepancies and prioritize debt recovery.',
      'Built Tableau and SAP BI dashboards delivering portfolio metrics to department leaders and cutting manual reporting cycles.',
      'Executed validation scripts and account reconciliations across thousands of customer records during large-scale CRM migrations.',
      'Delivered data-backed recommendations streamlining cross-departmental debt resolution workflows.',
    ],
    categories: ['data-bi', 'systems'],
  },
  {
    id: 'exp-3',
    period: 'May 2022 – Sep 2022',
    location: 'London, United Kingdom',
    role: 'Visual Designer (Apprenticeship)',
    company: 'Gradprentice',
    scope: 'Figma, Miro, Qualitative User Research, Usability Testing, Agile Handoffs',
    summary:
      'Built wireframes, interactive prototypes, and UI specs in Figma and Miro for web and mobile products. Ran qualitative user testing and partnered with engineers during Agile sprints.',
    bullets: [
      'Created wireframes, interactive prototypes, and UI specifications in Figma and Miro for web and mobile products.',
      'Conducted qualitative user research and iterative usability testing to pinpoint workflow friction.',
      'Partnered with engineers in Agile sprints to translate functional requirements into clean production handoffs.',
    ],
    categories: ['tools', 'systems'],
  },
];

export const EDUCATION = [
  {
    degree: 'MBA — Management Information Systems',
    institution: 'Lincoln University, Oakland, CA',
    period: 'Expected Aug 2027',
    detail:
      'Enterprise Information Systems, Advanced Database Systems, Managerial Analytics, Digital Transformation, Strategic & Change Management.',
  },
  {
    degree: 'BSc (Hons) IT & Business Information Systems',
    institution: 'Middlesex University, London',
    period: '2022 · First-Class Honours',
    detail:
      'AI/ML, UI/UX, Strategic Management, Systems Analysis. Capstone: Real Estate Management System.',
  },
  {
    degree: 'AWS Certified Cloud Practitioner',
    institution: 'Amazon Web Services',
    period: 'Jun 2024',
    detail: 'Cloud architecture, security fundamentals, billing, and core AWS services.',
  },
  {
    degree: 'Advanced Diploma in Software Engineering',
    institution: 'Aptech Computer Education',
    period: '2021',
    detail: 'Software architecture, relational databases, and web application engineering.',
  },
];
