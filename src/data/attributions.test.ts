import { describe, expect, test } from 'vitest';
import { attributions, attributionById, creditLine } from './attributions';

describe('attributions', () => {
  test('ids are unique', () => {
    const ids = attributions.map((a) => a.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  test('the two wired diagrams have entries, and every entry is complete', () => {
    expect(attributionById('eye-structure')).toBeDefined();
    expect(attributionById('ear-structure')).toBeDefined();
    for (const a of attributions) {
      expect(a.figure && a.title && a.author && a.source && a.license && a.url).toBeTruthy();
      expect(a.license).toContain('CC BY'); // never a NC/ND/2e figure
    }
  });

  test('creditLine notes modification for restyled figures', () => {
    const eye = attributionById('eye-structure')!;
    const line = creditLine(eye);
    expect(line).toContain('Modified from');
    expect(line).toContain('Structure of the Eye');
    expect(line).toContain('CC BY');
    // Un-modified source lines do not claim modification.
    expect(creditLine(attributionById('cochlea-cross-section')!)).not.toContain('Modified from');
  });
});
