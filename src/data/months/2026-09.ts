// src/data/months/2026-09.ts
// ─────────────────────────────────────────────────────────────────────────────
// SEPTEMBER 2026 · 🫘 The Kidneys & Urinary System
//
// Thematic hook: September is Urology Awareness Month, and in the US also
// National Prostate Cancer Awareness Month. Better than the "equinox = balance"
// framing in the original plan, and it carries an editorial angle — these are
// conditions people avoid mentioning, and the campaigns exist because that
// silence delays diagnosis.
//
// ── ROSTER NOTE ─────────────────────────────────────────────────────────────
// Thursdays are Year 2, deliberately. There are not four autoimmune kidney
// conditions a layperson can name — that's a fact about medicine, not a gap in
// the source list. Mondays and Fridays carry the month (kidney stones, UTI,
// enlarged prostate are as nameable as cataracts were). Expect a lower win
// rate on Thursdays; the narrative still teaches.
//
// ── CANONICAL.md UPDATE REQUIRED ────────────────────────────────────────────
// Undescended Testicle (Sept 16) was previously assigned to November. Moved
// here — it's urological and September is Urology Awareness Month. Update the
// ledger so November doesn't claim it back.
//
// ⚠️ WRITTEN FAST, TWO DAYS BEFORE THE MONTH STARTS. Verification flags are
// heavier than August's. Mechanism statements are low-risk; every superlative,
// number and "usually" is flagged. See AUTHORING.md §6.1.
// ─────────────────────────────────────────────────────────────────────────────

import type { MonthData } from "../types";

export const september2026: MonthData = {
  id: "2026-09",
  theme: {
    name: "The Kidneys & Urinary System",
    emoji: "🫘",
    reason:
      "Urology Awareness Month — and the conditions people are least likely to mention to anyone.",
  },
  days: {
    // ── Tue Sep 1 · Infectious ───────────────────────────────────────────────
    "2026-09-01": {
      mode: "diagnose",
      curriculumYear: 2026,
      title: "Urinary Tract Infection (UTI)",
      accepts: ["uti", "urinary tract infection", "bladder infection", "cystitis"],
      symptoms: [
        "Something has felt off since yesterday",
        "Constantly needing to go, then barely passing anything",
        "Burning or stinging every time",
        "Urine looks cloudy and smells strong",
        "Far more common in women — a shorter urethra means a shorter journey for bacteria",
      ],
      // VERIFY: anatomical explanation for female predominance; E. coli as leading cause
      narrative:
        "A urinary tract infection happens when bacteria — most often [BLANK], which normally live harmlessly in the bowel — travel up the urethra and multiply in the [BLANK]. The inflamed lining produces the burning and the constant urge to go despite passing very little. Women are affected far more often because the urethra is much [BLANK], so bacteria have less distance to cover. Most simple cases are treated with a short course of [BLANK]. The warning sign that it has reached the kidneys is [BLANK] and back pain.",
      blanks: ["E. coli", "bladder", "shorter", "antibiotics", "fever"],
      wordBank: ["E. coli", "bladder", "shorter", "antibiotics", "fever", "kidney", "longer", "viruses"],
    },

    // ── Wed Sep 2 · Genetic/Congenital ───────────────────────────────────────
    "2026-09-02": {
      mode: "diagnose",
      curriculumYear: 2026,
      title: "Polycystic Kidney Disease (PKD)",
      accepts: ["polycystic kidney disease", "pkd", "polycystic kidneys", "adpkd"],
      symptoms: [
        "A parent had the same thing",
        "Blood pressure rose early, in the thirties",
        "A dull ache in the back or side that comes and goes",
        "Kidneys are enlarged enough to feel through the abdomen",
        "Both kidneys are filling with fluid-filled sacs, slowly crowding out working tissue",
      ],
      // VERIFY: autosomal dominant inheritance pattern; typical age of presentation
      narrative:
        "In polycystic kidney disease, fluid-filled [BLANK] develop throughout both kidneys and grow over decades. As they enlarge they crowd out healthy tissue, so kidney function declines slowly and the organs themselves become greatly [BLANK]. The common adult form is inherited in a dominant pattern, meaning a single copy of the gene from one [BLANK] is enough. Early high blood pressure is often the first sign. There is no cure, so management focuses on controlling [BLANK] and slowing progression toward eventual [BLANK].",
      blanks: ["cysts", "enlarged", "parent", "pressure", "dialysis"],
      wordBank: ["cysts", "enlarged", "parent", "pressure", "dialysis", "stones", "shrunken", "sibling"],
    },

    // ── Thu Sep 3 · Autoimmune/Inflammatory ──────────────────────────────────
    "2026-09-03": {
      mode: "diagnose",
      curriculumYear: 2027,
      title: "Lupus Nephritis",
      accepts: ["lupus nephritis", "lupus", "lupus kidney disease"],
      symptoms: [
        "A young woman with joint pain and unexplained tiredness",
        "A rash across the cheeks that worsens in sunlight",
        "Ankles and eyelids have started swelling",
        "Urine is foaming in the toilet bowl",
        "The same immune disease attacking her joints and skin is now attacking her kidney filters",
      ],
      // VERIFY: proportion of lupus patients developing kidney involvement
      narrative:
        "Lupus is an autoimmune disease in which the body attacks its own tissues, and when it reaches the kidneys it damages the tiny filtering units called [BLANK]. Damaged filters leak [BLANK] into the urine, which is why it foams, and the resulting drop in blood protein lets fluid escape into the tissues as [BLANK]. Kidney involvement is common in lupus and is one of the main reasons it needs monitoring even when someone feels well. Treatment suppresses the [BLANK] system, and a kidney [BLANK] is often needed to judge how severe the damage is.",
      blanks: ["glomeruli", "protein", "swelling", "immune", "biopsy"],
      wordBank: ["glomeruli", "protein", "swelling", "immune", "biopsy", "nephrons", "sugar", "digestive"],
    },

    // ── Fri Sep 4 · Acute/Traumatic ──────────────────────────────────────────
    "2026-09-04": {
      mode: "diagnose",
      curriculumYear: 2026,
      title: "Kidney Stones",
      accepts: ["kidney stone", "kidney stones", "renal colic", "renal calculi", "stones"],
      symptoms: [
        "Sudden, severe pain that arrived out of nowhere",
        "Pain in the side and back that comes in waves",
        "Nausea and vomiting alongside it",
        "Blood visible in the urine",
        "Often described as the worst pain a person has experienced — and it moves downward toward the groin",
      ],
      // VERIFY: calcium oxalate as most common composition; typical spontaneous passage size
      narrative:
        "A kidney stone forms when minerals crystallise out of concentrated urine and clump together, most commonly from [BLANK]. Pain begins when the stone moves into the ureter, the narrow tube to the bladder, and the muscle behind it goes into spasm trying to push it along — which is why the pain comes in [BLANK]. Small stones usually pass on their own with fluids and pain relief; larger ones may need to be broken up with [BLANK] waves or removed. The single most effective preventive measure is drinking more [BLANK]. Fever alongside a stone suggests infection behind the blockage and is an [BLANK].",
      blanks: ["calcium", "waves", "sound", "water", "emergency"],
      wordBank: ["calcium", "waves", "sound", "water", "emergency", "protein", "bursts", "light"],
    },

    // ── Sat Sep 5 · Wellness ─────────────────────────────────────────────────
    "2026-09-05": {
      mode: "wellness",
      curriculumYear: 2026,
      title: "Hydration & Your Kidneys",
      accepts: [],
      symptoms: [
        "Your kidneys filter your entire blood volume many times a day",
        "Urine colour is a rough but useful guide",
        "There's no fixed number of glasses that suits everyone",
        "More water isn't automatically better",
        "Thirst is a reasonably good signal for most healthy people",
      ],
      // VERIFY: filtration volume per day; urine colour as a hydration proxy
      narrative:
        "The kidneys filter blood continuously, reclaiming what the body needs and sending the rest out as [BLANK]. When you drink less, they concentrate it to conserve water, which is why it turns darker and stronger-smelling. Pale straw colour is a rough sign of adequate [BLANK]; consistently dark suggests drinking more. The popular fixed number of glasses a day has little evidence behind it — needs vary with size, activity, climate and [BLANK]. For most healthy people [BLANK] is a reasonable guide. Drinking far more than needed isn't beneficial, and people with kidney or heart conditions should follow specific [BLANK] instead.",
      blanks: ["urine", "hydration", "diet", "thirst", "advice"],
      wordBank: ["urine", "hydration", "diet", "thirst", "advice", "sweat", "hunger", "guesswork"],
    },

    // ── Sun Sep 6 · Research ─────────────────────────────────────────────────
    "2026-09-06": {
      mode: "wellness",
      curriculumYear: 2026,
      title: "Dialysis",
      accepts: [],
      symptoms: [
        "It does part of what a kidney does, not all of it",
        "Most people attend several times a week, for hours",
        "A healthy kidney works continuously; dialysis works in sessions",
        "It's a treatment, not a cure",
        "Two main types: one filters blood outside the body, the other uses the abdomen's own lining",
      ],
      narrative:
        "Dialysis takes over the kidney's filtering job when the organs can no longer manage. In haemodialysis, blood is pumped out of the body through a filter that removes waste and excess [BLANK], then returned — usually three times a week, several hours at a time. In peritoneal dialysis, fluid is run into the abdomen and the body's own [BLANK] acts as the filter. Neither replaces the kidney's other roles, such as producing [BLANK] and regulating blood pressure, so medication is still needed. Dialysis sustains life but does not [BLANK] it; for many people the long-term goal remains a [BLANK].",
      blanks: ["fluid", "lining", "hormones", "cure", "transplant"],
      wordBank: ["fluid", "lining", "hormones", "cure", "transplant", "oxygen", "muscle", "reverse"],
    },

    // ── Mon Sep 7 · Degenerative/Chronic ─────────────────────────────────────
    "2026-09-07": {
      mode: "diagnose",
      curriculumYear: 2026,
      title: "Chronic Kidney Disease (CKD)",
      accepts: ["chronic kidney disease", "ckd", "kidney disease", "kidney failure", "renal failure"],
      symptoms: [
        "Diabetes and high blood pressure for many years",
        "Tiredness that's been building for months",
        "Ankles puffy by the evening",
        "Picked up on a routine blood test, not from symptoms",
        "Filtering capacity has been falling silently for years — often more than half gone before anything is noticed",
      ],
      // VERIFY: diabetes and hypertension as leading causes; proportion of function lost before symptoms
      narrative:
        "Chronic kidney disease is a gradual loss of filtering capacity, most often caused by long-standing [BLANK] and high blood pressure. Because the kidneys have substantial spare capacity, a large share of function can be lost before anyone feels [BLANK] — which is why it's usually found on a blood test rather than reported by a patient. As it advances, waste builds up, fluid gathers in the ankles, and the kidneys stop making the hormone that drives [BLANK] production, causing anaemia. It is staged by a measure called [BLANK]. Progression can often be slowed considerably, but the damage already done is not [BLANK].",
      blanks: ["diabetes", "unwell", "red blood cell", "eGFR", "reversible"],
      wordBank: ["diabetes", "unwell", "red blood cell", "eGFR", "reversible", "asthma", "energetic", "curable"],
    },

    // ── Tue Sep 8 · Infectious ───────────────────────────────────────────────
    "2026-09-08": {
      mode: "diagnose",
      curriculumYear: 2026,
      title: "Pyelonephritis (Kidney Infection)",
      accepts: ["kidney infection", "pyelonephritis", "upper uti"],
      symptoms: [
        "Started as an ordinary bladder infection a few days ago",
        "Now there's a high fever and shaking chills",
        "Pain has moved up into the back, below the ribs",
        "Nausea and vomiting have set in",
        "The infection has climbed from the bladder up to the kidney itself — this one needs treating properly, not waiting out",
      ],
      narrative:
        "A kidney infection usually begins as a bladder infection that travels [BLANK] along the ureter. What separates it from a simple UTI is the systemic illness: [BLANK], chills, and pain in the flank rather than low down. Because the kidney is richly supplied with blood, the infection can spread into the [BLANK], which is why this is treated more urgently and with a longer course of [BLANK]. Untreated, it can leave permanent [BLANK] on the kidney. Anyone pregnant, very young, or with a blocked urinary tract needs particularly prompt assessment.",
      blanks: ["upward", "fever", "bloodstream", "antibiotics", "scarring"],
      wordBank: ["upward", "fever", "bloodstream", "antibiotics", "scarring", "downward", "itching", "digestion"],
    },

    // ── Wed Sep 9 · Genetic/Congenital ───────────────────────────────────────
    "2026-09-09": {
      mode: "diagnose",
      curriculumYear: 2026,
      title: "Nocturnal Enuresis (Bedwetting)",
      accepts: ["bedwetting", "bed wetting", "nocturnal enuresis", "wetting the bed"],
      symptoms: [
        "A seven-year-old who is dry all day",
        "It has never fully stopped, rather than starting recently",
        "A parent remembers doing exactly the same thing at that age",
        "The child sleeps unusually deeply and is hard to rouse",
        "Nothing is wrong with the bladder — the signal to wake simply isn't getting through yet",
      ],
      // VERIFY: familial pattern and inheritance strength; typical age of resolution
      narrative:
        "Bedwetting that has never stopped is called primary nocturnal enuresis, and it is a delay in [BLANK] rather than a disease. Three things contribute: the bladder holding less overnight, the kidneys making more urine at night because of low levels of a hormone that normally [BLANK] production during sleep, and a very deep sleep pattern that stops the full-bladder signal from producing a [BLANK]. It runs strongly in [BLANK], and the great majority of children grow out of it without any treatment. Punishment is unhelpful and counterproductive; alarms and [BLANK] help when treatment is needed.",
      blanks: ["development", "reduces", "waking", "families", "reassurance"],
      wordBank: ["development", "reduces", "waking", "families", "reassurance", "infection", "increases", "strangers"],
    },

    // ── Thu Sep 10 · Autoimmune/Inflammatory ─────────────────────────────────
    "2026-09-10": {
      mode: "diagnose",
      curriculumYear: 2027,
      title: "IgA Nephropathy (Berger's Disease)",
      accepts: ["iga nephropathy", "bergers disease", "berger's disease", "iga"],
      symptoms: [
        "A young adult, otherwise well",
        "Urine turned visibly red or brown for a day or two",
        "It happened within a day or so of a sore throat or cold",
        "It has happened before, always alongside an infection",
        "An antibody the body makes to fight infection is getting stuck in the kidney's filters instead",
      ],
      // VERIFIED 2026-08-30: synpharyngitic haematuria — IgAN bleeding is concurrent
      // with, or within 1-2 days of, the URTI. Post-streptococcal GN has a 1-3 week
      // latent period (1-2wk after throat, 3-6wk after skin infection). The timing IS
      // the classic discriminator. IgAN is the most common primary glomerulonephritis
      // worldwide; up to ~40% reach end-stage disease around 20 years after diagnosis,
      // so "substantial minority" rather than "a minority".
      narrative:
        "In IgA nephropathy, an antibody called immunoglobulin A builds up in the kidney's filtering units, causing [BLANK] and letting blood leak into the urine. The classic pattern is visible blood appearing within a [BLANK] of an infection like a sore throat — doctors call this synpharyngitic haematuria, meaning the bleeding arrives alongside the infection rather than after it. That timing is the giveaway, because the post-infectious kidney disease it gets confused with takes one to three weeks to show up. Many people have a mild course over decades, though a substantial minority progress toward kidney [BLANK]. Diagnosis needs a kidney [BLANK], and treatment focuses on controlling blood [BLANK].",
      blanks: ["inflammation", "day", "failure", "biopsy", "pressure"],
      wordBank: ["inflammation", "day", "failure", "biopsy", "pressure", "healing", "month", "sugar"],
    },

    // ── Fri Sep 11 · Acute/Traumatic ─────────────────────────────────────────
    "2026-09-11": {
      mode: "diagnose",
      curriculumYear: 2026,
      title: "Acute Kidney Injury (AKI)",
      accepts: ["acute kidney injury", "aki", "acute renal failure", "kidney failure"],
      symptoms: [
        "Admitted to hospital a few days ago for something else entirely",
        "Passing much less urine than normal",
        "Blood tests show waste products climbing fast",
        "Severe vomiting and diarrhoea beforehand left them dehydrated",
        "Kidney function has fallen over hours to days rather than years — and unlike the chronic form, it can often be reversed",
      ],
      narrative:
        "Acute kidney injury is a sudden drop in kidney function over hours or days, and it is common in people already unwell for another reason. The most frequent cause is simply not enough blood reaching the kidneys — from [BLANK], blood loss, or severe infection. It can also be caused by [BLANK] that are toxic to the kidney, or by a blockage preventing urine leaving. It is detected by a rise in blood [BLANK] and a fall in urine output. The crucial difference from chronic kidney disease is that AKI is often [BLANK] if the underlying cause is corrected quickly — which is why it is treated as [BLANK].",
      blanks: ["dehydration", "medications", "creatinine", "reversible", "urgent"],
      wordBank: ["dehydration", "medications", "creatinine", "reversible", "urgent", "overhydration", "vitamins", "permanent"],
    },

    // ── Sat Sep 12 · Wellness ────────────────────────────────────────────────
    "2026-09-12": {
      mode: "wellness",
      curriculumYear: 2026,
      title: "Preventing Kidney Stones",
      accepts: [],
      symptoms: [
        "Once you've had one, another is likely",
        "Fluid intake is the single biggest lever",
        "Cutting calcium out of the diet usually backfires",
        "Salt matters more than most people expect",
        "The type of stone determines the advice — so it's worth knowing which you had",
      ],
      // VERIFY: recurrence rate; dietary calcium paradox; salt and oxalate guidance
      narrative:
        "Someone who has had one kidney stone has a meaningfully raised chance of another, which makes prevention worth taking seriously. The most effective step is drinking enough that urine stays [BLANK] rather than concentrated. Reducing [BLANK] helps, because it increases the calcium the kidneys excrete. Counterintuitively, cutting dietary [BLANK] tends to make stones more likely rather than less — it's normally kept at a normal level and taken with meals. Because advice differs by stone [BLANK], it's worth asking which kind you had, and stones are sometimes [BLANK] to find out.",
      blanks: ["dilute", "salt", "calcium", "type", "analysed"],
      wordBank: ["dilute", "salt", "calcium", "type", "analysed", "dark", "sugar", "discarded"],
    },

    // ── Sun Sep 13 · Research ────────────────────────────────────────────────
    "2026-09-13": {
      mode: "wellness",
      curriculumYear: 2026,
      title: "Kidney Transplantation",
      accepts: [],
      symptoms: [
        "A kidney can be donated by someone living",
        "The new kidney usually goes in the lower abdomen, and the old ones stay put",
        "Rejection is prevented by lifelong medication",
        "Demand far exceeds supply",
        "It's the closest thing to a cure for kidney failure — but it's a treatment, not a reset",
      ],
      // VERIFY: placement of the graft; typical waiting list dynamics
      narrative:
        "A transplanted kidney is usually placed low in the abdomen rather than where the originals sit, and the failed kidneys are generally [BLANK] in place unless they're causing trouble. Because people have two kidneys and can live well with one, a kidney can come from a [BLANK] donor as well as a deceased one. The recipient takes medication for life to stop the immune system [BLANK] the organ, which brings its own risks. A transplant offers better quality of life than long-term dialysis for most people, but demand for organs consistently [BLANK] supply — which is why donor registration matters and why research into [BLANK] organ sources is so active.",
      blanks: ["left", "living", "rejecting", "exceeds", "alternative"],
      wordBank: ["left", "living", "rejecting", "exceeds", "alternative", "removed", "deceased", "accepting"],
    },

    // ── Mon Sep 14 · Degenerative/Chronic ────────────────────────────────────
    "2026-09-14": {
      mode: "diagnose",
      curriculumYear: 2026,
      title: "Benign Prostatic Hyperplasia (Enlarged Prostate)",
      accepts: ["enlarged prostate", "benign prostatic hyperplasia", "bph", "prostate enlargement"],
      symptoms: [
        "A man in his sixties, otherwise well",
        "Getting up two or three times a night to go",
        "The stream is weak and takes a while to start",
        "A feeling that the bladder never quite empties",
        "A walnut-sized gland wrapped around the tube out of the bladder has grown and is squeezing it",
      ],
      // VERIFY: prevalence by age; "benign" distinction from prostate cancer
      narrative:
        "The prostate sits below the bladder and wraps around the [BLANK], the tube carrying urine out. It commonly enlarges with age, and because of where it sits, growth squeezes that tube — producing a weak stream, hesitancy, and getting up at [BLANK] to go. The word benign matters: this is not [BLANK] and does not become it, though the two can coexist and cause similar symptoms. Mild cases need no treatment beyond monitoring; others are helped by medication that relaxes the gland or [BLANK] it. Complete inability to pass urine is a medical [BLANK].",
      blanks: ["urethra", "night", "cancer", "shrinks", "emergency"],
      wordBank: ["urethra", "night", "cancer", "shrinks", "emergency", "ureter", "noon", "infection"],
    },

    // ── Tue Sep 15 · Infectious ──────────────────────────────────────────────
    "2026-09-15": {
      mode: "diagnose",
      curriculumYear: 2027,
      title: "Prostatitis",
      accepts: ["prostatitis", "prostate infection", "inflamed prostate"],
      symptoms: [
        "A man in his forties, unwell for several days",
        "Fever and general aching, like flu",
        "Pain low down between the legs and behind the scrotum",
        "Burning on passing urine, and difficulty going",
        "The gland itself is inflamed — and unlike simple age-related enlargement, this one hurts",
      ],
      // VERIFY: acute vs chronic distinction; proportion that are bacterial
      narrative:
        "Prostatitis is inflammation of the prostate gland. The acute bacterial form comes on quickly with [BLANK], deep pelvic pain, and difficulty passing urine, and needs prompt treatment with a longer course of [BLANK] than a simple urinary infection, because the gland is hard for drugs to penetrate. A far more common chronic form causes persistent pelvic pain without evidence of [BLANK], and is frustratingly difficult to treat. The feature that separates prostatitis from an enlarged prostate is [BLANK] — enlargement obstructs but does not [BLANK].",
      blanks: ["fever", "antibiotics", "infection", "pain", "hurt"],
      wordBank: ["fever", "antibiotics", "infection", "pain", "hurt", "itching", "vitamins", "bleed"],
    },

    // ── Wed Sep 16 · Genetic/Congenital ──────────────────────────────────────
    "2026-09-16": {
      mode: "diagnose",
      curriculumYear: 2026,
      title: "Undescended Testicle (Cryptorchidism)",
      accepts: ["undescended testicle", "undescended testis", "cryptorchidism", "undescended testicles"],
      symptoms: [
        "Found at a newborn baby check",
        "One side of the scrotum is empty",
        "More common in babies born early",
        "Many descend on their own within the first few months",
        "The testicle formed in the abdomen and simply hasn't finished the journey down",
      ],
      // VERIFY: spontaneous descent rate and typical timing; prematurity association
      narrative:
        "Testicles develop inside the [BLANK] and normally descend into the scrotum before or shortly after birth. When one doesn't, it's called cryptorchidism, and it's more common in babies born [BLANK]. Many descend without help in the first months, so a period of watchful waiting is usual. If it hasn't happened, surgery to bring it down is recommended — partly because the testicle needs to be slightly [BLANK] than body temperature to work properly later, and partly because a testicle left undescended carries a higher long-term risk of [BLANK]. Bringing it down also makes it possible to [BLANK] in future.",
      blanks: ["abdomen", "early", "cooler", "cancer", "examine"],
      wordBank: ["abdomen", "early", "cooler", "cancer", "examine", "scrotum", "late", "warmer"],
    },

    // ── Thu Sep 17 · Autoimmune/Inflammatory ─────────────────────────────────
    "2026-09-17": {
      mode: "diagnose",
      curriculumYear: 2027,
      title: "Interstitial Cystitis (Bladder Pain Syndrome)",
      accepts: ["interstitial cystitis", "bladder pain syndrome", "painful bladder syndrome"],
      symptoms: [
        "Bladder symptoms going on for many months",
        "Needing to go extremely often, day and night",
        "Persistent pelvic pain that eases briefly after passing urine",
        "Repeated urine tests keep coming back clear",
        "Every test for infection is negative — the bladder wall itself is the problem",
      ],
      // VERIFY: diagnosis of exclusion; female predominance
      narrative:
        "Interstitial cystitis causes the symptoms of a urinary infection with no infection present. Urine tests are repeatedly [BLANK], which is often why people go years before being taken seriously. The bladder wall appears to lose part of its protective lining, so urine irritates the tissue directly, producing pain that builds as the bladder [BLANK] and eases briefly after emptying. It is diagnosed largely by [BLANK] other causes. There is no cure; management combines bladder training, identifying dietary [BLANK], and treatments aimed at [BLANK] rather than eradication.",
      blanks: ["negative", "fills", "excluding", "triggers", "relief"],
      wordBank: ["negative", "fills", "excluding", "triggers", "relief", "positive", "empties", "confirming"],
    },

    // ── Fri Sep 18 · Acute/Traumatic ─────────────────────────────────────────
    "2026-09-18": {
      mode: "diagnose",
      curriculumYear: 2026,
      title: "Acute Urinary Retention",
      accepts: ["urinary retention", "acute urinary retention", "cannot pass urine", "retention"],
      symptoms: [
        "An older man, suddenly in severe distress",
        "Desperate to go but completely unable to pass anything",
        "Increasingly severe lower abdominal pain",
        "The bladder can be felt as a firm swelling above the pubic bone",
        "Hours of urine with nowhere to go — this is relieved in the emergency department, not at home",
      ],
      narrative:
        "Acute urinary retention is a sudden and complete inability to pass urine, and it is [BLANK] — the distended bladder causes severe pain and, left long enough, pressure backs up and damages the [BLANK]. The most common cause in older men is an enlarged [BLANK] finally obstructing flow completely, sometimes tipped over the edge by certain medications, constipation, or alcohol. It is relieved by passing a thin tube called a [BLANK] to drain the bladder, which brings immediate relief. The underlying cause is then treated to stop it happening [BLANK].",
      blanks: ["painful", "kidneys", "prostate", "catheter", "again"],
      wordBank: ["painful", "kidneys", "prostate", "catheter", "again", "painless", "lungs", "bladder"],
    },

    // ── Sat Sep 19 · Wellness ────────────────────────────────────────────────
    "2026-09-19": {
      mode: "wellness",
      curriculumYear: 2026,
      title: "PSA Screening — A Decision, Not a Default",
      accepts: [],
      symptoms: [
        "A blood test, not a diagnosis",
        "A raised result has several possible innocent causes",
        "Some prostate cancers grow so slowly they never cause harm",
        "Guidelines recommend discussing it rather than simply doing it",
        "This is one of the few screening tests where the right answer genuinely depends on the person",
      ],
      // VERIFY: current USPSTF shared decision-making recommendation and age range
      narrative:
        "PSA is a protein made by the prostate, and a raised blood level can indicate cancer — but also an enlarged prostate, an infection, or recent [BLANK]. That makes it an imperfect test. The harder problem is that some prostate cancers grow so slowly they would never have caused [BLANK] in a person's lifetime, so finding them can lead to treatment with real side effects for a disease that was never going to matter — known as [BLANK]. For this reason, major guidelines frame PSA testing as a [BLANK] to be made together with a clinician, weighing personal risk factors like family history and ethnicity, rather than something done [BLANK].",
      blanks: ["exercise", "harm", "overdiagnosis", "decision", "automatically"],
      wordBank: ["exercise", "harm", "overdiagnosis", "decision", "automatically", "fasting", "benefit", "reluctantly"],
    },

    // ── Sun Sep 20 · Research ────────────────────────────────────────────────
    "2026-09-20": {
      mode: "wellness",
      curriculumYear: 2026,
      title: "Pig Kidneys and the Organ Shortage",
      accepts: [],
      symptoms: [
        "Far more people need kidneys than there are donors",
        "Pig organs are a close enough size to be plausible",
        "Gene editing removes the molecules that trigger immediate rejection",
        "Formal clinical trials began in 2025, after years of one-off compassionate-use cases",
        "The obstacle was never the surgery — it was the immune system",
      ],
      // VERIFIED + CORRECTED 2026-08-30: FDA approved the first pig-kidney clinical
      // trials in 2025 (United Therapeutics, eGenesis). EXPAND study NCT06878560 —
      // 10-gene-edited "UKidney", first patient transplanted NYU Langone 3 Nov 2025,
      // initial cohort of six, recipients aged 55-70 with ESRD. Longest reported
      // survival to date ~271 days. >90,000 on the US kidney waiting list.
      // Earlier draft said progress was "individual cases rather than programmes" —
      // that was true pre-2025 and is now wrong. FIELD STILL MOVING: recheck.
      //
      // RECHECKED 2026-12-30 — still accurate, no content change.
      //   - Waiting list: OPTN data via organdonor.gov, 30 Jul 2026 — 95,492
      //     waiting for a kidney (plus 2,353 kidney/pancreas), ~109,800 on the
      //     national list overall. The narrative's "over 90,000" therefore
      //     still holds with room to spare. KEEP the "over 90,000" phrasing:
      //     it is deliberately a floor, not a point estimate, so it survives
      //     the list drifting up or down. Do not replace it with 95,492.
      //   - 271 days: that is Tim Andrews, 66, who lived 271 days with a
      //     gene-edited pig kidney and then received a human kidney in
      //     Jan 2026. So the figure is now the length of a completed bridge
      //     rather than an ongoing survival — do not describe it as "still
      //     alive with the pig kidney".
      narrative:
        "Transplanting organs between species is called [BLANK], and kidneys are a leading candidate because demand so far outstrips donation — over 90,000 people are on the waiting list in the US alone. Pigs are used because their organs are a workable [BLANK] and they can be bred for the purpose. The historic obstacle was immediate, violent rejection: the human immune system recognises pig sugars on the cells within minutes. [BLANK] editing removes those markers and adds human ones, with current donor pigs carrying around ten changes. After years of one-off compassionate-use cases, formal clinical [BLANK] began in 2025. The open questions now are how long the organs keep working and whether animal [BLANK] could cross species, so recipients are monitored intensively.",
      blanks: ["xenotransplantation", "size", "Gene", "trials", "viruses"],
      wordBank: ["xenotransplantation", "size", "Gene", "trials", "viruses", "autotransplantation", "colour", "Diet"],
    },

    // ── Mon Sep 21 · Degenerative/Chronic ────────────────────────────────────
    "2026-09-21": {
      mode: "diagnose",
      curriculumYear: 2026,
      title: "Urinary Incontinence",
      accepts: ["incontinence", "urinary incontinence", "bladder leakage", "stress incontinence", "urge incontinence"],
      symptoms: [
        "Something she has never mentioned to a doctor",
        "It began after childbirth and worsened after menopause",
        "A small leak when coughing, laughing or sneezing",
        "She has quietly stopped running because of it",
        "Extremely common, rarely discussed, and often substantially treatable",
      ],
      // VERIFY: prevalence; proportion who never seek help
      narrative:
        "Urinary incontinence is involuntary leakage, and it comes in distinct types that are treated differently. Stress incontinence leaks with coughing, laughing or exercise, because the [BLANK] floor muscles supporting the bladder have weakened — commonly after childbirth or with the hormonal changes of [BLANK]. Urge incontinence is a sudden overwhelming need with little warning, caused by the bladder muscle contracting when it shouldn't. It is very common and yet frequently goes [BLANK] out of embarrassment, which matters because it is often substantially [BLANK]. Pelvic floor training is first-line for the stress type and works for a large share of [BLANK].",
      blanks: ["pelvic", "menopause", "unreported", "treatable", "people"],
      wordBank: ["pelvic", "menopause", "unreported", "treatable", "people", "abdominal", "puberty", "untreatable"],
    },

    // ── Tue Sep 22 · Infectious ──────────────────────────────────────────────
    "2026-09-22": {
      mode: "diagnose",
      curriculumYear: 2026,
      title: "Chlamydia",
      accepts: ["chlamydia", "chlamydia trachomatis"],
      symptoms: [
        "A sexually active young adult",
        "Mild burning on passing urine",
        "An unusual discharge noticed over the past week",
        "A partner was recently diagnosed with something and told them to get checked",
        "The most commonly reported bacterial STI — and most people who have it have no symptoms at all",
      ],
      // VERIFIED 2026-08-30: CDC — most frequently reported bacterial infectious
      // disease in the US; genital infection "usually asymptomatic" (est. 70-95% of
      // women, ~50% of men). PID → ectopic pregnancy and infertility confirmed.
      // CORRECTED: screening is recommended for sexually active women <25 and older
      // women at risk — NOT "young people" generally; USPSTF found evidence
      // insufficient for men. Epididymitis is a recognised male complication, which
      // links this case to Sept 29.
      narrative:
        "Chlamydia is a bacterial infection passed on through sexual contact, and it is among the most commonly reported infections of its kind. Its defining feature is that most people who have it have [BLANK] symptoms, which is exactly why it spreads and why routine [BLANK] is recommended for sexually active women under 25. Untreated in women it can travel upward and cause pelvic inflammatory disease, a leading preventable cause of [BLANK]. In men it commonly causes inflammation of the urethra or the epididymis. It is straightforward to [BLANK] with antibiotics, and current sexual [BLANK] should be treated at the same time to prevent reinfection.",
      blanks: ["no", "screening", "infertility", "cure", "partners"],
      wordBank: ["no", "screening", "infertility", "cure", "partners", "severe", "surgery", "obesity"],
    },

    // ── Wed Sep 23 · Genetic/Congenital ──────────────────────────────────────
    "2026-09-23": {
      mode: "diagnose",
      curriculumYear: 2027,
      title: "Horseshoe Kidney",
      accepts: ["horseshoe kidney", "fused kidney", "renal fusion"],
      symptoms: [
        "Found by accident on a scan done for something else",
        "The person has no symptoms whatsoever",
        "Present since before birth",
        "Slightly higher rates of stones and infections over a lifetime",
        "The two kidneys are joined at the bottom into one continuous U-shaped organ",
      ],
      // VERIFY: incidence; association with stones/obstruction
      narrative:
        "During development the two kidneys form low in the pelvis and migrate upward. Occasionally their lower poles [BLANK] together as they rise, producing a single U-shaped organ — which is where the name comes from. The fused kidney catches on a large artery and so never completes its climb, ending up [BLANK] than normal. Most people never know, and it is usually discovered [BLANK] on imaging done for another reason. It works perfectly well, though the unusual shape means urine drains less freely, so rates of [BLANK] and infection are somewhat raised. No treatment is needed unless [BLANK] develop.",
      blanks: ["fuse", "lower", "incidentally", "stones", "complications"],
      wordBank: ["fuse", "lower", "incidentally", "stones", "complications", "split", "higher", "deliberately"],
    },

    // ── Thu Sep 24 · Autoimmune/Inflammatory ─────────────────────────────────
    "2026-09-24": {
      mode: "diagnose",
      curriculumYear: 2027,
      title: "Nephrotic Syndrome",
      accepts: ["nephrotic syndrome", "nephrosis"],
      symptoms: [
        "Swelling that started around the eyes in the morning",
        "By evening it has settled into the ankles",
        "Urine froths noticeably in the bowl",
        "Weight has climbed several kilograms in a fortnight, all fluid",
        "The kidney's filters have become leaky, and large amounts of protein are pouring out of the blood",
      ],
      // VERIFY: puffiness distribution; most common cause in children vs adults
      narrative:
        "Nephrotic syndrome is a pattern rather than a single disease: the kidney's filters become leaky and let large amounts of [BLANK] escape into the urine, which is what makes it [BLANK]. As blood protein falls, fluid leaks out of the vessels into the tissues, causing swelling that is characteristically noticeable around the [BLANK] on waking and in the ankles later in the day. Losing proteins also raises the risk of [BLANK] and infection. It has many underlying causes and the commonest differs between children and adults, so establishing which one is present usually requires a [BLANK].",
      blanks: ["protein", "froth", "eyes", "clots", "biopsy"],
      wordBank: ["protein", "froth", "eyes", "clots", "biopsy", "sugar", "darken", "knees"],
    },

    // ── Fri Sep 25 · Acute/Traumatic ─────────────────────────────────────────
    "2026-09-25": {
      mode: "diagnose",
      curriculumYear: 2027,
      title: "Testicular Torsion",
      accepts: ["testicular torsion", "torsion", "twisted testicle", "twisted testis"],
      symptoms: [
        "A teenage boy, woken by it in the early hours",
        "Sudden severe pain on one side, with nausea",
        "The scrotum is swollen and exquisitely tender",
        "The affected side sits noticeably higher than the other",
        "The blood supply has twisted shut — every hour of delay costs tissue, and this needs an operating theatre tonight",
      ],
      // VERIFY: time window for salvage; peak age; hydrocele/epididymitis mimics
      narrative:
        "Testicular torsion happens when the testicle rotates on the cord that supplies it, twisting the [BLANK] shut. Without circulation the tissue begins to die, which makes this one of the few true surgical [BLANK] in urology — the chance of saving the testicle falls sharply with each passing hour. It most often affects [BLANK], frequently waking them from sleep, and the pain is sudden and severe rather than gradual. It can be mistaken for epididymitis, but the key difference is [BLANK]: torsion arrives in minutes. Anyone with sudden severe testicular pain should be seen [BLANK], not in the morning.",
      blanks: ["blood supply", "emergencies", "adolescents", "speed", "immediately"],
      wordBank: ["blood supply", "emergencies", "adolescents", "speed", "immediately", "urine flow", "routines", "toddlers"],
    },

    // ── Sat Sep 26 · Wellness ────────────────────────────────────────────────
    "2026-09-26": {
      mode: "wellness",
      curriculumYear: 2026,
      title: "The Pelvic Floor",
      accepts: [],
      symptoms: [
        "A sheet of muscle you can train like any other",
        "It supports the bladder, bowel and, in women, the uterus",
        "Everyone has one — this isn't only a women's topic",
        "Most people doing the exercises are doing them wrong",
        "It's first-line treatment for the most common kind of bladder leakage",
      ],
      // VERIFY: proportion performing exercises incorrectly; typical time to benefit
      narrative:
        "The pelvic floor is a sling of [BLANK] running between the pubic bone and the base of the spine, supporting the organs above it and helping keep the bladder and bowel closed until you choose otherwise. It can be weakened by childbirth, ageing, chronic coughing and heavy [BLANK]. Training it is the first-line treatment for stress incontinence and works for a large share of people who stick with it, though benefit takes [BLANK] rather than days. The common mistakes are holding the [BLANK] and squeezing the buttocks or thighs instead — which is why being taught the technique properly, ideally by a [BLANK], makes a real difference.",
      blanks: ["muscle", "lifting", "months", "breath", "physiotherapist"],
      wordBank: ["muscle", "lifting", "months", "breath", "physiotherapist", "bone", "reading", "hours"],
    },

    // ── Sun Sep 27 · Research ────────────────────────────────────────────────
    "2026-09-27": {
      mode: "wellness",
      curriculumYear: 2026,
      title: "The Wearable Artificial Kidney",
      accepts: [],
      symptoms: [
        "Today's dialysis works in sessions; a real kidney never stops",
        "The goal is continuous filtering you can walk around with",
        "The hard part is regenerating the fluid rather than carrying it",
        "Smaller and continuous would mean fewer dietary restrictions",
        "Still experimental — but it targets the thing patients say is worst about dialysis",
      ],
      // VERIFY: current development status — this is an active research area and
      // details will change. Check before shipping.
      narrative:
        "Conventional dialysis removes waste in a few long sessions a week, while a healthy kidney works [BLANK]. That difference is why people on dialysis face strict fluid and diet limits and often feel washed out afterwards. A wearable artificial kidney aims to filter [BLANK] instead, in a device small enough to be worn. The central engineering problem isn't the filter but the fluid: a portable device can't carry the volumes a dialysis machine uses, so it has to [BLANK] the same fluid over and over. Early trials have shown the idea is [BLANK], with reliability and miniaturisation the remaining obstacles. It would not replace a [BLANK], but it could make the wait far more bearable.",
      blanks: ["continuously", "constantly", "regenerate", "workable", "transplant"],
      wordBank: ["continuously", "constantly", "regenerate", "workable", "transplant", "occasionally", "discard", "impossible"],
    },

    // ── Mon Sep 28 · Degenerative/Chronic ────────────────────────────────────
    "2026-09-28": {
      mode: "diagnose",
      curriculumYear: 2026,
      title: "Prostate Cancer",
      accepts: ["prostate cancer", "prostate carcinoma"],
      symptoms: [
        "A man in his late sixties with no complaints at all",
        "Picked up after a raised blood test result",
        "A family history on his father's side",
        "Early disease causes no symptoms whatsoever",
        "One of the most common cancers in men — and one where many cases grow too slowly to ever cause harm",
      ],
      // VERIFY: incidence ranking; active surveillance proportion; risk factors
      narrative:
        "Prostate cancer is among the most common cancers in men, and it is unusual in that many cases grow so [BLANK] that they would never have caused symptoms in a person's lifetime. Early disease produces no symptoms at all, which is why it is typically found through a raised [BLANK] blood test rather than by the person noticing anything. Risk rises with age and is higher with a [BLANK] history and in men of African ancestry. Because treatment carries real side effects, low-risk disease is often managed with active [BLANK] — monitoring closely and treating only if it changes — rather than [BLANK] intervention.",
      blanks: ["slowly", "PSA", "family", "surveillance", "immediate"],
      wordBank: ["slowly", "PSA", "family", "surveillance", "immediate", "quickly", "sugar", "dietary"],
    },

    // ── Tue Sep 29 · Infectious ──────────────────────────────────────────────
    "2026-09-29": {
      mode: "diagnose",
      curriculumYear: 2027,
      title: "Epididymitis",
      accepts: ["epididymitis", "epididymo-orchitis", "inflamed epididymis"],
      symptoms: [
        "Pain in one side of the scrotum, building over a couple of days",
        "The area is swollen, red and warm",
        "There's a fever and burning on passing urine",
        "Supporting the scrotum makes the pain a little better",
        "Gradual onset is the crucial detail — the dangerous alternative arrives in minutes, not days",
      ],
      // VERIFY: causative organisms by age group; Prehn's sign reliability
      narrative:
        "Epididymitis is inflammation of the coiled tube behind the testicle that stores sperm. In younger men it commonly follows a sexually transmitted infection; in older men it more often comes from ordinary urinary [BLANK]. Symptoms build over [BLANK] rather than minutes, and there is usually fever and burning on passing urine — features that help distinguish it from testicular torsion, where onset is sudden and the testicle rides [BLANK]. That distinction matters enormously, because torsion is an [BLANK] and this is not. It is treated with antibiotics, rest and [BLANK] of the scrotum.",
      blanks: ["bacteria", "days", "high", "emergency", "support"],
      wordBank: ["bacteria", "days", "high", "emergency", "support", "viruses", "seconds", "low"],
    },

    // ── Wed Sep 30 · Genetic/Congenital ──────────────────────────────────────
    "2026-09-30": {
      mode: "diagnose",
      curriculumYear: 2027,
      title: "Wilms' Tumour (Nephroblastoma)",
      accepts: ["wilms tumour", "wilms tumor", "wilms' tumour", "nephroblastoma", "childhood kidney cancer"],
      symptoms: [
        "A well-looking toddler, eating and playing normally",
        "A parent felt a firm lump in the tummy while bathing them",
        "Blood pressure is higher than expected for the age",
        "It affects one kidney and is painless",
        "The most common kidney cancer of early childhood — and one of the real success stories of paediatric oncology",
      ],
      // VERIFIED 2026-08-30: most common paediatric kidney cancer, ~6% of childhood
      // cancers. 5-year relative survival 92.6% (US NPCR 2001-2019); overall cure rate
      // commonly cited 85-90%. ~75% of cases before age 5, mean age 2-3. Unilateral in
      // ~90-95%. Outcome gains driven by SIOP and COG cooperative trials.
      narrative:
        "Wilms' tumour is a cancer of the kidney arising from cells left over from [BLANK] development, and it is the most common kidney cancer in young [BLANK]. It is typically found as a painless firm lump in the abdomen, often noticed by a parent during bathing or dressing, in a child who otherwise seems entirely [BLANK]. It usually affects one kidney only. Despite being cancer, outcomes are among the best in paediatric oncology, with the large majority of children [BLANK] — a change driven by decades of coordinated international [BLANK].",
      blanks: ["kidney", "children", "well", "cured", "trials"],
      wordBank: ["kidney", "children", "well", "cured", "trials", "lung", "adults", "unwell"],
    },
  },
};

export default september2026;
