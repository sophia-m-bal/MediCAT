import type { GamePhase } from '../hooks/useGame';

/**
 * How many of the day's presenting findings the player has earned.
 *
 * This is the game's central rule, so it lives here as a pure function rather
 * than inline in the page: it is the one piece of Home.tsx that is worth
 * testing on its own, and it was silently wrong in production until
 * 2027-01-01.
 *
 * The findings escalate on purpose. Finding 01 is cryptic; finding 05 usually
 * names the mechanism outright. That last one is a mercy on a final attempt
 * and a spoiler on the first, so showing the whole list at once — which is
 * what the page did — gave the answer away before a single guess and reduced
 * the search box to decoration.
 *
 * One finding at attempt 0, one more per wrong guess, so the final attempt is
 * made with everything. After the game ends, win or lose, all of them open up,
 * because at that point they are the explanation rather than the puzzle.
 */
export function revealedFindingCount(
  phase: GamePhase,
  guessesMade: number,
  totalFindings: number,
): number {
  if (totalFindings <= 0) return 0;

  // Anything past 'guessing' means the case is closed: full record.
  if (phase !== 'guessing') return totalFindings;

  // Guard against a negative or non-finite count reaching us from saved state;
  // a corrupt save should cost the player a hint, never reveal the answer.
  const made = Number.isFinite(guessesMade) ? Math.max(0, Math.floor(guessesMade)) : 0;

  return Math.min(made + 1, totalFindings);
}
