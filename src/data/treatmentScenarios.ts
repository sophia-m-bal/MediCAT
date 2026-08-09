// src/data/treatmentScenarios.ts
// @unreviewed — ALL medical judgment below (which drug/route/dose is safe, the
// vitals responses, and the feedback text) is placeholder content written for
// the game mechanic and NOT verified by a clinician. A medical reviewer should
// replace the verdicts, vitals numbers, and messages here. The Treatment Lab
// UI (TreatmentLab.tsx) contains no medical facts — only this file does.
//
// See CONTENT.md for the review workflow.
// ---------------------------------------------------------------------------

export interface Vitals { hr: number; bpSys: number; bpDia: number; rr: number; spo2: number; temp: number; pain: number; }
const v = (hr: number, bpSys: number, bpDia: number, rr: number, spo2: number, temp: number, pain: number): Vitals =>
  ({ hr, bpSys, bpDia, rr, spo2, temp, pain });

export type Verdict = 'safe' | 'suboptimal' | 'harmful';
export interface Outcome { verdict: Verdict; vitals: Vitals; message: string; }

export interface TreatmentScenario {
  id: string;
  presentation: string;
  initialVitals: Vitals;
  drugs: { name: string; klass: string }[];
  routes: string[];
  doses: string[];
  resolve: (drug: string, route: string, dose: string) => Outcome;
}

// Per-drug config the resolver reads. @unreviewed.
const DRUGS: Record<string, { klass: string; appropriate: boolean; preferredRoutes: string[] }> = {
  Sumatriptan: { klass: 'Triptan — first-line abortive', appropriate: true, preferredRoutes: ['Oral', 'Subcutaneous'] },
  Ibuprofen: { klass: 'NSAID — first-line analgesic', appropriate: true, preferredRoutes: ['Oral'] },
  Metoclopramide: { klass: 'Antiemetic — adjunct', appropriate: true, preferredRoutes: ['Oral', 'IV', 'Intramuscular'] },
  Morphine: { klass: 'Opioid — not first-line for migraine', appropriate: false, preferredRoutes: ['IV', 'Intramuscular'] },
};

export const migraineScenario: TreatmentScenario = {
  id: 'migraine',
  presentation:
    '28-year-old with a severe, throbbing one-sided headache, nausea, and light sensitivity for 3 hours. No red-flag neuro signs. Working diagnosis: acute migraine.',
  initialVitals: v(88, 138, 86, 16, 98, 37.0, 8),
  drugs: Object.entries(DRUGS).map(([name, d]) => ({ name, klass: d.klass })),
  routes: ['Oral', 'IV', 'Intramuscular', 'Subcutaneous'],
  doses: ['Low', 'Standard', 'High'],

  resolve(drug, route, dose) {
    const cfg = DRUGS[drug];

    // Opioid for a migraine — eases pain but depresses breathing. Not first-line.
    if (!cfg.appropriate) {
      return {
        verdict: 'harmful',
        vitals: v(72, 122, 78, 8, 88, 37.0, 2),
        message: 'Morphine isn\'t first-line for migraine. The pain eased, but watch the monitor — respiratory rate and oxygen are falling (opioid respiratory depression).',
      };
    }

    // Overdose — appropriate drug, unsafe amount.
    if (dose === 'High') {
      if (drug === 'Sumatriptan')
        return { verdict: 'harmful', vitals: v(112, 172, 100, 18, 97, 37.0, 4), message: 'Triptan overdose: blood pressure and heart rate spiking, with chest tightness from coronary vasoconstriction. Standard dosing only.' };
      if (drug === 'Ibuprofen')
        return { verdict: 'harmful', vitals: v(90, 140, 88, 16, 98, 37.0, 5), message: 'High-dose NSAID risks GI bleeding and kidney injury — the pain barely moved. Stay at the standard dose.' };
      return { verdict: 'harmful', vitals: v(96, 138, 86, 16, 98, 37.0, 7), message: 'Too much metoclopramide risks a dystonic reaction (muscle spasms). Keep it to a standard adjunct dose.' };
    }

    // Right drug, wrong route — limited or unsafe delivery.
    if (!cfg.preferredRoutes.includes(route)) {
      if (drug === 'Sumatriptan' && route === 'IV')
        return { verdict: 'harmful', vitals: v(104, 160, 96, 16, 98, 37.0, 5), message: 'IV triptans are contraindicated — too much coronary vasospasm risk. Give it orally or subcutaneously.' };
      return { verdict: 'suboptimal', vitals: v(84, 134, 84, 16, 98, 37.0, 6), message: `That route isn't standard for ${drug}, so absorption is poor and relief is partial. Try ${cfg.preferredRoutes.join(' or ')}.` };
    }

    // Appropriate drug, route, and dose — safe & effective (to varying degrees).
    if (drug === 'Sumatriptan')
      return { verdict: 'safe', vitals: v(76, 126, 80, 15, 98, 37.0, 2), message: 'Textbook call — a triptan at standard dose by an appropriate route aborts the migraine. Pain and vitals settling nicely.' };
    if (drug === 'Ibuprofen')
      return { verdict: 'safe', vitals: v(80, 130, 82, 16, 98, 37.0, 4), message: 'Solid first-line choice — an NSAID takes the edge off. A little slower and less complete than a triptan, but safe and reasonable.' };
    return { verdict: 'safe', vitals: v(84, 134, 84, 16, 98, 37.0, 6), message: 'A sensible adjunct — metoclopramide settles the nausea and adds mild relief. Best paired with a triptan or NSAID.' };
  },
};
