import type { ReactNode } from 'react';

interface Props {
  children: ReactNode;
  /** Tailwind max-width class for the board. Defaults to a narrow form width. */
  maxWidth?: string;
}

/**
 * The shared clipboard frame: wooden board + metal clip + a lightly frosted
 * paper sheet. The page's monthly gradient shows through the translucent paper,
 * so content sits on glass rather than flat white.
 */
export default function Clipboard({ children, maxWidth = 'max-w-md' }: Props) {
  return (
    <div className={`relative mx-auto ${maxWidth} pt-6`}>
      {/* Metal clip */}
      <div className="absolute -top-3 left-1/2 z-20 -translate-x-1/2">
        <div className="mx-auto mb-[-6px] h-5 w-5 rounded-full bg-gradient-to-br from-slate-100 to-slate-400 ring-2 ring-slate-500/50 shadow" />
        <div className="h-6 w-28 rounded-t-md bg-gradient-to-b from-slate-200 to-slate-400 border border-slate-500/60 shadow-md" />
        <div className="mx-auto h-3 w-14 -mt-1 rounded-b-md bg-gradient-to-b from-slate-400 to-slate-500 shadow-inner ring-1 ring-slate-600/40" />
      </div>

      {/* Wooden board */}
      <div className="rounded-[2rem] bg-gradient-to-b from-amber-600 via-amber-700 to-amber-900 p-3 shadow-2xl ring-1 ring-amber-950/40">
        {/* Frosted paper sheet */}
        <div className="rounded-[1.5rem] bg-white/80 backdrop-blur-xl px-7 pt-12 pb-9 shadow-inner md:px-10">
          {children}
        </div>
      </div>
    </div>
  );
}
