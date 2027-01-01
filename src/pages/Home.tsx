import { useState } from 'react';
import { useDaily } from '../hooks/useDaily';
import { formatDate } from '../utils/dateUtils';
import { revealedFindingCount } from '../utils/revealFindings';
import { formatDateLong, todayISO, categoryForDate } from '../data/schedule';
import { themeForMonth } from '../data/themes';
import NarrativeReport from '../components/NarrativeReport';
import Hub from '../components/Hub';
import AdminDashboard from '../components/AdminDashboard';
import AccountPage from '../components/AccountPage';
import OrganDiagram from '../components/OrganDiagram';
import ShareResult from '../components/ShareResult';
import Clipboard from '../components/Clipboard';
import { isAdminEmail } from '../lib/admin';
import { useGame } from '../hooks/useGame';
import { useStatsContext } from '../context/StatsContext';
import { isSupabaseConfigured } from '../lib/supabase';

// THEME: one cohesive "clinical but organic, clean but comfy" palette used
// site-wide. Warm cream surfaces, deep green-charcoal cards, a calm teal-green
// primary. Clinical Gold (#D4AF37) stays reserved for rewards/achievements.
// Per-month color now comes from each month's squishy organ diagram, not the UI.
const THEME = {
  bg: "from-[#F5F3EC] via-[#EDF0E9] to-[#E6EDE5]",
  boxDark: "bg-[#233029] border-[#233029]",
  boxDarkText: "text-[#C7D1C8]",
  boxDarkAccent: "text-[#8FBCB0]",
  boxLight: "bg-white/80 border border-[#E4E1D7]",
  title: "text-[#20302A]",
  headline: "text-[#647A6C]",
  text: "text-[#4B554E]",
  accentText: "text-[#3D6E63]",
  accentBg: "bg-[#4C8378] hover:bg-[#3F6F66] text-white",
  accentBadge: "bg-[#4C8378]/15 text-[#3D6E63] border border-[#4C8378]/30",

  // Clinical chart — the patient presentation reads as the screen a clinician
  // works in: patient banner, label/value demographics, section tabs, findings
  // table. Built in OUR palette on purpose; imitating a real vendor's interface
  // would be a trade-dress problem for a product being pitched commercially.
  // Tokens live here so the surface restyles from one place.
  chartSurface: "bg-white",
  chartBanner: "bg-[#F4F8F6]",
  chartTabBar: "bg-[#FAFBFA]",
  chartEdge: "#D8DEDA",          // hairline borders
  chartRule: "#EDF1EF",          // row separators, lighter still
  chartAccent: "#4C8378",
  chartInk: "text-[#1F2D27]",
  chartInkSoft: "text-[#7B8681]",
  chartInkFaint: "text-[#9AA5A0]",
  chartTag: "bg-[#E6EFEB] text-[#3D6E63]",
  chartPending: "border border-[#C9A227]/40 bg-[#C9A227]/10 text-[#8A6D12]",
  chartField: "bg-white",
  chartPlaceholder: "placeholder-[#A9B2AC]",
};
const monthlyThemes = Array.from({ length: 12 }, () => THEME);

// Time-of-day greeting for the dashboard ("Good morning, Dr. Smith").
function greeting(): string {
  const h = new Date().getHours();
  if (h < 12) return 'Good morning';
  if (h < 18) return 'Good afternoon';
  return 'Good evening';
}

// The doctor title shown in greetings, per user.
//  - If they typed a roster name, use it AS-IS (adding "Doctor " only when they
//    didn't already include a title). "Dr. Smith" -> "Dr. Smith".
//  - Otherwise fall back to the surname from their email. sophia.balskus@... ->
//    "Doctor Balskus".
function doctorTitle(displayName: string, email: string | null): string {
  const roster = (displayName || '').trim();
  if (roster) {
    return /^(dr\.?|doctor|prof\.?)\b/i.test(roster) ? roster : `Doctor ${roster}`;
  }
  if (email) {
    const surname = email.split('@')[0].split(/[._-]+/).filter(Boolean).pop();
    if (surname) return `Doctor ${surname.charAt(0).toUpperCase()}${surname.slice(1)}`;
  }
  return 'Doctor';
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
  const [screen, setScreen] = useState<'landing' | 'signup' | 'guest' | 'onboarding' | 'dashboard' | 'diagnosle' | 'narrative' | 'grade' | 'hub' | 'admin' | 'account'>('landing');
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
  const { phase, guesses: guessResults, solved, pointsEarned, submitGuess, completeWordBank } = useGame(
    daily?.name ?? null,
    daily?.hintCount ?? 5,
    daily?.gameType ?? 'diagnose',
    daily?.accepts ?? []
  );

  // How many presenting findings the player has earned. The rule itself lives
  // in revealFindings.ts, under test — see the note there for why.
  //
  // Do not render the withheld findings as hidden or blurred elements: text in
  // the DOM is readable from view-source, which is not a puzzle so much as an
  // invitation. They must not be in the markup at all until earned.
  const revealedFindings = revealedFindingCount(
    phase,
    guessResults.length,
    daily?.symptoms?.length ?? 0,
  );

  const dailyPool = daily?.pool ?? [];
  // Autocomplete behaves the way a search box is expected to: it answers from
  // the FIRST character, and it matches the start of a name, not the middle.
  //
  // It used to wait for two characters and then use `includes`, which was wrong
  // in both directions. One letter gave nothing at all, and once it did fire, a
  // single letter matched anywhere in the string — "u" returned "Glaucoma" and
  // "Concussion" and buried the entries actually beginning with U.
  //
  // Ranking: names starting with the query first, then names where a later WORD
  // starts with it, so "kid" offers "Kidney Stones" before "Horseshoe Kidney".
  // An entry matches on ANY of its terms — title or synonym — but only its
  // canonical name is shown, so one answer never occupies two rows.
  // Capped at 8 so the list can't grow tall enough to cover the chart notes.
  const filteredDiseases = (() => {
    const q = searchInput.trim().toLowerCase();
    if (!q) return [];
    const startsWith: string[] = [];
    const wordStartsWith: string[] = [];
    for (const item of dailyPool) {
      if (item.terms.some((term) => term.startsWith(q))) startsWith.push(item.name);
      else if (item.terms.some((term) => term.split(/[\s\-/(]+/).some((w) => w.startsWith(q))))
        wordStartsWith.push(item.name);
    }
    return [...startsWith, ...wordStartsWith].slice(0, 8);
  })();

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

            <h1 className={`font-serif text-5xl font-bold tracking-tight sm:text-6xl md:text-7xl ${t.title}`}>
              MediCAT.
            </h1>

            {/* The audience is curious people, not medical students. The old
                second line — "Test your knowledge ... build your expertise" —
                presupposed expertise the visitor hasn't got, and read as a door
                with a bouncer on it. The roleplay does the inviting instead:
                "Shadow For the Day" works precisely because a shadow isn't
                expected to know anything. Say what they'd actually DO. */}
            <p className={`mt-5 max-w-xl text-xl leading-relaxed md:text-2xl ${t.text} opacity-80`}>
              Your Daily Clinical Rotation.<br />
              A new patient every day. Five clues, five guesses, no medical degree required.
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
              <div className="rounded-[1.5rem] bg-[#FCFBF6] px-5 pt-10 pb-8 shadow-inner sm:px-8 sm:pt-14 sm:pb-10 md:px-12">
                <h2 className="text-center text-4xl font-black tracking-tight text-slate-800">Orientation</h2>
                <p className="mt-2 text-center text-lg font-light text-slate-500">Welcome to the team. Here is your syllabus.</p>

                <div className={`mx-auto mt-6 mb-8 h-1 w-20 rounded-full ${t.accentBg}`} />

                <h3 className={`mb-5 text-xl font-black ${t.accentText}`}>The Daily Case Loop</h3>
                <ul className="space-y-4 text-base font-medium text-slate-700 md:text-lg">
                  <li className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:gap-3 border-b border-dashed border-slate-200 pb-4">
                    <span className="sm:w-36 sm:shrink-0 whitespace-nowrap font-bold text-slate-900">📋 Patient File:</span>
                    <span className="flex-1">You will open the app to a new patient file — five cryptic symptoms, revealed one at a time as you guess.</span>
                  </li>
                  <li className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:gap-3 border-b border-dashed border-slate-200 pb-4">
                    <span className="sm:w-36 sm:shrink-0 whitespace-nowrap font-bold text-slate-900">🗓️ Context:</span>
                    <span className="flex-1">You will know the disease category based on the current month and day of the week.</span>
                  </li>
                  <li className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:gap-3 border-b border-dashed border-slate-200 pb-4">
                    <span className="sm:w-36 sm:shrink-0 whitespace-nowrap font-bold text-slate-900">🎯 Goal:</span>
                    <span className="flex-1">Guess the "Ailment of the Day" within 5 attempts.</span>
                  </li>
                  <li className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:gap-3 pb-2">
                    <span className="sm:w-36 sm:shrink-0 whitespace-nowrap font-bold text-slate-900">🏆 Reward:</span>
                    <span className="flex-1">Earn "Diagnostic Points" and unlock your post-diagnosis narrative report.</span>
                  </li>
                </ul>

                <button onClick={() => setScreen('dashboard')} className={`mt-8 w-full rounded-full px-6 py-4 font-bold shadow-lg transition-all duration-300 hover:-translate-y-0.5 sm:mt-10 sm:px-10 sm:py-5 ${t.accentBg}`}>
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
              <h1 className={`text-4xl sm:text-5xl font-black tracking-tighter ${t.title}`}>Today's Briefing</h1>
              <p className={`font-semibold mt-3 text-lg ${t.headline}`}>{daily ? formatDateLong(daily.displayIso) : formatDate(today)}</p>
              {daily?.archiveNote && (
                <p className={`mt-2 text-sm font-medium opacity-80 ${t.headline}`}>{daily.archiveNote}</p>
              )}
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

          {/* Account strip — makes sync status explicit */}
          <div className="flex flex-wrap items-center justify-end gap-x-3 gap-y-2 -mt-8 mb-8 px-2">
            {isAccount ? (
              <>
                <span className={`inline-flex items-center gap-2 text-sm font-semibold ${t.text} opacity-90`}>
                  {email ? <>Signed in as <strong className={t.title}>{email}</strong></> : 'Signed in on this device'}
                  <span className="text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full"
                    style={email ? { backgroundColor: '#10B9811f', color: '#059669' } : { backgroundColor: '#D4AF371f', color: '#B8942A' }}>
                    {email ? '☁ Synced' : 'This device only'}
                  </span>
                </span>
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
              <>
                <span className={`inline-flex items-center gap-2 text-sm ${t.text} opacity-80`}>
                  Playing as guest
                  <span className="text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full"
                    style={{ backgroundColor: '#D4AF371f', color: '#B8942A' }}>This device only</span>
                </span>
                <button onClick={() => { setAuthMode('signup'); setAuthError(null); setScreen('signup'); }}
                  className={`text-sm font-bold underline underline-offset-4 ${t.accentText} hover:opacity-80`}>
                  Sign in to save & sync →
                </button>
              </>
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

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
            {/* Hero: the month's squishy organ diagram, sized to its own square */}
            <div className={`rounded-[2.5rem] shadow-xl overflow-hidden backdrop-blur-md flex items-center justify-center p-8 ${t.boxLight}`}>
              <OrganDiagram
                key={themeForMonth(activeMonth).image}
                src={themeForMonth(activeMonth).image}
                emoji={activeTheme.emoji}
                name={activeTheme.name}
                t={t}
                embedded
              />
            </div>

            {/* Right: department briefing stacked above today's CTA */}
            <div className="flex flex-col gap-8">
              <div className={`backdrop-blur-md p-8 rounded-[2.5rem] shadow-xl ${t.boxLight}`}>
                <div className={`inline-block px-4 py-1.5 mb-5 rounded-full text-sm font-bold uppercase tracking-wider ${t.boxDark} text-white`}>
                  Active Department
                </div>
                <h2 className={`text-3xl font-bold mb-4 ${t.title}`}>{activeTheme.emoji} {activeTheme.name}</h2>
                <p className={`text-lg leading-relaxed font-light ${t.text}`}>
                  Welcome to this month's clinical rotation. Review the primary pathology concepts
                  associated with this system to prepare for your diagnostic rounds.
                </p>
              </div>

              <div className={`flex-1 p-6 sm:p-10 rounded-[2.5rem] shadow-2xl relative overflow-hidden flex flex-col justify-center ${t.boxDark}`}>
                <div className="relative z-10">
                  <div className={`w-16 h-16 rounded-3xl flex items-center justify-center mb-8 ${t.accentBadge}`}>
                    <span className="text-3xl">⚕️</span>
                  </div>
                  <h3 className="text-3xl font-bold text-white mb-4 leading-tight">
                    {isWellness ? <>Today is a<br/>wellness day.</> : <>Ready to see<br/>your patient?</>}
                  </h3>
                  <p className={`text-lg mb-10 font-light leading-relaxed ${t.boxDarkText}`}>
                    {isWellness
                      ? "You have 5 attempts to name today's health concept from the clues. Solving it unlocks your wellness report."
                      : "You have 5 attempts to diagnose today's case. Successfully solving the puzzle will unlock your post-diagnosis research narrative."}
                  </p>

                  <button onClick={() => setScreen('diagnosle')} className={`w-full py-5 font-black text-lg rounded-full shadow-lg transition-all duration-300 transform hover:-translate-y-1 flex items-center justify-center gap-3 ${t.accentBg}`}>
                    {isWellness ? 'Open Wellness Case' : 'Open Daily Case'}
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
          {/* The case file is presented as a clinical chart: patient banner,
              label/value demographics, section tabs, findings table. Built in
              our own palette — deliberately NOT a copy of any vendor's UI. */}
          <div className={`overflow-hidden rounded-lg border shadow-[0_10px_30px_-18px_rgba(32,48,42,.5)] ${t.chartSurface}`}
               style={{ borderColor: t.chartEdge }}>

            {/* Patient banner */}
            <div className={`px-5 py-4 ${t.chartBanner}`} style={{ borderBottom: `3px solid ${t.chartAccent}` }}>
              {daily?.patient ? (
                <>
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
                    <span className={`text-lg font-bold ${t.chartInk}`}>{daily.patient.listed}</span>
                    <span className={`rounded-sm px-2 py-0.5 font-mono text-[11px] font-semibold ${t.chartTag}`}>
                      MRN {daily.patient.mrn}
                    </span>
                    <span className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wide ${t.chartPending}`}>
                      Undiagnosed
                    </span>
                    <span className={`ml-auto font-mono text-[11px] ${t.chartInkSoft}`}>
                      Attempt {guessResults.length} / {daily?.hintCount ?? 5}
                    </span>
                  </div>
                  <div className="mt-3 grid grid-cols-2 gap-x-5 gap-y-2 sm:grid-cols-4">
                    {([
                      ['Age', daily.patient.ageLabel],
                      ['Sex', daily.patient.sexLabel],
                      ['Height', `${daily.patient.heightCm} cm`],
                      ['Weight', `${daily.patient.weightKg} kg`],
                    ] as const).map(([label, value]) => (
                      <div key={label}>
                        <div className={`font-mono text-[9px] uppercase tracking-wider ${t.chartInkSoft}`}>{label}</div>
                        <div className={`text-sm font-semibold ${t.chartInk}`}>{value}</div>
                      </div>
                    ))}
                  </div>
                  {daily.patient.note && (
                    <p className={`mt-2.5 text-[12px] italic ${t.chartInkSoft}`}>{daily.patient.note}</p>
                  )}
                </>
              ) : (
                // Wellness days teach a concept, so there is no patient to band.
                <div className="flex items-baseline justify-between gap-3">
                  <span className={`text-lg font-bold ${t.chartInk}`}>Today's Concept</span>
                  <span className={`font-mono text-[11px] ${t.chartInkSoft}`}>
                    Attempt {guessResults.length} / {daily?.hintCount ?? 5}
                  </span>
                </div>
              )}
            </div>

            {/* Section tabs. Only the first is live; the rest name what the
                other screens cover, so the chart reads as part of a record. */}
            <div className={`flex border-b px-3 text-[13px] font-semibold ${t.chartTabBar}`} style={{ borderColor: t.chartEdge }}>
              <div className="border-b-2 px-3 py-2.5" style={{ borderColor: t.chartAccent, color: t.chartAccent }}>
                Presentation
              </div>
              {['Vitals', 'History', 'Orders'].map((label) => (
                <div key={label} className={`px-3 py-2.5 ${t.chartInkFaint}`}>{label}</div>
              ))}
            </div>

            <div className="px-5 py-4">

              <div className="mb-6">
                <h3 className={`mb-2 font-mono text-[10px] font-bold uppercase tracking-[0.2em] ${t.chartInkSoft}`}>Presenting findings</h3>
                <ul>
                  {daily?.symptoms?.slice(0, revealedFindings).map((symp, i) => (
                    <li key={i} className={`flex items-start gap-4 py-2.5 text-[14px] leading-relaxed last:border-0 ${t.chartInk}`}
                        style={{ borderBottom: `1px solid ${t.chartRule}` }}>
                      <span className={`mt-0.5 font-mono text-[11px] ${t.chartInkFaint}`}>{String(i + 1).padStart(2, '0')}</span>
                      <span>{symp}</span>
                    </li>
                  )) || (
                    <li className={`py-3 italic ${t.chartInkSoft}`}>
                      {dailyLoading
                        ? 'Loading today’s case file…'
                        : notAuthored
                          ? 'No case is scheduled for today yet. Check back soon.'
                          : 'Waiting for attending physician notes...'}
                    </li>
                  )}
                  {/* Placeholders for findings not yet released. These carry the
                      row number and nothing else — never the finding text — so
                      the chart reads as a partial record rather than a short
                      one, and the player can see what is still to come. */}
                  {daily?.symptoms?.slice(revealedFindings).map((_, k) => {
                    const n = revealedFindings + k;
                    return (
                      <li key={`pending-${n}`}
                          className={`flex items-start gap-4 py-2.5 text-[14px] leading-relaxed last:border-0 ${t.chartInkFaint}`}
                          style={{ borderBottom: `1px solid ${t.chartRule}` }}>
                        <span className="mt-0.5 font-mono text-[11px]">{String(n + 1).padStart(2, '0')}</span>
                        <span className="italic">Pending — released with your next attempt</span>
                      </li>
                    );
                  })}
                </ul>
              </div>

              {/* Submitted guesses only — no empty Wordle placeholders */}
              {guessResults.length > 0 && (
                <div className="space-y-3 mb-8">
                  {guessResults.map((result, i) => (
                    <div key={i} className={`flex items-center gap-2.5 rounded-sm border-l-[3px] px-4 py-2.5 text-[13px] transition-all duration-500 ${
                      result.correct
                        ? 'border-emerald-700 bg-emerald-700/[.07]'
                        : 'border-[#B4553F] bg-[#B4553F]/[.06]'
                    }`}>
                      <span className={`font-bold ${result.correct ? 'text-emerald-800' : 'text-[#8E4432]'}`}>
                        {result.correct ? 'Confirmed' : 'Rejected'}
                      </span>
                      <span className={result.correct ? 'text-emerald-900' : 'text-[#6E554C] line-through'}>{result.guess}</span>
                    </div>
                  ))}
                </div>
              )}

              {phase === 'guessing' && daily?.name && !notAuthored && (
                <p className={`mb-3 text-sm font-semibold ${t.chartInkSoft}`}>
                  {(daily?.hintCount ?? 5) - guessResults.length} attempt{(daily?.hintCount ?? 5) - guessResults.length === 1 ? '' : 's'} left — start typing to search the database.
                </p>
              )}

              {phase === 'guessing' ? (
                (notAuthored || !daily?.name) ? (
                <div className="rounded-lg p-6 text-center" style={{ border: `2px solid ${t.chartRule}` }}>
                  <p className={`font-bold ${t.chartInk}`}>No case is scheduled for today yet.</p>
                  <p className={`text-sm mt-1 ${t.chartInkSoft}`}>Check back soon — or explore the rest of the clinic.</p>
                  <button onClick={() => setScreen('hub')} className="mt-4 rounded-full px-6 py-2.5 font-bold text-[#20302A]" style={{ backgroundColor: '#D4AF37' }}>
                    Go to the Waiting Room →
                  </button>
                </div>
                ) : (
                <div className="relative">
                  <input
                    type="text"
                    value={searchInput}
                    onChange={(e) => setSearchInput(e.target.value)}
                    aria-label={isWellness ? "Search for today's health concept" : "Search for today's diagnosis"}
                    placeholder={isWellness ? 'Search database for the concept...' : 'Search database for diagnosis...'}
                    className={`w-full rounded-sm border px-4 py-2.5 text-[14px] transition-all focus:outline-none ${t.chartField} ${t.chartInk} ${t.chartPlaceholder}`}
                    style={{ borderColor: t.chartEdge }}
                  />
                  
                  {filteredDiseases.length > 0 && (
                    <div className={`absolute bottom-full left-0 w-full mb-1 max-h-56 overflow-y-auto border rounded-sm shadow-lg z-50 ${t.chartSurface}`} style={{ borderColor: t.chartEdge }}>
                      {filteredDiseases.map(d => (
                        <button
                          key={d}
                          onClick={() => handleGuess(d)}
                          className={`w-full text-left px-4 py-2.5 text-[14px] font-semibold transition-colors last:border-0 hover:bg-black/[.03] ${t.chartInk}`}
                          style={{ borderBottom: `1px solid ${t.chartRule}` }}
                        >
                          {d}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
                )
              ) : (

                <div className="text-center p-8 rounded-lg" style={{ border: `2px solid ${t.chartRule}` }} role="status" aria-live="polite">
                  <h3 className={`text-2xl font-black mb-3 ${t.chartInk}`}>
                    {solved ? (isWellness ? 'Got it.' : 'Diagnosis Confirmed.') : isWellness ? 'Concept Revealed.' : 'Patient File Closed.'}
                  </h3>
                  <p className={`mb-6 ${t.chartInkSoft}`}>
                    {solved
                      ? isWellness
                        ? 'Nicely done. Complete the report to lock in your points.'
                        : 'Excellent work. The patient is awaiting your research narrative.'
                      : `The correct answer was ${daily?.name}.`}
                  </p>

                  {solved && (
                    <div className="mb-6 flex flex-col items-center gap-1">
                      <div className="inline-flex items-center gap-2 rounded-lg bg-emerald-700/10 border border-emerald-700/40 px-6 py-3">
                        <span className="text-3xl font-black text-emerald-900">+{pointsEarned}</span>
                        <span className="text-sm font-bold uppercase tracking-widest text-emerald-900/70">
                          Point{pointsEarned === 1 ? '' : 's'} Today
                        </span>
                      </div>
                      <p className={`text-xs italic ${t.chartInkSoft}`}>
                        {isAccount
                          ? 'Banked to your lifetime Diagnostic Points.'
                          : 'Sign up to bank your points and build a streak.'}
                      </p>
                    </div>
                  )}

                  {solved && daily && (
                    <ShareResult
                      t={t}
                      attempts={guessResults.length}
                      max={daily.hintCount}
                      grade={gradeInfo(pointsEarned, daily.hintCount, narrativeDone).letter}
                      themeEmoji={daily.themeEmoji}
                      themeName={daily.themeName}
                      dateKey={daily.displayIso}
                      wellness={isWellness}
                    />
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
                      className={`text-sm font-bold underline underline-offset-4 ${t.chartInkSoft} hover:opacity-80`}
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

      {/* Grade screen — shown after the narrative (or directly if no narrative) */}
      {screen === 'grade' && (() => {
        const max = daily?.hintCount ?? 5;
        const { letter, blurb } = gradeInfo(pointsEarned, max, narrativeDone);
        return (
          <div className="max-w-xl mx-auto p-4 py-14 animate-[fadeIn_0.5s_ease-out]">
            <div className={`rounded-[2.5rem] shadow-2xl overflow-hidden ${t.boxDark}`}>
              <div className="bg-black/20 px-5 py-5 sm:px-8 sm:py-6 border-b border-black/20 text-center">
                <div className={`text-xs font-bold tracking-widest uppercase ${t.boxDarkAccent}`}>{isWellness ? 'Wellness Complete' : "Today's Report Card"}</div>
                <h2 className="text-2xl font-black text-white mt-1">{daily?.name}</h2>
              </div>

              <div className="p-6 sm:p-10 text-center">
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
          dateKey={daily?.dateKey ?? todayISO()}
          mode={daily?.gameType ?? 'diagnose'}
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