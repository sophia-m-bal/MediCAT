// HUMAN COMPASS — Management & Care · August 2026 · 👁️ The Eyes & Ears
//
// @unreviewed — clinician sign-off required before launch (see CONTENT.md).
//
// Keyed by ISO date, one card per diagnose day. Gate on `mode === "diagnose"` —
// weekend wellness days have no condition to manage.
//
// ───────────────────────────────────────────────────────────────────────────
// THE LINE THIS SECTION SITS ON
//
// Management & Care is about LIVING WITH a condition, not treating it. The
// Treatment Lab covers what's done to the disease. This covers the rest of
// life: adapting a room, remembering drops, getting a four-year-old to keep a
// patch on, knowing what's normal and what isn't.
//
// RULES:
//  · No treatment selection, no dosing, no drug names as recommendations.
//  · Environmental and behavioural guidance only — lighting, timing, habits,
//    positioning, hygiene, equipment.
//  · Phrase as what people find helpful, never as an instruction to the reader.
//  · Anything clinical becomes a question to ask a clinician, not an answer.
//  · `whenToCall` IS MANDATORY ON EVERY CARD. Content that explains how to cope
//    but never when to worry can delay care, which is the actual risk here.
//  · Never imply this substitutes for seeing someone.
// ───────────────────────────────────────────────────────────────────────────

export type ManagementCard = {
  livingWith: string;        // one paragraph framing daily life with this
  tips: string[];            // 3-5 practical, non-clinical
  caregiverNote?: string;    // present where someone else does the managing
  whenToCall: string[];      // red flags — required
  askYourClinician?: string[];
};

export const august2026Management: Record<string, ManagementCard> = {
  // ── Mon · Degenerative ────────────────────────────────────────────────
  "2026-08-03": {
    livingWith:
      "Cataracts develop over years, so most of living with them happens in the long stretch before surgery is worth doing. The daily problem is usually glare rather than blur — which catches people out, because it means bright days can be harder than dim ones.",
    tips: [
      "Glare is the main complaint: anti-glare lenses and a wide-brimmed hat help more than people expect.",
      "Night driving is often the first thing to go. Many people quietly stop before anyone suggests it.",
      "For reading, more light beats bigger print — a directed task lamp over the shoulder does more than a brighter room.",
      "Prescriptions can change faster than usual during this period, so an out-of-date pair may be doing nothing.",
    ],
    whenToCall: [
      "Vision changes suddenly rather than gradually",
      "Difficulty with stairs, driving, or recognising faces",
      "New floaters, flashes, or a shadow in the vision",
    ],
    askYourClinician: [
      "At what point would you recommend surgery?",
      "What lens options exist and what do they trade off?",
    ],
  },

  "2026-08-10": {
    livingWith:
      "Glaucoma asks people to take drops every day, for life, for a disease that doesn't hurt and — early on — doesn't change what they see. That combination makes it one of the hardest conditions to stay on top of, and missed drops are the most common reason it progresses.",
    tips: [
      "Attach the drops to something already anchored in the day — brushing teeth, the kettle, a bedside alarm. Willpower is not a system.",
      "After a drop, closing the eye gently and pressing the inner corner for about a minute keeps more of it where it's meant to be.",
      "Mention the diagnosis to every clinician you see, including dentists — some medications affect eye pressure.",
      "Close relatives are at raised risk and are worth telling, since screening is how this gets caught in time.",
    ],
    whenToCall: [
      "Sudden severe eye pain with headache, nausea, and halos around lights — this is an emergency",
      "A noticeable change in vision between appointments",
      "Drops running out before the next review",
    ],
    askYourClinician: [
      "What is my target pressure, and where am I against it?",
      "If I struggle with drops, what alternatives exist?",
    ],
  },

  "2026-08-17": {
    livingWith:
      "Central vision goes and peripheral vision stays, which is a strange combination: getting around the house stays easy while reading a menu or recognising a face becomes hard. Most adaptation is about light and magnification, and much of it is more effective than people assume.",
    tips: [
      "Check an Amsler grid at home on a routine — one eye at a time, since the other will compensate and hide changes.",
      "Very bright, very direct task light is the single cheapest improvement for reading.",
      "Audiobooks, screen readers, and adjustable type on an e-reader keep reading available long after print stops working.",
      "Low vision rehabilitation services exist in most places and are badly underused — they cover practical training, not just devices.",
    ],
    whenToCall: [
      "New distortion — straight lines bending or a patch going missing",
      "A sudden change in central vision, which can mean the treatable wet form",
    ],
    askYourClinician: [
      "Is mine the dry or wet form, and what would change that?",
      "Can you refer me to low vision services?",
    ],
  },

  "2026-08-24": {
    livingWith:
      "This is an eye condition managed mostly outside the eye. Blood sugar and blood pressure control do more for the retina over time than anything done directly to it — and because early damage is silent, screening is the whole early-warning system.",
    tips: [
      "Keep the annual dilated eye exam even when vision is perfect. Especially then.",
      "Glucose and blood pressure are the long game; the eye reflects what happened over years, not weeks.",
      "A rapid improvement in glucose control can briefly make retinopathy look worse before it settles — worth knowing so it isn't alarming.",
      "If injections are part of treatment, they're usually a course over months rather than a one-off.",
    ],
    whenToCall: [
      "A sudden shower of floaters or a dark curtain — possible bleed or detachment",
      "Any sudden drop in vision",
      "Missed annual screening",
    ],
    askYourClinician: [
      "What stage am I at, and how often should I be screened?",
      "What blood pressure and glucose targets are we aiming for?",
    ],
  },

  "2026-08-31": {
    livingWith:
      "Not a disease and not preventable — the lens stiffens with age in essentially everyone. What changes is the working distance for close tasks, and most of the adjustment is practical rather than medical.",
    tips: [
      "More light beats bigger print. Near vision improves markedly in bright conditions because the pupil narrows.",
      "Different strengths suit different distances — a pair for reading and a pair for the computer often works better than one compromise.",
      "Type size on a phone or e-reader is adjustable and free, and people forget it exists.",
      "Arm's length is a workaround, not a solution; it tends to bring neck and shoulder strain with it.",
    ],
    whenToCall: [
      "Near vision changing suddenly rather than over years",
      "Headaches or eye strain that persist with correction",
      "Any change in distance vision alongside it",
    ],
  },

  // ── Tue · Infectious ──────────────────────────────────────────────────
  "2026-08-04": {
    livingWith:
      "Most middle-ear infections settle within a few days. The work is comfort and observation, which is harder than it sounds when the patient is small and can't explain what hurts.",
    tips: [
      "Upright is usually more comfortable than flat — pain reliably worsens lying down.",
      "Pain relief matters, because pain is the main symptom rather than a side issue.",
      "Muffled hearing for a week or two afterwards is common and usually settles on its own.",
      "Repeated infections are worth tracking with dates — a pattern changes what's recommended.",
    ],
    caregiverNote:
      "A child too young to describe ear pain will tug at the ear, wake repeatedly at night, go off food, and be generally inconsolable. Ear-tugging alone isn't diagnostic — plenty of well toddlers do it — but tugging plus fever plus a bad night is worth a look.",
    whenToCall: [
      "No improvement after two to three days",
      "High fever, or any fever in a very young infant",
      "Swelling, redness, or tenderness in the bone behind the ear",
      "Fluid or blood coming from the ear",
      "Unsteadiness or a facial droop",
    ],
  },

  "2026-08-11": {
    livingWith:
      "Uncomfortable rather than dangerous, and usually self-limiting — but genuinely contagious for days, which is most of what management is about.",
    tips: [
      "Own towel, own pillowcase, and handwashing more often than feels necessary. This spreads easily through households.",
      "Contact lenses stay out until it's fully settled, and the lenses and case get replaced rather than cleaned.",
      "Eye makeup gets paused and old products discarded.",
      "Schools and workplaces usually have their own return rules — check rather than guess.",
    ],
    whenToCall: [
      "Pain rather than irritation",
      "Light sensitivity, or any change in vision",
      "No improvement after a week or so",
      "A newborn with a red eye — always assessed the same day",
    ],
  },

  "2026-08-18": {
    livingWith:
      "A stye is a short, annoying, self-limiting event. Most of the management is patience and not making it worse.",
    tips: [
      "Warm compress for several minutes, a few times a day, is the mainstay.",
      "Don't squeeze it. Pressure drives infection deeper into the lid rather than out of it.",
      "Pause eye makeup while it settles, and replace anything that was in use.",
      "If they keep coming back, lid hygiene as a daily habit is what usually breaks the cycle.",
    ],
    whenToCall: [
      "Redness or swelling spreading beyond the lid, or into the face",
      "Fever, or the eye becoming difficult to move",
      "Vision affected",
      "No improvement after a week or two",
    ],
  },

  "2026-08-25": {
    livingWith:
      "A surface infection of the canal that is very painful for a few days and then settles. The main task is keeping the ear dry long enough for it to heal.",
    tips: [
      "After swimming or showering, tilt the head each way and dry the outer ear — a hair dryer on low, held well back, helps.",
      "No cotton swabs, ever. They strip the skin that's supposed to be protecting the canal.",
      "Frequent swimmers often do better with properly fitted earplugs.",
      "Finish the full course of any prescribed drops even once it feels better.",
    ],
    whenToCall: [
      "Pain that worsens rather than improves after starting treatment",
      "Redness spreading onto the outer ear or face, or fever",
      "Severe pain in someone with diabetes or a weakened immune system — assessed promptly",
      "Hearing loss that persists after the infection clears",
    ],
  },

  // ── Wed · Genetic / Congenital ────────────────────────────────────────
  "2026-08-05": {
    livingWith:
      "There's nothing to treat and nothing to prevent — it's stable from birth and causes no damage. Everything useful here is practical or social, and most of the friction comes from other people assuming everyone sees what they see.",
    tips: [
      "Colour-identifying phone apps are genuinely useful for clothes, cooking, and wiring.",
      "Ask for labels, patterns, or position rather than colour coding — in spreadsheets, transit maps, and school materials alike.",
      "Telling people early heads off most of the awkwardness. Very few people know what it actually looks like.",
      "Some careers carry colour vision requirements — worth checking before committing to training, not after.",
    ],
    whenToCall: [
      "Colour vision that CHANGES in adulthood — that's a different problem and should be checked",
      "Any colour change affecting one eye only",
    ],
  },

  "2026-08-12": {
    livingWith:
      "The treatment is patching, the child dislikes it, and the window for it to work is closing. Almost all of the difficulty is compliance rather than medicine — which makes this a parenting problem more than a clinical one.",
    tips: [
      "Patch during something the child actively enjoys, not during schoolwork. The patch shouldn't also be a punishment.",
      "Short, consistent daily sessions beat long, resented ones.",
      "Sticker charts and visible progress work at this age. So does patching alongside a sibling or parent.",
      "Vision through the weak eye will seem worse during patching — that's the mechanism working, not a setback.",
    ],
    caregiverNote:
      "This is genuinely hard, and children removing the patch is normal rather than a sign of failure. Partial compliance still helps, so a difficult week is worth reporting rather than hiding — the plan can usually be adjusted.",
    whenToCall: [
      "No measurable improvement over the agreed review period",
      "The patched eye becoming red, sore, or irritated",
      "A new eye turn appearing",
    ],
    askYourClinician: [
      "How many hours a day, and for how long?",
      "What happens if we can't manage the full amount?",
    ],
  },

  "2026-08-19": {
    livingWith:
      "Treatment depends entirely on the cause, and may be glasses, patching, surgery, or a combination. For families, the day-to-day reality is usually about keeping glasses on a small child.",
    tips: [
      "Glasses compliance is a battle of attrition — consistency matters more than perfection, and most children accept them within weeks.",
      "Properly fitted frames with a strap or curl-sides stay on. Badly fitted ones come off and stay off.",
      "Photographs over time are a useful record of alignment, and clinicians often welcome them.",
      "Ask what to expect for depth perception, since it affects sports and later, driving.",
    ],
    caregiverNote:
      "Children rarely complain of double vision because a young brain suppresses the second image. Absence of complaint isn't reassurance, which is exactly why the appointments matter.",
    whenToCall: [
      "A sudden new eye turn, especially with double vision or headache — assessed promptly",
      "A turn appearing after an illness or head injury",
      "One eye becoming preferred for everything",
    ],
  },

  "2026-08-26": {
    livingWith:
      "Extremely common in babies, and the large majority open on their own during the first year. Mostly this is about keeping the eye comfortable and clean while time does the work.",
    tips: [
      "Gentle massage over the tear sac is standard — ask to be shown the technique rather than copying it from a video.",
      "Clean discharge with a clean damp cloth, wiping from the outer corner inwards, using a fresh area each time.",
      "Sticky lashes in the morning with a white, calm eye underneath is the expected pattern.",
      "It often looks worse in cold weather or when the baby has a cold.",
    ],
    caregiverNote:
      "It's alarming to look at and almost always harmless. The reassuring sign is that the white of the eye stays white — a wet eye with a white eye is the ordinary version.",
    whenToCall: [
      "A red, tender, or swollen lump at the inner corner of the eye — needs same-day attention",
      "The white of the eye turning red",
      "Fever, or the baby being unwell",
      "Still blocked well past the first birthday",
    ],
  },

  // ── Thu · Autoimmune / Inflammatory ───────────────────────────────────
  "2026-08-06": {
    livingWith:
      "Seasonal, predictable, and miserable rather than dangerous. Because the trigger is known, most of the management is about exposure and timing.",
    tips: [
      "A cool compress does what rubbing feels like it will do. Rubbing releases more histamine and worsens it.",
      "Pollen is typically heaviest early morning and evening — shifting outdoor time helps.",
      "Rinsing hair and changing clothes after being outside stops pollen being carried around the house.",
      "Wraparound sunglasses cut how much actually reaches the eye, which is unglamorous but effective.",
    ],
    whenToCall: [
      "Pain rather than itch",
      "Light sensitivity or blurred vision",
      "One eye only — allergy is nearly always both",
      "Swelling spreading to the face, or any breathing difficulty",
    ],
  },

  "2026-08-13": {
    livingWith:
      "Chronic, fluctuating, and strongly affected by environment. It's often dismissed as trivial, but it's one of the most common reasons people are uncomfortable all day, and small environmental changes make a real difference.",
    tips: [
      "Blink deliberately during screen work. Blink rate collapses during close focus and that's the core of the problem.",
      "A warm compress held for several minutes daily helps when the oil glands are involved, which is usually.",
      "Position screens below eye level — a downward gaze exposes less of the eye's surface.",
      "Car vents, air conditioning, wind, and dry cabin air matter more than people expect. Redirect the vents.",
    ],
    whenToCall: [
      "Pain rather than grittiness",
      "Any change in vision that doesn't clear with blinking",
      "A red eye that stays red",
      "Symptoms alongside dry mouth or joint pain, which can point to something systemic",
    ],
  },

  "2026-08-20": {
    livingWith:
      "There's an active phase that can run for months or years, then a stable one. Treatment during the active phase aims to limit damage — but the single most effective action belongs to the patient rather than the clinic.",
    tips: [
      "Stopping smoking changes the course of this disease more than any other modifiable factor. It's the strongest lever there is.",
      "Sleeping with the head raised reduces the morning swelling considerably.",
      "Lubricating drops for exposure, and sunglasses for light sensitivity and wind.",
      "Photographs every few months are a useful record — change is gradual and hard to judge from memory.",
    ],
    whenToCall: [
      "New or worsening double vision",
      "Vision dimming, or colours looking washed out — this can mean pressure on the optic nerve and needs urgent attention",
      "Eyes not closing fully during sleep",
      "Rapidly increasing protrusion or pain",
    ],
    askYourClinician: [
      "Am I in the active or stable phase?",
      "What support is available for stopping smoking?",
    ],
  },

  "2026-08-27": {
    livingWith:
      "Slow, harmless, and stubborn. The main thing people need is a realistic timeline, because these take weeks rather than days and it's easy to assume nothing is working.",
    tips: [
      "Warm compress and gentle massage, consistently. Consistency matters more than intensity.",
      "Expect weeks. Abandoning the compresses after four days is the usual reason they don't shift.",
      "Daily lid hygiene reduces the chance of the next one.",
      "It isn't an infection, so antibiotics generally don't help — which surprises people.",
    ],
    whenToCall: [
      "Growing rather than shrinking after several weeks",
      "Vision affected, or the lump pressing on the eye",
      "Becoming red, hot, and painful — that suggests infection",
      "Recurring in the same spot repeatedly, which is worth examining",
    ],
  },

  // ── Fri · Acute / Traumatic ───────────────────────────────────────────
  "2026-08-07": {
    livingWith:
      "An emergency first, then a recovery measured in months. If surgery involved a gas bubble, the after-care is unusually demanding and worth understanding in advance.",
    tips: [
      "Positioning after surgery is often the hardest part — some people hold a specific head position for days. It's tedious and it matters.",
      "Air travel is usually restricted for a period after gas bubble surgery, so check before booking anything.",
      "Vision recovers slowly, over months, and often not completely. Early expectations should be modest.",
      "The other eye carries raised risk, so the warning signs are worth knowing for both.",
    ],
    whenToCall: [
      "New flashes, floaters, or a shadow in EITHER eye — including the unaffected one",
      "Increasing pain after surgery",
      "Any sudden loss of vision",
    ],
    askYourClinician: [
      "What positioning do I need, and for how long?",
      "When can I fly, drive, or return to work?",
    ],
  },

  "2026-08-14": {
    livingWith:
      "Dramatic to look at and usually harmless. Nearly all the useful information is about what to watch for rather than what to do.",
    tips: [
      "Cold for the first day or two to limit swelling, then warmth to help it clear.",
      "Sleeping with the head raised noticeably reduces the morning puffiness.",
      "The colour marches through purple, green, and yellow over one to two weeks — that sequence is normal.",
      "Protective eyewear for whatever caused it, if it's likely to happen again.",
    ],
    whenToCall: [
      "Any change in vision, including blurring or double vision",
      "The eye not moving fully in every direction",
      "Blood visible in front of the coloured part of the eye — same-day assessment",
      "Numbness of the cheek, or a nosebleed on that side, which can suggest a fracture",
      "Both eyes bruised after a head injury",
    ],
  },

  "2026-08-21": {
    livingWith:
      "Most perforations close on their own within weeks. The job is protecting the ear while it does, and resisting the urge to put anything in it.",
    tips: [
      "Keep it dry. No swimming, and a shower cap or a shaped earplug when washing.",
      "Nothing goes in the ear — including drops — unless someone has looked and prescribed them.",
      "Hearing usually returns as the drum heals, though it can take a few weeks.",
      "Blowing the nose hard is worth avoiding while it closes.",
    ],
    whenToCall: [
      "Fever, or discharge that becomes thick or foul-smelling",
      "Dizziness or spinning",
      "Facial weakness on that side",
      "Hearing not recovering after a few weeks, or worsening",
    ],
  },

  "2026-08-28": {
    livingWith:
      "Very painful for a day or two, then usually resolved — the cornea repairs itself faster than almost any tissue in the body. Most of the management is avoiding the things that slow it down.",
    tips: [
      "Contact lenses stay out until it's healed and someone has confirmed it.",
      "Don't rub. It's the strongest urge and it widens the injury.",
      "Sunglasses genuinely help with light sensitivity during healing, indoors as well as out.",
      "Note what caused it — organic material like a branch, or a contact lens, changes how closely it's followed up.",
    ],
    whenToCall: [
      "Pain worsening after the first day rather than improving",
      "Discharge, or the eye becoming increasingly red",
      "Any change in vision",
      "Contact lens wearers with a scratch — reviewed promptly, since infection risk is higher",
      "Anything that might have entered the eye at speed — assessed the same day",
    ],
  },
};

export default august2026Management;
