// PATHOLOGY SORTER — September 2026 · 🫘 The Kidneys & Urinary System
//
// SAVE THIS AS:  src/data/pathologySorter/2026-09.ts
//
// Keyed by ISO date, one set per diagnose day. Gate on `mode === "diagnose"`.
//
// ─────────────────────────────────────────────────────────────────────────────
// DESIGN RULE (same as August)
//
// The FALSE findings are never random. Each is drawn from the condition's
// NEAREST NEIGHBOUR — the thing it genuinely gets confused with — so a wrong
// swipe teaches the discriminator rather than just deducting a point.
//
//   Kidney infection  → false findings come from a simple bladder UTI
//   Torsion           → from epididymitis (the mistake that costs testicles)
//   Enlarged prostate → from prostate cancer and from prostatitis
//   IgA nephropathy   → from post-streptococcal kidney disease
//
// Every false finding carries a `why`. That string is the teaching moment.
//
// SHAPE: 8 findings per case, 5 present / 3 absent, each under ~60 chars.
// ─────────────────────────────────────────────────────────────────────────────

export type Finding = {
  text: string;
  present: boolean;
  why?: string; // required on every `false`
};

export const september2026Sorter: Record<string, Finding[]> = {
  // ── Tue · Infectious ────────────────────────────────────────────────────
  "2026-09-01": [
    { text: "Burning or stinging on passing urine", present: true },
    { text: "Needing to go constantly, passing very little", present: true },
    { text: "Cloudy, strong-smelling urine", present: true },
    { text: "Discomfort low down, above the pubic bone", present: true },
    { text: "No fever", present: true },
    { text: "High fever with shaking chills", present: false, why: "Systemic illness means it has reached the kidney — that's pyelonephritis, treated differently." },
    { text: "Pain in the back below the ribs", present: false, why: "Flank pain points upward to the kidney. A bladder infection stays low." },
    { text: "Symptoms building slowly over months", present: false, why: "A UTI arrives over a day or two. Months of symptoms with clear tests suggests bladder pain syndrome." },
  ],

  "2026-09-08": [
    { text: "Started as an ordinary bladder infection", present: true },
    { text: "High fever with shaking chills", present: true },
    { text: "Pain in the flank, below the ribs at the back", present: true },
    { text: "Nausea and vomiting", present: true },
    { text: "Visibly unwell rather than just uncomfortable", present: true },
    { text: "No fever, and otherwise feeling fine", present: false, why: "That's a simple bladder infection. Fever is what marks the climb to the kidney." },
    { text: "Symptoms confined to burning and urgency", present: false, why: "Lower urinary symptoms alone stay a lower UTI. This one makes you systemically ill." },
    { text: "Improves reliably without treatment", present: false, why: "A kidney infection needs treating — it can scar the kidney or seed the bloodstream." },
  ],

  "2026-09-15": [
    { text: "Deep pain between the legs and behind the scrotum", present: true },
    { text: "Fever and flu-like aching", present: true },
    { text: "Burning on passing urine", present: true },
    { text: "Difficulty starting the stream", present: true },
    { text: "The gland is tender", present: true },
    { text: "Completely painless", present: false, why: "Painless obstruction is an enlarged prostate. Inflammation of the gland hurts — that's the split." },
    { text: "Symptoms building gradually over years", present: false, why: "Years of slow change is benign enlargement. The acute form arrives over days." },
    { text: "Blood test done purely for screening", present: false, why: "This person is unwell and came in for it. Screening finds the silent things." },
  ],

  "2026-09-22": [
    { text: "Sexually active young adult", present: true },
    { text: "Mild burning on passing urine", present: true },
    { text: "Unusual discharge", present: true },
    { text: "A partner was recently diagnosed", present: true },
    { text: "Often no symptoms at all", present: true },
    { text: "Severe pain and high fever", present: false, why: "Chlamydia is usually mild or silent. Severe systemic illness suggests it has spread or something else is going on." },
    { text: "Only affects women", present: false, why: "It infects the urethra in men too, and can cause epididymitis." },
    { text: "Clears reliably on its own", present: false, why: "Waiting it out isn't safe — untreated infection can scar and cause infertility." },
  ],

  "2026-09-29": [
    { text: "Pain in one side of the scrotum", present: true },
    { text: "Built up over a day or two", present: true },
    { text: "Fever and burning on passing urine", present: true },
    { text: "The area is swollen, red and warm", present: true },
    { text: "Supporting the scrotum eases it a little", present: true },
    { text: "Came on suddenly, over minutes", present: false, why: "Sudden onset is torsion until proven otherwise — that's the emergency this mimics." },
    { text: "The affected side rides noticeably high", present: false, why: "A high-riding testicle points to torsion, not infection." },
    { text: "No fever and no urinary symptoms", present: false, why: "Their absence removes the main clues that this is infective rather than torsion." },
  ],

  // ── Wed · Genetic / Congenital ──────────────────────────────────────────
  "2026-09-02": [
    { text: "A parent had the same condition", present: true },
    { text: "High blood pressure appearing unusually early", present: true },
    { text: "Dull ache in the back or side", present: true },
    { text: "Both kidneys enlarged", present: true },
    { text: "Kidney function declining slowly over decades", present: true },
    { text: "One kidney affected, the other normal", present: false, why: "The inherited form affects both. A single cyst-filled kidney is a different problem." },
    { text: "Appeared suddenly in adulthood with no family history", present: false, why: "The common adult form is dominantly inherited — a parent usually has it too." },
    { text: "Kidneys are smaller than normal", present: false, why: "Cysts make them substantially larger, sometimes enough to feel through the abdomen." },
  ],

  "2026-09-09": [
    { text: "A school-age child, dry all day", present: true },
    { text: "It has never fully stopped", present: true },
    { text: "A parent did the same at that age", present: true },
    { text: "Sleeps very deeply and is hard to wake", present: true },
    { text: "Bladder and kidneys are structurally normal", present: true },
    { text: "Started recently after months of dry nights", present: false, why: "New onset after being dry is different, and warrants looking for a cause." },
    { text: "Also has daytime accidents and urgency", present: false, why: "Daytime symptoms shift the picture toward bladder dysfunction or infection." },
    { text: "Passing urine hurts", present: false, why: "Pain suggests infection. Straightforward bedwetting doesn't hurt." },
  ],

  "2026-09-16": [
    { text: "Noticed at a newborn check", present: true },
    { text: "One side of the scrotum is empty", present: true },
    { text: "More common after premature birth", present: true },
    { text: "Painless", present: true },
    { text: "Many descend without treatment in the first months", present: true },
    { text: "Sudden severe pain in the groin", present: false, why: "Pain is not part of this. Sudden testicular pain is an emergency and a different diagnosis." },
    { text: "Developed in an older child who was previously normal", present: false, why: "A testicle that was down and is now up needs assessment — that's not congenital." },
    { text: "The testicle never formed at all", present: false, why: "Usually it formed normally and simply stopped short of the scrotum." },
  ],

  "2026-09-23": [
    { text: "Found by chance on a scan for something else", present: true },
    { text: "No symptoms at all", present: true },
    { text: "Present since before birth", present: true },
    { text: "Sits lower in the abdomen than a normal kidney", present: true },
    { text: "Slightly raised lifetime rate of stones and infection", present: true },
    { text: "Causes kidney failure in most people who have it", present: false, why: "It usually works perfectly well. Most people live a full life never knowing." },
    { text: "Develops gradually in adulthood", present: false, why: "It's a fusion that happens during development in the womb, not something acquired." },
    { text: "Always requires surgery", present: false, why: "No treatment is needed unless a complication like obstruction develops." },
  ],

  "2026-09-30": [
    { text: "A toddler who otherwise seems completely well", present: true },
    { text: "A firm lump felt in the abdomen", present: true },
    { text: "Painless", present: true },
    { text: "Usually affects one kidney only", present: true },
    { text: "Blood pressure higher than expected for age", present: true },
    { text: "Severe pain and a very unwell child", present: false, why: "The classic presentation is a well child with a lump — which is what makes it easy to miss." },
    { text: "Most commonly diagnosed in teenagers", present: false, why: "The great majority occur before age five, with an average around two to three." },
    { text: "Rarely survivable", present: false, why: "The opposite — it's one of the strongest success stories in childhood cancer." },
  ],

  // ── Thu · Autoimmune / Inflammatory ─────────────────────────────────────
  "2026-09-03": [
    { text: "Joint pain and fatigue alongside kidney trouble", present: true },
    { text: "A rash across the cheeks, worse in sunlight", present: true },
    { text: "Swelling of ankles and eyelids", present: true },
    { text: "Foaming urine", present: true },
    { text: "Affects multiple organ systems at once", present: true },
    { text: "Confined entirely to the kidney", present: false, why: "Lupus is systemic. Kidney-only disease points somewhere else." },
    { text: "Followed a throat infection by a few days", present: false, why: "That timing suggests IgA nephropathy, not an autoimmune multi-system disease." },
    { text: "Improves with antibiotics", present: false, why: "There's no infection to treat — this needs the immune system suppressed." },
  ],

  "2026-09-10": [
    { text: "Urine turned visibly red or brown", present: true },
    { text: "It happened within a day of a sore throat", present: true },
    { text: "It has happened before with previous infections", present: true },
    { text: "The person is otherwise well", present: true },
    { text: "Blood pressure may be normal", present: true },
    { text: "Blood appeared two weeks after the infection", present: false, why: "A one-to-three week gap is post-streptococcal kidney disease. IgA arrives with the infection." },
    { text: "Marked swelling and very high blood pressure", present: false, why: "Prominent oedema and hypertension fit the post-infectious picture better." },
    { text: "A single episode that never recurs", present: false, why: "Recurring visible blood alongside infections is the characteristic pattern." },
  ],

  "2026-09-17": [
    { text: "Bladder symptoms for many months", present: true },
    { text: "Needing to pass urine extremely frequently", present: true },
    { text: "Pelvic pain that builds as the bladder fills", present: true },
    { text: "Brief relief after emptying", present: true },
    { text: "Urine tests repeatedly negative", present: true },
    { text: "Urine culture grows bacteria", present: false, why: "A positive culture makes this an infection. The defining feature here is that tests stay clear." },
    { text: "Responds well to antibiotics", present: false, why: "No infection means antibiotics don't help — repeated courses are a common wrong turn." },
    { text: "Came on over two days", present: false, why: "Acute onset suggests infection. This is measured in months and years." },
  ],

  "2026-09-24": [
    { text: "Puffiness around the eyes on waking", present: true },
    { text: "Ankle swelling by the end of the day", present: true },
    { text: "Urine froths noticeably", present: true },
    { text: "Several kilos gained in a fortnight, all fluid", present: true },
    { text: "Large amounts of protein in the urine", present: true },
    { text: "Visible blood in the urine is the main feature", present: false, why: "Heavy protein loss defines this. Prominent blood points to a nephritic pattern instead." },
    { text: "Weight loss rather than gain", present: false, why: "Retained fluid means weight goes up, sometimes strikingly fast." },
    { text: "A single known cause in every case", present: false, why: "It's a pattern with many underlying causes — which is why a biopsy is usually needed." },
  ],

  // ── Fri · Acute / Traumatic ─────────────────────────────────────────────
  "2026-09-04": [
    { text: "Sudden severe pain in the side and back", present: true },
    { text: "Pain comes in waves rather than steadily", present: true },
    { text: "Nausea and vomiting", present: true },
    { text: "Blood visible in the urine", present: true },
    { text: "Unable to get comfortable in any position", present: true },
    { text: "Pain eased by lying very still", present: false, why: "Stone pain has people pacing. Lying rigidly still fits peritoneal irritation, like appendicitis." },
    { text: "Gradual onset over several days", present: false, why: "It arrives abruptly, often described as the worst pain a person has had." },
    { text: "High fever alongside the pain", present: false, why: "Fever with a stone suggests infection behind a blockage — that's an emergency, not a routine stone." },
  ],

  "2026-09-11": [
    { text: "Already unwell in hospital for another reason", present: true },
    { text: "Passing much less urine than usual", present: true },
    { text: "Blood waste products rising over days", present: true },
    { text: "Recent severe vomiting and dehydration", present: true },
    { text: "Often reversible if the cause is corrected", present: true },
    { text: "Developed silently over many years", present: false, why: "That's chronic kidney disease. The whole point of this one is that it's sudden." },
    { text: "Kidneys are shrunken and scarred on scanning", present: false, why: "Small scarred kidneys indicate long-standing damage, not an acute insult." },
    { text: "Anaemia that has been present for months", present: false, why: "Long-standing anaemia points to chronic disease — the kidney has been failing to make the hormone for a while." },
  ],

  "2026-09-18": [
    { text: "Completely unable to pass urine", present: true },
    { text: "Severe and worsening lower abdominal pain", present: true },
    { text: "A firm swelling felt above the pubic bone", present: true },
    { text: "Desperate urge with nothing coming", present: true },
    { text: "Relieved immediately by draining the bladder", present: true },
    { text: "Passing small amounts frequently", present: false, why: "Frequent small volumes is overflow or irritation. Complete retention means nothing at all." },
    { text: "Painless", present: false, why: "An acutely distended bladder is intensely painful. Painless retention is a different, chronic picture." },
    { text: "Safe to leave until morning", present: false, why: "Pressure backs up toward the kidneys. This is relieved the same day." },
  ],

  "2026-09-25": [
    { text: "Sudden severe pain in one side of the scrotum", present: true },
    { text: "Woke the person from sleep", present: true },
    { text: "Nausea and vomiting with the pain", present: true },
    { text: "The affected side sits higher than the other", present: true },
    { text: "A teenager or young man", present: true },
    { text: "Pain built up gradually over two days", present: false, why: "Gradual onset suggests epididymitis. Torsion arrives in minutes — and the difference decides the outcome." },
    { text: "Fever and burning on passing urine", present: false, why: "Those point to infection. Torsion typically has neither." },
    { text: "Reasonable to wait and see overnight", present: false, why: "Salvage rates fall sharply with every hour. This is an operating-theatre problem tonight." },
  ],

  // ── Mon · Degenerative / Chronic ────────────────────────────────────────
  "2026-09-07": [
    { text: "Long history of diabetes and high blood pressure", present: true },
    { text: "Tiredness building over months", present: true },
    { text: "Ankles puffy by evening", present: true },
    { text: "Found on a routine blood test", present: true },
    { text: "Anaemia alongside the kidney impairment", present: true },
    { text: "Came on over the course of a week", present: false, why: "Sudden decline is acute kidney injury — often reversible, and managed very differently." },
    { text: "Severe pain over the kidneys", present: false, why: "Chronic kidney disease is painless. That's precisely why it's found late." },
    { text: "Fully reversible with treatment", present: false, why: "Progression can be slowed substantially, but damage already done doesn't come back." },
  ],

  "2026-09-14": [
    { text: "A man in his sixties", present: true },
    { text: "Weak stream that takes a while to start", present: true },
    { text: "Getting up two or three times a night", present: true },
    { text: "Feeling the bladder never quite empties", present: true },
    { text: "Painless", present: true },
    { text: "Fever and deep pelvic pain", present: false, why: "Pain and fever point to prostatitis — inflammation, not obstruction." },
    { text: "Rapid weight loss and bone pain", present: false, why: "Those are red flags for advanced cancer, not benign enlargement." },
    { text: "Turns into prostate cancer if untreated", present: false, why: "Benign enlargement doesn't become cancer. The two can coexist, which is what causes the confusion." },
  ],

  "2026-09-21": [
    { text: "Leaking when coughing, laughing or exercising", present: true },
    { text: "Began after childbirth", present: true },
    { text: "Worsened around menopause", present: true },
    { text: "Has quietly given up activities because of it", present: true },
    { text: "Never mentioned it to a doctor", present: true },
    { text: "Passing urine is painful", present: false, why: "Pain suggests infection or bladder pain syndrome. Leakage on its own doesn't hurt." },
    { text: "Rare, and mostly untreatable", present: false, why: "It's very common and often substantially treatable — the embarrassment does more harm than the condition." },
    { text: "Only occurs in older women", present: false, why: "It affects younger women, and men too, particularly after prostate surgery." },
  ],

  "2026-09-28": [
    { text: "No symptoms whatsoever", present: true },
    { text: "Found after a raised blood test", present: true },
    { text: "A father or brother had it too", present: true },
    { text: "Man in his late sixties", present: true },
    { text: "Many cases grow too slowly to ever cause harm", present: true },
    { text: "Severe pain from the outset", present: false, why: "Early prostate cancer is silent. Pain suggests advanced disease or a different diagnosis." },
    { text: "Always requires immediate aggressive treatment", present: false, why: "Low-risk disease is often monitored instead, precisely because treatment carries real side effects." },
    { text: "Causes a weak stream in every case", present: false, why: "Urinary symptoms are far more often benign enlargement — the two are easily conflated." },
  ],
};

export default september2026Sorter;
