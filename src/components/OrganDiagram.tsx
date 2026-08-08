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
 * Renders the month's squishy organ diagram from /public/organs/. If the image
 * isn't there yet, it falls back to a dashed placeholder with the theme emoji —
 * so the dashboard looks intentional before the art is dropped in.
 */
export default function OrganDiagram({ src, emoji, name, t }: Props) {
  const [failed, setFailed] = useState(false);

  return (
    <div
      className={`w-full h-56 md:h-64 backdrop-blur-sm rounded-[2.5rem] shadow-inner border-2 border-dashed flex flex-col items-center justify-center gap-3 overflow-hidden ${t.boxLight}`}
      style={{ borderColor: `${GOLD}66` }}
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
          className="max-h-full max-w-full object-contain p-4"
          draggable={false}
        />
      )}
    </div>
  );
}
