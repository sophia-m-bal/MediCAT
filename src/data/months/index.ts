// src/data/months/index.ts
// ---------------------------------------------------------------------------
// The ONLY file that knows which months exist.
//
// Months are referenced as unresolved import() thunks, never static imports.
// Two consequences, both deliberate:
//   1. Vite code-splits each month into its own chunk — the player downloads
//      one month, not twelve.
//   2. Nothing pulls a 500-line data file into the module graph (or into an
//      AI assistant's context) just by importing this index.
//
// TO ADD A MONTH: drop the file in this folder, add one line to `registry`.
// ---------------------------------------------------------------------------

import type { MonthData } from "../types";

type MonthLoader = () => Promise<{ default: MonthData }>;

const registry: Record<string, MonthLoader> = {
  "2026-07": () => import("./2026-07"), // PRACTICE DATA
  "2026-08": () => import("./2026-08"), // authored — Eyes & Ears
};

/** Resolved months, cached so revisiting a day doesn't re-await the chunk. */
const cache = new Map<string, MonthData>();

/** "2026-08" -> MonthData, or null if that month hasn't been authored yet. */
export const loadMonth = async (monthId: string): Promise<MonthData | null> => {
  const hit = cache.get(monthId);
  if (hit) return hit;

  const loader = registry[monthId];
  if (!loader) return null;

  const mod = await loader();
  cache.set(monthId, mod.default);
  return mod.default;
};

/** Sorted list of authored month ids. Drives the archive / calendar view. */
export const availableMonths = (): string[] => Object.keys(registry).sort();

export const hasMonth = (monthId: string): boolean => monthId in registry;
