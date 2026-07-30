# Medicat — Data Layer

**Read this instead of opening a month file.** Month files are ~500 lines of
content with zero logic; everything you need to know about their shape is here.

## Layout

```
src/data/
  types.ts          Canonical types. Everything imports from here.
  schedule.ts       Date -> category rule. Pure, no deps.
  README.md         This file.
  months/
    index.ts        Lazy registry. The only file listing which months exist.
    2026-08.ts      One self-contained month. ~500 lines. Do not read casually.
```

## The two-axis curriculum

A day's content is fixed by two independent rules:

- **Month -> organ system.** August is `👁️ The Eyes & Ears`. Set by the
  month file's `theme`.
- **Weekday -> category.** Monday is always Degenerative/Chronic. Set by
  `schedule.ts`, **derived from the date and never stored**, so a day's
  category cannot drift out of sync with the calendar.

| Weekday | Category |
|---|---|
| Mon | Degenerative/Chronic |
| Tue | Infectious |
| Wed | Genetic/Congenital |
| Thu | Autoimmune/Inflammatory |
| Fri | Acute/Traumatic |
| Sat + Sun | Wellness & Research |

## Shape

```ts
type CaseFile = {
  symptoms: string[];  // 3 items
  narrative: string;   // prose containing literal "[BLANK]" markers
  blanks: string[];    // correct answers, in marker order
  wordBank: string[];  // blanks + distractors, shuffled at render
};

type DayEntry = CaseFile & { title: string; mode: "diagnose" | "wellness" };

type MonthData = {
  id: string;                     // "2026-08"
  theme: { name: string; emoji: string; reason: string };
  days: Record<string, DayEntry>; // keyed by ISO "YYYY-MM-DD"
};
```

## One real day, in full

```ts
"2026-08-14": {                       // Friday -> Acute/Traumatic
  mode: "diagnose",
  title: "Black Eye",
  symptoms: [
    "Purple bruising blooming around the eye after a blow",
    "Swelling and tenderness following blunt trauma",
    "Pooled blood turning the eyelid dark and puffy",
  ],
  narrative:
    "A black eye is bruising of the tissue around the eye after blunt [BLANK]. " +
    "The impact ruptures tiny [BLANK] vessels under the skin, letting blood " +
    "pool and turn the area purple, then green and yellow as it [BLANK]. ...",
  blanks: ["trauma", "blood", "heals", "hyphema", "ice"],
  wordBank: ["trauma", "blood", "heals", "hyphema", "ice",
             "infection", "spreads", "cataract"],
}
```

## `mode` — the one branch that matters

- `"diagnose"` (Mon–Fri) -> 5-guess game, **then** the drag-and-drop report.
  `symptoms` are cryptic clues.
- `"wellness"` (Sat/Sun) -> **no guessing step**, open the report directly.
  `symptoms` hold plain key facts; label the block "Key Facts", not "Symptoms".

Both modes render the *same* `NarrativeReport` component. `mode` gates the
guessing phase only.

## Invariants

Enforced by convention today; worth a test if this ever breaks.

1. `blanks.length` === count of `[BLANK]` in `narrative`.
2. Every entry in `blanks` also appears in `wordBank`.
3. `wordBank` has no duplicate strings (two identical chips are ambiguous to drag).
4. `wordBank.length > blanks.length` — there must be distractors.
5. `days` has one entry per calendar day of the month; keys are `YYYY-MM-DD`.
6. `mode` agrees with `isWellnessDate(iso)` from `schedule.ts`.

## Loading a day

```ts
import { todayISO, monthIdForDate, categoryForDate } from "@/data/schedule";
import { loadMonth } from "@/data/months";

const iso = todayISO();
const month = await loadMonth(monthIdForDate(iso)); // null if not authored
const daily = month?.days[iso];                     // undefined if gap
const category = categoryForDate(iso);              // for theming
```

`loadMonth` is **async** — any component reading `daily` needs a loading state.
Never static-import a month file; it defeats code splitting and bloats the
entry chunk.

## Adding a month

1. Author `months/YYYY-MM.ts` (content is written in chat, not in-editor —
   it's a long generation task that competes for context).
2. Add one line to `registry` in `months/index.ts`.

That's it. No other file changes.
