// src/data/months/_TEMPLATE.ts
// @unreviewed — TEMPLATE, not imported anywhere. Copy this to "YYYY-MM.ts",
// replace every {{ ... }} with expert-reviewed content, then add one line to
// the registry in index.ts. Shape + invariants: see src/data/README.md.
//
// Category (Degenerative, Infectious, ...) is DERIVED from the weekday in
// schedule.ts — never stored here. Mon–Fri = "diagnose", Sat/Sun = "wellness".
// ---------------------------------------------------------------------------

import type { MonthData } from '../types';
import { todo } from '../review';

const template: MonthData = {
  id: '0000-00', // "YYYY-MM"
  theme: {
    name: todo('organ system, e.g. "The Heart"'),
    emoji: '❓',
    reason: todo('one line: why this system is featured this month'),
  },
  days: {
    // ── A weekday DIAGNOSE day (5 cryptic symptoms + the guessing game) ──────
    '0000-00-01': {
      mode: 'diagnose',
      title: todo('the ailment / the answer players guess'),
      symptoms: [
        todo('cryptic symptom 1 (hardest)'),
        todo('cryptic symptom 2'),
        todo('cryptic symptom 3'),
        todo('cryptic symptom 4'),
        todo('cryptic symptom 5 (easiest)'),
      ],
      // Keep the literal [BLANK] markers; blanks[] must match them in order.
      narrative:
        'Description: [BLANK].\n\nCauses: [BLANK].\n\nNew research: [BLANK].',
      blanks: [todo('answer for blank 1'), todo('answer for blank 2'), todo('answer for blank 3')],
      wordBank: [
        todo('answer for blank 1'), todo('answer for blank 2'), todo('answer for blank 3'),
        todo('distractor 1'), todo('distractor 2'),
      ],
    },

    // ── A weekend WELLNESS day (3 key facts, report opens directly, no guess) ─
    '0000-00-06': {
      mode: 'wellness',
      title: todo('wellness topic, e.g. "Bone Health"'),
      symptoms: [
        todo('key fact 1'),
        todo('key fact 2'),
        todo('key fact 3'),
      ],
      narrative:
        'Description: [BLANK].\n\nWhy it matters: [BLANK].\n\nHealthy habit: [BLANK].',
      blanks: [todo('answer for blank 1'), todo('answer for blank 2'), todo('answer for blank 3')],
      wordBank: [
        todo('answer for blank 1'), todo('answer for blank 2'), todo('answer for blank 3'),
        todo('distractor 1'), todo('distractor 2'),
      ],
    },
  },
};

export default template;
