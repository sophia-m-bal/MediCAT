// src/data/management/index.ts
// ---------------------------------------------------------------------------
// COMPATIBILITY SHIM — the registry now lives in ../content.ts.
// ---------------------------------------------------------------------------

import { loadForMonth } from "../content";

export type { ManagementCard } from "./2026-08";
import type { ManagementCard } from "./2026-08";

export type ManagementData = Record<string, ManagementCard>;

export const loadManagement = (monthId: string): Promise<ManagementData | null> =>
  loadForMonth<ManagementData>("management", monthId);
