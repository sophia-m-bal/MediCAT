// @vitest-environment jsdom
//
// Guards the one thing a chart header can get catastrophically wrong: a patient
// who could not have the diagnosis. A prostate case presenting as a woman, or
// spina bifida first appearing at 68, would undermine the app more than any
// amount of polish could repair — and it is the kind of error that survives
// review because the clue text reads fine on its own.
//
// These tests run against the real content registry, so they also fail when a
// new month forgets its patient file.

import { describe, expect, test } from 'vitest';
import { CONTENT, loadForDate } from './content';
import type { MonthData, PatientChart } from './types';
import { chartHeader } from './patientChart';

type Day = { iso: string; title: string; mode: string; monthId: string };

async function allDays(): Promise<Day[]> {
  const out: Day[] = [];
  for (const monthId of Object.keys(CONTENT)) {
    const mod = await CONTENT[monthId].month();
    const month = (mod as { default: MonthData }).default;
    for (const [iso, d] of Object.entries(month.days)) {
      out.push({ iso, title: d.title, mode: d.mode, monthId });
    }
  }
  return out;
}

const patientFor = (iso: string) => loadForDate<PatientChart>('patients', iso);

/** Conditions that are anatomically male. Matched against the day's title. */
const MALE_ONLY = /prostat|testic|testis|epididym|cryptorchid/i;

/** Conditions present from birth or early development: an adult on the chart
 *  would quietly tell the player it is not a congenital case. */
const CONGENITAL = /spina bifida|cerebral palsy|hydrocephalus|cryptorchid|undescended/i;

/** Conditions defined by age — "age-related" is in several of the names. */
const LATE_LIFE = /alzheimer|age-related|presbyopia|macular degeneration/i;

describe('every diagnose day has a patient', () => {
  test('and no wellness day does', async () => {
    const missing: string[] = [];
    const unexpected: string[] = [];
    for (const d of await allDays()) {
      const p = await patientFor(d.iso);
      if (d.mode === 'diagnose' && !p) missing.push(`${d.iso} ${d.title}`);
      if (d.mode === 'wellness' && p) unexpected.push(`${d.iso} ${d.title}`);
    }
    expect(missing).toEqual([]);
    expect(unexpected).toEqual([]);
  });
});

describe('the patient could actually have the diagnosis', () => {
  test('anatomically male conditions have a male patient', async () => {
    const wrong: string[] = [];
    for (const d of await allDays()) {
      if (!MALE_ONLY.test(d.title)) continue;
      const p = await patientFor(d.iso);
      if (p && p.sex !== 'M') wrong.push(`${d.iso} ${d.title} -> ${p.sex}`);
    }
    expect(wrong).toEqual([]);
  });

  test('congenital conditions present in childhood', async () => {
    const wrong: string[] = [];
    for (const d of await allDays()) {
      if (!CONGENITAL.test(d.title)) continue;
      const p = await patientFor(d.iso);
      if (p && p.age > 18) wrong.push(`${d.iso} ${d.title} -> age ${p.age}`);
    }
    expect(wrong).toEqual([]);
  });

  test('age-defined conditions are not given to children', async () => {
    const wrong: string[] = [];
    for (const d of await allDays()) {
      if (!LATE_LIFE.test(d.title)) continue;
      const p = await patientFor(d.iso);
      if (p && p.age < 40) wrong.push(`${d.iso} ${d.title} -> age ${p.age}`);
    }
    expect(wrong).toEqual([]);
  });

  test('ages are within a human range', async () => {
    for (const d of await allDays()) {
      const p = await patientFor(d.iso);
      if (!p) continue;
      expect(p.age, `${d.iso} ${d.title}`).toBeGreaterThanOrEqual(0);
      expect(p.age, `${d.iso} ${d.title}`).toBeLessThanOrEqual(105);
    }
  });
});

describe('the derived header', () => {
  test('is stable — the same date always gives the same patient', async () => {
    const iso = '2026-09-23';
    const p = await patientFor(iso);
    expect(p).toBeTruthy();
    const a = chartHeader(iso, p!);
    for (let i = 0; i < 5; i++) expect(chartHeader(iso, p!)).toEqual(a);
  });

  test('builds are plausible for the age band', async () => {
    const odd: string[] = [];
    for (const d of await allDays()) {
      const p = await patientFor(d.iso);
      if (!p) continue;
      const h = chartHeader(d.iso, p);
      // An adult-sized toddler is exactly what makes a chart read as fake.
      if (p.age <= 5 && h.heightCm > 120) odd.push(`${d.iso} age ${p.age} -> ${h.heightCm}cm`);
      if (p.age >= 18 && h.heightCm < 150) odd.push(`${d.iso} age ${p.age} -> ${h.heightCm}cm`);
      if (h.weightKg <= 0 || h.weightKg > 150) odd.push(`${d.iso} -> ${h.weightKg}kg`);
    }
    expect(odd).toEqual([]);
  });

  test('infants are labelled, not given a year count', async () => {
    const p = await patientFor('2026-09-16'); // undescended testicle, age 1
    expect(p).toBeTruthy();
    expect(chartHeader('2026-09-16', p!).ageLabel).toBe('infant');
  });
});
