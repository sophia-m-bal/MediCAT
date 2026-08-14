import { useState } from 'react';

interface Theme {
  boxLight: string;
  text: string;
}

interface Props {
  src: string;
  emoji: string;
  name: string;
  t: Theme;
}

const GOLD = '#D4AF37';

/**
 * Renders the month's squishy organ diagram from /public/organs/ in a centered
 * square frame sized to the (square) art. Falls back to a dashed placeholder
 * with the theme emoji until the image exists.
 */
export default function OrganDiagram({ src, emoji, name, t }: Props) {
  const [failed, setFailed] = useState(false);

  return (
    <div
      className={`aspect-square w-full max-w-sm mx-auto rounded-[2rem] shadow-inner flex flex-col items-center justify-center gap-3 overflow-hidden backdrop-blur-sm ${
        failed ? 'border-2 border-dashed' : 'border'
      } ${t.boxLight}`}
      style={{ borderColor: failed ? `${GOLD}66` : `${GOLD}33` }}
    >
      {failed ? (
        <>
          <span className="text-5xl opacity-60">{emoji}</span>
          <span className={`text-sm font-semibold uppercase tracking-widest ${t.text} opacity-60`}>
            {name} — diagram coming soon
          </span>
        </>
      ) : (
        <img
          src={src}
          alt={`Illustration of ${name}`}
          onError={() => setFailed(true)}
          className="h-full w-full object-contain p-3"
          draggable={false}
        />
      )}
    </div>
  );
}
