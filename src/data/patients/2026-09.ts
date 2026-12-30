// src/data/patients/2026-09.ts
// ─────────────────────────────────────────────────────────────────────────────
// PATIENTS — September 2026 · 🫘 The Kidneys & Urinary System
//
// See the August file header for the rules. This month carries the highest risk
// of a contradiction in the whole app: six of its cases are anatomically male
// (prostate ×3, testicle ×3), and putting a woman on any of those charts would
// be an obvious, embarrassing error. Those six are marked below. Do not change
// their sex, and do not let a generator anywhere near them.
//
// Several others are strongly skewed rather than absolute — UTI, interstitial
// cystitis and lupus nephritis are far more common in women, kidney stones and
// IgA nephropathy in men. Those are chosen to match the typical picture, but a
// different sex would not be wrong, only less representative.
// ─────────────────────────────────────────────────────────────────────────────

import type { PatientChart } from "../types";

const patients: Record<string, PatientChart> = {
  // Roughly 8:1 female over a lifetime — a short urethra is the whole reason.
  "2026-09-01": { sex: "F", age: 29 },
  // Autosomal dominant; usually found in adulthood, often on family screening.
  "2026-09-02": { sex: "M", age: 44 },
  // Lupus runs about 9:1 female, typically diagnosed in the childbearing years.
  "2026-09-03": { sex: "F", age: 27 },
  // Stones are roughly twice as common in men, peaking in middle adulthood.
  "2026-09-04": { sex: "M", age: 41 },
  "2026-09-07": { sex: "M", age: 67 },
  // Ascending infection — follows the same female skew as simple UTI.
  "2026-09-08": { sex: "F", age: 33 },
  // Bedwetting is a childhood problem and is commoner in boys.
  "2026-09-09": { sex: "M", age: 7, note: "Brought in by a parent." },
  // Berger's disease: peak onset in the teens to thirties, commoner in men.
  "2026-09-10": { sex: "M", age: 26 },
  "2026-09-11": { sex: "F", age: 72 },

  // ── ANATOMICALLY MALE — DO NOT CHANGE ──────────────────────────────────────
  // Benign prostatic hyperplasia. Near-universal with age.
  "2026-09-14": { sex: "M", age: 68 },
  // Prostatitis. The clues say the chronic form is common UNDER fifty.
  "2026-09-15": { sex: "M", age: 38 },
  // Undescended testicle — found in infancy, corrected early.
  "2026-09-16": { sex: "M", age: 1, note: "Seen at a routine infant check." },
  // ───────────────────────────────────────────────────────────────────────────

  // Interstitial cystitis is diagnosed far more often in women.
  "2026-09-17": { sex: "F", age: 39 },
  // Acute retention is overwhelmingly a male presentation, usually via BPH.
  "2026-09-18": { sex: "M", age: 74 },
  // Incontinence affects both sexes; it is commoner in women, often after birth.
  "2026-09-21": { sex: "F", age: 58 },
  "2026-09-22": { sex: "F", age: 21 },
  // Congenital fusion — found at any age, usually by accident.
  "2026-09-23": { sex: "M", age: 34 },
  // Minimal change disease makes nephrotic syndrome a classic childhood case.
  "2026-09-24": { sex: "M", age: 6, note: "Brought in by a parent." },

  // ── ANATOMICALLY MALE — DO NOT CHANGE ──────────────────────────────────────
  // Testicular torsion. Sharp peak around puberty; a surgical emergency.
  "2026-09-25": { sex: "M", age: 14 },
  // Prostate cancer. Incidence rises steeply after sixty.
  "2026-09-28": { sex: "M", age: 66 },
  // Epididymitis.
  "2026-09-29": { sex: "M", age: 29 },
  // ───────────────────────────────────────────────────────────────────────────

  // Wilms' tumour is a cancer of early childhood — most cases under five.
  "2026-09-30": { sex: "F", age: 3, note: "Brought in by a parent." },
};

export default patients;
