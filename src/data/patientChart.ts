// src/data/patientChart.ts
// ─────────────────────────────────────────────────────────────────────────────
// Turns an authored { sex, age } into a full chart header.
//
// Name, height and weight are DERIVED from the date, not stored. Two reasons:
// the patient files stay short enough to read in one screen, and every player
// sees the same person for the same case — on any device, with nothing saved
// and no server involved. The same date always produces the same chart.
//
// Sex and age are never invented here. They arrive from the patient file
// because they can contradict the diagnosis; see PatientChart in types.ts.
// ─────────────────────────────────────────────────────────────────────────────

import type { PatientChart } from "./types";

/** FNV-1a. Small, stable, and dependency-free — the same string always gives
 *  the same number, which is the whole point. */
function hash(s: string): number {
  let h = 0x811c9dc5;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return h >>> 0;
}

/** A stable pick from `list`, varied by `salt` so the name, surname and build
 *  of one patient don't all move together. */
const pick = <T>(list: readonly T[], iso: string, salt: string): T =>
  list[hash(iso + salt) % list.length];

// Deliberately broad, and ordinary rather than colourful — the name should not
// be the interesting thing on the chart.
const FIRST_F = [
  "Amara", "Ingrid", "Priya", "Rosa", "Noor", "Hana", "Claudia", "Fatima",
  "Linnea", "Marisol", "Yuki", "Tanvi", "Beatriz", "Nadia", "Esme", "Leila",
  "Oona", "Zainab", "Marta", "Celine", "Thandi", "Verity", "Anya", "Delphine",
] as const;

const FIRST_M = [
  "Robert", "Tomas", "Idris", "Hugo", "Omar", "Kenji", "Marco", "Dmitri",
  "Samuel", "Arjun", "Felix", "Ezra", "Mateo", "Kwame", "Nils", "Rafael",
  "Theo", "Yusuf", "Lucas", "Anton", "Ravi", "Casper", "Elias", "Bo",
] as const;

const SURNAME = [
  "Okafor", "Lindqvist", "Marchetti", "Ferreira", "Haddad", "Nakamura",
  "Varga", "Castellanos", "Oyelaran", "Brennan", "Sandoval", "Petrov",
  "Ashworth", "Delacroix", "Novak", "Mwangi", "Fontaine", "Reyes",
  "Kowalski", "Bergström", "Rahman", "Toussaint", "Quintero", "Aldridge",
] as const;

/** Plausible build for an age band. [minCm, maxCm, minKg, maxKg]. Infants and
 *  children are banded separately because an adult range on a three-year-old
 *  is exactly the kind of detail that makes a chart read as fake. */
function build(age: number, sex: "F" | "M"): [number, number, number, number] {
  if (age <= 1) return [50, 78, 3, 11];
  // Childhood is banded tightly. A single 2–5 or 6–12 band is far too wide:
  // it put two-year-olds at five-year-old heights and six-year-olds at the
  // weight of a twelve-year-old, which is exactly what reads as invented.
  if (age <= 3) return [82, 98, 11, 16];
  if (age <= 5) return [99, 114, 15, 21];
  if (age <= 8) return [112, 132, 18, 29];
  if (age <= 12) return [130, 156, 26, 48];
  if (age <= 17) return sex === "F" ? [152, 172, 45, 68] : [158, 182, 48, 76];
  return sex === "F" ? [153, 174, 50, 84] : [165, 189, 60, 98];
}

const cmToFtIn = (cm: number): string => {
  const inches = Math.round(cm / 2.54);
  return `${Math.floor(inches / 12)}′${inches % 12}″`;
};

export type ChartHeader = {
  /** "Okafor, Robert" — surname first, the way a chart lists it. */
  listed: string;
  /** "Robert Okafor" — for anywhere that reads more naturally in prose. */
  full: string;
  sex: "F" | "M";
  sexLabel: "Female" | "Male";
  /** "34 y", or "infant" below two, where a year count says little. */
  ageLabel: string;
  age: number;
  heightCm: number;
  heightImperial: string;
  weightKg: number;
  weightLb: number;
  /** A stable fake identifier, so the chart has something to anchor it. */
  mrn: string;
  note?: string;
};

/**
 * Build the header for one case.
 *
 * `iso` is the SOURCE date of the case, not today — so an archive day shows the
 * patient belonging to the case being played, and keeps showing the same one.
 */
export function chartHeader(iso: string, p: PatientChart): ChartHeader {
  const first = p.name ? null : pick(p.sex === "F" ? FIRST_F : FIRST_M, iso, "f");
  const surname = p.name ? null : pick(SURNAME, iso, "s");

  const [minCm, maxCm, minKg, maxKg] = build(p.age, p.sex);

  // Height and weight must move TOGETHER. Drawing them independently produced
  // charts like a 12-year-old at 122 cm and 43 kg — each value inside its own
  // band, the pair absurd. One "size" draw places the patient in both ranges,
  // and a second, smaller draw varies build around it, so the result stays a
  // believable body rather than two unrelated numbers.
  const size = (hash(iso + "b") % 1000) / 999;
  const stature = (hash(iso + "w") % 1000) / 999;

  const heightCm = Math.round(minCm + (maxCm - minCm) * size);
  const weightSpan = maxKg - minKg;
  const weightKg = Math.round(
    Math.min(maxKg, Math.max(minKg, minKg + weightSpan * size + weightSpan * 0.25 * (stature - 0.5) * 2)),
  );

  const full = p.name ?? `${first} ${surname}`;
  const listed = p.name ?? `${surname}, ${first}`;

  return {
    listed,
    full,
    sex: p.sex,
    sexLabel: p.sex === "F" ? "Female" : "Male",
    age: p.age,
    ageLabel: p.age <= 1 ? "infant" : `${p.age} y`,
    heightCm,
    heightImperial: cmToFtIn(heightCm),
    weightKg,
    weightLb: Math.round(weightKg * 2.2046),
    mrn: String(hash(iso + "mrn") % 100000000).padStart(8, "0").replace(/(\d{4})(\d{4})/, "$1-$2"),
    note: p.note,
  };
}
