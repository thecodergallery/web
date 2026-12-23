var e=`import { useEffect, useRef, useState, type CSSProperties } from 'react';
import './SplitFlap.css';

const CHARSET = ' ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789.,:!?-&/';

/** One tile. It steps through the alphabet until it shows its target. */
function Flap({ target, stepMs }: { target: string; stepMs: number }) {
  const [cur, setCur] = useState(' ');
  const [prev, setPrev] = useState(' ');
  const [n, setN] = useState(0);

  useEffect(() => {
    if (cur === target) return undefined;
    const id = setTimeout(() => {
      const i = CHARSET.indexOf(cur);
      const jump = i < 0 || CHARSET.indexOf(target) < 0 || window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const next = jump ? target : CHARSET[(i + 1) % CHARSET.length];
      setPrev(jump ? target : cur);
      setCur(next!);
      setN((x) => x + 1);
    }, stepMs);
    return () => clearTimeout(id);
  }, [cur, target, stepMs]);

  return (
    <span className="split-flap__tile">
      <span className="split-flap__half split-flap__half--top">
        <span className="split-flap__glyph">{cur}</span>
      </span>
      <span className="split-flap__half split-flap__half--bottom">
        <span className="split-flap__glyph">{prev}</span>
      </span>
      {n > 0 && (
        <>
          <span key={\`t\${n}\`} className="split-flap__half split-flap__half--top split-flap__leaf split-flap__leaf--top">
            <span className="split-flap__glyph">{prev}</span>
          </span>
          <span key={\`b\${n}\`} className="split-flap__half split-flap__half--bottom split-flap__leaf split-flap__leaf--bottom">
            <span className="split-flap__glyph">{cur}</span>
          </span>
        </>
      )}
    </span>
  );
}

/**
 * SplitFlap — an airport departure board. Each tile flips through the
 * alphabet, one leaf at a time, until it lands on its letter, then the
 * board moves on to the next word. Starts when it scrolls into view.
 * Font size sets the tile size. Zero dependencies.
 */
export interface SplitFlapProps {
  /** Words to show in turn. Letters, digits and . , : ! ? - & / flip; anything else just appears. */
  words?: string[];
  /** Ms a word stays after it lands. */
  interval?: number;
  /** Ms per flip. */
  stepMs?: number;
  /** Number of tiles. 0 fits the longest word. */
  length?: number;
  tileColor?: string;
  textColor?: string;
  className?: string;
}

export default function SplitFlap({
  words = ['DEPARTING', 'ON TIME', 'BOARDING'],
  interval = 3200,
  stepMs = 60,
  length = 0,
  tileColor = '#1b1b1f',
  textColor = '#f4f4f5',
  className = '',
}: SplitFlapProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const [active, setActive] = useState(false);
  const [index, setIndex] = useState(0);
  const list = words.length ? words.map((w) => String(w).toUpperCase()) : [''];
  const size = length || Math.max(...list.map((w) => w.length));
  const word = list[index % list.length]!;
  const shown = (active ? word : '').padEnd(size, ' ').slice(0, size);

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => e!.isIntersecting && setActive(true), { threshold: 0.3 });
    if (ref.current) io.observe(ref.current);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!active || list.length < 2) return undefined;
    // the longest a tile can take to land, plus the hold
    const id = setTimeout(() => setIndex((i) => (i + 1) % list.length), CHARSET.length * stepMs + interval);
    return () => clearTimeout(id);
  }, [active, index, list.length, stepMs, interval]);

  return (
    <span
      ref={ref}
      className={\`split-flap \${className}\`}
      style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif))', '--sf-tile': \`var(--cg-card, \${tileColor})\`, '--sf-text': \`var(--cg-fg, \${textColor})\`, '--sf-step': \`\${stepMs}ms\` } as CSSProperties}
    >
      <span className="split-flap__sr" aria-live="polite">
        {word}
      </span>
      <span className="split-flap__board" aria-hidden="true">
        {Array.from(shown).map((c, i) => (
          <Flap key={i} target={c} stepMs={stepMs} />
        ))}
      </span>
    </span>
  );
}
`;export{e as default};