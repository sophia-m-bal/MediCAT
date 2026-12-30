// TRIVIA — September 2026 · 🫘 The Kidneys & Urinary System
//
// SAVE THIS AS:  src/data/trivia/2026-09.ts
//
// NOT the same file as src/data/months/2026-09.ts. Same date keys, different
// data, different folder.
//
// House style (see the August file header): surprising rather than clinical,
// etymology and history over restating the narrative, 2-3 sentences, never
// advice. No numbers unless the number IS the fact.
//
// ⚠️ Trivia is the highest-risk content in the app — it is made almost entirely
// of specifics, superlatives and attributions, which is the exact category
// where every authoring error so far has occurred. Flags are heavy and honest.
// ─────────────────────────────────────────────────────────────────────────────

export const september2026Trivia: Record<string, string> = {
  // Tue · UTI
  "2026-09-01":
    "The bacteria behind most urinary infections aren't invaders — they're yours. E. coli lives harmlessly in everyone's bowel and only causes trouble when it ends up somewhere it doesn't belong. Most UTIs are your own gut bacteria in the wrong place.",

  // Wed · Polycystic Kidney Disease
  // VERIFY: comparative weight of a polycystic vs normal kidney
  "2026-09-02":
    "A healthy adult kidney is roughly the size of a fist and weighs about as much as a small apple. A severely polycystic one can grow many times that, heavy enough to be visible through the abdominal wall — which is why some people have them removed simply to make room.",

  // Thu · Lupus Nephritis
  // VERIFY: etymology — wolf, and the disputed reason for the name
  "2026-09-03":
    "\"Lupus\" is Latin for wolf. The name is centuries old, and the usual explanation is that the facial rash was thought to resemble a wolf's bite or markings — though medical historians still argue about whether that's the real origin or a story invented later.",

  // Fri · Kidney Stones
  // VERIFY: the Dornier aircraft/raindrop origin story for lithotripsy
  "2026-09-04":
    "The machine that shatters kidney stones with sound waves came out of aviation. Engineers at an aircraft company noticed that raindrops striking a fast-moving plane damaged it from the inside without marking the surface — and realised the same physics could break a stone without cutting anyone open.",

  // Sat · Hydration
  // VERIFIED 2026-12-30 - The trail does lead to the 1945 US Food and Nutrition Board
  // recommendation of about 2.5 litres a day, whose very next line notes that
  // most of that quantity is already present in prepared foods. That omitted
  // sentence is the whole point of the entry and is genuine.
  "2026-09-05":
    "Nobody can find a solid scientific source for \"eight glasses a day.\" The trail usually leads to a 1945 recommendation that did suggest a similar volume — and then added, in a line that never got quoted, that most of it is already present in the food you eat.",

  // Sun · Dialysis
  // VERIFIED + CORRECTED 2026-12-30 — the count was off by one.
  // Was: "first seventeen patients died. The eighteenth lived." Wrong under
  // every published version. Sources genuinely disagree, so here is the spread:
  //   - MAJORITY, and the best-sourced: 16 died, patient 17 survived — Sofia
  //     Schafstadt, 67, acute renal failure from sepsis (cholecystitis),
  //     recovered 18 Sept 1945. See the Kolff biography in Artif Organs
  //     (PMC8518394) and Vanholder's history of dialysis, both of which name
  //     her explicitly as the seventeenth patient.
  //   - MINORITY: "first 15 died, the 16th lived" (historyofnephrology.org;
  //     Wikipedia says 15 attempted, all died).
  //   - One account has it that one of the first 16 did survive, but for
  //     reasons unrelated to dialysis — which is probably where the off-by-one
  //     in the secondary sources comes from.
  // Text now follows the majority and names her age rather than her name, so
  // it stays true under either count of who "counts" as a survivor.
  // Improvised parts: sausage casing, tin cans (some sources say orange juice
  // cans), washing-machine parts. All attested. Fine as written.
  "2026-09-06":
    "The first working dialysis machine was built in the occupied Netherlands during the Second World War, out of whatever a doctor could get hold of: sausage casing for the membrane, tin cans, and parts from a washing machine. Willem Kolff's first sixteen patients died. The seventeenth, a woman of sixty-seven, lived.",

  // Mon · Chronic Kidney Disease
  // VERIFY: daily filtration volume and reabsorption fraction
  "2026-09-07":
    "Your kidneys filter something like 180 litres of fluid a day — far more than you could possibly drink. Almost all of it is immediately reclaimed, and you pass only a litre or two. The kidneys aren't a sieve so much as an extremely fussy sorting office.",

  // Tue · Kidney Infection
  "2026-09-08":
    "The \"pyelo\" in pyelonephritis is Greek for a basin or trough — the funnel-shaped space where urine collects before heading down to the bladder. The name simply says which part of the kidney is inflamed, in a language nobody has spoken for two thousand years.",

  // Wed · Bedwetting
  // VERIFY: historical framing shift from psychological to developmental
  "2026-09-09":
    "For most of the twentieth century bedwetting was blamed on the child — laziness, defiance, or something wrong at home. It's now understood as a mismatch in timing between bladder capacity, an overnight hormone, and how deeply a child sleeps. Nothing about it is a choice.",

  // Thu · IgA Nephropathy
  // VERIFY: Berger 1968; geographic variation in prevalence
  "2026-09-10":
    "IgA nephropathy is the most common primary kidney inflammation in the world, and it is strikingly uneven: far more common in East Asia than in people of African descent. Some of that is genuine biology and some of it is simply who gets screened — several countries test schoolchildren's urine routinely, and find it.",

  // Fri · Acute Kidney Injury
  // VERIFY: Bywaters and Beall, crush syndrome, London Blitz 1941
  "2026-09-11":
    "Crush syndrome — kidney failure after a limb is trapped and released — was described during the London Blitz, in people pulled alive from collapsed buildings who then died days later. Understanding why turned out to matter far beyond bombing: the same mechanism appears after earthquakes, and in marathon runners.",

  // Sat · Preventing Kidney Stones
  // VERIFY: citrate mechanism; lemonade therapy evidence
  "2026-09-12":
    "Citrate, the thing that makes lemons sour, binds calcium in urine and stops it crystallising. That's the reasoning behind the occasionally-prescribed \"lemonade therapy\" — and one of the few pieces of kitchen-cupboard advice in urology with an actual mechanism behind it.",

  // Sun · Kidney Transplant
  // VERIFIED 2026-12-30 - Joseph Murray, Boston, 23 December 1954, between the identical
  // Herrick twins. "First genuinely successful" is the correct framing: earlier
  // attempts were made and failed, so do not shorten this to "the first".
  "2026-09-13":
    "The first genuinely successful kidney transplant, in Boston in 1954, worked for a reason nobody could yet replicate: the donor and recipient were identical twins, so there was nothing for the immune system to object to. The surgeon received a Nobel Prize for it thirty-six years later.",

  // Mon · Enlarged Prostate
  // VERIFY: "only organ that keeps growing"; prostatēs etymology
  "2026-09-14":
    "\"Prostate\" comes from the Greek for one who stands before — it sits in front of the bladder, standing guard over the exit. It is also one of the few structures in the body that keeps enlarging throughout adult life, which is why this is less a disease than a near-universal consequence of getting older.",

  // Tue · Prostatitis
  // VERIFY: prevalence in men under 50; proportion with no identifiable cause
  "2026-09-15":
    "Most prostatitis isn't an infection at all. The chronic form is one of the more common reasons men under fifty see a urologist, and in the large majority of cases no organism is ever found — which makes it one of the genuinely unsolved problems in the specialty.",

  // Wed · Undescended Testicle
  // VERIFY: scrotal temperature differential; cremaster function
  "2026-09-16":
    "The scrotum exists to keep testicles a couple of degrees cooler than the rest of the body, and it adjusts constantly — a muscle called the cremaster hauls them closer in the cold and lets them hang in the heat. Sperm production is fussy enough that those few degrees matter.",

  // Thu · Interstitial Cystitis
  // VERIFY: historical dismissal as psychosomatic
  "2026-09-17":
    "For decades, patients with interstitial cystitis were told the problem was in their heads — the tests were normal, so the pain must be too. It's a useful reminder that \"we can't find anything\" and \"there's nothing there\" are not the same sentence.",

  // Fri · Urinary Retention
  // VERIFY: Franklin's 1752 flexible catheter for his brother John
  "2026-09-18":
    "Benjamin Franklin designed a flexible urinary catheter in the 1750s — for his brother, who was suffering badly from bladder stones. Everything available at the time was rigid metal. He had a silversmith build a jointed silver tube instead, and sent it with a letter of instructions.",

  // Sat · PSA Screening
  // VERIFY: PSA's forensic use predating its urological use
  "2026-09-19":
    "PSA was a forensic tool before it was a medical one. Because it's made almost exclusively by the prostate, it was used to identify semen in criminal casework years before anyone thought to measure it in blood as a marker for prostate disease.",

  // Sun · Pig Kidneys
  "2026-09-20":
    "Pigs, not primates. Chimpanzees are far closer to us genetically, which is exactly the problem — closer relatives share more viruses, and the ethics are untenable. Pigs are already farmed at scale, breed quickly, and happen to grow organs of roughly the right size.",

  // Mon · Urinary Incontinence
  // VERIFY: Kegel 1948; the exercises predating the perineometer
  "2026-09-21":
    "The exercises are named after Arnold Kegel, a gynaecologist who published them in the late 1940s. He also built a device to measure whether patients were squeezing the right muscles — which suggests he already knew the central problem: most people doing them are quietly doing something else.",

  // Tue · Chlamydia
  // VERIFY: chlamys etymology; obligate intracellular classification history
  "2026-09-22":
    "Chlamydia is named from the Greek for a cloak, because under a microscope it appears to drape itself around the nucleus of the cell it has invaded. It confused scientists for decades — too small to behave like an ordinary bacterium, but not a virus either.",

  // Wed · Horseshoe Kidney
  // VERIFY: the inferior mesenteric artery as the anatomical obstacle
  "2026-09-23":
    "A horseshoe kidney is stuck, quite literally. Kidneys form low in the pelvis and climb during development — but a fused pair snags on a major artery on the way up and stops there. It spends the whole of a life a few inches below where it was heading.",

  // Thu · Nephrotic Syndrome
  // VERIFY: Richard Bright 1827; the heated-spoon test
  "2026-09-24":
    "In the 1820s Richard Bright worked out that swollen patients had protein in their urine by heating a spoonful of it over a candle and watching it turn cloudy — the same reaction as egg white in a pan. Kidney disease was called Bright's disease for the next century.",

  // Fri · Testicular Torsion
  // VERIFY: bell-clapper deformity and its bilateral nature
  "2026-09-25":
    "Some people are simply built for this. In the normal arrangement a testicle is anchored to the scrotal wall; in a variant called the bell-clapper deformity it hangs free and can swing. It's usually present on both sides, which is why surgeons often fix the other one while they're there.",

  // Sat · Pelvic Floor
  "2026-09-26":
    "The pelvic floor isn't a single muscle but a woven sheet, and it doesn't only handle continence — it works with the diaphragm and abdominal muscles as part of the system that stabilises your trunk every time you lift, cough or laugh. Which is also why it gives way during exactly those things.",

  // Sun · Wearable Artificial Kidney
  // VERIFY: dialysate volumes and sorbent regeneration — check current figures
  "2026-09-27":
    "The obstacle to a portable kidney was never the filter. A dialysis session uses well over a hundred litres of fluid, and no wearable device can carry that — so the whole engineering problem became how to clean and reuse the same small volume, over and over, all day.",

  // Mon · Prostate Cancer
  // VERIFY: autopsy prevalence of undiagnosed prostate cancer in older men
  "2026-09-28":
    "Autopsy studies keep finding prostate cancer in men who died of something else entirely, and never knew they had it. A large share of prostate cancer would never have caused harm — which is the whole reason screening for it is a genuinely difficult decision rather than an obvious good.",

  // Tue · Epididymitis
  // VERIFY: uncoiled length of the epididymis
  "2026-09-29":
    "The epididymis is a single tube, coiled so tightly it sits in a space a few centimetres long. Uncoiled, it would run for several metres. Sperm spend weeks travelling that route, and only become able to swim along the way.",

  // Wed · Wilms' Tumour
  // VERIFIED + CORRECTED 2026-12-30 — "a quarter" understated it.
  //   - Surgery-alone era: the figure carried through the literature is ~30%
  //     overall survival in the 1930s (Nature Clin Pract Urol, "Management of
  //     Wilms tumor: current standard of care"; The Oncologist 2005). Ladd
  //     specifically reached 32% with surgery alone by 1940. One foundation
  //     source says "below 20%" for the early 1900s, which is the low end of
  //     the spread — "roughly a third" sits correctly against the mainstream
  //     figure without being falsely precise.
  //   - Present day: ~90% overall survival (>85% in most sources). The text
  //     says "the great majority", which is right and needs no number.
  //   - Staging posts if ever needed: surgery + radiotherapy 47% (1950),
  //     + dactinomycin 80% (1966). Do not add these to the entry; it is at
  //     house length already.
  "2026-09-30":
    "Wilms' tumour is one of the clearest wins in cancer medicine. With surgery alone, roughly a third of children survived. With combined treatment refined across decades of international trials, the great majority now do — the same disease, transformed by cooperation rather than by any single discovery.",
};

export default september2026Trivia;
