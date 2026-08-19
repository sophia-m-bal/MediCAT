// @vitest-environment jsdom
import { act, renderHook } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest';

// Isolate useGame from the real stats context (Supabase/localStorage-backed).
const ctx = vi.hoisted(() => ({
  addDiagnosticPoints: vi.fn(),
  addResearchCredits: vi.fn(),
  recordLoss: vi.fn(),
  isAccount: true,
}));
vi.mock('../context/StatsContext', () => ({ useStatsContext: () => ctx }));

import { useGame } from './useGame';

beforeEach(() => {
  localStorage.clear(); // useGame persists per-day state; start each test clean
  vi.clearAllMocks();
  ctx.isAccount = true;
});
afterEach(() => localStorage.clear());

describe('scoring', () => {
  test('a first-attempt solve earns the full 5 points', () => {
    const { result } = renderHook(() => useGame('Glaucoma', 5, 'diagnose', []));
    act(() => result.current.submitGuess('Glaucoma'));

    expect(result.current.solved).toBe(true);
    expect(result.current.pointsEarned).toBe(5);
    expect(result.current.phase).toBe('wordbank');
    expect(ctx.addDiagnosticPoints).toHaveBeenCalledWith(5);
  });

  test('points drop by one for each wrong attempt', () => {
    const { result } = renderHook(() => useGame('Glaucoma', 5, 'diagnose', []));
    act(() => result.current.submitGuess('Cataracts'));
    act(() => result.current.submitGuess('Stye'));
    act(() => result.current.submitGuess('Glaucoma')); // 3rd attempt → 5-3+1 = 3

    expect(result.current.pointsEarned).toBe(3);
    expect(ctx.addDiagnosticPoints).toHaveBeenCalledWith(3);
  });

  test('accepted alternates match case-insensitively', () => {
    const { result } = renderHook(() => useGame('Glaucoma', 5, 'diagnose', ['Open-Angle Glaucoma']));
    act(() => result.current.submitGuess('  open-angle glaucoma  '));

    expect(result.current.solved).toBe(true);
    expect(result.current.pointsEarned).toBe(5);
  });

  test('five wrong guesses is a recorded loss, no points', () => {
    const { result } = renderHook(() => useGame('Glaucoma', 5, 'diagnose', []));
    for (const g of ['a', 'b', 'c', 'd', 'e']) act(() => result.current.submitGuess(g));

    expect(result.current.solved).toBe(false);
    expect(result.current.phase).toBe('wordbank');
    expect(result.current.pointsEarned).toBe(0);
    expect(ctx.recordLoss).toHaveBeenCalledTimes(1);
    expect(ctx.addDiagnosticPoints).not.toHaveBeenCalled();
  });

  test('guests see their score but bank zero', () => {
    ctx.isAccount = false;
    const { result } = renderHook(() => useGame('Glaucoma', 5, 'diagnose', []));
    act(() => result.current.submitGuess('Glaucoma'));

    expect(result.current.pointsEarned).toBe(5); // shown to the player
    expect(ctx.addDiagnosticPoints).toHaveBeenCalledWith(0); // but not banked
  });

  test('guesses past a solve are ignored', () => {
    const { result } = renderHook(() => useGame('Glaucoma', 5, 'diagnose', []));
    act(() => result.current.submitGuess('Glaucoma'));
    act(() => result.current.submitGuess('Cataracts')); // phase is 'wordbank' now

    expect(result.current.guesses).toHaveLength(1);
    expect(result.current.pointsEarned).toBe(5);
  });
});

describe('completeWordBank', () => {
  test('awards research credits and does not double-count points for wellness', () => {
    const { result } = renderHook(() => useGame('LASIK', 5, 'wellness', []));
    act(() => result.current.submitGuess('LASIK')); // the win: awards points once
    act(() => result.current.completeWordBank());

    expect(ctx.addResearchCredits).toHaveBeenCalledWith(50);
    expect(result.current.phase).toBe('complete');
    // Regression guard: wellness used to award full points again here.
    expect(ctx.addDiagnosticPoints).toHaveBeenCalledTimes(1);
  });

  test('is idempotent — credits are only awarded once', () => {
    const { result } = renderHook(() => useGame('Glaucoma', 5, 'diagnose', []));
    act(() => result.current.submitGuess('Glaucoma'));
    act(() => result.current.completeWordBank());
    act(() => result.current.completeWordBank());

    expect(ctx.addResearchCredits).toHaveBeenCalledTimes(1);
  });
});
