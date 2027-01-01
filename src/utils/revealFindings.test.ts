// Guards the rule that makes Diagnosle a game rather than a reading exercise.
//
// Until 2027-01-01 the patient chart rendered all five findings at attempt
// 0/5. Finding 05 typically states the mechanism outright ("Part of the brain
// has been cut off from its blood supply"), so every case shipped with its own
// answer printed underneath it. The bug was invisible in review because each
// finding reads correctly on its own — only the count was wrong.
//
// These tests are deliberately about the boundaries, because that is where a
// future refactor will break it: attempt 0 must show exactly one, and a lost
// game must show everything.

import { describe, expect, test } from 'vitest';
import { revealedFindingCount } from './revealFindings';

const TOTAL = 5;

describe('revealedFindingCount', () => {
  test('shows exactly one finding before any guess', () => {
    expect(revealedFindingCount('guessing', 0, TOTAL)).toBe(1);
  });

  test('never shows the whole list while the player can still guess', () => {
    for (let made = 0; made < TOTAL - 1; made++) {
      expect(revealedFindingCount('guessing', made, TOTAL)).toBeLessThan(TOTAL);
    }
  });

  test('releases one more finding per wrong guess', () => {
    expect(revealedFindingCount('guessing', 1, TOTAL)).toBe(2);
    expect(revealedFindingCount('guessing', 2, TOTAL)).toBe(3);
    expect(revealedFindingCount('guessing', 3, TOTAL)).toBe(4);
  });

  test('the final attempt is made with the full record', () => {
    expect(revealedFindingCount('guessing', TOTAL - 1, TOTAL)).toBe(TOTAL);
  });

  test('opens everything once the case is closed, won or lost', () => {
    expect(revealedFindingCount('wordbank', 0, TOTAL)).toBe(TOTAL);
    expect(revealedFindingCount('complete', 0, TOTAL)).toBe(TOTAL);
    expect(revealedFindingCount('complete', TOTAL, TOTAL)).toBe(TOTAL);
  });

  test('never exceeds the number of findings that exist', () => {
    expect(revealedFindingCount('guessing', 99, TOTAL)).toBe(TOTAL);
    expect(revealedFindingCount('guessing', 2, 2)).toBe(2);
  });

  test('handles a day with no findings without reporting one', () => {
    expect(revealedFindingCount('guessing', 0, 0)).toBe(0);
    expect(revealedFindingCount('complete', 3, 0)).toBe(0);
  });

  test('a corrupt saved guess count costs a hint rather than revealing the answer', () => {
    expect(revealedFindingCount('guessing', -4, TOTAL)).toBe(1);
    expect(revealedFindingCount('guessing', Number.NaN, TOTAL)).toBe(1);
    expect(revealedFindingCount('guessing', 2.7, TOTAL)).toBe(3);
  });
});
