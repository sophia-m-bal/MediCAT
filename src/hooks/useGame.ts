import { useState, useCallback, useEffect } from 'react';
import { getDateKey } from '../utils/dateUtils';
import { useStatsContext } from '../context/StatsContext';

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

export function useGame(diseaseName: string | null, maxAttempts = 5, mode: 'diagnose' | 'wellness' = 'diagnose', accepts: string[] = []) {
  const dateKey = getDateKey();
  const { addDiagnosticPoints, addResearchCredits, recordLoss, isAccount } = useStatsContext();

  const [phase, setPhase] = useState<GamePhase>('guessing');
  const [guesses, setGuesses] = useState<GuessResult[]>([]);
  const [solved, setSolved] = useState(false);
  const [wordBankCompleted, setWordBankCompleted] = useState(false);
  const [pointsEarned, setPointsEarned] = useState(0);

  // Load saved game on mount
  useEffect(() => {
    const saved = loadGame(dateKey);
    if (saved && saved.dateKey === dateKey) {
      setGuesses(saved.guesses);
      setSolved(saved.solved);
      setPhase(saved.phase);
      setWordBankCompleted(saved.wordBankCompleted);
      setPointsEarned(saved.pointsEarned ?? 0);
    }
  }, [dateKey]);

  // Save game state on changes
  useEffect(() => {
    saveGame(dateKey, { dateKey, guesses, solved, phase, wordBankCompleted, pointsEarned });
  }, [dateKey, guesses, solved, phase, wordBankCompleted, pointsEarned]);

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
    // Wellness days have no guessing step, so completing the report IS the win:
    // award full daily points (diagnose days award them in submitGuess instead).
    if (mode === 'wellness') {
      setPointsEarned(maxAttempts);
      addDiagnosticPoints(isAccount ? maxAttempts : 0);
    }
    setPhase('complete');
  }, [wordBankCompleted, addResearchCredits, mode, maxAttempts, isAccount, addDiagnosticPoints]);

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
