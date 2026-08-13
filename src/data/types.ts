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
