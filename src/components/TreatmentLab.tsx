import { useState, useEffect } from 'react';
import { useStatsContext } from '../context/StatsContext';
import { monthIdForDate } from '../data/schedule';
import { loadLab, INTERVENTIONS, ROUTES, TIMINGS, EMERGENCY_TIMING } from '../data/treatmentLab';
import type { TreatmentCase, TreatmentField } from '../data/treatmentLab';

interface Theme {
  boxDark: string; boxDarkText: string; boxDarkAccent: string;
  boxLight: string; title: string; headline: string; text: string; accentText: string;
}

interface Props {
  t: Theme;
  dateKey: string; // today's ISO date; the case is loaded for this day
  onExit: () => void;
}

const GOLD = '#D4AF37';
const READOUT = '#5FD0B0'; // calm mint — vitals are the patient's presentation, not an alarm

type Verdict = { headline: string; tone: 'good' | 'warn' | 'bad'; misses: string[] };

export default function TreatmentLab({ t, dateKey, onExit }: Props) {
  const { addResearchCredits } = useStatsContext();

  const [labCase, setLabCase] = useState<TreatmentCase | null | undefined>(undefined); // undefined = loading
  const [intervention, setIntervention] = useState('');
  const [route, setRoute] = useState('');
  const [timing, setTiming] = useState('');
  const [verdict, setVerdict] = useState<Verdict | null>(null);
  const [awarded, setAwarded] = useState(false);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const map = await loadLab(monthIdForDate(dateKey));
      if (!cancelled) setLabCase(map?.[dateKey] ?? null);
    })();
    return () => { cancelled = true; };
  }, [dateKey]);

  const administer = () => {
    if (!labCase || !intervention || !route || !timing) return;
    const ok = (field: TreatmentField, sel: string) =>
      sel === labCase[field] || (labCase.alsoReasonable?.[field]?.includes(sel) ?? false);
    const exact = (field: TreatmentField, sel: string) => sel === labCase[field];

    const iOk = ok('intervention', intervention);
    const rOk = ok('route', route);
    const tOk = ok('timing', timing);
    const allOk = iOk && rOk && tOk;
    const allExact = exact('intervention', intervention) && exact('route', route) && exact('timing', timing);
    const isEmergency = labCase.timing === EMERGENCY_TIMING;

    const misses: string[] = [];
    if (!iOk) misses.push(`Intervention should be: ${labCase.intervention}`);
    if (!rOk) misses.push(`Route should be: ${labCase.route}`);
    if (!tOk) misses.push(`Timing should be: ${labCase.timing}`);

    let headline: string, tone: Verdict['tone'];
    if (allExact) { headline = 'Textbook.'; tone = 'good'; }
    else if (allOk) { headline = 'Reasonable call.'; tone = 'good'; }
    else if (isEmergency && !tOk) { headline = "This one couldn't wait."; tone = 'bad'; }
    else { headline = 'Not quite.'; tone = 'warn'; }

    setVerdict({ headline, tone, misses });
    if (allOk && !awarded) { addResearchCredits(25); setAwarded(true); }
  };

  const reset = () => { setVerdict(null); setIntervention(''); setRoute(''); setTiming(''); };

  const Frame = ({ children }: { children: React.ReactNode }) => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className={`text-3xl md:text-4xl font-black tracking-tighter ${t.title}`}>⚗️ The Treatment Lab</h1>
        <button onClick={onExit} className={`text-sm font-bold underline underline-offset-4 ${t.accentText} hover:opacity-80`}>← Exit</button>
      </div>
      {children}
    </div>
  );

  if (labCase === undefined) return <Frame><p className={t.text}>Loading today's patient…</p></Frame>;
  if (labCase === null) {
    return (
      <Frame>
        <div className={`rounded-[2rem] p-8 text-center ${t.boxLight}`}>
          <p className={`font-bold ${t.title}`}>No simulation for today's case yet.</p>
          <p className={`text-sm mt-1 ${t.text}`}>The Treatment Lab runs on weekday diagnosis days with an authored patient.</p>
        </div>
      </Frame>
    );
  }

  const v = labCase.vitals;
  const toneColor = { good: '#34d399', warn: '#fbbf24', bad: '#f87171' } as const;

  return (
    <Frame>
      {/* Patient vignette */}
      <div className={`rounded-[2rem] p-6 shadow-xl ${t.boxLight}`}>
        <div className="text-xs font-black uppercase tracking-[0.2em] mb-2" style={{ color: '#B8942A' }}>Patient</div>
        <p className={`text-lg font-light ${t.text}`}>{labCase.patient}</p>
      </div>

      {/* Vitals monitor (the patient's presentation — calm, not an alarm) */}
      <div className="rounded-[2rem] p-6 shadow-2xl bg-[#152019] border border-white/10">
        <div className="flex items-center gap-2 mb-4">
          <span className="h-2.5 w-2.5 rounded-full animate-pulse" style={{ backgroundColor: READOUT }} />
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-white/50">Live Monitor</span>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          <Metric label="Heart Rate" value={v.heartRate} unit="bpm" />
          <Metric label="Blood Pressure" value={v.bloodPressure} unit="" />
          <Metric label="Resp. Rate" value={v.respRate} unit="/min" />
          <Metric label="SpO₂" value={v.spo2} unit="%" />
          <Metric label="Temp" value={v.tempC} unit="°C" />
          <Metric label="Pain" value={v.pain} unit="/10" />
        </div>
      </div>

      {/* Curis's satchel — the order */}
      <div className={`rounded-[2rem] p-6 md:p-8 shadow-xl ${t.boxLight}`}>
        <div className="text-xs font-black uppercase tracking-[0.2em] mb-4" style={{ color: '#B8942A' }}>🎒 Curis's Satchel — decide the first step</div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <Select label="Intervention" value={intervention} onChange={setIntervention} options={INTERVENTIONS} t={t} />
          <Select label="Route" value={route} onChange={setRoute} options={ROUTES} t={t} />
          <Select label="Timing" value={timing} onChange={setTiming} options={TIMINGS} t={t} />
        </div>

        {!verdict ? (
          <button
            onClick={administer}
            disabled={!intervention || !route || !timing}
            className="mt-6 w-full rounded-full py-4 font-black text-lg text-[#20302A] shadow-lg transition-all disabled:opacity-40 disabled:cursor-not-allowed"
            style={{ backgroundColor: GOLD }}
          >
            Administer →
          </button>
        ) : (
          <div className="mt-6">
            <div className="rounded-2xl p-5 border-2" style={{ borderColor: toneColor[verdict.tone] }}>
              <div className="font-black text-lg mb-1" style={{ color: toneColor[verdict.tone] }}>{verdict.headline}</div>
              {verdict.misses.length > 0 && (
                <ul className={`text-sm mb-3 space-y-0.5 ${t.text}`}>
                  {verdict.misses.map((m, i) => <li key={i}>• {m}</li>)}
                </ul>
              )}
              <p className={`text-sm ${t.text}`}>{labCase.debrief}</p>
              {awarded && <p className="text-xs font-bold mt-2" style={{ color: GOLD }}>+25 Research Credits</p>}
            </div>
            <button onClick={reset} className={`mt-4 w-full rounded-full py-3 font-bold border-2 ${t.text}`} style={{ borderColor: GOLD }}>
              Try a different order
            </button>
          </div>
        )}

        <p className={`mt-4 text-xs ${t.text} opacity-60`}>
          Judged on safe, sensible first steps — there's often more than one reasonable answer. (Educational scenario, not medical advice.)
        </p>
      </div>
    </Frame>
  );
}

function Metric({ label, value, unit }: { label: string; value: string | number; unit: string }) {
  return (
    <div className="rounded-2xl bg-black/30 px-4 py-3">
      <div className="text-[10px] font-bold uppercase tracking-widest text-white/40">{label}</div>
      <div className="font-mono text-3xl font-black tabular-nums" style={{ color: READOUT }}>
        {value}{unit && <span className="text-sm font-semibold text-white/40 ml-1">{unit}</span>}
      </div>
    </div>
  );
}

function Select({ label, value, onChange, options, t }: {
  label: string; value: string; onChange: (v: string) => void; options: readonly string[]; t: Theme;
}) {
  return (
    <label className="block">
      <span className={`text-xs font-bold uppercase tracking-widest ${t.headline}`}>{label}</span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="mt-1 w-full rounded-xl bg-white/60 backdrop-blur border-2 border-white/70 px-4 py-3 text-[#20302A] font-semibold focus:outline-none focus:border-[#D4AF37]"
      >
        <option value="">Select…</option>
        {options.map((o) => <option key={o} value={o}>{o}</option>)}
      </select>
    </label>
  );
}
