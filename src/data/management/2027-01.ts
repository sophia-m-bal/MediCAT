// HUMAN COMPASS — Management & Care · January 2027 · 🧠 The Brain & Mind
//
// SAVE THIS AS:  src/data/management/2027-01.ts
//
// Keyed by ISO date, one card per diagnose day. Gate on `mode === "diagnose"`.
//
// ─────────────────────────────────────────────────────────────────────────────
// THE LINE THIS SECTION SITS ON
//
// Management & Care is about LIVING WITH a condition, not treating it. The
// Treatment Lab covers what's done to the disease; this covers the rest of
// life — adapting a room, remembering medication, getting through a day,
// knowing what's normal and what isn't.
//
// RULES:
//  · No treatment selection, no dosing, no drug names as recommendations.
//  · Environmental and behavioural guidance only.
//  · Phrase as what people find helpful, never as an instruction to the reader.
//  · Anything clinical becomes a question to ask a clinician, not an answer.
//  · `whenToCall` IS MANDATORY ON EVERY CARD. Content that explains how to cope
//    but never when to worry can delay care, which is the real risk here.
//  · Never imply this substitutes for seeing someone.
//
// January carries more caregiver weight than any month so far — dementia,
// Huntington's, cerebral palsy, spinal cord injury and stroke all reshape
// somebody else's life too. `caregiverNote` is used more heavily as a result.
// ─────────────────────────────────────────────────────────────────────────────

export type ManagementCard = {
  livingWith: string;
  tips: string[];
  caregiverNote?: string;
  whenToCall: string[];
  askYourClinician?: string[];
};

export const january2027Management: Record<string, ManagementCard> = {
  // ── Fri · Acute/Traumatic ───────────────────────────────────────────────
  "2027-01-01": {
    livingWith:
      "Recovery after a stroke is measured in months and is rarely a straight line. The fastest gains tend to come early, which is why rehabilitation starts in hospital rather than after discharge — but improvement continues well past the point people are often told to expect it.",
    tips: [
      "Rehabilitation is the treatment, not the aftercare. Turning up to it is the single biggest lever a person has.",
      "Fatigue after a stroke is profound and widely underestimated by everyone except the people who have it.",
      "Set the house up for the body you have now — grab rails, removing rugs, a chair in the shower. These prevent the fall that undoes months of progress.",
      "Mood changes are extremely common afterwards and are part of the condition, not a character failing.",
      "Preventing the next one is its own task: blood pressure, heart rhythm, and whatever caused this one.",
    ],
    caregiverNote:
      "Communication difficulty is not confusion. Someone with aphasia usually understands far more than they can say, and being talked over or spoken about in the third person is a common and avoidable hurt. Allow long pauses — the words often arrive.",
    whenToCall: [
      "Any new sudden weakness, facial droop or speech difficulty — treat as a new stroke",
      "A sudden severe headache unlike previous ones",
      "Choking or coughing on food or drink",
      "New low mood or hopelessness that persists",
    ],
    askYourClinician: [
      "What caused mine, and what are we doing to prevent another?",
      "How much rehabilitation am I entitled to, and for how long?",
    ],
  },

  "2027-01-08": {
    livingWith:
      "Most people recover from a concussion within a couple of weeks. The management is mostly about pacing — doing a bit less than feels possible for a short while, then building back in stages rather than in one jump.",
    tips: [
      "A day or two of rest, then gentle activity. Lying in a dark room for a week delays recovery rather than speeding it.",
      "Screens, noise and busy environments often provoke symptoms early on. Reduce rather than eliminate.",
      "Sleep is genuinely restorative here, and sleep gets disrupted — a consistent bedtime does real work.",
      "Alcohol makes symptoms worse and slows recovery.",
      "Return to contact sport only once symptoms have fully gone, in stages, with a step back if they return.",
    ],
    caregiverNote:
      "For the first day, someone should be around who can check on them. The worry isn't the concussion itself but a slower bleed showing up hours later — which looks like worsening headache, repeated vomiting, increasing drowsiness or confusion.",
    whenToCall: [
      "Headache that keeps worsening rather than easing",
      "Repeated vomiting",
      "Increasing drowsiness, or difficulty waking them",
      "Weakness, numbness, slurred speech or a seizure",
      "Symptoms still present after a few weeks",
    ],
  },

  "2027-01-15": {
    livingWith:
      "The episode is over, and that is exactly what makes this hard to take seriously. Everything useful now is about the weeks ahead — finding why it happened and reducing the chance of a stroke following it.",
    tips: [
      "Go to the follow-up appointments even though you feel fine. The investigations are the point.",
      "Driving rules change after a TIA. Check what applies where you live rather than assuming.",
      "Blood pressure, heart rhythm and cholesterol are where most of the prevention lives.",
      "Learn the stroke warning signs properly, and make sure the people you live with know them too.",
    ],
    whenToCall: [
      "Any return of weakness, facial droop or speech difficulty — call emergency services, do not wait to see if it clears",
      "A new severe headache",
      "Symptoms lasting longer than the first episode did",
    ],
    askYourClinician: [
      "Did you find a cause, and what are we doing about it?",
      "When can I drive again?",
    ],
  },

  "2027-01-22": {
    livingWith:
      "Life after a spinal cord injury is reorganised rather than ended, and most of what determines quality of life is practical: equipment, access, bladder and bowel routines, and skin. Rehabilitation is long and is where function is won back.",
    tips: [
      "Pressure sores are the complication that most often undoes everything else. Regular position changes and skin checks are not optional.",
      "Bladder and bowel management becomes a routine rather than an event, and getting it right transforms daily life.",
      "Shoulders are now doing a job they were not built for. Protecting them early matters for decades.",
      "Peer support from people further along is consistently rated more useful than any leaflet.",
      "Housing, transport and workplace adjustments take time to arrange — start them earlier than feels necessary.",
    ],
    caregiverNote:
      "Autonomic dysreflexia is the one thing a family member should know about by name. In injuries high up the spine, a problem below the injury level — often a full bladder — can trigger a sudden, dangerous rise in blood pressure, with a pounding headache, flushing and sweating above the injury. It is an emergency, and sitting the person upright while finding the cause is the immediate response.",
    whenToCall: [
      "Sudden pounding headache with flushing or sweating — possible autonomic dysreflexia, treat as an emergency",
      "Any new loss of movement or sensation",
      "A reddened area of skin that does not fade",
      "Fever, or urine that is cloudy or foul-smelling",
      "Breathing difficulty",
    ],
    askYourClinician: [
      "What level is my injury, and what does that predict?",
      "What should I and my family do if dysreflexia happens?",
    ],
  },

  "2027-01-29": {
    livingWith:
      "After the collection is drained, most people improve substantially — often dramatically. The work afterwards is preventing the next one, because the circumstances that caused this one usually haven't changed.",
    tips: [
      "Falls prevention is the whole game: lighting, rugs, footwear, a medication review, and getting eyesight checked.",
      "If blood-thinning medication is part of the picture, that balance gets reviewed — but never stopped without advice, since it is there for a reason.",
      "Recovery of thinking and energy can take weeks after drainage. Slower than expected is not the same as not working.",
      "Alcohol increases both the chance of falling and the tendency to bleed.",
    ],
    caregiverNote:
      "You are the early warning system for a recurrence, because the person affected is the least likely to notice gradual confusion in themselves. A return of headache, drowsiness or muddled thinking in the weeks after is worth acting on rather than waiting out.",
    whenToCall: [
      "Returning headache, confusion or drowsiness",
      "New weakness on one side",
      "Any further fall or head injury, however minor it seems",
      "A seizure",
    ],
  },

  // ── Mon · Degenerative/Chronic ──────────────────────────────────────────
  "2027-01-04": {
    livingWith:
      "This is a condition where the environment does much of the work that medication cannot. Routine, familiarity and simplification preserve independence for longer than almost anything else available.",
    tips: [
      "Keep routines and surroundings consistent. Novelty is what becomes difficult, so a predictable day is genuinely easier.",
      "One visible calendar, one place for keys, labels on cupboards — external memory works when internal memory doesn't.",
      "Good lighting and reduced clutter cut both confusion and falls. Confusion is typically worse in the evening.",
      "Legal and financial planning is far easier while the person can take part in it. Doing it early is a kindness, not a betrayal.",
      "Keep them doing what they can still do. Taking over tasks too early accelerates the loss of them.",
    ],
    caregiverNote:
      "Correcting someone repeatedly about facts they have lost causes distress without restoring the memory. Responding to the feeling rather than the error is kinder and usually works better. Caring for someone with dementia is among the most demanding unpaid jobs there is — carer support and respite are not an indulgence, and burnout harms both people.",
    whenToCall: [
      "A sudden worsening over days rather than months — often infection, dehydration or medication, and often treatable",
      "New confusion after a fall or head injury",
      "Hallucinations or marked personality change that is new",
      "Weight loss, or signs of not eating and drinking",
      "The carer reaching the end of what they can manage — that is a reason to call, not a failure",
    ],
    askYourClinician: [
      "What should we put in place now while planning is still possible?",
      "What support exists for me as the carer?",
    ],
  },

  "2027-01-11": {
    livingWith:
      "Parkinson's is managed over years, and the two things that make the most difference day to day are exercise and the timing of medication. Both are largely in the person's hands, which is unusual and worth knowing.",
    tips: [
      "Exercise has real evidence behind it for maintaining movement and balance. It is treatment, not a lifestyle suggestion.",
      "Medication timing matters more than for almost any other condition — doses work to a schedule, and being late shows.",
      "In hospital, medication is often delayed by ward routines. Say so clearly; many hospitals allow self-administration for exactly this reason.",
      "Freezing in doorways responds surprisingly well to tricks — stepping over a line on the floor, counting, music with a beat.",
      "Constipation and disturbed sleep are part of the condition rather than side issues, and both are treatable.",
    ],
    caregiverNote:
      "A blank facial expression is the condition, not indifference or low mood. People with Parkinson's are frequently assumed to be uninterested or depressed because their face no longer moves as it did — the feeling is there, the expression isn't.",
    whenToCall: [
      "A sudden worsening over days — often infection rather than progression",
      "Falls, or new freezing episodes",
      "Hallucinations or confusion, which can relate to medication",
      "Difficulty swallowing, or coughing on food and drink",
      "Medication clearly not lasting as long as it used to",
    ],
  },

  "2027-01-18": {
    livingWith:
      "Migraine is managed on two fronts: getting through an attack, and reducing how often they happen. Most of the gains people make come from the second, and from working out what sets them off.",
    tips: [
      "Keep a simple diary of attacks and what preceded them. Patterns show up that nobody can hold in their head.",
      "Common triggers are unglamorous: skipped meals, dehydration, disrupted sleep, and the let-down after stress rather than stress itself.",
      "Treat an attack early. Waiting to see whether it is 'a real one' usually makes it harder to stop.",
      "Taking attack medication very frequently can itself cause persistent headaches — worth raising if attacks are becoming more common.",
      "A consistent sleep and meal schedule, including at weekends, does more than most people expect.",
    ],
    whenToCall: [
      "The worst headache of your life, arriving instantly — emergency",
      "Headache with fever, a stiff neck or a rash",
      "Headache with weakness, numbness, confusion or difficulty speaking",
      "A clear change in the pattern of long-standing migraines",
      "A first migraine-like headache starting after about age 50",
    ],
  },

  "2027-01-25": {
    livingWith:
      "Most people with epilepsy achieve good seizure control and live ordinary lives. The management is about consistency with medication and a handful of practical safety adjustments — not about restriction.",
    tips: [
      "Take medication at the same times every day. Missed doses are the most common reason control slips.",
      "Sleep deprivation and alcohol are two of the most reliable triggers there are.",
      "Shower rather than bath, and don't swim alone. Drowning risk is the main avoidable danger.",
      "Driving rules depend on seizure-free periods and vary by country. Check them rather than guessing.",
      "Tell the people you spend time with what to do. Most bystanders get it wrong through not knowing.",
    ],
    caregiverNote:
      "During a seizure: time it, cushion the head, move hard objects away, and turn them on their side once the movements stop. Do not restrain them and do not put anything in their mouth. Call emergency services if it lasts more than five minutes, if another follows immediately, or if they are injured or do not come round.",
    whenToCall: [
      "A seizure lasting more than five minutes, or a second before recovery — emergency",
      "A first seizure of a type they have never had before",
      "Injury during a seizure, or difficulty breathing afterwards",
      "Seizures becoming more frequent",
      "Pregnancy, or planning one — medication may need reviewing in advance",
    ],
  },

  // ── Tue · Infectious ────────────────────────────────────────────────────
  "2027-01-05": {
    livingWith:
      "Recovery from bacterial meningitis is often slower than people are led to expect. Fatigue, headaches, poor concentration and low mood can persist for months after the infection itself is gone.",
    tips: [
      "Expect months rather than weeks, and plan a staged return to work or study.",
      "Hearing should be tested after recovery — hearing loss is one of the more common lasting effects and is easy to miss.",
      "Fatigue and difficulty concentrating are real and expected, not imagined.",
      "Close contacts may be offered preventive antibiotics or vaccination. Public health will advise who.",
      "Vaccination covers several of the bacteria responsible and is the most effective thing available.",
    ],
    caregiverNote:
      "In a baby or small child the classic signs are often absent. What to watch instead: unusual drowsiness or floppiness, a high-pitched or unusual cry, refusing feeds, a bulging soft spot, and cold hands and feet with a fever. Trust your judgement over any checklist.",
    whenToCall: [
      "Any rash that does not fade when pressed with a glass — emergency",
      "Drowsiness, confusion, or difficulty waking",
      "A seizure",
      "Rapidly worsening illness in anyone, at any age",
      "Hearing that seems reduced after recovery",
    ],
  },

  "2027-01-12": {
    livingWith:
      "The acute illness is only part of it. Encephalitis can leave lasting effects on memory, concentration, fatigue and emotional regulation, and those are often what shape life afterwards.",
    tips: [
      "Neuropsychological assessment is worth asking about — it identifies specific difficulties rather than leaving everything as a vague fog.",
      "Memory aids and external structure help in the same way they do after a brain injury.",
      "Fatigue is often the most limiting symptom, and pacing beats pushing through.",
      "Seizures can develop afterwards, and if they do they are treatable.",
      "Encephalitis support organisations exist and are unusually good, because this is a condition few people around you will understand.",
    ],
    caregiverNote:
      "Personality and emotional changes afterwards can be harder for families than any physical effect, and they are a consequence of the illness rather than a choice. Short temper, reduced empathy or loss of initiative are recognised effects, not the person becoming someone else on purpose.",
    whenToCall: [
      "A seizure, new or recurrent",
      "Return of fever, headache or confusion",
      "Worsening rather than slowly improving memory or thinking",
      "Low mood or personality change that is distressing the person or those around them",
    ],
  },

  "2027-01-19": {
    livingWith:
      "Tetanus is treated in intensive care and recovery takes weeks to months, with muscle stiffness and weakness lingering well beyond discharge. Crucially, having had it does not protect against getting it again.",
    tips: [
      "Having had tetanus does not make you immune. The vaccination course is still needed afterwards.",
      "Keep a record of when your last tetanus booster was. Most people have no idea.",
      "Clean wounds promptly and thoroughly, particularly deep or soil-contaminated ones.",
      "Any dirty or puncture wound is a reason to check your vaccination status rather than wait and see.",
    ],
    whenToCall: [
      "Jaw stiffness or difficulty swallowing after any wound — emergency",
      "Muscle spasms or stiffness spreading from the face or neck",
      "A deep or dirty wound when your vaccination status is unknown or out of date",
      "Breathing difficulty",
    ],
  },

  "2027-01-26": {
    livingWith:
      "Everything that matters with rabies happens before symptoms. Once they begin there is no treatment, so this card is almost entirely about the window after a bite.",
    tips: [
      "After any animal bite or scratch abroad, wash the wound thoroughly with soap and running water for several minutes. This alone substantially reduces risk.",
      "Then seek medical care the same day, wherever you are. Treatment after exposure is close to completely effective when started promptly.",
      "Bats matter even without an obvious bite, because their teeth can leave marks that are easy to miss.",
      "Pre-travel vaccination is worth asking about for longer trips or rural travel in affected regions.",
      "Do not wait to see whether the animal appears unwell.",
    ],
    whenToCall: [
      "Any animal bite, scratch or saliva contact in a country where rabies occurs — same day, without exception",
      "Waking to find a bat in the room, even with no visible bite",
      "A previously healed bite followed by fever, agitation or confusion — emergency",
    ],
  },

  // ── Wed · Genetic/Congenital ────────────────────────────────────────────
  "2027-01-06": {
    livingWith:
      "Huntington's affects movement, thinking and mood together, and families often find the mood and judgment changes harder to live with than the movements. It is also unusual in that the whole family carries the diagnosis in some form.",
    tips: [
      "Weight loss is common and often overlooked. Higher-calorie food and help with eating preserve strength.",
      "Falls and choking are the two practical risks that benefit most from early assessment.",
      "Routine and reduced demands help when planning and flexible thinking become difficult.",
      "Apathy is a symptom, not laziness — it responds better to structure and prompting than to encouragement.",
      "Genetic counselling exists for the whole family, not only for the person diagnosed.",
    ],
    caregiverNote:
      "Irritability, impulsivity and loss of insight are produced by the disease, which does not make them easier to absorb day after day. Carer support is essential rather than optional here, particularly in families where someone is caring for a parent while knowing they may be facing the same diagnosis themselves.",
    whenToCall: [
      "Choking, or coughing during meals",
      "Falls, or a clear worsening in balance",
      "Low mood, hopelessness, or any talk of not wanting to go on — this needs prompt support",
      "Rapid weight loss",
      "Behaviour that has become unsafe for the person or those around them",
    ],
    askYourClinician: [
      "What support is available for my family, including those not affected?",
      "Who should we contact when things change between appointments?",
    ],
  },

  "2027-01-13": {
    livingWith:
      "The brain injury does not progress, but a growing body changes what it means — muscles shorten, joints stiffen, and needs shift through childhood and again in adulthood. Management is continuous rather than a single course of treatment.",
    tips: [
      "Physiotherapy and stretching maintain range of movement and delay contractures. Consistency matters more than intensity.",
      "Equipment needs change as a child grows, so reviews are scheduled rather than requested.",
      "Pain is common and under-recognised in cerebral palsy, particularly in people who cannot easily report it.",
      "Communication support should be assessed separately from movement. The two are frequently confused.",
      "Transition from children's to adult services is a known weak point — start asking about it early.",
    ],
    caregiverNote:
      "Assume competence. Many people with cerebral palsy have entirely typical intelligence and are routinely spoken to as though they do not — spoken about in the third person, or addressed through whoever is with them. For a person who cannot easily answer back, that is a daily experience rather than an occasional one.",
    whenToCall: [
      "New or worsening pain, particularly around hips or back",
      "A clear loss of a skill the person previously had — this is not expected and needs investigating",
      "Difficulty swallowing, or recurrent chest infections",
      "Joints becoming noticeably stiffer or harder to position",
      "Seizures, new or more frequent",
    ],
  },

  "2027-01-20": {
    livingWith:
      "Spina bifida is managed by several teams at once over a lifetime — mobility, bladder and bowel, skin, and the shunt if there is one. Most of the serious complications are preventable, which is what makes routine follow-up matter so much.",
    tips: [
      "Bladder management protects the kidneys, which is the long-term stake. Routines are built early and kept.",
      "Reduced sensation means pressure sores develop unnoticed. Daily skin checks become habit.",
      "Latex allergy is notably more common in people with spina bifida — worth flagging before any procedure.",
      "Mobility needs change over the years, and equipment reviews should keep pace rather than lag.",
      "Adults need continued specialist follow-up, which is frequently lost after childhood services end.",
    ],
    caregiverNote:
      "If a shunt is in place, learn the signs of blockage by heart: headache, vomiting, drowsiness, irritability, or a change in the person's usual self. Shunt problems can develop at any age, decades after it was placed, and are easy to mistake for an ordinary illness.",
    whenToCall: [
      "Headache with vomiting or drowsiness in anyone with a shunt — treat as urgent",
      "Fever with no obvious source",
      "New weakness, numbness, or a change in bladder or bowel pattern",
      "Any reddened skin area that does not fade",
      "A rapid change in walking or balance",
    ],
  },

  "2027-01-27": {
    livingWith:
      "A shunt works well and works indefinitely, until it doesn't — and recognising a blockage is the single most important thing a family learns. That knowledge is needed for life, not just for infancy.",
    tips: [
      "Learn the blockage signs and make sure everyone close to the person knows them too.",
      "Keep a record of which shunt was fitted and when, including any revisions. It is asked for at every emergency presentation.",
      "Development should be monitored actively, since difficulties can be supported much better when identified early.",
      "Most activities are fine. Ask specifically rather than assuming restriction.",
      "Head circumference is tracked at every check during infancy — those appointments are the monitoring, not a formality.",
    ],
    caregiverNote:
      "A shunt problem in a baby can look exactly like ordinary illness — irritable, sleepy, off their feeds, vomiting. If a parent's instinct is that this is not their child's usual illness, that instinct is worth more than reassurance, and should be said out loud at the hospital.",
    whenToCall: [
      "Headache, vomiting, drowsiness or irritability in anyone with a shunt — urgent, any time of day",
      "A bulging or tense soft spot in an infant",
      "Redness, swelling or fluid along the shunt tubing",
      "Fever with no clear cause",
      "Eyes persistently looking downward, or new squint",
    ],
  },

  // ── Thu · Autoimmune/Inflammatory ───────────────────────────────────────
  "2027-01-07": {
    livingWith:
      "MS is lived with over decades and varies enormously between people. The two things that shape daily life most are fatigue — which is the symptom people most consistently underestimate — and heat.",
    tips: [
      "MS fatigue is not ordinary tiredness and does not respond to willpower. Pacing and planned rest work; pushing through doesn't.",
      "Heat temporarily worsens symptoms. Cooling down reverses it, and a hot bath or a fever can mimic a relapse that isn't one.",
      "Exercise improves fatigue, strength and mood, contrary to what feels intuitive.",
      "Vitamin D is routinely discussed in MS care — worth asking about rather than self-prescribing.",
      "Bladder symptoms are common, treatable, and frequently not mentioned out of embarrassment.",
    ],
    whenToCall: [
      "New symptoms lasting more than a day or two — possible relapse",
      "Any new symptom alongside fever or infection — treat the infection first, as it can mimic a relapse",
      "Difficulty swallowing, or new weakness affecting walking",
      "Urinary symptoms with fever",
      "Low mood, which is common in MS and treatable",
    ],
    askYourClinician: [
      "Which type of MS do I have, and what does that mean for treatment?",
      "How do I tell a relapse from a bad day?",
    ],
  },

  "2027-01-14": {
    livingWith:
      "Most people recover substantially over weeks to months. The main job meanwhile is protecting the eye, because the lasting damage people suffer from Bell's palsy usually comes from a cornea that dried out, not from the facial weakness.",
    tips: [
      "Lubricating drops through the day and ointment plus taping or a patch at night. This is the part that prevents permanent harm.",
      "Eating and drinking are easier with smaller mouthfuls and a straw, and food gets stuck in the affected cheek.",
      "Facial exercises are commonly suggested; evidence is mixed, so ask rather than assume.",
      "Recovery is gradual and often stalls before resuming. A plateau is not the end point.",
      "The appearance of it is distressing and temporary, and saying so to people is easier than being stared at.",
    ],
    whenToCall: [
      "A red, painful eye, or any change in vision",
      "Weakness spreading to a limb, or difficulty speaking — needs urgent reassessment",
      "Both sides of the face affected",
      "No improvement at all after about three months",
      "A rash or blisters around the ear, which suggests a different cause",
    ],
  },

  "2027-01-21": {
    livingWith:
      "Myasthenia fluctuates, which makes it hard for other people to believe. Someone can be fine in the morning and unable to chew by evening, and that inconsistency is the condition working exactly as described.",
    tips: [
      "Plan demanding tasks for the earlier part of the day, and rest before rather than after.",
      "Heat, infection, stress and some medications can worsen weakness noticeably.",
      "Carry a list of medications to avoid — several common drugs can worsen myasthenia, and not every prescriber will check.",
      "Soft food and smaller meals help when chewing becomes effortful.",
      "Tell people it fluctuates. Being thought unreliable is a frequent and avoidable frustration.",
    ],
    whenToCall: [
      "Difficulty breathing or swallowing — emergency, this is a myasthenic crisis",
      "Weakness that is clearly worse than usual and not recovering with rest",
      "Any infection, which can destabilise control",
      "Before starting any new medication, including from another doctor or over the counter",
    ],
    askYourClinician: [
      "Which medications should I avoid?",
      "What are the warning signs of a crisis, and what do I do?",
    ],
  },

  "2027-01-28": {
    livingWith:
      "This is an acute illness with a long recovery rather than a chronic condition. Most people improve substantially, but the timescale is months, and fatigue and nerve pain often outlast the weakness.",
    tips: [
      "Recovery is typically measured in months. Being told 'most people recover well' is true and easy to misread as quickly.",
      "Nerve pain during recovery is common and is treated differently from ordinary pain — worth raising specifically.",
      "Rehabilitation is graded. Overdoing it early slows progress rather than speeding it.",
      "Fatigue frequently persists after strength has returned, and is often the last thing to resolve.",
      "A small proportion have lasting weakness, and adaptations are worth arranging rather than waiting out.",
    ],
    whenToCall: [
      "Any breathing difficulty during the illness or recovery — emergency",
      "Difficulty swallowing or coughing on food",
      "Weakness worsening again after a period of improvement",
      "Severe nerve pain that is not controlled",
      "Fainting or marked swings in heart rate or blood pressure",
    ],
  },
};

export default january2027Management;
