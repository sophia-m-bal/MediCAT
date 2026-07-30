import { useEffect, useState } from 'react';
import { supabase, isSupabaseConfigured } from '../lib/supabase';

interface Theme {
  boxDark: string; boxDarkText: string; boxDarkAccent: string;
  boxLight: string; title: string; headline: string; text: string; accentText: string;
}

interface Props {
  t: Theme;
  onBack: () => void;
}

interface Row {
  user_id: string;
  diagnostic_points: number;
  research_credits: number;
  games_played: number;
  games_won: number;
  max_streak: number;
  last_played_date: string | null;
  updated_at: string | null;
}

const GOLD = '#D4AF37';

const DAYS = 14; // window for the signups chart

// Bucket a list of ISO timestamps into the last `days` calendar days.
function bucketByDay(dates: string[], days = DAYS): { label: string; count: number }[] {
  const start = new Date();
  start.setHours(0, 0, 0, 0);
  const buckets = Array.from({ length: days }, (_, i) => {
    const d = new Date(start);
    d.setDate(start.getDate() - (days - 1 - i));
    return { key: d.getTime(), label: d.toLocaleDateString('en-US', { month: 'numeric', day: 'numeric' }), count: 0 };
  });
  for (const ds of dates) {
    const d = new Date(ds);
    if (isNaN(d.getTime())) continue;
    d.setHours(0, 0, 0, 0);
    const b = buckets.find((x) => x.key === d.getTime());
    if (b) b.count++;
  }
  return buckets.map(({ label, count }) => ({ label, count }));
}

export default function AdminDashboard({ t, onBack }: Props) {
  const [rows, setRows] = useState<Row[]>([]);
  const [signups, setSignups] = useState<{ label: string; count: number }[]>([]);
  const [loading, setLoading] = useState(isSupabaseConfigured);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!supabase) return;
    (async () => {
      setLoading(true);
      const { data, error } = await supabase
        .from('user_stats')
        .select('user_id, diagnostic_points, research_credits, games_played, games_won, max_streak, last_played_date, updated_at')
        .order('updated_at', { ascending: false });
      if (error) setError(error.message);
      else setRows((data as Row[]) ?? []);

      // Signups over time come from the optional `profiles` table (created_at).
      const prof = await supabase.from('profiles').select('created_at');
      if (!prof.error && prof.data) {
        setSignups(bucketByDay(prof.data.map((p: { created_at: string }) => p.created_at)));
      }
      setLoading(false);
    })();
  }, []);

  const sum = (k: keyof Row) => rows.reduce((n, r) => n + (Number(r[k]) || 0), 0);
  const today = new Date().toDateString();
  const activeToday = rows.filter((r) => r.last_played_date === today).length;

  const metrics = [
    { label: 'Total Accounts', value: isSupabaseConfigured ? rows.length : '—' },
    { label: 'Active Today', value: isSupabaseConfigured ? activeToday : '—' },
    { label: 'Diagnostic Points Awarded', value: isSupabaseConfigured ? sum('diagnostic_points') : '—' },
    { label: 'Research Credits Awarded', value: isSupabaseConfigured ? sum('research_credits') : '—' },
    { label: 'Games Played', value: isSupabaseConfigured ? sum('games_played') : '—' },
    { label: 'Games Won', value: isSupabaseConfigured ? sum('games_won') : '—' },
  ];

  return (
    <div className="max-w-5xl mx-auto p-4 py-10 md:py-14">
      <div className="flex items-center justify-between mb-8">
        <div>
          <p className="text-sm font-black uppercase tracking-[0.2em]" style={{ color: GOLD }}>Admin</p>
          <h1 className={`text-4xl font-black tracking-tighter ${t.title}`}>MediCAT Console</h1>
        </div>
        <button onClick={onBack} className={`text-sm font-bold underline underline-offset-4 ${t.accentText} hover:opacity-80`}>
          ← Back
        </button>
      </div>

      {/* Connection status banner */}
      {!isSupabaseConfigured ? (
        <div className={`mb-8 rounded-2xl p-6 border-2 border-dashed ${t.boxLight}`} style={{ borderColor: `${GOLD}66` }}>
          <p className={`font-bold ${t.title}`}>⚠️ Backend not connected</p>
          <p className={`text-sm mt-1 ${t.text}`}>
            Cross-user data (who signed up, totals across players) lives in the cloud database.
            Complete <strong>SUPABASE_SETUP.md</strong> and add the admin read policy below, and these
            tiles fill with live numbers. Until then they show placeholders.
          </p>
        </div>
      ) : error ? (
        <div className={`mb-8 rounded-2xl p-6 ${t.boxLight}`}>
          <p className="font-bold text-red-600">Couldn't load stats</p>
          <p className={`text-sm mt-1 ${t.text}`}>{error} — you likely need the admin read policy (see below).</p>
        </div>
      ) : loading ? (
        <p className={`mb-8 ${t.text}`}>Loading…</p>
      ) : null}

      {/* Metric tiles */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-10">
        {metrics.map((m) => (
          <div key={m.label} className={`rounded-2xl p-6 shadow-xl ${t.boxDark}`}>
            <div className="text-4xl font-black" style={{ color: GOLD }}>{m.value}</div>
            <div className={`text-xs uppercase tracking-widest mt-2 ${t.boxDarkText}`}>{m.label}</div>
          </div>
        ))}
      </div>

      {/* Signups over time */}
      <div className={`rounded-[2rem] p-6 md:p-8 shadow-xl mb-8 ${t.boxLight}`}>
        <h3 className={`text-xl font-black ${t.title}`}>New Signups</h3>
        <p className={`text-xs uppercase tracking-widest mb-6 ${t.headline}`}>Last {DAYS} days</p>
        <SignupsChart t={t} data={signups} live={isSupabaseConfigured} />
      </div>

      {/* Accounts table (rendered below the chart) */}
      <div className={`rounded-[2rem] p-6 md:p-8 shadow-xl ${t.boxLight}`}>
        <h3 className={`text-xl font-black mb-4 ${t.title}`}>Accounts</h3>
        {isSupabaseConfigured && rows.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className={`text-left uppercase tracking-widest text-xs ${t.headline}`}>
                  <th className="py-2 pr-4">User</th>
                  <th className="py-2 pr-4">Points</th>
                  <th className="py-2 pr-4">Credits</th>
                  <th className="py-2 pr-4">Played</th>
                  <th className="py-2 pr-4">Best Streak</th>
                  <th className="py-2">Last Active</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((r) => (
                  <tr key={r.user_id} className={`border-t border-black/10 ${t.text}`}>
                    <td className="py-2 pr-4 font-mono text-xs">{r.user_id.slice(0, 8)}…</td>
                    <td className="py-2 pr-4">{r.diagnostic_points}</td>
                    <td className="py-2 pr-4">{r.research_credits}</td>
                    <td className="py-2 pr-4">{r.games_played}</td>
                    <td className="py-2 pr-4">{r.max_streak}</td>
                    <td className="py-2">{r.last_played_date ?? '—'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className={`text-sm ${t.text} opacity-70`}>
            Per-account rows will list here once Supabase is connected and players sign up.
            (Emails and signup dates need a small <code>profiles</code> table — see setup notes.)
          </p>
        )}
      </div>
    </div>
  );
}

// ── Signups-over-time bar chart (single series, Clinical Gold) ─────────────
function SignupsChart({ t, data, live }: { t: Theme; data: { label: string; count: number }[]; live: boolean }) {
  const total = data.reduce((n, d) => n + d.count, 0);

  if (!live || data.length === 0 || total === 0) {
    return (
      <div className={`h-40 rounded-2xl border-2 border-dashed flex items-center justify-center ${t.boxDark}`} style={{ borderColor: `${GOLD}66` }}>
        <span className={`text-sm ${t.boxDarkText}`}>
          {live ? 'No signups in the last two weeks yet.' : 'Connect Supabase to chart signups over time.'}
        </span>
      </div>
    );
  }

  const W = 560, H = 180, padT = 22, padB = 26, padL = 8, padR = 8;
  const n = data.length;
  const plotH = H - padT - padB;
  const innerW = W - padL - padR;
  const slot = innerW / n;
  const barW = slot - 2; // 2px surface gap between bars
  const max = Math.max(1, ...data.map((d) => d.count));
  const baseline = padT + plotH;

  // Bar path with only the top corners rounded, anchored to the baseline.
  const bar = (x: number, y: number, w: number, h: number, r = 4) => {
    const rr = Math.min(r, w / 2, h);
    return `M${x},${y + h} L${x},${y + rr} Q${x},${y} ${x + rr},${y} L${x + w - rr},${y} Q${x + w},${y} ${x + w},${y + rr} L${x + w},${y + h} Z`;
  };

  return (
    <div>
      <p className={`mb-3 text-sm font-semibold ${t.text}`}>
        <span className="text-2xl font-black" style={{ color: GOLD }}>{total}</span> in the last {data.length} days
      </p>
      <svg viewBox={`0 0 ${W} ${H}`} width="100%" height="auto" role="img" aria-label={`New signups per day, ${total} total`}>
        {/* baseline */}
        <line x1={padL} y1={baseline} x2={W - padR} y2={baseline} stroke="currentColor" strokeOpacity={0.15} className={t.text} strokeWidth={1} />
        {data.map((d, i) => {
          const h = (d.count / max) * plotH;
          const x = padL + i * slot + 1;
          const y = baseline - h;
          const showLabel = i % 3 === 0 || i === n - 1;
          return (
            <g key={i}>
              <rect x={padL + i * slot} y={padT} width={slot} height={plotH} fill="transparent">
                <title>{d.label}: {d.count} signup{d.count === 1 ? '' : 's'}</title>
              </rect>
              {d.count > 0 && <path d={bar(x, y, barW, h)} fill={GOLD} pointerEvents="none" />}
              {showLabel && (
                <text x={x + barW / 2} y={H - 8} textAnchor="middle" fontSize={10} fill="currentColor" fillOpacity={0.55} className={t.text} pointerEvents="none">
                  {d.label}
                </text>
              )}
            </g>
          );
        })}
      </svg>
    </div>
  );
}
