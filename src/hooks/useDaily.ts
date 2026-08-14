import { useState, useEffect } from 'react';
import { loadMonth } from '../data/months';
import { loadTrivia } from '../data/trivia';
import { todayISO, monthIdForDate, categoryForDate } from '../data/schedule';
import type { DayMode, Category } from '../data/types';

export interface DailyResult {
  dateKey: string;
  name: string;
  accepts: string[];
  symptoms: string[];
  gameType: DayMode;
  category: Category;
  hintCount: number;
  pool: string[];
  themeName: string;
  themeEmoji: string;
  hasContent: boolean;
  /** "Did You Know?" fact for the report card, if authored for this day. */
  trivia?: string;
  narrative?: string;
  blanks?: string[];
  wordBank?: string[];
}

export interface DailyState {
  daily: DailyResult | null;
  loading: boolean;
  /** Month file exists but wasn't authored (or a gap inside an authored month). */
  notAuthored: boolean;
}

// Generic words too common to redact — they don't reveal the answer.
const NEVER_MASK = new Set([
  'disease', 'syndrome', 'disorder', 'condition', 'type', 'acute',
  'chronic', 'the', 'and', 'of', 'with', 'for', 'from',
]);

// Hides the answer term (and its stems) inside a chart note so the hint
// doesn't give away the diagnosis. "Fractures" → "▇▇▇▇" everywhere it appears.
function maskAnswer(text: string, name: string): string {
  const stems = name
    .replace(/\([^)]*\)/g, ' ')
    .split(/[^A-Za-z]+/)
    .map((w) => w.toLowerCase())
    .filter((w) => w.length >= 4 && !NEVER_MASK.has(w))
    .map((w) => w.replace(/(ie|e)?s$/, ''));

  let out = text;
  for (const stem of stems) {
    if (stem.length < 4) continue;
    out = out.replace(new RegExp(`\\b${stem}\\w*`, 'gi'), '▇▇▇▇');
  }
  return out;
}

export function useDaily(): DailyState {
  const [daily, setDaily] = useState<DailyResult | null>(null);
  const [loading, setLoading] = useState(true);
  const [notAuthored, setNotAuthored] = useState(false);

  useEffect(() => {
    let cancelled = false;

    (async () => {
      setLoading(true);
      setNotAuthored(false);
      const iso = todayISO();
      const month = await loadMonth(monthIdForDate(iso));
      if (cancelled) return;

      const entry = month?.days[iso];
      if (!month || !entry) {
        setDaily(null);
        setNotAuthored(true);
        setLoading(false);
        return;
      }

      const triviaMap = await loadTrivia(monthIdForDate(iso));
      if (cancelled) return;
      const trivia = triviaMap?.[iso];

      const category = categoryForDate(iso);
      const hintCount = entry.mode === 'diagnose' ? 5 : 3;
      // Search pool = every same-mode day's title plus its accepted alternates,
      // so common names (e.g. "black eye") are findable, not just clinical titles.
      const pool = Array.from(
        new Set(
          Object.values(month.days)
            .filter((d) => d.mode === entry.mode)
            .flatMap((d) => [d.title, ...(d.accepts ?? [])]),
        ),
      ).sort();
      const hasContent = !!(entry.narrative && entry.blanks.length && entry.wordBank.length);

      const base = {
        dateKey: iso,
        name: entry.title,
        accepts: entry.accepts ?? [],
        gameType: entry.mode,
        category,
        hintCount,
        pool,
        themeName: month.theme.name,
        themeEmoji: month.theme.emoji,
        hasContent,
        trivia,
        narrative: entry.narrative || undefined,
        blanks: entry.blanks.length ? entry.blanks : undefined,
        wordBank: entry.wordBank.length ? entry.wordBank : undefined,
      };

      const symptoms =
        entry.mode === 'diagnose'
          ? entry.symptoms.length
            ? entry.symptoms.map((s) => maskAnswer(s, entry.title))
            : [
                'Vitals are stable. Attending physician notes pending.',
                'Patient reports general discomfort.',
                `Hint: This diagnosis begins with '${entry.title.charAt(0)}'.`,
              ]
          : entry.symptoms.length
            ? entry.symptoms
            : [
                "Today's wellness insight is being prepared.",
                'Check back soon.',
                `Topic: ${entry.title}`,
              ];

      setDaily({ ...base, symptoms });
      setLoading(false);
    })();

    return () => {
      cancelled = true;
    };
  }, []);

  return { daily, loading, notAuthored };
}
