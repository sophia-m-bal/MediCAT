// src/data/types.ts
// ---------------------------------------------------------------------------
// The single source of truth for Medicat's data shapes.
// Every month file and every component imports from here. Nothing else
// defines these types locally.
// ---------------------------------------------------------------------------

/**
 * The core teaching payload for a single day. UNCHANGED from the original
 * Phase 2 design — NarrativeReport consumes exactly this.
 */
export type CaseFile = {
  /** 3 items. Cryptic clues on diagnose days; "key facts" on wellness days. */
  symptoms: string[];
  /** Prose containing literal "[BLANK]" markers, split on at render time. */
  narrative: string;
  /** Correct answers, in the order the [BLANK] markers appear. */
  blanks: string[];
  /** Draggable options: every entry in `blanks`, plus plausible distractors. */
  wordBank: string[];
};

/**
 * Mon–Fri: the full game. Guess the ailment in 5, then fill the report.
 * Sat/Sun: no guessing step — open the report directly.
 */
export type DayMode = "diagnose" | "wellness";

/** Difficulty tier — year-1 answers are nameable by a non-medical adult. */
export type CurriculumYear = 2026 | 2027 | 2028;

type DayCommon = {
  title: string;
  /** Alternate answers also scored correct (matched case-insensitively). */
  accepts?: string[];
  curriculumYear?: CurriculumYear;
};

/**
 * The invented person whose chart the player reads, stored per date in
 * src/data/patients/<month>.ts.
 *
 * SEX AND AGE ARE AUTHORED, never generated, because they can contradict the
 * diagnosis. A prostate case cannot present as a woman; spina bifida does not
 * first present at 68; colour vision deficiency is X-linked and lands on boys
 * far more often. Getting that wrong would undermine the one thing the app is
 * selling, so each one is a deliberate choice rather than a dice roll.
 *
 * Everything else — name, height, weight — is derived from the date by
 * patientChart.ts. That keeps the files small and guarantees every player sees
 * the same patient for the same case, on any device, with nothing stored.
 *
 * Only diagnose days have an entry. A wellness day teaches a concept, so there
 * is no patient to put on the chart and the header simply doesn't render.
 */
export type PatientChart = {
  sex: "F" | "M";
  /** Age in whole years. 0 and 1 render as "infant" rather than "0 y". */
  age: number;
  /** Pins the name instead of letting the generator choose one. */
  name?: string;
  /** One short line under the demographics, e.g. "Brought in by a parent."
   *  Use sparingly: the clues carry the case, not this. Must never narrow the
   *  answer further than the five clues already do. */
  note?: string;
};

export type DiagnoseDay = CaseFile & DayCommon & { mode: "diagnose" };
export type WellnessDay = CaseFile & DayCommon & { mode: "wellness" };

/** Discriminated on `mode`, so components can narrow with a simple check. */
export type DayEntry = DiagnoseDay | WellnessDay;

export type MonthTheme = {
  /** e.g. "The Eyes & Ears" */
  name: string;
  /** e.g. "👁️" */
  emoji: string;
  /** The thematic justification for this organ system landing in this month. */
  reason: string;
};

export type MonthData = {
  /** "YYYY-MM", e.g. "2026-08". Matches the filename. */
  id: string;
  theme: MonthTheme;
  /** Keyed by full ISO date, "YYYY-MM-DD". One entry per calendar day. */
  days: Record<string, DayEntry>;
};

/** The six Daily Pulse buckets. Derived from the date — never stored. */
export type Category =
  | "Degenerative/Chronic"
  | "Infectious"
  | "Genetic/Congenital"
  | "Autoimmune/Inflammatory"
  | "Acute/Traumatic"
  | "Wellness & Research";

// -- Type guards ------------------------------------------------------------

export const isDiagnoseDay = (d: DayEntry): d is DiagnoseDay =>
  d.mode === "diagnose";

export const isWellnessDay = (d: DayEntry): d is WellnessDay =>
  d.mode === "wellness";
