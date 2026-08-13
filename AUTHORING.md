# MediCAT — Month Authoring Rulebook

Everything required to author one month of content. Read this fully before
writing a new month; run `scripts/validate_month.py` before committing one.

Rules marked **[AUTO]** are checked by the validator. Rules marked **[HUMAN]**
cannot be checked mechanically and are the author's responsibility.

---

## 0. Before anything: the two-axis rule

Every day's content is fixed by two independent axes.

- **Month → organ system.** Set by the month's `theme`.
- **Weekday → category.** Derived from the date in `schedule.ts`. Never stored.

| Weekday | Category | Mode |
|---|---|---|
| Mon | Degenerative/Chronic | diagnose |
| Tue | Infectious | diagnose |
| Wed | Genetic/Congenital | diagnose |
| Thu | Autoimmune/Inflammatory | diagnose |
| Fri | Acute/Traumatic | diagnose |
| Sat | Wellness — prevention, screening, hygiene | wellness |
| Sun | Research — technology, trials, emerging science | wellness |

**[AUTO]** `mode` must agree with the derived category on every day.
**[AUTO]** One entry per calendar day. No gaps, keys are `YYYY-MM-DD`.

---

## 1. Choosing what goes in a slot

### 1.1 The answer must be a diagnosis **[HUMAN]**

Not a symptom, not a sign, not a lab value.

- ✗ Headache, Rash, Nausea, Wheezing, Vertigo, Hearing Loss, Dyspnea, Scales
- ✗ IgA Deficiency, Low Potassium Syndrome, Macrocytosis — defined by a test
  result, so there are no clues to build from
- ✓ Migraine, Psoriasis, Labyrinthitis, Otosclerosis

If the honest clue would be a restatement of the answer, the slot is wrong.

### 1.2 The category must fit without argument **[HUMAN]**

If you find yourself constructing a case for why a condition belongs on its
day, **pick a different condition.** Keratoconus was originally placed on a
Wednesday (Genetic/Congenital); most cases are sporadic, so the placement was
wrong and the narrative inherited the error. The urge to justify is the signal.

### 1.3 One canonical month per condition **[HUMAN]**

A condition is the *answer* in exactly one month, ever. It may be *mentioned*
in other months' narratives freely.

Known collisions in the source topic lists, needing an owner decision:

| Condition | Appears in | Suggested owner |
|---|---|---|
| Hepatitis C | Jun, Oct, Dec | December (Liver) |
| Hepatitis A / B | Oct, Dec | December (Liver) |
| Shingles / Herpes Zoster | Jan, May, Oct | October (Immune) |
| Multiple Sclerosis | Jan, Oct | January (Brain) |
| Myasthenia Gravis | Jan, Jul, Oct | January (Brain) |
| Sarcoidosis | Apr, Oct | October (Immune) |
| Diabetic Retinopathy | Aug, Nov | August (Eyes) |
| Marfan Syndrome | Feb, Jul | February (Heart) |
| Deep Vein Thrombosis | Feb, Jun | June (Blood) |
| Hemangioma | Feb, Dec | December (Liver) |
| Inclusion Body Myositis | Jan, Jul | July (Muscles) |

Maintain the running ledger in `CANONICAL.md` as months are authored.

### 1.4 Curriculum Year tiering **[HUMAN]**

| Year | Test | Example |
|---|---|---|
| 2026 | A non-medical adult could **produce** this name unprompted | Cataracts, Pink Eye, Stye |
| 2027 | They'd **recognize** it if they heard it, but not generate it | Uveitis, Keratoconus, Labyrinthitis |
| 2028 | Specialist knowledge | Neuromyelitis Optica, Tonic Pupil |

**Year 1 is the whole game's survival.** A daily-habit app dies if players fail
40% of days. Every 2026 weekday answer must pass the produce test.

### 1.5 Distribution across the month **[HUMAN]**

Avoid clustering. Across a month aim for:

- **Age spread** — not all elderly. Include pediatric, adult, older adult.
- **Severity spread** — not every Friday an emergency. Mix minor and serious.
- **Anatomy spread** — August is Eyes *and Ears*; don't write 25 eye days.
- **No two adjacent days** with near-identical presentations.

---

## 2. Sensitive conditions

### 2.1 Never a diagnose-day answer **[HUMAN]**

These must never be the object of "guess the ailment," regardless of category
fit. A player may be a patient, a survivor, or bereaved.

- Child abuse, shaken baby syndrome, non-accidental injury
- SIDS / crib death, stillbirth, miscarriage, pregnancy termination
- Suicide, self-harm, overdose
- Eating disorders (anorexia, bulimia, binge eating, diabulimia)
- Sexual assault-related presentations
- Any condition where the "reveal" is a death

### 2.2 Some may appear as wellness content, handled carefully **[HUMAN]**

Grief and bereavement, palliative care, caregiver burnout, advance directives,
and safe-sleep guidance are legitimate Saturday topics. Rules when they appear:

- Informational and supportive in register. No puzzle framing, no scoring
  language, no "fun fact" treatment.
- **Eating disorders: no numbers of any kind** — no calorie, weight, BMI, or
  duration figures, and no description of compensatory behaviors. Signpost to
  support rather than describing mechanics.
- Never imply the condition is the patient's fault.

### 2.3 Tone across all content **[HUMAN]**

- Person-first language. "A person with epilepsy," not "an epileptic."
- No conditions used as punchlines in the Fun Facts feature.
- The "Famous Faces" feature uses only figures who **publicly self-disclosed**,
  or are deceased with well-documented public record. Never infer a diagnosis.

---

## 3. Clues

### 3.1 Structure **[AUTO for count, HUMAN for staging]**

Exactly **5 clues**, revealed one per attempt. Clue 1 shows at load; clues 2-5
unlock on wrong guesses 1-4.

| # | Role | Test |
|---|---|---|
| 1 | Orienting | Should fit **several** conditions. Nearly useless alone. |
| 2 | Narrowing | Points at a body region or mechanism. |
| 3 | Narrowing | Rules out a few plausible siblings. |
| 4 | Discriminating | Rules out the **nearest** neighbour. |
| 5 | Give-away | True of almost nothing else. |

If clue 1 would let a knowledgeable player win immediately, demote it.

### 3.2 Language **[HUMAN]**

- **Plain English. Zero jargon.** If a term needs a gloss, it doesn't belong
  in a clue. Jargon lives in the narrative.
- **Never gloss the answer.** "Opacity (clouding) of the lens" hands over
  Cataracts on a plate.
- **Never leak the answer's root.** No "cataract-like," no "conjunctival"
  when the answer is Conjunctivitis.
- Patient-file voice: what someone would notice or report, not what a chart
  would record.
- Each clue adds new information **[AUTO: no exact duplicates]**. Three
  rephrasings of one fact is one clue, not three.

### 3.3 The discriminator requirement **[HUMAN]**

Every diagnose case must name its **nearest neighbour** and the single detail
separating them. That detail belongs in clue 4 or 5, and again in the narrative.

| Case | Nearest neighbour | Discriminator |
|---|---|---|
| Stye | Chalazion | Stye hurts; chalazion doesn't |
| Swimmer's ear | Middle ear infection | Tugging the outer ear hurts |
| Pink eye | Allergic conjunctivitis | Itching dominates in allergy; contagion in infection |
| Blocked tear duct | Eye infection | Eye waters but the white stays white |
| AMD | Glaucoma | Central loss vs. peripheral loss |

**If you cannot name the discriminator, the case is not ready to write.**

---

## 4. Narratives

### 4.1 Shape **[AUTO for blank count]**

- Exactly **5 `[BLANK]` markers**, matching `blanks` in order.
- Roughly 5-7 sentences. Long enough to teach, short enough to finish.
- Covers, in order: what it is → mechanism → who gets it / why → the
  discriminator → what's done about it.

### 4.2 The gloss pattern **[HUMAN]**

Medical term first, plain meaning in parentheses:

> tears spill onto the cheek — a symptom called epiphora (constant watering)

> a bulging appearance called proptosis (the eye protruding out)

This is the app's whole vocabulary-teaching mechanism. The player meets the
idea in plain words during the game, then earns the technical term after.
Gloss on **first use only**, and don't gloss words in general use.

### 4.3 Choosing what to blank **[HUMAN]**

- Blank **content words** — anatomy, mechanism, key modifiers. Never articles,
  prepositions, or connectives.
- Each blank must be **recoverable** from surrounding context plus the word
  bank. The player is learning, not guessing.
- **Never blank two words that could swap.** If two blanks both take anatomy
  terms and either chip fits either slot, a correct player scores wrong.
- Don't blank the answer itself, or a trivial inflection of it.

---

## 5. Word banks

**[AUTO]** 5 answers + 3 distractors = 8 chips.
**[AUTO]** Every answer appears in the bank.
**[AUTO]** No duplicate chips — two identical draggables are ambiguous.

**[HUMAN]** Distractors must be:
- **Plausible** — from the same semantic family as some answer (anatomy for
  anatomy, process for process). "Bone" against eye anatomy is lazy.
- **Clearly wrong on inspection** — a player who read the narrative shouldn't
  hesitate.
- **Non-fitting anywhere** — a distractor that could correctly fill a
  *different* blank is a bug the validator can't see. Check each distractor
  against all five slots.

Useful distractor pattern: the true opposite (`horizontal`/`vertical`,
`permanent`/`temporary`, `inward`/`outward`). Teaches by contrast.

---

## 6. Medical accuracy

### 6.1 Risk triage **[HUMAN]**

Confidence is not uniform. Flag with `// VERIFY:` and check before shipping:

| Risk | Pattern | Action |
|---|---|---|
| **High** | *usually, most, often, runs in families, typically* | Always verify |
| **High** | Any number, percentage, age, or timeframe | Always verify |
| **High** | *leading cause of, the most common* | Always verify |
| **Low** | Mechanism — "the lens clouds," "the retina peels away" | Ship as-is |
| **Low** | Standard terminology and definitions | Ship as-is |

Mark confirmed claims `// VERIFIED: <source>` so they aren't rechecked.

### 6.2 Sources **[HUMAN]**

In order of preference — all US federal, public domain, free to use commercially:

1. **MedlinePlus** / **MedlinePlus Genetics** — patient-register, has an API
2. **NEI**, **NIDCD**, **NIDDK**, **NHLBI** and other NIH institutes
3. **CDC** — infectious disease, epidemiology
4. **USPSTF** — screening and prevention (Saturday content)
5. **ClinicalTrials.gov** — research (Sunday content)
6. **StatPearls** (NCBI Bookshelf) — clinical depth; check licence per article

**Never** extract structured content from commercial textbooks, subscription
references, or shadow-library PDFs. Facts aren't copyrightable; a curated
compilation of which conditions matter and which findings define them is.

MedlinePlus **images are not public domain** — text only.

### 6.3 Clinical safety **[HUMAN]**

- **No dosing. Ever.** Not in narratives, not in Treatment Lab, not in trivia.
- Name drug **classes** rather than products where possible.
- Where a condition has genuine red flags, **include them** — the hyphema line
  in Black Eye is the model. Educational content that omits "when to worry" is
  worse than none.
- Never phrase anything as advice to the reader about their own care.
- Association is not causation. "Untreated hearing loss is associated with
  faster cognitive decline" ≠ "hearing aids prevent dementia."
- Every case is reviewed by a licensed clinician before public launch.

---

## 7. Wellness & research days

Saturdays and Sundays skip the guessing phase; the report opens directly.

- `symptoms` holds **key facts**, not clues. Label the block "Key Facts" in UI.
- Still exactly 5, still plain language.
- `accepts: []` — nothing to guess.
- **Saturday** = things a person can *do*: screening, prevention, hygiene, habits.
- **Sunday** = things being *developed*: technology, trials, emerging science.
- Sunday content should note honestly what a technology **cannot** do. The gene
  therapy card says it preserves rather than restores vision; that honesty is
  the point of the section.

---

## 8. Pre-commit checklist

Mechanical — run `python3 scripts/validate_month.py src/data/months/YYYY-MM.ts`:

- [ ] 5 clues every day, no duplicates
- [ ] 5 `[BLANK]` markers matching `blanks` length
- [ ] Every answer present in its word bank
- [ ] No duplicate word-bank chips, >=3 distractors
- [ ] `mode` matches the weekday-derived category
- [ ] No calendar gaps; keys well-formed
- [ ] `accepts` and `curriculumYear` present on every entry

Human — no script can check these:

- [ ] Every answer is a diagnosis, not a symptom or lab value
- [ ] Every category fits without argument
- [ ] Every Year-1 answer passes the "produce it unprompted" test
- [ ] Every case names its nearest neighbour and discriminator
- [ ] No clue leaks the answer's root or glosses the answer
- [ ] Clue 1 fits several conditions
- [ ] No distractor could correctly fill another blank
- [ ] No condition on the §2.1 exclusion list
- [ ] No condition already canonical to another month
- [ ] All `// VERIFY` flags resolved
- [ ] Age, severity, and anatomy reasonably spread
- [ ] Clinician review complete
