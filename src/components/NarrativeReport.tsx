import { useState, useMemo } from 'react';
import type { CaseFile } from '../data/types';

interface Theme {
  bg: string;
  boxDark: string;
  boxDarkText: string;
  boxDarkAccent: string;
  boxLight: string;
  title: string;
  headline: string;
  text: string;
  accentText: string;
  accentBg: string;
  accentBadge: string;
}

interface Props {
  daily: CaseFile;
  t: Theme;
  onComplete: () => void;
}

type Part =
  | { kind: 'text'; content: string }
  | { kind: 'blank'; index: number };

export default function NarrativeReport({ daily, t, onComplete }: Props) {
  const [selectedWord, setSelectedWord] = useState<string | null>(null);
  const [filled, setFilled] = useState<(string | null)[]>(
    () => new Array(daily.blanks.length).fill(null)
  );
  const [submitted, setSubmitted] = useState(false);
  const [correctness, setCorrectness] = useState<(boolean | null)[]>(
    () => new Array(daily.blanks.length).fill(null)
  );
  const [completed, setCompleted] = useState(false);
  const [draggedWord, setDraggedWord] = useState<string | null>(null);
  const [dragOverBlank, setDragOverBlank] = useState<number | null>(null);

  const parts = useMemo<Part[]>(() => {
    const segments = daily.narrative.split('[BLANK]');
    const result: Part[] = [];
    segments.forEach((seg, i) => {
      if (seg) result.push({ kind: 'text', content: seg });
      if (i < daily.blanks.length) result.push({ kind: 'blank', index: i });
    });
    return result;
  }, [daily.narrative, daily.blanks.length]);

  // The authored wordBank lists the correct answers first, in blank order, so
  // render a shuffled copy — otherwise the solution reads straight off the top.
  // Memoized on the source array (a stable ref) so it doesn't reshuffle on every
  // keystroke/drag re-render.
  const wordBank = useMemo(() => {
    const a = [...daily.wordBank];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }, [daily.wordBank]);

  const placedWords = filled.filter((w): w is string => w !== null);

  const resetSubmission = () => {
    setSubmitted(false);
    setCorrectness(new Array(daily.blanks.length).fill(null));
  };

  const handleWordBankClick = (word: string) => {
    if (completed) return;
    if (submitted) resetSubmission();
    setSelectedWord(prev => (prev === word ? null : word));
  };

  // Shared placement used by both click and drag-and-drop.
  const placeWord = (index: number, word: string) => {
    if (completed) return;
    if (submitted) resetSubmission();
    const newFilled = [...filled];
    // If the word is already sitting in another blank, vacate that one first.
    const existing = newFilled.indexOf(word);
    if (existing !== -1 && existing !== index) newFilled[existing] = null;
    newFilled[index] = word;
    setFilled(newFilled);
    setSelectedWord(null);
  };

  const handleDropOnBlank = (index: number) => {
    setDragOverBlank(null);
    if (draggedWord) placeWord(index, draggedWord);
    setDraggedWord(null);
  };

  const handleBlankClick = (index: number) => {
    if (completed) return;
    if (submitted) resetSubmission();

    const current = filled[index];
    if (current) {
      const newFilled = [...filled];
      if (selectedWord) {
        newFilled[index] = selectedWord;
        setSelectedWord(current);
      } else {
        newFilled[index] = null;
        setSelectedWord(current);
      }
      setFilled(newFilled);
    } else if (selectedWord) {
      const newFilled = [...filled];
      newFilled[index] = selectedWord;
      setFilled(newFilled);
      setSelectedWord(null);
    }
  };

  const handleSubmit = () => {
    const result = filled.map((w, i) => w === daily.blanks[i]);
    setCorrectness(result);
    setSubmitted(true);

    if (result.every(Boolean)) {
      setCompleted(true);
      onComplete();
    } else {
      setTimeout(() => {
        setFilled(prev => prev.map((w, i) => (result[i] ? w : null)));
        setSubmitted(false);
        setCorrectness(new Array(daily.blanks.length).fill(null));
      }, 1400);
    }
  };

  const allFilled = filled.every(w => w !== null);

  return (
    <div className={`rounded-[2.5rem] shadow-2xl overflow-hidden ${t.boxDark}`}>
      <div className="bg-black/20 px-8 py-6 border-b border-black/20">
        <div className={`text-xs font-bold tracking-widest uppercase mb-1 ${t.boxDarkAccent}`}>
          Post-Diagnosis
        </div>
        <h2 className="text-2xl font-black text-white">Research Narrative</h2>
      </div>

      <div className="p-5 sm:p-8 md:p-10 space-y-8">
        <p className={`text-sm ${t.boxDarkText}`}>
          Drag a term from the word bank into a blank — or tap a term, then tap a blank to place it.
        </p>

        {/* Narrative with inline blanks */}
        <div className={`p-6 rounded-2xl bg-black/20 text-base md:text-lg leading-loose ${t.boxDarkText}`}>
          {parts.map((part, i) => {
            if (part.kind === 'text') {
              return part.content.split('\n\n').map((para, pi) => (
                <span key={`t${i}-${pi}`}>
                  {pi > 0 && <><br /><br /></>}
                  {para}
                </span>
              ));
            }

            const { index } = part;
            const word = filled[index];
            const isCorrect = correctness[index];
            const isDragOver = dragOverBlank === index;

            return (
              <button
                key={`b${index}`}
                onClick={() => handleBlankClick(index)}
                aria-label={
                  `Blank ${index + 1}: ` +
                  (word
                    ? submitted ? `${word}, ${isCorrect ? 'correct' : 'incorrect'}` : `filled with ${word}`
                    : selectedWord ? `empty, tap to place ${selectedWord}` : 'empty')
                }
                draggable={!!word && !completed}
                onDragStart={() => word && setDraggedWord(word)}
                onDragEnd={() => { setDraggedWord(null); setDragOverBlank(null); }}
                onDragOver={(e) => { if (draggedWord) { e.preventDefault(); setDragOverBlank(index); } }}
                onDragLeave={() => setDragOverBlank(null)}
                onDrop={(e) => { e.preventDefault(); handleDropOnBlank(index); }}
                className={`
                  inline-block mx-1 my-0.5 px-4 py-1 min-w-[110px] rounded-lg border-b-2 text-center font-bold
                  transition-all duration-200 text-sm md:text-base
                  ${isDragOver ? 'ring-2 ring-white/70 scale-105' : ''}
                  ${word
                    ? submitted
                      ? isCorrect
                        ? 'bg-green-500/20 border-green-400 text-green-300'
                        : 'bg-red-500/20 border-red-400 text-red-300'
                      : `bg-white/10 border-white/50 text-white hover:bg-white/20 cursor-grab active:cursor-grabbing`
                    : draggedWord || selectedWord
                      ? 'bg-white/10 border-dashed border-white/60 text-white/40 hover:border-white/80 cursor-pointer'
                      : 'bg-black/20 border-dashed border-white/25 text-white/25 cursor-default'
                  }
                `}
              >
                {word ?? '        '}
              </button>
            );
          })}
        </div>

        {/* Word Bank */}
        <div>
          <div className={`text-xs font-bold tracking-widest uppercase mb-3 ${t.boxDarkAccent}`}>
            Word Bank
          </div>
          <div className="flex flex-wrap gap-2">
            {wordBank.map(word => {
              const isPlaced = placedWords.includes(word);
              const isSelected = selectedWord === word;
              return (
                <button
                  key={word}
                  onClick={() => !isPlaced && handleWordBankClick(word)}
                  disabled={isPlaced}
                  draggable={!isPlaced && !completed}
                  onDragStart={() => setDraggedWord(word)}
                  onDragEnd={() => { setDraggedWord(null); setDragOverBlank(null); }}
                  className={`px-4 py-2 rounded-full text-sm font-semibold border transition-all duration-200 ${
                    isPlaced
                      ? 'opacity-25 cursor-not-allowed border-white/10 text-white/30'
                      : isSelected
                        ? `${t.accentBg} border-transparent scale-105 shadow-lg cursor-grab active:cursor-grabbing`
                        : `${t.accentBadge} hover:scale-105 cursor-grab active:cursor-grabbing`
                  }`}
                >
                  {word}
                </button>
              );
            })}
          </div>
        </div>

        {/* Screen-reader announcement of the submit result (visual-only otherwise) */}
        <p className="sr-only" role="status" aria-live="polite">
          {completed
            ? 'Narrative complete. Research credits granted.'
            : correctness.some((c) => c !== null)
              ? `${correctness.filter((c) => c === true).length} of ${daily.blanks.length} correct. Fix the highlighted blanks and resubmit.`
              : ''}
        </p>

        {/* Submit / Completion */}
        {completed ? (
          <div className={`text-center p-6 rounded-2xl border ${t.accentBadge}`} role="status">
            <div className="text-4xl mb-3">✓</div>
            <h3 className="text-xl font-black text-white mb-1">Narrative Complete</h3>
            <p className={`text-sm ${t.boxDarkText}`}>
              Mini-games unlocked. Research Credits granted.
            </p>
          </div>
        ) : (
          <button
            onClick={handleSubmit}
            disabled={!allFilled || submitted}
            className={`w-full py-4 font-black text-lg rounded-full transition-all duration-300 ${
              allFilled && !submitted
                ? `${t.accentBg} shadow-lg hover:-translate-y-0.5 transform`
                : 'bg-white/10 text-white/30 cursor-not-allowed'
            }`}
          >
            {submitted ? 'Checking...' : 'Submit Narrative →'}
          </button>
        )}
      </div>
    </div>
  );
}
