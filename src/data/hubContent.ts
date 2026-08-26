// Mini-games catalog for the Clinical Simulations arcade.
//
// The playable games (Pathology Sorter, Case Match, Anatomy Labeling, Treatment
// Lab) are rendered as explicit "ready" doors in the Hub, so they are NOT listed
// here — this array is only the coming-soon shelf.

export interface MiniGameEntry { icon: string; title: string; description: string; status: 'ready' | 'soon'; }

export const miniGames: MiniGameEntry[] = [
  { icon: '📜', title: 'Medical History', description: 'Sort historical milestones into the correct timeline.', status: 'soon' },
  { icon: '🔬', title: 'Histology Hero', description: 'Identify tissue types from a microscope view.', status: 'soon' },
  { icon: '🧭', title: 'Transmission Trace', description: 'Maze tracing how viruses travel or neurotransmitters hit receptors.', status: 'soon' },
];
