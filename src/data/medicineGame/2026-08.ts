// THE MEDICINE GAME — August 2026 · 👁️ The Eyes & Ears
//
// SAVE THIS AS:  src/data/medicineGame/2026-08.ts
//
// Mini-game: "Match pharmacology classes to their side effects."
// Month-level. For Eyes & Ears the natural framing is inverted and better:
//
//   NOT "which drug treats this eye condition"  (that's prescribing)
//   BUT "which drug does something to the eyes or ears"  (that's awareness)
//
// ─────────────────────────────────────────────────────────────────────────────
// WHY THIS FRAMING
//
// Every entry here is a DRUG CLASS and a KNOWN SIDE EFFECT. No indications, no
// doses, no "what to take for X". Side-effect awareness is genuinely useful to a
// non-expert — a person who knows that a common arthritis drug requires eye
// monitoring, or that an old antibiotic family can damage hearing permanently,
// is better equipped to ask a sensible question. A person who knows what to
// prescribe is not.
//
// TONE RULE: never frighten anyone off a medication. Several of these are
// important drugs whose benefits usually outweigh the risk, and the blurbs say
// so. Every entry ends pointing at a clinician, not at a decision.
// ─────────────────────────────────────────────────────────────────────────────

export type Organ = "Eyes" | "Ears";

export type MedicinePair = {
  drugClass: string;
  everydayName: string;      // what a non-expert would recognise it as
  organ: Organ;
  effect: string;            // the matchable answer — keep it short
  blurb: string;             // shown after matching
  confidence: "high" | "medium";
  relatedDay?: string;
};

export const august2026Medicine: MedicinePair[] = [
  {
    drugClass: "Aminoglycoside antibiotics",
    everydayName: "A powerful antibiotic family used in serious infections",
    organ: "Ears",
    effect: "Permanent hearing loss and balance problems",
    blurb:
      "These damage the inner ear's hair cells, which humans cannot regrow — so the loss doesn't recover. They're still used because they treat infections that would otherwise be far more dangerous, with hearing monitored during treatment.",
    confidence: "high",
    relatedDay: "2026-08-08",
  },
  {
    drugClass: "Platinum chemotherapy",
    everydayName: "A widely used cancer chemotherapy",
    organ: "Ears",
    effect: "Hearing loss, often starting at high frequencies",
    blurb:
      "One of the better-known causes of treatment-related hearing loss, particularly in children. Hearing is usually tested before and during treatment so it can be tracked rather than discovered afterwards.",
    confidence: "high",
  },
  {
    drugClass: "High-dose salicylates",
    everydayName: "Aspirin, at high doses",
    organ: "Ears",
    effect: "Ringing in the ears, which resolves on stopping",
    blurb:
      "Unusual among ototoxic effects in being reversible — the ringing typically settles once the dose comes down. Historically it was used as a rough signal that the dose had gone too high.",
    confidence: "high",
  },
  {
    drugClass: "Loop diuretics",
    everydayName: "Strong 'water tablets' for heart failure",
    organ: "Ears",
    effect: "Temporary hearing changes or ringing",
    blurb:
      "Usually reversible, and more likely when given quickly by injection or alongside other drugs that affect the ear. Worth knowing about rather than worrying about.",
    confidence: "medium",
  },
  {
    drugClass: "Corticosteroids",
    everydayName: "Steroids, taken long-term",
    organ: "Eyes",
    effect: "Cataracts and raised eye pressure",
    blurb:
      "Long-term steroid use in any form — tablets, inhalers, and eye drops especially — can cloud the lens and push up pressure inside the eye. This is why steroid eye drops are prescribed with review dates rather than repeats.",
    confidence: "high",
    relatedDay: "2026-08-10",
  },
  {
    drugClass: "Antimalarial / antirheumatic",
    everydayName: "Hydroxychloroquine, used in lupus and arthritis",
    organ: "Eyes",
    effect: "Retinal damage after years of use",
    blurb:
      "Rare, but it can affect central vision and doesn't reverse — which is precisely why people on it have regular retinal screening. The screening exists so the drug can be used safely, not because it shouldn't be.",
    confidence: "high",
    relatedDay: "2026-08-17",
  },
  {
    drugClass: "Antituberculous agents",
    everydayName: "Ethambutol, part of TB treatment",
    organ: "Eyes",
    effect: "Optic nerve damage affecting colour vision",
    blurb:
      "Colour vision often changes first, which is why it's checked during treatment. Caught early and stopped, it frequently improves — a good example of monitoring turning a serious risk into a manageable one.",
    confidence: "high",
    relatedDay: "2026-08-05",
  },
  {
    drugClass: "Anticholinergics",
    everydayName: "Some antihistamines, bladder and motion-sickness drugs",
    organ: "Eyes",
    effect: "Blurred near vision and dry eyes",
    blurb:
      "They relax the focusing muscle and reduce tear production, so reading gets harder and eyes feel gritty. Common, usually mild, and reversible — but a frequent hidden cause of 'my eyes got worse this year'.",
    confidence: "high",
    relatedDay: "2026-08-13",
  },
  {
    drugClass: "Antiarrhythmics",
    everydayName: "Amiodarone, for irregular heart rhythms",
    organ: "Eyes",
    effect: "Fine deposits on the cornea",
    blurb:
      "Almost everyone taking it long-term develops them, and almost nobody notices — they rarely affect vision and clear after stopping. A good example of a side effect that looks alarming on an eye exam and means very little.",
    confidence: "medium",
  },
  {
    drugClass: "PDE5 inhibitors",
    everydayName: "Sildenafil and related drugs",
    organ: "Eyes",
    effect: "A temporary blue tinge to vision",
    blurb:
      "The enzyme they block has a close relative in the retina, so vision can take on a blue cast or get more sensitive to light for a few hours. Transient and harmless in most people.",
    confidence: "medium",
  },
  {
    drugClass: "Alpha blockers",
    everydayName: "Tamsulosin, for an enlarged prostate",
    organ: "Eyes",
    effect: "A floppy iris during cataract surgery",
    blurb:
      "It relaxes the muscle of the iris, which makes cataract surgery technically harder — even years after stopping. Surgeons ask about it specifically, which is why the answer matters more than the side effect does.",
    confidence: "high",
    relatedDay: "2026-08-03",
  },
  {
    drugClass: "Retinoids",
    everydayName: "Isotretinoin, for severe acne",
    organ: "Eyes",
    effect: "Dry eyes and worse night vision",
    blurb:
      "It reduces the oily layer of the tear film, so eyes dry out and contact lenses often become intolerable for the duration. Usually settles after the course finishes.",
    confidence: "medium",
    relatedDay: "2026-08-13",
  },
];

export default august2026Medicine;
