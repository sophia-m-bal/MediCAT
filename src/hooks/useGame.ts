import { useState, useCallback, useEffect } from 'react';
import { getDateKey } from '../utils/dateUtils';
import { useStatsContext } from '../context/StatsContext';
import { supabase } from '../lib/supabase';

export type GamePhase = 'guessing' | 'wordbank' | 'complete';

export interface GuessResult {
  guess: string;
  correct: boolean;
  sameOrgan: boolean;
  sameCategory: boolean;
}

export interface GameState {
  phase: GamePhase;
  guesses: GuessResult[];
  attemptsLeft: number;
  solved: boolean;
  wordBankCompleted: boolean;
}

const STORAGE_KEY = 'medpulse_game_';

interface SavedGame {
  dateKey: string;
  guesses: GuessResult[];
  solved: boolean;
  phase: GamePhase;
  wordBankCompleted: boolean;
  pointsEarned: number;
}

function loadGame(dateKey: string): SavedGame | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY + dateKey);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

function saveGame(dateKey: string, state: SavedGame) {
  localStorage.setItem(STORAGE_KEY + dateKey, JSON.stringify(state));
}

// A "played today?" cloud row so a solved case follows the account across
// devices (and can't be replayed for points on a second one). `state` carries
// the full SavedGame for an exact resume; the flat columns are for querying.
function dayRow(userId: string, dateKey: string, s: SavedGame) {
  return {
    user_id: userId,
    play_date: dateKey,
    solved: s.solved,
    attempts: s.guesses.length,
    points: s.pointsEarned,
    word_bank_done: s.wordBankCompleted,
    state: s,
    updated_at: new Date().toISOString(),
  };
}

// `_mode` is retained for call-site compatibility; both formats now play the
// same guessing game, so points are awarded on the guess for either one.
export function useGame(diseaseName: string | null, maxAttempts = 5, _mode: 'diagnose' | 'wellness' = 'diagnose', accepts: string[] = []) {
  const dateKey = getDateKey();
  const { addDiagnosticPoints, addResearchCredits, recordLoss, isAccount, userId } = useStatsContext();
  const cloud = !!(userId && supabase);

  const [phase, setPhase] = useState<GamePhase>('guessing');
  const [guesses, setGuesses] = useState<GuessResult[]>([]);
  const [solved, setSolved] = useState(false);
  const [wordBankCompleted, setWordBankCompleted] = useState(false);
  const [pointsEarned, setPointsEarned] = useState(0);
  // Gate cloud writes until we've read the cloud row, so the empty initial
  // state can't overwrite a solved day saved from another device.
  const [cloudReady, setCloudReady] = useState(!cloud);

  const applySaved = (saved: SavedGame) => {
    setGuesses(saved.guesses);
    setSolved(saved.solved);
    setPhase(saved.phase);
    setWordBankCompleted(saved.wordBankCompleted);
    setPointsEarned(saved.pointsEarned ?? 0);
  };

  // Load this device's saved game immediately (offline / guest source of truth).
  useEffect(() => {
    const saved = loadGame(dateKey);
    if (saved && saved.dateKey === dateKey) applySaved(saved);
  }, [dateKey]);

  // When signed in, the account is the source of truth: adopt the cloud row for
  // today if one exists (so a solved case shows as solved on every device).
  useEffect(() => {
    if (!cloud) { setCloudReady(true); return; }
    let cancelled = false;
    setCloudReady(false);
    (async () => {
      const { data, error } = await supabase!
        .from('daily_progress')
        .select('state')
        .eq('user_id', userId!)
        .eq('play_date', dateKey)
        .maybeSingle();
      if (cancelled) return;
      const remote = (data?.state as SavedGame | undefined) ?? null;
      if (!error && remote && remote.dateKey === dateKey) applySaved(remote);
      setCloudReady(true); // now writes are safe (migrating local progress up if newer)
    })();
    return () => { cancelled = true; };
  }, [cloud, userId, dateKey]);

  // Save game state on changes: always to this device; to the cloud once ready.
  useEffect(() => {
    const snapshot: SavedGame = { dateKey, guesses, solved, phase, wordBankCompleted, pointsEarned };
    saveGame(dateKey, snapshot);
    if (cloud && cloudReady) {
      supabase!.from('daily_progress').upsert(dayRow(userId!, dateKey, snapshot)).then(({ error }) => {
        if (error) console.error('Failed to save daily progress:', error.message);
      });
    }
  }, [dateKey, guesses, solved, phase, wordBankCompleted, pointsEarned, cloud, cloudReady, userId]);

  const submitGuess = useCallback(
    (guess: string) => {
      if (!diseaseName || phase !== 'guessing') return;
      if (guesses.length >= maxAttempts) return;

      const normalizedGuess = guess.trim().toLowerCase();
      const answers = [diseaseName, ...accepts].map((a) => a.trim().toLowerCase());
      const correct = answers.includes(normalizedGuess);

      const result: GuessResult = {
        guess: guess.trim(),
        correct,
        sameOrgan: true,
        sameCategory: true,
      };

      const newGuesses = [...guesses, result];
      setGuesses(newGuesses);

      if (correct) {
        setSolved(true);
        const points = maxAttempts - newGuesses.length + 1;
        setPointsEarned(points);
        // Everyone earns a score for the day; only account holders bank it
        // into their lifetime total (synced to the cloud).
        addDiagnosticPoints(isAccount ? points : 0);
        setPhase('wordbank');
      } else if (newGuesses.length >= maxAttempts) {
        recordLoss();
        setPhase('wordbank');
      }
    },
    [diseaseName, accepts, phase, guesses, maxAttempts, isAccount, addDiagnosticPoints, recordLoss]
  );

  const completeWordBank = useCallback(() => {
    if (wordBankCompleted) return; // idempotent — never double-award on revisit
    setWordBankCompleted(true);
    addResearchCredits(50);
    // Points are awarded on the correct guess (submitGuess) for both formats;
    // the report just grants research credits.
    setPhase('complete');
  }, [wordBankCompleted, addResearchCredits]);

  const attemptsLeft = maxAttempts - guesses.length;

  return {
    phase,
    guesses,
    attemptsLeft,
    solved,
    wordBankCompleted,
    pointsEarned,
    submitGuess,
    completeWordBank,
    maxAttempts,
  };
}
