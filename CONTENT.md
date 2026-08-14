# Content & Medical Review

All scientific/medical content in MediCAT is **placeholder** until a qualified
expert reviews it. This file is the map: where that content lives, how it's
flagged, and how to replace it — without touching any app logic.

> ⚠️ Nothing in the app is verified medical information yet. It's structured
> stand-in content so the experience can be designed while real, reviewed
> content is written.

## The two flags

| Flag | Means | Find them all |
|---|---|---|
| `@unreviewed` (in a comment) | this file/block contains facts that need a clinician's review | `grep -rn "@unreviewed" src` |
| `{{ ... }}` (in text) | a specific field is an unwritten/unverified placeholder | `grep -rn "{{" src` |

`{{ ... }}` placeholders come from the `todo('...')` helper in
[`src/data/review.ts`](src/data/review.ts). They render visibly on screen (e.g.
`{{ cause of the disease }}`) so nothing fake ever looks real.

## Where the content lives (the only files a reviewer edits)

| Content | File(s) | Notes |
|---|---|---|
| **Daily cases** (symptoms, narrative, blanks, word bank) | `src/data/months/YYYY-MM.ts` | One file per month. `2026-07.ts` is practice data. |
| **Month template** | `src/data/months/_TEMPLATE.ts` | Copy this to start a new month — it's all `{{ }}` placeholders. |
| **Treatment Lab cases** (patient, vitals, intervention/route/timing, debrief) | `src/data/treatmentLab/YYYY-MM.ts` (+ fixed lists in `lists.ts`) | One case per weekday diagnose day. The game UI holds **zero** medical facts. |
| **Hub tab content** (research feed, media, care tips, ethics prompt) | `src/data/hubContent.ts` | Currently generic placeholders. |
| **Month themes** (organ-system labels) | `src/data/themes.ts` | Labels only, not clinical claims. |

**Components never contain medical facts** — only data files do. So a reviewer
edits data, never code, and nothing can break.

## How a reviewer replaces content

1. Run `grep -rn "@unreviewed" src` to list every block needing review.
2. Open the data file. For each field:
   - Replace the `{{ placeholder }}` (or the practice text) with verified wording.
   - Keep the **shape** identical — same fields, and for narratives keep the
     literal `[BLANK]` markers (the number of `[BLANK]`s must equal the length
     of `blanks`, and every `blanks` entry must also appear in `wordBank`). The
     full invariant list is in [`src/data/README.md`](src/data/README.md).
3. When an entire block is verified, delete its `@unreviewed` comment.
4. `git commit` and push — the changes deploy automatically.

## Authoring a new month

1. Copy `src/data/months/_TEMPLATE.ts` → `src/data/months/2026-09.ts`.
2. Fill every `{{ }}` with reviewed content; set the real dates as keys.
3. Add one line to the registry in `src/data/months/index.ts`.

No other file changes. See `src/data/README.md` for the day/category rules.
