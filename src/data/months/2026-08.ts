// src/data/months/2026-08.ts
// ---------------------------------------------------------------------------
// AUGUST 2026 · 👁️ The Eyes & Ears   (Back-to-School: sensory health)
// CURRICULUM YEAR 1 — every weekday answer is nameable by a non-medical adult.
//
// WRITING RULES USED HERE (keep these when authoring future months):
//
//  1. CLUES ARE PLAIN ENGLISH. Zero jargon. If a term needs a gloss, it does
//     not belong in a clue. NEVER gloss a word that IS the answer.
//  2. CLUES FUNNEL. [0] orienting  — shared with several conditions
//                   [1] narrowing  — rules out the near neighbours
//                   [2] give-away  — true of almost nothing else
//  3. NARRATIVES TEACH VOCABULARY. Medical term first, plain meaning in
//     parentheses — "epiphora (constant watering)". Jargon lives here, not
//     in the clues.
//  4. EVERY CASE NAMES ITS DISCRIMINATOR — the one detail separating it from
//     its nearest neighbour (stye vs chalazion = pain; swimmer's ear vs
//     middle ear = tugging hurts). If you can't name it, the case isn't ready.
//
// // VERIFY: comments mark claims to spot-check against MedlinePlus / NEI /
// NIDCD / CDC before shipping. Unmarked mechanism statements are low-risk.
// ---------------------------------------------------------------------------

import type { MonthData } from "../types";

export const august2026: MonthData = {
  id: "2026-08",
  theme: {
    name: "The Eyes & Ears",
    emoji: "👁️",
    reason:
      "Back to School — sensory screenings (vision & hearing) before the academic year begins.",
  },
  days: {
    // Sat Aug 1 · Wellness
    "2026-08-01": {
      mode: "wellness",
      curriculumYear: 2026,
      title: "The 20-20-20 Rule",
      accepts: [],
      symptoms: [
        "Your eyes have focusing muscles that tire like any other muscle",
        "Staring at a screen makes you blink far less often",
        "Dry, tired eyes after screen work are strain, not damage",
        "The fix is built around a single number, repeated three times",
        "Every 20 minutes, look 20 feet away, for 20 seconds",
      ],
      narrative:
        "The 20-20-20 rule is a simple reset: every twenty minutes, look at something twenty feet away for twenty [BLANK]. Looking into the distance relaxes the ciliary muscle (the tiny [BLANK] that squeezes your lens into shape for close-up focus), and the pause prompts a full blink to rewet the eye's [BLANK]. Screens are not dangerous, but they cut how often you blink, leaving eyes dry and tired. Because the trouble comes from strain rather than [BLANK], it fades with rest, better [BLANK], and regular breaks.",
      blanks: ["seconds", "muscle", "surface", "damage", "lighting"],
      wordBank: ["seconds", "muscle", "surface", "damage", "lighting", "hours", "bone", "disease"],
    },

    // Sun Aug 2 · Research
    "2026-08-02": {
      mode: "wellness",
      curriculumYear: 2026,
      title: "LASIK",
      accepts: [],
      symptoms: [
        "An outpatient procedure that takes only minutes per eye",
        "It changes the shape of existing tissue rather than adding a lens",
        "A laser reshapes the clear dome at the front of the eye",
        "Most people see clearly by the next morning",
        "It sharpens distance vision but can't stop age-related reading trouble",
      ],
      narrative:
        "LASIK reshapes the cornea (the clear [BLANK] at the very front of the eye). A laser removes a microscopically thin amount of tissue so that light lands precisely on the [BLANK] at the back of the eye, instead of falling short or long. It can correct myopia (nearsightedness), hyperopia (farsightedness), and [BLANK] (an unevenly curved cornea). Recovery is quick, but it cannot prevent presbyopia, the age-related loss of [BLANK] focus, so most people still need reading [BLANK] eventually.",
      blanks: ["dome", "retina", "astigmatism", "near", "glasses"],
      wordBank: ["dome", "retina", "astigmatism", "near", "glasses", "lens", "distant", "cataracts"],
    },

    // Mon Aug 3 · Degenerative/Chronic
    "2026-08-03": {
      mode: "diagnose",
      curriculumYear: 2026,
      title: "Cataracts",
      accepts: ["cataract"],
      symptoms: [
        "Vision has dimmed so gradually nobody can say when it started",
        "Colors look faded and washed out",
        "Bright sun and oncoming headlights cause terrible glare",
        "Night driving is hard — every light wears a halo",
        "Like looking through a window fogged from the inside",
      ],
      narrative:
        "A cataract forms when proteins in the eye's [BLANK] — the clear disc behind your pupil that focuses light — break down and clump together. The clumps scatter incoming [BLANK] instead of letting it pass cleanly, which is why vision turns hazy and glare gets worse at night. Risk rises steeply with [BLANK], and is increased by UV exposure, smoking, and [BLANK]. Surgery is the definitive fix: the clouded lens is removed and replaced with a clear artificial one, called an [BLANK] lens.",
      blanks: ["lens", "light", "age", "diabetes", "intraocular"],
      wordBank: ["lens", "light", "age", "diabetes", "intraocular", "retina", "cornea", "glaucoma"],
    },

    // Tue Aug 4 · Infectious
    "2026-08-04": {
      mode: "diagnose",
      curriculumYear: 2026,
      title: "Otitis Media (Middle Ear Infection)",
      accepts: ["ear infection", "middle ear infection", "otitis media", "inner ear infection"],
      symptoms: [
        "A young child is miserable and won't settle",
        "It started a few days after a cold",
        "There's a fever, and sounds seem muffled on one side",
        "The pain gets noticeably worse lying down",
        "The toddler keeps tugging and pulling at one ear",
      ],
      // VERIFY: watchful-waiting norm; children's tube anatomy
      narrative:
        "Most middle-ear infections begin when the eustachian tube (the narrow [BLANK] draining the middle ear into the back of the nose) swells shut, usually after a cold. Fluid gets trapped behind the eardrum, where [BLANK] multiply, pushing the drum outward and causing pain and pressure. Young children are hit hardest because their drainage tubes are shorter and more [BLANK], so they clear less easily. Many cases settle on their own within a few days; persistent ones are treated with [BLANK]. Repeated infections may lead a doctor to place small drainage [BLANK] through the eardrum.",
      blanks: ["channel", "bacteria", "horizontal", "antibiotics", "tubes"],
      wordBank: ["channel", "bacteria", "horizontal", "antibiotics", "tubes", "vertical", "viruses", "wax"],
    },

    // Wed Aug 5 · Genetic/Congenital
    "2026-08-05": {
      mode: "diagnose",
      curriculumYear: 2026,
      title: "Color Vision Deficiency (Color Blindness)",
      accepts: ["color blindness", "colour blindness", "colorblindness", "color vision deficiency", "colorblind"],
      symptoms: [
        "Something about how this person sees has been true their whole life",
        "It has never gotten worse, and never will",
        "It came down the family through the mother's side",
        "Far more common in men than in women",
        "Two shades everyone else calls obviously different look identical — usually red and green",
      ],
      // VERIFY: X-linked inheritance; red-green as most common form
      narrative:
        "Color vision depends on cone cells (light-detecting cells in the [BLANK] that each respond to a different range of color). When one type is missing or faulty, certain colors become hard to tell apart — most often [BLANK] and green. The common forms are carried on the X [BLANK], which is why the condition appears far more often in [BLANK], who have only one X to inherit. It is present from birth and does not [BLANK] over time. There is no cure, though filtering lenses help some people separate confusable shades.",
      blanks: ["retina", "red", "chromosome", "men", "worsen"],
      wordBank: ["retina", "red", "chromosome", "men", "worsen", "cornea", "blue", "women"],
    },

    // Thu Aug 6 · Autoimmune/Inflammatory
    "2026-08-06": {
      mode: "diagnose",
      curriculumYear: 2026,
      title: "Allergic Conjunctivitis (Eye Allergies)",
      accepts: ["eye allergies", "allergic conjunctivitis", "eye allergy", "allergies"],
      symptoms: [
        "Both eyes are affected at exactly the same time",
        "They're red, puffy, and streaming",
        "It's worse outdoors and settles down inside",
        "It arrives the same season every year, alongside a runny nose",
        "The itching is the worst part — rubbing feels wonderful and makes it worse",
      ],
      narrative:
        "In allergic conjunctivitis the conjunctiva (the clear film covering the [BLANK] of the eye and lining the eyelids) overreacts to something harmless, like pollen or pet dander. Immune cells release [BLANK], which makes small vessels leak and irritates nerve endings — producing redness, watering, and intense [BLANK]. The features separating it from pink eye are that it hits [BLANK] eyes at once, itches rather than merely irritates, and is not contagious. Treatment is avoiding the trigger, cool compresses, and antihistamine [BLANK].",
      blanks: ["white", "histamine", "itching", "both", "drops"],
      wordBank: ["white", "histamine", "itching", "both", "drops", "pupil", "insulin", "one"],
    },

    // Fri Aug 7 · Acute/Traumatic
    "2026-08-07": {
      mode: "diagnose",
      curriculumYear: 2026,
      title: "Retinal Detachment (Detached Retina)",
      accepts: ["detached retina", "retinal detachment", "retina detachment"],
      symptoms: [
        "Something changed in one eye over the course of a day",
        "There is no pain at all",
        "A sudden shower of new floating specks appeared",
        "Flashes of light in the corner of the eye, even in a dark room",
        "A dark curtain is sliding across the vision from one side",
      ],
      narrative:
        "The retina is the light-sensing [BLANK] lining the back of the eye. In a detachment it peels away from the tissue beneath it, losing its supply of [BLANK] and oxygen; the separated part stops sending signals, which the person experiences as a dark [BLANK] creeping across their vision. The warning signs are a sudden increase in floaters and flashes of [BLANK]. This is a true emergency — the retina has to be surgically reattached quickly, before the vision loss becomes [BLANK].",
      blanks: ["layer", "blood", "curtain", "light", "permanent"],
      wordBank: ["layer", "blood", "curtain", "light", "permanent", "muscle", "air", "temporary"],
    },

    // Sat Aug 8 · Wellness
    "2026-08-08": {
      mode: "wellness",
      curriculumYear: 2026,
      title: "Preventing Noise-Induced Hearing Loss",
      accepts: [],
      symptoms: [
        "Some damage in the body genuinely cannot be repaired",
        "The cells responsible never grow back in humans",
        "Both how loud it is and how long it lasts matter",
        "Ringing in the ears after a concert is a warning, not a quirk",
        "The only real defense is earplugs, lower volume, and quiet breaks",
      ],
      // VERIFY: human cochlear hair cells do not regenerate
      narrative:
        "Loud noise damages hair cells (microscopic sensory cells in the inner ear that turn sound vibrations into [BLANK] signals). Humans cannot [BLANK] them, so the loss they cause is permanent. Risk depends on both volume and [BLANK] of exposure — one blast or years of moderate noise can each do harm. A temporary ringing called tinnitus (hearing a [BLANK] that isn't there) often follows overexposure and is an early warning. Because the damage can't be undone, the entire strategy is [BLANK]: earplugs, lower volume, and quiet breaks.",
      blanks: ["nerve", "regrow", "duration", "sound", "prevention"],
      wordBank: ["nerve", "regrow", "duration", "sound", "prevention", "muscle", "restore", "treatment"],
    },

    // Sun Aug 9 · Research
    "2026-08-09": {
      mode: "wellness",
      curriculumYear: 2026,
      title: "Cochlear Implants",
      accepts: [],
      symptoms: [
        "A surgical device, not something simply worn in the ear",
        "It's for severe loss, where making sound louder isn't enough",
        "It skips the damaged parts of the ear entirely",
        "It stimulates the hearing nerve with electrical pulses",
        "At first it sounds nothing like natural hearing — the brain has to learn it",
      ],
      narrative:
        "A cochlear implant helps people with severe hearing loss by bypassing the damaged inner ear. Rather than making sound louder, it converts sound into electrical pulses that stimulate the auditory [BLANK] directly. This works even when the ear's hair cells are [BLANK], which is exactly why it succeeds where a hearing [BLANK] cannot. Sound through an implant does not resemble natural hearing at first: the brain must [BLANK] to interpret an unfamiliar kind of signal, so results improve steadily with [BLANK].",
      blanks: ["nerve", "destroyed", "aid", "learn", "practice"],
      wordBank: ["nerve", "destroyed", "aid", "learn", "practice", "muscle", "healthy", "implant"],
    },

    // Mon Aug 10 · Degenerative/Chronic
    "2026-08-10": {
      mode: "diagnose",
      curriculumYear: 2026,
      title: "Glaucoma",
      accepts: ["glaucoma", "open-angle glaucoma"],
      symptoms: [
        "Nothing hurts, and nothing seems wrong at first",
        "It was picked up at a routine eye appointment",
        "Pressure inside the eye had been creeping up for years",
        "Side vision narrows so slowly that nobody notices",
        "By the time it's spotted, the world is seen down a tunnel",
      ],
      // VERIFY: hedged to "most common form" — normal-tension glaucoma exists
      narrative:
        "Glaucoma is damage to the optic [BLANK], the cable carrying signals from the eye to the brain. In the most common form, fluid inside the eye drains too slowly and [BLANK] builds, gradually destroying nerve fibres. The fibres at the edges die first, so [BLANK] vision goes long before central vision — which is why it's nicknamed the silent thief of sight. The damage is [BLANK] and cannot be reversed, so treatment protects what remains, most often with pressure-lowering eye [BLANK]. Regular screening is the only reliable way to catch it early.",
      blanks: ["nerve", "pressure", "side", "permanent", "drops"],
      wordBank: ["nerve", "pressure", "side", "permanent", "drops", "muscle", "temperature", "central"],
    },

    // Tue Aug 11 · Infectious
    "2026-08-11": {
      mode: "diagnose",
      curriculumYear: 2026,
      title: "Conjunctivitis (Pink Eye)",
      accepts: ["pink eye", "pinkeye", "conjunctivitis"],
      symptoms: [
        "One eye started it, and the other followed a day later",
        "It's gritty and watery rather than truly painful",
        "The white of the eye has turned pink",
        "Waking up with the lashes crusted shut",
        "Half the classroom had the same thing within a week",
      ],
      // VERIFIED + CORRECTED 2026-08-12: StatPearls — ~80% of acute conjunctivitis is
      // viral IN ADULTS, but bacterial causes 50-75% of pediatric cases (2022 meta-
      // analysis: up to 70% in children). Earlier draft applied adult stats to a
      // classroom scenario. Also: no clinical sign reliably distinguishes the two.
      narrative:
        "Pink eye is inflammation of the conjunctiva (the clear film covering the [BLANK] of the eye). Blood vessels in that film swell and become visible, giving the eye its pink cast. The cause splits sharply by age: in adults roughly 80% of cases are [BLANK], often the same family behind the common cold, but in [BLANK] bacteria cause at least half. Bacterial cases tend to produce thicker [BLANK] that glues the lashes shut overnight, though no single sign reliably tells them apart. Both spread easily, so careful [BLANK] matters more than guessing which one it is.",
      blanks: ["white", "viral", "children", "discharge", "handwashing"],
      wordBank: ["white", "viral", "children", "discharge", "handwashing", "pupil", "adults", "allergy"],
    },

    // Wed Aug 12 · Genetic/Congenital
    "2026-08-12": {
      mode: "diagnose",
      curriculumYear: 2026,
      title: "Amblyopia (Lazy Eye)",
      accepts: ["lazy eye", "amblyopia"],
      symptoms: [
        "Picked up at a routine school vision screening",
        "One eye reads the chart fine; the other can't",
        "Both eyes look completely healthy on examination",
        "The child squints, tilts their head, or covers one eye",
        "The weak eye works fine — it's the brain that stopped listening to it",
      ],
      narrative:
        "In amblyopia the [BLANK] learns to favour one eye and suppress the blurrier picture from the other. The weaker eye is physically [BLANK] — the problem is that its wiring to the brain never fully developed. This happens during a critical window in early [BLANK], which is why screening young children matters so much: treatment works far better before that window closes. Common triggers are a big difference in prescription between the eyes, or an eye that is [BLANK]. Treatment often means covering the strong eye with a [BLANK], forcing the weak one to work.",
      blanks: ["brain", "normal", "childhood", "misaligned", "patch"],
      wordBank: ["brain", "normal", "childhood", "misaligned", "patch", "retina", "damaged", "adulthood"],
    },

    // Thu Aug 13 · Autoimmune/Inflammatory
    "2026-08-13": {
      mode: "diagnose",
      curriculumYear: 2026,
      title: "Dry Eye Disease",
      accepts: ["dry eye", "dry eyes", "dry eye disease", "dry eye syndrome"],
      symptoms: [
        "A constant low-grade irritation in both eyes",
        "Worse on screens, in wind, and under air conditioning",
        "Much worse by the end of the day than at the start",
        "A gritty feeling, like sand that won't rinse out",
        "Strangely, the eyes water more, not less",
      ],
      // VERIFIED: meibomian gland dysfunction is the most common cause of evaporative
      // dry eye; >2/3 of dry eye disease cases involve MGD signs.
      narrative:
        "Dry eye happens when the tear film — the thin [BLANK] of moisture coating the eye — stops working properly. Sometimes too few tears are made, but more often the tears [BLANK] too quickly because the oily top layer is poor. The exposed surface becomes irritated and [BLANK], which is why this is now understood as an inflammatory condition rather than simply a shortage of water. Confusingly, that irritation can trigger a flood of reflex [BLANK], so watery eyes are a common complaint. Management includes artificial tears, warm compresses, and screen [BLANK].",
      blanks: ["layer", "evaporate", "inflamed", "tears", "breaks"],
      wordBank: ["layer", "evaporate", "inflamed", "tears", "breaks", "bone", "freeze", "numb"],
    },

    // Fri Aug 14 · Acute/Traumatic
    "2026-08-14": {
      mode: "diagnose",
      curriculumYear: 2026,
      title: "Periorbital Hematoma (Black Eye)",
      accepts: ["black eye", "shiner", "periorbital hematoma"],
      symptoms: [
        "It happened during a game, all at once",
        "There's swelling and tenderness on one side of the face",
        "The skin around the eye has gone purple",
        "Over a week it fades through green, then yellow",
        "Blood has pooled under the skin, ringing the eye socket",
      ],
      narrative:
        "A black eye is bruising of the soft tissue around the eye after a blunt [BLANK]. The impact bursts tiny blood [BLANK] beneath the skin, and pooled blood shows through as purple, shifting through green and yellow as the body breaks it [BLANK]. Most are harmless. The red flags are vision changes, an eye that won't move properly, or visible blood pooling in front of the coloured iris — a hyphema (bleeding inside the front [BLANK] of the eye) — any of which needs same-day care. Simple cases are managed with [BLANK] and rest.",
      blanks: ["injury", "vessels", "down", "chamber", "ice"],
      wordBank: ["injury", "vessels", "down", "chamber", "ice", "infection", "bones", "heat"],
    },

    // Sat Aug 15 · Wellness
    "2026-08-15": {
      mode: "wellness",
      curriculumYear: 2026,
      title: "Vision Screening & the Eye Chart",
      accepts: [],
      symptoms: [
        "It's a check, not a diagnosis",
        "It happens at school before the year begins",
        "The familiar letter chart dates back to the 1860s",
        "A result of 20/20 means normal — not perfect",
        "It matters because kids never report blurry vision; they assume everyone sees that way",
      ],
      narrative:
        "A vision screening measures visual acuity (how [BLANK] you see) using a standardized letter chart at a fixed distance. A result of 20/20 means you see at 20 feet what a typical person sees at 20 feet — [BLANK], not perfect; sharper results such as 20/15 exist. School screenings matter because children almost never [BLANK] blurry vision, having nothing to compare it against. Catching a problem like amblyopia early protects vision while the system is still [BLANK]. A failed screening is not a diagnosis — it is a prompt to book a full eye [BLANK].",
      blanks: ["sharply", "normal", "report", "developing", "exam"],
      wordBank: ["sharply", "normal", "report", "developing", "exam", "slowly", "perfect", "finished"],
    },

    // Sun Aug 16 · Research
    "2026-08-16": {
      mode: "wellness",
      curriculumYear: 2026,
      title: "Hearing Aids",
      accepts: [],
      symptoms: [
        "A device that's worn, not implanted",
        "It only works if the ear retains some living cells",
        "It amplifies sound; it doesn't restore normal hearing",
        "Picking speech out of background noise is still its hardest problem",
        "Modern ones filter noise with a processor small enough to sit behind the ear",
      ],
      // VERIFIED: 2024 Lancet Commission lists hearing loss as a major modifiable
      // dementia risk factor. Wording kept as "associated with" deliberately — a UK
      // Biobank hearing-aid/dementia paper was RETRACTED, so do NOT strengthen this
      // to imply hearing aids prevent dementia.
      narrative:
        "A hearing aid captures sound with a tiny microphone, boosts the specific [BLANK] a person struggles to hear, and delivers the result into the ear canal. Because it works by making sound [BLANK], it needs the ear to retain some working hair cells — that requirement is the dividing line between a hearing aid and a cochlear [BLANK]. It doesn't restore normal hearing, and separating speech from background noise remains the hardest problem. Treating hearing loss matters beyond convenience: untreated loss is associated with social [BLANK] and, in research, with faster cognitive [BLANK].",
      blanks: ["frequencies", "louder", "implant", "isolation", "decline"],
      wordBank: ["frequencies", "louder", "implant", "isolation", "decline", "colors", "quieter", "improvement"],
    },

    // Mon Aug 17 · Degenerative/Chronic
    "2026-08-17": {
      mode: "diagnose",
      curriculumYear: 2026,
      title: "Age-Related Macular Degeneration (AMD)",
      accepts: ["macular degeneration", "amd", "age-related macular degeneration", "age related macular degeneration"],
      symptoms: [
        "Reading has become difficult over the past year",
        "Walking around the house is completely fine",
        "Faces have become hard to recognise",
        "Straight door frames and lamp posts look bent or wavy",
        "A blurred smudge parked in the middle of the view that follows the eyes",
      ],
      narrative:
        "AMD damages the macula, the small [BLANK] patch of retina responsible for sharp detail. As it fails, central vision blurs while [BLANK] vision is largely spared — the mirror image of glaucoma. The common dry form involves yellow deposits called [BLANK] accumulating beneath the retina and progresses slowly over years. The less common wet form moves fast: fragile new blood [BLANK] grow and leak fluid. Straight lines appearing wavy is a classic warning sign and should prompt an [BLANK] appointment, because the wet form is treatable when caught quickly.",
      blanks: ["central", "side", "drusen", "vessels", "urgent"],
      wordBank: ["central", "side", "drusen", "vessels", "urgent", "outer", "floaters", "routine"],
    },

    // Tue Aug 18 · Infectious
    "2026-08-18": {
      mode: "diagnose",
      curriculumYear: 2026,
      title: "Hordeolum (Stye)",
      accepts: ["stye", "sty", "hordeolum"],
      symptoms: [
        "Something appeared on the eyelid over a couple of days",
        "The eye itself is fine — the trouble is the lid",
        "There's a red bump right at the edge of the lid",
        "It's tender, and it hurts to touch",
        "It behaves like a pimple on the lash line — it comes to a head",
      ],
      narrative:
        "A stye is an infection of a small [BLANK] at the base of an eyelash or within the eyelid. Bacteria — most often [BLANK] — multiply inside the blocked gland, producing a tender, red, pus-filled bump over a day or two. The feature that separates it from a chalazion is [BLANK]: a stye hurts and a chalazion generally doesn't. Most drain and settle within a week with warm [BLANK] applied several times daily. Squeezing it can drive the infection [BLANK] into the lid and should be avoided.",
      blanks: ["gland", "staph", "pain", "compresses", "deeper"],
      wordBank: ["gland", "staph", "pain", "compresses", "deeper", "muscle", "pollen", "outward"],
    },

    // Wed Aug 19 · Genetic/Congenital
    "2026-08-19": {
      mode: "diagnose",
      curriculumYear: 2026,
      title: "Strabismus (Crossed Eyes)",
      accepts: ["crossed eyes", "cross-eyed", "cross eyed", "strabismus", "squint", "wandering eye"],
      symptoms: [
        "It was noticed in family photographs first",
        "Something is off about the way the eyes sit",
        "The child shuts one eye in bright sunlight",
        "One eye holds the target while the other drifts off it",
        "The two eyes are pointing in different directions",
      ],
      narrative:
        "Strabismus is a misalignment of the eyes. Six extraocular [BLANK] steer each eyeball, and when the two eyes don't work as a coordinated pair, one may turn in, out, up, or down while the other stays on [BLANK]. An adult who develops it sees [BLANK], but a child's brain suppresses the extra image instead — which spares them the double vision but can cause amblyopia in the ignored eye. Treatment depends on the cause: glasses, patching, or [BLANK] on the eye muscles. Treating it early also protects the development of depth [BLANK].",
      blanks: ["muscles", "target", "double", "surgery", "perception"],
      wordBank: ["muscles", "target", "double", "surgery", "perception", "nerves", "autopilot", "single"],
    },

    // Thu Aug 20 · Autoimmune/Inflammatory
    "2026-08-20": {
      mode: "diagnose",
      curriculumYear: 2026,
      title: "Thyroid Eye Disease (Graves' Eye Disease)",
      accepts: ["thyroid eye disease", "graves eye disease", "graves' eye disease", "graves disease", "graves' disease", "thyroid eye"],
      symptoms: [
        "Two separate problems seemed to start around the same time",
        "There's weight loss, a racing heart, and intolerance of heat",
        "The eyes are gritty and watery, with puffy lids",
        "Friends have commented on a wide-eyed staring expression",
        "The eyes themselves are bulging forward, pushed out of their sockets",
      ],
      // VERIFIED: JCEM, StatPearls, EUGOGO — smoking is the strongest modifiable risk
      // factor for thyroid eye disease; smokers with Graves' ~5x more likely to develop it.
      narrative:
        "Thyroid eye disease is an autoimmune condition in which the body's own [BLANK] system attacks tissue behind the eyeball. The muscles and fat inside the [BLANK] swell, pushing the eye forward — a bulging appearance called proptosis (the eye [BLANK] out). It occurs most often alongside Graves' disease, an overactive [BLANK] gland, though it can appear when thyroid levels are normal. Severe cases cause double vision from crowded eye muscles. [BLANK] is the strongest risk factor a patient can actually change, and it makes the disease markedly worse.",
      blanks: ["immune", "socket", "protruding", "thyroid", "Smoking"],
      wordBank: ["immune", "socket", "protruding", "thyroid", "Smoking", "digestive", "eyelid", "sinking"],
    },

    // Fri Aug 21 · Acute/Traumatic
    "2026-08-21": {
      mode: "diagnose",
      curriculumYear: 2026,
      title: "Tympanic Membrane Perforation (Ruptured Eardrum)",
      accepts: ["ruptured eardrum", "perforated eardrum", "burst eardrum", "eardrum rupture", "tympanic membrane perforation", "hole in the eardrum"],
      symptoms: [
        "Something happened to one ear, suddenly",
        "It followed a bad ear infection, a slap to the ear, or a deep dive",
        "Hearing dropped in that ear straight away",
        "There was a little bleeding or drainage afterward",
        "A sharp pain that stopped all at once, the instant it happened",
      ],
      narrative:
        "The eardrum, or tympanic [BLANK], is the taut tissue that vibrates when sound reaches it. It can tear from a sudden change in [BLANK] — a blow to the ear, a dive, an explosion — or from an infection that builds fluid behind it until the drum gives way. In that second case the sharp pain often stops [BLANK] at the moment of rupture, because the pressure is finally released. Hearing drops and there may be brief bleeding or drainage. Most perforations heal on their [BLANK] within weeks, and the ear must be kept [BLANK] while they do.",
      blanks: ["membrane", "pressure", "suddenly", "own", "dry"],
      wordBank: ["membrane", "pressure", "suddenly", "own", "dry", "muscle", "temperature", "wet"],
    },

    // Sat Aug 22 · Wellness
    "2026-08-22": {
      mode: "wellness",
      curriculumYear: 2026,
      title: "UV Protection & Sunglasses",
      accepts: [],
      symptoms: [
        "The risk is invisible and builds up quietly",
        "It reaches you even on completely overcast days",
        "Across a lifetime it raises the risk of cataracts",
        "How dark the lens is tells you nothing about the protection",
        "The only thing worth checking on the label is 100% UV blocking",
      ],
      // CONTESTED: repeated widely by eye-care bodies, but a 2024 Scientific Reports
      // modelling study found pupil dilation does NOT importantly raise UV influx.
      // Hedged rather than asserted. Revisit if better evidence appears.
      narrative:
        "Ultraviolet light damages the eyes as well as the skin, and exposure adds up across a [BLANK]. Long-term exposure raises the risk of [BLANK] and of growths on the surface of the eye. Intense short-term exposure — snow or water glare — can cause photokeratitis, essentially a [BLANK] on the cornea. The single thing worth checking on a label is that the lenses block 100% of [BLANK]. Lens darkness is unrelated to protection, and a dark lens without UV blocking is often said to be [BLANK] than none, because the dimness opens the pupil wider — though recent modelling questions how much that actually matters.",
      blanks: ["lifetime", "cataracts", "sunburn", "UV", "worse"],
      wordBank: ["lifetime", "cataracts", "sunburn", "UV", "worse", "week", "infections", "better"],
    },

    // Sun Aug 23 · Research
    "2026-08-23": {
      mode: "wellness",
      curriculumYear: 2026,
      title: "Gene Therapy for Inherited Blindness",
      accepts: [],
      symptoms: [
        "It treats the cause rather than managing the symptoms",
        "It's a one-time injection, not an ongoing drug",
        "A harmless virus delivers a working copy of a gene",
        "The eye turned out to be an unusually good place to try this",
        "It aims to preserve the vision that remains, not restore what's gone",
      ],
      // VERIFIED: FDA approved voretigene neparvovec (Luxturna) 19 Dec 2017 — first US
      // gene therapy for a genetic disease. AAV vector, subretinal. Corrected 2026-08-12:
      // earlier draft wrongly said it doesn't improve vision; trials showed functional gains.
      narrative:
        "Gene therapy for inherited retinal disease works by delivering a working copy of a faulty [BLANK] into cells at the back of the eye. A harmless modified [BLANK] carries the cargo and is injected beneath the retina. The eye is an unusually good target: it is small, easy to reach, easy to [BLANK] with imaging, and partly shielded from the immune system, so a tiny dose can be used. The first therapy of this kind approved in the United States treats a retinal condition caused by variants in the RPE65 gene. In trials it measurably improved patients' ability to navigate in dim light, though it cannot [BLANK] cells that have already died, which is why treating early matters; trials continue for other [BLANK].",
      blanks: ["gene", "virus", "monitor", "restore", "conditions"],
      wordBank: ["gene", "virus", "monitor", "restore", "conditions", "protein", "bacterium", "hide"],
    },

    // Mon Aug 24 · Degenerative/Chronic
    "2026-08-24": {
      mode: "diagnose",
      curriculumYear: 2026,
      title: "Diabetic Retinopathy",
      accepts: ["diabetic retinopathy", "diabetic eye disease"],
      symptoms: [
        "This person has had a chronic condition for over a decade",
        "For years there were no eye symptoms whatsoever",
        "Vision is sharp some days and patchy on others",
        "Dark floating spots have started to appear",
        "Fragile new vessels are sprouting at the back of the eye and leaking",
      ],
      // VERIFIED: CDC — leading cause of blindness in working-age adults
      narrative:
        "Years of high blood [BLANK] damage the tiny vessels feeding the retina. Weakened vessels leak and bleed, and in advanced disease the oxygen-starved retina sprouts fragile new ones — neovascularization (abnormal new vessel [BLANK]) — which bleed easily and can drag the retina loose. It is the leading cause of blindness in [BLANK]-age adults. Crucially it is often symptomless until advanced, which is why annual dilated eye [BLANK] are recommended for everyone with diabetes. Treatment includes laser and injections that suppress abnormal vessel [BLANK].",
      blanks: ["sugar", "formation", "working", "exams", "growth"],
      wordBank: ["sugar", "formation", "working", "exams", "growth", "pressure", "removal", "retirement"],
    },

    // Tue Aug 25 · Infectious
    "2026-08-25": {
      mode: "diagnose",
      curriculumYear: 2026,
      title: "Otitis Externa (Swimmer's Ear)",
      accepts: ["swimmer's ear", "swimmers ear", "otitis externa", "outer ear infection"],
      symptoms: [
        "One ear started bothering them in late summer",
        "It appeared a few days into a week of swimming",
        "The canal itched for a day, then began to ache",
        "There's no fever, and hearing is only slightly muffled",
        "Tugging the outer ear makes the pain dramatically worse",
      ],
      narrative:
        "Swimmer's ear is an infection of the outer ear [BLANK] — the tube running from the opening to the eardrum. Water trapped after swimming softens the skin lining it and lets [BLANK] take hold. The sign that separates it from a middle-ear infection is where it hurts: [BLANK] the outer ear or pressing the small flap in front of it causes sharp pain. Cotton swabs make it worse by scraping the skin and pushing [BLANK] deeper. It's treated with antibiotic ear drops, and prevented simply by [BLANK] the ears after swimming.",
      blanks: ["canal", "bacteria", "tugging", "wax", "drying"],
      wordBank: ["canal", "bacteria", "tugging", "wax", "drying", "drum", "pollen", "soaking"],
    },

    // Wed Aug 26 · Genetic/Congenital
    "2026-08-26": {
      mode: "diagnose",
      curriculumYear: 2026,
      title: "Nasolacrimal Duct Obstruction (Blocked Tear Duct)",
      accepts: ["blocked tear duct", "blocked tear ducts", "clogged tear duct", "tear duct blockage", "nasolacrimal duct obstruction"],
      symptoms: [
        "The parents noticed it within the first few weeks of life",
        "It affects one eye only",
        "That eye is permanently wet",
        "Tears spill down the cheek even when the baby is perfectly content",
        "Sticky lashes each morning — but the white of the eye stays white",
      ],
      // VERIFIED: StatPearls — ~70% symptom-free by 3 months, >90% by first birthday.
      // "large majority" is if anything an understatement.
      narrative:
        "Tears normally drain from the inner corner of the eye down a small duct into the [BLANK]. When that duct is blocked the tears have nowhere to go and spill onto the cheek — a symptom called epiphora (constant [BLANK]). It is very common in newborns, whose ducts are frequently not fully [BLANK] at birth, and the large majority clear up by themselves during the first year. Gentle [BLANK] over the tear sac can help. The clue separating it from an infection is that the eye waters while the white stays [BLANK]; a red, tender lump at the inner corner means infection and needs care.",
      blanks: ["nose", "watering", "open", "massage", "white"],
      wordBank: ["nose", "watering", "open", "massage", "white", "throat", "itching", "closed"],
    },

    // Thu Aug 27 · Autoimmune/Inflammatory
    "2026-08-27": {
      mode: "diagnose",
      curriculumYear: 2026,
      title: "Chalazion (Eyelid Cyst)",
      accepts: ["chalazion", "eyelid cyst", "meibomian cyst"],
      symptoms: [
        "Something has been sitting on the eyelid for weeks now",
        "It grew slowly and hasn't changed much recently",
        "It's a firm lump, set back from the lash line",
        "It doesn't really hurt, even when pressed",
        "It never came to a head the way a pimple would",
      ],
      narrative:
        "A chalazion is a firm lump in the eyelid caused by a blocked meibomian [BLANK] — one of the oil glands that stop the tear film evaporating. When the opening clogs, trapped oil seeps into surrounding tissue and the body walls it off with an [BLANK] reaction rather than an infection. That is why it is usually [BLANK], unlike a stye. Most shrink over weeks with warm [BLANK] and gentle massage. Stubborn ones can be [BLANK] by a doctor through a small incision on the inner surface of the lid.",
      blanks: ["gland", "inflammatory", "painless", "compresses", "drained"],
      wordBank: ["gland", "inflammatory", "painless", "compresses", "drained", "muscle", "allergic", "painful"],
    },

    // Fri Aug 28 · Acute/Traumatic
    "2026-08-28": {
      mode: "diagnose",
      curriculumYear: 2026,
      title: "Corneal Abrasion (Scratched Eye)",
      accepts: ["corneal abrasion", "scratched eye", "scratched cornea", "corneal scratch", "eye scratch"],
      symptoms: [
        "It came on the instant something caught the eye",
        "Only one eye is affected",
        "Bright light is suddenly unbearable",
        "Tears are streaming and the eye won't stay open",
        "It feels like something is still in there, even after rinsing it out",
      ],
      // VERIFIED: AAFP — most corneal abrasions heal in 24-72 hours. Corrected from
      // "one to two days", which understated the standard range.
      narrative:
        "A corneal abrasion is a scratch on the [BLANK], the clear front surface of the eye. That surface carries one of the densest supplies of [BLANK] endings in the body, which is why even a tiny scratch causes severe pain, streaming tears, light sensitivity, and a stubborn feeling that something is still [BLANK] in the eye. Most heal within one to three [BLANK] — the cornea repairs itself faster than almost any tissue we have. Contact lenses must stay out until it heals, and the eye should not be [BLANK], which widens the injury.",
      blanks: ["cornea", "nerve", "stuck", "days", "rubbed"],
      wordBank: ["cornea", "nerve", "stuck", "days", "rubbed", "retina", "blood", "months"],
    },

    // Sat Aug 29 · Wellness
    "2026-08-29": {
      mode: "wellness",
      curriculumYear: 2026,
      title: "Earwax Care",
      accepts: [],
      symptoms: [
        "Most people are doing this wrong, with the best intentions",
        "The stuff being removed is protective, not dirt",
        "The ear canal cleans itself, slowly, without any help",
        "Cotton swabs usually push it further in",
        "If it does block, softening drops beat digging it out",
      ],
      narrative:
        "Earwax, or cerumen (the waxy [BLANK] made by glands in the ear canal), is produced deliberately. It traps dust, repels [BLANK], and is mildly antibacterial — it is a protection, not a mess. The canal is self-cleaning: skin migrates slowly outward carrying old wax with it, so most people need do nothing at [BLANK]. Cotton swabs tend to push wax [BLANK] against the eardrum, a common cause of blockage and muffled hearing. If wax does build up, softening drops or removal by a clinician is far safer than [BLANK] it out.",
      blanks: ["substance", "water", "all", "inward", "digging"],
      wordBank: ["substance", "water", "all", "inward", "digging", "bone", "sound", "outward"],
    },

    // Sun Aug 30 · Research
    "2026-08-30": {
      mode: "wellness",
      curriculumYear: 2026,
      title: "Blue Light: What the Evidence Says",
      accepts: [],
      symptoms: [
        "A case where the marketing ran well ahead of the evidence",
        "The overwhelming source of it is the sun, not screens",
        "Its best-established effect is on sleep, not on the eye",
        "Reviews haven't found good evidence that filter glasses reduce eye strain",
        "Most screen fatigue is better explained by reduced blinking and close focus",
      ],
      // VERIFIED: Cochrane 2023 (17 RCTs) — lenses probably make no difference to eye
      // strain, visual performance or sleep. Note: macular health was NOT evaluated,
      // so "no evidence of harm" would have overstated it. Reworded accordingly.
      narrative:
        "Blue light is the high-energy end of the visible [BLANK]. The overwhelming majority of what reaches your eyes comes from the [BLANK] — a phone emits a tiny fraction as much. Its best-established effect is on sleep: evening light suppresses melatonin (the hormone signalling [BLANK]) and can push the body clock later. Despite heavy marketing of blue-light filtering lenses, a major review found they don't measurably reduce eye strain — and could reach no conclusion about whether screen light [BLANK] the retina, because the studies never measured it. Most screen fatigue is better explained by reduced [BLANK] and sustained close focusing.",
      blanks: ["spectrum", "sun", "night", "damages", "blinking"],
      wordBank: ["spectrum", "sun", "night", "damages", "blinking", "shadow", "moon", "morning"],
    },

    // Mon Aug 31 · Degenerative/Chronic
    "2026-08-31": {
      mode: "diagnose",
      curriculumYear: 2026,
      title: "Presbyopia (Age-Related Farsightedness)",
      accepts: ["presbyopia", "age-related farsightedness", "reading vision loss"],
      symptoms: [
        "It started in the early forties",
        "Distance vision is completely unchanged",
        "Small print blurs in a dim restaurant but is fine in bright light",
        "The menu is suddenly much easier to read at arm's length",
        "It happens to essentially everyone, eventually",
      ],
      narrative:
        "Presbyopia is the gradual loss of the eye's ability to focus on [BLANK] objects. The lens stiffens with age and the ciliary muscle reshaping it grows less effective, so the lens can no longer change [BLANK] enough to bring close work into focus. It usually becomes noticeable in the early [BLANK], and unlike a disease it happens to essentially [BLANK]. It's corrected with reading glasses, bifocals, or multifocal contact lenses — and it is the reason [BLANK] doesn't free most people from glasses for life.",
      blanks: ["near", "shape", "forties", "everyone", "LASIK"],
      wordBank: ["near", "shape", "forties", "everyone", "LASIK", "distant", "color", "twenties"],
    },
  },
};

export default august2026;
