// TREATMENT LAB — September 2026 · 🫘 The Kidneys & Urinary System
//
// SAVE THIS AS:  src/data/treatmentLab/2026-09.ts
//
// Covers the 22 diagnose days only. Gate on `mode === "diagnose"`.
//
// ─────────────────────────────────────────────────────────────────────────────
// NO DOSE FIELD. The third dropdown is TIMING. Product rule, not preference —
// see AUTHORING.md §6.3 and the August file's header for the reasoning.
//
// September is the month where the INTERVENTION axis earns its keep. Urology
// is full of conditions whose correct answer is a tube, a drain, an operation
// or deliberately doing nothing — and only about a third are a drug. A
// drug-only dropdown would be dark two days in three.
//
// ── A NOTE ON THE VITALS ────────────────────────────────────────────────────
// Three of these cases are septic and their numbers show it: fast pulse, low
// blood pressure, high temperature. Most of the rest are completely normal.
// That contrast is the teaching — the monitor is not decoration, it is how you
// tell an infected obstructed kidney from an ordinary stone.
// ─────────────────────────────────────────────────────────────────────────────

export type Vitals = {
  heartRate: number;
  bloodPressure: string;
  respRate: number;
  spo2: number;
  tempC: number;
  pain: number;
};

export type TreatmentCase = {
  patient: string;
  vitals: Vitals;
  intervention: string;
  route: string;
  timing: string;
  alsoReasonable?: Partial<Record<"intervention" | "route" | "timing", string[]>>;
  debrief: string;
};

export const INTERVENTIONS = [
  "Emergency assessment",
  "Oral medication",
  "Injection or drip",
  "Surgery or procedure",
  "Catheter or drainage",
  "Device or physical measure",
  "Therapy and rehabilitation",
  "Watchful waiting",
] as const;

export const ROUTES = [
  "By mouth",
  "Into a vein",
  "Into the bladder",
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

export const september2026Lab: Record<string, TreatmentCase> = {
  // ── Tue · Infectious ────────────────────────────────────────────────────
  "2026-09-01": {
    patient:
      "26-year-old with two days of burning on passing urine, going constantly and passing very little. Cloudy, strong-smelling urine. No fever, no back pain, otherwise well. Working diagnosis: lower urinary tract infection.",
    vitals: { heartRate: 78, bloodPressure: "118/72", respRate: 14, spo2: 99, tempC: 36.9, pain: 4 },
    intervention: "Oral medication",
    route: "By mouth",
    timing: "Within a week",
    alsoReasonable: { timing: ["Same day"] },
    debrief:
      "A short course of antibiotics by mouth, and plenty of fluids. The reason this is a week and not an emergency is everything that is absent: no fever, no flank pain, no vomiting. Those three would mean the infection had reached the kidney, which is a different illness treated more urgently and for longer.",
  },

  "2026-09-08": {
    patient:
      "31-year-old whose bladder infection three days ago has become a high fever with shaking chills, pain in the left flank, and vomiting. Visibly unwell and unable to keep fluids down. Working diagnosis: pyelonephritis.",
    vitals: { heartRate: 118, bloodPressure: "96/58", respRate: 24, spo2: 96, tempC: 39.1, pain: 8 },
    intervention: "Injection or drip",
    route: "Into a vein",
    timing: "Immediately — emergency",
    debrief:
      "Antibiotics into a vein, because she cannot keep tablets down and because the numbers on this monitor are the start of sepsis — fast pulse, low blood pressure, high temperature. The kidney has a very rich blood supply, which is exactly why an infection there can seed the bloodstream. Scanning also matters here, to check there is no stone blocking the system behind the infection.",
  },

  "2026-09-15": {
    patient:
      "44-year-old man with four days of fever, deep pain between the legs, burning on passing urine and increasing difficulty starting the stream. The gland is exquisitely tender. Working diagnosis: acute bacterial prostatitis.",
    vitals: { heartRate: 104, bloodPressure: "124/74", respRate: 18, spo2: 98, tempC: 38.7, pain: 7 },
    intervention: "Oral medication",
    route: "By mouth",
    timing: "Same day",
    alsoReasonable: { intervention: ["Injection or drip"], route: ["Into a vein"] },
    debrief:
      "A longer antibiotic course than a simple urine infection, because the prostate is poorly penetrated by many drugs and a short course leaves infection behind to become the chronic form. Note what is not being done: the gland is not vigorously examined, since that can push bacteria into the bloodstream. If he becomes unable to pass urine at all, that changes the plan immediately.",
  },

  "2026-09-22": {
    patient:
      "22-year-old, sexually active, with mild burning on passing urine and an unusual discharge for a week. A recent partner was diagnosed and advised them to get checked. Systemically well. Working diagnosis: chlamydia.",
    vitals: { heartRate: 72, bloodPressure: "116/70", respRate: 14, spo2: 99, tempC: 36.8, pain: 2 },
    intervention: "Oral medication",
    route: "By mouth",
    timing: "Within a week",
    debrief:
      "A straightforward antibiotic course — and the part that is easy to skip is as important as the prescription: current partners are treated at the same time, or the whole thing comes straight back. Left alone it can scar the fallopian tubes and cause infertility, which is why a mild, almost-nothing illness gets treated properly rather than waited out.",
  },

  "2026-09-29": {
    patient:
      "28-year-old with two days of building pain and swelling in one side of the scrotum, now with fever and burning on passing urine. The area is red and warm. Supporting the scrotum eases it slightly. Working diagnosis: epididymitis.",
    vitals: { heartRate: 96, bloodPressure: "126/76", respRate: 17, spo2: 98, tempC: 38.2, pain: 6 },
    intervention: "Oral medication",
    route: "By mouth",
    timing: "Same day",
    debrief:
      "Antibiotics, rest, scrotal support and anti-inflammatories. The reason this is same-day rather than routine is not the infection — it is to be sure it is not testicular torsion, where the blood supply has twisted shut and hours decide whether the testicle survives. Gradual onset over days, fever and urinary symptoms all point away from torsion, but in a young man the question is asked every time.",
  },

  // ── Wed · Genetic/Congenital ────────────────────────────────────────────
  "2026-09-02": {
    patient:
      "36-year-old whose father had the same condition. Blood pressure found raised at a routine check. Dull ache in both flanks, and both kidneys palpable on examination. Kidney function currently normal. Working diagnosis: polycystic kidney disease.",
    vitals: { heartRate: 74, bloodPressure: "156/96", respRate: 14, spo2: 98, tempC: 36.7, pain: 2 },
    intervention: "Oral medication",
    route: "By mouth",
    timing: "Routine appointment",
    debrief:
      "There is no cure, so everything here is about slowing the decline — and controlling blood pressure is the single most effective lever available. That is why a diagnosis made in someone who feels entirely well still changes their treatment. The conversation that follows is genetic: a dominant condition means each of this patient's children has a one in two chance.",
  },

  "2026-09-09": {
    patient:
      "7-year-old, dry every day, who has never had a consistently dry night. A parent did the same at that age. Sleeps very deeply. Normal examination, normal urine test. Working diagnosis: primary nocturnal enuresis.",
    vitals: { heartRate: 88, bloodPressure: "100/62", respRate: 18, spo2: 99, tempC: 36.8, pain: 0 },
    intervention: "Device or physical measure",
    route: "Applied or worn",
    timing: "Routine appointment",
    alsoReasonable: { intervention: ["Watchful waiting"], route: ["Nothing administered"] },
    debrief:
      "An enuresis alarm, which wakes the child at the first drop and gradually trains the connection between a full bladder and waking. It is the treatment with the best lasting results, and it needs a family with the patience for several weeks of broken sleep. The thing that does not work and does active harm is punishment — this is a delay in development, not a behaviour.",
  },

  "2026-09-16": {
    patient:
      "Newborn examined at the routine check: the left side of the scrotum is empty and no testis is palpable in the groin. Born at 34 weeks. Otherwise entirely well. Working diagnosis: undescended testicle.",
    vitals: { heartRate: 142, bloodPressure: "74/46", respRate: 44, spo2: 98, tempC: 36.9, pain: 0 },
    intervention: "Watchful waiting",
    route: "Nothing administered",
    timing: "Routine appointment",
    alsoReasonable: { intervention: ["Surgery or procedure"], route: ["Operating theatre"] },
    debrief:
      "Watch and review, because many descend on their own in the first months, and prematurity makes that more likely. If it has not happened by the agreed point, surgery brings it down — partly because the testis needs to be slightly cooler than body temperature to work later, and partly because one left undescended carries a higher long-term cancer risk and cannot be examined where it is.",
  },

  "2026-09-23": {
    patient:
      "29-year-old whose CT scan for abdominal pain after a fall incidentally shows both kidneys fused at their lower poles. No urinary symptoms ever. Kidney function normal. Working diagnosis: horseshoe kidney.",
    vitals: { heartRate: 76, bloodPressure: "122/74", respRate: 14, spo2: 99, tempC: 36.7, pain: 3 },
    intervention: "Watchful waiting",
    route: "Nothing administered",
    timing: "Routine appointment",
    debrief:
      "Nothing needs doing. It works perfectly well, and most people who have one never find out. The only reason to record it at all is that the unusual shape drains less freely, so stones and infections are somewhat more common over a lifetime, and any future surgeon in that area needs to know the anatomy is not where they expect it.",
  },

  "2026-09-30": {
    patient:
      "3-year-old whose parent felt a firm lump in the abdomen during a bath. The child is eating, playing and entirely well. Blood pressure is higher than expected for age. The lump does not cross the midline. Working diagnosis: Wilms' tumour.",
    vitals: { heartRate: 112, bloodPressure: "118/74", respRate: 24, spo2: 99, tempC: 36.8, pain: 0 },
    intervention: "Emergency assessment",
    route: "Nothing administered",
    timing: "Same day",
    alsoReasonable: { intervention: ["Surgery or procedure"], route: ["Operating theatre"] },
    debrief:
      "Urgent imaging and referral to a specialist children's cancer centre — not an operation today. Treatment is planned by a team, and one specific instruction matters from the moment it is suspected: the abdomen is handled as little as possible, because pressing on the tumour risks rupturing it. Outcomes here are among the best in all of oncology, and that is the result of decades of international trials rather than any single breakthrough.",
  },

  // ── Thu · Autoimmune/Inflammatory ───────────────────────────────────────
  "2026-09-03": {
    patient:
      "27-year-old with known lupus, now with swollen ankles and eyelids, foaming urine, and blood tests showing declining kidney function. Rash across the cheeks worse after a sunny weekend. Working diagnosis: lupus nephritis.",
    vitals: { heartRate: 88, bloodPressure: "158/98", respRate: 16, spo2: 98, tempC: 37.1, pain: 2 },
    intervention: "Surgery or procedure",
    route: "Operating theatre",
    timing: "Within a week",
    alsoReasonable: { intervention: ["Injection or drip"], route: ["Into a vein"] },
    debrief:
      "A kidney biopsy comes first, which surprises people — but lupus can damage the kidney in several distinct patterns that are treated very differently, and the tissue is the only way to tell which one this is. Treatment then suppresses the immune system. Guessing without the biopsy risks either under-treating aggressive disease or giving powerful drugs to someone who does not need them.",
  },

  "2026-09-10": {
    patient:
      "23-year-old whose urine turned visibly brown yesterday, within a day of a sore throat. It has happened twice before with colds. Otherwise entirely well. Blood pressure normal, kidney function normal. Working diagnosis: IgA nephropathy.",
    vitals: { heartRate: 70, bloodPressure: "124/76", respRate: 14, spo2: 99, tempC: 37.2, pain: 0 },
    intervention: "Watchful waiting",
    route: "Nothing administered",
    timing: "Routine appointment",
    debrief:
      "Monitoring, not treatment — many people with this have a mild course over decades and need nothing but regular blood pressure and urine checks. Treating everyone would expose a majority to immune suppression for a disease that was never going to harm them. What triggers active treatment is protein appearing in the urine or function starting to decline, which is exactly what the monitoring is watching for.",
  },

  "2026-09-17": {
    patient:
      "38-year-old with eighteen months of pelvic pain and passing urine up to thirty times a day. Pain builds as the bladder fills and eases briefly on emptying. Repeated urine cultures all negative. Working diagnosis: interstitial cystitis.",
    vitals: { heartRate: 80, bloodPressure: "128/78", respRate: 15, spo2: 99, tempC: 36.7, pain: 6 },
    intervention: "Therapy and rehabilitation",
    route: "Hands-on therapy",
    timing: "Routine appointment",
    alsoReasonable: { intervention: ["Oral medication"], route: ["By mouth", "Into the bladder"] },
    debrief:
      "Bladder training, pelvic floor physiotherapy and identifying dietary triggers come before medication, and work better than people expect for a condition that has usually been dismissed for years. What matters as much as the plan is being believed: repeated negative cultures are the diagnosis, not evidence that nothing is wrong. Further courses of antibiotics are the common wrong turn here.",
  },

  "2026-09-24": {
    patient:
      "19-year-old with two weeks of puffy eyes in the morning and ankles swollen by evening, four kilograms of weight gain, and heavily foaming urine. Blood tests show very low blood protein. Working diagnosis: nephrotic syndrome.",
    vitals: { heartRate: 86, bloodPressure: "134/84", respRate: 16, spo2: 98, tempC: 36.8, pain: 1 },
    intervention: "Oral medication",
    route: "By mouth",
    timing: "Same day",
    alsoReasonable: { intervention: ["Surgery or procedure"], route: ["Operating theatre"] },
    debrief:
      "Steroids, and in a young person they are often started before a biopsy because the most likely cause at that age usually responds to them. In adults the causes differ enough that tissue is usually taken first. The other half of the management is less obvious: losing protein in the urine also means losing the ones that prevent clotting, so this patient is at raised risk of thrombosis.",
  },

  // ── Fri · Acute/Traumatic ───────────────────────────────────────────────
  "2026-09-04": {
    patient:
      "42-year-old with sudden severe left flank pain coming in waves, radiating to the groin, with nausea and visible blood in the urine. Cannot stay still. No fever. CT shows a small stone in the ureter. Working diagnosis: renal colic.",
    vitals: { heartRate: 102, bloodPressure: "148/88", respRate: 20, spo2: 98, tempC: 36.9, pain: 9 },
    intervention: "Oral medication",
    route: "By mouth",
    timing: "Same day",
    alsoReasonable: { timing: ["Within a week"] },
    debrief:
      "Strong pain relief and fluids, and most small stones pass on their own within a few weeks. The reason the temperature on this monitor matters so much is that a fever alongside a blocking stone means infection trapped behind an obstruction — that is a surgical emergency needing urgent drainage, not a stone to be waited out. Here, 36.9 degrees is what makes watchful management safe.",
  },

  "2026-09-11": {
    patient:
      "71-year-old admitted three days ago with severe gastroenteritis, now passing very little urine. Blood tests show rapidly rising waste products. Dry mucous membranes. Takes several blood-pressure medications. Working diagnosis: acute kidney injury.",
    vitals: { heartRate: 108, bloodPressure: "92/56", respRate: 20, spo2: 96, tempC: 37.0, pain: 1 },
    intervention: "Injection or drip",
    route: "Into a vein",
    timing: "Immediately — emergency",
    debrief:
      "Fluids into a vein, and a review of every medication he is on — several common blood-pressure drugs reduce kidney blood flow further in exactly this situation and are paused. The crucial difference from chronic kidney disease is that this is often fully reversible if the cause is corrected quickly, which is the whole reason it is treated with urgency rather than monitored.",
  },

  "2026-09-18": {
    patient:
      "76-year-old man, unable to pass urine for twelve hours despite a desperate urge, with severe lower abdominal pain. A firm distended bladder is palpable above the pubic bone. Long history of a poor stream. Working diagnosis: acute urinary retention.",
    vitals: { heartRate: 104, bloodPressure: "168/92", respRate: 20, spo2: 97, tempC: 36.8, pain: 9 },
    intervention: "Catheter or drainage",
    route: "Into the bladder",
    timing: "Immediately — emergency",
    debrief:
      "A catheter, and the relief is immediate and dramatic. This is an emergency for two reasons: the pain, and the fact that pressure backs up toward the kidneys and damages them if it is left. The cause is then addressed — usually an enlarged prostate, sometimes tipped over the edge by constipation, alcohol or a new medication.",
  },

  "2026-09-25": {
    patient:
      "15-year-old woken at 3am by sudden severe pain in the left side of the scrotum, with vomiting. The left testis sits higher than the right. No fever, no urinary symptoms. Four hours since onset. Working diagnosis: testicular torsion.",
    vitals: { heartRate: 112, bloodPressure: "134/78", respRate: 22, spo2: 99, tempC: 36.7, pain: 10 },
    intervention: "Surgery or procedure",
    route: "Operating theatre",
    timing: "Immediately — emergency",
    debrief:
      "Straight to theatre — and notably, without waiting for an ultrasound if the picture is clear, because the scan costs time and time is testicle. Salvage rates are very high within the first several hours and fall steeply after that. The surgeon fixes the other side at the same operation, because whatever anatomical quirk allowed this one to twist is usually present on both.",
  },

  // ── Mon · Degenerative/Chronic ──────────────────────────────────────────
  "2026-09-07": {
    patient:
      "64-year-old with type 2 diabetes and hypertension for fifteen years. Routine blood test shows reduced kidney function, stable over two previous checks. Ankles puffy by evening, tired for months. Mild anaemia. Working diagnosis: chronic kidney disease.",
    vitals: { heartRate: 76, bloodPressure: "154/90", respRate: 15, spo2: 97, tempC: 36.6, pain: 0 },
    intervention: "Oral medication",
    route: "By mouth",
    timing: "Routine appointment",
    debrief:
      "Blood pressure control and medication that specifically protects the kidney do more here than anything else — the damage already done will not reverse, but the slope of decline can be changed substantially. The anaemia is not incidental: failing kidneys stop making the hormone that drives red cell production, and treating it improves how someone actually feels.",
  },

  "2026-09-14": {
    patient:
      "67-year-old man getting up three times a night, with a weak stream that takes a while to start and a sense of incomplete emptying. No pain, no blood in the urine. Prostate smoothly enlarged on examination. Working diagnosis: benign prostatic hyperplasia.",
    vitals: { heartRate: 70, bloodPressure: "138/82", respRate: 14, spo2: 98, tempC: 36.7, pain: 0 },
    intervention: "Oral medication",
    route: "By mouth",
    timing: "Routine appointment",
    alsoReasonable: { intervention: ["Watchful waiting"], route: ["Nothing administered"] },
    debrief:
      "Medication that relaxes the gland, or shrinks it, depending on size — and mild symptoms are reasonably managed with nothing at all beyond monitoring and cutting evening fluids. The word benign is doing real work: this does not become cancer. The two can coexist and produce identical symptoms, which is why assessment covers both rather than assuming.",
  },

  "2026-09-21": {
    patient:
      "52-year-old woman who leaks urine when she coughs, laughs or runs. Began after her second child, worse since menopause. She has stopped running because of it and has never mentioned it to a doctor. Examination otherwise normal. Working diagnosis: stress urinary incontinence.",
    vitals: { heartRate: 72, bloodPressure: "126/78", respRate: 14, spo2: 99, tempC: 36.7, pain: 0 },
    intervention: "Therapy and rehabilitation",
    route: "Hands-on therapy",
    timing: "Routine appointment",
    debrief:
      "Supervised pelvic floor training is first-line and works for a large share of people who stick with it — surgery is not the starting point. The detail worth sitting with is that she has never raised it. This is extremely common, substantially treatable, and goes unreported for years out of embarrassment, which means the most useful thing a clinician can do is ask.",
  },

  "2026-09-28": {
    patient:
      "69-year-old man with no urinary symptoms at all, referred after a raised PSA on a test requested because his father had prostate cancer. Biopsy confirms low-grade disease confined to the gland. Working diagnosis: low-risk prostate cancer.",
    vitals: { heartRate: 68, bloodPressure: "132/78", respRate: 14, spo2: 98, tempC: 36.6, pain: 0 },
    intervention: "Watchful waiting",
    route: "Nothing administered",
    timing: "Routine appointment",
    debrief:
      "Active surveillance — regular PSA, examination and repeat imaging or biopsy, with treatment held in reserve. This is the case that most often surprises people: a confirmed cancer, deliberately not treated. Many prostate cancers grow so slowly they would never have caused symptoms in a man's lifetime, while surgery and radiotherapy carry real risks to continence and sexual function. Monitoring is not doing nothing; it is declining to cause harm that the disease may never have caused.",
  },
};

export default september2026Lab;
