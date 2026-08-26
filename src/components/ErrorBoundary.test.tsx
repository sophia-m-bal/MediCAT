// @vitest-environment jsdom
import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest';
import ErrorBoundary from './ErrorBoundary';

function Boom(): never { throw new Error('boom'); }

beforeEach(() => {
  // React logs caught errors; keep the test output clean.
  vi.spyOn(console, 'error').mockImplementation(() => {});
});
afterEach(() => { cleanup(); vi.restoreAllMocks(); });

describe('ErrorBoundary', () => {
  test('renders children when nothing throws', () => {
    render(<ErrorBoundary><p>all good</p></ErrorBoundary>);
    expect(screen.getByText('all good')).toBeTruthy();
  });

  test('shows the full-page fallback when a child throws', () => {
    render(<ErrorBoundary><Boom /></ErrorBoundary>);
    expect(screen.getByText('The clinic hit a snag.')).toBeTruthy();
    expect(screen.getByText('Reload the app')).toBeTruthy();
    expect(screen.getByRole('alert')).toBeTruthy();
  });

  test('the inline variant uses the label and keeps the clinic open', () => {
    render(<ErrorBoundary inline label="this game"><Boom /></ErrorBoundary>);
    expect(screen.getByText(/loading this game/i)).toBeTruthy();
    expect(screen.getByText('Try again')).toBeTruthy();
  });
});
