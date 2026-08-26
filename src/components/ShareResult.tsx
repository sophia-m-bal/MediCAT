import { useState } from 'react';

interface Theme {
  boxDark: string; boxDarkText: string; boxDarkAccent: string; text: string; accentBg: string;
}

interface Props {
  t: Theme;
  attempts: number;   // guesses it took to solve
  max: number;        // total attempts allowed
  grade: string;      // letter grade, e.g. "A", "B-"
  themeEmoji: string; // month theme, e.g. 👁️
  themeName: string;  // e.g. "The Eyes & Ears"
  dateKey: string;    // ISO date
  wellness: boolean;
}

const GOLD = '#D4AF37';

// A performance emoji keyed to the grade band — flair, never the answer.
function gradeEmoji(grade: string): string {
  const g = grade[0];
  if (g === 'A') return grade === 'A+' ? '🏆' : '🎯';
  if (g === 'B') return '🔬';
  if (g === 'C') return '📋';
  if (g === 'D') return '🩹';
  return '💤';
}

/**
 * A shareable result summary. Deliberately NOT a green/yellow/grey tile grid —
 * that layout is what NYT's Wordle DMCA cites (see CLAUDE.md). This is a plain
 * text card in MediCAT's own voice, and it never contains the answer: only the
 * attempt count, the public month theme, and the date.
 */
export default function ShareResult({ t, attempts, max, grade, themeEmoji, themeName, dateKey, wellness }: Props) {
  const [copied, setCopied] = useState(false);

  const shortDate = new Date(`${dateKey}T00:00:00Z`).toLocaleDateString('en-US', {
    month: 'short', day: 'numeric', timeZone: 'UTC',
  });
  const url = typeof window !== 'undefined' ? window.location.origin : 'medicat.app';
  const verb = wellness ? 'Solved' : 'Diagnosed';
  const dots = '●'.repeat(attempts) + '○'.repeat(Math.max(0, max - attempts));

  // No answer anywhere in here — just the score, grade, theme, and the date.
  const text =
    `🩺 MediCAT — ${themeEmoji} ${themeName}\n` +
    `${shortDate} · ${verb} in ${attempts}/${max} · Grade ${grade} ${gradeEmoji(grade)}\n` +
    `${dots}\n` +
    `Take today's case → ${url}`;

  const share = async () => {
    try {
      if (typeof navigator !== 'undefined' && navigator.share) {
        await navigator.share({ text });
        return;
      }
    } catch {
      // user cancelled the native sheet, or it's unavailable — fall through to copy
    }
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="mb-6">
      <div className={`rounded-2xl px-5 py-4 text-left text-sm whitespace-pre-line font-medium ${t.boxDark} ${t.boxDarkText}`}
        style={{ boxShadow: `inset 0 0 0 1px ${GOLD}33` }}>
        {text.split('\n').slice(0, 3).join('\n')}
      </div>
      <button onClick={share}
        className={`mt-3 w-full md:w-auto px-6 py-3 font-bold rounded-full transition-all shadow-lg ${t.accentBg}`}>
        {copied ? '✓ Copied — go consult them' : '📟 Curbside a colleague'}
      </button>
      <p className={`mt-2 text-xs ${t.boxDarkAccent}`}>Shows your attempts, never the answer.</p>
    </div>
  );
}
