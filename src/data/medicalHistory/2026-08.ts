// MEDICAL HISTORY — August 2026 · 👁️ The Eyes & Ears
//
// SAVE THIS AS:  src/data/medicalHistory/2026-08.ts
//
// Mini-game: "Sort historical milestones into the correct timeline."
// Month-level, not day-level — history doesn't map onto individual conditions.
//
// ─────────────────────────────────────────────────────────────────────────────
// ACCURACY WARNING — READ BEFORE EDITING
//
// This file is almost entirely DATES, which is the single highest-risk content
// category in the whole app. Every error found while authoring MediCAT so far
// has been a superlative or a specific figure, never a mechanism.
//
// Each entry therefore carries a `confidence` field:
//   "high"     — landmark date, widely and consistently reported
//   "medium"   — reported consistently but not independently checked here
//   "contested"— historians actually disagree; the blurb must stay hedged
//
// Do NOT promote a "medium" to "high" without checking a real source, and do
// NOT remove the hedging language from anything marked "contested".
//
// GAMEPLAY NOTE: sorting is by year, so entries close together in time make the
// game harder. The 1851/1862 pair and the 1946/1949 pair are deliberate — they
// are the two moments where several things happened at once.
// ─────────────────────────────────────────────────────────────────────────────

export type Confidence = "high" | "medium" | "contested";

export type Milestone = {
  year: number;
  displayYear?: string;   // when the exact year is disputed, e.g. "c. 1600"
  title: string;
  who: string;
  blurb: string;          // one or two sentences, shown after sorting
  confidence: Confidence;
  relatedDay?: string;    // ISO date, when it ties to a specific case
};

export const august2026History: Milestone[] = [
  {
    year: 1000,
    displayYear: "c. 1000",
    title: "The first systematic optics",
    who: "Ibn al-Haytham",
    blurb:
      "Working in Cairo, Ibn al-Haytham argued that we see because light enters the eye — not, as the Greeks held, because the eye emits rays. His Book of Optics reframed vision as something that happens to the eye rather than something the eye does.",
    confidence: "medium",
  },
  {
    year: 1286,
    displayYear: "c. 1286",
    title: "Spectacles appear in Italy",
    who: "Unknown — northern Italy",
    blurb:
      "The first wearable lenses show up in northern Italy, roughly seven centuries ago. No single inventor is securely identified, which is itself telling: they seem to have emerged from glassmaking workshops rather than from medicine.",
    confidence: "contested",
    relatedDay: "2026-08-31",
  },
  {
    year: 1600,
    displayYear: "c. 1600s",
    title: "The eyelid's oil glands are described",
    who: "Heinrich Meibom",
    blurb:
      "Meibom described the row of oil glands lining the eyelid. They still carry his name, and the oil they make — meibum — is why a warm compress works on a blocked one.",
    confidence: "medium",
    relatedDay: "2026-08-27",
  },
  {
    year: 1747,
    title: "Electricity applied to the ear",
    who: "Giuseppe Veratti, Bologna",
    blurb:
      "The earliest known attempt to stimulate hearing electrically. Volta's more famous self-experiment came half a century later — and was not, despite frequent claims, the first.",
    confidence: "medium",
    relatedDay: "2026-08-09",
  },
  {
    year: 1794,
    title: "The first paper on colour blindness",
    who: "John Dalton",
    blurb:
      "Dalton described his own colour vision to the Manchester Literary and Philosophical Society. He guessed the cause was a blue tint in the fluid of his eye. He was wrong, but he asked for his eyes to be kept — and 201 years later DNA from one of them gave the real answer.",
    confidence: "high",
    relatedDay: "2026-08-05",
  },
  {
    year: 1851,
    title: "The ophthalmoscope",
    who: "Hermann von Helmholtz",
    blurb:
      "For the first time, a doctor could look through the pupil and see the living retina. It made the back of the eye visible in a living patient — and with it, the only piece of the central nervous system anyone can inspect without surgery.",
    confidence: "high",
    relatedDay: "2026-08-07",
  },
  {
    year: 1862,
    title: "The eye chart",
    who: "Herman Snellen",
    blurb:
      "Snellen built letters on a five-by-five grid so that every stroke was exactly one-fifth of the letter's height, making acuity measurable rather than impressionistic. We are still reading his chart.",
    confidence: "high",
    relatedDay: "2026-08-15",
  },
  {
    year: 1922,
    title: "Lysozyme found in tears",
    who: "Alexander Fleming",
    blurb:
      "Six years before penicillin, Fleming had a cold, let a drop from his nose fall onto a bacterial culture, and watched it clear a patch. The enzyme responsible turned out to be in tears, saliva, and mucus — a first line of defence hiding in plain sight.",
    confidence: "medium",
    relatedDay: "2026-08-11",
  },
  {
    year: 1945,
    title: "The Amsler grid",
    who: "Marc Amsler",
    blurb:
      "A square of graph paper with a dot in the middle. Cover one eye, stare at the dot, and report whether the lines bend. Eighty years on it remains one of the most useful home tests in medicine, and it costs nothing.",
    confidence: "medium",
    relatedDay: "2026-08-17",
  },
  {
    year: 1949,
    title: "The intraocular lens",
    who: "Harold Ridley",
    blurb:
      "Ridley noticed that Spitfire pilots with shards of cockpit canopy in their eyes weren't rejecting the plastic. He reasoned an artificial lens might be tolerated too. His colleagues thought it reckless; it is now among the most common operations performed anywhere.",
    confidence: "medium",
    relatedDay: "2026-08-03",
  },
  {
    year: 1961,
    title: "Hearing explained cell by cell",
    who: "Georg von Békésy",
    blurb:
      "Békésy won the Nobel Prize for working out how the cochlea sorts sound by frequency along its length — the mechanism that hearing aids and cochlear implants both have to work around.",
    confidence: "medium",
    relatedDay: "2026-08-16",
  },
  {
    year: 1981,
    title: "The critical period for vision",
    who: "David Hubel and Torsten Wiesel",
    blurb:
      "Their Nobel-winning work showed that the brain's visual wiring is laid down during a narrow window early in life, and that depriving one eye during it causes permanent change. This is why patching a lazy eye works in children and largely doesn't in adults.",
    confidence: "medium",
    relatedDay: "2026-08-12",
  },
  {
    year: 1995,
    title: "Dalton's eye is sequenced",
    who: "Hunt, Mollon and colleagues",
    blurb:
      "DNA extracted from Dalton's preserved eye showed he lacked the gene for the green pigment. His own hypothesis had been disproved at his autopsy in 1844; it took another 151 years to replace it with the right answer.",
    confidence: "high",
    relatedDay: "2026-08-05",
  },
  {
    year: 2017,
    title: "Gene therapy reaches the clinic",
    who: "US Food and Drug Administration",
    blurb:
      "A treatment delivering a working copy of the RPE65 gene into the retina became the first gene therapy for an inherited disease approved in the United States. The eye went first partly because it is small, reachable, and unusually tolerant of what's put into it.",
    confidence: "high",
    relatedDay: "2026-08-23",
  },
];

export default august2026History;
