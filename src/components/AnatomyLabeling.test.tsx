// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest';

const ctx = vi.hoisted(() => ({ addResearchCredits: vi.fn() }));
vi.mock('../context/StatsContext', () => ({ useStatsContext: () => ctx }));

const diagrams = vi.hoisted(() => [{
  title: 'The Eye — section',
  svg: '/anatomy/eye.svg',
  viewBox: [0, 0, 820, 600],
  hotspots: [
    { id: 'cornea', label: 'Cornea', x: 100, y: 300, hint: 'front dome' },
    { id: 'lens', label: 'Lens', x: 350, y: 300, hint: 'focus' },
  ],
}]);
vi.mock('../data/anatomyLabeling', () => ({ loadAnatomy: vi.fn(async () => diagrams) }));

import AnatomyLabeling from './AnatomyLabeling';

const t = new Proxy({}, { get: () => '' }) as never;
const svgMarkup = '<svg viewBox="0 0 820 600"><g class="lbl">x</g></svg>';

function mockFetch(ok: boolean) {
  global.fetch = vi.fn(async () => ({
    ok,
    text: async () => svgMarkup,
    clone: () => ({ text: async () => svgMarkup }),
  })) as unknown as typeof fetch;
}

beforeEach(() => mockFetch(true));
afterEach(() => { cleanup(); vi.clearAllMocks(); });

describe('Anatomy Labeling (SVG diagrams)', () => {
  test('correct label→pin places it and shows the hint', async () => {
    render(<AnatomyLabeling t={t} dateKey="2026-08-17" onExit={() => {}} />);
    fireEvent.click(await screen.findByText('Cornea'));
    fireEvent.click(await screen.findByTestId('spot-cornea'));
    expect(screen.getByText('Labeled 1/2')).toBeTruthy();
    expect(screen.getByText(/front dome/)).toBeTruthy();
  });

  test('wrong pin counts a misplacement and shows the selected part hint', async () => {
    render(<AnatomyLabeling t={t} dateKey="2026-08-17" onExit={() => {}} />);
    fireEvent.click(await screen.findByText('Cornea'));
    fireEvent.click(await screen.findByTestId('spot-lens'));
    expect(screen.getByText('Labeled 0/2')).toBeTruthy();
    expect(screen.getByText('Misplacements 1')).toBeTruthy();
    expect(screen.getByText(/Not there\. Cornea: front dome/)).toBeTruthy();
  });

  test('labeling every pin completes the diagram and awards credits once', async () => {
    render(<AnatomyLabeling t={t} dateKey="2026-08-17" onExit={() => {}} />);
    fireEvent.click(await screen.findByText('Cornea'));
    fireEvent.click(await screen.findByTestId('spot-cornea'));
    fireEvent.click(screen.getByText('Lens'));
    fireEvent.click(await screen.findByTestId('spot-lens'));
    expect(await screen.findByText('Back to the arcade')).toBeTruthy();
    expect(await screen.findByText('+15 Research Credits')).toBeTruthy();
    expect(ctx.addResearchCredits).toHaveBeenCalledExactlyOnceWith(15);
  });

  test('missing artwork shows a helpful placeholder, not a crash', async () => {
    mockFetch(false);
    render(<AnatomyLabeling t={t} dateKey="2026-08-17" onExit={() => {}} />);
    expect(await screen.findByText(/Diagram artwork not found/)).toBeTruthy();
  });
});
