// PATHOLOGY SORTER — August 2026 · 👁️ The Eyes & Ears
//
// @unreviewed — clinician sign-off required before launch (see CONTENT.md).
//
// Keyed by ISO date, one set per diagnose day. Gate on `mode === "diagnose"`.
//
// ───────────────────────────────────────────────────────────────────────────
// THE DESIGN RULE THAT MAKES THIS WORTH PLAYING
//
// The FALSE findings are not random. Every one is drawn from the condition's
// NEAREST NEIGHBOUR — the thing it actually gets confused with. Swiping wrong
// therefore teaches the discriminator, which is the same principle behind the
// word-bank distractors in the Daily Case.
//
//   Stye        → false findings come from chalazion   (painless, slow)
//   Swimmer's   → false findings come from otitis media (fever, follows a cold)
//   Allergic    → false findings come from pink eye     (contagious, one eye first)
//
// Every false finding carries a `why` explaining the distinction. That string is
// the actual teaching moment — write it as carefully as the narrative.
//
// SHAPE: 8 findings per case, 5 present / 3 absent. Keep each under ~60 chars;
// these render as swipe cards, not paragraphs.
// ───────────────────────────────────────────────────────────────────────────

export type Finding = {
  text: string;
  present: boolean;
  why?: string; // shown when the player swipes wrong — required on all `false`
};

export const august2026Sorter: Record<string, Finding[]> = {
  // ── Mon · Degenerative ────────────────────────────────────────────────
  "2026-08-03": [
    { text: "Vision clouding gradually over years", present: true },
    { text: "Halos around lights when driving at night", present: true },
    { text: "Colours looking faded or yellowed", present: true },
    { text: "No pain at all", present: true },
    { text: "Glare worse on bright days", present: true },
    { text: "Sudden onset over a few hours", present: false, why: "Cataracts take years. Sudden change points to a detachment or a vascular event." },
    { text: "Side vision lost first", present: false, why: "That's glaucoma. Cataracts blur the whole field, not the edges." },
    { text: "Severe eye pain with nausea", present: false, why: "That's acute angle-closure glaucoma — an emergency, and a different disease." },
  ],

  "2026-08-10": [
    { text: "Raised pressure inside the eye", present: true },
    { text: "Vision lost at the edges first", present: true },
    { text: "No pain and no early symptoms", present: true },
    { text: "Found at a routine eye check", present: true },
    { text: "Damage that cannot be reversed", present: true },
    { text: "Central vision blurs first", present: false, why: "That's macular degeneration. Glaucoma works inwards from the edges." },
    { text: "Straight lines appear wavy", present: false, why: "Distortion is a macular sign. Glaucoma quietly removes field instead." },
    { text: "Vision improves with brighter light", present: false, why: "Light helps cataract and presbyopia. It does nothing for lost nerve fibres." },
  ],

  "2026-08-17": [
    { text: "Blurred smudge in the centre of vision", present: true },
    { text: "Straight door frames looking bent", present: true },
    { text: "Difficulty recognising faces", present: true },
    { text: "Side vision unaffected", present: true },
    { text: "Getting around the house still easy", present: true },
    { text: "Tunnel vision", present: false, why: "The opposite pattern — that's glaucoma. AMD takes the centre and spares the edges." },
    { text: "Eye pain and redness", present: false, why: "AMD is painless. Pain and redness suggest inflammation or raised pressure." },
    { text: "Symptoms appearing before age 40", present: false, why: "It's age-related. Early central loss suggests a different retinal disease." },
  ],

  "2026-08-24": [
    { text: "Long history of diabetes", present: true },
    { text: "Dark floating spots appearing", present: true },
    { text: "Vision sharp some days, patchy others", present: true },
    { text: "Fragile new vessels at the back of the eye", present: true },
    { text: "No symptoms at all for years beforehand", present: true },
    { text: "Sudden painful red eye", present: false, why: "Retinopathy is painless. A red painful eye is a different problem entirely." },
    { text: "Improves when blood sugar is corrected quickly", present: false, why: "Rapid glucose correction can briefly make it look worse before it settles." },
    { text: "Affects one eye only", present: false, why: "Blood sugar reaches both eyes. One-sided change suggests something else." },
  ],

  "2026-08-31": [
    { text: "Holding print at arm's length", present: true },
    { text: "Started in the early forties", present: true },
    { text: "Small print fine in bright light, blurred in dim", present: true },
    { text: "Distance vision unchanged", present: true },
    { text: "Happens to essentially everyone", present: true },
    { text: "Progresses to blindness if untreated", present: false, why: "It isn't a disease and doesn't threaten sight — it's the lens stiffening with age." },
    { text: "Prevented by laser vision correction", present: false, why: "LASIK corrects distance focus. It doesn't stop the lens stiffening later." },
    { text: "Affects one eye more than the other", present: false, why: "Both lenses age together. Marked asymmetry points elsewhere." },
  ],

  // ── Tue · Infectious ──────────────────────────────────────────────────
  "2026-08-04": [
    { text: "Ear pain worse when lying down", present: true },
    { text: "Started a few days after a cold", present: true },
    { text: "Fever in a young child", present: true },
    { text: "Muffled hearing on one side", present: true },
    { text: "Red, bulging eardrum", present: true },
    { text: "Pain worsens when the outer ear is tugged", present: false, why: "That's swimmer's ear — an outer canal infection. The middle ear is behind the drum." },
    { text: "Follows a week of swimming", present: false, why: "Water in the canal causes outer ear infection. This one follows a cold." },
    { text: "Itching in the ear canal before the pain", present: false, why: "Canal itch precedes otitis externa. Middle ear infection starts with pressure." },
  ],

  "2026-08-11": [
    { text: "White of the eye turning pink", present: true },
    { text: "Lashes crusted shut on waking", present: true },
    { text: "Started in one eye, spread to the other", present: true },
    { text: "Others nearby have the same thing", present: true },
    { text: "Gritty rather than painful", present: true },
    { text: "Intense itching is the worst symptom", present: false, why: "Itch dominance points to allergy. Infection irritates more than it itches." },
    { text: "Flares every spring and settles indoors", present: false, why: "Seasonal pattern means allergy. Infection doesn't follow the pollen count." },
    { text: "Vision noticeably reduced", present: false, why: "Conjunctivitis spares vision. Reduced sight means something deeper is involved." },
  ],

  "2026-08-18": [
    { text: "Tender red bump at the lash line", present: true },
    { text: "Came up over a day or two", present: true },
    { text: "Painful to touch", present: true },
    { text: "Comes to a head like a pimple", present: true },
    { text: "Settles within about a week", present: true },
    { text: "Completely painless", present: false, why: "Painless points to a chalazion — a blocked gland, not an active infection." },
    { text: "Grew slowly over several weeks", present: false, why: "Slow growth is the chalazion pattern. A stye arrives fast." },
    { text: "Sits well back from the lash line", present: false, why: "Position matters: chalazia sit deeper in the lid, styes at the margin." },
  ],

  "2026-08-25": [
    { text: "Ear canal itched, then began to ache", present: true },
    { text: "Appeared days into a week of swimming", present: true },
    { text: "Tugging the outer ear is sharply painful", present: true },
    { text: "No fever", present: true },
    { text: "Hearing only slightly muffled", present: true },
    { text: "Followed a head cold", present: false, why: "A preceding cold suggests middle ear infection. This one follows water." },
    { text: "Red bulging eardrum behind the canal", present: false, why: "That's the middle ear. Swimmer's ear inflames the canal in front of the drum." },
    { text: "High fever in a distressed toddler", present: false, why: "That picture fits acute otitis media, not an outer canal infection." },
  ],

  // ── Wed · Genetic / Congenital ────────────────────────────────────────
  "2026-08-05": [
    { text: "Present since birth", present: true },
    { text: "Red and green hard to tell apart", present: true },
    { text: "Runs down the family through the mother", present: true },
    { text: "Far more common in men", present: true },
    { text: "Stable — never gets worse", present: true },
    { text: "Developed in adulthood", present: false, why: "Acquired colour change in adulthood is a different problem and needs investigating." },
    { text: "Affects one eye only", present: false, why: "Inherited colour deficiency affects both eyes equally. One-sided change is acquired." },
    { text: "The world appears in black and white", present: false, why: "Complete colour blindness is very rare. Most people confuse shades, not lose colour." },
  ],

  "2026-08-12": [
    { text: "One eye sees clearly, the other doesn't", present: true },
    { text: "Both eyes look structurally healthy", present: true },
    { text: "Picked up at a school vision screen", present: true },
    { text: "Child squints or covers one eye", present: true },
    { text: "Treated by patching the stronger eye", present: true },
    { text: "The weak eye is physically damaged", present: false, why: "The eye is normal — it's the brain wiring that never fully developed." },
    { text: "Treatment works equally well in adults", present: false, why: "There's a critical window in childhood. After it closes, patching does far less." },
    { text: "Both eyes equally affected", present: false, why: "Amblyopia is the brain favouring one eye over the other. It's asymmetric by definition." },
  ],

  "2026-08-19": [
    { text: "Two eyes pointing in different directions", present: true },
    { text: "Child shuts one eye in bright sunlight", present: true },
    { text: "Noticed in family photographs", present: true },
    { text: "Six eye muscles failing to work as a pair", present: true },
    { text: "Can lead to a lazy eye if untreated", present: true },
    { text: "Child complains of double vision", present: false, why: "Children suppress the second image, so they rarely complain. Adults do see double." },
    { text: "Always requires surgery", present: false, why: "Many cases correct with glasses alone, depending on the cause." },
    { text: "The eyes themselves are diseased", present: false, why: "The eyes are usually healthy — it's the alignment and its control that's off." },
  ],

  "2026-08-26": [
    { text: "Newborn with one constantly wet eye", present: true },
    { text: "Tears spill even when the baby is content", present: true },
    { text: "Sticky lashes each morning", present: true },
    { text: "White of the eye stays white", present: true },
    { text: "Most open by the first birthday", present: true },
    { text: "The white of the eye is red and inflamed", present: false, why: "A red eye means infection or irritation. A blocked duct leaves the eye white." },
    { text: "Both eyes affected equally", present: false, why: "Usually one side. Bilateral watering has other explanations." },
    { text: "Requires urgent surgery", present: false, why: "The large majority resolve on their own. Probing is for the ones that don't." },
  ],

  // ── Thu · Autoimmune / Inflammatory ───────────────────────────────────
  "2026-08-06": [
    { text: "Both eyes affected at once", present: true },
    { text: "Intense itching is the worst part", present: true },
    { text: "Flares outdoors in pollen season", present: true },
    { text: "Runny nose alongside", present: true },
    { text: "Not contagious", present: true },
    { text: "Spread to a sibling within days", present: false, why: "Allergy isn't catching. Household spread points to infectious conjunctivitis." },
    { text: "Thick discharge gluing the lashes shut", present: false, why: "Thick discharge suggests bacterial infection. Allergy waters rather than oozes." },
    { text: "Started in one eye and moved to the other", present: false, why: "Sequential spread is the infection pattern. Allergy hits both simultaneously." },
  ],

  "2026-08-13": [
    { text: "Gritty feeling like sand", present: true },
    { text: "Worse on screens and in wind", present: true },
    { text: "Eyes water more, not less", present: true },
    { text: "Worse by the end of the day", present: true },
    { text: "Both eyes, over months", present: true },
    { text: "Thick yellow discharge", present: false, why: "Discharge suggests infection. Dry eye produces watery reflex tearing." },
    { text: "Sudden onset overnight", present: false, why: "Dry eye builds gradually. Overnight onset points to infection or injury." },
    { text: "Relieved by rubbing the eyes", present: false, why: "Rubbing gives brief relief then worsens irritation and can damage the surface." },
  ],

  "2026-08-20": [
    { text: "Eyes bulging forward", present: true },
    { text: "Staring appearance others notice", present: true },
    { text: "Gritty, watery eyes with puffy lids", present: true },
    { text: "Weight loss and a racing heart", present: true },
    { text: "Smoking makes it markedly worse", present: true },
    { text: "Resolves as soon as thyroid levels normalise", present: false, why: "Eye disease can persist or even appear when thyroid levels are already normal." },
    { text: "Affects one eye only", present: false, why: "Usually both, though often asymmetrically. Strictly one-sided bulging needs other causes excluded." },
    { text: "Painless throughout", present: false, why: "The active phase commonly involves ache, pressure, and grittiness." },
  ],

  "2026-08-27": [
    { text: "Firm lump set back from the lash line", present: true },
    { text: "Grew slowly over weeks", present: true },
    { text: "Doesn't really hurt", present: true },
    { text: "Never came to a head", present: true },
    { text: "Caused by a blocked oil gland", present: true },
    { text: "Very tender to touch", present: false, why: "Tenderness points to a stye — an active infection rather than a blocked gland." },
    { text: "Appeared over a day or two", present: false, why: "Rapid onset is the stye pattern. Chalazia build slowly." },
    { text: "Clears quickly with antibiotics", present: false, why: "It isn't an infection, so antibiotics generally don't help. Warm compresses do." },
  ],

  // ── Fri · Acute / Traumatic ───────────────────────────────────────────
  "2026-08-07": [
    { text: "Sudden shower of new floaters", present: true },
    { text: "Flashes of light in a dark room", present: true },
    { text: "Dark curtain moving across vision", present: true },
    { text: "Completely painless", present: true },
    { text: "Needs surgery urgently", present: true },
    { text: "Severe eye pain", present: false, why: "It's painless — which is exactly why people delay. Painless does not mean safe." },
    { text: "Vision returns to normal within hours", present: false, why: "It doesn't self-correct. Delay costs vision permanently." },
    { text: "Comes on gradually over months", present: false, why: "Gradual central change suggests AMD. Detachment happens over hours to days." },
  ],

  "2026-08-14": [
    { text: "Purple bruising around the eye socket", present: true },
    { text: "Followed a blow to the face", present: true },
    { text: "Swelling and tenderness", present: true },
    { text: "Fades through green and yellow", present: true },
    { text: "Vision unaffected", present: true },
    { text: "Blood pooling in front of the iris", present: false, why: "That's a hyphema — bleeding inside the eye, and it needs same-day assessment." },
    { text: "Eye won't move fully in all directions", present: false, why: "Restricted movement can mean a fracture trapping muscle. Not a simple bruise." },
    { text: "Both eyes bruised after a single blow", present: false, why: "Bruising around both eyes after head injury can signal a skull base fracture." },
  ],

  "2026-08-21": [
    { text: "Sharp pain that stopped abruptly", present: true },
    { text: "Hearing dropped in that ear", present: true },
    { text: "Small amount of drainage", present: true },
    { text: "Followed a dive or a blow to the ear", present: true },
    { text: "Usually heals on its own", present: true },
    { text: "Pain steadily worsening over days", present: false, why: "Pain typically stops at rupture as pressure releases. Worsening pain suggests infection." },
    { text: "Should be treated with drops straight away", present: false, why: "Nothing goes in a perforated ear unless a clinician has looked and prescribed it." },
    { text: "Swimming is fine while it heals", present: false, why: "The ear must stay dry. Water through a perforation risks infection." },
  ],

  "2026-08-28": [
    { text: "Sensation of something still in the eye", present: true },
    { text: "Streaming tears", present: true },
    { text: "Bright light unbearable", present: true },
    { text: "Started the instant something caught the eye", present: true },
    { text: "Heals within a few days", present: true },
    { text: "Relieved by rubbing the eye", present: false, why: "Rubbing widens the injury. The urge is strong and should be resisted." },
    { text: "Contact lenses can stay in while it heals", present: false, why: "Lenses stay out until healed and cleared — infection risk is higher otherwise." },
    { text: "Painless", present: false, why: "The cornea is one of the most densely innervated surfaces in the body. It hurts." },
  ],
};

export default august2026Sorter;
