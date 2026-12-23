var e=`import { useSyncExternalStore, useEffect, useLayoutEffect, useRef, useState } from 'react';
import './RotatingText.css';

/**
 * RotatingText — cycles through words with a staggered letter roll
 * and a smooth width change. Zero dependencies.
 */

/** @param {Record<string, any>} props */
export default function RotatingText({
  words = ['websites', 'products', 'brands'],
  interval = 2200,
  stagger = 30,
  paused = false,
  className = '',
}) {
  const reduced = useSyncExternalStore(watchMotion, readMotion, () => true);
  const rootRef = useRef(null);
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
  const measureRef = useRef(null);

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
      className={\`rotating-text \${className}\`}
      style={{
        fontFamily:
          'var(--cg-font-display, var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif))',
        color: 'var(--cg-fg, revert-layer)',
        width,
      }}
    >
      <span ref={measureRef} className="rotating-text__measure" aria-hidden="true">
        {word}
      </span>
      <span
        style={{
          fontFamily:
            'var(--cg-font-display, var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif))',
        }}
        key={index}
        className="rotating-text__word"
      >
        <span
          style={{
            position: 'absolute',
            width: 1,
            height: 1,
            padding: 0,
            overflow: 'hidden',
            clipPath: 'inset(50%)',
            whiteSpace: 'nowrap',
          }}
        >
          {word}
        </span>
        {Array.from(word).map((ch, i) => (
          <span
            key={i}
            aria-hidden="true"
            className="rotating-text__char"
            style={{ animationDelay: \`\${i * stagger}ms\` }}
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
function watchMotion(update) {
  const media = window.matchMedia(motionQuery);
  media.addEventListener('change', update);
  return () => media.removeEventListener('change', update);
}
`;export{e as default};