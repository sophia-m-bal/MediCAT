// src/data/treatmentLab/index.ts
// Lazy registry for Treatment Lab cases, one file per month, keyed by ISO date.
// Fixed dropdown lists + types are static in ./lists (tiny, shared). Only the
// per-day case data is lazy-loaded. Add one registry line per authored month.

import type { TreatmentCase } from './lists';

export * from './lists';

type LabMap = Record<string, TreatmentCase>;
type LabLoader = () => Promise<{ default: LabMap }>;

const registry: Record<string, LabLoader> = {
  '2026-08': () => import('./2026-08'),
};

const cache = new Map<string, LabMap>();

/** "2026-08" -> its lab cases, or null if none authored. */
export const loadLab = async (monthId: string): Promise<LabMap | null> => {
  const hit = cache.get(monthId);
  if (hit) return hit;
  const loader = registry[monthId];
  if (!loader) return null;
  const mod = await loader();
  cache.set(monthId, mod.default);
  return mod.default;
};
