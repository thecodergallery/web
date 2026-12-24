var e=`import { useSyncExternalStore, useEffect, useRef, useState, type CSSProperties } from 'react';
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
    <span data-m="node" className="split-flap__tile">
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
  /** Shows the pause button. Keep it on, or offer your own: people must be able to stop motion that runs by itself. */
  showPause?: boolean;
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
  /** Stops the board from outside. */
  paused?: boolean;
  className?: string;
}

/** Stops and restarts the motion. Hidden when the visitor asks for less motion. */
function PauseButton({ held, onToggle, style = {} }: { held: boolean; onToggle: () => void; style?: CSSProperties }) {
  return (
    <button type="button" data-cg-pause="" aria-label={held ? 'Play animation' : 'Pause animation'} style={style} onClick={onToggle}>
      <svg viewBox="0 0 12 12" aria-hidden="true">
        <path d={held ? 'M3 1l8 5-8 5z' : 'M2 1h3v10H2zM7 1h3v10H7z'} />
      </svg>
    </button>
  );
}

export default function SplitFlap({
  words = ['DEPARTING', 'ON TIME', 'BOARDING'],
  interval = 3200,
  stepMs = 60,
  length = 0,
  tileColor,
  textColor,
  paused = false,
  className = '',
  showPause = true,
}: SplitFlapProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const [active, setActive] = useState(false);
  const [seen, setSeen] = useState(false);
  if (active && !seen) setSeen(true);
  const [index, setIndex] = useState(0);
  const [held, setHeld] = useState(false);
  const reduced = useSyncExternalStore(watchMotion, readMotion, () => true);
  const list = words.length ? words.map((w) => String(w).toUpperCase()) : [''];
  const size = length || Math.max(...list.map((w) => w.length));
  const word = list[index % list.length]!;
  const shown = (seen ? word : '').padEnd(size, ' ').slice(0, size);

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setActive(e!.isIntersecting), { threshold: 0.3 });
    if (ref.current) io.observe(ref.current);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!active || held || paused || reduced || list.length < 2) return undefined;
    // the longest a tile can take to land, plus the hold
    const id = setTimeout(() => setIndex((i) => (i + 1) % list.length), CHARSET.length * stepMs + interval);
    return () => clearTimeout(id);
  }, [active, held, paused, reduced, index, list.length, stepMs, interval]);

  return (
    <span data-mech="split-flap"
      ref={ref}
      className={\`split-flap \${className}\`}
      style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif))', '--sf-tile': tileColor ?? 'var(--cg-card, #1b1b1f)', '--sf-text': textColor ?? 'var(--cg-fg, #f4f4f5)', '--sf-step': \`\${stepMs}ms\` } as CSSProperties}
    >
      <span className="split-flap__sr">
        {list.join(', ')}
      </span>
      <span className="split-flap__board" aria-hidden="true">
        {Array.from(shown).map((c, i) => (
          <Flap key={i} target={c} stepMs={stepMs} />
        ))}
      </span>
      {showPause && !paused && !reduced && list.length > 1 && <PauseButton held={held} onToggle={() => setHeld((h) => !h)} style={{ marginLeft: 12, verticalAlign: 'middle' }} />}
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