import { useState, useEffect } from 'react';
import { loadForDate } from '../data/content';
import { resolveDay, archiveNotice } from '../data/resolveDay';
import { todayISO, categoryForDate } from '../data/schedule';
import type { DayMode, Category } from '../data/types';

export interface DailyResult {
  /**
   * The date the CONTENT comes from. Every downstream loader (treatment lab,
   * management card, pathology sorter, anatomy, culture, archive) keys off this,
   * so a stand-in case brings its own supporting content with it instead of
   * mixing today's empty slot with another day's case.
   *
   * On a normal day this is simply today. On an archive day it's the source day.
   */
  dateKey: string;
  /** Today, in the player's timezone. Use this for anything the player READS as
   *  a date — the briefing header, the share card. Never for loading content. */
  displayIso: string;
  /** True when dateKey !== displayIso, i.e. this is a back-catalogue case. */
  isArchive: boolean;
  /** One line explaining the archive case, or undefined on a live day. */
  archiveNote?: string;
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
  /**
   * Nothing playable anywhere — only possible before any month is authored.
   * A gap in the calendar no longer lands here: resolveDay() serves a stand-in
   * from the same weekday category instead of going blank.
   */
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
      const displayIso = todayISO();

      const res = await resolveDay(displayIso);
      if (cancelled) return;

      if (res.kind === 'empty') {
        setDaily(null);
        setNotAuthored(true);
        setLoading(false);
        return;
      }

      const { month, day: entry, sourceIso } = res;
      // Content is loaded against the SOURCE date, so an archive case keeps its
      // own trivia rather than silently picking up today's (or none at all).
      const iso = sourceIso;

      const trivia = (await loadForDate<string>('trivia', sourceIso)) ?? undefined;
      if (cancelled) return;

      const category = categoryForDate(displayIso);
      // Both formats run the 5-clue / 5-attempt guessing game: diagnose days
      // guess the ailment, wellness days guess the health concept.
      const hintCount = 5;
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
        displayIso,
        isArchive: res.kind === 'archive',
        archiveNote: archiveNotice(res) ?? undefined,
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

      // Clues are masked so the answer never leaks into the text the player
      // reads before guessing — for both diagnose and wellness days.
      const symptoms = entry.symptoms.length
        ? entry.symptoms.map((s) => maskAnswer(s, entry.title))
        : entry.mode === 'diagnose'
          ? [
              'Vitals are stable. Attending physician notes pending.',
              'Patient reports general discomfort.',
              `Hint: This diagnosis begins with '${entry.title.charAt(0)}'.`,
            ]
          : [
              "Today's wellness insight is being prepared.",
              'Check back soon.',
              `Hint: This concept begins with '${entry.title.charAt(0)}'.`,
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
