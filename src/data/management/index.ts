// src/data/management/index.ts
// Lazy registry for Management & Care ("Human Compass") content, one file per
// month. Mirrors culture/index.ts — never static-import a management file; add
// one registry line per month. A month with none simply shows placeholders.

import type { ManagementCard } from './2026-08';

export type { ManagementCard } from './2026-08';
export type ManagementData = Record<string, ManagementCard>;

type ManagementLoader = () => Promise<{ default: ManagementData }>;

const registry: Record<string, ManagementLoader> = {
  '2026-08': () => import('./2026-08'),
};

const cache = new Map<string, ManagementData>();

/** "2026-08" -> its management cards, or null if none authored. */
export const loadManagement = async (monthId: string): Promise<ManagementData | null> => {
  const hit = cache.get(monthId);
  if (hit) return hit;
  const loader = registry[monthId];
  if (!loader) return null;
  const mod = await loader();
  cache.set(monthId, mod.default);
  return mod.default;
};
