import { useState, useEffect } from 'react';
import { miniGames } from '../data/hubContent';
import { ethicsForMonth } from '../data/ethics';
import { supabase } from '../lib/supabase';
import { loadMonth } from '../data/months';
import { monthIdForDate, categoryForDate, datesInMonth, formatDateLong } from '../data/schedule';
import { loadCulture } from '../data/culture';
import type { CultureData } from '../data/culture';
import { loadManagement } from '../data/management';
import type { ManagementCard } from '../data/management';
import TreatmentLab from './TreatmentLab';
import PathologySorter from './PathologySorter';
import CaseMatch from './CaseMatch';
import AnatomyLabeling from './AnatomyLabeling';
import ErrorBoundary from './ErrorBoundary';

interface Theme {
  bg: string; boxDark: string; boxDarkText: string; boxDarkAccent: string;
  boxLight: string; title: string; headline: string; text: string;
  accentText: string; accentBg: string; accentBadge: string;
}

interface Props {
  t: Theme;
  displayName: string;
  month: number;
  dateKey: string;
  mode: 'diagnose' | 'wellness';
  topic: string;
  category: string;
  themeName: string;
  pointsEarned: number;
  researchCredits: number;
  onPlayToday: () => void;
}

type View = 'dashboard' | 'pulse' | 'culture' | 'compass' | 'sims';

const GOLD = '#D4AF37';

const NAV: { id: View; label: string; icon: string }[] = [
  { id: 'dashboard', label: 'Dashboard', icon: '🏥' },
  { id: 'pulse', label: 'The Global Pulse', icon: '🌍' },
  { id: 'culture', label: 'Culture & Society', icon: '🎭' },
  { id: 'compass', label: 'The Human Compass', icon: '🧭' },
  { id: 'sims', label: 'Clinical Simulations', icon: '🎮' },
];

export default function Hub({ t, displayName, month, dateKey, mode, topic, category, themeName, pointsEarned, researchCredits, onPlayToday }: Props) {
  const [view, setView] = useState<View>('dashboard');
  const [activeSim, setActiveSim] = useState<string | null>(null);

  const Card = ({ children, className = '' }: { children: React.ReactNode; className?: string }) => (
    <div className={`backdrop-blur-md p-6 sm:p-8 rounded-[2rem] shadow-xl ${t.boxLight} ${className}`}>{children}</div>
  );
  const SectionTitle = ({ children }: { children: React.ReactNode }) => (
    <h3 className={`text-2xl font-black mb-5 ${t.title}`}>{children}</h3>
  );
  const Placeholder = ({ label }: { label: string }) => (
    <div className={`rounded-2xl border-2 border-dashed p-6 text-center ${t.boxDark}`} style={{ borderColor: `${GOLD}66` }}>
      <span className={`text-sm font-semibold uppercase tracking-widest ${t.boxDarkText}`}>{label}</span>
    </div>
  );

  return (
    <div>
      {/* ── Top navigation bar (floating glassmorphism) ─────────────────────── */}
      <nav className="sticky top-0 z-40 px-3 pt-3">
        <div className={`mx-auto max-w-6xl flex items-center gap-2 overflow-x-auto rounded-2xl px-3 py-2.5 backdrop-blur-xl shadow-lg border ${t.boxLight}`} style={{ borderColor: `${GOLD}4D` }}>
          <span className={`px-3 font-serif text-xl font-bold ${t.title} shrink-0`}>MediCAT</span>
          <div className="flex items-center gap-1">
            {NAV.map((n) => {
              const active = view === n.id;
              return (
                <button
                  key={n.id}
                  onClick={() => setView(n.id)}
                  aria-label={n.label}
                  aria-current={active ? 'page' : undefined}
                  className={`shrink-0 rounded-xl px-4 py-2 text-sm font-bold transition-all ${
                    active ? 'text-[#0C0D0E] shadow-md' : `${t.text} hover:bg-black/5`
                  }`}
                  style={active ? { backgroundColor: GOLD } : undefined}
                >
                  <span className="mr-1.5" aria-hidden="true">{n.icon}</span>
                  <span className="hidden sm:inline">{n.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </nav>

      <main className="max-w-6xl mx-auto p-4 py-8 md:py-10">

        {/* ── DASHBOARD (Post-Rounds) ──────────────────────────────────────── */}
        {view === 'dashboard' && (
          <div className="space-y-8">
            {/* Welcome banner */}
            <div>
              <p className="text-sm font-black uppercase tracking-[0.2em]" style={{ color: GOLD }}>Rotation Complete</p>
              <h1 className={`text-4xl sm:text-5xl font-black tracking-tighter ${t.title}`}>
                Welcome back, {displayName || 'Doctor'}.
              </h1>
              <p className={`mt-2 text-lg font-light ${t.text}`}>Your rounds are done — the rest of the clinic is open.</p>
            </div>

            {/* Today's File summary */}
            <div className={`rounded-[2.5rem] p-6 md:p-10 shadow-2xl border-2 ${t.boxLight}`} style={{ borderColor: `${GOLD}80` }}>
              <div className="flex items-center gap-2 mb-4">
                <span className="text-xl">📁</span>
                <span className="text-xs font-black uppercase tracking-[0.2em]" style={{ color: '#B8942A' }}>Today's File</span>
              </div>
              <h2 className={`text-3xl sm:text-4xl font-black mb-2 ${t.title}`}>{topic}</h2>
              <p className={`text-sm font-semibold uppercase tracking-widest mb-8 ${t.headline}`}>{themeName} · {category}</p>

              <div className="grid grid-cols-2 gap-4">
                <div className={`rounded-2xl p-6 text-center ${t.boxDark}`}>
                  <div className="text-4xl font-black" style={{ color: GOLD }}>+{pointsEarned}</div>
                  <div className={`text-xs uppercase tracking-widest mt-1 flex items-center justify-center gap-1.5 ${t.boxDarkText}`}>
                    <img src="/dr-lucas.png" alt="" className="h-4 w-4 rounded-full object-cover" /> Diagnostic Points
                  </div>
                </div>
                <div className={`rounded-2xl p-6 text-center ${t.boxDark}`}>
                  <div className="text-4xl font-black" style={{ color: GOLD }}>{researchCredits}</div>
                  <div className={`text-xs uppercase tracking-widest mt-1 ${t.boxDarkText}`}>🔬 Research Credits</div>
                </div>
              </div>

              <button onClick={onPlayToday}
                className={`mt-6 text-sm font-bold underline underline-offset-4 ${t.accentText} hover:opacity-80`}>
                ← Back to today's briefing
              </button>
            </div>

            {/* Quick access widgets */}
            <div>
              <h3 className={`text-sm font-bold uppercase tracking-widest mb-4 ${t.headline}`}>Inside the clinic today</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {[
                  { icon: '🗺️', title: 'Epidemiology Map', teaser: 'See how today\'s condition spreads worldwide.', to: 'pulse' as View },
                  { icon: '⚖️', title: 'This Week\'s Dilemma', teaser: 'Weigh in on today\'s moral dilemma poll.', to: 'culture' as View },
                  { icon: '💊', title: 'Treatment Lab', teaser: 'Choose the intervention, route, and timing. Watch vitals react.', to: 'sims' as View },
                ].map((w) => (
                  <button key={w.title} onClick={() => setView(w.to)}
                    className={`text-left p-6 rounded-[2rem] shadow-xl transition-all hover:-translate-y-1 ${t.boxDark}`}>
                    <div className="text-3xl mb-3">{w.icon}</div>
                    <h4 className="font-black text-white mb-1">{w.title}</h4>
                    <p className={`text-sm ${t.boxDarkText}`}>{w.teaser}</p>
                    <span className="mt-3 inline-block text-xs font-bold uppercase tracking-widest" style={{ color: GOLD }}>Open →</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ── THE GLOBAL PULSE (timeline / newsfeed) ───────────────────────── */}
        {view === 'pulse' && (
          <div className="space-y-6">
            <h1 className={`text-3xl sm:text-4xl font-black tracking-tighter ${t.title}`}>🌍 The Global Pulse</h1>

            {/* Today's Spotlight */}
            <div className={`rounded-[2.5rem] p-8 shadow-2xl border-2 ${t.boxLight}`} style={{ borderColor: `${GOLD}80` }}>
              <span className="text-xs font-black uppercase tracking-[0.2em]" style={{ color: '#B8942A' }}>Today's Spotlight</span>
              <h2 className={`text-3xl font-black mt-1 mb-6 ${t.title}`}>{topic}</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Placeholder label="📡 Live research feed" />
                <Placeholder label="🗺️ Interactive heatmap" />
                <Placeholder label="👩‍🔬 Researcher profiles" />
                <Placeholder label="📊 Case counts" />
              </div>
            </div>

            {/* Archive */}
            <Card>
              <SectionTitle>The Archive</SectionTitle>
              <p className={`text-sm mb-5 ${t.text} opacity-70`}>Scroll back through this month's earlier rotations.</p>
              <Archive t={t} dateKey={dateKey} />
            </Card>
          </div>
        )}

        {/* ── CULTURE & SOCIETY ────────────────────────────────────────────── */}
        {view === 'culture' && (
          <div className="space-y-6">
            <h1 className={`text-3xl sm:text-4xl font-black tracking-tighter ${t.title}`}>🎭 Culture & Society</h1>

            <CultureSection t={t} dateKey={dateKey} topic={topic} />

            <Card>
              <SectionTitle>⚖️ The Ethics Lab</SectionTitle>
              <EthicsPoll t={t} month={month} />
            </Card>

            <Card>
              <SectionTitle>The Archive</SectionTitle>
              <Archive t={t} dateKey={dateKey} />
            </Card>
          </div>
        )}

        {/* ── THE HUMAN COMPASS ────────────────────────────────────────────── */}
        {view === 'compass' && (
          <div className="space-y-6">
            <h1 className={`text-3xl sm:text-4xl font-black tracking-tighter ${t.title}`}>🧭 The Human Compass</h1>
            <ManagementSection t={t} dateKey={dateKey} mode={mode} topic={topic} />
            <Card>
              <SectionTitle>💚 The Caregiver's Corner</SectionTitle>
              <Placeholder label="Mental-health resources & burnout support" />
            </Card>
            <Card>
              <SectionTitle>📍 Facility Finder</SectionTitle>
              <div className="flex gap-2 mb-4">
                <input placeholder="Enter a ZIP code"
                  className={`flex-1 rounded-xl bg-white/50 backdrop-blur border-2 border-white/70 px-4 py-3 text-[#0C0D0E] placeholder-[#0C0D0E]/40 focus:outline-none`}
                  style={{ borderColor: undefined }}
                  onFocus={(e) => (e.currentTarget.style.borderColor = GOLD)}
                  onBlur={(e) => (e.currentTarget.style.borderColor = '')}
                />
                <button className="rounded-xl px-5 py-3 font-bold text-[#0C0D0E]" style={{ backgroundColor: GOLD }}>Find</button>
              </div>
              <div className={`h-48 rounded-2xl flex items-center justify-center ${t.boxDark}`}>
                <span className={`text-sm ${t.boxDarkText}`}>🗺️ Map integration coming soon</span>
              </div>
            </Card>
          </div>
        )}

        {/* ── CLINICAL SIMULATIONS (the arcade) ────────────────────────────── */}
        {view === 'sims' && (
          <ErrorBoundary inline label="this game" key={activeSim ?? 'arcade'}>
          {activeSim === 'treatment' ? (
            <TreatmentLab t={t} dateKey={dateKey} onExit={() => setActiveSim(null)} />
          ) : activeSim === 'pathology' ? (
            <PathologySorter t={t} dateKey={dateKey} onExit={() => setActiveSim(null)} />
          ) : activeSim === 'match' ? (
            <CaseMatch t={t} dateKey={dateKey} onExit={() => setActiveSim(null)} />
          ) : activeSim === 'anatomy' ? (
            <AnatomyLabeling t={t} dateKey={dateKey} onExit={() => setActiveSim(null)} />
          ) : (
          <div className="space-y-8">
            <h1 className={`text-3xl sm:text-4xl font-black tracking-tighter ${t.title}`}>🎮 Clinical Simulations</h1>
            <p className={`-mt-4 text-lg font-light ${t.text}`}>Step through a door to enter a clinic.</p>

            <div>
              <h3 className={`text-sm font-bold uppercase tracking-widest mb-4 ${t.headline}`}>🕹️ The Game Room</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {mode === 'diagnose' && (
                  <Door t={t} icon="↔️" title="Pathology Sorter" ready onClick={() => setActiveSim('pathology')}
                    desc="Swipe findings in or out: which did today's patient actually present with?" />
                )}
                <Door t={t} icon="🔗" title="Case Match" ready onClick={() => setActiveSim('match')}
                  desc="Pair each of this month's conditions with its tell-tale clue." />
                <Door t={t} icon="🫀" title="Anatomy Labeling" ready onClick={() => setActiveSim('anatomy')}
                  desc="Tap each labelled structure on this month's diagram." />
                {miniGames.map((g) => <Door key={g.title} t={t} icon={g.icon} title={g.title} desc={g.description} />)}
              </div>
            </div>

            <div>
              <h3 className={`text-sm font-bold uppercase tracking-widest mb-4 ${t.headline}`}>🏥 Specialized Clinics</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Door t={t} icon="🧠" title="The MRI Game" desc="Match brain scans to the symptoms that produced them." />
                <Door t={t} icon="💉" title="The Medicine Game" desc="Match pharmacology classes to their side effects." />
              </div>
            </div>

            {mode === 'diagnose' && (
            <div>
              <h3 className={`text-sm font-bold uppercase tracking-widest mb-4 ${t.headline}`}>⚗️ The Treatment Lab</h3>
              <Door t={t} icon="💊" title="Enter the Treatment Lab" wide ready onClick={() => setActiveSim('treatment')}
                desc="Read the patient's vitals on the monitor, open Curis's satchel, and choose the intervention, route, and timing." />
            </div>
            )}
          </div>
          )}
          </ErrorBoundary>
        )}

      </main>
    </div>
  );
}

// ── A "clinical door" tile for the Simulations arcade ──────────────────────
function Door({ t, icon, title, desc, wide, ready, onClick }: {
  t: Theme; icon: string; title: string; desc: string; wide?: boolean; ready?: boolean; onClick?: () => void;
}) {
  const inner = (
    <>
      <div className="text-3xl mb-2">{icon}</div>
      <h4 className="font-black text-white">{title}</h4>
      <p className={`text-sm mt-1 ${t.boxDarkText}`}>{desc}</p>
      <span className="mt-3 inline-block text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full"
        style={ready ? { backgroundColor: GOLD, color: '#0C0D0E' } : undefined}>
        <span className={ready ? '' : 'text-white/40'}>{ready ? 'Enter →' : 'Coming Soon'}</span>
      </span>
    </>
  );
  const cls = `p-6 rounded-[2rem] shadow-xl relative text-left ${t.boxDark} ${wide ? 'md:p-8' : ''}`;
  return ready && onClick
    ? <button onClick={onClick} className={`${cls} w-full transition-all hover:-translate-y-1`}>{inner}</button>
    : <div className={cls}>{inner}</div>;
}

// ── Human Compass: living-with-it management for today's case (per month) ──
function ManagementSection({ t, dateKey, mode, topic }: { t: Theme; dateKey: string; mode: string; topic: string }) {
  const [card, setCard] = useState<ManagementCard | null | undefined>(undefined);

  useEffect(() => {
    let cancelled = false;
    // Cards exist only for weekday cases; wellness days have nothing to manage.
    if (mode !== 'diagnose') { setCard(null); return; }
    (async () => {
      const data = await loadManagement(dateKey.slice(0, 7));
      if (!cancelled) setCard(data?.[dateKey] ?? null);
    })();
    return () => { cancelled = true; };
  }, [dateKey, mode]);

  const Shell = ({ children }: { children: React.ReactNode }) => (
    <div className={`rounded-[2rem] p-8 shadow-xl ${t.boxLight}`}>
      <div className={`text-xs font-black uppercase tracking-[0.2em] mb-1 ${t.headline}`}>🏠 Daily Management</div>
      <h3 className={`text-2xl font-black mb-5 ${t.title}`}>Living with today's case</h3>
      {children}
    </div>
  );

  if (card === undefined) return <Shell><p className={`${t.text} opacity-70`}>Loading today's care notes…</p></Shell>;
  if (!card) {
    return (
      <Shell>
        <p className={`${t.text} opacity-70`}>
          {mode === 'diagnose'
            ? `No management card for today's ${topic} case yet.`
            : "Today is a wellness day — there's no condition to manage. Come back on a weekday case."}
        </p>
      </Shell>
    );
  }

  return (
    <Shell>
      <p className={`text-lg font-light leading-relaxed mb-6 ${t.text}`}>{card.livingWith}</p>

      <div className={`rounded-2xl p-6 mb-4 ${t.boxDark}`}>
        <div className={`text-xs font-bold uppercase tracking-widest mb-3 ${t.boxDarkAccent}`}>What people find helps</div>
        <ul className="space-y-2.5">
          {card.tips.map((tip) => (
            <li key={tip} className={`flex items-start gap-3 text-sm ${t.boxDarkText}`}>
              <span style={{ color: GOLD }} className="font-black mt-0.5">·</span>
              <span>{tip}</span>
            </li>
          ))}
        </ul>
      </div>

      {card.caregiverNote && (
        <div className={`rounded-2xl p-6 mb-4 ${t.boxDark}`}>
          <div className={`text-xs font-bold uppercase tracking-widest mb-2 ${t.boxDarkAccent}`}>💚 If you're the one caring</div>
          <p className={`text-sm ${t.boxDarkText}`}>{card.caregiverNote}</p>
        </div>
      )}

      {/* Red flags — the mandatory, deliberately prominent block */}
      <div className="rounded-2xl p-6 mb-4 border-2" style={{ borderColor: '#DC2626', backgroundColor: '#DC262610' }}>
        <div className="text-xs font-black uppercase tracking-widest mb-3" style={{ color: '#DC2626' }}>⚠️ When to seek help</div>
        <ul className="space-y-2.5">
          {card.whenToCall.map((flag) => (
            <li key={flag} className={`flex items-start gap-3 text-sm font-medium ${t.text}`}>
              <span style={{ color: '#DC2626' }} className="font-black mt-0.5">→</span>
              <span>{flag}</span>
            </li>
          ))}
        </ul>
      </div>

      {card.askYourClinician && card.askYourClinician.length > 0 && (
        <div>
          <div className={`text-xs font-bold uppercase tracking-widest mb-2 ${t.headline}`}>Questions worth asking your clinician</div>
          <ul className="space-y-1.5">
            {card.askYourClinician.map((q) => (
              <li key={q} className={`text-sm italic ${t.text} opacity-80`}>“{q}”</li>
            ))}
          </ul>
        </div>
      )}

      <p className={`mt-5 text-xs ${t.text} opacity-50`}>
        General guidance for living with a condition — not a diagnosis or a substitute for seeing a clinician.
      </p>
    </Shell>
  );
}

// ── Culture & Society: The Media Lens + Famous Faces (loaded per month) ────
function CultureSection({ t, dateKey, topic }: { t: Theme; dateKey: string; topic: string }) {
  const [data, setData] = useState<CultureData | null | undefined>(undefined);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const c = await loadCulture(dateKey.slice(0, 7));
      if (!cancelled) setData(c);
    })();
    return () => { cancelled = true; };
  }, [dateKey]);

  if (data === undefined) return <div className={`rounded-[2rem] p-8 ${t.boxLight} ${t.text}`}>Loading the shelf…</div>;
  if (!data) {
    return (
      <div className={`rounded-[2rem] p-8 shadow-2xl border-2 ${t.boxLight}`} style={{ borderColor: `${GOLD}80` }}>
        <span className="text-xs font-black uppercase tracking-[0.2em]" style={{ color: '#B8942A' }}>Today · {topic}</span>
        <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
          {['🎬 Media & film picks', '⭐ Famous faces'].map((label) => (
            <div key={label} className={`rounded-2xl p-6 border-2 border-dashed ${t.boxDark} flex items-center justify-center text-center`} style={{ borderColor: `${GOLD}40` }}>
              <span className={`text-sm font-semibold uppercase tracking-widest ${t.boxDarkText}`}>{label}</span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // Only publish faces with a verified, sourced disclosure (AUTHORING.md §2.3).
  const faces = data.faces.filter((f) => f.verified);
  const today = (rd?: string) => rd === dateKey;

  return (
    <>
      {/* The Media Lens */}
      <div className={`rounded-[2rem] p-8 shadow-xl ${t.boxLight}`}>
        <h3 className={`text-2xl font-black mb-1 ${t.title}`}>🎬 The Media Lens</h3>
        <p className={`text-sm mb-5 ${t.text} opacity-70`}>Films, documentaries, and books on this month's theme.</p>
        <div className="space-y-3">
          {data.media.map((m) => (
            <div key={m.title} className={`rounded-2xl p-5 ${t.boxDark} ${today(m.relatedDay) ? 'ring-2' : ''}`} style={today(m.relatedDay) ? { boxShadow: `inset 0 0 0 2px ${GOLD}` } : undefined}>
              <div className="flex items-center gap-2 mb-1 flex-wrap">
                <span className={`text-xs font-bold uppercase tracking-widest px-2 py-0.5 rounded-full ${t.accentBadge}`}>{m.medium}</span>
                <span className="font-black text-white">{m.title}</span>
                <span className="text-white/40 text-sm">({m.year}) · {m.creator}</span>
                {today(m.relatedDay) && <span className="text-xs font-black" style={{ color: GOLD }}>· TODAY'S CASE</span>}
              </div>
              <p className={`text-sm ${t.boxDarkText}`}>{m.blurb}</p>
              {m.note && <p className="text-xs mt-2 italic" style={{ color: GOLD }}>{m.note}</p>}
            </div>
          ))}
        </div>
      </div>

      {/* Famous Faces */}
      <div className={`rounded-[2rem] p-8 shadow-xl ${t.boxLight}`}>
        <h3 className={`text-2xl font-black mb-1 ${t.title}`}>⭐ Famous Faces</h3>
        <p className={`text-sm mb-5 ${t.text} opacity-70`}>People who have lived with these conditions, in their own words or the historical record.</p>
        <div className="space-y-4">
          {faces.map((f) => (
            <div key={f.name} className={`rounded-2xl p-5 ${t.boxDark} ${today(f.relatedDay) ? 'ring-2' : ''}`} style={today(f.relatedDay) ? { boxShadow: `inset 0 0 0 2px ${GOLD}` } : undefined}>
              <div className="flex items-baseline gap-2 flex-wrap">
                <span className="font-black text-white text-lg">{f.name}</span>
                {f.lived && <span className="text-white/40 text-sm">{f.lived}</span>}
                <span className="text-xs font-bold uppercase tracking-widest" style={{ color: GOLD }}>{f.condition}</span>
                {today(f.relatedDay) && <span className="text-xs font-black" style={{ color: GOLD }}>· TODAY'S CASE</span>}
              </div>
              <p className={`text-xs mb-2 ${t.boxDarkAccent}`}>{f.knownFor}</p>
              <p className={`text-sm ${t.boxDarkText}`}>{f.story}</p>
              {f.source && (
                <a href={f.source} target="_blank" rel="noreferrer" className="text-xs mt-2 inline-block underline" style={{ color: GOLD }}>
                  Source ↗
                </a>
              )}
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

// ── The archive of this month's earlier days (real authored content) ───────
interface ArchiveRow { iso: string; title: string; category: string; mode: string; symptoms: string[] }

function Archive({ t, dateKey }: { t: Theme; dateKey: string }) {
  const [rows, setRows] = useState<ArchiveRow[] | null>(null);
  const [open, setOpen] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const month = await loadMonth(monthIdForDate(dateKey));
      if (cancelled) return;
      if (!month) { setRows([]); return; }
      // Authored days that have already passed this month, newest first.
      const list = datesInMonth(monthIdForDate(dateKey))
        .filter((iso) => iso < dateKey && month.days[iso])
        .map((iso) => {
          const d = month.days[iso];
          return { iso, title: d.title, category: categoryForDate(iso), mode: d.mode, symptoms: d.symptoms };
        })
        .reverse();
      setRows(list);
    })();
    return () => { cancelled = true; };
  }, [dateKey]);

  const revisit = (iso: string) => {
    const url = new URL(window.location.href);
    url.searchParams.set('date', iso);
    window.location.href = url.toString();
  };

  if (rows === null) return <p className={`text-sm ${t.text} opacity-60`}>Opening the archive…</p>;
  if (rows.length === 0) {
    return <p className={`text-sm ${t.text} opacity-70`}>Nothing archived yet — today is the first authored day of the month.</p>;
  }

  return (
    <div className="space-y-3">
      {rows.map((r) => (
        <div key={r.iso} className={`rounded-2xl overflow-hidden ${t.boxDark}`}>
          <button onClick={() => setOpen(open === r.iso ? null : r.iso)}
            className="w-full flex items-center justify-between gap-3 px-5 py-4 text-left">
            <span className="min-w-0">
              <span className="block font-bold text-white truncate">{r.title}</span>
              <span className="block text-xs text-white/50">{formatDateLong(r.iso)} · {r.category}</span>
            </span>
            <span className="text-white/40 shrink-0">{open === r.iso ? '−' : '+'}</span>
          </button>
          {open === r.iso && (
            <div className="px-5 pb-5 space-y-3">
              <ul className="space-y-1.5">
                {r.symptoms.map((s, i) => (
                  <li key={i} className={`flex items-start gap-2 text-sm ${t.boxDarkText}`}>
                    <span style={{ color: GOLD }} className="font-black">·</span><span>{s}</span>
                  </li>
                ))}
              </ul>
              <button onClick={() => revisit(r.iso)}
                className="text-xs font-black uppercase tracking-widest px-4 py-2 rounded-full"
                style={{ backgroundColor: GOLD, color: '#20302A' }}>
                {r.mode === 'diagnose' ? 'Revisit this case →' : 'Revisit this day →'}
              </button>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

// ── The Ethics Lab moral-dilemma poll (monthly, interactive) ───────────────
// Tallies are REAL when Supabase is configured: every vote is inserted into
// ethics_votes and the shown percentages are computed from the ethics_tally
// aggregate (see supabase/schema.sql). Without a backend, or on any error, it
// degrades to an illustrative split so the UI still works in guest mode.
const ETHICS_FALLBACK = { a: 62, b: 38 };

function EthicsPoll({ t, month }: { t: Theme; month: number }) {
  const [voted, setVoted] = useState<'a' | 'b' | null>(null);
  const [counts, setCounts] = useState<{ a: number; b: number } | null>(null);
  const [live, setLive] = useState(false); // did the tally come from real votes?
  const dilemma = ethicsForMonth(month);

  const vote = async (choice: 'a' | 'b') => {
    if (voted) return;
    setVoted(choice);
    if (!supabase) return; // guest mode → illustrative split, no write
    try {
      const ins = await supabase.from('ethics_votes').insert({ poll: month, choice });
      if (ins.error) throw ins.error;
      const { data, error } = await supabase.rpc('ethics_tally', { p_poll: month });
      if (error || !data) throw error ?? new Error('no tally');
      const a = Number((data as { a?: number }).a ?? 0);
      const b = Number((data as { b?: number }).b ?? 0);
      setCounts({ a, b });
      setLive(true);
    } catch {
      // Table/function not deployed yet, or offline — stay on the illustrative
      // split rather than surfacing an error for a low-stakes poll.
      setLive(false);
    }
  };

  // Percentages: from real counts when live, else the illustrative constant.
  const total = counts ? counts.a + counts.b : 0;
  const pct = (id: 'a' | 'b'): number => {
    if (live && counts && total > 0) return Math.round((counts[id] / total) * 100);
    return ETHICS_FALLBACK[id];
  };

  const options: { id: 'a' | 'b'; label: string }[] = [
    { id: 'a', label: dilemma.optionA },
    { id: 'b', label: dilemma.optionB },
  ];
  return (
    <div>
      <p className={`text-lg font-light italic mb-5 ${t.text}`}>
        "{dilemma.question}"
      </p>
      <div className="space-y-3">
        {options.map((o) => (
          <button key={o.id} onClick={() => vote(o.id)} disabled={!!voted}
            className={`w-full text-left rounded-2xl px-5 py-4 font-semibold transition-all relative overflow-hidden ${t.boxDark}`}
            style={voted === o.id ? { boxShadow: `inset 0 0 0 2px ${GOLD}` } : undefined}>
            {voted && (
              <span className="absolute inset-y-0 left-0" style={{ width: `${pct(o.id)}%`, backgroundColor: `${GOLD}22` }} />
            )}
            <span className="relative flex justify-between text-white/90">
              <span>{o.label}</span>
              {voted && <span className="font-black" style={{ color: GOLD }}>{pct(o.id)}%</span>}
            </span>
          </button>
        ))}
      </div>
      {voted && (
        <p className={`mt-4 text-xs ${t.text} opacity-70`}>
          {live
            ? `Thanks for voting — ${total.toLocaleString()} ${total === 1 ? 'response' : 'responses'} so far.`
            : 'Thanks for voting — community tallies coming soon.'}
        </p>
      )}
    </div>
  );
}
