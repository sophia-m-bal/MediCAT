// src/data/treatmentLab/index.ts
// ---------------------------------------------------------------------------
// COMPATIBILITY SHIM — the registry now lives in ../content.ts.
// ---------------------------------------------------------------------------

import { loadForMonth } from "../content";
import type { TreatmentCase } from "./lists";

export * from "./lists";

type LabMap = Record<string, TreatmentCase>;

export const loadLab = (monthId: string): Promise<LabMap | null> =>
  loadForMonth<LabMap>("treatmentLab", monthId);
