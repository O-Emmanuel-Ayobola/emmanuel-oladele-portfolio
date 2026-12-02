/* =============================================================================
   PORTFOLIO SINGLE SOURCE OF TRUTH — SYNCED WITH CV (EMMANUEL A. OLADELE)
   ============================================================================= */

export type SkillCategoryId = 'data-bi' | 'systems' | 'web-cloud' | 'tools';

export type ProjectId =
  | 'eon-next'
  | 'jumia-bis'
  | 'omni-tool'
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
  headlinePrefix: 'I turn complex operational data into systems businesses can actually',
  headlineSignalWord: 'use.',
  roleAvailability: 'BI, Data & Systems Analyst Internships',
  location: 'Oakland, California',
  coordinates: '37.8044° N, 122.2712° W',
  timezone: 'America/Los_Angeles',
  phone: '(678) 592-6766',
  email: 'emmayobola@gmail.com',
  linkedin: 'https://www.linkedin.com/in/emmanuel-a-oladele/',
  github: 'https://github.com/O-Emmanuel-Ayobola',
  cvUrl: '/Emmanuel-Oladele-CV.pdf',
  portraitImage: '/images/emmanuel-portrait.webp',
  credentialsLine:
    'MBA Candidate (MIS), Lincoln University (Aug 2027) · BSc (Hons) First Class, Middlesex · AWS Certified Cloud Practitioner',
  summary:
    'MBA Candidate in Management Information Systems with a First-Class Honours background in IT & Business Information Systems. Bridging technical architecture and business strategy—translating operational datasets into actionable intelligence, optimizing workflows, and shipping data-driven digital products. Seeking an internship with intent to return to full-time degree completion.',
  web3formsAccessKey: import.meta.env.VITE_WEB3FORMS_ACCESS_KEY || '',
};

export const IMPACT_METRICS: ImpactMetric[] = [
  {
    id: 'mba',
    index: 'M.01',
    value: 2027,
    displayOverride: 'MBA (MIS)',
    label: 'Lincoln University · Aug 2027',
    context:
      'Seeking BI, Data & Systems Analyst internship with intent to return to full-time degree',
    accent: 'green',
  },
  {
    id: 'honours',
    index: 'M.02',
    value: 1,
    displayOverride: '1st Class',
    label: 'BSc (Hons) IT & BIS',
    context: 'Middlesex University, London (Class of 2022) · Real Estate Capstone',
    accent: 'ink',
  },
  {
    id: 'omni',
    index: 'M.03',
    value: 25,
    suffix: '+',
    label: 'WASM Client Utilities',
    context: 'Omni Tool — zero-server-overhead data transformation & encryption suite',
    accent: 'blue',
  },
  {
    id: 'aws',
    index: 'M.04',
    value: 100,
    displayOverride: 'AWS CCP',
    label: 'Certified · Jun 2024',
    context: 'Amazon Web Services + Aptech Advanced Diploma in Software Engineering',
    accent: 'green',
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
      'SQL, Python, Tableau & SAP BI analytics optimizing enterprise debt recovery and CRM data integrity.',
    role: 'Data Analyst',
    period: 'Sep 2022 – Sep 2024',
    domain: 'Enterprise Energy · BI & CRM Migration',
    stack: ['SQL', 'Python', 'Tableau', 'SAP BI', 'Advanced Excel'],
    categories: ['data-bi', 'systems'],
    coverImage: '/images/eon-next-cover.webp',
    coverAlt: 'E.ON Next enterprise billing analytics and CRM reconciliation dashboard',
    outcomes: [
      { value: 'Thousands', label: 'Customer Accounts Reconciled in CRM Migration' },
      { value: 'Automated', label: 'Tableau & SAP BI Executive Reporting Cycles' },
      { value: 'Faster', label: 'Cross-Departmental Debt Resolution Pipelines' },
    ],
    problem:
      'Complex residential consumer transaction datasets contained systemic billing discrepancies across legacy platforms, creating manual reporting bottlenecks for leadership and slowing cross-departmental debt recovery workflows.',
    problemCallout:
      'Turning fragmented billing and CRM records into reconciled, executive-ready intelligence.',
    whatIDidP1:
      'Extracted, cleaned, and modeled consumer transaction datasets using SQL, Python, and Advanced Excel to surface systemic billing discrepancies and optimize debt-recovery prioritization. Engineered interactive Tableau and SAP BI dashboards delivering portfolio health metrics to senior department leaders.',
    whatIDidP2:
      'Managed large-scale CRM migrations by authoring validation scripts and multi-stage reconciliations across thousands of customer accounts, safeguarding data integrity, compliance, and uninterrupted service continuity.',
    architectureHighlights: [
      'SQL & Python anomaly detection scripts isolating billing discrepancies before reporting',
      'Interactive Tableau & SAP BI portfolio dashboards reducing manual reporting cycles',
      'Automated CRM migration validation & parity checks across thousands of accounts',
      'Data-backed operational recommendations accelerating debt resolution pipelines',
    ],
    outcomeNarrative:
      'Delivered trusted executive visibility across energy billing and debt portfolios, cut manual reporting overhead, secured end-to-end CRM migration compliance, and accelerated cross-departmental issue resolution times.',
    links: [
      {
        label: 'Enterprise NDA — Explore Interactive BI / SQL Walkthrough Above',
        href: '',
      },
    ],
    nextId: 'jumia-bis',
  },
  {
    id: 'jumia-bis',
    hash: '#case-jumia-bis',
    index: '02',
    title: 'Enterprise BIS & User Sentiment Analysis (Jumia)',
    shortTitle: 'Jumia BIS & Sentiment',
    summary:
      'Text mining unstructured e-commerce reviews in WEKA & visualizing supply-chain bottlenecks in Tableau.',
    role: 'BI & Systems Analyst',
    period: 'Case Study',
    domain: 'E-Commerce BIS · Data Mining & Tableau',
    stack: ['WEKA', 'Tableau', 'Data Mining', 'Sentiment Analysis', 'BIS'],
    categories: ['data-bi', 'systems'],
    coverImage: '/images/jumia-bis-cover.webp',
    coverAlt: 'Jumia enterprise BIS sentiment analysis and Tableau executive dashboard',
    outcomes: [
      { value: 'WEKA NLP', label: 'Unstructured Review Text Mining & Classification' },
      { value: 'Tableau BI', label: 'Executive Pain-Point & Bottleneck Dashboards' },
      { value: 'Supply + CRM', label: 'Actionable Logistics & Retention Playbooks' },
    ],
    problem:
      'High-volume e-commerce platforms accumulate thousands of unstructured customer reviews hiding root-cause operational failures across logistics tracking, fulfillment delays, and post-purchase CRM responsiveness.',
    problemCallout:
      'Extracting structured operational failure signals out of noisy, unstructured customer feedback.',
    whatIDidP1:
      'Analyzed the strategic role of Business Information Systems (BIS) across operations, logistics tracking, and executive decision-making for Jumia. Conducted text mining and sentiment classification on unstructured consumer review datasets using WEKA to categorize operational failure points and service bottlenecks.',
    whatIDidP2:
      'Translated statistical text-mining outputs into executive-ready Tableau dashboards that map customer sentiment directly to supply chain fulfillment stages and CRM touchpoints.',
    architectureHighlights: [
      'WEKA tokenization, stop-word filtering, and polarity classification pipeline',
      'Failure-point taxonomy separating logistics, payment, and product quality issues',
      'Executive Tableau visual stories linking sentiment shifts to operational KPIs',
      'Strategic BIS recommendations for supply chain visibility and CRM optimization',
    ],
    outcomeNarrative:
      'Transformed raw unstructured consumer text into a prioritized operational roadmap, demonstrating how Business Information Systems and data mining drive executive supply-chain and CRM decisions.',
    links: [
      {
        label: 'Case Study Walkthrough — Request Full Report',
        href: '#contact',
        external: false,
      },
    ],
    nextId: 'omni-tool',
  },
  {
    id: 'omni-tool',
    hash: '#case-omni-tool',
    index: '03',
    title: 'Client-Side Productivity & Web-Utility Platform (Omni Tool)',
    shortTitle: 'Omni Tool (WASM)',
    summary:
      '25+ browser-based data transformation, file formatting & client-side encryption utilities powered by WebAssembly.',
    role: 'Lead Architect',
    period: '2025 – 2026',
    domain: 'WebAssembly · Privacy-First Systems',
    stack: ['TypeScript', 'React', 'WebAssembly', 'Tailwind CSS', 'Client Crypto'],
    categories: ['web-cloud', 'systems'],
    coverImage: '/images/omni-tool-cover.webp',
    coverAlt: 'Omni Tool WebAssembly client-side productivity and data utility platform',
    outcomes: [
      { value: '25+ Tools', label: 'Browser-Native Data, File & Encryption Utilities' },
      { value: '0% Server', label: 'Zero Cloud Compute Overhead via WebAssembly' },
      { value: '100% Local', label: 'Strict On-Device Data Privacy Enforcement' },
    ],
    problem:
      'Everyday data analysts and teams frequently upload sensitive CSVs, PDFs, and configuration files to ad-heavy third-party web converters—exposing confidential records to unknown servers and slow round-trip uploads.',
    problemCallout:
      'Moving heavy data transformation and encryption directly onto client hardware via WebAssembly.',
    whatIDidP1:
      'Architected a unified client-side productivity platform hosting 25+ browser-based utilities spanning data transformation, file formatting, image/PDF processing, and client-side encryption.',
    whatIDidP2:
      'Leveraged WebAssembly and modern browser APIs to execute compute-heavy transformations locally at near-native speed—eliminating cloud compute costs while guaranteeing user files never leave the browser.',
    architectureHighlights: [
      'WebAssembly execution modules delivering sub-second local file & data processing',
      'Zero-upload privacy architecture keeping sensitive business files strictly on-device',
      'Modular React + TypeScript tool registry built for rapid utility expansion',
      'Clean unified UX replacing dozens of fragmented ad-ridden web converters',
    ],
    outcomeNarrative:
      'Shipped a fast, privacy-first utility suite that eliminates backend processing costs and demonstrates modern client-side systems architecture.',
    links: [
      {
        label: 'GitHub Profile (@O-Emmanuel-Ayobola)',
        href: 'https://github.com/O-Emmanuel-Ayobola',
        external: true,
      },
    ],
    nextId: 'property-radar',
  },
  {
    id: 'property-radar',
    hash: '#case-property-radar',
    index: '04',
    title: 'Real Estate Management Solution & Property Radar',
    shortTitle: 'Property Radar & REMS',
    summary:
      'Normalized ERD relational system + emerging-market commercial real estate concept from UCD research to UAT.',
    role: 'Systems Architect & Full-Stack Dev',
    period: 'Capstone & Concept',
    domain: 'PropTech · Relational ERD & UCD',
    stack: ['SQL / ERD', 'Systems Analysis', 'React', 'Figma', 'UAT'],
    categories: ['systems', 'web-cloud', 'tools'],
    coverImage: '/images/property-radar-cover.webp',
    coverAlt: 'Real Estate Management Solution ERD and Property Radar occupancy interface',
    outcomes: [
      { value: '3NF ERD', label: 'Normalized Relational Schema for Leases & Payments' },
      { value: 'Full SDLC', label: 'Research → Wireframes → Build → UAT Validation' },
      { value: 'Mobile-First', label: 'Designed for Emerging-Market Broker Transparency' },
    ],
    problem:
      'Property workflows across emerging markets suffer from opaque broker validation, scattered spreadsheets for lease/payment records, and high administrative friction during tenant onboarding.',
    problemCallout:
      'Combining rigorous functional decomposition and ERD normalization with user-centered mobile prototypes.',
    whatIDidP1:
      'Engineered an end-to-end Real Estate Management System (First-Class BSc Capstone) applying systems analysis, functional decomposition, entity-relationship modeling (ERD), and process mapping to automate lease tracking, tenant onboarding, and payment ledgers.',
    whatIDidP2:
      'Extended the research into Property Radar—a commercial real estate concept addressing broker validation and lease transparency through qualitative user research, detailed functional specifications, Figma flows, and comprehensive unit, integration, and UAT testing.',
    architectureHighlights: [
      'Normalized relational ERD connecting Properties, Units, Leases, Tenants & Payments',
      'Qualitative user research translated into BPMN flows and Figma prototypes',
      'End-to-end unit, integration, and User Acceptance Testing (UAT) signoff',
      'Mobile-first architecture tailored for emerging-market transactional constraints',
    ],
    outcomeNarrative:
      'Earned First-Class Honours recognition and validated how structured systems analysis, clean relational design, and UCD reduce administrative overhead and boost lease transparency.',
    links: [
      {
        label: 'View Real Estate Repo on GitHub',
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
    shortDesc: 'Querying, ETL pipelines, data mining & executive Tableau/SAP dashboards.',
    items: [
      'SQL',
      'Python (Pandas, NumPy)',
      'Tableau',
      'SAP BI / Business Objects',
      'Excel (VBA, Power Query)',
      'WEKA (Data Mining)',
      'ETL Pipelines',
    ],
    linkedProjects: ['eon-next', 'jumia-bis'],
  },
  {
    id: 'systems',
    label: 'Business & Systems Analysis',
    shortDesc: 'BPMN process modeling, requirements, CRM migrations & UCD.',
    items: [
      'Requirements Gathering',
      'BPMN Process Modeling',
      'Systems Architecture',
      'Functional Specs',
      'CRM Migration & Auditing',
      'Gap Analysis',
      'Agile / Scrum',
    ],
    linkedProjects: ['eon-next', 'jumia-bis', 'property-radar'],
  },
  {
    id: 'web-cloud',
    label: 'Software & Web Architecture',
    shortDesc: 'Relational DBs, REST APIs, React/Next.js & GCP/Firebase cloud.',
    items: [
      'Relational DB Design',
      'REST APIs',
      'TypeScript / JavaScript',
      'React & Next.js',
      'Tailwind CSS',
      'GCP & Firebase',
      'Git / GitHub',
    ],
    linkedProjects: ['omni-tool', 'property-radar'],
  },
  {
    id: 'tools',
    label: 'Tools & Delivery',
    shortDesc: 'Design handoffs, SDLC governance, UAT & sprint execution.',
    items: ['Figma', 'Miro', 'SDLC', 'UAT Testing', 'Jira / Scrum', 'AWS CCP'],
    linkedProjects: ['property-radar', 'omni-tool'],
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: 'exp-1',
    period: 'Jan 2024 – Present',
    location: 'Oakland, CA / Remote',
    role: 'Digital Operations & Technical Lead',
    company: 'Sudd Studio',
    scope: 'Systems Architecture, Funnel Data Audits, Firebase/GCP, REST APIs, React/Next.js',
    summary:
      'Direct client discovery, systems architecture, and end-to-end digital delivery for multi-industry clients. Conduct data audits and funnel analyses to build conversion-optimized portals, design Firebase/GCP schema models with sub-second query latencies, and lead sprint governance and stakeholder signoffs.',
    bullets: [
      'Direct client discovery, systems architecture, and end-to-end digital delivery across multi-industry clients.',
      'Conduct data audits and funnel performance analyses to build conversion-optimized web apps and portals.',
      'Design schema models, REST API integrations, and Firebase/GCP cloud storage ensuring real-time sync and sub-second query latencies.',
      'Manage cross-functional sprint workflows, milestones, and stakeholder signoffs under strict code and data governance.',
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
      'Extracted, cleaned, and modeled consumer transaction datasets using SQL, Python, and Advanced Excel to uncover systemic billing discrepancies and optimize debt recovery. Engineered interactive Tableau & SAP BI dashboards for leadership and executed validation reconciliations across large-scale CRM migrations.',
    bullets: [
      'Extracted, cleaned, and modeled complex consumer transaction datasets (SQL, Python, Excel) to identify systemic billing discrepancies and optimize debt recovery.',
      'Engineered interactive Tableau and SAP BI dashboards delivering portfolio health metrics to senior leaders and reducing manual reporting cycles.',
      'Managed large-scale CRM migrations, executing validation scripts and reconciliations across thousands of customer accounts.',
      'Formulated data-backed operational recommendations streamlining cross-departmental debt management pipelines.',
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
      'Created detailed wireframes, interactive prototypes, and high-fidelity UI specifications in Figma and Miro for cross-platform web and mobile products. Led qualitative user research and iterative usability testing while partnering with engineers in Agile sprints.',
    bullets: [
      'Created wireframes, interactive prototypes, and high-fidelity UI specifications in Figma and Miro for cross-platform web & mobile apps.',
      'Conducted qualitative user research and iterative usability testing to uncover friction points and validate design decisions.',
      'Collaborated with engineers in Agile teams to translate business and functional requirements into production-ready handoffs.',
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
      'Coursework: Enterprise Information Systems, Advanced Database Systems, Managerial Analytics, Digital Transformation, Strategic & Change Management.',
  },
  {
    degree: 'BSc (Hons) IT & Business Information Systems',
    institution: 'Middlesex University, London',
    period: '2022 · First-Class Honours',
    detail:
      'Focus Areas: AI/ML, UI/UX, Strategic Management, Systems Analysis. Capstone: Real Estate Management System.',
  },
  {
    degree: 'AWS Certified Cloud Practitioner',
    institution: 'Amazon Web Services',
    period: 'Jun 2024',
    detail: 'Cloud architecture, security, billing, and enterprise cloud foundations.',
  },
  {
    degree: 'Advanced Diploma in Software Engineering',
    institution: 'Aptech Computer Education',
    period: '2021',
    detail: 'Foundational software architecture, relational databases, and web engineering.',
  },
];
