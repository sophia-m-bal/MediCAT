// TRIVIA - August 2026
//
// NOTE: this is NOT the same file as src/data/months/2026-08.ts. That one holds
// the Daily Case content (clues, narratives, word banks). This one holds only
// the "Did You Know?" trivia shown on the report card afterwards. Same date
// keys, different data, separate folders.
// ---------------------------------------------------------------------------
// AUGUST 2026 · 👁️ The Eyes & Ears - "Did You Know?" trivia
//
// One entry per day, keyed by ISO date, tied to that day's case. Shown on the
// report card after the round is complete.
//
// HOUSE STYLE (keep for other months):
//  - Surprising, not clinical. This is the reward beat, not more teaching.
//  - Etymology, history, and "wait, really?" facts land best. Straight
//    restatements of the narrative do not.
//  - 2-3 sentences. The card is small.
//  - Never advice. "That's worth a phone call" is the outer limit.
//  - No numbers unless the number IS the fact - numbers are where accuracy
//    goes wrong (see AUTHORING.md 6.1).
//
// VERIFIED entries were checked against a source this session. // VERIFY
// entries are plausible but unchecked - resolve before public launch.
// ---------------------------------------------------------------------------

export const august2026Trivia: Record<string, string> = {
  // Sat · The 20-20-20 Rule
  // VERIFY: blink-rate figures
  "2026-08-01":
    "You blink somewhere around 15 to 20 times a minute normally, and far less than that while reading a screen. Your eyes aren't tired from the effort - they're drying out.",

  // Sun · LASIK
  // VERIFY: keratomileusis etymology (kerato- cornea + smileusis carving)
  "2026-08-02":
    "LASIK is short for laser-assisted in situ keratomileusis. That last word is Greek for cornea-carving - a startlingly literal description of what the laser does.",

  // Mon · Cataracts
  // VERIFY: Greek katarraktes = waterfall/portcullis
  "2026-08-03":
    "\"Cataract\" comes from the Greek for waterfall. Early physicians thought the cloudiness was liquid pouring down inside the eye and setting behind the pupil.",

  // Tue · Otitis Media
  "2026-08-04":
    "Most children simply grow out of ear infections, and it's largely plumbing. The tube draining the middle ear starts short and nearly level, then lengthens and tilts as the skull grows - so it finally drains properly.",

  // Wed · Color Vision Deficiency
  // VERIFIED: Royal Society, Science 1995 (Hunt/Mollon) - 1794 first paper,
  // 1844 autopsy found the humour colourless, 1995 DNA showed deuteranopia.
  "2026-08-05":
    "John Dalton - the father of atomic theory - wrote the first scientific paper on colour blindness in 1794, about himself. He believed the jelly inside his eye was tinted blue and asked for it to be examined after his death. It wasn't tinted at all. In 1995, DNA from his preserved eye finally settled it: he was missing the gene for the green pigment.",

  // Thu · Allergic Conjunctivitis
  "2026-08-06":
    "The showiest flowers are almost never the ones that set off hay fever. Bright petals exist to attract insects, so that pollen is heavy and sticky. What actually reaches your eyes comes from drab, wind-pollinated plants - grasses, ragweed, and trees nobody looks at.",

  // Fri · Retinal Detachment
  "2026-08-07":
    "The retina isn't really part of the eye - it's part of the brain. It grows outward from the developing brain in the embryo, which makes it the only piece of the central nervous system a doctor can look at directly, without surgery.",

  // Sat · Preventing Noise-Induced Hearing Loss
  "2026-08-08":
    "Birds and fish regrow their inner-ear hair cells after damage. Mammals lost that trick somewhere along the way, and working out why - and whether it can be switched back on - is an active field of research.",

  // Sun · Cochlear Implants
  // VERIFIED + CORRECTED 2026-12-30 — the superlative was wrong.
  // Was: "the first recorded instance of hearing produced by electricity."
  // Volta's 1800 self-experiment is NOT the first. Benjamin Wilson, the English
  // portraitist and electricity researcher, discharged a Leyden jar across a
  // deaf woman's head in 1748 — "the first extra-auricular electrical
  // stimulation", per Eshraghi/Mudry and the JAMA Otolaryngol retrospective
  // "The Early History of the Cochlear Implant". Volta is still routinely
  // credited as the first to evoke an auditory sensation with a battery, so the
  // text now says "usually credited" rather than asserting a first outright.
  // He also declined to repeat it, fearing a shock to the brain — that detail
  // is from his own account and is better than the superlative was.
  "2026-08-09":
    "Around 1800, Alessandro Volta wired his own battery to two metal rods and put them in his ears. He reported a jolt, then a sound like thick soup boiling, and was far too alarmed to try it twice. He is usually credited with the first electrically produced hearing, though an English painter had discharged a jar of static across a deaf woman's head fifty years earlier.",

  // Mon · Glaucoma
  // VERIFY: Greek glaukos = pale blue-grey gleam
  "2026-08-10":
    "\"Glaucoma\" comes from glaukos, Greek for a pale blue-grey gleam - the colour ancient physicians noticed in an affected eye. They named the disease after a sign that only appears at the very end of it.",

  // Tue · Conjunctivitis (Pink Eye)
  // VERIFIED 2026-12-30 - Fleming described lysozyme in 1922 and penicillin in 1928, so the
  // six-year gap is right. The nasal-mucus-on-a-culture-plate story is his own
  // account and is standard in the literature.
  "2026-08-11":
    "Your tears contain lysozyme, an enzyme that ruptures bacteria. Alexander Fleming found it in 1922 - six years before penicillin - when he had a cold and a drip from his nose cleared a patch in a bacterial culture.",

  // Wed · Amblyopia
  // VERIFY: Hubel & Wiesel, Nobel Prize in Physiology or Medicine 1981
  "2026-08-12":
    "The reason patching works on children and not on adults won a Nobel Prize. Hubel and Wiesel showed that the brain's visual wiring is laid down during a narrow window early in life - and that once it closes, it can't easily be redrawn.",

  // Thu · Dry Eye Disease
  // VERIFY: three tear types; protein differences in emotional tears
  "2026-08-13":
    "You make three different kinds of tears: the ones keeping your eyes wet all day, the ones that flush out onion fumes and grit, and the ones that come with feeling. Only the last kind has a distinct protein makeup - and humans appear to be the only animal that produces them.",

  // Fri · Black Eye
  "2026-08-14":
    "The colours of a bruise are your body taking blood apart. Purple is haemoglobin, green is biliverdin, yellow is bilirubin - the same pigments that colour bile and urine. You're watching your own recycling happen on a one-week schedule.",

  // Sat · Vision Screening & the Eye Chart
  // VERIFIED 2026-12-30 - Snellen published the optotypes in 1862 and built them on a 5x5 grid
  // with stroke width one-fifth of letter height. Both specifics check out.
  "2026-08-15":
    "The letters on an eye chart aren't a typeface. They're optotypes, drawn on a five-by-five grid so that every stroke is exactly one-fifth of the letter's height. Snellen worked them out in 1862 and we're still reading them.",

  // Sun · Hearing Aids
  // VERIFY: Beethoven's ear trumpets and the piano-rod bone-conduction story
  "2026-08-16":
    "Before electronics there was the ear trumpet, and Beethoven owned several. He also reportedly clenched a rod attached to his piano between his teeth to feel the notes through his jaw - bone conduction, long before anyone had a name for it.",

  // Mon · Age-Related Macular Degeneration
  // VERIFIED 2026-12-30 - Marc Amsler's grid dates to 1945. The self-test instructions as
  // written (cover one eye, fix on the centre dot, watch for distortion or a
  // missing patch) match how it is actually used.
  "2026-08-17":
    "One of the most useful tests in ophthalmology is a square of graph paper. The Amsler grid, from 1945: cover one eye, stare at the centre dot, and if the lines bend or a patch goes missing, that's worth a phone call.",

  // Tue · Stye
  "2026-08-18":
    "The medical name for a stye is hordeolum - Latin for \"little grain of barley.\" Physicians have been calling it a barleycorn on the eyelid for roughly two thousand years.",

  // Wed · Strabismus
  // VERIFY: effective range of stereopsis
  "2026-08-19":
    "Two-eyed depth perception only really operates out to about six metres. Beyond that your brain switches entirely to other cues - relative size, motion, perspective - which is why people with sight in one eye judge distance perfectly well on an open road.",

  // Thu · Thyroid Eye Disease
  // VERIFIED 2026-12-30 - Graves described it in Dublin in 1835 and Basedow in Germany in
  // 1840, so "a few years later" is right. Note the entry deliberately does NOT
  // claim Graves was first: Caleb Parry (observed 1786, published 1825) and
  // Flajani (1802) both precede him. Do not add a "first" to this one.
  "2026-08-20":
    "Graves' disease and Basedow's disease are the same illness. Robert Graves described it in Dublin in 1835; Karl von Basedow described it independently in Germany a few years later. Which name you use still depends largely on where you trained.",

  // Fri · Ruptured Eardrum
  // VERIFY: stapes smallest bone; full adult size at birth
  "2026-08-21":
    "The stapes - the last of the three bones your eardrum drives - is the smallest bone in the human body, roughly the size of a grain of rice. It's also said to be the only one you're born with already at full adult size.",

  // Sat · UV Protection & Sunglasses
  "2026-08-22":
    "Long before sunglasses, Inuit and Yupik peoples carved snow goggles from driftwood, bone, and antler, with a slit narrow enough to cut the glare coming off the ice. Same principle as a pinhole camera, and they prevent snow blindness.",

  // Sun · Gene Therapy for Inherited Blindness
  "2026-08-23":
    "The eye got the first approved gene therapy partly because it is \"immune-privileged\" - the immune system polices it unusually lightly. That's the same reason a corneal transplant can succeed without tissue matching, which almost no other transplant manages.",

  // Mon · Diabetic Retinopathy
  // VERIFIED 2026-12-30 — holds, but the hedge "is thought to" is load-bearing
  // and must stay. Per-gram retinal oxygen consumption above the brain's is
  // well attested (Anderson & Saltzman 1964; Ames 1992), and one review puts
  // it at ~3x cerebral cortex. But sources split between "the highest of any
  // tissue" and the more cautious "one of the highest", and no firm HUMAN
  // value exists — direct measurement is invasive, so the figures are
  // extrapolated from animal retina. Do not promote this to a flat "the
  // highest" or attach a number.
  "2026-08-24":
    "Gram for gram, the retina is thought to burn more oxygen than any other tissue in the body - more even than the brain. That appetite is exactly why it suffers first when small blood vessels begin to fail.",

  // Tue · Swimmer's Ear
  // VERIFY: epithelial migration rate in the ear canal
  "2026-08-25":
    "The ear canal is one of the only places on the body where skin travels. It migrates outward from the eardrum like a slow conveyor belt, carrying wax and debris along with it - reportedly at about the rate fingernails grow.",

  // Wed · Blocked Tear Duct
  "2026-08-26":
    "Your tear ducts drain into your nose. That's the whole reason a good cry leaves you reaching for a tissue - the runny nose is simply the tears arriving at the other end.",

  // Thu · Chalazion
  // VERIFY: Heinrich Meibom, 1666; meibum melting point near lid temperature
  "2026-08-27":
    "The oil in your tear film comes from meibomian glands, named after the anatomist who described them in the 1660s. That oil is tuned so finely that it's liquid at eyelid temperature and solid a few degrees cooler - which is exactly why a warm compress works.",

  // Fri · Corneal Abrasion
  "2026-08-28":
    "The cornea is the only tissue in your body with no blood supply at all - it takes oxygen straight from the air. That's why contact lenses have to breathe, and part of why a scratch there hurts so much more than a scratch anywhere else.",

  // Sat · Earwax Care
  // VERIFIED: ABCC11, SNP rs17822931 (538G>A), chromosome 16. Wet type is
  // dominant; dry type predominates in East Asian populations. Same variant
  // governs axillary odour.
  "2026-08-29":
    "Whether your earwax is wet or dry comes down to a single letter of DNA, in a gene called ABCC11 - and that same letter also decides how much underarm odour you produce. One switch, two traits that seem to have nothing to do with each other.",

  // Sun · Blue Light
  // VERIFY: melanopsin ipRGCs identified around 1998-2002
  "2026-08-30":
    "Your eye has a third kind of light detector, only identified around the turn of the millennium. Melanopsin cells contribute nothing to what you actually see - they exist to tell your brain what time of day it is, and they happen to be tuned to blue.",

  // Mon · Presbyopia
  // VERIFY: Franklin's bifocal attribution is disputed by historians - the
  // "usually credited" hedge is deliberate, don't strengthen it.
  "2026-08-31":
    "\"Presbyopia\" is Greek for old man's eye, which is blunt but accurate. Benjamin Franklin is usually credited with bifocals, having grown tired of swapping between two pairs of spectacles at the dinner table.",
};

export default august2026Trivia;
