// Placeholder scaffolding for the Home hub's tabbed sections.
// Intentionally content-free — no medical claims. Fill with credible,
// sourced information later. The shapes below are the contract the Hub renders.

export interface ResearchItem { date: string; title: string; summary: string; source: string; }
export interface EpiStat { number: string; label: string; }
export interface Researcher { avatar: string; name: string; role: string; focus: string; }
export interface MediaPick { kind: 'Film' | 'Book' | 'Documentary'; title: string; note: string; }
export interface FamousFace { name: string; note: string; }

export interface GlobalPulse { research: ResearchItem[]; epi: EpiStat[]; researchers: Researcher[]; }
export interface Culture { media: MediaPick[]; famousFaces: FamousFace[]; ethicsDilemma: string; }
export interface HumanCompass { careTips: string[]; caregiver: string[]; facilityNote: string; }

// -- Did You Know trivia ------------------------------------------------------
export function getTrivia(_month: number): string {
  return 'Daily trivia will appear here once content is added.';
}

// -- Global Pulse -------------------------------------------------------------
export function getGlobalPulse(_month: number): GlobalPulse {
  return {
    research: [
      { date: '—', title: 'Research headlines go here', summary: 'A live feed of recent findings for this month’s focus area will be wired in later.', source: 'Placeholder' },
    ],
    epi: [
      { number: '—', label: 'Epidemiology snapshot to be populated' },
    ],
    researchers: [
      { avatar: '🔬', name: 'Featured Researcher', role: 'Institution', focus: 'Researcher profiles will be curated here.' },
    ],
  };
}

// -- Culture & Society --------------------------------------------------------
export function getCulture(_month: number): Culture {
  return {
    media: [{ kind: 'Film', title: 'Curated picks go here', note: 'Films, books, and documentaries for this theme, added later.' }],
    famousFaces: [{ name: 'Notable figure', note: 'People who help de-stigmatize this month’s conditions.' }],
    ethicsDilemma: 'A weekly moral dilemma for this theme will appear here.',
  };
}

// -- Human Compass ------------------------------------------------------------
export function getHumanCompass(_month: number): HumanCompass {
  return {
    careTips: ['Practical daily management tips will be written here.'],
    caregiver: ['Caregiver resources and burnout prevention, added later.'],
    facilityNote: 'Facility Finder (map of nearby treatment centers) — to be connected.',
  };
}

// -- Mini Games catalog -------------------------------------------------------
export interface MiniGameEntry { icon: string; title: string; description: string; status: 'ready' | 'soon'; }

export const miniGames: MiniGameEntry[] = [
  { icon: '🫀', title: 'Anatomy Labeling', description: 'Drag-and-drop identification of affected organ parts.', status: 'soon' },
  { icon: '💊', title: 'Treatment Lab', description: 'Choose a safe first-line drug, route, and dose; vitals react in real time.', status: 'soon' },
  { icon: '📜', title: 'Medical History', description: 'Sort historical milestones into the correct timeline.', status: 'soon' },
  { icon: '🔬', title: 'Histology Hero', description: 'Identify tissue types from a microscope view.', status: 'soon' },
  { icon: '↔️', title: 'Pathology Sorter', description: 'Fast-paced swipe to identify correct vs. incorrect symptoms.', status: 'soon' },
  { icon: '🧭', title: 'Transmission Trace', description: 'Maze tracing how viruses travel or neurotransmitters hit receptors.', status: 'soon' },
];
