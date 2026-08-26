// @vitest-environment jsdom
import { renderHook, waitFor } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest';
import { getDateKey } from '../utils/dateUtils';

// A signed-in account whose today's case was already solved on another device.
const ctx = vi.hoisted(() => ({
  addDiagnosticPoints: vi.fn(),
  addResearchCredits: vi.fn(),
  recordLoss: vi.fn(),
  isAccount: true,
  userId: 'user-1',
}));
vi.mock('../context/StatsContext', () => ({ useStatsContext: () => ctx }));

const upsert = vi.hoisted(() => vi.fn(() => Promise.resolve({ error: null })));
const remote = vi.hoisted(() => ({ current: null as unknown }));
vi.mock('../lib/supabase', () => {
  const q = {
    select: () => q,
    eq: () => q,
    maybeSingle: () => Promise.resolve({ data: remote.current, error: null }),
    upsert,
  };
  return { supabase: { from: () => q } };
});

import { useGame } from './useGame';

beforeEach(() => { localStorage.clear(); vi.clearAllMocks(); });
afterEach(() => localStorage.clear());

describe('cross-device daily progress', () => {
  test('adopts a solved cloud row on a second device without re-earning points', async () => {
    const today = getDateKey();
    remote.current = {
      state: {
        dateKey: today,
        guesses: [{ guess: 'Glaucoma', correct: true, sameOrgan: true, sameCategory: true }],
        solved: true, phase: 'wordbank', wordBankCompleted: false, pointsEarned: 4,
      },
    };

    const { result } = renderHook(() => useGame('Glaucoma', 5, 'diagnose', []));

    await waitFor(() => expect(result.current.solved).toBe(true));
    expect(result.current.phase).toBe('wordbank');
    expect(result.current.pointsEarned).toBe(4);
    // Restoring a finished day must NOT re-award — the points were banked on device A.
    expect(ctx.addDiagnosticPoints).not.toHaveBeenCalled();
    // And progress is written back up to the cloud.
    await waitFor(() => expect(upsert).toHaveBeenCalled());
  });
});
