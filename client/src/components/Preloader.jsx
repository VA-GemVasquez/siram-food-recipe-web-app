import { useEffect, useState } from 'react';

/**
 * Full-screen logo preloader — three phases:
 *  1. Stroke draw  (0 – 900ms)   each path traces its outline
 *  2. Fill in      (900 – 1300ms) filled layer fades in; strokes thicken
 *  3. Wordmark     (1150ms)       "Siram" slides up
 *  4. Exit         (2000ms)       overlay fades to transparent then unmounts
 *
 * Icon paths are the exact UtensilsCrossed paths from lucide-react v0.344.
 * ViewBox is 24×24, rendered at 80×80.
 */

// Each path with its approximate length for dasharray
// (generous values — SVG clips automatically to actual length)
const STROKE_PATHS = [
  { d: 'm16 2-2.3 2.3a3 3 0 0 0 0 4.2l1.8 1.8a3 3 0 0 0 4.2 0L22 8', len: 160, delay: 0 },
  { d: 'M15 15 3.3 3.3a4.2 4.2 0 0 0 0 6l7.3 7.3c.7.7 2 .7 2.8 0L15 15Zm0 0 7 7', len: 300, delay: 100 },
  { d: 'm2.1 21.8 6.4-6.3', len: 90, delay: 200 },
  { d: 'm19 5-7 7', len: 100, delay: 280 },
];

// The closed blade region (second path) can carry a real fill
const FILL_PATH = 'M15 15 3.3 3.3a4.2 4.2 0 0 0 0 6l7.3 7.3c.7.7 2 .7 2.8 0L15 15';

export default function Preloader() {
  // 'draw' → 'fill' → 'word' → 'exit' → unmounted
  const [phase, setPhase] = useState('draw');
  const [gone,  setGone]  = useState(false);

  useEffect(() => {
    const t1 = setTimeout(() => setPhase('fill'),  900);
    const t2 = setTimeout(() => setPhase('word'),  1150);
    const t3 = setTimeout(() => setPhase('exit'),  2000);
    const t4 = setTimeout(() => setGone(true),     2500);
    return () => [t1, t2, t3, t4].forEach(clearTimeout);
  }, []);

  if (gone) return null;

  const filled  = phase === 'fill' || phase === 'word' || phase === 'exit';
  const worded  = phase === 'word' || phase === 'exit';
  const exiting = phase === 'exit';

  return (
    <div
      className="fixed inset-0 z-[200] flex flex-col items-center justify-center bg-cream"
      style={{
        animation: exiting ? 'plExit 500ms ease forwards' : undefined,
        // Keep pointer-events off so accidental taps don't block
        pointerEvents: 'none',
      }}
      aria-hidden="true"
    >
      <div className="flex flex-col items-center gap-5">

        {/* ── SVG icon ──────────────────────────────────────────────── */}
        <svg
          width="80"
          height="80"
          viewBox="0 0 24 24"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
          style={{
            filter: filled
              ? 'drop-shadow(0 2px 8px rgba(159,41,41,0.25))'
              : 'none',
            transition: 'filter 400ms ease',
          }}
        >
          {/* Layer 1 — animated stroke trace */}
          <g>
            {STROKE_PATHS.map(({ d, len, delay }, i) => (
              <path
                key={i}
                d={d}
                stroke="#9F2929"
                strokeWidth={filled ? 2 : 1.5}
                style={{
                  strokeDasharray: len,
                  strokeDashoffset: len,
                  animation: `plDraw 650ms cubic-bezier(0.4,0,0.2,1) ${delay}ms both`,
                  transition: 'stroke-width 350ms ease',
                }}
              />
            ))}
          </g>

          {/* Layer 2 — fill that fades in after the draw */}
          <path
            d={FILL_PATH}
            fill="#9F2929"
            stroke="none"
            style={{
              opacity: filled ? 1 : 0,
              animation: filled ? 'plFill 400ms ease forwards' : undefined,
            }}
          />
        </svg>

        {/* ── Wordmark ───────────────────────────────────────────────── */}
        <span
          className="font-display text-4xl font-bold text-brown tracking-tight"
          style={{
            opacity:   worded ? 1 : 0,
            transform: worded ? 'translateY(0)' : 'translateY(10px)',
            transition: 'opacity 500ms ease, transform 500ms cubic-bezier(0.22,1,0.36,1)',
          }}
        >
          Siram
        </span>

      </div>
    </div>
  );
}
