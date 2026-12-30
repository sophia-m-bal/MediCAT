// src/data/patients/2027-01.ts
// ─────────────────────────────────────────────────────────────────────────────
// PATIENTS — January 2027 · 🧠 The Brain & Mind
//
// See the August file header for the rules. Nothing this month is anatomically
// restricted, so the risk here is AGE rather than sex. The congenital cases
// (cerebral palsy, spina bifida, hydrocephalus) present in infancy or early
// childhood; the degenerative ones (Alzheimer's, Parkinson's, subdural
// haematoma) are conditions of later life. An adult with spina bifida on the
// chart would quietly tell the player it is not a congenital case, which is
// exactly the reasoning the Wednesday category is supposed to require.
//
// Where a condition has a real sex skew it is used: multiple sclerosis and
// migraine lean female, Parkinson's and spinal cord injury lean male.
// ─────────────────────────────────────────────────────────────────────────────

import type { PatientChart } from "../types";

const patients: Record<string, PatientChart> = {
  // Risk roughly doubles each decade after 55.
  "2027-01-01": { sex: "M", age: 69 },
  // Commoner in women, partly because they live longer.
  "2027-01-04": { sex: "F", age: 76 },
  // Bacterial meningitis has a peak in adolescents and young adults.
  "2027-01-05": { sex: "M", age: 19 },
  // Huntington's typically declares itself between 30 and 50.
  "2027-01-06": { sex: "F", age: 41 },
  // MS runs roughly 3:1 female, usually diagnosed between 20 and 40.
  "2027-01-07": { sex: "F", age: 31 },
  "2027-01-08": { sex: "M", age: 17 },
  // Parkinson's is commoner in men and rises steeply with age.
  "2027-01-11": { sex: "M", age: 63 },
  "2027-01-12": { sex: "F", age: 35 },
  // Cerebral palsy is a disorder of early brain development, diagnosed young.
  "2027-01-13": { sex: "M", age: 5, note: "Brought in by a parent." },
  "2027-01-14": { sex: "F", age: 36 },
  // A TIA carries the same risk profile as the stroke it warns about.
  "2027-01-15": { sex: "M", age: 71 },
  // Migraine runs about 3:1 female after puberty.
  "2027-01-18": { sex: "F", age: 28 },
  // Tetanus now appears almost entirely in adults whose cover has lapsed.
  "2027-01-19": { sex: "M", age: 52 },
  // A neural tube defect — present at birth.
  "2027-01-20": { sex: "F", age: 2, note: "Brought in by a parent." },
  // Bimodal: women under 40, men over 60. Taking the younger peak.
  "2027-01-21": { sex: "F", age: 32 },
  // Traumatic cord injury is heavily male and skews young.
  "2027-01-22": { sex: "M", age: 23 },
  "2027-01-25": { sex: "F", age: 15 },
  "2027-01-26": { sex: "M", age: 44 },
  // Congenital hydrocephalus presents in infancy — the Wednesday category.
  "2027-01-27": { sex: "M", age: 1, note: "Seen at a routine infant check." },
  "2027-01-28": { sex: "M", age: 47 },
  // Chronic subdurals are a condition of older brains, on minor trauma.
  "2027-01-29": { sex: "M", age: 79 },
};

export default patients;
