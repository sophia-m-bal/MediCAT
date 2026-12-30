// TREATMENT LAB — January 2027 · 🧠 The Brain & Mind
//
// SAVE THIS AS:  src/data/treatmentLab/2027-01.ts
//
// Covers the 21 diagnose days only. Gate on `mode === "diagnose"`.
//
// ─────────────────────────────────────────────────────────────────────────────
// NO DOSE FIELD. The third dropdown is TIMING.
//
// This is a product rule, not a preference. MediCAT is for non-experts, and a
// screen showing vitals, a diagnosis, a drug and a milligram figure functions
// as a dosing tool regardless of the disclaimer around it. Timing keeps the
// same commit-and-be-judged feel, and "how fast does this need attention" is
// knowledge that can actually help a layperson. See AUTHORING.md §6.3.
//
// January is the month where that choice pays off most. Four of these are true
// emergencies measured in minutes or hours, and getting the urgency right is
// the single most useful thing a reader could take away from the whole month.
//
// ── A NOTE ON THE VITALS ────────────────────────────────────────────────────
// Many neurological conditions leave vitals completely normal. That is kept
// deliberately. The stroke case has a normal temperature and oxygen saturation;
// the TIA case is entirely normal in every number. Don't "fix" these to make
// the monitor look more dramatic — flat vitals beside an emergency diagnosis
// is the lesson.
// ─────────────────────────────────────────────────────────────────────────────

export type Vitals = {
  heartRate: number;      // bpm
  bloodPressure: string;  // "148/92"
  respRate: number;       // /min
  spo2: number;           // %
  tempC: number;
  pain: number;           // 0-10
};

export type TreatmentCase = {
  patient: string;
  vitals: Vitals;
  intervention: string;   // must be one of INTERVENTIONS
  route: string;          // must be one of ROUTES
  timing: string;         // must be one of TIMINGS
  alsoReasonable?: Partial<Record<"intervention" | "route" | "timing", string[]>>;
  debrief: string;
};

// Fixed dropdown contents — identical every day, so the player is choosing
// rather than being handed a shortlist that gives the answer away.
export const INTERVENTIONS = [
  "Emergency assessment",
  "Oral medication",
  "Injection or drip",
  "Surgery or procedure",
  "Device or physical measure",
  "Therapy and rehabilitation",
  "Watchful waiting",
] as const;

export const ROUTES = [
  "By mouth",
  "Into a vein",
  "Into the muscle",
  "Operating theatre",
  "Applied or worn",
  "Hands-on therapy",
  "Nothing administered",
] as const;

export const TIMINGS = [
  "Immediately — emergency",
  "Same day",
  "Within a week",
  "Routine appointment",
  "Self-care at home",
] as const;

export const january2027Lab: Record<string, TreatmentCase> = {
  // ── Fri · Acute/Traumatic ───────────────────────────────────────────────
  "2027-01-01": {
    patient:
      "68-year-old whose left arm went weak and speech slurred forty minutes ago, mid-conversation. Face drooping on the left. Symptoms unchanged since onset. Working diagnosis: stroke.",
    vitals: { heartRate: 92, bloodPressure: "178/96", respRate: 17, spo2: 97, tempC: 36.8, pain: 0 },
    intervention: "Emergency assessment",
    route: "Nothing administered",
    timing: "Immediately — emergency",
    debrief:
      "Nothing is given before a scan, because the two kinds of stroke are treated in opposite ways — one is a clot to be broken up, the other is bleeding that clot-busting would make catastrophic. They look identical from the outside. So the correct first action is not a treatment at all: it's getting the person scanned as fast as possible. Note the pain score of zero. A stroke usually doesn't hurt.",
  },

  "2027-01-08": {
    patient:
      "16-year-old who came off a bike this afternoon. Never lost consciousness. Headache, feels foggy, finds bright screens unpleasant. Neurological examination normal. Working diagnosis: concussion.",
    vitals: { heartRate: 78, bloodPressure: "118/70", respRate: 15, spo2: 99, tempC: 36.7, pain: 4 },
    intervention: "Watchful waiting",
    route: "Nothing administered",
    timing: "Same day",
    alsoReasonable: { timing: ["Within a week"] },
    debrief:
      "A short period of rest, then a staged return to activity — and someone keeping an eye out overnight for worsening headache, repeated vomiting or increasing drowsiness, which would change the picture entirely. The thing to avoid is going back to contact sport while symptoms are still there. Complete rest in a dark room for days is no longer advised; it delays recovery rather than speeding it.",
  },

  "2027-01-15": {
    patient:
      "72-year-old who had twenty minutes of right arm weakness and slurred speech yesterday, which resolved completely. Feels entirely well today and came in reluctantly. Working diagnosis: transient ischaemic attack.",
    vitals: { heartRate: 76, bloodPressure: "152/88", respRate: 14, spo2: 98, tempC: 36.6, pain: 0 },
    intervention: "Emergency assessment",
    route: "Nothing administered",
    timing: "Same day",
    alsoReasonable: { timing: ["Immediately — emergency"] },
    debrief:
      "Every number on this monitor is unremarkable and the patient feels fine — which is exactly the trap. A TIA is a warning that a full stroke may follow, and the risk is concentrated in the days immediately after. Urgent assessment finds and treats the cause while there is still time. The instinct to wait and see is the single most dangerous response available.",
  },

  "2027-01-22": {
    patient:
      "19-year-old who dived into shallow water an hour ago. Fully alert. No sensation or movement below the chest, with a clear sensory level. Breathing unaided. Working diagnosis: spinal cord injury.",
    vitals: { heartRate: 54, bloodPressure: "88/54", respRate: 18, spo2: 97, tempC: 36.2, pain: 3 },
    intervention: "Emergency assessment",
    route: "Nothing administered",
    timing: "Immediately — emergency",
    debrief:
      "Immobilise, don't move them, and get specialist help — careless movement can turn an incomplete injury into a complete one. Look at the vitals: a slow pulse together with low blood pressure, which is the opposite of what you would expect after a major injury and is itself a clue that the cord is involved. Rehabilitation matters enormously here, but it comes after the spine is made safe, not instead of it.",
  },

  "2027-01-29": {
    patient:
      "81-year-old on blood-thinning medication, living alone. Minor fall three weeks ago. Progressive confusion and worsening headache since. Drowsy but rousable. Working diagnosis: chronic subdural haematoma.",
    vitals: { heartRate: 62, bloodPressure: "162/84", respRate: 13, spo2: 96, tempC: 36.5, pain: 5 },
    intervention: "Surgery or procedure",
    route: "Operating theatre",
    timing: "Same day",
    alsoReasonable: { timing: ["Immediately — emergency"] },
    debrief:
      "Draining the collection relieves the pressure, and people often return substantially to themselves afterwards. That is the point worth remembering: this is one of the few causes of apparent dementia that can be undone. An older person becoming confused over a few weeks, especially on blood thinners, deserves a scan before anyone concludes they are simply declining.",
  },

  // ── Mon · Degenerative/Chronic ──────────────────────────────────────────
  "2027-01-04": {
    patient:
      "77-year-old brought in by family after a year of worsening memory. Repeats questions, has got lost on familiar routes. Long-term memory intact. Physical examination normal. Working diagnosis: Alzheimer's disease.",
    vitals: { heartRate: 74, bloodPressure: "142/80", respRate: 14, spo2: 97, tempC: 36.7, pain: 0 },
    intervention: "Emergency assessment",
    route: "Nothing administered",
    timing: "Routine appointment",
    alsoReasonable: { intervention: ["Oral medication", "Therapy and rehabilitation"] },
    debrief:
      "Assessment comes before anything else, and the reason is that several treatable things imitate this — thyroid problems, vitamin deficiency, depression, medication side effects and a slow brain bleed among them. Once those are excluded, medication can modestly help symptoms, but the support that changes daily life most is practical: routines, written prompts, and help for whoever is caring. Urgency is routine, not because it doesn't matter, but because a year of gradual change is not an emergency.",
  },

  "2027-01-11": {
    patient:
      "69-year-old with two years of smaller handwriting, reduced arm swing, and a tremor in the right hand that is worst at rest. Slow to start movements. Reduced sense of smell for years. Working diagnosis: Parkinson's disease.",
    vitals: { heartRate: 68, bloodPressure: "136/78", respRate: 14, spo2: 98, tempC: 36.6, pain: 1 },
    intervention: "Oral medication",
    route: "By mouth",
    timing: "Routine appointment",
    alsoReasonable: { intervention: ["Therapy and rehabilitation"] },
    debrief:
      "Medication replacing or mimicking the missing chemical messenger manages symptoms well, often for years. It does not slow the underlying process. The part that is consistently underrated is physiotherapy and exercise, which has real evidence behind it for maintaining movement and balance — this is one of the conditions where what the patient does between appointments matters as much as what is prescribed at them.",
  },

  "2027-01-18": {
    patient:
      "29-year-old with recurrent one-sided throbbing headaches since her teens, with nausea and light sensitivity. Currently mid-attack, lying in a darkened room. Neurological examination normal. Working diagnosis: migraine.",
    vitals: { heartRate: 84, bloodPressure: "126/76", respRate: 16, spo2: 99, tempC: 36.8, pain: 8 },
    intervention: "Oral medication",
    route: "By mouth",
    timing: "Self-care at home",
    debrief:
      "Treatment splits in two: something taken during an attack, and — if attacks are frequent — something taken daily to prevent them. Both matter, and people often only know about the first. Taking attack medication too often can cause headaches in its own right, which is worth knowing. A headache diary is unglamorous and is still the most reliable way to find triggers and judge whether prevention is working.",
  },

  "2027-01-25": {
    patient:
      "24-year-old with three episodes over eight months of staring and repetitive lip movements, each followed by an hour of confusion. No provoking cause identified. Working diagnosis: epilepsy.",
    vitals: { heartRate: 80, bloodPressure: "122/74", respRate: 15, spo2: 98, tempC: 36.7, pain: 0 },
    intervention: "Oral medication",
    route: "By mouth",
    timing: "Within a week",
    debrief:
      "Daily medication controls seizures well in most people. The conversation that matters beyond the prescription is about driving rules, swimming and bathing alone, and what the people around them should do during a seizure — protect the head, don't restrain, time it, and never put anything in the mouth. Those practical points prevent more harm than any adjustment of the tablets.",
  },

  // ── Tue · Infectious ────────────────────────────────────────────────────
  "2027-01-05": {
    patient:
      "19-year-old university student, well this morning. Now severe headache, fever, photophobia and neck stiffness too marked to flex. Vomiting. No rash seen so far. Working diagnosis: bacterial meningitis.",
    vitals: { heartRate: 124, bloodPressure: "98/56", respRate: 26, spo2: 95, tempC: 39.4, pain: 9 },
    intervention: "Injection or drip",
    route: "Into a vein",
    timing: "Immediately — emergency",
    debrief:
      "Antibiotics go in straight away, before the test results come back — because the time spent waiting for confirmation is time this disease uses. Deterioration is measured in hours. The absence of a rash proves nothing and should never be reassuring. This is the case in the whole month where the gap between acting fast and acting carefully matters most, and acting fast wins.",
  },

  "2027-01-12": {
    patient:
      "34-year-old admitted two days ago with fever and headache, now confused and drowsy with one witnessed seizure. Relatives describe altered personality. Working diagnosis: encephalitis.",
    vitals: { heartRate: 108, bloodPressure: "132/76", respRate: 20, spo2: 96, tempC: 38.8, pain: 6 },
    intervention: "Injection or drip",
    route: "Into a vein",
    timing: "Immediately — emergency",
    debrief:
      "Antiviral treatment is started before anyone knows the cause, and stopped later if it turns out not to be needed — the same logic as meningitis. Treating early and being wrong costs little; waiting and being right costs brain tissue. The feature separating this from meningitis is that thinking and behaviour are affected, because the inflammation is in the tissue rather than the membranes around it.",
  },

  "2027-01-19": {
    patient:
      "58-year-old gardener with a deep puncture wound a week ago, no recent vaccination. Jaw stiffness since yesterday, now with facial spasm and difficulty swallowing. Working diagnosis: tetanus.",
    vitals: { heartRate: 112, bloodPressure: "158/94", respRate: 22, spo2: 95, tempC: 37.4, pain: 7 },
    intervention: "Emergency assessment",
    route: "Nothing administered",
    timing: "Immediately — emergency",
    alsoReasonable: { intervention: ["Injection or drip"], route: ["Into a vein"] },
    debrief:
      "This needs intensive care, because the muscles used for breathing can be affected and spasms can be severe enough to require sedation and ventilation. Treatment works on three fronts at once: neutralising the toxin still circulating, clearing the wound, and supporting the patient through it. Toxin already bound to nerves cannot be reversed, which is why prevention through vaccination does the real work here.",
  },

  "2027-01-26": {
    patient:
      "41-year-old bitten by a dog while travelling six weeks ago, wound long healed. Now fever, agitation, confusion and marked distress at the sight of water. Working diagnosis: rabies.",
    vitals: { heartRate: 128, bloodPressure: "148/88", respRate: 28, spo2: 96, tempC: 38.6, pain: 4 },
    intervention: "Emergency assessment",
    route: "Nothing administered",
    timing: "Immediately — emergency",
    debrief:
      "This is the hardest case in the month, and the honest answer is that once symptoms appear there is effectively no treatment — care becomes about comfort. Everything that could have changed the outcome belonged to the weeks before: washing the wound thoroughly and starting vaccination straight after the bite is close to completely effective. The lesson isn't a treatment. It's that an animal bite abroad is something you act on immediately, not something you forget about.",
  },

  // ── Wed · Genetic/Congenital ────────────────────────────────────────────
  "2027-01-06": {
    patient:
      "38-year-old whose parent died of the same illness. Two years of mood and judgment changes, now with restless involuntary movements. Genetic testing confirms the diagnosis. Working diagnosis: Huntington's disease.",
    vitals: { heartRate: 82, bloodPressure: "128/76", respRate: 15, spo2: 98, tempC: 36.7, pain: 0 },
    intervention: "Therapy and rehabilitation",
    route: "Hands-on therapy",
    timing: "Routine appointment",
    alsoReasonable: { intervention: ["Oral medication"] },
    debrief:
      "There is no treatment that slows this, so care is multidisciplinary from the start — movement, speech and swallowing, mood, and planning for the future while the person can take part in those decisions. Medication helps specific symptoms. The conversation that matters most is often not medical at all: each of this patient's children faces the same one-in-two chance, and whether to be tested is a decision no one else can make for them.",
  },

  "2027-01-13": {
    patient:
      "3-year-old born prematurely, delayed motor milestones, tight muscles affecting the right side more than the left. Exaggerated reflexes. Cognitive development appears typical. Working diagnosis: cerebral palsy.",
    vitals: { heartRate: 104, bloodPressure: "96/60", respRate: 22, spo2: 99, tempC: 36.8, pain: 0 },
    intervention: "Therapy and rehabilitation",
    route: "Hands-on therapy",
    timing: "Routine appointment",
    alsoReasonable: { intervention: ["Device or physical measure"] },
    debrief:
      "Physiotherapy and occupational therapy are the backbone, aimed at function and comfort rather than cure — the brain injury happened once and will not change. What does change is a growing body, so muscles shorten and needs shift over the years, which is why this is reviewed continually rather than treated once. Note that cognition appears typical here. Assuming otherwise is a common and damaging mistake.",
  },

  "2027-01-20": {
    patient:
      "Newborn delivered today, defect in the lower back identified on antenatal ultrasound. Reduced movement and sensation in both legs. Head circumference being monitored. Working diagnosis: spina bifida.",
    vitals: { heartRate: 146, bloodPressure: "72/44", respRate: 46, spo2: 97, tempC: 36.9, pain: 2 },
    intervention: "Surgery or procedure",
    route: "Operating theatre",
    timing: "Immediately — emergency",
    alsoReasonable: { timing: ["Same day"] },
    debrief:
      "Closing the defect happens in the first day or two, because exposed nervous tissue is an open route for infection. Surgery protects what is there; it does not restore movement already lost. From then on this becomes lifelong team care — bladder and bowel management, mobility, and watching for fluid building up in the brain, which commonly accompanies it.",
  },

  "2027-01-27": {
    patient:
      "7-week-old whose head circumference has crossed upward through two centile lines. Bulging fontanelle, irritable, feeding poorly, eyes persistently downturned. Working diagnosis: hydrocephalus.",
    vitals: { heartRate: 168, bloodPressure: "76/46", respRate: 52, spo2: 96, tempC: 36.9, pain: 4 },
    intervention: "Surgery or procedure",
    route: "Operating theatre",
    timing: "Same day",
    alsoReasonable: { timing: ["Immediately — emergency"] },
    debrief:
      "A shunt diverts fluid to the abdomen where it can be absorbed, and it works well. What families are not always told clearly enough is that shunts block and can become infected, so the symptoms of a blockage — headache, vomiting, drowsiness, irritability — need to be recognised for life, not just in infancy. This is a treatment that begins a relationship with the hospital rather than ending one.",
  },

  // ── Thu · Autoimmune/Inflammatory ───────────────────────────────────────
  "2027-01-07": {
    patient:
      "32-year-old with blurred vision in one eye and pain on eye movement, developing over four days. Three weeks of hand numbness eighteen months ago that fully resolved. Working diagnosis: multiple sclerosis, relapse.",
    vitals: { heartRate: 76, bloodPressure: "118/72", respRate: 14, spo2: 99, tempC: 36.7, pain: 3 },
    intervention: "Injection or drip",
    route: "Into a vein",
    timing: "Within a week",
    alsoReasonable: { timing: ["Same day"] },
    debrief:
      "A short, intensive course of steroids shortens a relapse. It does not change the long-term course, which is what the separate ongoing medication is for — and starting that early matters more than treating any individual attack. Worth knowing: the symptoms of MS reliably worsen when someone is hot or feverish, which looks like a relapse and isn't. Cooling down resolves it.",
  },

  "2027-01-14": {
    patient:
      "44-year-old who woke with complete weakness of the left side of the face, including the forehead. Eye will not close fully. No limb weakness, speech normal. Working diagnosis: Bell's palsy.",
    vitals: { heartRate: 72, bloodPressure: "124/78", respRate: 14, spo2: 99, tempC: 36.6, pain: 2 },
    intervention: "Oral medication",
    route: "By mouth",
    timing: "Same day",
    debrief:
      "Steroids started within the first few days measurably improve the chance of full recovery, which is why this is same-day rather than routine despite not being dangerous. The other half of the treatment is simpler and just as important: that eye cannot close, so it needs drops through the day and taping or a patch at night. People lose vision from a dried-out cornea, not from the facial weakness itself.",
  },

  "2027-01-21": {
    patient:
      "51-year-old with three months of drooping eyelids and double vision that worsen through the day, now with difficulty chewing a full meal. Strength returns after resting. Working diagnosis: myasthenia gravis.",
    vitals: { heartRate: 78, bloodPressure: "130/80", respRate: 15, spo2: 98, tempC: 36.7, pain: 0 },
    intervention: "Oral medication",
    route: "By mouth",
    timing: "Within a week",
    debrief:
      "Medication that boosts the chemical signal at the nerve-muscle junction can improve strength within the hour, which makes it one of the more satisfying treatments in neurology. Longer-term, the immune system is suppressed, and the thymus gland is imaged because it is often abnormal and sometimes removed. The thing to watch for is weakness reaching the muscles used for breathing or swallowing — that turns this into an emergency.",
  },

  "2027-01-28": {
    patient:
      "27-year-old with a diarrhoeal illness two weeks ago. Four days of tingling and weakness that began in both feet and has now reached the thighs. Reflexes absent at knees and ankles. Working diagnosis: Guillain-Barré syndrome.",
    vitals: { heartRate: 96, bloodPressure: "144/90", respRate: 21, spo2: 96, tempC: 36.8, pain: 5 },
    intervention: "Injection or drip",
    route: "Into a vein",
    timing: "Immediately — emergency",
    debrief:
      "Immune treatment given into a vein shortens the illness. But the reason this is an emergency isn't the leg weakness — it's that the same process can climb to the muscles used for breathing, so breathing strength is measured repeatedly and some people need ventilation. The outlook is genuinely good: peripheral nerves regrow, and most people recover substantially, though it can take many months.",
  },
};

export default january2027Lab;
