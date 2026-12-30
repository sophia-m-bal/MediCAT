// HUMAN COMPASS — Management & Care · September 2026 · 🫘 Kidneys & Urinary
//
// SAVE THIS AS:  src/data/management/2026-09.ts
//
// Keyed by ISO date, one card per diagnose day. Gate on `mode === "diagnose"`.
//
// ─────────────────────────────────────────────────────────────────────────────
// THE LINE THIS SECTION SITS ON
//
// Management & Care is about LIVING WITH a condition, not treating it. The
// Treatment Lab covers what is done to the disease; this covers the rest.
//
// RULES:
//  · No treatment selection, no dosing, no drug names as recommendations.
//  · Environmental and behavioural guidance only.
//  · Phrase as what people find helpful, never as an instruction to the reader.
//  · Anything clinical becomes a question to ask a clinician, not an answer.
//  · `whenToCall` IS MANDATORY ON EVERY CARD.
//  · Never imply this substitutes for seeing someone.
//
// ── WHAT MAKES THIS MONTH DIFFERENT ─────────────────────────────────────────
// September's conditions are the ones people are least willing to say out loud.
// Incontinence, erectile and urinary symptoms, bedwetting, anything involving
// the testicles — embarrassment delays presentation here more than in any other
// month, and in two of these cases that delay costs an organ.
//
// So several cards carry an explicit line about raising it anyway. That is the
// intervention, as much as anything in the Treatment Lab.
// ─────────────────────────────────────────────────────────────────────────────

export type ManagementCard = {
  livingWith: string;
  tips: string[];
  caregiverNote?: string;
  whenToCall: string[];
  askYourClinician?: string[];
};

export const september2026Management: Record<string, ManagementCard> = {
  // ── Tue · Infectious ────────────────────────────────────────────────────
  "2026-09-01": {
    livingWith:
      "Most urinary infections clear within days of starting treatment. For people who get them repeatedly — which is common and frustrating — the useful work is in the pattern rather than any single episode.",
    tips: [
      "Drink enough that urine stays pale. It is the simplest thing that genuinely reduces recurrence.",
      "Don't hold on when you need to go, and empty fully rather than rushing.",
      "If infections follow sex, passing urine afterwards is a small habit with reasonable evidence behind it.",
      "Finish the course even once symptoms have gone, which usually happens well before the infection has.",
      "If you get them repeatedly, keep a note of dates and triggers — a pattern changes what's offered.",
    ],
    whenToCall: [
      "Fever, shaking chills, or pain in the back below the ribs — the infection has reached the kidney",
      "Vomiting, or being unable to keep fluids down",
      "Visible blood in the urine",
      "No improvement after two or three days of treatment",
      "Pregnancy, which changes how a urinary infection is managed",
    ],
  },

  "2026-09-08": {
    livingWith:
      "A kidney infection takes longer to recover from than people expect — fatigue often lingers for a couple of weeks after the fever has gone and the antibiotics are finished.",
    tips: [
      "Rest properly. This is a systemic illness, not a bladder infection with extra steps.",
      "Keep fluids up, and expect to feel washed out for a while after the acute phase.",
      "Complete the full course; a shortened one leaves infection in the kidney to come back.",
      "If this is a second episode, ask whether imaging is worth doing to look for a structural cause.",
    ],
    whenToCall: [
      "Fever persisting beyond about 48 hours of treatment",
      "Worsening pain, confusion, or feeling much worse rather than slowly better",
      "Being unable to keep tablets or fluids down",
      "Reduced urine output",
      "Any kidney infection during pregnancy — always assessed promptly",
    ],
  },

  "2026-09-15": {
    livingWith:
      "The acute form settles with treatment. The chronic form is a different and much more frustrating condition — persistent pelvic pain with no infection found, often for years, and frequently dismissed along the way.",
    tips: [
      "Warm baths and avoiding long periods of sitting help more than they sound like they should.",
      "Caffeine, alcohol and spicy food worsen symptoms for many people. Worth testing one at a time.",
      "For the chronic form, pelvic floor physiotherapy has better evidence than repeat antibiotic courses.",
      "Keep a symptom record. Chronic pelvic pain fluctuates, and without notes it is hard to tell whether anything is working.",
    ],
    whenToCall: [
      "Inability to pass urine at all — urgent",
      "High fever with shaking chills",
      "Symptoms returning soon after finishing treatment",
      "Blood in the urine or semen",
      "Pain severe enough to affect sleep or work — this is worth escalating rather than enduring",
    ],
    askYourClinician: [
      "Is this the bacterial form, or the chronic pain syndrome?",
      "Is pelvic floor physiotherapy available to me?",
    ],
  },

  "2026-09-22": {
    livingWith:
      "Treatment is straightforward. Everything else about this is social: telling partners, being tested, and dealing with how loaded the whole subject is.",
    tips: [
      "Avoid sex until treatment is complete and any partners have been treated too.",
      "Partner notification can be done anonymously through sexual health services if that is easier.",
      "Retesting after a few months is commonly advised, because reinfection is more common than treatment failure.",
      "Routine screening is recommended for sexually active women under 25 — it is usually silent, which is the entire problem.",
    ],
    whenToCall: [
      "Pelvic or abdominal pain, or fever — possible spread to the upper reproductive tract",
      "Pain or swelling in the testicle",
      "Symptoms persisting after completing treatment",
      "Pregnancy, which affects both treatment and the risk to a newborn",
    ],
  },

  "2026-09-29": {
    livingWith:
      "Pain and swelling settle over one to two weeks, more slowly than the fever does. The residual lump or thickening can take months to disappear entirely, which alarms people unnecessarily.",
    tips: [
      "Scrotal support and elevation genuinely help — this is one where the unglamorous advice works.",
      "Ice, rest, and anti-inflammatories for the first couple of days.",
      "Expect slow improvement. A tender lump that is shrinking is normal; one that is growing is not.",
      "If the cause was a sexually transmitted infection, partners need treating too.",
    ],
    whenToCall: [
      "Sudden severe pain, or pain that becomes dramatically worse — torsion must be excluded",
      "Fever that worsens rather than settles",
      "A lump that grows, or skin that becomes red and shiny",
      "No improvement after a few days of treatment",
    ],
  },

  // ── Wed · Genetic/Congenital ────────────────────────────────────────────
  "2026-09-02": {
    livingWith:
      "This progresses over decades, and for most of that time the person feels entirely well. The management is therefore about protecting function long before anything is noticeable — which asks a lot of someone with no symptoms.",
    tips: [
      "Blood pressure control is the single most effective thing available. Home monitoring makes it real.",
      "Keep fluid intake up and salt intake down; both reduce the hormonal signal that drives cyst growth.",
      "Contact sports carry a risk of bleeding into an enlarged kidney — worth asking about specifically.",
      "The condition is dominantly inherited, so siblings and children can be screened if they wish to be.",
      "Expect a long relationship with a nephrology team rather than a course of treatment.",
    ],
    caregiverNote:
      "This is a family diagnosis. Relatives face a real decision about whether to be tested, and there is no right answer — knowing allows earlier blood pressure control, and also means living with the knowledge for decades.",
    whenToCall: [
      "Sudden severe flank or abdominal pain — possible bleeding into a cyst",
      "Fever with flank pain, which can mean an infected cyst",
      "Visible blood in the urine",
      "A severe or unusual headache — worth prompt assessment given the association with aneurysms",
      "Blood pressure consistently above target at home",
    ],
  },

  "2026-09-09": {
    livingWith:
      "The great majority of children grow out of this without any treatment. The lasting damage is not physical — it is what gets said about it, and the shame a child picks up from a problem they cannot control.",
    tips: [
      "Nothing about this is deliberate, and children cannot try harder at it. That is the single most important fact in this card.",
      "Protect the mattress and make night changes low-drama and matter-of-fact.",
      "Normal fluids through the day, less in the hour or two before bed — not fluid restriction.",
      "Constipation is a surprisingly common contributor and is easy to overlook.",
      "Reward dry nights if you like, but never penalise wet ones — it does not work and it compounds the harm.",
    ],
    caregiverNote:
      "Sleepovers and school trips are usually where this starts to hurt. Most children can be helped to manage those with planning rather than avoidance, and a short course of treatment for specific occasions is a legitimate thing to ask about.",
    whenToCall: [
      "A child who was reliably dry and has started wetting again — this needs a cause looked for",
      "Daytime wetting or urgency alongside it",
      "Pain on passing urine, or unusually frequent drinking and passing of urine",
      "Snoring with disturbed sleep, which can be connected",
      "The child becoming distressed about it — that alone is reason enough to seek help",
    ],
  },

  "2026-09-16": {
    livingWith:
      "Most of this sits with parents in the first year, and then becomes something the person needs to understand about themselves as an adult — specifically that self-examination matters more for them than for most.",
    tips: [
      "Follow-up appointments are the treatment in the watch-and-wait phase. They are not optional formalities.",
      "If surgery is done, it is usually straightforward with a quick recovery.",
      "Fertility is often unaffected, especially when only one side is involved — worth asking rather than assuming.",
      "From adolescence, regular self-examination matters, because the lifetime cancer risk is higher than average.",
    ],
    caregiverNote:
      "Explain this to the child as they grow up rather than leaving it in their notes. An adult who does not know they had an undescended testicle will not know why self-examination matters more for them.",
    whenToCall: [
      "Sudden pain or swelling in the groin or scrotum — urgent",
      "A testicle that was descended and now cannot be felt",
      "Any new lump, firmness or change in size, at any age",
      "Missed follow-up during the first year",
    ],
  },

  "2026-09-23": {
    livingWith:
      "For almost everyone this is an incidental finding that changes nothing. The only practical consequences are a slightly raised lifetime risk of stones and infections, and making sure any future surgeon knows about it.",
    tips: [
      "Keep fluid intake generous, since the unusual drainage makes stones somewhat more likely.",
      "Mention it before any abdominal imaging or surgery — the anatomy and its blood supply are not where a surgeon expects.",
      "Treat urinary infections promptly rather than waiting them out.",
      "No activity restrictions are needed. It works.",
    ],
    whenToCall: [
      "Flank pain, particularly if it comes in waves — possible stone",
      "Fever with flank pain",
      "Visible blood in the urine",
      "A marked drop in how much urine is being passed",
    ],
  },

  "2026-09-30": {
    livingWith:
      "Treatment is intensive and runs for months, usually involving surgery and chemotherapy. The outlook is among the best of any childhood cancer, which does not make the months themselves easier.",
    tips: [
      "Before diagnosis is confirmed, handle the abdomen gently — pressing on the tumour carries a risk of rupture.",
      "Treatment is delivered by a specialist children's cancer team and follows an international protocol rather than being improvised.",
      "Schooling and normal life continue around treatment wherever possible; ask what support exists.",
      "Long-term follow-up continues for years afterwards, monitoring the remaining kidney and late effects.",
    ],
    caregiverNote:
      "Siblings consistently get overlooked during a childhood cancer. Most treatment centres have family support workers specifically for this, and asking early is better than coping and then discovering the cost months later.",
    whenToCall: [
      "Fever during chemotherapy — always urgent, because infection risk is raised",
      "Vomiting, reduced urine output, or unusual drowsiness",
      "Bruising or bleeding more easily than usual",
      "Any new abdominal swelling or pain",
    ],
  },

  // ── Thu · Autoimmune/Inflammatory ───────────────────────────────────────
  "2026-09-03": {
    livingWith:
      "Kidney involvement is one of the more serious ways lupus shows up, and it is managed alongside the rest of the disease rather than separately. Treatment suppresses the immune system, which brings its own set of things to watch.",
    tips: [
      "Sun protection matters for lupus generally — ultraviolet light can trigger flares, including kidney ones.",
      "Blood and urine monitoring is how flares are caught before symptoms appear. The appointments are the treatment.",
      "On immune-suppressing medication, infections are more likely and can be harder to spot.",
      "Blood pressure control protects the kidney independently of controlling the lupus.",
      "Pregnancy is possible but needs planning well in advance, because several medications must be changed first.",
    ],
    whenToCall: [
      "New or worsening swelling of ankles, legs or face",
      "Urine that is frothy, or noticeably reduced in volume",
      "Fever or any sign of infection while on immune suppression — treat as urgent",
      "A lupus flare elsewhere: rash, joint pain, profound fatigue",
      "Planning a pregnancy — before stopping or starting anything",
    ],
    askYourClinician: [
      "Which class of lupus nephritis do I have, and what does that mean?",
      "What are my blood pressure and protein targets?",
    ],
  },

  "2026-09-10": {
    livingWith:
      "Many people with this have a mild course over decades and need monitoring rather than treatment. Living with it mostly means accepting regular checks for a condition that rarely announces itself.",
    tips: [
      "Visible blood in the urine alongside a cold is characteristic and usually settles within days.",
      "Blood pressure control and reducing protein in the urine are what protects function long term.",
      "Keep the monitoring appointments even through years when nothing changes. The point is catching the change.",
      "Reducing salt helps blood pressure and protein loss together.",
    ],
    whenToCall: [
      "Blood in the urine that persists beyond a few days, or appears without an infection",
      "New swelling of the ankles or around the eyes",
      "Frothy urine",
      "Blood pressure consistently above target",
      "A marked reduction in urine output",
    ],
    askYourClinician: [
      "What is my risk of progression, and what are we watching for?",
      "What blood pressure should I be aiming for at home?",
    ],
  },

  "2026-09-17": {
    livingWith:
      "This is a chronic pain condition that behaves like an infection and is not one. Most people have spent years being told their tests are normal, and the first useful step is usually being believed.",
    tips: [
      "Keep a diary of food, drink and symptoms. Triggers are highly individual — common ones are caffeine, alcohol, citrus, tomatoes and artificial sweeteners.",
      "Bladder training can gradually increase how long you can comfortably hold on.",
      "Pelvic floor physiotherapy helps a substantial number of people and is under-offered.",
      "Flares are often stress-linked, which is not the same as stress-caused.",
      "Repeated antibiotic courses for negative cultures do not help and carry their own costs.",
    ],
    whenToCall: [
      "Fever, or a urine test that is actually positive — that is a genuine infection on top",
      "Visible blood in the urine",
      "A sudden change in a long-stable pattern",
      "Pain that is no longer controlled, or is affecting sleep and work",
      "Low mood — chronic pelvic pain carries a real psychological load and that deserves treating too",
    ],
  },

  "2026-09-24": {
    livingWith:
      "The swelling and the weight gain are the visible part. The less visible parts — raised clotting risk and increased vulnerability to infection — are what the monitoring is actually for.",
    tips: [
      "Weigh yourself daily at the same time. It is the earliest and most reliable sign of fluid shifting.",
      "Reducing salt makes a direct difference to how much fluid is retained.",
      "Elevate the legs when sitting; swelling settles downward through the day and around the eyes overnight.",
      "Losing proteins in the urine includes the ones that prevent clots — so leg pain, swelling or breathlessness is taken seriously.",
      "Ask about vaccination status, since this raises infection risk.",
    ],
    whenToCall: [
      "Breathlessness, or chest pain — possible clot, assess urgently",
      "Pain, swelling or redness in one calf",
      "Fever or any sign of infection",
      "Rapid weight gain over a few days, or swelling reaching the abdomen",
      "A marked drop in urine output",
    ],
  },

  // ── Fri · Acute/Traumatic ───────────────────────────────────────────────
  "2026-09-04": {
    livingWith:
      "Passing a stone is an acute event measured in days to weeks. Preventing the next one is the real work, and it matters, because having had one makes another substantially more likely.",
    tips: [
      "Drink enough that urine stays pale, consistently rather than in bursts. This is the single biggest lever.",
      "Reducing salt lowers the calcium your kidneys excrete.",
      "Do not cut out dietary calcium — counterintuitively, that makes stones more likely rather than less.",
      "Strain urine if asked to. Catching the stone means it can be analysed, and the type determines the advice.",
      "Expect to pass it over days to weeks; pain comes in waves as it moves.",
    ],
    whenToCall: [
      "Fever or chills with the pain — infection behind a blockage is an emergency",
      "Vomiting that prevents keeping fluids or pain relief down",
      "Being unable to pass urine at all",
      "Pain that is not controlled by what you have been given",
      "A single working kidney, or known kidney disease — lower threshold for review",
    ],
  },

  "2026-09-11": {
    livingWith:
      "Acute kidney injury usually happens to someone already unwell with something else. The important fact is that it is frequently reversible — and that what happens afterwards determines whether the kidney fully recovers.",
    tips: [
      "During any acute illness with vomiting or diarrhoea, certain regular medications are often paused. Ask which of yours are on that list before you are ill, not during.",
      "Anti-inflammatory painkillers are a common contributor and are usually avoided in people at risk.",
      "Follow up with blood tests afterwards — function can take weeks to return and sometimes does not fully.",
      "Having had one episode raises the risk of chronic kidney disease later, so it is worth following properly.",
    ],
    caregiverNote:
      "If someone is at risk, a written list of which medications to stop during a vomiting or diarrhoeal illness — a sick day list — is one of the more useful pieces of paper in medicine. Ask for one.",
    whenToCall: [
      "Passing much less urine than usual, or none",
      "Increasing drowsiness or confusion",
      "Breathlessness, or swelling developing quickly",
      "Being unable to keep fluids down during an illness",
    ],
  },

  "2026-09-18": {
    livingWith:
      "The catheter relieves it immediately. What follows is a plan for the underlying cause, and often a period of living with a catheter in the meantime, which is more manageable than it sounds once someone has shown you how.",
    tips: [
      "Ask to be taught catheter care properly rather than being handed a leaflet.",
      "Keep the bag below bladder level, and keep fluid intake normal rather than reducing it.",
      "Constipation makes retention more likely and is worth treating actively.",
      "Alcohol and some over-the-counter cold and allergy remedies can precipitate another episode — worth knowing which.",
      "After the catheter comes out, a trial without it is a planned step, not a test you can fail.",
    ],
    whenToCall: [
      "Being unable to pass urine again after the catheter is removed — go back, do not wait",
      "Fever, cloudy or foul-smelling urine, or new pain",
      "No urine draining into the bag despite feeling full",
      "Blood in the urine, or the catheter falling out",
    ],
  },

  "2026-09-25": {
    livingWith:
      "This is an emergency that is over quickly either way. Afterwards, there is recovery from surgery, and — if the testicle could not be saved — a set of conversations that deserve more time than they usually get.",
    tips: [
      "Recovery from the operation takes a couple of weeks; supportive underwear helps considerably.",
      "The other side is usually fixed during the same operation, because the anatomy that allowed it is typically bilateral.",
      "Fertility is generally preserved with one healthy testicle, but this is worth asking about directly.",
      "A prosthesis is an option if one was lost, and can be discussed later rather than decided in the moment.",
    ],
    caregiverNote:
      "The message worth passing on to any teenage boy is blunt and specific: sudden severe pain in a testicle means going to hospital straight away, not waiting to see, and not being too embarrassed to say what hurts. Embarrassment is the main reason this presents too late.",
    whenToCall: [
      "Any sudden severe testicular pain, ever again — including on the other side",
      "Fever, spreading redness, or wound discharge after surgery",
      "Pain that worsens rather than settles over the first days",
      "A new lump or change in size at any point in future",
    ],
  },

  // ── Mon · Degenerative/Chronic ──────────────────────────────────────────
  "2026-09-07": {
    livingWith:
      "Chronic kidney disease is lived with for years and usually feels like nothing for most of them. Almost everything that determines how it goes happens at appointments and in daily habits, not in response to symptoms.",
    tips: [
      "Blood pressure is the main lever. Home monitoring, and knowing your target, does more than almost anything else.",
      "Reducing salt lowers blood pressure and protein loss at the same time.",
      "Ask for a sick day list — which medications to pause during vomiting or diarrhoea, because dehydration on certain drugs can tip function sharply.",
      "Anti-inflammatory painkillers are generally avoided; check before taking anything new, including over the counter.",
      "Ask what your eGFR number means and what the trend is. The trajectory matters more than any single reading.",
    ],
    whenToCall: [
      "A marked drop in urine output",
      "Swelling appearing or worsening quickly",
      "Breathlessness, particularly lying flat",
      "Confusion, severe fatigue or nausea",
      "Any illness with vomiting or diarrhoea, which can precipitate acute injury on top",
    ],
    askYourClinician: [
      "What stage am I, and is it stable or declining?",
      "What are my blood pressure and protein targets, and which medications protect my kidneys?",
    ],
  },

  "2026-09-14": {
    livingWith:
      "Symptoms are gradual and the main cost is sleep. Many people manage for years with nothing more than small adjustments, and treatment is driven by how much it bothers them rather than by the size of the gland.",
    tips: [
      "Stop drinking fluids a couple of hours before bed; caffeine and alcohol in the evening make night waking worse.",
      "Double voiding — passing urine, waiting a moment, then trying again — helps with incomplete emptying.",
      "Some decongestants and antihistamines can worsen the stream, and are worth checking before buying.",
      "Constipation makes everything worse by pressing on the same space.",
      "A bladder diary over a few days gives a clinician far more than a description from memory.",
    ],
    whenToCall: [
      "Being completely unable to pass urine — emergency",
      "Blood in the urine",
      "Fever with urinary symptoms",
      "Dribbling constantly, or a sense the bladder never empties at all",
      "Weight loss or bone pain alongside urinary symptoms",
    ],
  },

  "2026-09-21": {
    livingWith:
      "This is extremely common, substantially treatable, and goes unreported for years. People quietly stop running, stop travelling, stop going out — and never mention it, which is the only part of this that is genuinely hard to fix.",
    tips: [
      "Pelvic floor training works for a large share of people, but technique matters — most people doing it unsupervised are using the wrong muscles.",
      "Benefit takes months rather than weeks. Stopping at six weeks is the usual reason it is judged not to work.",
      "A bladder diary identifies the type, and the types are treated completely differently.",
      "Caffeine is a bladder irritant and reducing it helps urgency specifically.",
      "Cutting back on fluids to reduce leaking backfires: concentrated urine irritates the bladder more.",
    ],
    whenToCall: [
      "Pain on passing urine, or blood in the urine",
      "Sudden onset rather than gradual",
      "Leaking alongside new weakness, numbness or back pain — needs urgent assessment",
      "Recurrent urinary infections",
      "Skin breakdown from dampness",
    ],
    askYourClinician: [
      "Which type do I have — stress, urge, or both?",
      "Can I be referred to a pelvic floor physiotherapist?",
    ],
  },

  "2026-09-28": {
    livingWith:
      "Many men with low-risk prostate cancer are monitored rather than treated, which is medically sound and psychologically difficult — living with an untreated cancer takes some getting used to.",
    tips: [
      "Active surveillance is a plan, not a delay. Knowing the schedule of tests makes it easier to live with.",
      "The anxiety of monitoring is a real and recognised cost. Say so if it is affecting you; support exists.",
      "If treatment is chosen, ask specifically about effects on continence and sexual function, and over what timescale.",
      "Exercise and cardiovascular health matter — men with localised prostate cancer are statistically more likely to die of heart disease than of the cancer.",
      "Bring someone to appointments. There is a lot of information and most of it arrives at once.",
    ],
    whenToCall: [
      "New bone pain, particularly in the back, hips or ribs",
      "Difficulty passing urine, or blood in the urine or semen",
      "Unexplained weight loss or persistent fatigue",
      "New weakness or numbness in the legs, or difficulty controlling bladder or bowel — urgent",
      "A PSA result that has changed significantly between tests",
    ],
    askYourClinician: [
      "What is my risk category, and what would make us change plan?",
      "What are the realistic effects of each treatment on continence and sexual function?",
    ],
  },
};

export default september2026Management;
