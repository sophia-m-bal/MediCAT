import { useState, useEffect } from 'react';
import { useStatsContext } from '../context/StatsContext';
import { monthIdForDate } from '../data/schedule';
import { loadAnatomy } from '../data/anatomyLabeling';
import type { AnatomyDiagram } from '../data/anatomyLabeling';
import { attributionById, creditLine } from '../data/attributions';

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

// The shipped SVGs draw their own numbered pins AND text labels; hide the text
// so the game isn't spoiled, and let the SVG scale to fill its box.
const GAME_CSS = `.anatomy-game svg { width:100%; height:100%; display:block; }
.anatomy-game svg .lbl, .anatomy-game svg .lead { display:none; }`;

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

export default function AnatomyLabeling({ t, dateKey, onExit }: Props) {
  const { addResearchCredits } = useStatsContext();
  const [diagrams, setDiagrams] = useState<AnatomyDiagram[] | null | undefined>(undefined);
  const [active, setActive] = useState(0);

  // Per-diagram progress, keyed by diagram index.
  const [placed, setPlaced] = useState<Record<number, Set<string>>>({});
  const [order, setOrder] = useState<Record<number, string[]>>({});
  const [mistakes, setMistakes] = useState<Record<number, number>>({});
  const [awarded, setAwarded] = useState<Set<number>>(new Set());

  const [selected, setSelected] = useState<string | null>(null);
  const [wrong, setWrong] = useState<string | null>(null);
  const [note, setNote] = useState<{ ok: boolean; text: string } | null>(null);

  // Inline-SVG markup per diagram index; null = artwork missing. Fetched once,
  // up front, so switching diagrams and interacting involve no async state.
  const [svgMap, setSvgMap] = useState<Record<number, string | null>>({});

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const d = await loadAnatomy(monthIdForDate(dateKey));
      if (cancelled) return;
      if (!d) { setDiagrams(d); return; }
      const markups = await Promise.all(d.map(async (dg) => {
        try {
          const res = await fetch(dg.svg);
          return res.ok && /<svg[\s>]/i.test(await res.clone().text()) ? await res.text() : null;
        } catch {
          return null;
        }
      }));
      if (cancelled) return;
      const p: Record<number, Set<string>> = {};
      const o: Record<number, string[]> = {};
      const m: Record<number, number> = {};
      const s: Record<number, string | null> = {};
      d.forEach((dg, i) => { p[i] = new Set(); o[i] = shuffle(dg.hotspots.map((h) => h.id)); m[i] = 0; s[i] = markups[i]; });
      setPlaced(p); setOrder(o); setMistakes(m); setSvgMap(s);
      setDiagrams(d);
    })();
    return () => { cancelled = true; };
  }, [dateKey]);

  const svg = svgMap[active];


  if (diagrams === undefined) return <Frame t={t} title="🫀 Anatomy Labeling" onExit={onExit}><p className={t.text}>Unrolling the diagrams…</p></Frame>;
  if (!diagrams || diagrams.length === 0) {
    return (
      <Frame t={t} title="🫀 Anatomy Labeling" onExit={onExit}>
        <div className={`rounded-[2rem] p-8 text-center ${t.boxLight}`}>
          <p className={`font-bold ${t.title}`}>No diagrams for this month yet.</p>
        </div>
      </Frame>
    );
  }

  const diagram = diagrams[active];
  const [, , vbW, vbH] = diagram.viewBox;
  const placedSet = placed[active] ?? new Set<string>();
  const missCount = mistakes[active] ?? 0;
  const done = placedSet.size === diagram.hotspots.length;
  const byId = (id: string) => diagram.hotspots.find((h) => h.id === id)!;

  const tapSpot = (id: string) => {
    if (placedSet.has(id) || wrong || done) return;
    if (!selected) return;
    if (selected === id) {
      const next = new Set(placedSet).add(id);
      setPlaced((p) => ({ ...p, [active]: next }));
      setNote({ ok: true, text: `${byId(id).label}. ${byId(id).hint}` });
      setSelected(null);
      if (next.size === diagram.hotspots.length && !awarded.has(active)) {
        setAwarded((a) => new Set(a).add(active));
        addResearchCredits(15);
      }
    } else {
      const want = byId(selected);
      setMistakes((m) => ({ ...m, [active]: (m[active] ?? 0) + 1 }));
      setWrong(id);
      setNote({ ok: false, text: `Not there. ${want.label}: ${want.hint}` });
      setSelected(null);
      setTimeout(() => setWrong(null), 550);
    }
  };

  // Switching diagrams clears any in-progress selection (but keeps each
  // diagram's placed pins, tracked per index).
  const switchTo = (i: number) => { setActive(i); setSelected(null); setWrong(null); setNote(null); };

  const remaining = (order[active] ?? []).filter((id) => !placedSet.has(id));

  return (
    <Frame t={t} title="🫀 Anatomy Labeling" onExit={onExit}>
      <style>{GAME_CSS}</style>

      {/* Diagram switcher */}
      <div className="flex gap-2">
        {diagrams.map((d, i) => {
          const complete = (placed[i]?.size ?? 0) === d.hotspots.length;
          return (
            <button key={d.title} onClick={() => switchTo(i)}
              style={active === i ? { backgroundColor: GOLD, color: '#20302A' } : undefined}
              className={`px-4 py-2 rounded-full text-sm font-bold border-2 transition-all ${
                active === i ? 'border-transparent' : `${t.text} border-white/10 hover:border-white/30`
              }`}>
              {complete ? '✓ ' : ''}{d.title.split('—')[0].trim()}
            </button>
          );
        })}
      </div>

      <p className={`text-lg font-light ${t.text}`}>{diagram.title}</p>
      <div className="flex items-center justify-between text-sm">
        <span className={`font-bold ${t.headline}`}>Labeled {placedSet.size}/{diagram.hotspots.length}</span>
        <span className={`font-bold ${t.headline}`}>Misplacements {missCount}</span>
      </div>

      {/* The diagram + interactive hotspots */}
      <div className={`anatomy-game relative w-full max-w-xl mx-auto rounded-[2rem] overflow-hidden ${t.boxLight}`}
        style={{ aspectRatio: `${vbW} / ${vbH}` }}>
        {svg === undefined ? (
          <div className={`absolute inset-0 flex items-center justify-center ${t.text} opacity-60`}>Loading art…</div>
        ) : svg === null ? (
          <div className={`absolute inset-0 flex flex-col items-center justify-center text-center px-6 ${t.text}`}>
            <p className="font-bold">Diagram artwork not found.</p>
            <p className="text-sm opacity-70 mt-1">Add <code>public{diagram.svg}</code> to enable this diagram.</p>
          </div>
        ) : (
          <div className="absolute inset-0" dangerouslySetInnerHTML={{ __html: svg }} />
        )}

        {svg !== null && diagram.hotspots.map((h) => {
          const isPlaced = placedSet.has(h.id);
          const isWrong = wrong === h.id;
          return (
            <button key={h.id} data-testid={`spot-${h.id}`}
              aria-label={isPlaced ? h.label : 'Unlabeled spot'}
              onClick={() => tapSpot(h.id)} disabled={isPlaced}
              className={`absolute -translate-x-1/2 -translate-y-1/2 flex items-center justify-center rounded-full font-black transition-all ${
                !isPlaced && !isWrong && selected ? 'animate-pulse' : ''
              }`}
              style={{
                left: `${(h.x / vbW) * 100}%`, top: `${(h.y / vbH) * 100}%`,
                width: 26, height: 26,
                border: `2px solid ${isWrong ? '#DC2626' : GOLD}`,
                background: isPlaced ? GOLD : isWrong ? '#DC262633' : 'rgba(255,255,255,0.7)',
                color: '#20302A', fontSize: 12, boxShadow: '0 1px 6px rgba(0,0,0,0.3)',
              }}>
              {isPlaced ? '✓' : '?'}
              {isPlaced && (
                <span className="absolute left-1/2 -translate-x-1/2 whitespace-nowrap text-[10px] font-bold px-1.5 py-0.5 rounded-full pointer-events-none"
                  style={{ top: -18, backgroundColor: GOLD, color: '#20302A' }}>{h.label}</span>
              )}
            </button>
          );
        })}
      </div>

      {/* Attribution — required by CC BY wherever the image is shown */}
      {(() => {
        const a = diagram.attributionId ? attributionById(diagram.attributionId) : undefined;
        if (!a || typeof svg !== 'string') return null;
        return (
          <p className={`text-[11px] ${t.text} opacity-55`}>
            {creditLine(a)}. <a href={a.url} target="_blank" rel="noreferrer" className="underline">{a.author}</a>
            {a.modified ? ` · ${a.modified}.` : '.'}
          </p>
        );
      })()}

      {/* Feedback / teaching note */}
      {note && (
        <div className={`rounded-2xl p-4 text-sm ${t.boxDark}`} role="status" aria-live="polite">
          <span className={note.ok ? 'text-emerald-400 font-bold' : 'text-red-400 font-bold'}>{note.ok ? '✓ ' : '✕ '}</span>
          <span className={t.boxDarkText}>{note.text}</span>
        </div>
      )}

      {done ? (
        <div className={`rounded-2xl p-6 text-center ${t.boxLight}`}>
          <p className={`font-black ${t.title}`}>{diagram.title.split('—')[0].trim()} fully labeled — {missCount} misplacement{missCount === 1 ? '' : 's'}.</p>
          {awarded.has(active) && <p className="text-sm font-bold mt-1" style={{ color: GOLD }}>+15 Research Credits</p>}
          {diagrams.some((d, i) => (placed[i]?.size ?? 0) !== d.hotspots.length) ? (
            <button onClick={() => switchTo((active + 1) % diagrams.length)}
              className="mt-3 rounded-full px-6 py-3 font-bold text-[#20302A]" style={{ backgroundColor: GOLD }}>Next diagram →</button>
          ) : (
            <button onClick={onExit} className={`mt-3 rounded-full px-6 py-3 font-bold border-2 ${t.text}`} style={{ borderColor: GOLD }}>Back to the arcade</button>
          )}
        </div>
      ) : (
        <div className="flex flex-wrap gap-2">
          {remaining.map((id) => (
            <button key={id} onClick={() => setSelected(selected === id ? null : id)}
              style={selected === id ? { backgroundColor: GOLD, color: '#20302A' } : undefined}
              className={`px-4 py-2 rounded-full text-sm font-bold border-2 transition-all ${t.boxDark} ${
                selected === id ? 'border-transparent scale-105' : 'text-white border-white/10 hover:border-white/30'
              }`}>
              {byId(id).label}
            </button>
          ))}
        </div>
      )}

      <p className={`text-xs ${t.text} opacity-60`}>Tap a label to pick it up, then tap the pin it belongs to.</p>
    </Frame>
  );
}
