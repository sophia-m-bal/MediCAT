import { describe, expect, test } from 'vitest';
import { datesInMonth, isWellnessDate } from '../schedule';
import august from './2026-08';

const sets = Object.entries(august);

describe('August pathology-sorter findings', () => {
  test('every key is a diagnose weekday', () => {
    for (const [iso] of sets) {
      expect(isWellnessDate(iso), `${iso} should be a diagnose day`).toBe(false);
    }
  });

  test('covers every diagnose day in the month (no gaps)', () => {
    const diagnoseDays = datesInMonth('2026-08').filter((d) => !isWellnessDate(d));
    for (const iso of diagnoseDays) {
      expect(august[iso], `missing findings for ${iso}`).toBeDefined();
    }
  });

  test.each(sets)('%s has 5 present / 3 absent, every false one carrying a why', (iso, findings) => {
    expect(findings.length, `${iso}: expected 8 findings`).toBe(8);
    const present = findings.filter((f) => f.present);
    const absent = findings.filter((f) => !f.present);
    expect(present.length, `${iso}: expected 5 present`).toBe(5);
    expect(absent.length, `${iso}: expected 3 absent`).toBe(3);

    findings.forEach((f) => expect(f.text.trim().length, `${iso}: blank finding text`).toBeGreaterThan(0));
    // The rule the file calls out: every false finding must teach the distinction.
    absent.forEach((f) => {
      expect(f.why, `${iso}: false finding "${f.text}" needs a why`).toBeTruthy();
      expect(f.why!.trim().length).toBeGreaterThan(0);
    });
    // Present findings should NOT carry a why (it only renders for false ones).
    present.forEach((f) => expect(f.why, `${iso}: present finding should have no why`).toBeUndefined());
  });
});
