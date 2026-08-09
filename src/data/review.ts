// src/data/review.ts
// ---------------------------------------------------------------------------
// Convention for scientific content that has NOT been checked by a medical
// expert. The goal: every unreviewed fact is obvious and greppable, so a
// reviewer can find it, swap it for verified wording, and clear the flag.
//
// Two markers:
//   1. `@unreviewed` — a comment tag on a file or block whose facts need
//      review. Find everything that needs review:
//          grep -rn "@unreviewed" src
//
//   2. todo('...') — wraps placeholder display text as "{{ ... }}", so an
//      unwritten or unverified field is obvious in the code AND on screen.
//      Find every placeholder still in the app:
//          grep -rn "{{" src
//
// Replacement workflow (see CONTENT.md): an expert edits the data file, swaps
// each todo('x') for the reviewed sentence, then deletes the `@unreviewed`
// tag once the whole block is verified. No component code changes.
// ---------------------------------------------------------------------------

/** Placeholder display text for a not-yet-reviewed field, e.g. `{{ cause of the disease }}`. */
export const todo = (what: string): string => `{{ ${what} }}`;

/** True while a value is still an unreviewed placeholder (for optional runtime badges). */
export const isPlaceholder = (s: string): boolean => s.includes('{{');
