// TREATMENT LAB — August 2026
//
// Covers the 21 diagnose days only. Weekend wellness days have no patient, so
// the Treatment Lab doesn't run on them — the entry point is gated on
// `mode === "diagnose"`. Types + fixed dropdown lists live in ./lists.
//
// Most cases have entirely normal vitals — eye and ear conditions usually don't
// move them, and that is intentional. The retinal detachment (Aug 7) has a pain
// score of 0 on purpose; its debrief makes the point that painless != safe.

import type { TreatmentCase } from "./lists";

export const august2026Lab: Record<string, TreatmentCase> = {
  // ── Mon · Degenerative ──────────────────────────────────────────────────
  "2026-08-03": {
    patient:
      "71-year-old with two years of gradually hazier vision, bad glare from headlights at night, and colours that look washed out. Working diagnosis: cataract.",
    vitals: { heartRate: 72, bloodPressure: "132/78", respRate: 14, spo2: 98, tempC: 36.8, pain: 0 },
    intervention: "Surgery or procedure",
    route: "Operating room",
    timing: "Routine appointment",
    debrief:
      "No drop, tablet, or exercise clears a cataract — the clouded lens has to be removed and replaced. But it's elective: you schedule it when the vision starts interfering with driving or reading, not urgently. It's among the most commonly performed operations in the world.",
  },

  "2026-08-10": {
    patient:
      "58-year-old sent from a routine optician visit with raised eye pressure and early loss at the edges of the visual field. No pain, no visual complaints. Working diagnosis: open-angle glaucoma.",
    vitals: { heartRate: 76, bloodPressure: "140/88", respRate: 14, spo2: 98, tempC: 36.7, pain: 0 },
    intervention: "Drops",
    route: "Into the eye",
    timing: "Routine appointment",
    debrief:
      "Pressure-lowering drops, taken daily and usually for life. Nothing recovers the nerve fibres already lost, so the entire goal is protecting what's left — which is why treatment starts even though the patient feels completely fine.",
  },

  "2026-08-17": {
    patient:
      "79-year-old reporting that door frames have looked bent for the past week and there's a smudge in the centre of vision. Side vision unaffected. Working diagnosis: wet age-related macular degeneration.",
    vitals: { heartRate: 74, bloodPressure: "146/84", respRate: 15, spo2: 97, tempC: 36.6, pain: 0 },
    intervention: "Injection",
    route: "Injected into the eye",
    timing: "Same day",
    alsoReasonable: { timing: ["Immediately — emergency"] },
    debrief:
      "New distortion suggests the wet form, where leaking vessels can destroy central vision in weeks. Injections that suppress abnormal vessel growth work well — but only if started quickly. This is the one AMD presentation that shouldn't wait for a routine slot.",
  },

  "2026-08-24": {
    patient:
      "52-year-old with type 2 diabetes for fifteen years, now seeing dark floating spots. Screening shows fragile new vessels at the back of the eye. Working diagnosis: proliferative diabetic retinopathy.",
    vitals: { heartRate: 82, bloodPressure: "148/90", respRate: 16, spo2: 97, tempC: 36.9, pain: 0 },
    intervention: "Injection",
    route: "Injected into the eye",
    timing: "Same day",
    alsoReasonable: { intervention: ["Surgery or procedure"] },
    debrief:
      "Injections or laser can stop the new vessels bleeding. But the treatment that actually mattered was years earlier: glucose control and an annual dilated eye exam. This stage is often symptomless until it isn't, which is why screening exists at all.",
  },

  "2026-08-31": {
    patient:
      "44-year-old who has started holding menus at arm's length and struggles with small print in dim restaurants. Distance vision unchanged. Working diagnosis: presbyopia.",
    vitals: { heartRate: 68, bloodPressure: "124/76", respRate: 13, spo2: 99, tempC: 36.7, pain: 0 },
    intervention: "Device or physical measure",
    route: "Applied outside the eye or ear",
    timing: "Routine appointment",
    debrief:
      "Reading glasses, bifocals, or multifocal contacts. This isn't a disease — the lens stiffens with age in essentially everyone, and there's nothing to prevent or cure. Worth knowing: laser correction for distance vision doesn't stop this from arriving.",
  },

  // ── Tue · Infectious ────────────────────────────────────────────────────
  "2026-08-04": {
    patient:
      "3-year-old, otherwise well, tugging at the right ear since yesterday. Mild fever, muffled hearing, cold three days ago. Eardrum red and bulging. Working diagnosis: acute otitis media.",
    vitals: { heartRate: 118, bloodPressure: "95/60", respRate: 24, spo2: 98, tempC: 38.2, pain: 5 },
    intervention: "Watchful waiting",
    route: "Nothing administered",
    timing: "Within a week",
    alsoReasonable: { intervention: ["Oral medication"], route: ["By mouth"] },
    debrief:
      "Antibiotics feel like the obvious answer, and in many guidelines they aren't the first move. A large share of cases settle without them, so pain relief plus review in a few days is a standard approach — with antibiotics held back for young infants, severe illness, or a child who isn't improving.",
  },

  "2026-08-11": {
    patient:
      "8-year-old with one pink eye that became two overnight, watery discharge, crusted lashes on waking. Three classmates have the same thing. Working diagnosis: viral conjunctivitis.",
    vitals: { heartRate: 96, bloodPressure: "100/64", respRate: 20, spo2: 99, tempC: 37.1, pain: 2 },
    intervention: "Watchful waiting",
    route: "Nothing administered",
    timing: "Self-care at home",
    debrief:
      "Viral cases clear on their own, and no clinical sign reliably separates viral from bacterial at the bedside. Handwashing does more here than any bottle would — it's highly contagious for days. Antibiotic drops are for cases that don't settle, not the default.",
  },

  "2026-08-18": {
    patient:
      "26-year-old with a tender red lump at the lash line, up over two days, sore to touch. Vision normal. Working diagnosis: hordeolum (stye).",
    vitals: { heartRate: 74, bloodPressure: "118/74", respRate: 14, spo2: 99, tempC: 36.9, pain: 4 },
    intervention: "Device or physical measure",
    route: "Applied outside the eye or ear",
    timing: "Self-care at home",
    debrief:
      "Warm compresses, several times a day. Most drain and settle within a week. The thing not to do is squeeze it — that drives infection deeper into the lid. Antibiotics are rarely needed for a simple stye.",
  },

  "2026-08-25": {
    patient:
      "19-year-old, competitive swimmer, with three days of itch then ache in one ear canal. Tugging the outer ear is sharply painful. No fever. Working diagnosis: otitis externa.",
    vitals: { heartRate: 78, bloodPressure: "120/72", respRate: 15, spo2: 99, tempC: 37.0, pain: 6 },
    intervention: "Drops",
    route: "Into the ear",
    timing: "Within a week",
    debrief:
      "Antibiotic ear drops treat the canal directly — this is a surface infection, so oral antibiotics usually aren't needed. Keeping the ear dry while it heals matters as much as the drops, and cotton swabs make it worse by stripping the skin.",
  },

  // ── Wed · Genetic / Congenital ──────────────────────────────────────────
  "2026-08-05": {
    patient:
      "22-year-old who failed a colour vision screen applied for as part of a job application. No change over time, no other visual symptoms. Family history on the mother's side. Working diagnosis: red-green colour vision deficiency.",
    vitals: { heartRate: 70, bloodPressure: "118/70", respRate: 14, spo2: 99, tempC: 36.8, pain: 0 },
    intervention: "Watchful waiting",
    route: "Nothing administered",
    timing: "Routine appointment",
    debrief:
      "There is no treatment, and nothing to prevent — it's stable from birth and causes no damage. The reason it's worth diagnosing is practical: some careers require colour discrimination, and knowing early lets someone plan around it. Filtering lenses help some people separate confusable shades but don't restore colour vision.",
  },

  "2026-08-12": {
    patient:
      "5-year-old flagged at a school vision screen: one eye reads the chart normally, the other doesn't, and both eyes look structurally healthy. Working diagnosis: amblyopia.",
    vitals: { heartRate: 102, bloodPressure: "98/62", respRate: 22, spo2: 99, tempC: 36.8, pain: 0 },
    intervention: "Device or physical measure",
    route: "Applied outside the eye or ear",
    timing: "Routine appointment",
    alsoReasonable: { timing: ["Within a week"] },
    debrief:
      "Correct any refractive difference first, then patch the strong eye to force the weak one to work. The urgency here isn't medical danger — it's the closing window. Treatment works far better in young children than in older ones, so 'routine' should mean weeks, not years.",
  },

  "2026-08-19": {
    patient:
      "4-year-old whose eyes point in different directions in family photographs; shuts one eye in bright sun. No double vision reported. Working diagnosis: strabismus.",
    vitals: { heartRate: 104, bloodPressure: "96/60", respRate: 22, spo2: 99, tempC: 36.7, pain: 0 },
    intervention: "Device or physical measure",
    route: "Applied outside the eye or ear",
    timing: "Routine appointment",
    alsoReasonable: { intervention: ["Surgery or procedure"], route: ["Operating room"] },
    debrief:
      "Treatment depends entirely on the cause. Some misalignment corrects with glasses alone; some needs surgery on the eye muscles. The child doesn't report double vision because a young brain suppresses the second image — which is exactly the process that can cause amblyopia if left alone.",
  },

  "2026-08-26": {
    patient:
      "6-week-old with one constantly watering eye since birth, tears spilling onto the cheek when settled and content. Sticky lashes each morning. White of the eye is white. Working diagnosis: congenital nasolacrimal duct obstruction.",
    vitals: { heartRate: 138, bloodPressure: "80/50", respRate: 38, spo2: 99, tempC: 36.9, pain: 0 },
    intervention: "Device or physical measure",
    route: "Applied outside the eye or ear",
    timing: "Routine appointment",
    alsoReasonable: { intervention: ["Watchful waiting"], route: ["Nothing administered"] },
    debrief:
      "Gentle massage over the tear sac, and time. The large majority open by the first birthday without any procedure. The detail that keeps this out of the emergency lane is the white staying white — a red, tender lump at the inner corner would mean infection and same-day care.",
  },

  // ── Thu · Autoimmune / Inflammatory ─────────────────────────────────────
  "2026-08-06": {
    patient:
      "31-year-old with both eyes red, streaming and intensely itchy every spring. Worse outdoors, settles indoors. Runny nose alongside. Working diagnosis: allergic conjunctivitis.",
    vitals: { heartRate: 76, bloodPressure: "122/76", respRate: 15, spo2: 99, tempC: 36.8, pain: 2 },
    intervention: "Drops",
    route: "Into the eye",
    timing: "Self-care at home",
    debrief:
      "Antihistamine drops, cool compresses, and avoiding the trigger where possible. Itch is the feature that separates this from infection — and rubbing, which feels wonderful, releases more histamine and makes it worse.",
  },

  "2026-08-13": {
    patient:
      "47-year-old with months of gritty, burning eyes, worse by evening and at the computer. Paradoxically watery. No redness of note. Working diagnosis: dry eye disease.",
    vitals: { heartRate: 72, bloodPressure: "126/78", respRate: 14, spo2: 98, tempC: 36.8, pain: 3 },
    intervention: "Drops",
    route: "Into the eye",
    timing: "Self-care at home",
    alsoReasonable: { intervention: ["Device or physical measure"] },
    debrief:
      "Artificial tears, plus warm compresses if the oil glands are the problem — which they usually are. Screen breaks matter because blink rate collapses during close work. The watering is reflex tearing from an irritated surface, not evidence that the eye is wet enough.",
  },

  "2026-08-20": {
    patient:
      "38-year-old with gritty, swollen eyes and a staring appearance developing over months, alongside weight loss and heat intolerance. Eyes protruding. Current smoker. Working diagnosis: thyroid eye disease.",
    vitals: { heartRate: 104, bloodPressure: "138/72", respRate: 18, spo2: 98, tempC: 37.2, pain: 3 },
    intervention: "Oral medication",
    route: "By mouth",
    timing: "Within a week",
    debrief:
      "Get the thyroid under control and treat active inflammation. But the single most effective thing this patient can do isn't in any dropdown: stop smoking. It's the strongest risk factor they can change, and it makes the disease markedly worse — smokers with Graves' are several times more likely to develop eye involvement.",
  },

  "2026-08-27": {
    patient:
      "34-year-old with a firm painless lump in the upper lid, growing slowly over three weeks, set back from the lash line. Never came to a head. Working diagnosis: chalazion.",
    vitals: { heartRate: 70, bloodPressure: "120/74", respRate: 14, spo2: 99, tempC: 36.7, pain: 1 },
    intervention: "Device or physical measure",
    route: "Applied outside the eye or ear",
    timing: "Self-care at home",
    debrief:
      "Warm compresses and gentle massage. The teaching point is what doesn't work: this isn't an infection, it's a blocked oil gland walled off by inflammation, so antibiotics don't help. Stubborn ones can be drained through a small incision inside the lid.",
  },

  // ── Fri · Acute / Traumatic ─────────────────────────────────────────────
  "2026-08-07": {
    patient:
      "63-year-old with a sudden shower of floaters this morning, flashes of light in a dark room, and now a dark curtain moving across vision from the side. No pain. Working diagnosis: retinal detachment.",
    vitals: { heartRate: 88, bloodPressure: "142/86", respRate: 18, spo2: 98, tempC: 36.8, pain: 0 },
    intervention: "Surgery or procedure",
    route: "Operating room",
    timing: "Immediately — emergency",
    debrief:
      "The only true emergency this month. The detached retina has lost its blood supply and those cells die. Surgery to reattach it has to happen quickly — the difference between hours and days is the difference between recovered and permanently lost vision. Note the pain score: zero. Painless does not mean safe.",
  },

  "2026-08-14": {
    patient:
      "24-year-old hit by an elbow playing football an hour ago. Swelling and purple bruising around one eye. Vision normal, eye moves fully, no blood visible in front of the iris. Working diagnosis: periorbital haematoma.",
    vitals: { heartRate: 84, bloodPressure: "128/78", respRate: 16, spo2: 99, tempC: 36.9, pain: 4 },
    intervention: "Device or physical measure",
    route: "Applied outside the eye or ear",
    timing: "Self-care at home",
    debrief:
      "Ice and rest; it resolves over a week or two. The reason this case lists what was checked is that those checks are the whole decision — changed vision, an eye that won't move properly, or blood pooling in front of the iris would each have made this same-day care instead.",
  },

  "2026-08-21": {
    patient:
      "29-year-old with sudden sharp ear pain during a dive yesterday that stopped abruptly, followed by reduced hearing and a small amount of drainage. Working diagnosis: tympanic membrane perforation.",
    vitals: { heartRate: 76, bloodPressure: "124/76", respRate: 15, spo2: 99, tempC: 36.8, pain: 3 },
    intervention: "Watchful waiting",
    route: "Nothing administered",
    timing: "Within a week",
    debrief:
      "Most perforations heal on their own within weeks. The job is keeping the ear dry — no swimming, care in the shower — and not putting anything in it, including drops, unless a clinician has looked and prescribed them. The pain stopping abruptly is the pressure releasing, not the problem resolving.",
  },

  "2026-08-28": {
    patient:
      "36-year-old whose eye was caught by a branch two hours ago. Streaming tears, can barely keep the eye open, bright light unbearable, persistent sensation of something still in the eye. Working diagnosis: corneal abrasion.",
    vitals: { heartRate: 90, bloodPressure: "130/80", respRate: 18, spo2: 99, tempC: 36.8, pain: 7 },
    intervention: "Watchful waiting",
    route: "Nothing administered",
    timing: "Within a week",
    alsoReasonable: { timing: ["Same day"] },
    debrief:
      "The cornea repairs itself faster than almost any tissue in the body — most small abrasions heal in one to three days. Contact lenses stay out until it does, and the eye shouldn't be rubbed, which widens the injury. High pain with a good outcome: the cornea is one of the most densely innervated surfaces there is.",
  },
};

export default august2026Lab;
