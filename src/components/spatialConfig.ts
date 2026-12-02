export type ZoneId =
  | 'home'
  | 'about'
  | 'work'
  | 'journey'
  | 'lab'
  | 'contact';

export interface ZoneConfig {
  id: ZoneId;
  num: string;
  label: string;
  hudTitle: string;
  x: number;
  y: number;
  width: number;
  height: number;
  dotColor: string;
  shortcut: string;
}

/**
 * World coordinate origin (0, 0) = Home center.
 * Clean spacing guarantees zero overlap at 100% focus OR aerial Overview zoom.
 */
export const ZONES: Record<ZoneId, ZoneConfig> = {
  home: {
    id: 'home',
    num: '01',
    label: 'Home',
    hudTitle: '01 // HOME (CENTER)',
    x: 0,
    y: 0,
    width: 940,
    height: 620,
    dotColor: '#f59e0b',
    shortcut: '1',
  },
  about: {
    id: 'about',
    num: '02',
    label: 'About',
    hudTitle: '02 // ABOUT & DOSSIER (WEST)',
    x: -1280,
    y: 0,
    width: 940,
    height: 640,
    dotColor: '#60a5fa',
    shortcut: '2',
  },
  work: {
    id: 'work',
    num: '03',
    label: 'Work',
    hudTitle: '03 // SELECTED WORK (EAST)',
    x: 1320,
    y: 0,
    width: 1020,
    height: 660,
    dotColor: '#3b82f6',
    shortcut: '3',
  },
  journey: {
    id: 'journey',
    num: '04',
    label: 'Journey',
    hudTitle: '04 // CAREER LEDGER (NORTH)',
    x: 0,
    y: -900,
    width: 960,
    height: 640,
    dotColor: '#10b981',
    shortcut: '4',
  },
  lab: {
    id: 'lab',
    num: '05',
    label: 'Stack & Lab',
    hudTitle: '05 // INTERACTIVE LAB (SOUTH)',
    x: 0,
    y: 900,
    width: 980,
    height: 640,
    dotColor: '#a855f7',
    shortcut: '5',
  },
  contact: {
    id: 'contact',
    num: '06',
    label: 'Contact',
    hudTitle: '06 // DIRECT DISPATCH (SOUTH-EAST)',
    x: 1320,
    y: 900,
    width: 940,
    height: 630,
    dotColor: '#fb923c',
    shortcut: '6',
  },
};

export const ZONE_LIST: ZoneConfig[] = [
  ZONES.home,
  ZONES.about,
  ZONES.work,
  ZONES.journey,
  ZONES.lab,
  ZONES.contact,
];

// World bounds for Overview Zoom & Radar Mini-Map normalization
export const WORLD_BOUNDS = {
  minX: -1820,
  maxX: 1920,
  minY: -1280,
  maxY: 1280,
  overviewX: 60,
  overviewY: 0,
};

export function worldToRadarPercent(x: number, y: number) {
  const px =
    ((x - WORLD_BOUNDS.minX) / (WORLD_BOUNDS.maxX - WORLD_BOUNDS.minX)) * 100;
  const py =
    ((y - WORLD_BOUNDS.minY) / (WORLD_BOUNDS.maxY - WORLD_BOUNDS.minY)) * 100;
  return {
    left: Math.max(8, Math.min(92, px)),
    top: Math.max(10, Math.min(90, py)),
  };
}
