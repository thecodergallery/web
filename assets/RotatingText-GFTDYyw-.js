var e=`import { useSyncExternalStore, useEffect, useLayoutEffect, useRef, useState } from 'react';

/**
 * RotatingText — cycles through words with a staggered letter roll
 * and a smooth width change. Tailwind CSS (v3 or v4). Zero dependencies.
 */
const KEYFRAMES = \`@keyframes rotating-text-in{from{transform:perspective(5em) rotateX(-90deg);transform-origin:top;opacity:0}to{transform:none;opacity:1;filter:none}}
@media (prefers-reduced-motion:reduce){[data-rotating-char]{animation:none!important}}\`;

export interface RotatingTextProps {
  words?: string[];
  /** Ms each word stays. */
  interval?: number;
  /** Ms between letters. */
  stagger?: number;
  /** Stops the motion. Connect it to a pause button of your own. */
  paused?: boolean;
  className?: string;
}

export default function RotatingText({
  words = ['websites', 'products', 'brands'],
  interval = 2200,
  stagger = 30,
  paused = false,
  className = '',
}: RotatingTextProps) {
  const reduced = useSyncExternalStore(watchMotion, readMotion, () => true);
  const rootRef = useRef<HTMLElement>(null);
  const [seen, setSeen] = useState(true);
  // Rests while it is off screen.
  useEffect(() => {
    if (!rootRef.current) return;
    const io = new IntersectionObserver(([entry]) => setSeen(!!entry?.isIntersecting));
    io.observe(rootRef.current);
    return () => io.disconnect();
  }, []);
  const [index, setIndex] = useState(0);
  const [width, setWidth] = useState('auto');
  const measureRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (reduced || paused || !seen || words.length < 2) return;
    const id = setInterval(() => setIndex((i) => (i + 1) % words.length), interval);
    return () => clearInterval(id);
  }, [reduced, paused, seen, words.length, interval]);

  useLayoutEffect(() => {
    if (measureRef.current) setWidth(\`\${measureRef.current.offsetWidth}px\`);
  }, [index, words]);

  const word = words[index % words.length] || '';

  return (
    <span
      ref={rootRef}
      className={\`relative inline-flex overflow-hidden pb-[0.08em] mb-[-0.08em] align-bottom [transition:width_0.5s_cubic-bezier(0.2,0.8,0.2,1)] \${className}\`}
      style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif))', color: 'var(--cg-fg, revert-layer)', width }}
    >
      <style>{KEYFRAMES}</style>
      <span style={{ position: 'absolute', width: 1, height: 1, overflow: 'hidden', clipPath: 'inset(50%)', whiteSpace: 'nowrap' }}>{words.join(', ')}</span>
      <span ref={measureRef} className="pointer-events-none invisible absolute whitespace-pre" aria-hidden="true">
        {word}
      </span>
      <span key={index} className="inline-flex whitespace-pre">
        {Array.from(word).map((ch, i) => (
          <span
            key={i}
            aria-hidden="true"
            data-rotating-char=""
            className="inline-block"
            style={{ animation: \`rotating-text-in 0.5s cubic-bezier(0.3, 1.5, 0.5, 1) \${i * stagger}ms both\` }}
          >
            {ch === ' ' ? '\xA0' : ch}
          </span>
        ))}
      </span>
    </span>
  );
}

const motionQuery = '(prefers-reduced-motion: reduce)';
const readMotion = () => window.matchMedia(motionQuery).matches;
function watchMotion(update: () => void) {
  const media = window.matchMedia(motionQuery);
  media.addEventListener('change', update);
  return () => media.removeEventListener('change', update);
}
`;export{e as default};