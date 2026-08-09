import { useState } from 'react';
import { useStatsContext } from '../context/StatsContext';
import { isSupabaseConfigured } from '../lib/supabase';

interface Theme {
  boxDark: string; boxDarkText: string; boxDarkAccent: string;
  boxLight: string; title: string; headline: string; text: string; accentText: string;
}

interface Props {
  t: Theme;
  displayName: string;
  onBack: () => void;
  onSignedOut: () => void;
}

const GOLD = '#D4AF37';

export default function AccountPage({ t, displayName, onBack, onSignedOut }: Props) {
  const { stats, email, isAccount, signOut, setAccountMode, updatePassword } = useStatsContext();

  const [newPw, setNewPw] = useState('');
  const [pwBusy, setPwBusy] = useState(false);
  const [pwMsg, setPwMsg] = useState<{ ok: boolean; text: string } | null>(null);

  const winRate = stats.gamesPlayed > 0 ? Math.round((stats.gamesWon / stats.gamesPlayed) * 100) : 0;

  const statTiles = [
    { label: 'Diagnostic Points', value: stats.diagnosticPoints, cat: true },
    { label: 'Research Credits', value: stats.researchCredits, cat: false },
    { label: 'Games Played', value: stats.gamesPlayed, cat: false },
    { label: 'Win Rate', value: `${winRate}%`, cat: false },
    { label: 'Current Streak', value: stats.currentStreak, cat: false },
    { label: 'Best Streak', value: stats.maxStreak, cat: false },
  ];

  const changePassword = async () => {
    if (newPw.length < 6) { setPwMsg({ ok: false, text: 'Password must be at least 6 characters.' }); return; }
    setPwBusy(true); setPwMsg(null);
    const { error } = await updatePassword(newPw);
    setPwBusy(false);
    if (error) setPwMsg({ ok: false, text: error });
    else { setPwMsg({ ok: true, text: 'Password updated.' }); setNewPw(''); }
  };

  const doSignOut = async () => {
    await signOut();
    setAccountMode(false);
    onSignedOut();
  };

  return (
    <div className="max-w-3xl mx-auto p-4 py-10 md:py-14">
      <div className="flex items-center justify-between mb-8">
        <div>
          <p className="text-sm font-black uppercase tracking-[0.2em]" style={{ color: GOLD }}>My Account</p>
          <h1 className={`text-4xl font-black tracking-tighter ${t.title}`}>{displayName || 'Your Pager'}</h1>
          {email && <p className={`mt-1 text-sm ${t.text} opacity-70`}>{email}</p>}
        </div>
        <button onClick={onBack} className={`text-sm font-bold underline underline-offset-4 ${t.accentText} hover:opacity-80`}>← Back</button>
      </div>

      {/* Stats */}
      <div className={`rounded-[2rem] p-6 md:p-8 shadow-xl mb-6 ${t.boxLight}`}>
        <h3 className={`text-xl font-black mb-5 ${t.title}`}>Clinical Record</h3>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {statTiles.map((s) => (
            <div key={s.label} className={`rounded-2xl p-5 text-center ${t.boxDark}`}>
              <div className="flex items-center justify-center gap-1.5">
                {s.cat && <img src="/dr-lucas.png" alt="" className="h-5 w-5 rounded-full object-cover" />}
                <span className="text-3xl font-black" style={{ color: GOLD }}>{s.value}</span>
              </div>
              <div className={`text-xs uppercase tracking-widest mt-1 ${t.boxDarkText}`}>{s.label}</div>
            </div>
          ))}
        </div>
        {!isAccount && (
          <p className={`mt-4 text-xs ${t.text} opacity-70`}>Playing as guest — these stats live only in this browser.</p>
        )}
      </div>

      {/* Password */}
      <div className={`rounded-[2rem] p-6 md:p-8 shadow-xl mb-6 ${t.boxLight}`}>
        <h3 className={`text-xl font-black mb-4 ${t.title}`}>Password</h3>
        {isSupabaseConfigured && isAccount ? (
          <div className="flex flex-col sm:flex-row gap-3 items-start">
            <input
              type="password"
              value={newPw}
              onChange={(e) => setNewPw(e.target.value)}
              placeholder="New password"
              autoComplete="new-password"
              className="flex-1 w-full rounded-xl bg-white/60 backdrop-blur border-2 border-white/70 px-4 py-3 text-[#0C0D0E] focus:outline-none focus:border-[#D4AF37]"
            />
            <button onClick={changePassword} disabled={pwBusy || !newPw}
              className="rounded-full px-6 py-3 font-bold text-[#0C0D0E] disabled:opacity-40"
              style={{ backgroundColor: GOLD }}>
              {pwBusy ? 'Saving…' : 'Update'}
            </button>
          </div>
        ) : (
          <p className={`text-sm ${t.text} opacity-70`}>
            Password management is available once you're signed in to a cloud account.
          </p>
        )}
        {pwMsg && <p className={`mt-3 text-sm font-semibold ${pwMsg.ok ? 'text-emerald-600' : 'text-red-600'}`}>{pwMsg.text}</p>}
      </div>

      {/* Sign out */}
      <button onClick={doSignOut}
        className={`text-sm font-bold underline underline-offset-4 ${t.accentText} hover:opacity-80`}>
        Sign out
      </button>
    </div>
  );
}
