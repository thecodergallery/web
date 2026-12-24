var e=`import { useRef, useSyncExternalStore, useEffect, useState, type ElementType } from 'react';
import './Typewriter.css';

/**
 * Typewriter — types a phrase, holds it, deletes it and types the next,
 * with a blinking caret. Screen readers get the full phrases. Inherits
 * your font and colour. Zero dependencies.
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
    <Tag ref={rootRef} data-mech="typewriter" style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif))', color: 'var(--cg-fg, revert-layer)' }} className={\`typewriter \${className}\`}>
      <span className="typewriter__sr">{phrases.map((p) => (/[.!?…]$/.test(p.trim()) ? p.trim() : p.trim() + '.')).join(' ')}</span>
      <span aria-hidden="true" data-wait={!ready || undefined}>
        {reduced ? phrase : chars.slice(0, length).join('')}
        <span data-m="type" className={\`typewriter__caret typewriter__caret--\${caret}\`} data-typing={length < chars.length || deleting ? '' : undefined} />
      </span>
    </Tag>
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