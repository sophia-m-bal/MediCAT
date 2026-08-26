// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, test, vi } from 'vitest';
import ShareResult from './ShareResult';

const t = new Proxy({}, { get: () => '' }) as never;

afterEach(() => { cleanup(); vi.restoreAllMocks(); });

describe('ShareResult', () => {
  test('shows the attempt fraction and month theme, and copies answer-free text', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    // Force the clipboard path (no native share sheet in jsdom).
    Object.assign(navigator, { share: undefined, clipboard: { writeText } });

    render(<ShareResult t={t} attempts={3} max={5} grade="B" themeEmoji="👁️" themeName="The Eyes & Ears"
      dateKey="2026-08-20" wellness={false} />);

    expect(screen.getByText(/3\/5/)).toBeTruthy();
    expect(screen.getByText(/The Eyes & Ears/)).toBeTruthy();
    expect(screen.getByText(/Grade B/)).toBeTruthy();

    fireEvent.click(screen.getByText(/Curbside a colleague/));
    await Promise.resolve();

    const shared = writeText.mock.calls[0][0] as string;
    expect(shared).toContain('3/5');
    expect(shared).toContain('Grade B');
    expect(shared).toContain('🔬'); // B-grade performance emoji
    expect(shared).toContain('The Eyes & Ears');
    // The answer is never a prop, so it can never appear in the share text.
    expect(shared.toLowerCase()).not.toContain('glaucoma');
    expect(shared).toContain('Aug 20'); // UTC-stable date, no drift
  });
});
