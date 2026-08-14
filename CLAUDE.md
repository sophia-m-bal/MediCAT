# MediCAT

A gamified daily medical education app for curious non-experts (NOT med students
— that market is crowded and it isn't our audience). Twelve months, one organ
system each, ending in a completed full-body map.

The core loop is the **Daily Case**: read one cryptic clue, guess the ailment,
and earn a further clue on each wrong guess (5 clues, 5 attempts). After the
guessing phase, complete a drag-and-drop narrative report to unlock rewards.

Stack: React + TypeScript + Tailwind, built with Vite.

## Legal constraints — do not reintroduce

- The daily game was previously called **"Diagnosle"**. It is now the **Daily
  Case**. The NYT owns Wordle and has issued DMCA takedowns against `-dle`
  clones, citing both the name and the "look and feel."
- **Never use the green/yellow/grey tile grid.** That palette and layout is
  specifically what NYT cites. Monthly theming is our visual identity instead.
- Open question, parked: `medicat.com` is an established college-health EHR
  company, so the name is hard to search for and may be a trademark risk.
  Decision was to keep MediCAT for now and revisit before any public launch.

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

## Content

- Authoring a month: see `AUTHORING.md`, validate with `npm run validate
  src/data/months/YYYY-MM.ts` (or `scripts/validate_month.py` in CI).
- Daily Case content lives in `src/data/months/YYYY-MM.ts`.
- "Did You Know?" trivia is separate: `src/data/trivia/YYYY-MM.ts`, same date
  keys, loaded lazily via `src/data/trivia/index.ts`. Hide the panel when a
  day has no trivia rather than showing an empty box.

## Gotchas

- `loadMonth()` returning `null` (month not authored) and `days[iso]` returning
  `undefined` (gap inside an authored month) are different failures. Handle both.
- Date handling is timezone-sensitive by design: `todayISO()` uses local time to
  pick the calendar day; everything downstream parses ISO strings as UTC so the
  derived weekday is stable across machines. Don't "simplify" this.
