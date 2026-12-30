// src/data/months/2027-01.ts
// ─────────────────────────────────────────────────────────────────────────────
// JANUARY 2027 · 🧠 The Brain & Mind
//
// Jan 1 2027 is a Friday. 21 diagnose days, 10 wellness/research.
// Mon ×4 · Tue ×4 · Wed ×4 · Thu ×4 · Fri ×5 · weekends ×10
//
// ── A DESIGN DECISION THAT NEEDS SIGN-OFF ───────────────────────────────────
// This month is "Brain & Mind", but every DIAGNOSE day here is neurology. No
// mental health condition is the answer to a guessing game.
//
// Reasoning: "guess the eye infection from five clues" and "guess the mental
// illness from five clues" are not the same act. The clues would be someone's
// lived experience served as a riddle, and a player living with that condition
// is the person least likely to enjoy solving it. AUTHORING.md §2.1 already
// keeps suicide, self-harm and eating disorders off diagnose days; this applies
// the same reasoning one step wider.
//
// Mental health is still in the month — it sits in the Saturday/Sunday slots,
// where the framing is informational and supportive rather than a puzzle.
// Seasonal Affective Disorder (CANONICAL: January) is handled that way on
// Jan 23. If you'd rather these ran as diagnose days, say so and I'll move them.
//
// ── CANONICAL.md ────────────────────────────────────────────────────────────
// January owns: Multiple Sclerosis, Myasthenia Gravis, Seasonal Affective
// Disorder. January does NOT own: Sciatica (July), Inclusion Body Myositis
// (July), Hepatic Encephalopathy (December), Shingles (October — January may
// cover postherpetic neuralgia separately as a distinct pain diagnosis).
//
// ⚠️ Verification flags are marked // VERIFY. Mechanism statements are
// low-risk; every superlative, number and "usually" is flagged. See
// AUTHORING.md §6.1.
// ─────────────────────────────────────────────────────────────────────────────

import type { MonthData } from "../types";

export const january2027: MonthData = {
  id: "2027-01",
  theme: {
    name: "The Brain & Mind",
    emoji: "🧠",
    reason:
      "The year opens on the organ that runs everything else — and on winter, when the brain's relationship with light and sleep is hardest to ignore.",
  },
  days: {
    // ── Fri Jan 1 · Acute/Traumatic ──────────────────────────────────────────
    "2027-01-01": {
      mode: "diagnose",
      curriculumYear: 2026,
      title: "Stroke",
      accepts: ["stroke", "cva", "cerebrovascular accident", "brain attack", "ischemic stroke", "ischaemic stroke"],
      symptoms: [
        "It began suddenly, in the middle of an ordinary afternoon",
        "One side of the body stopped doing what it was told",
        "The face is drooping on that same side",
        "Speech came out slurred, then stopped making sense",
        "Part of the brain has been cut off from its blood supply — and every minute without it costs tissue that doesn't come back",
      ],
      narrative:
        "A stroke happens when blood supply to part of the [BLANK] is interrupted. Deprived of [BLANK], brain cells start dying within minutes, which is why clinicians say time is brain. Most strokes are ischaemic — a [BLANK] blocking an artery — while a smaller share are haemorrhagic, caused by bleeding instead. The sudden one-sided weakness, facial droop and slurred speech are the signs taught as [BLANK]. The single most useful thing a bystander can do is call for an ambulance [BLANK], because the treatments that help most have to start early.",
      blanks: ["brain", "oxygen", "clot", "FAST", "immediately"],
      wordBank: ["brain", "oxygen", "clot", "FAST", "immediately", "heart", "nutrients", "tomorrow"],
    },

    // ── Sat Jan 2 · Wellness ─────────────────────────────────────────────────
    "2027-01-02": {
      mode: "wellness",
      curriculumYear: 2026,
      title: "Spotting a Stroke",
      accepts: [],
      symptoms: [
        "Stroke symptoms arrive all at once, not gradually",
        "Face, arm and speech are the three things to check first",
        "Adding balance and vision catches more strokes, but is harder to remember",
        "Symptoms that disappear on their own are still an emergency",
        "You call an ambulance — you never drive yourself",
      ],
      // VERIFIED 2026-12-26: American Stroke Association uses F.A.S.T. (Face,
      // Arm, Speech, Time). BE-FAST adds Balance and Eye to catch posterior
      // circulation strokes, ~20% of ischaemic strokes. A comparison study found
      // both prompted 911 calls equally well, but recall of face/arm/speech was
      // BETTER with the shorter acronym — extra letters hurt recall. That study
      // was a preliminary abstract, not peer-reviewed; the wording below is
      // hedged accordingly. Deliberately states NO treatment time window — a
      // bystander should be calling, not doing clock arithmetic.
      narrative:
        "The best-known checklist is F.A.S.T. — Face drooping, Arm weakness, Speech difficulty, Time to call. Some hospitals teach BE-FAST instead, adding [BLANK] and Eye to catch strokes at the back of the brain, which make up roughly a fifth of the total. Research comparing the two found both prompted people to call for help equally well, but that face, arm and speech were recalled [BLANK] with the shorter version — the extra letters seem to cost more than they add. Two things matter more than which acronym you use: symptoms that [BLANK] on their own still need emergency assessment, and you call an ambulance rather than [BLANK], because assessment and treatment can begin [BLANK].",
      blanks: ["Balance", "better", "vanish", "driving", "sooner"],
      wordBank: ["Balance", "better", "vanish", "driving", "sooner", "Breathing", "worse", "later"],
    },

    // ── Sun Jan 3 · Research ─────────────────────────────────────────────────
    "2027-01-03": {
      mode: "wellness",
      curriculumYear: 2026,
      title: "Deep Brain Stimulation",
      accepts: [],
      symptoms: [
        "Electrodes are placed deep inside the brain and left there",
        "A battery pack sits under the collarbone, like a pacemaker",
        "It doesn't repair anything — it interrupts a faulty signal",
        "The settings are adjusted from outside, over months",
        "Patients are often awake during part of the operation",
      ],
      // VERIFY: awake surgery is common but not universal; DBS indications
      narrative:
        "Deep brain stimulation places thin electrodes into specific structures deep inside the brain, wired to a battery pack implanted below the [BLANK]. It is best established in Parkinson's disease, where steady electrical pulses quiet the abnormal signalling that produces [BLANK] and stiffness. Crucially it does not [BLANK] the underlying disease — it interrupts a faulty pattern, which is why symptoms return if the device is switched off. Patients are often kept [BLANK] for part of the operation so the surgical team can watch symptoms change as the electrode is positioned. Settings are then tuned from outside the body over [BLANK].",
      blanks: ["collarbone", "tremor", "cure", "awake", "months"],
      wordBank: ["collarbone", "tremor", "cure", "awake", "months", "kneecap", "fever", "minutes"],
    },

    // ── Mon Jan 4 · Degenerative/Chronic ─────────────────────────────────────
    "2027-01-04": {
      mode: "diagnose",
      curriculumYear: 2026,
      title: "Alzheimer's Disease",
      accepts: ["alzheimers", "alzheimer's", "alzheimers disease", "alzheimer's disease", "dementia"],
      symptoms: [
        "A family has been quietly worried for about a year",
        "The same question gets asked three times in an afternoon",
        "Conversations from forty years ago are perfectly clear",
        "Familiar routes home have started to go wrong",
        "It is recent memory that goes first, while old memories stay intact — and the change is slow enough that families often date it to the wrong year",
      ],
      // VERIFY: amyloid/tau as hallmark pathology; hippocampus as early site;
      // proportion of dementia cases attributable to Alzheimer's
      narrative:
        "Alzheimer's disease is the most common cause of [BLANK], the umbrella term for a lasting decline in thinking and memory. Two abnormal proteins accumulate in the brain — amyloid forming plaques between cells and tau forming tangles [BLANK] them. Damage begins in the [BLANK], the structure that files new memories, which is why recent events vanish while childhood ones remain. Progression is gradual, so families often realise in hindsight that it started [BLANK] than they thought. Current treatments can modestly affect symptoms or progression, but none [BLANK] the disease.",
      blanks: ["dementia", "inside", "hippocampus", "earlier", "reverses"],
      wordBank: ["dementia", "inside", "hippocampus", "earlier", "reverses", "delirium", "outside", "later"],
    },

    // ── Tue Jan 5 · Infectious ───────────────────────────────────────────────
    "2027-01-05": {
      mode: "diagnose",
      curriculumYear: 2026,
      title: "Meningitis",
      accepts: ["meningitis", "bacterial meningitis", "meningococcal", "viral meningitis"],
      symptoms: [
        "A university student, unwell since this morning",
        "A severe headache and a high fever",
        "Bright light is genuinely painful to look at",
        "The neck is stiff enough that lowering the chin to the chest is impossible",
        "The protective layers wrapped around the brain and cord are inflamed — and the bacterial form can go from mild to critical within hours",
      ],
      // VERIFIED 2026-12-30 — no content change needed, and the critical
      // safety framing is already correct.
      //   - The glass/tumbler test: the text calls a non-blanching rash "a late
      //     and serious sign" whose absence "proves nothing". That is the whole
      //     point. The common public-health failure is treating a negative
      //     glass test as reassurance. NEVER soften this clause, never move the
      //     rash earlier in the picture, and never present the test as a
      //     rule-out. If the blank word "nothing" is ever changed, this entry
      //     has to be re-reviewed from scratch.
      //   - Viral more common and usually self-limiting, bacterial far less
      //     common and a medical emergency with deterioration over hours: both
      //     stand. No case-fatality or incidence figure is claimed — keep it so.
      //   - "Several of the bacteria responsible are now covered by routine
      //     vaccination" is deliberately generic (Hib, pneumococcal,
      //     meningococcal). Schedules differ by country and change; do not name
      //     specific groups, ages or schedules here.
      narrative:
        "Meningitis is inflammation of the [BLANK] — the protective membranes wrapping the brain and spinal cord. Viral forms are more common and usually settle on their own; bacterial forms are far less common and are a medical [BLANK], because deterioration can be measured in hours rather than days. The combination of headache, fever, stiff neck and dislike of bright [BLANK] is the classic picture, though not everyone shows all of it. A rash that does not fade when a glass is pressed against it is a late and serious sign — its absence proves [BLANK]. Several of the bacteria responsible are now covered by routine [BLANK].",
      blanks: ["meninges", "emergency", "light", "nothing", "vaccination"],
      wordBank: ["meninges", "emergency", "light", "nothing", "vaccination", "cortex", "nuisance", "sound"],
    },

    // ── Wed Jan 6 · Genetic/Congenital ───────────────────────────────────────
    "2027-01-06": {
      mode: "diagnose",
      curriculumYear: 2026,
      title: "Huntington's Disease",
      accepts: ["huntingtons", "huntington's", "huntingtons disease", "huntington's disease", "huntingtons chorea"],
      symptoms: [
        "A parent died of the same illness, in their fifties",
        "Symptoms began in their late thirties, not in childhood",
        "Mood and judgment changed before anything physical did",
        "Fidgety, restless movements they can't suppress or explain",
        "Each child of an affected parent has a one-in-two chance, and a test can tell you decades before anything begins",
      ],
      // VERIFY: CAG repeat expansion; anticipation; typical age of onset range
      narrative:
        "Huntington's disease is caused by a single faulty gene carrying too many repeats of a short DNA sequence. It is inherited in a [BLANK] pattern, so one copy is enough and each child of an affected parent has a one in [BLANK] chance of inheriting it. The gene damages a deep brain region controlling movement, producing the restless involuntary movements called [BLANK], alongside changes in mood, judgment and memory. Symptoms typically begin in [BLANK] life rather than childhood. Because a genetic test can confirm it long before symptoms appear, deciding whether to be tested at all is one of the hardest choices in [BLANK] medicine.",
      blanks: ["dominant", "two", "chorea", "mid", "predictive"],
      wordBank: ["dominant", "two", "chorea", "mid", "predictive", "recessive", "ten", "tremor"],
    },

    // ── Thu Jan 7 · Autoimmune/Inflammatory ──────────────────────────────────
    "2027-01-07": {
      mode: "diagnose",
      curriculumYear: 2026,
      title: "Multiple Sclerosis",
      accepts: ["ms", "multiple sclerosis", "relapsing remitting ms"],
      symptoms: [
        "A woman in her early thirties, previously well",
        "Numbness in one hand that lasted three weeks, then went",
        "Months later, blurred vision in one eye with pain on moving it",
        "A crushing fatigue that doesn't match how much she's done",
        "The immune system is stripping insulation off nerve fibres, in different places at different times — symptoms come and go, and rarely twice in the same spot",
      ],
      // VERIFY: female predominance ratio; latitude gradient; proportion
      // relapsing-remitting at onset
      narrative:
        "In multiple sclerosis the immune system attacks [BLANK], the fatty insulation around nerve fibres in the brain and spinal cord. Stripped of it, signals slow or fail, and the symptom depends entirely on [BLANK] the damage happens — vision in one attack, sensation or balance in the next. Most people begin with a relapsing pattern, where symptoms flare and then substantially [BLANK] over weeks. Inflammation of the nerve to the eye, called optic [BLANK], is a common first episode. It is diagnosed by showing damage separated in both place and [BLANK], which is why a single episode is rarely enough to confirm it.",
      blanks: ["myelin", "where", "recover", "neuritis", "time"],
      wordBank: ["myelin", "where", "recover", "neuritis", "time", "collagen", "when", "worsen"],
    },

    // ── Fri Jan 8 · Acute/Traumatic ──────────────────────────────────────────
    "2027-01-08": {
      mode: "diagnose",
      curriculumYear: 2026,
      title: "Concussion",
      accepts: ["concussion", "mild traumatic brain injury", "mtbi", "head injury"],
      symptoms: [
        "A teenager came off their bike yesterday afternoon",
        "They never lost consciousness at any point",
        "A dull headache, and everything feels slightly foggy",
        "Bright screens and noisy rooms are unbearable today",
        "The scan was completely normal — because the injury is to how the brain is working, not to its structure",
      ],
      // VERIFIED 2026-12-30 — no content change needed.
      //   - "Most people do not lose consciousness": deliberately unquantified.
      //     Loss of consciousness occurs in a minority of concussions; the text
      //     claims only "most", which is safe. Do not add a percentage.
      //   - Staged return and "short rest rather than complete inactivity"
      //     match the 6th International Consensus (Amsterdam 2022, BJSM 2023),
      //     which moved care away from strict rest toward early light activity.
      //   - "Returning to contact sport before symptoms resolve" is correct:
      //     the early non-contact steps are symptom-limited, but full-contact
      //     practice and return to sport require symptom resolution.
      //     See the 2027-01-16 entry for the full six-step strategy.
      //   - Second impact syndrome: rarity is not claimed here. Leave it that way.
      narrative:
        "A concussion is a brain injury caused by a blow or jolt that makes the brain move rapidly inside the skull. The damage is [BLANK] rather than structural, which is why a CT scan is typically [BLANK] and is not what makes the diagnosis. Most people do not lose [BLANK] at all, and the absence of it means nothing. Symptoms include headache, fogginess, sensitivity to light and noise, and disrupted sleep. Recovery is helped by a short rest followed by a gradual, staged return to activity rather than complete [BLANK] — and returning to contact sport before symptoms resolve is the specific thing to [BLANK].",
      blanks: ["functional", "normal", "consciousness", "inactivity", "avoid"],
      wordBank: ["functional", "normal", "consciousness", "inactivity", "avoid", "structural", "abnormal", "encourage"],
    },

    // ── Sat Jan 9 · Wellness ─────────────────────────────────────────────────
    "2027-01-09": {
      mode: "wellness",
      curriculumYear: 2026,
      title: "Sleep and the Brain",
      accepts: [],
      symptoms: [
        "Sleep isn't the brain switching off — it's the brain doing a different job",
        "Memory from the day gets filed overnight",
        "Catching up at the weekend doesn't fully undo the debt",
        "Light in the evening pushes your body clock later",
        "Alcohol makes you fall asleep faster and sleep worse",
      ],
      // VERIFY: memory consolidation during sleep stages; weekend recovery sleep
      // evidence; alcohol and REM suppression
      narrative:
        "Sleep is not the brain shutting down. During it, the day's experiences are replayed and moved into longer-term storage, a process called [BLANK]. Sleep runs in repeating cycles through lighter stages, deep slow-wave sleep and [BLANK] sleep, and losing one stage is not the same as losing another. Timing is set by a body clock that takes its main cue from [BLANK], which is why evening screens and dark winter mornings both push it around. Sleeping late at weekends helps, but does not fully [BLANK] the week's shortfall. Alcohol is the classic false friend: it shortens the time taken to fall asleep while making the night's sleep measurably [BLANK].",
      blanks: ["consolidation", "REM", "light", "repay", "worse"],
      wordBank: ["consolidation", "REM", "light", "repay", "worse", "digestion", "deep", "better"],
    },

    // ── Sun Jan 10 · Research ────────────────────────────────────────────────
    "2027-01-10": {
      mode: "wellness",
      curriculumYear: 2026,
      title: "The Blood-Brain Barrier",
      accepts: [],
      symptoms: [
        "The brain has its own border control, and it's strict",
        "It's the reason most promising brain drugs never work",
        "Caffeine and alcohol get through easily; most antibiotics don't",
        "Researchers now use focused ultrasound to open it briefly",
        "It protects the brain and frustrates everyone trying to treat it",
      ],
      // VERIFY: proportion of small-molecule drugs that cross; current status of
      // focused ultrasound trials — this field moves, recheck before shipping
      narrative:
        "The blood-brain barrier is a tightly sealed lining in the brain's blood vessels that controls what can leave the bloodstream and reach brain [BLANK]. Small, fatty molecules such as caffeine and alcohol cross it easily; most large molecules and a great many [BLANK] cannot. That selectivity protects the brain from toxins and infection, and it is simultaneously the single biggest obstacle in developing treatments for brain [BLANK] — a drug that works perfectly in a dish is useless if it cannot get [BLANK]. Approaches under investigation include nutrient-transport trickery and focused [BLANK], which opens the barrier briefly and reversibly at a chosen spot.",
      blanks: ["tissue", "antibiotics", "disease", "in", "ultrasound"],
      wordBank: ["tissue", "antibiotics", "disease", "in", "ultrasound", "bone", "vitamins", "out"],
    },

    // ── Mon Jan 11 · Degenerative/Chronic ────────────────────────────────────
    "2027-01-11": {
      mode: "diagnose",
      curriculumYear: 2026,
      title: "Parkinson's Disease",
      accepts: ["parkinsons", "parkinson's", "parkinsons disease", "parkinson's disease"],
      symptoms: [
        "A man in his late sixties, noticed first by his wife",
        "His handwriting has shrunk over the past two years",
        "He has stopped swinging one arm when he walks",
        "A trembling in one hand that stops when he reaches for something",
        "A small cluster of cells making one chemical messenger is dying off — and the tremor is at its most obvious when the hand is doing nothing at all",
      ],
      // VERIFY: dopamine neuron loss before symptom onset; prevalence of rest
      // tremor at presentation (a substantial minority never have tremor)
      narrative:
        "Parkinson's disease develops as cells in a small midbrain region die, cutting the supply of the chemical messenger [BLANK], which the brain uses to make movement smooth and automatic. A large share of those cells are already lost before the first symptom [BLANK]. The classic features are slowness, stiffness, and a tremor that is most obvious at [BLANK] and settles when the hand is given a job — the reverse of most tremors. Early signs are often non-movement ones: a reduced sense of [BLANK], disrupted sleep, and constipation years beforehand. Treatment replaces or mimics the missing messenger, which manages symptoms well but does not stop the underlying [BLANK].",
      blanks: ["dopamine", "appears", "rest", "smell", "loss"],
      wordBank: ["dopamine", "appears", "rest", "smell", "loss", "insulin", "vanishes", "motion"],
    },

    // ── Tue Jan 12 · Infectious ──────────────────────────────────────────────
    "2027-01-12": {
      mode: "diagnose",
      curriculumYear: 2027,
      title: "Encephalitis",
      accepts: ["encephalitis", "brain inflammation", "viral encephalitis"],
      symptoms: [
        "Admitted with a fever and headache two days ago",
        "Since then they have become confused and hard to rouse",
        "They had a seizure this morning, their first ever",
        "Their personality seems altered in a way relatives can't describe",
        "The inflammation is in the brain tissue itself rather than its coverings — which is why thinking and behaviour change, not just the neck",
      ],
      // VERIFY: HSV as leading identified viral cause; proportion with no cause
      // identified; urgency of empirical aciclovir
      narrative:
        "Encephalitis is inflammation of the brain [BLANK] itself. That is the distinction from meningitis, which inflames the membranes around it — and it is why the symptoms are different: altered thinking, personality change, [BLANK] and reduced consciousness rather than simply headache and a stiff neck. In practice the two overlap and can occur [BLANK]. Many cases are viral, with herpes simplex the most important treatable cause, and in a substantial share no organism is ever [BLANK]. Because treatment is time-critical, antiviral medication is often started before test results return, and stopped if the cause turns out to be [BLANK].",
      blanks: ["tissue", "seizures", "together", "identified", "something"],
      wordBank: ["tissue", "seizures", "together", "identified", "something", "lining", "rashes", "separately"],
    },

    // ── Wed Jan 13 · Genetic/Congenital ──────────────────────────────────────
    "2027-01-13": {
      mode: "diagnose",
      curriculumYear: 2026,
      title: "Cerebral Palsy",
      accepts: ["cerebral palsy", "cp", "spastic diplegia"],
      symptoms: [
        "Noticed in the first two years, when milestones came late",
        "One side of the body is stiffer and less willing than the other",
        "Muscles are tight rather than weak, with exaggerated reflexes",
        "The condition itself has not worsened in fifteen years",
        "The brain injury happened once, very early, and never recurred — but a growing body keeps changing how it shows up",
      ],
      // VERIFY: timing of injury (before/during/shortly after birth); prematurity
      // association; non-progressive nature and the contracture caveat
      narrative:
        "Cerebral palsy is a group of lifelong conditions affecting movement and posture, caused by injury to the developing brain before, during, or shortly after [BLANK]. Prematurity is a major risk factor. The defining feature is that the brain injury is [BLANK] — it happened once and does not progress — although its effects can change as a child grows and muscles [BLANK]. The most common form involves tight, stiff muscles, described as [BLANK]. Intelligence may be entirely unaffected, which is a point frequently and wrongly assumed otherwise. Management is lifelong and aims at function and comfort rather than [BLANK].",
      blanks: ["birth", "non-progressive", "shorten", "spasticity", "cure"],
      wordBank: ["birth", "non-progressive", "shorten", "spasticity", "cure", "puberty", "worsening", "lengthen"],
    },

    // ── Thu Jan 14 · Autoimmune/Inflammatory ─────────────────────────────────
    "2027-01-14": {
      mode: "diagnose",
      curriculumYear: 2026,
      title: "Bell's Palsy",
      accepts: ["bells palsy", "bell's palsy", "facial palsy", "facial paralysis", "bells"],
      symptoms: [
        "They woke up like this — it was completely normal last night",
        "One half of the face has gone slack",
        "That eye won't close fully, even to sleep",
        "Drinking from a cup leaks out of one corner of the mouth",
        "The forehead on that side won't wrinkle either — which is precisely what separates this from the emergency it gets mistaken for",
      ],
      // VERIFY: forehead sparing as the stroke discriminator; recovery rates;
      // steroid timing evidence
      narrative:
        "Bell's palsy is a sudden weakness of one side of the face, caused by inflammation of the [BLANK] nerve where it passes through a narrow channel in the skull. Swelling in a tunnel that cannot expand compresses the nerve. The crucial distinction is from a stroke: a stroke typically spares the [BLANK], because that part of the face receives input from both sides of the brain, while Bell's palsy affects the whole half — so an inability to [BLANK] the brow points away from stroke. Anyone with sudden facial weakness still needs urgent assessment to be sure. The affected eye may not close, so protecting it matters, and [BLANK] started early improve the odds. Most people recover substantially within [BLANK].",
      blanks: ["facial", "forehead", "wrinkle", "steroids", "months"],
      wordBank: ["facial", "forehead", "wrinkle", "steroids", "months", "optic", "chin", "antibiotics"],
    },

    // ── Fri Jan 15 · Acute/Traumatic ─────────────────────────────────────────
    "2027-01-15": {
      mode: "diagnose",
      curriculumYear: 2026,
      title: "Transient Ischaemic Attack (Mini-Stroke)",
      accepts: ["tia", "mini stroke", "mini-stroke", "ministroke", "transient ischaemic attack", "transient ischemic attack", "warning stroke"],
      symptoms: [
        "It happened yesterday and they didn't call anyone",
        "For about twenty minutes, one arm went weak and speech slurred",
        "Then it resolved completely, with nothing left behind",
        "They feel entirely well today and would rather not make a fuss",
        "Everything went back to normal — which is exactly why this is urgent rather than reassuring",
      ],
      // VERIFIED 2026-12-30 — no content change needed.
      //   - Definition: the modern definition is tissue-based (transient
      //     neurological dysfunction WITHOUT infarction), not the old
      //     "resolves within 24 hours" time rule. The narrative sidesteps this
      //     entirely — "resolve completely, usually within an hour" is an
      //     epidemiological observation, not a definitional threshold, and most
      //     TIAs do resolve within the hour. Do NOT add a 24-hour figure; that
      //     would reintroduce the superseded definition.
      //   - Early recurrence: "the risk is highest in the days immediately
      //     afterwards" is correct and deliberately unquantified. Published
      //     early-risk percentages vary widely with cohort and with whether
      //     urgent treatment was given, so a single number would be misleading.
      //   - The clinical message — urgent assessment despite feeling well — is
      //     the point of the entry and is correct. Keep "the most dangerous
      //     possible response" framing for the wait-and-see instinct.
      narrative:
        "A transient ischaemic attack produces stroke symptoms that resolve [BLANK], usually within an hour, because the blockage clears before lasting damage is done. The symptoms are identical to a stroke while they last. What makes it matter is what comes next: a TIA is a [BLANK] that a stroke may follow, and the risk is highest in the days immediately [BLANK]. That makes urgent assessment the whole point, even though the person feels completely [BLANK] by the time they are seen. The instinct to wait and see is understandable and is the most dangerous possible [BLANK].",
      blanks: ["completely", "warning", "afterwards", "well", "response"],
      wordBank: ["completely", "warning", "afterwards", "well", "response", "partially", "coincidence", "beforehand"],
    },

    // ── Sat Jan 16 · Wellness ────────────────────────────────────────────────
    "2027-01-16": {
      mode: "wellness",
      curriculumYear: 2026,
      title: "Head Injuries and Getting Back to Sport",
      accepts: [],
      symptoms: [
        "Most concussions involve no loss of consciousness at all",
        "Helmets reduce skull fractures far more than they reduce concussion",
        "Lying in a dark room until you feel perfect is no longer the advice",
        "Return happens in stages, not in one jump",
        "A mild flare that settles within an hour is allowed under current guidance",
      ],
      // VERIFIED 2026-12-30 — 6th International Consensus Statement on
      // Concussion in Sport (Amsterdam, Oct 2022; Br J Sports Med, June 2023,
      // doi:10.1136/bjsports-2023-106898).
      //   - Return-to-sport strategy is SIX steps, each a minimum of 24 hours.
      //   - Progression is "symptom limited", NOT symptom-free: an increase of
      //     no more than 2 points on a 0-10 scale, resolving within an hour, is
      //     permitted in the early non-contact steps.
      //   - Light activity is encouraged within 24-48h rather than strict rest.
      // The previous wording required each stage to pass "without symptoms
      // returning", which is the superseded symptom-free model. Do not restore
      // it, and do not reduce the strategy to four stages.
      narrative:
        "Helmets are very good at preventing skull fractures and bleeding, and much less effective against concussion, because a helmet cannot stop the brain [BLANK] inside the skull. That is why wearing a helmet is not the same as being protected from a [BLANK] injury. The advice has changed: rather than lying in a dark room until every symptom has gone, gentle activity is encouraged within a day or two, and the return to sport runs through six steps — everyday activity, light aerobic exercise, sport-specific work, non-contact drills, full-contact practice, then competition. Progression is symptom-[BLANK] rather than symptom-free, so a mild flare that settles within the hour is acceptable, while anything more means stepping [BLANK] a level. The reason for the caution is that a second impact before the first has healed carries a disproportionate [BLANK].",
      blanks: ["moving", "brain", "limited", "back", "risk"],
      wordBank: ["moving", "brain", "limited", "back", "risk", "cooling", "skin", "forward"],
    },

    // ── Sun Jan 17 · Research ────────────────────────────────────────────────
    "2027-01-17": {
      mode: "wellness",
      curriculumYear: 2026,
      title: "Brain-Computer Interfaces",
      accepts: [],
      symptoms: [
        "Electrodes read the pattern that happens when you intend to move",
        "The person doesn't move — they imagine moving",
        "Early users have typed and controlled a cursor by thought",
        "Some systems sit on the surface; others go into the tissue",
        "The hardest problem isn't reading the signal — it's reading it for years",
      ],
      // VERIFIED 2026-12-30 — safe BY CONSTRUCTION, not by being current.
      // The entry names no company, device, trial, date or participant count,
      // so there is nothing here that can go stale. The substantive claims are
      // durable ones: surface electrodes trade signal quality for lower risk,
      // penetrating electrodes read individual cells, and chronic signal
      // degradation from the tissue response around implants is the central
      // engineering problem. Those remain true regardless of who is ahead.
      // KEEP IT THAT WAY. Do not add participant numbers or trial names to
      // "freshen" it — that is precisely what would make it wrong later.
      narrative:
        "A brain-computer interface records the electrical activity produced when someone [BLANK] a movement, and translates that pattern into a command for a computer or a robotic limb. Nothing has to move for it to work, which is why it is being developed for people with paralysis. Systems that sit on the [BLANK] of the brain are safer but pick up a blurrier signal; electrodes placed into the tissue read individual cells far more precisely and carry more [BLANK]. The hardest engineering problem has turned out not to be decoding the signal but maintaining it: scar tissue gradually forms around implanted electrodes and the signal [BLANK] over time. Progress is therefore measured in carefully followed individual [BLANK] rather than in products.",
      blanks: ["intends", "surface", "risk", "degrades", "participants"],
      wordBank: ["intends", "surface", "risk", "degrades", "participants", "completes", "base", "benefit"],
    },

    // ── Mon Jan 18 · Degenerative/Chronic ────────────────────────────────────
    "2027-01-18": {
      mode: "diagnose",
      curriculumYear: 2026,
      title: "Migraine",
      accepts: ["migraine", "migraines", "migraine headache"],
      symptoms: [
        "This has been happening since she was a teenager",
        "An attack lasts most of a day and then lifts",
        "The pain is on one side and throbs with her pulse",
        "She has to lie in a dark, silent room until it passes",
        "Before it starts, she sometimes sees zigzagging light at the edge of her vision for twenty minutes",
      ],
      // VERIFY: proportion experiencing aura; female predominance; cortical
      // spreading depression as the aura mechanism
      narrative:
        "Migraine is a neurological condition, not simply a severe [BLANK]. Attacks involve throbbing pain, often one-sided, with nausea and a strong dislike of light and [BLANK], and typically last hours to days. A minority of people experience an [BLANK] beforehand — most often visual, such as zigzag lines or a blind spot spreading across the field over twenty minutes or so — which is thought to reflect a slow wave of altered activity moving across the surface of the brain. Attacks are often set off by identifiable triggers, and keeping a [BLANK] is the usual way to find them. Treatment splits into medication taken during an attack and medication taken daily to [BLANK] them.",
      blanks: ["headache", "sound", "aura", "diary", "prevent"],
      wordBank: ["headache", "sound", "aura", "diary", "prevent", "infection", "touch", "shorten"],
    },

    // ── Tue Jan 19 · Infectious ──────────────────────────────────────────────
    "2027-01-19": {
      mode: "diagnose",
      curriculumYear: 2026,
      title: "Tetanus",
      accepts: ["tetanus", "lockjaw"],
      symptoms: [
        "A deep puncture wound from gardening about a week ago",
        "The wound itself looks unremarkable",
        "The jaw has become stiff and difficult to open",
        "The muscles of the face are pulled into a fixed grimace",
        "A toxin made at the wound has travelled into the nervous system and switched off the brakes on muscle — so the spasms are uncontrollable rather than merely painful",
      ],
      // VERIFY: incubation period range; the inhibitory-neuron mechanism;
      // vaccination schedule and booster interval
      narrative:
        "Tetanus is caused by bacteria that live in soil and enter through a wound, typically a deep or dirty one that seals over and excludes [BLANK]. The bacteria themselves stay put; what spreads is a [BLANK] they release, which travels to the nervous system and blocks the signals that normally tell muscles to [BLANK]. Without those brakes, muscles contract and cannot let go — producing the jaw stiffness that gives the disease its common name, [BLANK]. It is not passed from person to person. It is also almost entirely preventable, which is why the tetanus [BLANK] and its boosters exist.",
      blanks: ["oxygen", "toxin", "relax", "lockjaw", "vaccine"],
      wordBank: ["oxygen", "toxin", "relax", "lockjaw", "vaccine", "water", "spore", "contract"],
    },

    // ── Wed Jan 20 · Genetic/Congenital ──────────────────────────────────────
    "2027-01-20": {
      mode: "diagnose",
      curriculumYear: 2026,
      title: "Spina Bifida",
      accepts: ["spina bifida", "neural tube defect", "myelomeningocele"],
      symptoms: [
        "Picked up on a routine mid-pregnancy ultrasound scan",
        "A gap in the bones of the lower back",
        "Weakness and reduced sensation in the legs below that level",
        "Bladder and bowel control are affected as well",
        "A structure that should have zipped itself shut in the first month of pregnancy left part of the cord uncovered",
      ],
      // VERIFIED 2026-12-30 — the neural tube closes by about four weeks, which
      // is genuinely often before a pregnancy is recognised, and that is the
      // whole reason pre-conception supplementation and flour fortification
      // exist. "Substantially reduces the risk" is correct and deliberately
      // unquantified: the headline ~70% comes from the MRC trial in women who
      // had already had an affected pregnancy, so it is not a figure to hand a
      // general reader as their own risk reduction. Leave it unnumbered.
      // "Many affected children also develop" hydrocephalus is the right
      // strength — it is common with myelomeningocele, not universal.
      narrative:
        "Very early in pregnancy, a flat sheet of cells rolls up and closes to form the neural [BLANK], which becomes the brain and spinal cord. Spina bifida results when part of it fails to close, leaving the cord and its coverings exposed through a gap in the [BLANK]. Effects depend on how high up the gap sits: the higher it is, the more function below it is [BLANK]. Many affected children also develop a build-up of fluid in the brain. Because closure happens in the first weeks — often before a pregnancy is recognised — taking [BLANK] acid before and during early pregnancy substantially reduces the risk, which is why some countries add it to [BLANK].",
      blanks: ["tube", "spine", "affected", "folic", "flour"],
      wordBank: ["tube", "spine", "affected", "folic", "flour", "crest", "skull", "spared"],
    },

    // ── Thu Jan 21 · Autoimmune/Inflammatory ─────────────────────────────────
    "2027-01-21": {
      mode: "diagnose",
      curriculumYear: 2027,
      title: "Myasthenia Gravis",
      accepts: ["myasthenia gravis", "myasthenia", "mg"],
      symptoms: [
        "Fine first thing in the morning, struggling by evening",
        "One eyelid droops, and by night both do",
        "Double vision that comes and goes through the day",
        "Chewing a tough meal becomes difficult halfway through",
        "The weakness is worse the more a muscle is used and recovers with rest — which is the reverse of how tiredness usually works",
      ],
      // VERIFY: acetylcholine receptor antibody positivity rate; thymus
      // association; ice pack test
      narrative:
        "Myasthenia gravis is an autoimmune disease in which antibodies block the junction where a nerve instructs a [BLANK] to contract. The signal arrives but is not fully received, so the muscle works at first and then fails — producing weakness that worsens with [BLANK] and improves with rest. The muscles controlling the eyelids and eye movements are commonly affected first, giving drooping lids and [BLANK] vision that fluctuate through the day. The gland involved in training the immune system, the [BLANK], is often abnormal and is sometimes removed as part of treatment. Medication that boosts the chemical signal at the junction can improve strength within [BLANK].",
      blanks: ["muscle", "use", "double", "thymus", "minutes"],
      wordBank: ["muscle", "use", "double", "thymus", "minutes", "bone", "rest", "blurred"],
    },

    // ── Fri Jan 22 · Acute/Traumatic ─────────────────────────────────────────
    "2027-01-22": {
      mode: "diagnose",
      curriculumYear: 2026,
      title: "Spinal Cord Injury",
      accepts: ["spinal cord injury", "sci", "paralysis", "broken back", "paraplegia", "quadriplegia", "tetraplegia"],
      symptoms: [
        "A diving accident into shallow water this afternoon",
        "They are fully awake and can describe exactly what happened",
        "Nothing below chest level can be felt or moved",
        "There is a clear line on the body above which sensation is normal",
        "The cable carrying every signal between brain and body has been damaged at one point — and everything below that point is cut off",
      ],
      // VERIFIED 2026-12-30 — immobilisation claim corrected.
      // The old wording said careless movement "can turn an incomplete injury
      // into a complete one" as settled fact. That is the 1940s rationale for
      // immobilisation, not an evidence-backed mechanism:
      //   - NAEMSP Prehospital Trauma Compendium (Prehosp Emerg Care, 2025,
      //     doi:10.1080/10903127.2025.2541258): no published data support
      //     immobilisation or spinal motion restriction as standard of care.
      //   - Cochrane and the AANS both report insufficient/no compelling
      //     evidence; reviews find no new cord injuries from normal handling.
      //   - Secondary cord injury is now modelled as vascular and inflammatory
      //     (ischaemia, oedema, excitotoxicity) starting within minutes.
      //   - Practice has moved from rigid immobilisation to selective spinal
      //     motion restriction; ATLS 2018 de-emphasised routine immobilisation.
      // The lay first-aid advice (call for help, don't move them unnecessarily)
      // is unchanged and still correct — it is the stated CAUSE that was wrong.
      // Do not swing the other way and imply movement is harmless.
      // Still no treatment protocol, and no steroid guidance.
      narrative:
        "The spinal cord carries every signal between the brain and the body, so damage to it affects everything [BLANK] the level of injury while leaving everything above it intact — which is why a clear sensory line on the body is so characteristic. An injury high in the neck can affect all four limbs and breathing; lower down, the arms are [BLANK]. Injuries are described as complete or incomplete depending on whether any function survives across the damaged segment, and incomplete injuries carry a better [BLANK]. First aid is to call for help and avoid moving the person more than necessary. That caution is long-standing, though the evidence that handling alone turns an incomplete injury into a [BLANK] one is thinner than the tradition suggests — most of the further damage comes from swelling and interrupted blood supply in the first minutes and hours. Unlike nerves elsewhere in the body, the cord does not meaningfully [BLANK] itself.",
      blanks: ["below", "spared", "outlook", "complete", "repair"],
      wordBank: ["below", "spared", "outlook", "complete", "repair", "above", "affected", "partial"],
    },

    // ── Sat Jan 23 · Wellness ────────────────────────────────────────────────
    "2027-01-23": {
      mode: "wellness",
      curriculumYear: 2026,
      title: "Winter, Light and Mood",
      accepts: [],
      symptoms: [
        "Low mood that arrives and lifts with the seasons is a recognised pattern",
        "It is more common further from the equator",
        "Morning light appears to matter more than light later in the day",
        "Light boxes are measured in lux, and brightness is the active ingredient",
        "Persistent low mood deserves a conversation with a clinician, whatever the season",
      ],
      // VERIFY: latitude gradient evidence; light box lux specification and
      // timing; relative evidence for light therapy vs other treatments
      narrative:
        "Seasonal affective disorder describes depression that follows a seasonal [BLANK], most often beginning in autumn and lifting in spring. It appears to be more common at higher [BLANK], consistent with the idea that reduced winter daylight is involved. The body clock takes its main cue from light, and shorter days shift its timing and affect the hormones governing sleep and [BLANK]. Light therapy uses a bright box, typically used in the [BLANK], with the brightness rather than the colour doing the work. It is one option among several, and anyone whose low mood is persistent or severe should talk to a [BLANK] rather than self-treating.",
      blanks: ["pattern", "latitudes", "mood", "morning", "clinician"],
      wordBank: ["pattern", "latitudes", "mood", "morning", "clinician", "schedule", "altitudes", "evening"],
    },

    // ── Sun Jan 24 · Research ────────────────────────────────────────────────
    "2027-01-24": {
      mode: "wellness",
      curriculumYear: 2026,
      title: "How the Brain Cleans Itself",
      accepts: [],
      symptoms: [
        "The brain has no lymph vessels of the usual kind",
        "A clearance system appears to run along its blood vessels",
        "It seems to work hardest during sleep",
        "Spaces between brain cells appear to widen overnight",
        "It is a young idea, and some of the details are still contested",
      ],
      // VERIFY: glymphatic clearance evidence is largely rodent-based and parts
      // remain actively debated. Keep the hedging — do not state it as settled.
      narrative:
        "Most of the body clears waste through lymph vessels, but the brain has no conventional lymph system of its own. Research over the past decade describes a clearance route running alongside [BLANK] vessels, nicknamed the glymphatic system because supporting cells called glia appear to drive it. The striking finding is that it seems to work hardest during [BLANK], when the spaces between brain cells appear to widen, letting fluid wash through more freely. That offers a possible explanation for why poor sleep is associated with the build-up of proteins involved in [BLANK] disease. Much of the evidence comes from [BLANK], and parts of the model are still actively [BLANK] — it is a promising idea rather than a settled one.",
      blanks: ["blood", "sleep", "Alzheimer's", "animals", "debated"],
      wordBank: ["blood", "sleep", "Alzheimer's", "animals", "debated", "lymph", "exercise", "settled"],
    },

    // ── Mon Jan 25 · Degenerative/Chronic ────────────────────────────────────
    "2027-01-25": {
      mode: "diagnose",
      curriculumYear: 2026,
      title: "Epilepsy",
      accepts: ["epilepsy", "seizure disorder", "seizures"],
      symptoms: [
        "This has happened more than once, months apart",
        "Each episode begins without warning and ends on its own",
        "Afterwards they are exhausted and confused for an hour",
        "During one, they stared blankly and made repetitive lip movements",
        "Bursts of disorganised electrical activity are spreading through the brain — and what it looks like depends entirely on which part is involved",
      ],
      // VERIFY: proportion with no identified cause; proportion controlled by
      // medication; the two-unprovoked-seizures definition
      narrative:
        "Epilepsy is diagnosed when someone has a lasting tendency to [BLANK] seizures — usually after two or more that were not provoked by a one-off cause such as a very low blood sugar. A seizure is a burst of excessive, synchronised electrical activity, and what it looks like depends on [BLANK] in the brain it happens. Only some involve the whole body convulsing; others involve staring, repetitive movements, or a brief sensation with no outward sign at all. In a substantial share of people no underlying [BLANK] is ever found. Most achieve good control with [BLANK]. For a bystander the priorities are to protect the head, not to restrain the person, and never to put anything in their [BLANK].",
      blanks: ["recurrent", "where", "cause", "medication", "mouth"],
      wordBank: ["recurrent", "where", "cause", "medication", "mouth", "single", "when", "surgery"],
    },

    // ── Tue Jan 26 · Infectious ──────────────────────────────────────────────
    "2027-01-26": {
      mode: "diagnose",
      curriculumYear: 2026,
      title: "Rabies",
      accepts: ["rabies", "hydrophobia"],
      symptoms: [
        "They were bitten by an animal while travelling, weeks ago",
        "The wound healed and was forgotten about",
        "Now there is fever, agitation and confusion",
        "They are terrified by the sight of water offered to drink",
        "The virus has travelled slowly up a nerve from the bite to the brain — and once it arrives, almost nobody survives",
      ],
      // VERIFIED 2026-12-30 — all three check out. Dogs account for the large
      // majority of human cases worldwide (WHO puts it as high as 99%), so
      // "the great majority" is safe and does not need a figure. Incubation is
      // typically weeks to months. It is effectively always fatal once
      // symptoms appear, and prompt wound washing plus post-exposure
      // vaccination is close to fully effective — which is why the narrative
      // must keep pivoting to that rather than ending on the fatality.
      // NOTE for Sophia, a content choice and not an error: "bats" sits in the
      // wordBank only as a distractor, which is right for the worldwide claim
      // as written. But for a mostly US audience bats are the main domestic
      // source, and bat exposures are easy to miss — US guidance treats waking
      // to a bat in the room as an exposure. Worth a future wellness day;
      // do not fix it by weakening the "worldwide … dogs" line, which is correct.
      narrative:
        "Rabies is a viral infection passed on through the bite or saliva of an infected animal; worldwide, [BLANK] are responsible for the great majority of human cases. After a bite the virus travels slowly along [BLANK] toward the brain, which is why the incubation period is typically weeks to months and the original wound is often long [BLANK]. Once symptoms begin, the disease is almost invariably [BLANK] — there is effectively no treatment at that stage. That is what makes the window before symptoms so important: thorough wound washing plus vaccination given promptly after exposure is highly [BLANK], and is the entire reason rabies remains survivable at all.",
      blanks: ["dogs", "nerves", "forgotten", "fatal", "effective"],
      wordBank: ["dogs", "nerves", "forgotten", "fatal", "effective", "bats", "vessels", "remembered"],
    },

    // ── Wed Jan 27 · Genetic/Congenital ──────────────────────────────────────
    "2027-01-27": {
      mode: "diagnose",
      curriculumYear: 2027,
      title: "Hydrocephalus",
      accepts: ["hydrocephalus", "water on the brain", "fluid on the brain"],
      symptoms: [
        "A baby whose head is growing faster than the charts expect",
        "The soft spot on top of the skull is bulging and tense",
        "They are sleepy, irritable, and feeding poorly",
        "The eyes tend to look persistently downward",
        "Fluid that should drain away is building up inside the brain's own chambers, and in an infant the skull simply expands to accommodate it",
      ],
      // VERIFY: sunsetting sign; shunt revision rates; normal CSF production and
      // turnover figures
      narrative:
        "The brain floats in cerebrospinal fluid, which is continuously made inside hollow chambers called [BLANK], circulates around the brain and cord, and is then reabsorbed. Hydrocephalus develops when that cycle is blocked or when reabsorption fails, so fluid accumulates and [BLANK] rises. In infants the skull bones have not yet fused, so the head [BLANK] instead — which is why head circumference is measured at every check. In older children and adults the skull cannot give, so symptoms are headache, vomiting and drowsiness. Treatment usually means inserting a [BLANK], a thin tube diverting fluid to the abdomen where it can be absorbed. These are effective but can block or become infected, so they need lifelong [BLANK].",
      blanks: ["ventricles", "pressure", "enlarges", "shunt", "monitoring"],
      wordBank: ["ventricles", "pressure", "enlarges", "shunt", "monitoring", "sinuses", "temperature", "shrinks"],
    },

    // ── Thu Jan 28 · Autoimmune/Inflammatory ─────────────────────────────────
    "2027-01-28": {
      mode: "diagnose",
      curriculumYear: 2027,
      title: "Guillain-Barré Syndrome",
      accepts: ["guillain barre", "guillain-barre", "guillain barré", "guillain-barré syndrome", "gbs"],
      symptoms: [
        "A stomach bug or chest infection a fortnight ago, now resolved",
        "Tingling started in both feet and has moved upward",
        "Weakness is climbing the legs day by day",
        "Reflexes at the knee and ankle have disappeared",
        "An immune response aimed at an infection is attacking nerves instead — and the fact that it is rising rather than static is what makes it urgent",
      ],
      // VERIFY: Campylobacter as a common trigger; proportion needing ventilation;
      // typical recovery trajectory
      narrative:
        "Guillain-Barré syndrome usually follows an [BLANK] by one to three weeks. Antibodies raised against the organism cross-react with the body's own peripheral nerves — a case of mistaken [BLANK] — damaging them and interrupting signals. The characteristic pattern is weakness that begins in the feet and [BLANK] upward over days, with reflexes lost early. It is a medical emergency not because of the limb weakness itself but because the same process can reach the muscles used for [BLANK], and a proportion of people need breathing support. Unlike many nerve diseases, the outlook is generally good: peripheral nerves can regrow, and most people [BLANK] substantially, though it can take many months.",
      blanks: ["infection", "identity", "ascends", "breathing", "recover"],
      wordBank: ["infection", "identity", "ascends", "breathing", "recover", "injury", "location", "descends"],
    },

    // ── Fri Jan 29 · Acute/Traumatic ─────────────────────────────────────────
    "2027-01-29": {
      mode: "diagnose",
      curriculumYear: 2027,
      title: "Subdural Haematoma",
      accepts: ["subdural haematoma", "subdural hematoma", "subdural", "brain bleed", "subdural bleed"],
      symptoms: [
        "An older man on blood thinners, living alone",
        "A minor fall three weeks ago that nobody thought much of",
        "He has become gradually more confused since then",
        "A headache that has slowly worsened rather than eased",
        "Blood has been collecting slowly between the brain and its outer covering, which is why the gap between the fall and the symptoms can be weeks",
      ],
      // VERIFY: bridging vein mechanism; brain atrophy as a risk factor;
      // anticoagulant association; chronic vs acute timeframes
      narrative:
        "A subdural haematoma is a collection of blood between the brain and its tough outer [BLANK]. It is typically caused by tearing of small bridging [BLANK] that cross that space, which can happen with surprisingly minor trauma. Two groups are especially vulnerable: older people, because the brain shrinks slightly with age and stretches those vessels, and anyone taking [BLANK] medication. The chronic form bleeds slowly, so symptoms such as confusion, headache and drowsiness can appear [BLANK] after the injury — long enough that the fall is frequently dismissed as unrelated. Because the skull cannot expand, an enlarging collection raises pressure on the brain, and larger ones are drained [BLANK].",
      blanks: ["covering", "veins", "blood-thinning", "weeks", "surgically"],
      wordBank: ["covering", "veins", "blood-thinning", "weeks", "surgically", "ventricle", "arteries", "minutes"],
    },

    // ── Sat Jan 30 · Wellness ────────────────────────────────────────────────
    "2027-01-30": {
      mode: "wellness",
      curriculumYear: 2026,
      title: "Looking After an Ageing Brain",
      accepts: [],
      symptoms: [
        "Several risk factors for dementia are things you can act on",
        "What is good for the heart is broadly good for the brain",
        "Hearing loss is on the modifiable list — and is often untreated",
        "Education and mental activity seem to build a buffer",
        "No supplement has been shown to prevent dementia",
      ],
      // VERIFIED 2026-12-30 — checked against the Lancet Commission's own
      // 2024 report. The standing list is 14 modifiable risk factors, up from
      // 12 in 2020, with ~45% of cases "potentially preventable" (was ~40%).
      // The two 2024 additions are high midlife LDL cholesterol (7%) and
      // untreated vision loss in late life (2%); cholesterol has been added to
      // the cardiovascular clause above on the strength of that.
      // Deliberately keep "a substantial share" rather than printing 45%:
      // that is a theoretical population-attributable ceiling assuming every
      // factor is fully eliminated, not an individual's risk reduction, and
      // non-experts reliably read it as the latter. Do not "improve" it to a
      // number.
      // ⚠️ CONSTRAINT: never imply hearing aids PREVENT dementia. The
      // association is real; a UK Biobank hearing-aid paper was RETRACTED.
      // "Associated with" is the ceiling. The same ceiling now applies to
      // vision: treating cataracts is associated with lower risk, not proven
      // to prevent.
      narrative:
        "A substantial share of dementia risk is linked to factors that can in principle be [BLANK], which is a more hopeful picture than the fatalism around the subject suggests. Much of the list is cardiovascular — blood pressure, cholesterol, smoking, diabetes, physical inactivity — because what damages small blood vessels in the heart also damages them in the [BLANK]. Untreated hearing loss is on the list too, and is [BLANK] with faster cognitive decline, though that relationship is not the same as proof that treating it prevents dementia. Education and mentally demanding activity appear to build what researchers call cognitive [BLANK], a buffer that delays when symptoms become apparent. No [BLANK] has been shown to prevent dementia, whatever the packaging claims.",
      blanks: ["changed", "brain", "associated", "reserve", "supplement"],
      wordBank: ["changed", "brain", "associated", "reserve", "supplement", "inherited", "liver", "proven"],
    },

    // ── Sun Jan 31 · Research ────────────────────────────────────────────────
    "2027-01-31": {
      mode: "wellness",
      curriculumYear: 2026,
      title: "Mapping the Brain",
      accepts: [],
      symptoms: [
        "A complete wiring diagram of a fly brain has been published",
        "The human equivalent is vastly further off",
        "Scanning shows which regions are busy, not what they are thinking",
        "A single cubic millimetre of human cortex is petabytes of data",
        "Knowing the wiring is not the same as understanding it",
      ],
      // VERIFIED 2026-12-30 — both checkable claims hold.
      //   - Fly connectome: FlyWire Consortium, "Neuronal wiring diagram of an
      //     adult brain", Nature 2024 Oct 2; 634(8032):124-138,
      //     doi:10.1038/s41586-024-07558-y. 139,255 neurons, 54.5 million
      //     synapses, adult female D. melanogaster, released as a nine-paper
      //     package. Largest and most complex connectome to date.
      //   - "A cubic millimetre of human cortex is petabytes": H01 dataset,
      //     Shapson-Coe et al., "A petavoxel fragment of human cerebral cortex
      //     reconstructed at nanoscale resolution", Science 2024 May 10;
      //     384(6696):eadk4858, doi:10.1126/science.adk4858 — 1 mm^3 of human
      //     temporal cortex imaged as ~1.4 petabytes, ~57,000 cells,
      //     ~150 million synapses.
      // The narrative states no date or byte figure and should stay that way;
      // the clue's "petabytes" is correct and need not be made precise.
      narrative:
        "A connectome is a complete map of the connections between [BLANK] in a nervous system. Complete ones have been published for small animals, including the fruit fly, by slicing tissue into extraordinarily thin sections and reconstructing it. Scaling that to a human brain is a problem of [BLANK] rather than principle: even a cubic millimetre of human cortex generates an enormous volume of data. Functional imaging takes a different approach, inferring activity indirectly from changes in blood [BLANK] — which shows which regions are busy but cannot read [BLANK], a limit worth remembering whenever a headline suggests otherwise. The deeper caution is that having the wiring diagram is not the same as [BLANK] it.",
      blanks: ["neurons", "scale", "flow", "thoughts", "understanding"],
      wordBank: ["neurons", "scale", "flow", "thoughts", "understanding", "muscles", "cost", "pressure"],
    },
  },
};

export default january2027;
