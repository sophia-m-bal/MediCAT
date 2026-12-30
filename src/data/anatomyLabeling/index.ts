// src/data/anatomyLabeling/index.ts
// ---------------------------------------------------------------------------
// COMPATIBILITY SHIM — the registry now lives in ../content.ts.
// ---------------------------------------------------------------------------

import { loadForMonth } from "../content";

export type { Hotspot, AnatomyDiagram } from "./2026-08";
import type { AnatomyDiagram } from "./2026-08";

export const loadAnatomy = (monthId: string): Promise<AnatomyDiagram[] | null> =>
  loadForMonth<AnatomyDiagram[]>("anatomyLabeling", monthId);
