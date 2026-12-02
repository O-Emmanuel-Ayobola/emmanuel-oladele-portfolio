export type ZoneId = 'home' | 'work' | 'journey' | 'about' | 'contact';

export interface ZoneConfig {
  id: ZoneId;
  num: string;
  label: string;
  hudTitle: string;
  /** Logical 2D desk grid coordinates used for directional GPU glide & parallax */
  gridX: number;
  gridY: number;
  summary: string;
  shortcut: string;
}

/**
 * 5 Focused Editorial Sheets laid out cleanly on the walnut desk:
 *
 *               [03 Experience] (0, -1)
 *                       |
 *  [04 About] (-1, 0) - [01 Home] (0, 0) - [02 Work] (1, 0)
 *                                              |
 *                                        [05 Contact] (1, 1)
 */
export const ZONES: Record<ZoneId, ZoneConfig> = {
  home: {
    id: 'home',
    num: '01',
    label: 'Overview',
    hudTitle: '01 · Overview',
    gridX: 0,
    gridY: 0,
    summary: 'Introduction, credentials & quick notes',
    shortcut: '1',
  },
  work: {
    id: 'work',
    num: '02',
    label: 'Work',
    hudTitle: '02 · Selected Work',
    gridX: 1,
    gridY: 0,
    summary: 'E.ON Next, Jumia BIS, Omni Tool & Property Radar',
    shortcut: '2',
  },
  journey: {
    id: 'journey',
    num: '03',
    label: 'Experience',
    hudTitle: '03 · Experience',
    gridX: 0,
    gridY: -1,
    summary: 'Sudd Studio, E.ON Next Energy & Gradprentice',
    shortcut: '3',
  },
  about: {
    id: 'about',
    num: '04',
    label: 'About & Skills',
    hudTitle: '04 · About & Skills',
    gridX: -1,
    gridY: 0,
    summary: 'Background, MBA (MIS), AWS & 4 skill pillars',
    shortcut: '4',
  },
  contact: {
    id: 'contact',
    num: '05',
    label: 'Contact',
    hudTitle: '05 · Contact',
    gridX: 1,
    gridY: 1,
    summary: 'Direct email, phone & mechanical typewriter note',
    shortcut: '5',
  },
};

export const ZONE_LIST: ZoneConfig[] = [
  ZONES.home,
  ZONES.work,
  ZONES.journey,
  ZONES.about,
  ZONES.contact,
];
