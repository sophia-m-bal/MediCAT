# Medicat

A gamified daily medical education app. The core loop is "Diagnosle": read three
cryptic symptoms, guess the ailment in 5 tries, then complete a drag-and-drop
narrative report to unlock rewards.

Stack: React + TypeScript + Tailwind, built with Vite.

## Data layer — read the schema, not the data

`src/data/months/YYYY-MM.ts` files are ~500 lines of pure content each, with no
logic. Twelve of them is ~114k tokens.

**Read `src/data/README.md` instead.** It documents the types, the
weekday->category rule, the `mode` branch, the invariants, and a full worked
example. It is sufficient for every task that isn't authoring content.

Only open an actual month file when the task is specifically about that month's
content. A permission rule will prompt before those reads — if you find yourself
triggering it to "check the data shape," the answer is in README.md.

Month content is authored outside the editor and pasted in. Don't generate
31 days of medical cases in-session; it's a long generation task that competes
for the context this project needs for component work.

## Coding standards

- **Theming is dynamic.** The current month's theme loads into a variable `t`.
  Never hard-code color classes (`bg-blue-500`, `text-gray-800`). Use
  `t.boxDark`, `t.accentBg`, `t.text`, etc.
- **No new dependencies** without asking. Specifically no dnd-kit,
  react-beautiful-dnd, or framer-motion — drag-and-drop uses the native HTML5
  API, animation uses Tailwind. Keeps the Vite server fast.
- **Never static-import a month file.** Use `loadMonth()` from
  `src/data/months/index.ts`. Static imports defeat code splitting and pull
  every month into the entry chunk.
- `loadMonth` is async. Anything rendering the daily case needs a loading state.

## Gotchas

- `loadMonth()` returning `null` (month not authored) and `days[iso]` returning
  `undefined` (gap inside an authored month) are different failures. Handle both.
- Date handling is timezone-sensitive by design: `todayISO()` uses local time to
  pick the calendar day; everything downstream parses ISO strings as UTC so the
  derived weekday is stable across machines. Don't "simplify" this.
