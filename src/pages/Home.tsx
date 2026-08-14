import { useState } from 'react';
import { useDaily } from '../hooks/useDaily';
import { formatDate } from '../utils/dateUtils';
import { formatDateLong, todayISO, categoryForDate } from '../data/schedule';
import { themeForMonth } from '../data/themes';
import NarrativeReport from '../components/NarrativeReport';
import Hub from '../components/Hub';
import AdminDashboard from '../components/AdminDashboard';
import AccountPage from '../components/AccountPage';
import OrganDiagram from '../components/OrganDiagram';
import Clipboard from '../components/Clipboard';
import { isAdminEmail } from '../lib/admin';
import { useGame } from '../hooks/useGame';
import { useStatsContext } from '../context/StatsContext';
import { isSupabaseConfigured } from '../lib/supabase';

// THEME ENGINE: Every month now has a dedicated color palette for every element.
// Month 4 (May) is perfectly mapped to your 10 custom Terracotta hex codes!
const monthlyThemes = [
  { bg: "from-indigo-300 via-slate-100 to-violet-300", boxDark: "bg-slate-900 border-slate-800", boxDarkText: "text-slate-300", boxDarkAccent: "text-indigo-400", boxLight: "bg-white/80 border-slate-200", title: "text-slate-900", headline: "text-indigo-700", text: "text-slate-700", accentText: "text-indigo-600", accentBg: "bg-indigo-600 hover:bg-indigo-500 text-white", accentBadge: "bg-indigo-500/10 text-indigo-700 border-indigo-500/20" },
  { bg: "from-rose-300 via-slate-100 to-red-300", boxDark: "bg-slate-900 border-slate-800", boxDarkText: "text-slate-300", boxDarkAccent: "text-rose-400", boxLight: "bg-white/80 border-slate-200", title: "text-slate-900", headline: "text-rose-700", text: "text-slate-700", accentText: "text-rose-600", accentBg: "bg-rose-600 hover:bg-rose-500 text-white", accentBadge: "bg-rose-500/10 text-rose-700 border-rose-500/20" },
  { bg: "from-emerald-300 via-slate-100 to-green-300", boxDark: "bg-slate-900 border-slate-800", boxDarkText: "text-slate-300", boxDarkAccent: "text-emerald-400", boxLight: "bg-white/80 border-slate-200", title: "text-slate-900", headline: "text-emerald-700", text: "text-slate-700", accentText: "text-emerald-600", accentBg: "bg-emerald-600 hover:bg-emerald-500 text-white", accentBadge: "bg-emerald-500/10 text-emerald-700 border-emerald-500/20" },
  { bg: "from-cyan-300 via-slate-100 to-teal-300", boxDark: "bg-slate-900 border-slate-800", boxDarkText: "text-slate-300", boxDarkAccent: "text-cyan-400", boxLight: "bg-white/80 border-slate-200", title: "text-slate-900", headline: "text-cyan-700", text: "text-slate-700", accentText: "text-cyan-600", accentBg: "bg-cyan-600 hover:bg-cyan-500 text-white", accentBadge: "bg-cyan-500/10 text-cyan-700 border-cyan-500/20" },
  
  // MAY (SKIN) - YOUR CUSTOM HEX CODES
  { 
    bg: "from-[#F0B09E] via-[#E6A57E] to-[#D27D56]", 
    boxDark: "bg-[#8B4021] border-[#B7410E]", 
    boxDarkText: "text-[#F0B09E]", 
    boxDarkAccent: "text-[#E6A57E]", 
    boxLight: "bg-[#ffffff]/90 border border-[#C07C66]", 
    title: "text-[#8B4021]", 
    headline: "text-[#9C4B3D]", 
    text: "text-[#B7410E]", 
    accentText: "text-[#E2725B]", 
    accentBg: "bg-[#E97451] hover:bg-[#E2725B] text-white", 
    accentBadge: "bg-[#F0B09E]/40 text-[#8B4021] border border-[#E2725B]/30" 
  },
  
  { bg: "from-red-300 via-slate-100 to-rose-400", boxDark: "bg-slate-900 border-slate-800", boxDarkText: "text-slate-300", boxDarkAccent: "text-red-400", boxLight: "bg-white/80 border-slate-200", title: "text-slate-900", headline: "text-red-700", text: "text-slate-700", accentText: "text-red-600", accentBg: "bg-red-600 hover:bg-red-500 text-white", accentBadge: "bg-red-500/10 text-red-700 border-red-500/20" },
  { bg: "from-slate-300 via-slate-100 to-stone-400", boxDark: "bg-slate-900 border-slate-800", boxDarkText: "text-slate-300", boxDarkAccent: "text-slate-400", boxLight: "bg-white/80 border-slate-200", title: "text-slate-900", headline: "text-slate-700", text: "text-slate-700", accentText: "text-slate-600", accentBg: "bg-slate-600 hover:bg-slate-500 text-white", accentBadge: "bg-slate-500/10 text-slate-700 border-slate-500/20" },
  { bg: "from-amber-300 via-slate-100 to-yellow-400", boxDark: "bg-slate-900 border-slate-800", boxDarkText: "text-slate-300", boxDarkAccent: "text-amber-400", boxLight: "bg-white/80 border-slate-200", title: "text-slate-900", headline: "text-amber-700", text: "text-slate-700", accentText: "text-amber-600", accentBg: "bg-amber-600 hover:bg-amber-500 text-white", accentBadge: "bg-amber-500/10 text-amber-700 border-amber-500/20" },
  { bg: "from-yellow-300 via-slate-100 to-amber-400", boxDark: "bg-slate-900 border-slate-800", boxDarkText: "text-slate-300", boxDarkAccent: "text-yellow-400", boxLight: "bg-white/80 border-slate-200", title: "text-slate-900", headline: "text-yellow-700", text: "text-slate-700", accentText: "text-yellow-600", accentBg: "bg-yellow-600 hover:bg-yellow-500 text-white", accentBadge: "bg-yellow-500/10 text-yellow-700 border-yellow-500/20" },
  { bg: "from-fuchsia-300 via-slate-100 to-purple-400", boxDark: "bg-slate-900 border-slate-800", boxDarkText: "text-slate-300", boxDarkAccent: "text-fuchsia-400", boxLight: "bg-white/80 border-slate-200", title: "text-slate-900", headline: "text-fuchsia-700", text: "text-slate-700", accentText: "text-fuchsia-600", accentBg: "bg-fuchsia-600 hover:bg-fuchsia-500 text-white", accentBadge: "bg-fuchsia-500/10 text-fuchsia-700 border-fuchsia-500/20" },
  { bg: "from-pink-300 via-slate-100 to-rose-300", boxDark: "bg-slate-900 border-slate-800", boxDarkText: "text-slate-300", boxDarkAccent: "text-pink-400", boxLight: "bg-white/80 border-slate-200", title: "text-slate-900", headline: "text-pink-700", text: "text-slate-700", accentText: "text-pink-600", accentBg: "bg-pink-600 hover:bg-pink-500 text-white", accentBadge: "bg-pink-500/10 text-pink-700 border-pink-500/20" },
  { bg: "from-amber-400 via-orange-200 to-orange-400", boxDark: "bg-slate-900 border-slate-800", boxDarkText: "text-slate-300", boxDarkAccent: "text-orange-400", boxLight: "bg-white/80 border-slate-200", title: "text-slate-900", headline: "text-orange-700", text: "text-slate-700", accentText: "text-orange-600", accentBg: "bg-orange-600 hover:bg-orange-500 text-white", accentBadge: "bg-orange-500/10 text-orange-700 border-orange-500/20" }
];

// Time-of-day greeting for the dashboard ("Good morning, Dr. Smith").
function greeting(): string {
  const h = new Date().getHours();
  if (h < 12) return 'Good morning';
  if (h < 18) return 'Good afternoon';
  return 'Good evening';
}

// Builds a "Doctor Balskus" title from the roster name or email. Uses the last
// name-ish token, strips any title the user already typed, and never doubles up.
function doctorTitle(displayName: string, email: string | null): string {
  let raw = (displayName || '').trim();
  if (!raw && email) raw = email.split('@')[0];
  raw = raw.replace(/^(dr\.?|doctor)\s+/i, '').trim();
  if (!raw) return 'Doctor';
  const surname = raw.split(/[\s._-]+/).filter(Boolean).pop() || raw;
  return `Doctor ${surname.charAt(0).toUpperCase()}${surname.slice(1)}`;
}

// Letter grade for the day, from points earned (diagnosis speed) plus a bonus
// for completing the research narrative.
function gradeInfo(points: number, max: number, narrativeDone: boolean) {
  const ratio = max > 0 ? points / max : 0;
  let letter: string;
  if (points === 0) letter = 'F';
  else if (points === max) letter = narrativeDone ? 'A+' : 'A';
  else if (ratio >= 0.75) letter = 'A-';
  else if (ratio >= 0.6) letter = 'B';
  else if (ratio >= 0.4) letter = 'C';
  else letter = 'D';

  const blurb =
    letter.startsWith('A') ? 'Outstanding clinical instincts.' :
    letter === 'B' ? 'Solid diagnostic work.' :
    letter === 'C' ? 'You got there — keep sharpening those instincts.' :
    letter === 'D' ? 'A tough case. Every attending has been here.' :
    'Case closed. Review the narrative and try again tomorrow.';

  return { letter, blurb };
}

export default function Home() {
  const [screen, setScreen] = useState<'landing' | 'signup' | 'guest' | 'onboarding' | 'dashboard' | 'diagnosle' | 'wellness' | 'narrative' | 'grade' | 'hub' | 'admin' | 'account'>('landing');
  const { stats, isAccount, isAdmin, email, signUp, signIn, signOut, setAccountMode, setAdminMode, resetPassword } = useStatsContext();
  const { daily, loading: dailyLoading, notAuthored } = useDaily();
  const today = new Date();

  const [narrativeDone, setNarrativeDone] = useState(false);

  // The active month index — driven by the loaded day (so a ?date= preview
  // themes correctly), falling back to the real calendar month while loading.
  const activeMonth = daily ? parseInt(daily.dateKey.slice(5, 7), 10) - 1 : today.getMonth();

  // Grab the specific theme for this active month
  const t = monthlyThemes[activeMonth];

  // Date-derived briefing context (works even before any month is authored).
  const activeISO = daily?.dateKey ?? todayISO();
  const activeCategory = categoryForDate(activeISO);
  const activeTheme = daily ? { name: daily.themeName, emoji: daily.themeEmoji } : themeForMonth(activeMonth);
  const activeDate = new Date(`${activeISO}T00:00:00Z`);
  const activeMonthName = activeDate.toLocaleDateString('en-US', { month: 'long', timeZone: 'UTC' });
  const activeWeekday = activeDate.toLocaleDateString('en-US', { weekday: 'long', timeZone: 'UTC' });

  // Auth form state — "Create My Pager" (sign up / log in) + guest nickname.
  const [authMode, setAuthMode] = useState<'signup' | 'login'>('signup');
  const [rosterName, setRosterName] = useState('');
  const [authEmail, setAuthEmail] = useState('');
  const [authPassword, setAuthPassword] = useState('');
  const [nickname, setNickname] = useState('');
  const [authError, setAuthError] = useState<string | null>(null);
  const [authBusy, setAuthBusy] = useState(false);
  const [displayName, setDisplayName] = useState<string>(() => localStorage.getItem('medicat_name') ?? '');
  const doctorName = doctorTitle(displayName, email); // e.g. "Doctor Balskus"

  // "Create My Pager" — real Supabase account when configured, otherwise a
  // local profile (name kept in localStorage) so the shell works pre-backend.
  const submitPager = async () => {
    setAuthError(null);
    const name = rosterName.trim();
    if (isSupabaseConfigured) {
      setAuthBusy(true);
      const { error } = authMode === 'signup'
        ? await signUp(authEmail.trim(), authPassword, name)
        : await signIn(authEmail.trim(), authPassword);
      setAuthBusy(false);
      if (error) { setAuthError(error); return; }
    }
    if (authMode === 'signup' && name) {
      localStorage.setItem('medicat_name', name);
      setDisplayName(name);
    }
    setAccountMode(true); // signed up / logged in — no longer a guest
    setAdminMode(isAdminEmail(authEmail)); // grant admin UI if allowlisted
    setAuthPassword('');
    setScreen('onboarding');
  };

  // "Shadow For the Day" — guest, nickname optional, nothing persisted server-side.
  const startAsGuest = () => {
    const nick = nickname.trim();
    if (nick) { localStorage.setItem('medicat_name', nick); setDisplayName(nick); }
    setAccountMode(false); // explicitly a guest
    setAdminMode(false);
    setScreen('onboarding');
  };

  const isWellness = daily?.gameType === 'wellness';

  const [searchInput, setSearchInput] = useState('');
  const { phase, guesses: guessResults, solved, wordBankCompleted, pointsEarned, submitGuess, completeWordBank } = useGame(
    daily?.name ?? null,
    daily?.hintCount ?? 5,
    daily?.gameType ?? 'diagnose',
    daily?.accepts ?? []
  );

  const dailyPool = daily?.pool ?? [];
  const filteredDiseases = searchInput.length > 1
    ? dailyPool.filter((d) => d.toLowerCase().includes(searchInput.toLowerCase()))
    : [];

  const handleGuess = (guess: string) => {
    submitGuess(guess);
    setSearchInput('');
  };

  return (
    <div className={`min-h-screen bg-gradient-to-br ${t.bg} font-sans selection:bg-black/10 transition-all duration-1000`}>
      
      {screen === 'landing' && (
        <div className="relative min-h-screen w-full overflow-hidden bg-[#F9F7F2]">
          {/* subtle monthly accent wash */}
          <div className={`pointer-events-none absolute inset-0 z-0 ${t.accentBg} opacity-[0.06]`} aria-hidden="true" />

          {/* hero */}
          <main className="relative z-10 mx-auto flex min-h-screen max-w-2xl flex-col items-center justify-center px-6 py-16 text-center">
            <div className={`mb-8 h-40 w-40 overflow-hidden rounded-full ring-4 ${t.boxDark} shadow-lg`}>
              <img src="/dr-lucas.png" alt="Dr. Lucas" className="h-full w-full object-cover" />
            </div>

            <h1 className={`font-serif text-6xl font-bold tracking-tight md:text-7xl ${t.title}`}>
              MediCAT.
            </h1>

            <p className={`mt-5 max-w-xl text-xl leading-relaxed md:text-2xl ${t.text} opacity-80`}>
              Your Daily Clinical Rotation.<br />
              Test your knowledge, solve diagnostic puzzles, and build your expertise.
            </p>

            <div className="mt-10 flex w-full flex-col items-center justify-center gap-4 sm:flex-row">
              <button type="button" onClick={() => { setAuthMode('signup'); setAuthError(null); setScreen('signup'); }}
                className={`w-full rounded-2xl px-8 py-4 text-lg font-bold shadow-sm transition-all duration-150 hover:opacity-90 hover:shadow-md sm:w-auto ${t.accentBg}`}>
                Create My Pager
                <span className="block text-sm font-semibold opacity-80">(Sign Up)</span>
              </button>
              <button type="button" onClick={() => setScreen('guest')}
                className={`w-full rounded-2xl px-8 py-4 text-lg font-bold shadow-sm transition-all duration-150 hover:opacity-90 hover:shadow-md sm:w-auto ${t.boxDark} ${t.boxDarkText}`}>
                Shadow For the Day
                <span className="block text-sm font-semibold opacity-80">(Guest)</span>
              </button>
            </div>

            <p className={`mt-6 text-base ${t.text} opacity-80`}>
              Already have a pager?{' '}
              <button type="button" onClick={() => { setAuthMode('login'); setAuthError(null); setScreen('signup'); }}
                className="font-bold underline underline-offset-4 text-[#B8942A] hover:opacity-80">
                Log in
              </button>
            </p>
          </main>
        </div>
      )}

      {screen === 'onboarding' && (
        <div className="max-w-3xl mx-auto p-4 py-12 md:py-16">
          {/* Clipboard */}
          <div className="relative mx-auto max-w-2xl pt-6">
            {/* Metal clip */}
            <div className="absolute -top-1 left-1/2 z-20 -translate-x-1/2">
              <div className="h-6 w-24 rounded-t-lg bg-gradient-to-b from-slate-200 to-slate-400 border border-slate-500/60 shadow-md" />
              <div className="mx-auto h-4 w-12 -mt-1 rounded-b-md bg-gradient-to-b from-slate-400 to-slate-500 shadow-inner ring-1 ring-slate-600/40" />
            </div>

            {/* Wooden board */}
            <div className="rounded-[2rem] bg-gradient-to-b from-amber-700 to-amber-900 p-3 shadow-2xl ring-1 ring-amber-950/40">
              {/* Paper sheet */}
              <div className="rounded-[1.5rem] bg-[#FCFBF6] px-8 pt-14 pb-10 shadow-inner md:px-12">
                <h2 className="text-center text-4xl font-black tracking-tight text-slate-800">Orientation</h2>
                <p className="mt-2 text-center text-lg font-light text-slate-500">Welcome to the team. Here is your syllabus.</p>

                <div className={`mx-auto mt-6 mb-8 h-1 w-20 rounded-full ${t.accentBg}`} />

                <h3 className={`mb-5 text-xl font-black ${t.accentText}`}>The Daily Case Loop</h3>
                <ul className="space-y-4 text-base font-medium text-slate-700 md:text-lg">
                  <li className="flex items-baseline gap-3 border-b border-dashed border-slate-200 pb-4">
                    <span className="w-36 shrink-0 whitespace-nowrap font-bold text-slate-900">📋 Patient File:</span>
                    <span className="flex-1">You will open the app to a new patient file with 3 cryptic symptoms.</span>
                  </li>
                  <li className="flex items-baseline gap-3 border-b border-dashed border-slate-200 pb-4">
                    <span className="w-36 shrink-0 whitespace-nowrap font-bold text-slate-900">🗓️ Context:</span>
                    <span className="flex-1">You will know the disease category based on the current month and day of the week.</span>
                  </li>
                  <li className="flex items-baseline gap-3 border-b border-dashed border-slate-200 pb-4">
                    <span className="w-36 shrink-0 whitespace-nowrap font-bold text-slate-900">🎯 Goal:</span>
                    <span className="flex-1">Guess the "Ailment of the Day" within 5 attempts.</span>
                  </li>
                  <li className="flex items-baseline gap-3 pb-2">
                    <span className="w-36 shrink-0 whitespace-nowrap font-bold text-slate-900">🏆 Reward:</span>
                    <span className="flex-1">Earn "Diagnostic Points" and unlock your post-diagnosis narrative report.</span>
                  </li>
                </ul>

                <button onClick={() => setScreen('dashboard')} className={`mt-10 w-full rounded-full px-10 py-5 font-bold shadow-lg transition-all duration-300 hover:-translate-y-0.5 ${t.accentBg}`}>
                  Acknowledge & Begin Rotation →
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {screen === 'dashboard' && (
        <div className="max-w-6xl mx-auto p-4 py-10 md:py-16">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 px-2">
            <div>
              {(displayName || isAccount) && (
                <p className={`text-sm font-bold uppercase tracking-widest mb-2 ${t.headline}`}>
                  {greeting()}, {doctorName}
                </p>
              )}
              <h1 className={`text-5xl font-black tracking-tighter ${t.title}`}>Today's Briefing</h1>
              <p className={`font-semibold mt-3 text-lg ${t.headline}`}>{daily ? formatDateLong(daily.dateKey) : formatDate(today)}</p>
            </div>
            <div className="mt-4 md:mt-0 flex items-center gap-3">
              <div className={`px-6 py-3 backdrop-blur-md rounded-full shadow-sm flex items-center gap-2 ${t.boxLight}`}>
                <img src="/dr-lucas.png" alt="Diagnostic Points" className="h-6 w-6 rounded-full object-cover ring-2 ring-[#D4AF37]/60" />
                <span className={`text-lg font-black ${t.title}`}>{stats.diagnosticPoints}</span>
                <span className={`text-xs font-bold uppercase tracking-widest ${t.text}`}>
                  {isAccount ? 'Points' : 'Guest'}
                </span>
              </div>
              <div className={`px-6 py-3 backdrop-blur-md rounded-full shadow-sm ${t.boxLight}`}>
                <span className={`text-sm font-bold uppercase tracking-widest mr-3 ${t.text}`}>Active Rotation</span>
                <span className={`text-lg font-black ${t.title}`}>{daily?.themeName ?? 'Daily Rotation'}</span>
              </div>
            </div>
          </div>

          {/* Account strip */}
          <div className="flex items-center justify-end gap-3 -mt-8 mb-8 px-2">
            {isAccount ? (
              <>
                <span className={`text-sm font-semibold ${t.text} opacity-80`}>Signed in as {email ?? (displayName || 'Doctor')}</span>
                <button onClick={() => setScreen('account')}
                  className={`text-sm font-bold underline underline-offset-4 ${t.accentText} hover:opacity-80`}>
                  My Account
                </button>
                {isAdmin && (
                  <button onClick={() => setScreen('admin')}
                    className="text-sm font-black underline underline-offset-4 hover:opacity-80" style={{ color: '#B8942A' }}>
                    ⚙ Admin
                  </button>
                )}
                <button onClick={() => { signOut(); setAccountMode(false); setAdminMode(false); setScreen('landing'); }}
                  className={`text-sm font-bold underline underline-offset-4 ${t.accentText} hover:opacity-80`}>
                  Sign out
                </button>
              </>
            ) : (
              <button onClick={() => { setAuthMode('signup'); setAuthError(null); setScreen('signup'); }}
                className={`text-sm font-bold underline underline-offset-4 ${t.accentText} hover:opacity-80`}>
                Playing as guest — create a pager to save your progress
              </button>
            )}
          </div>

          {/* Briefing template — the rules of today's case, derived from the date */}
          <div className={`mb-8 rounded-[2rem] p-8 backdrop-blur-md shadow-xl border-2 border-[#D4AF37]/50 ${t.boxLight}`}>
            <div className="flex items-center gap-2 mb-4">
              <span className="text-xl">📋</span>
              <span className="text-xs font-black uppercase tracking-[0.2em] text-[#B8942A]">Today's Assignment</span>
            </div>
            <p className={`text-xl md:text-2xl font-light leading-relaxed ${t.text}`}>
              This month is <strong className={t.title}>{activeMonthName}</strong>, so the rotation focuses on{' '}
              <strong className={t.title}>{activeTheme.emoji} {activeTheme.name}</strong>. Today is{' '}
              <strong className={t.title}>{activeWeekday}</strong>, so today's case falls under the{' '}
              <span className="font-black text-[#B8942A]">{activeCategory}</span> class.
            </p>
            <p className={`mt-4 text-sm font-semibold uppercase tracking-widest ${t.headline}`}>
              Your diagnosis has to fit both of these categories. ⚕️
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-8">
              <div className={`backdrop-blur-md p-10 rounded-[2.5rem] shadow-xl ${t.boxLight}`}>
                <div className={`inline-block px-4 py-1.5 mb-6 rounded-full text-sm font-bold uppercase tracking-wider ${t.boxDark} text-white`}>
                  Active Department
                </div>
                <h2 className={`text-3xl font-bold mb-4 ${t.title}`}>{activeTheme.emoji} {activeTheme.name}</h2>
                <p className={`text-lg leading-relaxed font-light ${t.text}`}>
                  Welcome to this month's clinical rotation. Review the primary pathology concepts
                  associated with this system to prepare for your diagnostic rounds.
                </p>
              </div>

              {/* Squishy organ diagram (falls back to a placeholder until added) */}
              <OrganDiagram
                key={themeForMonth(activeMonth).image}
                src={themeForMonth(activeMonth).image}
                emoji={activeTheme.emoji}
                name={activeTheme.name}
                t={t}
              />
            </div>

            <div className="h-full">
              <div className={`h-full p-10 rounded-[2.5rem] shadow-2xl relative overflow-hidden flex flex-col justify-center ${t.boxDark}`}>
                <div className="relative z-10">
                  <div className={`w-16 h-16 rounded-3xl flex items-center justify-center mb-8 ${t.accentBadge}`}>
                    <span className="text-3xl">⚕️</span>
                  </div>
                  <h3 className="text-3xl font-bold text-white mb-4 leading-tight">
                    {isWellness ? <>Today is a<br/>wellness day.</> : <>Ready to see<br/>your patient?</>}
                  </h3>
                  <p className={`text-lg mb-10 font-light leading-relaxed ${t.boxDarkText}`}>
                    {isWellness
                      ? 'No guessing today — read the key facts, then complete the report to earn your points and research credits.'
                      : "You have 5 attempts to diagnose today's case. Successfully solving the puzzle will unlock your post-diagnosis research narrative."}
                  </p>

                  <button onClick={() => setScreen(isWellness ? 'wellness' : 'diagnosle')} className={`w-full py-5 font-black text-lg rounded-full shadow-lg transition-all duration-300 transform hover:-translate-y-1 flex items-center justify-center gap-3 ${t.accentBg}`}>
                    {isWellness ? 'Open Wellness Report' : 'Open Daily Case'}
                    <span className="text-2xl leading-none transition-transform group-hover:translate-x-1">→</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {screen === 'narrative' && daily?.hasContent && (
        <div className="max-w-2xl mx-auto p-4 py-12 animate-[fadeIn_0.5s_ease-out]">
          <NarrativeReport
            daily={{
              symptoms: daily.symptoms,
              narrative: daily.narrative!,
              blanks: daily.blanks!,
              wordBank: daily.wordBank!,
            }}
            t={t}
            onComplete={() => { completeWordBank(); setNarrativeDone(true); setScreen('grade'); }}
          />
        </div>
      )}

      {screen === 'diagnosle' && (
        <div className="max-w-2xl mx-auto p-4 py-12 animate-[fadeIn_0.5s_ease-out]">
          <div className={`rounded-[2.5rem] shadow-2xl overflow-hidden relative ${t.boxDark}`}>
            
            <div className="bg-black/20 px-8 py-6 border-b border-black/20 flex justify-between items-center">
              <div>
                <div className={`font-bold tracking-widest text-xs uppercase mb-1 ${t.boxDarkAccent}`}>Active Case File</div>
                <h2 className="text-2xl font-black text-white">Patient Presentation</h2>
              </div>
              <div className={`font-mono text-sm px-3 py-1 rounded-full bg-black/20 ${t.boxDarkText}`}>
                Attempt {guessResults.length}/{daily?.hintCount ?? 5}
              </div>
            </div>

            <div className="p-8 md:p-10">
              
              <div className="space-y-4 mb-10">
                <h3 className={`text-sm font-bold uppercase tracking-widest ${t.boxDarkAccent}`}>Chart Notes:</h3>
                <ul className="space-y-4 bg-black/20 p-6 rounded-2xl border border-black/10">
                  {daily?.symptoms?.map((symp, i) => (
                    <li key={i} className="flex items-start gap-4 text-lg text-white/90 font-light leading-relaxed">
                      <span className={`font-black mt-1 ${t.boxDarkAccent}`}>{i + 1}.</span> {symp}
                    </li>
                  )) || (
                    <li className="text-white/50 italic">
                      {dailyLoading
                        ? 'Loading today’s case file…'
                        : notAuthored
                          ? 'No case is scheduled for today yet. Check back soon.'
                          : 'Waiting for attending physician notes...'}
                    </li>
                  )}
                </ul>
              </div>

              {/* Submitted guesses only — no empty Wordle placeholders */}
              {guessResults.length > 0 && (
                <div className="space-y-3 mb-8">
                  {guessResults.map((result, i) => (
                    <div key={i} className={`h-14 w-full rounded-2xl flex items-center gap-3 px-6 font-bold text-lg transition-all duration-500 ${
                      result.correct
                        ? 'bg-emerald-500/20 border-2 border-emerald-400 text-emerald-300 shadow-lg'
                        : 'bg-red-950/30 border-2 border-red-900/50 text-red-400/80'
                    }`}>
                      <span>{result.correct ? '✓' : '✗'}</span>
                      {result.guess}
                    </div>
                  ))}
                </div>
              )}

              {phase === 'guessing' && (
                <p className={`mb-3 text-sm font-semibold ${t.boxDarkText}`}>
                  {(daily?.hintCount ?? 5) - guessResults.length} attempt{(daily?.hintCount ?? 5) - guessResults.length === 1 ? '' : 's'} left — start typing to search the database.
                </p>
              )}

              {phase === 'guessing' ? (
                <div className="relative">
                  <input
                    type="text"
                    value={searchInput}
                    onChange={(e) => setSearchInput(e.target.value)}
                    placeholder="Search database for diagnosis..."
                    className="w-full bg-black/20 border-2 border-black/30 rounded-2xl px-6 py-5 text-white placeholder-white/40 focus:outline-none focus:border-white/30 transition-all text-lg font-medium shadow-inner"
                  />
                  
                  {filteredDiseases.length > 0 && (
                    <div className={`absolute bottom-full left-0 w-full mb-2 max-h-56 overflow-y-auto border border-black/30 rounded-2xl shadow-2xl z-50 ${t.boxDark}`}>
                      {filteredDiseases.map(d => (
                        <button
                          key={d}
                          onClick={() => handleGuess(d)}
                          className="w-full text-left px-6 py-4 text-white/90 hover:bg-white/20 font-bold transition-colors border-b border-black/20 last:border-0"
                        >
                          {d}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                
                <div className="text-center p-8 bg-black/20 rounded-2xl border border-black/10 shadow-inner">
                  <h3 className="text-2xl font-black text-white mb-3">
                    {solved ? 'Diagnosis Confirmed.' : 'Patient File Closed.'}
                  </h3>
                  <p className={`mb-6 ${t.boxDarkText}`}>
                    {solved ? 'Excellent work. The patient is awaiting your research narrative.' : `The correct diagnosis was ${daily?.name}.`}
                  </p>

                  {solved && (
                    <div className="mb-6 flex flex-col items-center gap-1">
                      <div className="inline-flex items-center gap-2 rounded-2xl bg-emerald-500/15 border border-emerald-400/40 px-6 py-3">
                        <span className="text-3xl font-black text-emerald-300">+{pointsEarned}</span>
                        <span className="text-sm font-bold uppercase tracking-widest text-emerald-300/80">
                          Point{pointsEarned === 1 ? '' : 's'} Today
                        </span>
                      </div>
                      <p className={`text-xs italic ${t.boxDarkText}`}>
                        {isAccount
                          ? 'Banked to your lifetime Diagnostic Points.'
                          : 'Sign up to bank your points and build a streak.'}
                      </p>
                    </div>
                  )}

                  {daily?.hasContent ? (
                    <button
                      onClick={() => setScreen('narrative')}
                      className={`w-full md:w-auto px-8 py-4 font-bold rounded-full transition-all shadow-lg ${t.accentBg}`}
                    >
                      Proceed to Narrative Report →
                    </button>
                  ) : (
                    <button
                      onClick={() => { setNarrativeDone(false); setScreen('grade'); }}
                      className={`w-full md:w-auto px-8 py-4 font-bold rounded-full transition-all shadow-lg ${t.accentBg}`}
                    >
                      See Your Grade →
                    </button>
                  )}

                  <div className="mt-4">
                    <button
                      onClick={() => setScreen('hub')}
                      className={`text-sm font-bold underline underline-offset-4 ${t.boxDarkAccent} hover:opacity-80`}
                    >
                      Proceed to the Waiting Room →
                    </button>
                  </div>
                </div>
              )}

            </div>
          </div>
        </div>
      )}

      {/* Wellness screen — no guessing; key facts + report, opened directly */}
      {screen === 'wellness' && (
        <div className="max-w-2xl mx-auto p-4 py-12 animate-[fadeIn_0.5s_ease-out] space-y-6">
          <div className={`rounded-[2.5rem] shadow-2xl overflow-hidden ${t.boxDark}`}>
            <div className="bg-black/20 px-8 py-6 border-b border-black/20">
              <div className={`font-bold tracking-widest text-xs uppercase mb-1 ${t.boxDarkAccent}`}>
                Wellness & Research
              </div>
              <h2 className="text-2xl font-black text-white">{daily?.name}</h2>
            </div>
            <div className="p-8 md:p-10">
              <h3 className={`text-sm font-bold uppercase tracking-widest mb-4 ${t.boxDarkAccent}`}>Key Facts:</h3>
              <ul className="space-y-4 bg-black/20 p-6 rounded-2xl border border-black/10">
                {daily?.symptoms?.map((fact, i) => (
                  <li key={i} className="flex items-start gap-4 text-lg text-white/90 font-light leading-relaxed">
                    <span className={`font-black mt-1 ${t.boxDarkAccent}`}>{i + 1}.</span> {fact}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {daily?.hasContent && !wordBankCompleted ? (
            <NarrativeReport
              daily={{
                symptoms: daily.symptoms,
                narrative: daily.narrative!,
                blanks: daily.blanks!,
                wordBank: daily.wordBank!,
              }}
              t={t}
              onComplete={() => { completeWordBank(); setNarrativeDone(true); setScreen('grade'); }}
            />
          ) : (
            <div className={`rounded-[2.5rem] shadow-2xl p-8 text-center ${t.boxDark}`}>
              {wordBankCompleted ? (
                <>
                  <div className="text-4xl mb-3">✓</div>
                  <h3 className="text-xl font-black text-white mb-2">Report Complete</h3>
                  <p className={`text-sm mb-6 ${t.boxDarkText}`}>You've finished today's wellness report.</p>
                </>
              ) : (
                <p className={`text-sm italic mb-6 ${t.boxDarkText}`}>
                  Today's full wellness report is coming soon.
                </p>
              )}
              <button
                onClick={() => { setNarrativeDone(wordBankCompleted); setScreen(wordBankCompleted ? 'grade' : 'hub'); }}
                className={`w-full md:w-auto px-8 py-4 font-bold rounded-full transition-all shadow-lg ${t.accentBg}`}
              >
                {wordBankCompleted ? 'See Your Grade →' : 'Proceed to Home →'}
              </button>
            </div>
          )}
        </div>
      )}

      {/* Grade screen — shown after the narrative (or directly if no narrative) */}
      {screen === 'grade' && (() => {
        const max = daily?.hintCount ?? 5;
        const { letter, blurb } = gradeInfo(pointsEarned, max, narrativeDone);
        return (
          <div className="max-w-xl mx-auto p-4 py-14 animate-[fadeIn_0.5s_ease-out]">
            <div className={`rounded-[2.5rem] shadow-2xl overflow-hidden ${t.boxDark}`}>
              <div className="bg-black/20 px-8 py-6 border-b border-black/20 text-center">
                <div className={`text-xs font-bold tracking-widest uppercase ${t.boxDarkAccent}`}>{isWellness ? 'Wellness Complete' : "Today's Report Card"}</div>
                <h2 className="text-2xl font-black text-white mt-1">{daily?.name}</h2>
              </div>

              <div className="p-10 text-center">
                <div className={`mx-auto mb-4 flex h-32 w-32 items-center justify-center rounded-full border-4 ${
                  letter === 'F' ? 'border-red-400 text-red-300' : 'border-emerald-400 text-emerald-300'
                }`}>
                  <span className="text-6xl font-black">{letter}</span>
                </div>
                <p className="text-lg font-bold text-white">{blurb}</p>

                <div className="mt-8 grid grid-cols-2 gap-4">
                  <div className={`p-5 rounded-2xl bg-black/20`}>
                    <div className={`text-3xl font-black ${t.boxDarkAccent}`}>+{pointsEarned}</div>
                    <div className={`text-xs uppercase tracking-widest ${t.boxDarkText}`}>Points Today</div>
                  </div>
                  <div className={`p-5 rounded-2xl bg-black/20`}>
                    <div className={`text-3xl font-black ${t.boxDarkAccent}`}>{narrativeDone ? '✓' : '—'}</div>
                    <div className={`text-xs uppercase tracking-widest ${t.boxDarkText}`}>Narrative</div>
                  </div>
                </div>

                {daily?.trivia && (
                  <div className={`mt-6 p-5 rounded-2xl text-left ${t.accentBadge}`}>
                    <div className="text-xs font-bold uppercase tracking-widest mb-1">💡 Did You Know?</div>
                    <p className="text-sm">{daily.trivia}</p>
                  </div>
                )}

                <button
                  onClick={() => setScreen('hub')}
                  className={`mt-8 w-full py-4 font-black text-lg rounded-full shadow-lg transition-all hover:-translate-y-0.5 ${t.accentBg}`}
                >
                  Go to the Waiting Room →
                </button>
                <p className={`mt-3 text-xs ${t.boxDarkText}`}>The rest of the clinic is now unlocked.</p>
              </div>
            </div>
          </div>
        );
      })()}

      {/* Post-rounds hub — top nav + dashboard + content tabs */}
      {screen === 'hub' && (
        <Hub
          t={t}
          displayName={doctorName}
          month={activeMonth}
          topic={daily?.name ?? "Today's Case"}
          category={activeCategory}
          themeName={daily?.themeName ?? activeTheme.name}
          pointsEarned={pointsEarned}
          researchCredits={stats.researchCredits}
          onPlayToday={() => setScreen('dashboard')}
        />
      )}

      {/* Admin console — allowlisted accounts only */}
      {screen === 'admin' && isAdmin && (
        <AdminDashboard t={t} onBack={() => setScreen('dashboard')} />
      )}

      {/* My Account — stats + password */}
      {screen === 'account' && (
        <AccountPage
          t={t}
          displayName={displayName}
          onBack={() => setScreen('dashboard')}
          onSignedOut={() => setScreen('landing')}
        />
      )}

      {/* Create My Pager — sign up / log in, on a clipboard */}
      {screen === 'signup' && (
        <div className="min-h-screen flex items-center justify-center p-4 py-12">
          <div className="w-full">
            <Clipboard>
              <h2 className="text-center text-3xl font-black tracking-tight text-[#0C0D0E]">Create My Pager</h2>
              <p className="mx-auto mt-2 max-w-xs text-center text-sm font-medium text-[#0C0D0E]/60">
                Activate your credentials to track Diagnostic Points and save your clinical history.
              </p>
              <div className="mx-auto mt-5 mb-7 h-1 w-16 rounded-full bg-[#D4AF37]" />

              <div className="space-y-4">
                {authMode === 'signup' && (
                  <input
                    value={rosterName}
                    onChange={(e) => setRosterName(e.target.value)}
                    placeholder="Official Roster Name (e.g., Dr. Smith)"
                    autoComplete="name"
                    className="w-full rounded-xl bg-white/50 backdrop-blur border-2 border-white/70 px-5 py-3.5 text-[#0C0D0E] placeholder-[#0C0D0E]/40 shadow-sm focus:outline-none focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/30 transition-all"
                  />
                )}
                <input
                  type="email"
                  value={authEmail}
                  onChange={(e) => setAuthEmail(e.target.value)}
                  placeholder="Contact Email"
                  autoComplete="email"
                  className="w-full rounded-xl bg-white/50 backdrop-blur border-2 border-white/70 px-5 py-3.5 text-[#0C0D0E] placeholder-[#0C0D0E]/40 shadow-sm focus:outline-none focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/30 transition-all"
                />
                <input
                  type="password"
                  value={authPassword}
                  onChange={(e) => setAuthPassword(e.target.value)}
                  placeholder="Secure Passcode"
                  autoComplete={authMode === 'signup' ? 'new-password' : 'current-password'}
                  onKeyDown={(e) => e.key === 'Enter' && authEmail && authPassword && submitPager()}
                  className="w-full rounded-xl bg-white/50 backdrop-blur border-2 border-white/70 px-5 py-3.5 text-[#0C0D0E] placeholder-[#0C0D0E]/40 shadow-sm focus:outline-none focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/30 transition-all"
                />

                {authError && <p className="text-sm font-semibold text-red-600">{authError}</p>}

                <button
                  onClick={submitPager}
                  disabled={authBusy || !authEmail || !authPassword}
                  className="w-full rounded-full bg-[#D4AF37] py-4 font-black text-lg text-[#0C0D0E] shadow-lg transition-all hover:brightness-105 disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  {authBusy ? 'Please wait…' : authMode === 'signup' ? 'Activate Pager' : 'Log In'}
                </button>

                {authMode === 'login' && (
                  <button
                    onClick={async () => {
                      if (!authEmail) { setAuthError('Enter your email first, then tap "Forgot passcode?"'); return; }
                      const { error } = await resetPassword(authEmail.trim());
                      setAuthError(error ?? 'Password reset link sent — check your email.');
                    }}
                    className="w-full text-center text-sm font-semibold text-[#0C0D0E]/60 hover:text-[#0C0D0E]"
                  >
                    Forgot passcode?
                  </button>
                )}
              </div>

              <div className="mt-6 flex flex-col items-center gap-2">
                <button
                  onClick={() => { setAuthMode(authMode === 'signup' ? 'login' : 'signup'); setAuthError(null); }}
                  className="text-sm font-semibold text-[#0C0D0E]/70 underline underline-offset-4 hover:text-[#0C0D0E]"
                >
                  {authMode === 'signup' ? 'Already have a pager? Log in' : 'New here? Create a pager'}
                </button>
                <button onClick={() => setScreen('landing')} className="text-xs font-medium text-[#0C0D0E]/40 hover:text-[#0C0D0E]/70">
                  ← Back
                </button>
              </div>
            </Clipboard>
          </div>
        </div>
      )}

      {/* Shadow For the Day — guest, on a clipboard */}
      {screen === 'guest' && (
        <div className="min-h-screen flex items-center justify-center p-4 py-12">
          <div className="w-full">
            <Clipboard>
              <h2 className="text-center text-3xl font-black tracking-tight text-[#0C0D0E]">Shadow For the Day</h2>
              <p className="mx-auto mt-2 max-w-xs text-center text-sm font-medium text-[#0C0D0E]/60">
                Jump right into today's rotation. (Note: Diagnostic Points will not be saved after you leave.)
              </p>
              <div className="mx-auto mt-5 mb-7 h-1 w-16 rounded-full bg-[#D4AF37]" />

              <input
                value={nickname}
                onChange={(e) => setNickname(e.target.value)}
                placeholder="Enter a Nickname (Optional)"
                autoComplete="off"
                onKeyDown={(e) => e.key === 'Enter' && startAsGuest()}
                className="w-full rounded-xl bg-white/50 backdrop-blur border-2 border-white/70 px-5 py-3.5 text-[#0C0D0E] placeholder-[#0C0D0E]/40 shadow-sm focus:outline-none focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/30 transition-all"
              />

              <button
                onClick={startAsGuest}
                className="mt-4 w-full rounded-full border-2 border-[#D4AF37] py-4 font-black text-lg text-[#0C0D0E] transition-all hover:bg-[#D4AF37]/10"
              >
                Start Rotation
              </button>

              <div className="mt-6 flex flex-col items-center gap-2">
                <button
                  onClick={() => { setAuthMode('signup'); setAuthError(null); setScreen('signup'); }}
                  className="text-center text-sm font-semibold text-[#0C0D0E]/70 underline underline-offset-4 hover:text-[#0C0D0E]"
                >
                  Changed your mind? Create a Pager to save your progress.
                </button>
                <button onClick={() => setScreen('landing')} className="text-xs font-medium text-[#0C0D0E]/40 hover:text-[#0C0D0E]/70">
                  ← Back
                </button>
              </div>
            </Clipboard>
          </div>
        </div>
      )}

    </div>
  );
}