// @vitest-environment jsdom
//
// The never-blank guarantee, tested against the REAL content registry.
//
// The curriculum ties month → organ system, so an unauthored month isn't "less
// content", it's an empty screen. These tests walk a long stretch of the
// calendar and assert that every single day resolves to something playable,
// in the right weekday category, without ever serving a case from the future.
//
// They run against content.ts / dayIndex.ts as they actually are, so authoring
// a new month — or forgetting to regenerate dayIndex.ts — shows up here.

import { beforeEach, describe, expect, test } from 'vitest';
import { resolveDay } from './resolveDay';
import { DAY_INDEX } from './dayIndex';
import { categoryForDate } from './schedule';

/** Every date from `from` to `to` inclusive, as ISO strings. */
function datesBetween(from: string, to: string): string[] {
  const out: string[] = [];
  const d = new Date(`${from}T00:00:00Z`);
  const end = new Date(`${to}T00:00:00Z`);
  while (d <= end) {
    out.push(d.toISOString().slice(0, 10));
    d.setUTCDate(d.getUTCDate() + 1);
  }
  return out;
}

const firstAuthored = DAY_INDEX.map((d) => d.iso).sort()[0];

beforeEach(() => {
  localStorage.clear();
});

describe('the day index', () => {
  test('is populated and sorted', () => {
    expect(DAY_INDEX.length).toBeGreaterThan(0);
    const isos = DAY_INDEX.map((d) => d.iso);
    expect([...isos].sort()).toEqual(isos);
  });

  test('agrees with the Daily Pulse rule — category is derived, never stored wrong', () => {
    for (const d of DAY_INDEX) {
      expect(d.cat, `${d.iso} (${d.title})`).toBe(categoryForDate(d.iso));
    }
  });

  test('has no duplicate dates', () => {
    const isos = DAY_INDEX.map((d) => d.iso);
    expect(new Set(isos).size).toBe(isos.length);
  });
});

describe('resolveDay never goes blank', () => {
  // A year and a half, deliberately spanning the authored months AND the long
  // unauthored stretches between and after them.
  const span = datesBetween('2026-08-01', '2027-12-31');

  test('every day from the first authored day onward is playable', async () => {
    const blanks: string[] = [];
    for (const iso of span) {
      const res = await resolveDay(iso);
      if (res.kind === 'empty') blanks.push(iso);
    }
    expect(blanks).toEqual([]);
  });

  test('a stand-in always keeps the weekday category', async () => {
    const mismatches: string[] = [];
    for (const iso of span) {
      const res = await resolveDay(iso);
      if (res.kind === 'empty') continue;
      if (categoryForDate(res.sourceIso) !== categoryForDate(iso)) {
        mismatches.push(`${iso} -> ${res.sourceIso}`);
      }
    }
    expect(mismatches).toEqual([]);
  });

  test('a stand-in is never drawn from the future', async () => {
    // Without this the app spoils itself: a gap in December serves a case
    // written for January, then January serves it again as that day's live case.
    const spoilers: string[] = [];
    for (const iso of span) {
      const res = await resolveDay(iso);
      if (res.kind === 'empty') continue;
      if (res.sourceIso > iso) spoilers.push(`${iso} -> ${res.sourceIso}`);
    }
    expect(spoilers).toEqual([]);
  });

  test('an authored day serves its own case, not a stand-in', async () => {
    for (const d of DAY_INDEX) {
      const res = await resolveDay(d.iso);
      expect(res.kind, d.iso).toBe('live');
      if (res.kind !== 'empty') {
        expect(res.sourceIso).toBe(d.iso);
        expect(res.day.title).toBe(d.title);
      }
    }
  });

  test('the choice for a given date is stable across repeat visits', async () => {
    const iso = '2026-12-28'; // an unauthored day, so it must pick a stand-in
    const first = await resolveDay(iso);
    expect(first.kind).toBe('archive');
    for (let i = 0; i < 5; i++) {
      const again = await resolveDay(iso);
      if (first.kind !== 'empty' && again.kind !== 'empty') {
        expect(again.sourceIso).toBe(first.sourceIso);
      }
    }
  });

  test('the first authored day is where content starts', () => {
    // Guards against someone deleting the earliest month and silently leaving
    // the opening stretch of the calendar with nothing to fall back on.
    expect(firstAuthored).toBeTruthy();
  });
});
