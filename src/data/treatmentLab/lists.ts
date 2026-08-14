// Treatment Lab — shared types and the fixed dropdown lists.
//
// There is NO dose field. The third dropdown is TIMING. This is deliberate:
// MediCAT is for non-experts, and a screen pairing vitals + a diagnosis + a drug
// + a dose is a dosing tool in a game's clothes. The first dropdown is
// INTERVENTION, not drug, because only ~6 of August's 21 cases have a drug as
// the right answer. See AUTHORING.md §6.3.
//
// The lists are the FULL fixed set every day — never filter to the plausible
// options for a case, or the shortlist gives the answer away.

export type Vitals = {
  heartRate: number;      // bpm
  bloodPressure: string;  // "138/86"
  respRate: number;       // /min
  spo2: number;           // %
  tempC: number;
  pain: number;           // 0-10
};

export type TreatmentField = 'intervention' | 'route' | 'timing';

export type TreatmentCase = {
  patient: string;                 // the vignette shown above the monitor
  vitals: Vitals;
  intervention: string;            // must be one of INTERVENTIONS
  route: string;                   // must be one of ROUTES
  timing: string;                  // must be one of TIMINGS
  alsoReasonable?: Partial<Record<TreatmentField, string[]>>;
  debrief: string;                 // shown after Administer
};

export const INTERVENTIONS = [
  "Drops",
  "Oral medication",
  "Injection",
  "Surgery or procedure",
  "Device or physical measure",
  "Watchful waiting",
] as const;

export const ROUTES = [
  "Into the eye",
  "Into the ear",
  "By mouth",
  "Injected into the eye",
  "Applied outside the eye or ear",
  "Operating room",
  "Nothing administered",
] as const;

export const TIMINGS = [
  "Immediately — emergency",
  "Same day",
  "Within a week",
  "Routine appointment",
  "Self-care at home",
] as const;

export const EMERGENCY_TIMING = "Immediately — emergency";
