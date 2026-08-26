import { useState, useEffect } from 'react';
import { useStatsContext } from '../context/StatsContext';
import { monthIdForDate } from '../data/schedule';
import { loadMonth } from '../data/months';
import { loadSorter } from '../data/pathologySorter';

interface Theme {
  boxDark: string; boxDarkText: string; boxDarkAccent: string;
  boxLight: string; title: string; headline: string; text: string; accentText: string;
}

interface Props {
  t: Theme;
  dateKey: string; // today's ISO date
  onExit: () => void;
}

const GOLD = '#D4AF37';

interface Card {
  text: string;
  fits: boolean;   // was this one of TODAY's patient's findings?
  why?: string;    // authored teaching note for a false finding (nearest neighbour)
  from?: string;   // fallback deck: which diagnosis the distractor belongs to
}

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// Stable wrapper (title + exit). Kept at module scope so it isn't a new
// component type each render — otherwise the game subtree remounts on every
// state change and the card's slide transition never plays.
function Frame({ t, title, onExit, children }: { t: Theme; title: string; onExit: () => void; children: React.ReactNode }) {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className={`text-3xl md:text-4xl font-black tracking-tighter ${t.title}`}>{title}</h1>
        <button onClick={onExit} className={`text-sm font-bold underline underline-offset-4 ${t.accentText} hover:opacity-80`}>← Exit</button>
      </div>
      {children}
    </div>
  );
}

export default function PathologySorter({ t, dateKey, onExit }: Props) {
  const { addResearchCredits } = useStatsContext();
  const [diagnosis, setDiagnosis] = useState<string>('');
  const [deck, setDeck] = useState<Card[] | null>(null);
  const [idx, setIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [feedback, setFeedback] = useState<{ ok: boolean; text: string } | null>(null);
  const [slide, setSlide] = useState<'' | 'left' | 'right'>('');
  const [awarded, setAwarded] = useState(false);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const monthId = monthIdForDate(dateKey);
      const [month, sorter] = await Promise.all([loadMonth(monthId), loadSorter(monthId)]);
      if (cancelled) return;
      const today = month?.days[dateKey];
      if (!month || !today || today.mode !== 'diagnose') { setDeck([]); return; }
      setDiagnosis(today.title);

      // Preferred: an authored finding set — 5 present / 3 nearest-neighbour
      // false, each false one carrying its own teaching `why`.
      const authored = sorter?.[dateKey];
      if (authored && authored.length) {
        setDeck(shuffle(authored.map((f) => ({ text: f.text, fits: f.present, why: f.why }))));
        return;
      }

      // Fallback for months without an authored set: build a deck from the
      // month's own clues — today's five (present) plus five from other days.
      const fits: Card[] = today.symptoms.map((s) => ({ text: s, fits: true, from: today.title }));
      const others: Card[] = Object.values(month.days)
        .filter((d) => d.mode === 'diagnose' && d.title !== today.title)
        .flatMap((d) => d.symptoms.map((s) => ({ text: s, fits: false, from: d.title })));
      const distractors = shuffle(others).slice(0, 5);
      setDeck(shuffle([...fits, ...distractors]));
    })();
    return () => { cancelled = true; };
  }, [dateKey]);

  const answer = (saysFits: boolean) => {
    if (!deck || feedback) return;
    const card = deck[idx];
    const correct = saysFits === card.fits;
    if (correct) setScore((s) => s + 1);
    setSlide(saysFits ? 'right' : 'left');

    let text: string;
    if (card.from !== undefined) {
      // Fallback deck (no authored teaching note).
      text = card.fits
        ? (correct ? "Yes — that was one of this patient's findings." : "Actually yes — that was one of this patient's findings.")
        : (correct ? `Right — that's a finding of ${card.from}, not this patient.` : `Not quite — that belongs to ${card.from}.`);
    } else if (card.fits) {
      text = correct ? "Yes — this patient presented with that." : "It does fit — this patient had that.";
    } else {
      // False finding: the authored `why` is the teaching moment, shown either way.
      text = correct ? `Right — ${card.why}` : (card.why ?? "That belongs to a condition this is easily confused with.");
    }
    setFeedback({ ok: correct, text });
  };

  const next = () => {
    if (!deck) return;
    setFeedback(null);
    setSlide('');
    if (idx + 1 >= deck.length) {
      // finished
      if (!awarded) { addResearchCredits(15); setAwarded(true); }
      setIdx(deck.length); // sentinel for done
    } else {
      setIdx((i) => i + 1);
    }
  };

  const restart = () => { setIdx(0); setScore(0); setFeedback(null); setSlide(''); if (deck) setDeck(shuffle(deck)); };

  if (deck === null) return <Frame t={t} title="↔️ Pathology Sorter" onExit={onExit}><p className={t.text}>Shuffling the chart…</p></Frame>;
  if (deck.length === 0) {
    return (
      <Frame t={t} title="↔️ Pathology Sorter" onExit={onExit}>
        <div className={`rounded-[2rem] p-8 text-center ${t.boxLight}`}>
          <p className={`font-bold ${t.title}`}>No findings to sort today.</p>
          <p className={`text-sm mt-1 ${t.text}`}>The Pathology Sorter runs on weekday diagnosis days.</p>
        </div>
      </Frame>
    );
  }

  // Finished screen
  if (idx >= deck.length) {
    const pct = Math.round((score / deck.length) * 100);
    return (
      <Frame t={t} title="↔️ Pathology Sorter" onExit={onExit}>
        <div className={`rounded-[2.5rem] p-6 sm:p-10 text-center shadow-2xl border-2 ${t.boxLight}`} style={{ borderColor: `${GOLD}80` }}>
          <div className="text-5xl sm:text-6xl font-black" style={{ color: GOLD }}>{score}/{deck.length}</div>
          <p className={`mt-2 text-lg font-bold ${t.title}`}>
            {pct === 100 ? 'Perfect chart.' : pct >= 70 ? 'Sharp eye.' : 'Keep at it — the reveals teach the neighbours.'}
          </p>
          {awarded && <p className="text-sm font-bold mt-2" style={{ color: GOLD }}>+15 Research Credits</p>}
          <div className="mt-6 flex flex-col sm:flex-row gap-3 justify-center">
            <button onClick={restart} className="rounded-full px-6 py-3 font-bold text-[#20302A]" style={{ backgroundColor: GOLD }}>Play again</button>
            <button onClick={onExit} className={`rounded-full px-6 py-3 font-bold border-2 ${t.text}`} style={{ borderColor: GOLD }}>Back to the arcade</button>
          </div>
        </div>
      </Frame>
    );
  }

  const card = deck[idx];

  return (
    <Frame t={t} title="↔️ Pathology Sorter" onExit={onExit}>
      <p className={`text-lg font-light ${t.text}`}>
        Did <strong className={t.title}>today's {diagnosis}</strong> patient present with this finding?
      </p>

      <div className="flex items-center justify-between text-sm">
        <span className={`font-bold ${t.headline}`}>Card {idx + 1} of {deck.length}</span>
        <span className={`font-bold ${t.headline}`}>Score {score}</span>
      </div>

      {/* The finding card */}
      <div
        className={`rounded-[2rem] p-6 sm:p-10 shadow-2xl min-h-[9rem] flex items-center justify-center text-center transition-all duration-300 ${t.boxDark} ${
          slide === 'left' ? '-translate-x-8 opacity-0' : slide === 'right' ? 'translate-x-8 opacity-0' : ''
        }`}
      >
        <p className="text-xl md:text-2xl font-light text-white">{card.text}</p>
      </div>

      {feedback ? (
        <div className="text-center space-y-4" role="status" aria-live="polite">
          <p className={`font-bold ${feedback.ok ? 'text-emerald-600' : 'text-red-600'}`}>
            {feedback.ok ? '✓ ' : '✕ '}{feedback.text}
          </p>
          <button onClick={next} className="rounded-full px-8 py-3 font-black text-[#20302A] shadow-lg" style={{ backgroundColor: GOLD }}>
            {idx + 1 >= deck.length ? 'See your score →' : 'Next finding →'}
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-4">
          <button onClick={() => answer(false)}
            className="rounded-2xl py-5 font-black text-lg border-2 border-red-400/60 text-red-500 hover:bg-red-500/10 transition-all">
            ← Doesn't fit
          </button>
          <button onClick={() => answer(true)}
            className="rounded-2xl py-5 font-black text-lg border-2 border-emerald-400/60 text-emerald-600 hover:bg-emerald-500/10 transition-all">
            Fits →
          </button>
        </div>
      )}

      <p className={`text-xs ${t.text} opacity-60`}>
        "Fits" = a finding this patient actually reported. The rest belong to conditions it's easily confused with.
      </p>
    </Frame>
  );
}
