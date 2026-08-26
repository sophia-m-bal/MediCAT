import { useState, useEffect } from 'react';
import { useStatsContext } from '../context/StatsContext';
import { monthIdForDate } from '../data/schedule';
import { loadMonth } from '../data/months';

interface Theme {
  boxDark: string; boxDarkText: string; boxDarkAccent: string;
  boxLight: string; title: string; headline: string; text: string; accentText: string;
}

interface Props {
  t: Theme;
  dateKey: string;
  onExit: () => void;
}

const GOLD = '#D4AF37';
const ROUND_SIZE = 5;

interface Pair { id: string; condition: string; clue: string }
type Col = 'cond' | 'clue';

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// Module-scoped so the game subtree isn't remounted on every render.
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

export default function CaseMatch({ t, dateKey, onExit }: Props) {
  const { addResearchCredits } = useStatsContext();
  const [pairs, setPairs] = useState<Pair[] | null>(null);
  const [leftOrder, setLeftOrder] = useState<string[]>([]);
  const [rightOrder, setRightOrder] = useState<string[]>([]);
  const [selected, setSelected] = useState<{ col: Col; id: string } | null>(null);
  const [matched, setMatched] = useState<Set<string>>(new Set());
  const [wrong, setWrong] = useState<[string, string] | null>(null);
  const [mistakes, setMistakes] = useState(0);
  const [awarded, setAwarded] = useState(false);

  const build = (month: Awaited<ReturnType<typeof loadMonth>>) => {
    if (!month) { setPairs([]); return; }
    // Every diagnose day this month with a usable clue → one condition/clue pair.
    const candidates: Pair[] = Object.values(month.days)
      .filter((d) => d.mode === 'diagnose' && d.symptoms.length > 0)
      .map((d) => ({ id: d.title, condition: d.title, clue: d.symptoms[d.symptoms.length - 1] }));
    const round = shuffle(candidates).slice(0, ROUND_SIZE);
    setPairs(round);
    setLeftOrder(shuffle(round.map((p) => p.id)));
    setRightOrder(shuffle(round.map((p) => p.id)));
    setSelected(null);
    setMatched(new Set());
    setWrong(null);
    setMistakes(0);
    setAwarded(false);
  };

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const month = await loadMonth(monthIdForDate(dateKey));
      if (!cancelled) build(month);
    })();
    return () => { cancelled = true; };
  }, [dateKey]);

  const solved = !!pairs && pairs.length > 0 && matched.size === pairs.length;

  useEffect(() => {
    if (solved && !awarded) { addResearchCredits(15); setAwarded(true); }
  }, [solved, awarded, addResearchCredits]);

  const tap = (col: Col, id: string) => {
    if (matched.has(id) || wrong) return;
    if (!selected) { setSelected({ col, id }); return; }
    if (selected.col === col) { setSelected({ col, id }); return; } // reselect within a column
    // Second tap is in the other column → resolve.
    if (selected.id === id) {
      setMatched((m) => new Set(m).add(id));
      setSelected(null);
    } else {
      setMistakes((n) => n + 1);
      setWrong([selected.id, id]);
      setSelected(null);
      setTimeout(() => setWrong(null), 550);
    }
  };

  const isWrong = (id: string) => !!wrong && (wrong[0] === id || wrong[1] === id);
  const byId = (id: string) => pairs!.find((p) => p.id === id)!;


  if (pairs === null) return <Frame t={t} title="🔗 Case Match" onExit={onExit}><p className={t.text}>Pulling the case files…</p></Frame>;
  if (pairs.length < 2) {
    return (
      <Frame t={t} title="🔗 Case Match" onExit={onExit}>
        <div className={`rounded-[2rem] p-8 text-center ${t.boxLight}`}>
          <p className={`font-bold ${t.title}`}>Not enough cases to match yet.</p>
          <p className={`text-sm mt-1 ${t.text}`}>Case Match needs a few authored weekday cases this month.</p>
        </div>
      </Frame>
    );
  }

  if (solved) {
    const rating = mistakes === 0 ? 'Flawless recall.' : mistakes <= 2 ? 'Sharp.' : 'Matched — the misses are how it sticks.';
    return (
      <Frame t={t} title="🔗 Case Match" onExit={onExit}>
        <div className={`rounded-[2.5rem] p-6 sm:p-10 text-center shadow-2xl border-2 ${t.boxLight}`} style={{ borderColor: `${GOLD}80` }}>
          <div className="text-5xl sm:text-6xl font-black" style={{ color: GOLD }}>{pairs.length}/{pairs.length}</div>
          <p className={`mt-2 text-lg font-bold ${t.title}`}>{rating}</p>
          <p className={`text-sm mt-1 ${t.text}`}>{mistakes} mismatch{mistakes === 1 ? '' : 'es'} along the way.</p>
          {awarded && <p className="text-sm font-bold mt-2" style={{ color: GOLD }}>+15 Research Credits</p>}
          <div className="mt-6 flex flex-col sm:flex-row gap-3 justify-center">
            <button onClick={async () => build(await loadMonth(monthIdForDate(dateKey)))}
              className="rounded-full px-6 py-3 font-bold text-[#20302A]" style={{ backgroundColor: GOLD }}>
              New round
            </button>
            <button onClick={onExit} className={`rounded-full px-6 py-3 font-bold border-2 ${t.text}`} style={{ borderColor: GOLD }}>
              Back to the arcade
            </button>
          </div>
        </div>
      </Frame>
    );
  }

  const tileClass = (id: string, col: Col) => {
    const isMatched = matched.has(id);
    const isSelected = selected?.col === col && selected.id === id;
    if (isMatched) return 'opacity-30 border-emerald-400/40 cursor-default';
    if (isWrong(id)) return 'border-red-500 bg-red-500/10 animate-pulse';
    if (isSelected) return 'border-transparent scale-[1.02] shadow-lg';
    return 'border-white/10 hover:border-white/30 cursor-pointer';
  };

  return (
    <Frame t={t} title="🔗 Case Match" onExit={onExit}>
      <p className={`text-lg font-light ${t.text}`}>
        Tap a <strong className={t.title}>condition</strong>, then the tell-tale <strong className={t.title}>clue</strong> that goes with it.
      </p>
      <div className="flex items-center justify-between text-sm" role="status" aria-live="polite">
        <span className={`font-bold ${t.headline}`}>Matched {matched.size}/{pairs.length}</span>
        <span className={`font-bold ${t.headline}`}>Mismatches {mistakes}</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Conditions */}
        <div className="space-y-3">
          <h3 className={`text-xs font-bold uppercase tracking-widest ${t.boxDarkAccent}`}>Conditions</h3>
          {leftOrder.map((id) => (
            <button key={id} onClick={() => tap('cond', id)} disabled={matched.has(id)}
              style={selected?.col === 'cond' && selected.id === id ? { backgroundColor: GOLD, color: '#20302A' } : undefined}
              className={`w-full text-left px-5 py-4 rounded-2xl border-2 font-bold transition-all ${t.boxDark} ${
                selected?.col === 'cond' && selected.id === id ? '' : 'text-white'
              } ${tileClass(id, 'cond')}`}>
              {byId(id).condition}
            </button>
          ))}
        </div>

        {/* Clues */}
        <div className="space-y-3">
          <h3 className={`text-xs font-bold uppercase tracking-widest ${t.boxDarkAccent}`}>Clues</h3>
          {rightOrder.map((id) => (
            <button key={id} onClick={() => tap('clue', id)} disabled={matched.has(id)}
              style={selected?.col === 'clue' && selected.id === id ? { backgroundColor: GOLD, color: '#20302A' } : undefined}
              className={`w-full text-left px-5 py-4 rounded-2xl border-2 font-light transition-all ${t.boxDark} ${
                selected?.col === 'clue' && selected.id === id ? '' : 'text-white/90'
              } ${tileClass(id, 'clue')}`}>
              {byId(id).clue}
            </button>
          ))}
        </div>
      </div>

      <p className={`text-xs ${t.text} opacity-60`}>
        Every clue is the most recognisable symptom from one of this month's weekday cases.
      </p>
    </Frame>
  );
}
