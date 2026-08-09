import { useState, useEffect, useRef } from 'react';
import { useStatsContext } from '../context/StatsContext';
import { migraineScenario as scenario } from '../data/treatmentScenarios';
import type { Vitals, Verdict, Outcome } from '../data/treatmentScenarios';

interface Theme {
  boxDark: string; boxDarkText: string; boxDarkAccent: string;
  boxLight: string; title: string; headline: string; text: string; accentText: string;
}

interface Props {
  t: Theme;
  onExit: () => void;
}

const GOLD = '#D4AF37';

// All medical content lives in the (reviewable) scenario — this file is UI only.
const INITIAL = scenario.initialVitals;

// ── Vitals monitor helpers ────────────────────────────────────────────────
type Status = 'ok' | 'warn' | 'crit';
const COLORS: Record<Status, string> = { ok: '#34d399', warn: '#fbbf24', crit: '#f87171' };

function statusFor(field: keyof Vitals, val: number): Status {
  switch (field) {
    case 'hr': return val < 50 || val > 110 ? 'crit' : val < 60 || val > 100 ? 'warn' : 'ok';
    case 'bpSys': return val > 165 || val < 85 ? 'crit' : val > 140 || val < 95 ? 'warn' : 'ok';
    case 'rr': return val < 10 || val > 24 ? 'crit' : val < 12 || val > 20 ? 'warn' : 'ok';
    case 'spo2': return val < 90 ? 'crit' : val < 95 ? 'warn' : 'ok';
    case 'pain': return val >= 7 ? 'crit' : val >= 4 ? 'warn' : 'ok';
    default: return 'ok';
  }
}

const lerp = (a: number, b: number, p: number) => a + (b - a) * p;
const easeOut = (p: number) => 1 - Math.pow(1 - p, 3);

export default function TreatmentLab({ t, onExit }: Props) {
  const { addResearchCredits } = useStatsContext();

  const [drug, setDrug] = useState('');
  const [route, setRoute] = useState('');
  const [dose, setDose] = useState('');
  const [shown, setShown] = useState<Vitals>(INITIAL);
  const [outcome, setOutcome] = useState<Outcome | null>(null);
  const [awarded, setAwarded] = useState(false);
  const rafRef = useRef<number | undefined>(undefined);

  // Tween the displayed vitals toward a target whenever an outcome is applied.
  const animateTo = (target: Vitals) => {
    const from = { ...shown };
    const start = performance.now();
    const dur = 1100;
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / dur);
      const e = easeOut(p);
      setShown({
        hr: lerp(from.hr, target.hr, e),
        bpSys: lerp(from.bpSys, target.bpSys, e),
        bpDia: lerp(from.bpDia, target.bpDia, e),
        rr: lerp(from.rr, target.rr, e),
        spo2: lerp(from.spo2, target.spo2, e),
        temp: lerp(from.temp, target.temp, e),
        pain: lerp(from.pain, target.pain, e),
      });
      if (p < 1) rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
  };
  useEffect(() => () => { if (rafRef.current) cancelAnimationFrame(rafRef.current); }, []);

  const administer = () => {
    if (!drug || !route || !dose) return;
    const o = scenario.resolve(drug, route, dose);
    setOutcome(o);
    animateTo(o.vitals);
    if (o.verdict === 'safe' && !awarded) { addResearchCredits(25); setAwarded(true); }
  };

  const reset = () => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    setOutcome(null);
    setShown(INITIAL);
    setDrug(''); setRoute(''); setDose('');
  };

  const verdictStyle: Record<Verdict, { label: string; color: string }> = {
    safe: { label: '✓ Appropriate & Safe', color: '#34d399' },
    suboptimal: { label: '≈ Suboptimal', color: '#fbbf24' },
    harmful: { label: '✕ Unsafe', color: '#f87171' },
  };

  const Metric = ({ label, field, value, unit }: { label: string; field: keyof Vitals; value: number; unit: string }) => {
    const s = statusFor(field, value);
    return (
      <div className="rounded-2xl bg-black/40 px-4 py-3">
        <div className="text-[10px] font-bold uppercase tracking-widest text-white/40">{label}</div>
        <div className="font-mono text-3xl font-black tabular-nums" style={{ color: COLORS[s] }}>
          {value}<span className="text-sm font-semibold text-white/40 ml-1">{unit}</span>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className={`text-3xl md:text-4xl font-black tracking-tighter ${t.title}`}>⚗️ The Treatment Lab</h1>
        <button onClick={onExit} className={`text-sm font-bold underline underline-offset-4 ${t.accentText} hover:opacity-80`}>← Exit</button>
      </div>

      {/* Patient presentation */}
      <div className={`rounded-[2rem] p-6 shadow-xl ${t.boxLight}`}>
        <div className="text-xs font-black uppercase tracking-[0.2em] mb-2" style={{ color: '#B8942A' }}>Patient</div>
        <p className={`text-lg font-light ${t.text}`}>{scenario.presentation}</p>
      </div>

      {/* Vitals monitor */}
      <div className="rounded-[2rem] p-6 shadow-2xl bg-slate-950 border border-white/10">
        <div className="flex items-center gap-2 mb-4">
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-white/50">Live Monitor</span>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          <Metric label="Heart Rate" field="hr" value={Math.round(shown.hr)} unit="bpm" />
          <div className="rounded-2xl bg-black/40 px-4 py-3">
            <div className="text-[10px] font-bold uppercase tracking-widest text-white/40">Blood Pressure</div>
            <div className="font-mono text-3xl font-black tabular-nums" style={{ color: COLORS[statusFor('bpSys', shown.bpSys)] }}>
              {Math.round(shown.bpSys)}<span className="text-white/40">/</span>{Math.round(shown.bpDia)}
            </div>
          </div>
          <Metric label="Resp. Rate" field="rr" value={Math.round(shown.rr)} unit="/min" />
          <Metric label="SpO₂" field="spo2" value={Math.round(shown.spo2)} unit="%" />
          <Metric label="Temp" field="temp" value={Math.round(shown.temp * 10) / 10} unit="°C" />
          <Metric label="Pain" field="pain" value={Math.round(shown.pain)} unit="/10" />
        </div>
      </div>

      {/* Curis's satchel — the order */}
      <div className={`rounded-[2rem] p-6 md:p-8 shadow-xl ${t.boxLight}`}>
        <div className="text-xs font-black uppercase tracking-[0.2em] mb-4" style={{ color: '#B8942A' }}>🎒 Curis's Satchel — write the order</div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <Select label="Drug" value={drug} onChange={setDrug} options={scenario.drugs.map((d) => d.name)} t={t} hint={scenario.drugs.find((d) => d.name === drug)?.klass} />
          <Select label="Route" value={route} onChange={setRoute} options={scenario.routes} t={t} />
          <Select label="Dose" value={dose} onChange={setDose} options={scenario.doses} t={t} />
        </div>

        {!outcome ? (
          <button
            onClick={administer}
            disabled={!drug || !route || !dose}
            className="mt-6 w-full rounded-full py-4 font-black text-lg text-[#0C0D0E] shadow-lg transition-all disabled:opacity-40 disabled:cursor-not-allowed"
            style={{ backgroundColor: GOLD }}
          >
            Administer →
          </button>
        ) : (
          <div className="mt-6">
            <div className="rounded-2xl p-5 border-2" style={{ borderColor: verdictStyle[outcome.verdict].color }}>
              <div className="font-black text-lg mb-1" style={{ color: verdictStyle[outcome.verdict].color }}>
                {verdictStyle[outcome.verdict].label}
              </div>
              <p className={`text-sm ${t.text}`}>{outcome.message}</p>
              {outcome.verdict === 'safe' && awarded && (
                <p className="text-xs font-bold mt-2" style={{ color: GOLD }}>+25 Research Credits</p>
              )}
            </div>
            <button onClick={reset} className={`mt-4 w-full rounded-full py-3 font-bold border-2 ${t.text}`} style={{ borderColor: GOLD }}>
              Try a different order
            </button>
          </div>
        )}

        <p className={`mt-4 text-xs ${t.text} opacity-60`}>
          Judged on safe, appropriate first-line choices — there's more than one reasonable answer. (Educational scenario, not medical advice.)
        </p>
      </div>
    </div>
  );
}

function Select({ label, value, onChange, options, t, hint }: {
  label: string; value: string; onChange: (v: string) => void; options: string[]; t: Theme; hint?: string;
}) {
  return (
    <label className="block">
      <span className={`text-xs font-bold uppercase tracking-widest ${t.headline}`}>{label}</span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="mt-1 w-full rounded-xl bg-white/60 backdrop-blur border-2 border-white/70 px-4 py-3 text-[#0C0D0E] font-semibold focus:outline-none focus:border-[#D4AF37]"
      >
        <option value="">Select…</option>
        {options.map((o) => <option key={o} value={o}>{o}</option>)}
      </select>
      {hint && <span className={`mt-1 block text-xs italic ${t.text} opacity-70`}>{hint}</span>}
    </label>
  );
}
