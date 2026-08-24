// src/data/anatomyLabeling/index.ts
// Lazy registry for Anatomy Labeling diagrams, one file per month. Each month
// exports an array of diagrams (August: the eye and the ear). Mirrors
// culture/management — never static-import a month's file.

import type { AnatomyDiagram } from './2026-08';

export type { Hotspot, AnatomyDiagram } from './2026-08';

type AnatomyLoader = () => Promise<{ default: AnatomyDiagram[] }>;

const registry: Record<string, AnatomyLoader> = {
  '2026-08': () => import('./2026-08'),
};

const cache = new Map<string, AnatomyDiagram[]>();

/** "2026-08" -> its diagrams, or null if none authored. */
export const loadAnatomy = async (monthId: string): Promise<AnatomyDiagram[] | null> => {
  const hit = cache.get(monthId);
  if (hit) return hit;
  const loader = registry[monthId];
  if (!loader) return null;
  const mod = await loader();
  cache.set(monthId, mod.default);
  return mod.default;
};
