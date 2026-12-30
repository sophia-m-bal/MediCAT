// src/data/patients/2026-08.ts
// ─────────────────────────────────────────────────────────────────────────────
// PATIENTS — August 2026 · 👁 The Eyes & Ears
//
// One entry per DIAGNOSE day. Wellness days are absent on purpose: they teach a
// concept, so there is no patient and the chart header doesn't render.
//
// Sex and age are authored, not generated. Each is chosen so the person on the
// chart could actually have the condition — epidemiology where it is lopsided
// (colour vision deficiency is X-linked; thyroid eye disease is mostly women),
// and age where the condition is tied to a life stage (amblyopia and strabismus
// are found in small children, presbyopia and AMD are not).
//
// These must never narrow the answer beyond what the five clues already give.
// A plausible age band is fine; "68-year-old man" on a prostate case is fine
// because the clues say prostate anyway. Avoid anything that would let a player
// skip the reasoning.
//
// Name, height and weight come from patientChart.ts, derived from the date.
// ─────────────────────────────────────────────────────────────────────────────

import type { PatientChart } from "../types";

const patients: Record<string, PatientChart> = {
  // Clouding of the lens is overwhelmingly age-related.
  "2026-08-03": { sex: "F", age: 71 },
  // Middle ear infection: peak incidence is 6–24 months, on a short tube.
  "2026-08-04": { sex: "M", age: 3, note: "Brought in by a parent." },
  // X-linked recessive — far more common in boys. Usually found at school age.
  "2026-08-05": { sex: "M", age: 9 },
  "2026-08-06": { sex: "F", age: 24 },
  // Rises sharply with age and with short-sightedness.
  "2026-08-07": { sex: "M", age: 58 },
  "2026-08-10": { sex: "F", age: 64 },
  // The clues describe a classroom, and bacterial causes dominate in children.
  "2026-08-11": { sex: "M", age: 7 },
  // Amblyopia is a developmental problem; it is detected and treated young.
  "2026-08-12": { sex: "F", age: 5 },
  // Prevalence climbs with age and is higher in women, especially post-menopause.
  "2026-08-13": { sex: "F", age: 56 },
  "2026-08-14": { sex: "M", age: 22 },
  // "Age-related" is in the name — rare before 55.
  "2026-08-17": { sex: "F", age: 78 },
  "2026-08-18": { sex: "M", age: 16 },
  // Childhood onset; untreated strabismus is what causes amblyopia.
  "2026-08-19": { sex: "F", age: 4 },
  // Graves' disease runs roughly 5:1 female, typically middle adulthood.
  "2026-08-20": { sex: "F", age: 42 },
  "2026-08-21": { sex: "M", age: 31 },
  // Needs years of diabetes behind it, so not a child.
  "2026-08-24": { sex: "M", age: 54 },
  "2026-08-25": { sex: "F", age: 12 },
  // Congenital blocked tear duct presents in the first months of life.
  "2026-08-26": { sex: "M", age: 1, note: "Seen at a routine infant check." },
  "2026-08-27": { sex: "F", age: 34 },
  "2026-08-28": { sex: "M", age: 27 },
  // Presbyopia begins in the forties, by definition.
  "2026-08-31": { sex: "F", age: 47 },
};

export default patients;
