export type ChapterId =
  | 'prologue'
  | 'foundations'
  | 'enterprise'
  | 'craft'
  | 'toolkit'
  | 'contact';

export interface ChapterConfig {
  id: ChapterId;
  roman: string;
  num: string;
  label: string;
  era: string;
  location: string;
  summary: string;
}

export const CHAPTERS: ChapterConfig[] = [
  {
    id: 'prologue',
    roman: 'I',
    num: '01',
    label: 'Prologue',
    era: 'Present',
    location: 'Oakland, CA',
    summary: 'Introduction, credentials & quick notes',
  },
  {
    id: 'foundations',
    roman: 'II',
    num: '02',
    label: 'Foundations',
    era: '2021 – 2022',
    location: 'London, UK',
    summary: 'Aptech, Middlesex First-Class BSc & Gradprentice',
  },
  {
    id: 'enterprise',
    roman: 'III',
    num: '03',
    label: 'Enterprise Scale',
    era: '2022 – 2024',
    location: 'Nottingham, UK',
    summary: 'E.ON Next Energy BI, SQL auditing & CRM migration',
  },
  {
    id: 'craft',
    roman: 'IV',
    num: '04',
    label: 'Selected Work',
    era: '2024 – 2026',
    location: 'Sudd Studio & Research',
    summary: 'E.ON Next, Jumia BIS, Omni Tool WASM & Property Radar',
  },
  {
    id: 'toolkit',
    roman: 'V',
    num: '05',
    label: 'MBA & Skills',
    era: '2025 – 2027',
    location: 'Lincoln University',
    summary: 'MBA (MIS), AWS Certified & 4 core capability pillars',
  },
  {
    id: 'contact',
    roman: 'VI',
    num: '06',
    label: 'Write a Note',
    era: 'Next Chapter',
    location: 'Bay Area · Remote',
    summary: 'Direct contact & mechanical typewriter desk',
  },
];

// Keep ZoneId alias exported for CommandPalette compatibility
export type ZoneId = ChapterId;
export const ZONE_LIST = CHAPTERS;
