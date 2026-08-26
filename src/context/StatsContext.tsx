import { createContext, useContext, useState, useEffect, useCallback, useRef, type ReactNode } from 'react';
import { supabase } from '../lib/supabase';
import { useAuth } from '../hooks/useAuth';
import { isAdminEmail } from '../lib/admin';

const STATS_KEY = 'medpulse_stats';

export interface Stats {
  diagnosticPoints: number;
  researchCredits: number;
  gamesPlayed: number;
  gamesWon: number;
  currentStreak: number;
  maxStreak: number;
  lastPlayedDate: string | null;
  guessDistribution: number[];
}

export const defaultStats: Stats = {
  diagnosticPoints: 0,
  researchCredits: 0,
  gamesPlayed: 0,
  gamesWon: 0,
  currentStreak: 0,
  maxStreak: 0,
  lastPlayedDate: null,
  guessDistribution: [0, 0, 0, 0, 0],
};

interface StatsContextValue {
  stats: Stats;
  isAccount: boolean;
  isAdmin: boolean;
  /** Supabase user id when signed in, else null (used for per-day cloud sync). */
  userId: string | null;
  loading: boolean;
  addDiagnosticPoints: (points: number) => void;
  addResearchCredits: (credits: number) => void;
  recordLoss: () => void;
  /** Mark this browser as a (local) pager account or a guest. */
  setAccountMode: (isAccount: boolean) => void;
  /** Mark this browser session as an admin (local convenience gate). */
  setAdminMode: (isAdmin: boolean) => void;
  // auth passthrough
  email: string | null;
  signUp: (email: string, password: string, name?: string) => Promise<{ error: string | null }>;
  signIn: (email: string, password: string) => Promise<{ error: string | null }>;
  signOut: () => Promise<void>;
  updatePassword: (newPassword: string) => Promise<{ error: string | null }>;
  resetPassword: (email: string) => Promise<{ error: string | null }>;
}

const ACCOUNT_KEY = 'medicat_account';
const ADMIN_KEY = 'medicat_admin';

const StatsContext = createContext<StatsContextValue | null>(null);

function loadLocal(): Stats {
  try {
    const raw = localStorage.getItem(STATS_KEY);
    if (!raw) return { ...defaultStats };
    return { ...defaultStats, ...JSON.parse(raw) };
  } catch {
    return { ...defaultStats };
  }
}

// Map DB row (snake_case) → Stats (camelCase)
function fromRow(row: Record<string, unknown>): Stats {
  return {
    diagnosticPoints: Number(row.diagnostic_points ?? 0),
    researchCredits: Number(row.research_credits ?? 0),
    gamesPlayed: Number(row.games_played ?? 0),
    gamesWon: Number(row.games_won ?? 0),
    currentStreak: Number(row.current_streak ?? 0),
    maxStreak: Number(row.max_streak ?? 0),
    lastPlayedDate: (row.last_played_date as string) ?? null,
    guessDistribution: (row.guess_distribution as number[]) ?? [0, 0, 0, 0, 0],
  };
}

function toRow(userId: string, s: Stats) {
  return {
    user_id: userId,
    diagnostic_points: s.diagnosticPoints,
    research_credits: s.researchCredits,
    games_played: s.gamesPlayed,
    games_won: s.gamesWon,
    current_streak: s.currentStreak,
    max_streak: s.maxStreak,
    last_played_date: s.lastPlayedDate,
    guess_distribution: s.guessDistribution,
    updated_at: new Date().toISOString(),
  };
}

function isConsecutiveDay(prev: string, current: string): boolean {
  const diff = new Date(current).getTime() - new Date(prev).getTime();
  const dayMs = 1000 * 60 * 60 * 24;
  return diff > 0 && diff <= dayMs * 1.5;
}

/** Does this snapshot hold any real progress (vs. a fresh default)? */
export function hasProgress(s: Stats): boolean {
  return s.gamesPlayed > 0 || s.diagnosticPoints > 0 || s.researchCredits > 0;
}

// Record a solved daily case. Idempotent per calendar day — a second call on
// the same date is a no-op, so a re-mount or a second device can't inflate the
// streak or game count (points for the day were already banked).
export function applyDailyWin(prev: Stats, points: number, today: string): Stats {
  if (prev.lastPlayedDate === today) return prev;
  const isConsecutive = prev.lastPlayedDate ? isConsecutiveDay(prev.lastPlayedDate, today) : true;
  const newStreak = isConsecutive ? prev.currentStreak + 1 : 1;
  return {
    ...prev,
    diagnosticPoints: prev.diagnosticPoints + points,
    gamesPlayed: prev.gamesPlayed + 1,
    gamesWon: prev.gamesWon + 1,
    currentStreak: newStreak,
    maxStreak: Math.max(prev.maxStreak, newStreak),
    lastPlayedDate: today,
  };
}

// Record a lost daily case. Also idempotent per day.
export function applyDailyLoss(prev: Stats, today: string): Stats {
  if (prev.lastPlayedDate === today) return prev;
  return { ...prev, gamesPlayed: prev.gamesPlayed + 1, currentStreak: 0, lastPlayedDate: today };
}

export function StatsProvider({ children }: { children: ReactNode }) {
  const { user, signUp, signIn, signOut, updatePassword, resetPassword } = useAuth();
  const [stats, setStats] = useState<Stats>(loadLocal);
  const [loading, setLoading] = useState(false);
  const [localAccount, setLocalAccount] = useState<boolean>(() => localStorage.getItem(ACCOUNT_KEY) === 'true');
  const [localAdmin, setLocalAdmin] = useState<boolean>(() => localStorage.getItem(ADMIN_KEY) === 'true');
  const hydratedForUser = useRef<string | null>(null);

  // A real Supabase session OR a local pager both count as "account".
  const isAccount = !!user || localAccount;
  // Admin = a signed-in user whose email is allowlisted, or the local admin flag.
  const isAdmin = (!!user && isAdminEmail(user.email)) || localAdmin;

  const setAccountMode = useCallback((account: boolean) => {
    localStorage.setItem(ACCOUNT_KEY, account ? 'true' : 'false');
    setLocalAccount(account);
  }, []);

  const setAdminMode = useCallback((admin: boolean) => {
    localStorage.setItem(ADMIN_KEY, admin ? 'true' : 'false');
    setLocalAdmin(admin);
  }, []);

  // When auth state settles, hydrate stats from the right source.
  useEffect(() => {
    let cancelled = false;

    async function hydrate() {
      if (user && supabase) {
        setLoading(true);
        const { data, error } = await supabase
          .from('user_stats')
          .select('*')
          .eq('user_id', user.id)
          .maybeSingle();
        if (cancelled) return;
        if (error) {
          console.error('Failed to load cloud stats:', error.message);
          setStats(loadLocal());
        } else if (data) {
          setStats(fromRow(data));
        } else {
          // First login on this account: carry over any progress earned as a
          // guest on this device instead of starting from zero.
          const local = loadLocal();
          const seed = hasProgress(local) ? local : { ...defaultStats };
          setStats(seed);
          await supabase.from('user_stats').upsert(toRow(user.id, seed));
        }
        hydratedForUser.current = user.id;
        setLoading(false);
      } else {
        setStats(loadLocal());
        hydratedForUser.current = null;
      }
    }

    hydrate();
    return () => { cancelled = true; };
  }, [user]);

  // Persist to the correct backing store whenever stats change.
  const persist = useCallback((next: Stats) => {
    if (user && supabase && hydratedForUser.current === user.id) {
      supabase.from('user_stats').upsert(toRow(user.id, next)).then(({ error }) => {
        if (error) console.error('Failed to save cloud stats:', error.message);
      });
    } else if (!user) {
      localStorage.setItem(STATS_KEY, JSON.stringify(next));
    }
  }, [user]);

  const update = useCallback((fn: (prev: Stats) => Stats) => {
    setStats((prev) => {
      const next = fn(prev);
      persist(next);
      return next;
    });
  }, [persist]);

  const addDiagnosticPoints = useCallback((points: number) => {
    update((prev) => applyDailyWin(prev, points, new Date().toDateString()));
  }, [update]);

  const addResearchCredits = useCallback((credits: number) => {
    update((prev) => ({ ...prev, researchCredits: prev.researchCredits + credits }));
  }, [update]);

  const recordLoss = useCallback(() => {
    update((prev) => applyDailyLoss(prev, new Date().toDateString()));
  }, [update]);

  return (
    <StatsContext.Provider
      value={{
        stats,
        isAccount,
        isAdmin,
        userId: user?.id ?? null,
        loading,
        addDiagnosticPoints,
        addResearchCredits,
        recordLoss,
        setAccountMode,
        setAdminMode,
        email: user?.email ?? null,
        signUp,
        signIn,
        signOut,
        updatePassword,
        resetPassword,
      }}
    >
      {children}
    </StatsContext.Provider>
  );
}

export function useStatsContext() {
  const ctx = useContext(StatsContext);
  if (!ctx) throw new Error('useStatsContext must be used within a StatsProvider');
  return ctx;
}
