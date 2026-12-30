// src/data/trivia/index.ts
// ---------------------------------------------------------------------------
// COMPATIBILITY SHIM — the registry now lives in ../content.ts.
// Kept so existing importers keep working. New code: import from '../content'.
// ---------------------------------------------------------------------------

import { loadForMonth } from "../content";

type TriviaMap = Record<string, string>;

/** "2026-08" -> its trivia map, or null if none authored. */
export const loadTrivia = (monthId: string): Promise<TriviaMap | null> =>
  loadForMonth<TriviaMap>("trivia", monthId);
