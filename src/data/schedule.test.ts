import { afterEach, describe, expect, test } from 'vitest';
import {
  categoryForDate,
  datesInMonth,
  formatDateLong,
  isWellnessDate,
  monthIdForDate,
  todayISO,
} from './schedule';

// August 2026 anchor: the 13th is a Thursday, so the surrounding week gives us
// one known date per weekday to pin the whole derivation table.
describe('categoryForDate — weekday → category', () => {
  test.each([
    ['2026-08-17', 'Degenerative/Chronic'], // Mon
    ['2026-08-18', 'Infectious'], // Tue
    ['2026-08-19', 'Genetic/Congenital'], // Wed
    ['2026-08-13', 'Autoimmune/Inflammatory'], // Thu
    ['2026-08-14', 'Acute/Traumatic'], // Fri
    ['2026-08-15', 'Wellness & Research'], // Sat
    ['2026-08-16', 'Wellness & Research'], // Sun
  ])('%s → %s', (iso, expected) => {
    expect(categoryForDate(iso)).toBe(expected);
  });

  test('rejects malformed dates rather than guessing', () => {
    expect(() => categoryForDate('2026-8-1')).toThrow(); // needs zero-padding
    expect(() => categoryForDate('not-a-date')).toThrow();
    expect(() => categoryForDate('2026/08/15')).toThrow();
  });
});

describe('isWellnessDate', () => {
  test('weekends are wellness, weekdays are not', () => {
    expect(isWellnessDate('2026-08-15')).toBe(true); // Sat
    expect(isWellnessDate('2026-08-16')).toBe(true); // Sun
    expect(isWellnessDate('2026-08-17')).toBe(false); // Mon
    expect(isWellnessDate('2026-08-14')).toBe(false); // Fri
  });
});

describe('monthIdForDate', () => {
  test('takes the YYYY-MM prefix', () => {
    expect(monthIdForDate('2026-08-14')).toBe('2026-08');
    expect(monthIdForDate('2027-12-01')).toBe('2027-12');
  });
});

describe('datesInMonth', () => {
  test('31-day month is complete and ordered', () => {
    const days = datesInMonth('2026-08');
    expect(days).toHaveLength(31);
    expect(days[0]).toBe('2026-08-01');
    expect(days.at(-1)).toBe('2026-08-31');
  });

  test('February honours leap years', () => {
    expect(datesInMonth('2027-02')).toHaveLength(28);
    expect(datesInMonth('2028-02')).toHaveLength(29); // leap
    expect(datesInMonth('2028-02').at(-1)).toBe('2028-02-29');
  });
});

describe('formatDateLong', () => {
  test('renders a stable UTC-anchored long date', () => {
    // Must not drift by a day regardless of the machine's timezone.
    expect(formatDateLong('2026-08-15')).toBe('Saturday, August 15, 2026');
    expect(formatDateLong('2026-01-01')).toBe('Thursday, January 1, 2026');
  });
});

describe('todayISO — ?date override', () => {
  const original = Object.getOwnPropertyDescriptor(globalThis, 'window');
  afterEach(() => {
    if (original) Object.defineProperty(globalThis, 'window', original);
    else delete (globalThis as { window?: unknown }).window;
  });

  const stubSearch = (search: string) => {
    (globalThis as { window?: unknown }).window = { location: { search } };
  };

  test('a valid ?date param overrides "today"', () => {
    stubSearch('?date=2026-12-25');
    expect(todayISO()).toBe('2026-12-25');
  });

  test('an invalid ?date param is ignored, falling back to a real date', () => {
    stubSearch('?date=nonsense');
    expect(todayISO()).toMatch(/^\d{4}-\d{2}-\d{2}$/);
  });

  test('with no window, still returns a well-formed local date', () => {
    delete (globalThis as { window?: unknown }).window;
    expect(todayISO()).toMatch(/^\d{4}-\d{2}-\d{2}$/);
  });
});
