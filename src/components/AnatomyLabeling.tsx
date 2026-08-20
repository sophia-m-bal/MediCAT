import { useState, useEffect } from 'react';
import { useStatsContext } from '../context/StatsContext';
import { monthIdForDate } from '../data/schedule';
import { loadAnatomy } from '../data/anatomy';
import type { AnatomyDiagram } from '../data/anatomy';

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

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export default function AnatomyLabeling({ t, dateKey, onExit }: Props) {
  const { addResearchCredits } = useStatsContext();
  const [diagram, setDiagram] = useState<AnatomyDiagram | null | undefined>(undefined);
  const [order, setOrder] = useState<string[]>([]); // shuffled label chip order (part ids)
  const [placed, setPlaced] = useState<Set<string>>(new Set());
  const [selected, setSelected] = useState<string | null>(null);
  const [wrong, setWrong] = useState<string | null>(null);
  const [mistakes, setMistakes] = useState(0);
  const [awarded, setAwarded] = useState(false);
  const [imgFailed, setImgFailed] = useState(false);
  const [note, setNote] = useState<{ label: string; blurb: string } | null>(null);

  const reset = (d: AnatomyDiagram) => {
    setOrder(shuffle(d.parts.map((p) => p.id)));
    setPlaced(new Set());
    setSelected(null);
    setWrong(null);
    setMistakes(0);
    setAwarded(false);
    setNote(null);
  };

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const d = await loadAnatomy(monthIdForDate(dateKey));
      if (cancelled) return;
      setDiagram(d);
      if (d) reset(d);
    })();
    return () => { cancelled = true; };
  }, [dateKey]);

  const parts = diagram?.parts ?? [];
  const byId = (id: string) => parts.find((p) => p.id === id)!;
  const solved = parts.length > 0 && placed.size === parts.length;

  useEffect(() => {
    if (solved && !awarded) { addResearchCredits(15); setAwarded(true); }
  }, [solved, awarded, addResearchCredits]);

  const tapSpot = (id: string) => {
    if (placed.has(id) || wrong) return;
    if (!selected) return; // must pick a label first
    if (selected === id) {
      setPlaced((p) => new Set(p).add(id));
      setNote({ label: byId(id).label, blurb: byId(id).blurb });
      setSelected(null);
    } else {
      setMistakes((n) => n + 1);
      setWrong(id);
      setSelected(null);
      setTimeout(() => setWrong(null), 550);
    }
  };

  const Frame = ({ children }: { children: React.ReactNode }) => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className={`text-3xl md:text-4xl font-black tracking-tighter ${t.title}`}>🫀 Anatomy Labeling</h1>
        <button onClick={onExit} className={`text-sm font-bold underline underline-offset-4 ${t.accentText} hover:opacity-80`}>← Exit</button>
      </div>
      {children}
    </div>
  );

  if (diagram === undefined) return <Frame><p className={t.text}>Unrolling the diagram…</p></Frame>;
  if (!diagram) {
    return (
      <Frame>
        <div className={`rounded-[2rem] p-8 text-center ${t.boxLight}`}>
          <p className={`font-bold ${t.title}`}>No diagram for this month yet.</p>
          <p className={`text-sm mt-1 ${t.text}`}>Anatomy Labeling arrives with each month's organ art.</p>
        </div>
      </Frame>
    );
  }

  if (solved) {
    const rating = mistakes === 0 ? 'Every structure, first try.' : mistakes <= 2 ? 'Well mapped.' : 'Labeled — the misses are how the map sticks.';
    return (
      <Frame>
        <div className={`rounded-[2.5rem] p-10 text-center shadow-2xl border-2 ${t.boxLight}`} style={{ borderColor: `${GOLD}80` }}>
          <div className="text-6xl font-black" style={{ color: GOLD }}>{parts.length}/{parts.length}</div>
          <p className={`mt-2 text-lg font-bold ${t.title}`}>{rating}</p>
          <p className={`text-sm mt-1 ${t.text}`}>{mistakes} misplacement{mistakes === 1 ? '' : 's'}.</p>
          {awarded && <p className="text-sm font-bold mt-2" style={{ color: GOLD }}>+15 Research Credits</p>}
          <div className="mt-6 flex flex-col sm:flex-row gap-3 justify-center">
            <button onClick={() => reset(diagram)} className="rounded-full px-6 py-3 font-bold text-[#20302A]" style={{ backgroundColor: GOLD }}>Label again</button>
            <button onClick={onExit} className={`rounded-full px-6 py-3 font-bold border-2 ${t.text}`} style={{ borderColor: GOLD }}>Back to the arcade</button>
          </div>
        </div>
      </Frame>
    );
  }

  const remaining = order.filter((id) => !placed.has(id));

  return (
    <Frame>
      <p className={`text-lg font-light ${t.text}`}>
        Pick a <strong className={t.title}>label</strong>, then tap the <strong className={t.title}>spot</strong> it points to.
      </p>
      <div className="flex items-center justify-between text-sm">
        <span className={`font-bold ${t.headline}`}>Labeled {placed.size}/{parts.length}</span>
        <span className={`font-bold ${t.headline}`}>Misplacements {mistakes}</span>
      </div>

      {/* The diagram with tappable hotspots */}
      <div className={`relative w-full max-w-md mx-auto aspect-square rounded-[2rem] overflow-hidden ${t.boxLight}`}>
        {!imgFailed ? (
          <img src={diagram.image} alt={diagram.alt} onError={() => setImgFailed(true)}
            className="absolute inset-0 h-full w-full object-contain p-2" draggable={false} />
        ) : (
          <div className={`absolute inset-0 flex items-center justify-center text-center text-sm ${t.text} opacity-60`}>
            Diagram image unavailable — labels still work by position.
          </div>
        )}
        {parts.map((p) => {
          const isPlaced = placed.has(p.id);
          const isWrong = wrong === p.id;
          return (
            <button
              key={p.id}
              data-testid={`spot-${p.id}`}
              aria-label={isPlaced ? p.label : 'Unlabeled spot'}
              onClick={() => tapSpot(p.id)}
              disabled={isPlaced}
              className={`absolute -translate-x-1/2 -translate-y-1/2 flex items-center justify-center rounded-full font-black transition-all ${
                !isPlaced && !isWrong && selected ? 'animate-pulse' : ''
              }`}
              style={{
                left: `${p.x * 100}%`, top: `${p.y * 100}%`,
                width: 30, height: 30,
                border: `2px solid ${isWrong ? '#DC2626' : GOLD}`,
                background: isPlaced ? GOLD : isWrong ? '#DC262633' : 'rgba(255,255,255,0.65)',
                color: '#20302A',
                boxShadow: '0 1px 6px rgba(0,0,0,0.25)',
              }}
            >
              {isPlaced ? '✓' : '?'}
              {isPlaced && (
                <span className="absolute left-1/2 -translate-x-1/2 whitespace-nowrap text-[11px] font-bold px-2 py-0.5 rounded-full pointer-events-none"
                  style={{ top: -22, backgroundColor: GOLD, color: '#20302A' }}>
                  {p.label}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Blurb for the last correctly placed part */}
      {note && (
        <div className={`rounded-2xl p-4 text-sm ${t.boxDark} ${t.boxDarkText}`}>
          <strong className="text-white">{note.label}.</strong> {note.blurb}
        </div>
      )}

      {/* Label chips */}
      <div className="flex flex-wrap gap-2">
        {remaining.length === 0 ? (
          <span className={`text-sm ${t.text} opacity-60`}>All labels placed.</span>
        ) : remaining.map((id) => (
          <button key={id} onClick={() => setSelected(selected === id ? null : id)}
            style={selected === id ? { backgroundColor: GOLD, color: '#20302A' } : undefined}
            className={`px-4 py-2 rounded-full text-sm font-bold border-2 transition-all ${t.boxDark} ${
              selected === id ? 'border-transparent scale-105' : 'text-white border-white/10 hover:border-white/30'
            }`}>
            {byId(id).label}
          </button>
        ))}
      </div>

      <p className={`text-xs ${t.text} opacity-60`}>Tap a label to pick it up, then tap the marked spot on the diagram.</p>
    </Frame>
  );
}
