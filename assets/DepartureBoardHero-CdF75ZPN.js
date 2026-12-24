var e=`import { useSyncExternalStore, useEffect, useRef, useState, type CSSProperties } from 'react';
import './DepartureBoardHero.css';

const CHARSET = ' ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789.,:!?-&/';

/** One split-flap tile. It steps through the alphabet until it shows its target. */
function Flap({ target, stepMs }: { target: string; stepMs: number }) {
  const [cur, setCur] = useState(' ');
  const [prev, setPrev] = useState(' ');
  const [n, setN] = useState(0);

  useEffect(() => {
    if (cur === target) return undefined;
    const id = setTimeout(() => {
      const i = CHARSET.indexOf(cur);
      const jump = i < 0 || CHARSET.indexOf(target) < 0 || window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      setPrev(cur);
      setCur(jump ? target : CHARSET[(i + 1) % CHARSET.length]!);
      setN((x) => x + 1);
    }, stepMs);
    return () => clearTimeout(id);
  }, [cur, target, stepMs]);

  return (
    <span data-m="node" className="departure-hero__tile">
      <span className="departure-hero__half departure-hero__half--top">
        <span className="departure-hero__glyph">{cur}</span>
      </span>
      <span className="departure-hero__half departure-hero__half--bottom">
        <span className="departure-hero__glyph">{prev}</span>
      </span>
      {n > 0 && (
        <>
          <span key={\`t\${n}\`} className="departure-hero__half departure-hero__half--top departure-hero__leaf departure-hero__leaf--top">
            <span className="departure-hero__glyph">{prev}</span>
          </span>
          <span key={\`b\${n}\`} className="departure-hero__half departure-hero__half--bottom departure-hero__leaf departure-hero__leaf--bottom">
            <span className="departure-hero__glyph">{cur}</span>
          </span>
        </>
      )}
    </span>
  );
}

const clock = () => new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false });

/**
 * DepartureBoardHero — a full hero section built around an airport
 * departure board. A huge split-flap headline flips through your words,
 * with a live clock above it and your text and buttons below. Sizes itself
 * to its own width, so it works from phones up. Dark or light theme, flat
 * colours. Zero dependencies.
 */
export interface DepartureBoardHeroProps {
  /** Shows the pause button. Keep it on, or offer your own: people must be able to stop motion that runs by itself. */
  showPause?: boolean;
  /** The line above the board. */
  lead?: string;
  /** Words the board flips through. */
  words?: string[];
  /** Label at the top left. */
  board?: string;
  /** Status next to the live clock. */
  status?: string;
  text?: string;
  /** Main button text. Empty hides it. */
  primaryLabel?: string;
  primaryHref?: string;
  /** Second button text. Empty hides it. */
  secondaryLabel?: string;
  secondaryHref?: string;
  /** Ms a word stays after it lands. */
  interval?: number;
  /** Ms per flip. */
  stepMs?: number;
  /** Colour theme. */
  theme?: 'dark' | 'light';
  /** Accent colour for dots, highlights and buttons. */
  decoration?: 'default' | 'none';
  accent?: string;
  /** Minimum height of the section. */
  height?: string;
  /** Anchor for links such as #pricing. */
  id?: string;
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

export default function DepartureBoardHero({
  lead = 'Your team is cleared to',
  words = ['SHIP', 'LAUNCH', 'GROW', 'SCALE'],
  board = 'Departures',
  status = 'On time',
  text = 'Plan, build and release from one calm place. No more chasing updates across six different tools.',
  primaryLabel = 'Start for free',
  primaryHref = '#',
  secondaryLabel = 'See how it works',
  secondaryHref = '#',
  interval = 2600, // ms a word stays after it lands
  stepMs = 55, // ms per flip
  theme = 'dark', // 'dark' | 'light'
  decoration = 'none',
  accent = '#FF5A1F',
  height = '100svh', // min height of the section
  id: anchor,
  className = '',
  showPause = true,
}: DepartureBoardHeroProps) {
  const reduced = useSyncExternalStore(watchMotion, readMotion, () => true);
  const ref = useRef<HTMLElement>(null);
  const [active, setActive] = useState(false);
  const [held, setHeld] = useState(false);
  const [index, setIndex] = useState(0);
  const [time, setTime] = useState('');
  const list = words.length ? words.map((w) => String(w).toUpperCase()) : [''];
  const size = Math.max(...list.map((w) => w.length));
  const word = list[index % list.length]!;
  const shown = (active ? word : '').padEnd(size, ' ').slice(0, size);

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => e!.isIntersecting && setActive(true), { threshold: 0.25 });
    if (ref.current) io.observe(ref.current);
    const tick = () => setTime(clock());
    const first = setTimeout(tick);
    const id = setInterval(tick, 10000);
    return () => {
      io.disconnect();
      clearTimeout(first);
      clearInterval(id);
    };
  }, []);

  useEffect(() => {
    if (reduced || held || !active || list.length < 2) return undefined;
    // the longest a tile can take to land, plus the hold
    const id = setTimeout(() => setIndex((i) => (i + 1) % list.length), CHARSET.length * stepMs + interval);
    return () => clearTimeout(id);
  }, [reduced, held, active, index, list.length, stepMs, interval]);

  return (
    <section id={anchor} data-mech="departure-board-hero" data-held={held || undefined}
      ref={ref}
      className={\`departure-hero \${className}\`}
      data-theme={theme}
      style={{ fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)', '--cg-decoration': decoration === 'none' ? 'none' : undefined, '--dh-accent': \`var(--cg-accent, \${accent})\`, '--dh-h': height, '--dh-step': \`\${stepMs}ms\`, '--dh-size': size } as CSSProperties}
    >
      <div className="departure-hero__inner">
        <div style={{ fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)' }} className="departure-hero__meta">
          <span>{board}</span>
          <i data-m="rail" className="departure-hero__rule" aria-hidden="true" />
          <span className="departure-hero__status">
            <i data-m="lamp" className="departure-hero__dot" aria-hidden="true" />
            {status}
          </span>
          <span className="departure-hero__time">{time || '--:--'}</span>
          {showPause && list.length > 1 && <PauseButton held={held} onToggle={() => setHeld((h) => !h)} />}
        </div>

        <h1 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif))' }} className="departure-hero__title">
          <span className="departure-hero__lead">{lead}</span>
          <span className="departure-hero__sr" aria-live="polite">
            {word.toLowerCase()}
          </span>
          <span className="departure-hero__board" aria-hidden="true">
            {Array.from(shown).map((c, i) => (
              <Flap key={i} target={c} stepMs={stepMs} />
            ))}
          </span>
        </h1>

        <div className="departure-hero__foot">
          {text && <p className="departure-hero__text">{text}</p>}
          <div className="departure-hero__actions">
            {primaryLabel && (
              <a data-m="main" className="departure-hero__btn departure-hero__btn--primary" href={primaryHref}>
                {primaryLabel}
                <span className="departure-hero__arrow" aria-hidden="true">
                  →
                </span>
              </a>
            )}
            {secondaryLabel && (
              <a data-m="key" className="departure-hero__btn departure-hero__btn--ghost" href={secondaryHref}>
                {secondaryLabel}
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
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