import { describe, expect, test } from 'vitest';
import { datesInMonth, isWellnessDate } from '../schedule';
import august from './2026-08';

const cards = Object.entries(august);

describe('August management cards', () => {
  test('every key is a weekday (diagnose) date — no wellness days', () => {
    for (const [iso] of cards) {
      expect(isWellnessDate(iso), `${iso} should be a diagnose day`).toBe(false);
    }
  });

  test('covers every diagnose day in the month (no gaps)', () => {
    const diagnoseDays = datesInMonth('2026-08').filter((d) => !isWellnessDate(d));
    for (const iso of diagnoseDays) {
      expect(august[iso], `missing management card for ${iso}`).toBeDefined();
    }
  });

  test.each(cards)('%s is well-formed with the mandatory whenToCall', (iso, card) => {
    expect(card.livingWith.trim().length, `${iso}: empty livingWith`).toBeGreaterThan(0);

    expect(card.tips.length, `${iso}: needs 3-5 tips`).toBeGreaterThanOrEqual(3);
    expect(card.tips.length, `${iso}: needs 3-5 tips`).toBeLessThanOrEqual(5);
    card.tips.forEach((tip) => expect(tip.trim().length, `${iso}: blank tip`).toBeGreaterThan(0));

    // The rule the content file calls out in bold: red flags are non-negotiable.
    expect(card.whenToCall.length, `${iso}: whenToCall is mandatory`).toBeGreaterThan(0);
    card.whenToCall.forEach((f) => expect(f.trim().length, `${iso}: blank whenToCall`).toBeGreaterThan(0));

    // Optional blocks, when present, must not be empty.
    if (card.caregiverNote !== undefined) {
      expect(card.caregiverNote.trim().length, `${iso}: empty caregiverNote`).toBeGreaterThan(0);
    }
    if (card.askYourClinician !== undefined) {
      expect(card.askYourClinician.length, `${iso}: empty askYourClinician`).toBeGreaterThan(0);
    }
  });
});
