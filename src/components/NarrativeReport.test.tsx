// @vitest-environment jsdom
import { cleanup, render, screen, within } from '@testing-library/react';
import { afterEach, describe, expect, test, vi } from 'vitest';
import NarrativeReport from './NarrativeReport';

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

// Every field the component reads for className is just a string; dummies are fine.
const theme = new Proxy({}, { get: () => '' }) as never;

const daily = {
  title: 'Test',
  symptoms: ['a', 'b', 'c', 'd', 'e'],
  narrative: 'The [BLANK] connects [BLANK] to the [BLANK].',
  blanks: ['a', 'b', 'c'],
  // Authored order: correct answers first, then distractors.
  wordBank: ['a', 'b', 'c', 'd', 'e', 'f'],
} as never;

/** The word-bank chip labels, in DOM order. */
function chipOrder(): string[] {
  const section = screen.getByText('Word Bank').parentElement as HTMLElement;
  return within(section)
    .getAllByRole('button')
    .map((b) => b.textContent ?? '');
}

describe('word bank', () => {
  test('renders every word exactly once', () => {
    render(<NarrativeReport daily={daily} t={theme} onComplete={() => {}} />);
    expect([...chipOrder()].sort()).toEqual([...(daily as { wordBank: string[] }).wordBank].sort());
  });

  test('is shuffled out of the authored (answers-first) order', () => {
    // random() = 0 gives a deterministic, non-identity Fisher-Yates permutation.
    vi.spyOn(Math, 'random').mockReturnValue(0);
    render(<NarrativeReport daily={daily} t={theme} onComplete={() => {}} />);

    const source = (daily as { wordBank: string[] }).wordBank;
    expect(chipOrder()).not.toEqual(source); // the point: solution no longer reads off the top
    expect(chipOrder()).toEqual(['b', 'c', 'd', 'e', 'f', 'a']);
  });

  test('order is stable across re-renders (memoized, not reshuffled per keystroke)', () => {
    const randomSpy = vi.spyOn(Math, 'random').mockReturnValue(0);
    const { rerender } = render(<NarrativeReport daily={daily} t={theme} onComplete={() => {}} />);
    const first = chipOrder();

    // Change the RNG and re-render with the SAME props; a memoized shuffle holds.
    randomSpy.mockReturnValue(0.99);
    rerender(<NarrativeReport daily={daily} t={theme} onComplete={() => {}} />);

    expect(chipOrder()).toEqual(first);
  });
});
