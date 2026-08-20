// src/data/pathologySorter/index.ts
// Lazy registry for authored Pathology Sorter findings, one file per month.
// Mirrors culture/management/trivia — never static-import a month's set; add one
// registry line per month. A month with none falls back to the generated deck.

import type { Finding } from './2026-08';

export type { Finding } from './2026-08';
export type SorterData = Record<string, Finding[]>;

type SorterLoader = () => Promise<{ default: SorterData }>;

const registry: Record<string, SorterLoader> = {
  '2026-08': () => import('./2026-08'),
};

const cache = new Map<string, SorterData>();

/** "2026-08" -> its authored findings, or null if none authored. */
export const loadSorter = async (monthId: string): Promise<SorterData | null> => {
  const hit = cache.get(monthId);
  if (hit) return hit;
  const loader = registry[monthId];
  if (!loader) return null;
  const mod = await loader();
  cache.set(monthId, mod.default);
  return mod.default;
};
