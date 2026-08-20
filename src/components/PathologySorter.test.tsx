// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest';

const ctx = vi.hoisted(() => ({ addResearchCredits: vi.fn() }));
vi.mock('../context/StatsContext', () => ({ useStatsContext: () => ctx }));

vi.mock('../data/months', () => ({
  loadMonth: vi.fn(async () => ({
    days: { '2026-08-17': { mode: 'diagnose', title: 'Cataracts', symptoms: ['x'] } },
  })),
}));

vi.mock('../data/pathologySorter', () => ({
  loadSorter: vi.fn(async () => ({
    '2026-08-17': [
      { text: 'Present one', present: true },
      { text: 'Absent one', present: false, why: 'NEAREST-NEIGHBOUR-REASON' },
    ],
  })),
}));

import PathologySorter from './PathologySorter';

beforeEach(() => {
  // Make shuffle() an identity so the deck order is deterministic for the test.
  vi.spyOn(Math, 'random').mockReturnValue(0.999999);
});
afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
  vi.clearAllMocks();
});

describe('Pathology Sorter — authored findings', () => {
  test('shows the teaching `why` when a false finding is swiped wrong', async () => {
    render(<PathologySorter t={new Proxy({}, { get: () => '' }) as never} dateKey="2026-08-17" onExit={() => {}} />);

    // Card 1 (present): answer correctly and advance.
    expect(await screen.findByText('Present one')).toBeTruthy();
    fireEvent.click(screen.getByText('Fits →'));
    expect(screen.getByText(/this patient presented with that/i)).toBeTruthy();
    fireEvent.click(screen.getByText('Next finding →'));

    // Card 2 (absent): swipe "Fits" — wrong — and the authored why must appear.
    expect(screen.getByText('Absent one')).toBeTruthy();
    fireEvent.click(screen.getByText('Fits →'));
    expect(screen.getByText(/NEAREST-NEIGHBOUR-REASON/)).toBeTruthy();
  });
});
