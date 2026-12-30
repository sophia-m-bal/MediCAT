// src/data/pathologySorter/index.ts
// ---------------------------------------------------------------------------
// COMPATIBILITY SHIM — the registry now lives in ../content.ts.
// ---------------------------------------------------------------------------

import { loadForMonth } from "../content";

export type { Finding } from "./2026-08";
import type { Finding } from "./2026-08";

export type SorterData = Record<string, Finding[]>;

export const loadSorter = (monthId: string): Promise<SorterData | null> =>
  loadForMonth<SorterData>("pathologySorter", monthId);
