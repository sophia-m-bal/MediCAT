// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, test, vi } from 'vitest';

const ctx = vi.hoisted(() => ({ addResearchCredits: vi.fn() }));
vi.mock('../context/StatsContext', () => ({ useStatsContext: () => ctx }));

const diagram = vi.hoisted(() => ({
  image: '/organs/eyes-ears.png',
  alt: 'eye and ear',
  parts: [
    { id: 'cornea', label: 'Cornea', x: 0.1, y: 0.5, blurb: 'front dome' },
    { id: 'cochlea', label: 'Cochlea', x: 0.85, y: 0.5, blurb: 'hearing spiral' },
  ],
}));
vi.mock('../data/anatomy', () => ({ loadAnatomy: vi.fn(async () => diagram) }));

import AnatomyLabeling from './AnatomyLabeling';

afterEach(() => { cleanup(); vi.clearAllMocks(); });

const t = new Proxy({}, { get: () => '' }) as never;

describe('Anatomy Labeling', () => {
  test('correct label→spot places it and shows the blurb', async () => {
    render(<AnatomyLabeling t={t} dateKey="2026-08-17" onExit={() => {}} />);
    fireEvent.click(await screen.findByText('Cornea')); // pick up label
    fireEvent.click(screen.getByTestId('spot-cornea')); // drop on its spot

    expect(screen.getByText('Labeled 1/2')).toBeTruthy();
    expect(screen.getByText(/front dome/)).toBeTruthy();
  });

  test('wrong spot counts a misplacement, not a placement', async () => {
    render(<AnatomyLabeling t={t} dateKey="2026-08-17" onExit={() => {}} />);
    fireEvent.click(await screen.findByText('Cornea'));
    fireEvent.click(screen.getByTestId('spot-cochlea')); // wrong spot

    expect(screen.getByText('Labeled 0/2')).toBeTruthy();
    expect(screen.getByText('Misplacements 1')).toBeTruthy();
  });

  test('labeling every part wins and awards credits once', async () => {
    render(<AnatomyLabeling t={t} dateKey="2026-08-17" onExit={() => {}} />);
    fireEvent.click(await screen.findByText('Cornea'));
    fireEvent.click(screen.getByTestId('spot-cornea'));
    fireEvent.click(screen.getByText('Cochlea'));
    fireEvent.click(screen.getByTestId('spot-cochlea'));

    expect(await screen.findByText('Label again')).toBeTruthy();
    expect(ctx.addResearchCredits).toHaveBeenCalledExactlyOnceWith(15);
  });
});
