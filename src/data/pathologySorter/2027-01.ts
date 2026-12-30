// PATHOLOGY SORTER — January 2027 · 🧠 The Brain & Mind
//
// SAVE THIS AS:  src/data/pathologySorter/2027-01.ts
//
// Keyed by ISO date, one set per diagnose day. Gate on `mode === "diagnose"`.
//
// ─────────────────────────────────────────────────────────────────────────────
// DESIGN RULE (unchanged since August)
//
// The FALSE findings are never random. Each is drawn from the condition's
// NEAREST NEIGHBOUR — the thing it genuinely gets confused with — so a wrong
// swipe teaches the discriminator rather than just deducting a point.
//
// January has the best set of these in the project so far, because neurology
// is full of pairs that look alike and are handled completely differently:
//
//   Stroke      ↔ TIA              symptoms clear completely, or they don't
//   Bell's palsy ↔ stroke          the forehead moves, or it doesn't
//   Meningitis  ↔ encephalitis     membranes inflamed, or the tissue itself
//   Concussion  ↔ subdural bleed   right away, or three weeks later
//   Alzheimer's ↔ subdural bleed   months of decline, or weeks — and treatable
//   MS          ↔ Guillain-Barré   relapsing and scattered, or ascending once
//   Parkinson's ↔ essential tremor trembling at rest, or when reaching
//   Epilepsy    ↔ fainting         slow to come round, or quick
//   Migraine    ↔ TIA              aura spreads over minutes; a TIA arrives whole
//
// SHAPE: 8 findings per case, 5 present / 3 absent, each under ~60 chars.
// Every `present: false` carries a `why`. That string is the teaching moment.
// ─────────────────────────────────────────────────────────────────────────────

export type Finding = {
  text: string;
  present: boolean;
  why?: string; // required on every `false`
};

export const january2027Sorter: Record<string, Finding[]> = {
  // ── Fri · Acute/Traumatic ───────────────────────────────────────────────
  "2027-01-01": [
    { text: "Came on suddenly, within a minute or two", present: true },
    { text: "Weakness down one side of the body", present: true },
    { text: "The face is drooping on that side", present: true },
    { text: "Speech is slurred and hard to follow", present: true },
    { text: "The symptoms are still there an hour later", present: true },
    { text: "Everything resolved completely within the hour", present: false, why: "Full resolution points to a TIA — same symptoms, no lasting damage, still an emergency." },
    { text: "The forehead on that side still wrinkles", present: false, why: "A spared forehead suggests Bell's palsy. A stroke usually takes the forehead too." },
    { text: "Symptoms built up gradually over days", present: false, why: "Gradual onset is not a stroke. Stroke arrives all at once." },
  ],

  "2027-01-08": [
    { text: "A blow to the head earlier today", present: true },
    { text: "Headache and a foggy, slowed-down feeling", present: true },
    { text: "Light and noise are hard to tolerate", present: true },
    { text: "Never lost consciousness", present: true },
    { text: "The brain scan looks completely normal", present: true },
    { text: "Confusion that began three weeks after the injury", present: false, why: "A long gap between injury and symptoms suggests a slow bleed, not concussion." },
    { text: "A scan showing a collection of blood", present: false, why: "Concussion is a functional injury — if the scan shows a bleed, it's a different diagnosis." },
    { text: "Weakness down one side of the body", present: false, why: "One-sided weakness is not part of concussion and needs urgent reassessment." },
  ],

  "2027-01-15": [
    { text: "One arm went weak and speech slurred", present: true },
    { text: "It lasted about twenty minutes", present: true },
    { text: "Everything returned completely to normal", present: true },
    { text: "They feel entirely well now", present: true },
    { text: "It still needs urgent assessment", present: true },
    { text: "Some weakness is still present today", present: false, why: "Anything left behind makes it a stroke, not a TIA — the clearing is the whole distinction." },
    { text: "Zigzag lines spread across vision over 20 minutes", present: false, why: "A slowly spreading visual disturbance is migraine aura. A TIA arrives complete." },
    { text: "Safe to wait and see how the week goes", present: false, why: "Risk of a full stroke is highest in the days right after. Waiting is the dangerous response." },
  ],

  "2027-01-22": [
    { text: "A diving accident into shallow water", present: true },
    { text: "Fully awake and able to describe it", present: true },
    { text: "Nothing felt or moved below chest level", present: true },
    { text: "A clear line on the body above which sensation is normal", present: true },
    { text: "Must not be moved before help arrives", present: true },
    { text: "Weakness affecting one side only", present: false, why: "A one-sided pattern points to the brain. A cord injury cuts across at a level." },
    { text: "Confusion and difficulty speaking", present: false, why: "Thinking and speech are brain functions — the cord carries signals, it doesn't generate them." },
    { text: "Symptoms that came on over several months", present: false, why: "Gradual onset suggests compression or a tumour, not a traumatic injury." },
  ],

  "2027-01-29": [
    { text: "An older person taking blood-thinning medication", present: true },
    { text: "A minor fall a few weeks ago", present: true },
    { text: "Gradually more confused since then", present: true },
    { text: "A headache that has slowly worsened", present: true },
    { text: "Drowsy and less responsive than usual", present: true },
    { text: "Symptoms started within minutes of the fall", present: false, why: "The chronic form bleeds slowly — the delay is what makes the fall seem unrelated." },
    { text: "Decline over two years rather than two weeks", present: false, why: "That timescale fits a dementia. This is weeks, and unlike dementia it can be reversed." },
    { text: "The scan is completely normal", present: false, why: "A normal scan would make this a concussion. Here there is blood to see." },
  ],

  // ── Mon · Degenerative/Chronic ──────────────────────────────────────────
  "2027-01-04": [
    { text: "Family noticed it gradually over about a year", present: true },
    { text: "The same question asked repeatedly", present: true },
    { text: "Memories from decades ago are intact", present: true },
    { text: "Getting lost on familiar routes", present: true },
    { text: "No weakness and no trouble walking", present: true },
    { text: "Decline over the past three weeks", present: false, why: "Weeks rather than months suggests a treatable cause — a slow bleed, infection or medication." },
    { text: "Older memories go before recent ones", present: false, why: "It works the other way round: recent memory fails first, which is the hallmark." },
    { text: "A fall followed by worsening headache", present: false, why: "That pairing points to a subdural bleed — and that one is reversible." },
  ],

  "2027-01-11": [
    { text: "Handwriting has become noticeably smaller", present: true },
    { text: "One arm no longer swings when walking", present: true },
    { text: "Trembling that is worst when the hand is still", present: true },
    { text: "Movements have become slow and effortful", present: true },
    { text: "A reduced sense of smell for several years", present: true },
    { text: "The tremor appears when reaching for a cup", present: false, why: "A tremor on action is essential tremor. Parkinson's trembles at rest and settles on moving." },
    { text: "Both sides affected equally from the start", present: false, why: "It characteristically begins on one side and stays asymmetric for years." },
    { text: "Sudden onset over a single weekend", present: false, why: "This develops over years. Sudden movement problems suggest a stroke." },
  ],

  "2027-01-18": [
    { text: "Attacks since the teenage years", present: true },
    { text: "Throbbing pain, usually on one side", present: true },
    { text: "Nausea alongside the pain", present: true },
    { text: "Needing a dark, quiet room", present: true },
    { text: "It lifts after several hours to a day", present: true },
    { text: "The worst headache of their life, starting instantly", present: false, why: "A thunderclap headache is an emergency — bleeding around the brain until proven otherwise." },
    { text: "Visual symptoms that arrive complete and then clear", present: false, why: "Migraine aura spreads over minutes. Arriving all at once suggests a TIA." },
    { text: "Fever and a stiff neck with the headache", present: false, why: "That combination points at meningitis, not migraine." },
  ],

  "2027-01-25": [
    { text: "More than one episode, months apart", present: true },
    { text: "Each one begins without warning", present: true },
    { text: "Staring with repetitive lip movements", present: true },
    { text: "Confused and exhausted for an hour afterwards", present: true },
    { text: "No obvious provoking cause each time", present: true },
    { text: "Came round within seconds, fully alert", present: false, why: "Quick, clear recovery suggests fainting. A seizure usually leaves someone muddled for a while." },
    { text: "Happened only once, during a very low blood sugar", present: false, why: "A provoked one-off seizure isn't epilepsy — epilepsy means a lasting tendency to recur." },
    { text: "Something should be put in the mouth during one", present: false, why: "Never. It breaks teeth and blocks the airway. Protect the head and let it run its course." },
  ],

  // ── Tue · Infectious ────────────────────────────────────────────────────
  "2027-01-05": [
    { text: "Severe headache with a high fever", present: true },
    { text: "The neck is too stiff to bend forward", present: true },
    { text: "Bright light is painful", present: true },
    { text: "Unwell since this morning, worsening fast", present: true },
    { text: "Nausea and vomiting", present: true },
    { text: "Personality change and odd behaviour", present: false, why: "Altered thinking and behaviour point to the brain tissue itself — that's encephalitis." },
    { text: "A first-ever seizure", present: false, why: "Seizures suggest the tissue is inflamed rather than just the membranes around it." },
    { text: "A rash that fades when a glass is pressed on it", present: false, why: "The worrying rash is the one that does NOT fade. A fading rash is something else." },
  ],

  "2027-01-12": [
    { text: "Fever and headache a couple of days ago", present: true },
    { text: "Now confused and hard to rouse", present: true },
    { text: "A first-ever seizure this morning", present: true },
    { text: "Relatives say the personality seems altered", present: true },
    { text: "Antiviral treatment started before results came back", present: true },
    { text: "Fully alert and thinking clearly throughout", present: false, why: "Clear thinking with a stiff neck fits meningitis. Here the brain tissue is involved." },
    { text: "Neck stiffness and light sensitivity alone", present: false, why: "Those are the meningitis pattern. Encephalitis changes how someone thinks and behaves." },
    { text: "Symptoms building slowly over several months", present: false, why: "This develops over days. Months of change suggests something else entirely." },
  ],

  "2027-01-19": [
    { text: "A deep puncture wound about a week ago", present: true },
    { text: "The wound itself looks unremarkable", present: true },
    { text: "The jaw has become stiff and hard to open", present: true },
    { text: "The face is pulled into a fixed grimace", present: true },
    { text: "Muscle spasms they cannot control", present: true },
    { text: "Spreading redness around the wound", present: false, why: "The bacteria stay put — it's the toxin that travels. A spreading wound infection is different." },
    { text: "Passed on from another person", present: false, why: "Tetanus is not contagious. It comes from the environment through a wound." },
    { text: "Muscles that have gone floppy and weak", present: false, why: "The opposite: the brakes on muscle are blocked, so everything contracts and won't let go." },
  ],

  "2027-01-26": [
    { text: "Bitten by an animal abroad some weeks ago", present: true },
    { text: "The wound healed and was forgotten", present: true },
    { text: "Fever, agitation and confusion now", present: true },
    { text: "Terror at the sight of water", present: true },
    { text: "Almost always fatal once symptoms begin", present: true },
    { text: "Symptoms began within hours of the bite", present: false, why: "The virus travels slowly along nerves — the gap is usually weeks to months." },
    { text: "Treatable with antibiotics at this stage", present: false, why: "It's a virus, and once symptoms start there is effectively no treatment. The window is before." },
    { text: "The wound is still visibly infected", present: false, why: "The original bite is typically long healed, which is why it gets overlooked." },
  ],

  // ── Wed · Genetic/Congenital ────────────────────────────────────────────
  "2027-01-06": [
    { text: "A parent had the same illness", present: true },
    { text: "Began in the late thirties", present: true },
    { text: "Mood and judgment changed first", present: true },
    { text: "Restless movements they cannot suppress", present: true },
    { text: "A test can confirm it decades before onset", present: true },
    { text: "Symptoms present from early childhood", present: false, why: "The usual form begins in mid-life, not childhood." },
    { text: "No family history on either side", present: false, why: "One copy is enough and it's dominant, so an affected parent is the norm." },
    { text: "Trembling that stops when reaching for something", present: false, why: "That's a rest tremor, which fits Parkinson's. These movements are restless and flowing." },
  ],

  "2027-01-13": [
    { text: "Milestones came late in the first two years", present: true },
    { text: "Muscles are tight rather than weak", present: true },
    { text: "One side stiffer than the other", present: true },
    { text: "Reflexes are exaggerated", present: true },
    { text: "The brain injury itself has not progressed", present: true },
    { text: "Abilities have been steadily lost since age ten", present: false, why: "The injury happened once and doesn't advance. Ongoing loss suggests a different, progressive condition." },
    { text: "Intelligence is always affected", present: false, why: "It often isn't — a frequent and damaging assumption." },
    { text: "It began after a head injury at age six", present: false, why: "This is injury to the developing brain around birth, not later trauma." },
  ],

  "2027-01-20": [
    { text: "Seen on a mid-pregnancy ultrasound scan", present: true },
    { text: "A gap in the bones of the lower back", present: true },
    { text: "Weakness in the legs below that level", present: true },
    { text: "Bladder and bowel control affected", present: true },
    { text: "Folic acid before pregnancy reduces the risk", present: true },
    { text: "Develops during the final weeks of pregnancy", present: false, why: "The tube closes in the first month — often before a pregnancy is even known about." },
    { text: "Caused by something done during labour", present: false, why: "It is long established before birth. Nothing in labour causes it." },
    { text: "Affects the arms more than the legs", present: false, why: "The gap is usually low in the back, so it's the legs and bladder that are affected." },
  ],

  "2027-01-27": [
    { text: "A baby's head growing faster than expected", present: true },
    { text: "The soft spot is bulging and tense", present: true },
    { text: "Sleepy, irritable and feeding poorly", present: true },
    { text: "The eyes tend to look persistently downward", present: true },
    { text: "Usually treated by inserting a drainage tube", present: true },
    { text: "The head is smaller than expected for the age", present: false, why: "Fluid builds up and the infant skull expands — the head gets bigger, not smaller." },
    { text: "Resolves on its own without treatment", present: false, why: "Rising pressure damages the brain. It needs draining, not waiting." },
    { text: "Fever and a non-fading rash", present: false, why: "That's the meningitis picture. This is a plumbing problem, not an infection." },
  ],

  // ── Thu · Autoimmune/Inflammatory ───────────────────────────────────────
  "2027-01-07": [
    { text: "A woman in her early thirties", present: true },
    { text: "Numbness in one hand that lasted weeks, then went", present: true },
    { text: "Months later, blurred vision in one eye", present: true },
    { text: "Pain on moving that eye", present: true },
    { text: "Episodes affect different places at different times", present: true },
    { text: "Weakness starting in both feet and climbing", present: false, why: "A single ascending episode after an infection is Guillain-Barré, not MS." },
    { text: "Weakness that worsens through the day and recovers with rest", present: false, why: "Fatigable weakness is myasthenia — the problem is at the muscle, not the nerve's insulation." },
    { text: "A single episode that never recurs", present: false, why: "Diagnosis needs damage separated in both place and time, which is why one episode isn't enough." },
  ],

  "2027-01-14": [
    { text: "Woke up with it — normal the night before", present: true },
    { text: "One half of the face has gone slack", present: true },
    { text: "That eye will not close fully", present: true },
    { text: "Drinks leak from one corner of the mouth", present: true },
    { text: "The forehead on that side will not wrinkle", present: true },
    { text: "The forehead still moves normally", present: false, why: "A spared forehead points to a stroke — that part of the face gets input from both sides of the brain." },
    { text: "Weakness in the arm on the same side", present: false, why: "Limb weakness takes this out of Bell's palsy and into emergency territory." },
    { text: "Both sides of the face affected equally", present: false, why: "Bilateral facial weakness is rare and suggests a different cause entirely." },
  ],

  "2027-01-21": [
    { text: "Fine in the morning, struggling by evening", present: true },
    { text: "A drooping eyelid that worsens through the day", present: true },
    { text: "Double vision that comes and goes", present: true },
    { text: "Chewing becomes hard partway through a meal", present: true },
    { text: "Strength returns after resting", present: true },
    { text: "Weakness that is constant and unchanging", present: false, why: "The defining feature is that it fluctuates — worse with use, better with rest." },
    { text: "Numbness and tingling alongside the weakness", present: false, why: "This affects the signal to muscle only. Sensation is normal." },
    { text: "Symptoms that began after a stomach bug", present: false, why: "A post-infection trigger fits Guillain-Barré. This is not triggered that way." },
  ],

  "2027-01-28": [
    { text: "A stomach bug or chest infection two weeks ago", present: true },
    { text: "Tingling that began in both feet", present: true },
    { text: "Weakness climbing the legs day by day", present: true },
    { text: "Reflexes at the knee and ankle are gone", present: true },
    { text: "Breathing has to be watched closely", present: true },
    { text: "Weakness starting in the face and moving down", present: false, why: "It characteristically ascends from the feet. A descending pattern suggests something else." },
    { text: "Symptoms that come and go over months", present: false, why: "A relapsing pattern over time is MS. This is one episode that climbs over days." },
    { text: "Exaggerated reflexes", present: false, why: "Lost reflexes are an early and important sign here, not brisk ones." },
  ],
};

export default january2027Sorter;
