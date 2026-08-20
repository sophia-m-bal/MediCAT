// src/data/anatomy/index.ts
// Lazy registry for the Anatomy Labeling diagram, one per month. Mirrors
// culture/management — never static-import a month's diagram; add one registry
// line per month. A month with none simply hides the game / shows a placeholder.

import type { AnatomyDiagram } from './2026-08';

export type { AnatomyPart, AnatomyDiagram } from './2026-08';

type AnatomyLoader = () => Promise<{ default: AnatomyDiagram }>;

const registry: Record<string, AnatomyLoader> = {
  '2026-08': () => import('./2026-08'),
};

const cache = new Map<string, AnatomyDiagram>();

/** "2026-08" -> its labelled diagram, or null if none authored. */
export const loadAnatomy = async (monthId: string): Promise<AnatomyDiagram | null> => {
  const hit = cache.get(monthId);
  if (hit) return hit;
  const loader = registry[monthId];
  if (!loader) return null;
  const mod = await loader();
  cache.set(monthId, mod.default);
  return mod.default;
};
