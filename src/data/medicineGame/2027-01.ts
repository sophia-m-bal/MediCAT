// THE MEDICINE GAME — January 2027 · 🧠 The Brain & Mind
//
// SAVE THIS AS:  src/data/medicineGame/2027-01.ts
//
// Mini-game: match drug classes to their effects. Month-level.
//
// ─────────────────────────────────────────────────────────────────────────────
// THE FRAMING (same as August)
//
//   NOT "which drug treats this condition"  — that is prescribing
//   BUT "which drug does something to the brain, wanted or otherwise"
//
// Every entry is a DRUG CLASS and a KNOWN EFFECT. No indications, no doses,
// no "what to take for X". Side-effect awareness is genuinely useful to a
// non-expert: someone who knows that a common anti-sickness drug can cause
// movement problems, or that stopping a sleeping tablet abruptly is itself
// risky, can ask a sensible question. Someone who knows what to prescribe
// cannot.
//
// TONE RULE: never frighten anyone off a medication. Several of these are
// important drugs whose benefits usually outweigh their risks, and the blurbs
// say so. Every entry ends pointing at a clinician, never at a decision.
//
// ── ONE EXTRA RULE FOR THIS MONTH ───────────────────────────────────────────
// Several brain medications are dangerous to STOP suddenly — anti-seizure
// medication and benzodiazepines above all. Where that is true the blurb says
// so explicitly, because "I read it had side effects so I stopped" is a real
// and avoidable harm, and it is the one piece of information that could
// prevent it.
// ─────────────────────────────────────────────────────────────────────────────

export type Target = "Brain" | "Nerves" | "Both";

export type MedicinePair = {
  drugClass: string;
  everydayName: string;
  target: Target;
  effect: string;        // the matchable answer — keep it short
  blurb: string;
  confidence: "high" | "medium";
  relatedDay?: string;
};

export const january2027Medicine: MedicinePair[] = [
  {
    drugClass: "Dopamine-blocking antiemetics",
    everydayName: "Some anti-sickness medicines",
    target: "Brain",
    effect: "Parkinson-like stiffness and tremor",
    blurb:
      "They work by blocking dopamine — which is also the chemical messenger that makes movement smooth. In some people, particularly older ones, that produces stiffness and tremor that can be mistaken for Parkinson's disease itself. It usually settles after stopping, which is exactly why recognising the cause matters.",
    confidence: "high",
    relatedDay: "2027-01-11",
  },
  {
    drugClass: "Antipsychotics",
    everydayName: "Medicines used in psychosis and sometimes agitation",
    target: "Brain",
    effect: "Movement disorders with long-term use",
    blurb:
      "Blocking dopamine quiets psychotic symptoms and, over years, can produce involuntary movements that may persist after stopping. Newer agents carry less of this risk than older ones. In dementia specifically they are used cautiously and reviewed often, because the balance of benefit and harm is genuinely close.",
    confidence: "high",
  },
  {
    drugClass: "Benzodiazepines",
    everydayName: "Sedatives and some anxiety medicines",
    target: "Brain",
    effect: "Dependence, and a dangerous withdrawal",
    blurb:
      "They calm the brain by boosting its main inhibitory signal, and the brain adapts. Stopping suddenly after regular use can cause seizures and is genuinely dangerous — withdrawal is tapered slowly for exactly that reason. This is one never to stop on your own.",
    confidence: "high",
    relatedDay: "2027-01-25",
  },
  {
    drugClass: "Anti-seizure medication",
    everydayName: "Epilepsy medicines",
    target: "Brain",
    effect: "Drowsiness, and seizures if stopped abruptly",
    blurb:
      "Most cause some drowsiness or slowed thinking, particularly at first, and that usually eases. The critical point is the other direction: stopping suddenly can trigger prolonged seizures. Changes are always made gradually and with advice.",
    confidence: "high",
    relatedDay: "2027-01-25",
  },
  {
    drugClass: "Anticoagulants",
    everydayName: "Blood thinners",
    target: "Brain",
    effect: "Bleeding inside the skull after minor knocks",
    blurb:
      "They prevent the clots that cause strokes, which is a very large benefit. The trade-off is that a bump to the head that would be nothing otherwise can start a slow bleed. That is why a fall on blood thinners is taken more seriously, not because the medication is a mistake.",
    confidence: "high",
    relatedDay: "2027-01-29",
  },
  {
    drugClass: "Triptans",
    everydayName: "Migraine attack medicines",
    target: "Brain",
    effect: "Rebound headaches if used too often",
    blurb:
      "Very effective at stopping an attack. Used more than a couple of days a week, they can start causing the very headaches they treat — medication-overuse headache, which looks like worsening migraine and is treated by coming off them. Worth raising with a clinician if attacks are creeping up.",
    confidence: "high",
    relatedDay: "2027-01-18",
  },
  {
    drugClass: "Opioids",
    everydayName: "Strong painkillers",
    target: "Both",
    effect: "Suppressed breathing and clouded consciousness",
    blurb:
      "They depress the brainstem centres that drive breathing, which is what makes overdose fatal. They also cloud thinking, which is a particular problem in older people and after a head injury, where drowsiness is the thing clinicians are watching for.",
    confidence: "high",
  },
  {
    drugClass: "Fluoroquinolone antibiotics",
    everydayName: "A family of broad-spectrum antibiotics",
    target: "Nerves",
    effect: "Lasting nerve damage in the hands and feet",
    blurb:
      "Uncommon, but it can persist after stopping, which is why these are no longer first choice for minor infections. They remain genuinely important for serious ones — the change was about reserving them, not abandoning them.",
    confidence: "medium",
    relatedDay: "2027-01-28",
  },
  {
    drugClass: "Statins",
    everydayName: "Cholesterol-lowering medicines",
    target: "Nerves",
    effect: "Muscle aches, often blamed for more than they cause",
    blurb:
      "Muscle aching is the complaint people report most, and blinded trials consistently find far less of it than open use does. They meaningfully reduce stroke risk, so the sensible move when symptoms appear is a conversation about switching rather than quietly stopping.",
    confidence: "medium",
    relatedDay: "2027-01-01",
  },
  {
    drugClass: "Isotretinoin and high-dose vitamin A",
    everydayName: "Strong acne medication, and vitamin A supplements",
    target: "Brain",
    effect: "Raised pressure inside the skull",
    blurb:
      "Both can raise intracranial pressure, producing headache and visual disturbance that mimics something far more sinister. It reverses on stopping. The reason to know about it is that the symptoms are alarming and the cause is easy to overlook.",
    confidence: "medium",
    relatedDay: "2027-01-27",
  },
  {
    drugClass: "Anticholinergics",
    everydayName: "Some older antihistamines, bladder and sleep aids",
    target: "Brain",
    effect: "Confusion and memory problems in older adults",
    blurb:
      "They block a messenger the brain uses for attention and memory. In older people the effect can look like worsening dementia and is sometimes mistaken for it. Several are available without prescription, which is precisely why this is worth knowing.",
    confidence: "high",
    relatedDay: "2027-01-04",
  },
  {
    drugClass: "Immunosuppressants and steroids",
    everydayName: "Medicines that damp down the immune system",
    target: "Both",
    effect: "Raised risk of serious infection",
    blurb:
      "Suppressing the immune system is the point in autoimmune neurological disease, and the cost is that infections are both more likely and harder to spot — fever may be blunted. People on them are told to treat a possible infection as urgent rather than wait and see.",
    confidence: "high",
    relatedDay: "2027-01-07",
  },
];

export default january2027Medicine;
