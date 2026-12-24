var e=`import { useRef, useSyncExternalStore, useEffect, useState, type ElementType } from 'react';

// Keys, drums, latches and the other moving parts.
const mech = \`@media (prefers-reduced-motion: no-preference) and (scripting: enabled) {
  [data-mech='typewriter'] [data-wait] {
    visibility: hidden;
  }
}
/* Mechanical parts (docs/DESIGN_SYSTEM.md). */
[data-mech='typewriter'] {
  --m-a: var(--cg-accent, var(--m-accent-prop, #ff5a1f));
  --m-on: var(--cg-on-accent, oklch(from var(--m-a) clamp(0, (0.64 - l) * 1000, 1) 0 0));
  --m-ground: var(--cg-bg, #0b0b0c);
  --m-face: var(--cg-card, #232328);
  --m-ink: var(--cg-card-fg, var(--cg-fg, #f4f4f5));
  --m-rim: var(--cg-border, #3a3a41);
  --m-edge: color-mix(in oklab, var(--m-face), #000 74%);
  --m-well: color-mix(in oklab, var(--m-ground), #000 40%);
  --m-snap: cubic-bezier(0.3, 1.5, 0.5, 1);
}
[data-mech='typewriter'][data-theme='light'] {
  --m-ground: var(--cg-bg, #f0f0ef);
  --m-face: var(--cg-card, #ffffff);
  --m-ink: var(--cg-card-fg, var(--cg-fg, #101011));
  --m-rim: var(--cg-border, #cfcfce);
  --m-edge: color-mix(in oklab, var(--m-face), #000 30%);
  --m-well: color-mix(in oklab, var(--m-ground), #000 7%);
}
/* The type bar strikes while letters are printed. */
[data-mech='typewriter'] [data-m~='type'][data-typing] {
  animation: m-strike 0.14s steps(2) infinite;
}
@keyframes m-strike {
  50% {
    translate: 0 -0.12em;
  }
}
@media (prefers-reduced-motion: reduce) {
  [data-mech] [data-m],
  [data-mech] [data-m]::before,
  [data-drum-wheel] {
    animation: none !important;
    transition: none !important;
  }
}\`;

/**
 * Typewriter — types a phrase, holds it, deletes it and types the next,
 * with a blinking caret. Screen readers get the full phrases. Inherits
 * your font and colour. Tailwind CSS (v3 or v4). Zero dependencies.
 */
export interface TypewriterProps {
  phrases?: string[];
  /** Ms per letter while typing. */
  typeSpeed?: number;
  /** Ms per letter while deleting. */
  deleteSpeed?: number;
  /** Ms a finished phrase stays. */
  pause?: number;
  loop?: boolean;
  caret?: 'bar' | 'block' | 'underscore';
  as?: ElementType;
  /** Stops the motion. Connect it to a pause button of your own. */
  paused?: boolean;
  className?: string;
}

const KEYFRAMES = \`@keyframes typewriter-blink{50%{opacity:0}}
@media (prefers-reduced-motion:reduce){[data-typewriter-caret]{animation:none!important}}\`;

const CARETS = {
  bar: 'h-[0.9em] w-[0.08em] translate-y-[0.1em]',
  block: 'h-[0.9em] w-[0.55em] translate-y-[0.1em] opacity-[0.85]',
  underscore: 'h-[0.08em] w-[0.55em]',
};

export default function Typewriter({
  phrases = ['Hello, world.', 'Ship something today.'],
  typeSpeed = 70,
  deleteSpeed = 35,
  pause = 1600,
  loop = true,
  caret = 'bar',
  as: Tag = 'span',
  paused = false,
  className = '',
}: TypewriterProps) {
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
  const [length, setLength] = useState(0);
  const [deleting, setDeleting] = useState(false);
  // The server sends the first phrase in full; hide it until typing starts, so it does not flash.
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const frame = requestAnimationFrame(() => setReady(true));
    return () => cancelAnimationFrame(frame);
  }, []);
  const phrase = phrases[index % phrases.length] || '';
  const chars = Array.from(phrase);

  useEffect(() => {
    if (!phrases.length) return;
    if (reduced || paused || !seen) return;
    const last = index % phrases.length === phrases.length - 1;
    let id: ReturnType<typeof setTimeout> | undefined;
    if (!deleting && length < chars.length) {
      id = setTimeout(() => setLength((n) => n + 1), typeSpeed * (0.6 + Math.random() * 0.8));
    } else if (!deleting) {
      if (loop || !last) id = setTimeout(() => setDeleting(true), pause);
    } else if (length > 0) {
      id = setTimeout(() => setLength((n) => n - 1), deleteSpeed);
    } else {
      id = setTimeout(() => {
        setDeleting(false);
        setIndex((i) => (i + 1) % phrases.length);
      }, typeSpeed * 3);
    }
    return () => clearTimeout(id);
  }, [reduced, paused, seen, length, deleting, index, chars.length, phrases.length, typeSpeed, deleteSpeed, pause, loop]);

  return (
    <Tag ref={rootRef} data-mech="typewriter" style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif))', color: 'var(--cg-fg, revert-layer)' }} className={\`whitespace-pre-wrap \${className}\`}>
      <style>{KEYFRAMES}</style>
      <span className="sr-only">{phrases.map((p) => (/[.!?…]$/.test(p.trim()) ? p.trim() : p.trim() + '.')).join(' ')}</span>
      <span aria-hidden="true" data-wait={!ready || undefined}>
        {reduced ? phrase : chars.slice(0, length).join('')}
        <span data-m="type"
          data-typewriter-caret=""
          className={\`ml-[0.06em] inline-block bg-current align-baseline \${CARETS[caret]}\`}
          // solid while letters are moving, blinking while it waits
          style={{ animation: length < chars.length || deleting ? 'none' : 'typewriter-blink 1.05s steps(1) infinite' }}
        />
      </span>
    <style>{mech}</style></Tag>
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