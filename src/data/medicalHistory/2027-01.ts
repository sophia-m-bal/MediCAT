// MEDICAL HISTORY — January 2027 · 🧠 The Brain & Mind
//
// SAVE THIS AS:  src/data/medicalHistory/2027-01.ts
//
// Mini-game: sort historical milestones into the correct timeline.
// Month-level, not day-level.
//
// ─────────────────────────────────────────────────────────────────────────────
// ACCURACY WARNING
//
// This file is almost entirely DATES, which is the highest-risk content type
// in the app. Every authoring error on this project so far has been a
// superlative or a specific figure, never a mechanism.
//
// Each entry carries `confidence`:
//   "high"      — landmark date, widely and consistently reported
//   "medium"    — consistently reported, not independently checked here
//   "contested" — historians disagree; the blurb must stay hedged
//
// Do NOT promote a "medium" without checking a real source, and do NOT remove
// hedging from anything marked "contested".
//
// GAMEPLAY: sorting is by year, so entries close together are harder. The
// 1848/1861 pair and the 1952/1953 pair are deliberate — those are the two
// moments where the field turned twice in quick succession.
//
// ── A NOTE ON TWO OF THESE ──────────────────────────────────────────────────
// Phineas Gage and Henry Molaison are among the most-taught cases in
// neuroscience, and both were men whose lives were taken apart for study —
// one posthumously mythologised, one studied for fifty years under an
// initialism. The blurbs name Molaison, who asked for nothing and gave more
// to memory research than any other individual, and avoid the moralising
// version of Gage that the evidence does not actually support.
// ─────────────────────────────────────────────────────────────────────────────

export type Confidence = "high" | "medium" | "contested";

export type Milestone = {
  year: number;
  displayYear?: string;
  title: string;
  who: string;
  blurb: string;
  confidence: Confidence;
  relatedDay?: string;
};

export const january2027History: Milestone[] = [
  {
    year: 1848,
    title: "An iron bar through the frontal lobe",
    who: "Phineas Gage, and his doctor John Harlow",
    blurb:
      "A railway foreman survived a tamping iron passing through his skull, and the changes in his behaviour afterwards became the founding case for the idea that personality has a physical address in the brain. The popular version — that he became a monster — goes well beyond what Harlow actually recorded, and later accounts suggest he recovered considerably.",
    confidence: "contested",
  },
  {
    year: 1861,
    title: "Language gets a location",
    who: "Paul Broca",
    blurb:
      "Broca examined a patient who could understand speech but could produce only one syllable, and found damage to a specific spot on the left frontal lobe. It was the first strong evidence that a named mental function lives in a named piece of tissue. The region still carries his name.",
    confidence: "high",
  },
  {
    year: 1906,
    title: "The brain is made of separate cells",
    who: "Camillo Golgi and Santiago Ramón y Cajal",
    blurb:
      "They shared a Nobel Prize while disagreeing completely: Golgi invented the stain that made single neurons visible and believed the brain was one continuous web; Cajal used Golgi's own stain to show it is made of discrete cells that nearly touch. Cajal was right, and said so in his acceptance lecture.",
    confidence: "high",
  },
  {
    year: 1924,
    title: "The first human EEG",
    who: "Hans Berger",
    blurb:
      "Berger recorded electrical rhythms from a human scalp, then sat on the finding for five years before publishing, convinced nobody would believe him. He was partly right — it took most of a decade to be accepted. He had been looking for a physical basis for telepathy.",
    confidence: "medium",
    relatedDay: "2027-01-25",
  },
  {
    year: 1934,
    displayYear: "1930s–50s",
    title: "Mapping the cortex in awake patients",
    who: "Wilder Penfield",
    blurb:
      "Operating on epilepsy patients under local anaesthetic, Penfield stimulated points on the exposed cortex and asked what they felt. The result was the homunculus — the distorted body map with enormous hands and lips — and a method still used today to avoid cutting anything essential.",
    confidence: "medium",
    relatedDay: "2027-01-25",
  },
  {
    year: 1952,
    title: "How a nerve signal actually works",
    who: "Alan Hodgkin and Andrew Huxley",
    blurb:
      "Working on the giant axon of the squid, which is big enough to push a wire into, they produced a mathematical description of the nerve impulse so accurate it is still taught unmodified. The squid did the work no mammalian neuron could.",
    confidence: "high",
  },
  {
    year: 1953,
    title: "The patient who could not form new memories",
    who: "Henry Molaison, and Brenda Milner",
    blurb:
      "Surgery to control severe epilepsy removed structures on both sides of his brain, including the hippocampus, and left him unable to lay down new memories for the remaining fifty-five years of his life. He consented to study after study he could not remember agreeing to. More was learned about human memory from him than from any other person.",
    confidence: "high",
    relatedDay: "2027-01-04",
  },
  {
    year: 1967,
    displayYear: "1960s",
    title: "L-DOPA reaches patients",
    who: "George Cotzias, building on Arvid Carlsson",
    blurb:
      "Once dopamine loss was identified as the problem in Parkinson's, the obvious move was to replace it — except dopamine cannot cross from blood into brain. Giving the precursor instead worked, and remains the backbone of treatment nearly sixty years on.",
    confidence: "medium",
    relatedDay: "2027-01-11",
  },
  {
    year: 1971,
    title: "Seeing inside a living skull",
    who: "Godfrey Hounsfield and Allan Cormack",
    blurb:
      "The first CT scan of a patient produced an image of a brain tumour in a living person. Before it, diagnosing anything inside the head meant inference, exploratory surgery, or an autopsy. Some of the early development was reportedly funded by a record company's profits.",
    confidence: "medium",
    relatedDay: "2027-01-29",
  },
  {
    year: 1982,
    title: "An infectious agent with no genetic material",
    who: "Stanley Prusiner",
    blurb:
      "Prusiner proposed that certain brain diseases are transmitted by a misfolded protein alone, with no DNA or RNA involved. The idea was considered close to heretical and he was widely attacked for it. He received a Nobel Prize fifteen years later.",
    confidence: "medium",
  },
  {
    year: 1987,
    title: "Deep brain stimulation",
    who: "Alim-Louis Benabid",
    blurb:
      "While preparing to destroy a small region of brain tissue to stop a tremor — then standard practice — Benabid tried stimulating it electrically first and watched the tremor stop. Reversible and adjustable, it replaced an operation that could not be undone.",
    confidence: "medium",
    relatedDay: "2027-01-03",
  },
  {
    year: 1993,
    title: "The Huntington's gene is found",
    who: "An international collaboration, with Nancy Wexler",
    blurb:
      "A decade of work built on blood samples from an extraordinarily large affected family living around Lake Maracaibo in Venezuela. Wexler, whose own mother had died of the disease, led much of the fieldwork. The find made predictive testing possible — and made deciding whether to take it a genuinely difficult question.",
    confidence: "medium",
    relatedDay: "2027-01-06",
  },
  {
    year: 2005,
    title: "Switching single neurons with light",
    who: "Karl Deisseroth, Ed Boyden and colleagues",
    blurb:
      "By borrowing light-sensitive proteins from algae and installing them in neurons, researchers made it possible to switch specific cells on and off with a pulse of light. For the first time it was possible to show that a particular set of neurons causes a behaviour, rather than merely accompanying it.",
    confidence: "medium",
    relatedDay: "2027-01-17",
  },
  {
    year: 2017,
    title: "Gene therapy for a neurological disease",
    who: "US Food and Drug Administration",
    blurb:
      "An approved treatment delivering a working gene into cells of the nervous system moved gene therapy from a promise into clinical use. The eye went first, because it is small, reachable and unusually tolerant — but the approach is now being tested across neurology.",
    confidence: "high",
  },
];

export default january2027History;
