import { execFileSync } from 'node:child_process';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterAll, describe, expect, test } from 'vitest';

const SCRIPT = join(__dirname, 'validate_month.mjs');

/** Run the validator on a file; return { code, out } (out = stdout+stderr). */
function runValidator(path: string): { code: number; out: string } {
  try {
    const out = execFileSync('node', [SCRIPT, path], { encoding: 'utf-8' });
    return { code: 0, out };
  } catch (e) {
    const err = e as { status?: number; stdout?: string; stderr?: string };
    return { code: err.status ?? 1, out: (err.stdout ?? '') + (err.stderr ?? '') };
  }
}

describe('validate_month.mjs', () => {
  test('the authored August month passes (exit 0)', () => {
    const { code, out } = runValidator(join(__dirname, '..', 'src', 'data', 'months', '2026-08.ts'));
    expect(out).toContain('PASS');
    expect(code).toBe(0); // warnings (e.g. // VERIFY) are allowed; errors are not
  });

  // A deliberately broken month exercises the rule engine. Written to a temp
  // file in the validator's flat-literal format.
  const dir = mkdtempSync(join(tmpdir(), 'medicat-validate-'));
  afterAll(() => rmSync(dir, { recursive: true, force: true }));

  const writeMonth = (name: string, daysLiteral: string): string => {
    const path = join(dir, name);
    writeFileSync(
      path,
      `const badMonth: MonthData = {\n  id: '2026-08',\n  days: ${daysLiteral},\n};\nexport default badMonth;\n`,
    );
    return path;
  };

  test('flags a wrong mode for the weekday (exit 1)', () => {
    // 2026-08-17 is a Monday → must be "diagnose", not "wellness".
    const day = `{
      mode: 'wellness', curriculumYear: 2026, title: 'Glaucoma', accepts: [],
      symptoms: ['clue one is long enough','clue two is long enough','clue three is long enough','clue four is long enough','clue five is long enough'],
      narrative: 'A [BLANK] b [BLANK] c [BLANK] d [BLANK] e [BLANK].',
      blanks: ['one','two','three','four','five'],
      wordBank: ['one','two','three','four','five','six','seven','eight'],
    }`;
    const { code, out } = runValidator(writeMonth('wrong-mode.ts', `{ '2026-08-17': ${day} }`));
    expect(code).toBe(1);
    expect(out).toContain('FAIL');
    expect(out).toMatch(/mode 'wellness' expected 'diagnose'/);
  });

  test('flags a blank/marker count mismatch (exit 1)', () => {
    // Four [BLANK] markers but five blanks listed.
    const day = `{
      mode: 'diagnose', curriculumYear: 2026, title: 'Glaucoma', accepts: [],
      symptoms: ['clue one is long enough','clue two is long enough','clue three is long enough','clue four is long enough','clue five is long enough'],
      narrative: 'A [BLANK] b [BLANK] c [BLANK] d [BLANK] e.',
      blanks: ['one','two','three','four','five'],
      wordBank: ['one','two','three','four','five','six','seven','eight'],
    }`;
    const { code, out } = runValidator(writeMonth('marker-mismatch.ts', `{ '2026-08-17': ${day} }`));
    expect(code).toBe(1);
    expect(out).toMatch(/4 markers vs 5 blanks/);
  });
});
