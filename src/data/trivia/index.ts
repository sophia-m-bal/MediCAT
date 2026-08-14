// src/data/trivia/index.ts
// ---------------------------------------------------------------------------
// Lazy registry for "Did You Know?" trivia, one file per month, keyed by ISO
// date. Mirrors months/index.ts: never static-import a trivia file; add one
// registry line per month. A month with no trivia file simply shows no panel.
// ---------------------------------------------------------------------------

type TriviaMap = Record<string, string>;
type TriviaLoader = () => Promise<{ default: TriviaMap }>;

const registry: Record<string, TriviaLoader> = {
  "2026-08": () => import("./2026-08"),
};

const cache = new Map<string, TriviaMap>();

/** "2026-08" -> its trivia map, or null if none authored. */
export const loadTrivia = async (monthId: string): Promise<TriviaMap | null> => {
  const hit = cache.get(monthId);
  if (hit) return hit;
  const loader = registry[monthId];
  if (!loader) return null;
  const mod = await loader();
  cache.set(monthId, mod.default);
  return mod.default;
};
