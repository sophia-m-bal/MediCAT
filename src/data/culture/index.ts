// src/data/culture/index.ts
// Lazy registry for Culture & Society content, one file per month. Mirrors
// months/index.ts — never static-import a culture file; add one registry line
// per month. A month with none simply shows placeholders.

import type { FamousFace, MediaPick } from './2026-08';

export type { FamousFace, MediaPick } from './2026-08';
export type CultureData = { faces: FamousFace[]; media: MediaPick[] };

type CultureLoader = () => Promise<{ default: CultureData }>;

const registry: Record<string, CultureLoader> = {
  '2026-08': () => import('./2026-08'),
};

const cache = new Map<string, CultureData>();

/** "2026-08" -> its culture data, or null if none authored. */
export const loadCulture = async (monthId: string): Promise<CultureData | null> => {
  const hit = cache.get(monthId);
  if (hit) return hit;
  const loader = registry[monthId];
  if (!loader) return null;
  const mod = await loader();
  cache.set(monthId, mod.default);
  return mod.default;
};
