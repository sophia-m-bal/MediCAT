// src/data/culture/index.ts
// ---------------------------------------------------------------------------
// COMPATIBILITY SHIM — the registry now lives in ../content.ts.
// ---------------------------------------------------------------------------

import { loadForMonth } from "../content";

export type { FamousFace, MediaPick } from "./2026-08";
import type { FamousFace, MediaPick } from "./2026-08";

export type CultureData = { faces: FamousFace[]; media: MediaPick[] };

export const loadCulture = (monthId: string): Promise<CultureData | null> =>
  loadForMonth<CultureData>("culture", monthId);
