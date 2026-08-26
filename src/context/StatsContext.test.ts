import { describe, expect, test } from 'vitest';
import { applyDailyWin, applyDailyLoss, hasProgress, defaultStats, type Stats } from './StatsContext';

const base = (over: Partial<Stats> = {}): Stats => ({ ...defaultStats, ...over });

describe('applyDailyWin', () => {
  test('first ever play starts a streak of 1 and banks the points', () => {
    const s = applyDailyWin(base(), 4, 'Mon Aug 17 2026');
    expect(s.diagnosticPoints).toBe(4);
    expect(s.gamesPlayed).toBe(1);
    expect(s.gamesWon).toBe(1);
    expect(s.currentStreak).toBe(1);
    expect(s.maxStreak).toBe(1);
    expect(s.lastPlayedDate).toBe('Mon Aug 17 2026');
  });

  test('a consecutive day extends the streak', () => {
    const prev = base({ currentStreak: 3, maxStreak: 3, lastPlayedDate: 'Mon Aug 17 2026', diagnosticPoints: 10 });
    const s = applyDailyWin(prev, 5, 'Tue Aug 18 2026');
    expect(s.currentStreak).toBe(4);
    expect(s.maxStreak).toBe(4);
    expect(s.diagnosticPoints).toBe(15);
  });

  test('a skipped day resets the streak to 1 but keeps maxStreak', () => {
    const prev = base({ currentStreak: 6, maxStreak: 6, lastPlayedDate: 'Mon Aug 17 2026' });
    const s = applyDailyWin(prev, 5, 'Thu Aug 20 2026'); // 3-day gap
    expect(s.currentStreak).toBe(1);
    expect(s.maxStreak).toBe(6);
  });

  test('is idempotent per day — a second win today changes nothing', () => {
    const first = applyDailyWin(base(), 5, 'Mon Aug 17 2026');
    const second = applyDailyWin(first, 5, 'Mon Aug 17 2026');
    expect(second).toEqual(first); // no double points, no streak inflation
  });
});

describe('applyDailyLoss', () => {
  test('breaks the streak and counts the game', () => {
    const prev = base({ currentStreak: 4, gamesPlayed: 4, lastPlayedDate: 'Mon Aug 17 2026' });
    const s = applyDailyLoss(prev, 'Tue Aug 18 2026');
    expect(s.currentStreak).toBe(0);
    expect(s.gamesPlayed).toBe(5);
  });

  test('is idempotent per day', () => {
    const first = applyDailyLoss(base(), 'Mon Aug 17 2026');
    expect(applyDailyLoss(first, 'Mon Aug 17 2026')).toEqual(first);
  });
});

describe('hasProgress', () => {
  test('true only when something was earned', () => {
    expect(hasProgress(defaultStats)).toBe(false);
    expect(hasProgress(base({ diagnosticPoints: 5 }))).toBe(true);
    expect(hasProgress(base({ researchCredits: 15 }))).toBe(true);
    expect(hasProgress(base({ gamesPlayed: 1 }))).toBe(true);
  });
});
