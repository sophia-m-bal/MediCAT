// src/data/content.ts
// ─────────────────────────────────────────────────────────────────────────────
// THE ONLY FILE THAT KNOWS WHICH CONTENT EXISTS.
//
// One block per month. Every content type for that month is listed together, so
// adding a month means editing exactly one place. Content types that haven't
// been authored for a month are simply absent — the loaders return null and the
// UI hides those panels (see the guard pattern at the bottom of this file).
//
// Everything is an unresolved import() thunk. Nothing pulls a 500-line data file
// into the module graph just by importing this index, and Vite code-splits each
// file into its own chunk.
//
// ⚠️ After editing this file, run:  python3 scripts/build_day_index.py
//    That regenerates dayIndex.ts, which resolveDay.ts needs in order to find a
//    stand-in case without downloading every month.
// ─────────────────────────────────────────────────────────────────────────────

import type { MonthData, PatientChart } from "./types";

type Loader<T> = () => Promise<{ default: T }>;

/** Every content type an authored month can supply. `month` is the only one
 *  that is required; the rest are optional and may be added later. */
export type MonthContent = {
  month: Loader<MonthData>;
  trivia?: Loader<Record<string, string>>;
  treatmentLab?: Loader<Record<string, unknown>>;
  management?: Loader<Record<string, unknown>>;
  pathologySorter?: Loader<Record<string, unknown>>;
  /** Keyed by date. Only diagnose days have an entry — see PatientChart. */
  patients?: Loader<Record<string, PatientChart>>;
  culture?: Loader<unknown>;        // month-level, not keyed by date
  medicalHistory?: Loader<unknown>; // month-level
  medicineGame?: Loader<unknown>;   // month-level
  anatomyLabeling?: Loader<unknown>;// month-level
};

export type ContentKind = Exclude<keyof MonthContent, "month">;

/** Content types keyed by DATE. The rest are month-level. */
export const DATE_KEYED: ContentKind[] = [
  "trivia",
  "treatmentLab",
  "management",
  "pathologySorter",
  "patients",
];

// ── The registry ─────────────────────────────────────────────────────────────
// TO ADD A MONTH: add one block. Nothing else in the codebase changes.

export const CONTENT: Record<string, MonthContent> = {
  "2026-08": {
    month:           () => import("./months/2026-08"),
    patients:        () => import("./patients/2026-08"),
    trivia:          () => import("./trivia/2026-08"),
    treatmentLab:    () => import("./treatmentLab/2026-08"),
    management:      () => import("./management/2026-08"),
    pathologySorter: () => import("./pathologySorter/2026-08"),
    culture:         () => import("./culture/2026-08"),
    medicalHistory:  () => import("./medicalHistory/2026-08"),
    medicineGame:    () => import("./medicineGame/2026-08"),
    anatomyLabeling: () => import("./anatomyLabeling/2026-08"),
  },

  "2026-09": {
    month:           () => import("./months/2026-09"),
    patients:        () => import("./patients/2026-09"),
    trivia:          () => import("./trivia/2026-09"),
    pathologySorter: () => import("./pathologySorter/2026-09"),
    treatmentLab:    () => import("./treatmentLab/2026-09"),
    management:      () => import("./management/2026-09"),
    // culture, medicalHistory, medicineGame and anatomyLabeling are not
    // authored for September. Those panels stay hidden.
  },

  "2027-01": {
    month:           () => import("./months/2027-01"),
    patients:        () => import("./patients/2027-01"),
    trivia:          () => import("./trivia/2027-01"),
    pathologySorter: () => import("./pathologySorter/2027-01"),
    treatmentLab:    () => import("./treatmentLab/2027-01"),
    management:      () => import("./management/2027-01"),
    culture:         () => import("./culture/2027-01"),
    medicalHistory:  () => import("./medicalHistory/2027-01"),
    medicineGame:    () => import("./medicineGame/2027-01"),
    anatomyLabeling: () => import("./anatomyLabeling/2027-01"),
  },
};

// ── Loading ──────────────────────────────────────────────────────────────────

const cache = new Map<string, unknown>();

async function load<T>(monthId: string, kind: keyof MonthContent): Promise<T | null> {
  const key = `${monthId}:${String(kind)}`;
  if (cache.has(key)) return cache.get(key) as T;

  const loader = CONTENT[monthId]?.[kind] as Loader<T> | undefined;
  if (!loader) return null;

  try {
    const mod = await loader();
    cache.set(key, mod.default);
    return mod.default;
  } catch (err) {
    // A missing chunk should never take the page down — hide the panel instead.
    console.warn(`[content] failed to load ${key}`, err);
    return null;
  }
}

/** The month's Daily Case data, or null if that month isn't authored. */
export const loadMonth = (monthId: string) => load<MonthData>(monthId, "month");

/**
 * One date-keyed content item — trivia, treatment lab, management, sorter.
 *
 * IMPORTANT: pass the SOURCE date from resolveDay(), not today's date. When the
 * app is serving a stand-in case from another month, the supporting content has
 * to come from that same case, not from today's empty slot.
 */
export async function loadForDate<T = unknown>(
  kind: ContentKind,
  sourceIso: string,
): Promise<T | null> {
  const monthId = sourceIso.slice(0, 7);
  const bundle = await load<Record<string, T>>(monthId, kind);
  return bundle?.[sourceIso] ?? null;
}

/** A month-level content item — culture, history, medicine game, anatomy. */
export const loadForMonth = <T = unknown>(kind: ContentKind, monthId: string) =>
  load<T>(monthId, kind);

/** Sorted ids of every authored month. Drives the archive and calendar views. */
export const authoredMonths = (): string[] => Object.keys(CONTENT).sort();

export const hasMonth = (monthId: string): boolean => monthId in CONTENT;

/** Which optional panels a month can show. Use it to render tabs honestly
 *  rather than showing an entry point that leads to an empty screen. */
export const kindsFor = (monthId: string): ContentKind[] =>
  Object.keys(CONTENT[monthId] ?? {}).filter((k) => k !== "month") as ContentKind[];

// ── UI guard pattern ─────────────────────────────────────────────────────────
//
//   const trivia = await loadForDate<string>("trivia", res.sourceIso);
//   {trivia && <DidYouKnow text={trivia} />}
//
// Never render a panel's heading or entry point before its content resolves.
// An empty box reads as broken; an absent box reads as a different layout.
