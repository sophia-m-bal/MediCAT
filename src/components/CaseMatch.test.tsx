// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, test, vi } from 'vitest';

const ctx = vi.hoisted(() => ({ addResearchCredits: vi.fn() }));
vi.mock('../context/StatsContext', () => ({ useStatsContext: () => ctx }));

// A tiny two-case month; CaseMatch pairs each condition with its LAST symptom.
const mockMonth = vi.hoisted(() => ({
  days: {
    '2026-08-03': { mode: 'diagnose', title: 'Alpha', symptoms: ['x', 'clue-A'] },
    '2026-08-04': { mode: 'diagnose', title: 'Beta', symptoms: ['y', 'clue-B'] },
    '2026-08-15': { mode: 'wellness', title: 'Weekend', symptoms: ['z', 'ignored'] },
  },
}));
vi.mock('../data/months', () => ({ loadMonth: vi.fn(async () => mockMonth) }));

import CaseMatch from './CaseMatch';

afterEach(() => {
  cleanup();
  vi.clearAllMocks();
});

const render_ = () => render(<CaseMatch t={new Proxy({}, { get: () => '' }) as never} dateKey="2026-08-17" onExit={() => {}} />);

describe('Case Match', () => {
  test('a correct condition→clue pair matches and wellness cases are excluded', async () => {
    render_();
    // Only the two diagnose cases become tiles; the wellness one is filtered out.
    expect(await screen.findByText('Alpha')).toBeTruthy();
    expect(screen.queryByText('Weekend')).toBeNull();

    fireEvent.click(screen.getByText('Alpha'));
    fireEvent.click(screen.getByText('clue-A'));

    expect(screen.getByText('Matched 1/2')).toBeTruthy();
    expect(screen.getByText('Mismatches 0')).toBeTruthy();
  });

  test('a wrong pair counts as a mismatch, not a match', async () => {
    render_();
    fireEvent.click(await screen.findByText('Alpha'));
    fireEvent.click(screen.getByText('clue-B')); // wrong partner

    expect(screen.getByText('Matched 0/2')).toBeTruthy();
    expect(screen.getByText('Mismatches 1')).toBeTruthy();
  });

  test('matching every pair wins the round and awards credits once', async () => {
    render_();
    fireEvent.click(await screen.findByText('Alpha'));
    fireEvent.click(screen.getByText('clue-A'));
    fireEvent.click(screen.getByText('Beta'));
    fireEvent.click(screen.getByText('clue-B'));

    expect(await screen.findByText('New round')).toBeTruthy();
    expect(ctx.addResearchCredits).toHaveBeenCalledExactlyOnceWith(15);
  });
});
