var e=`import { useSyncExternalStore, useEffect, useState, type ElementType } from 'react';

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
  className = '',
}: TypewriterProps) {
  const reduced = useSyncExternalStore(watchMotion, readMotion, () => true);
  const [index, setIndex] = useState(0);
  const [length, setLength] = useState(0);
  const [deleting, setDeleting] = useState(false);
  const phrase = phrases[index % phrases.length] || '';
  const chars = Array.from(phrase);

  useEffect(() => {
    if (!phrases.length) return;
    if (reduced) return;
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
  }, [reduced, length, deleting, index, chars.length, phrases.length, typeSpeed, deleteSpeed, pause, loop]);

  return (
    <Tag style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))', color: 'var(--cg-fg, revert-layer)' }} className={\`whitespace-pre-wrap \${className}\`}>
      <style>{KEYFRAMES}</style>
      <span className="sr-only">{phrases.join('. ')}</span>
      <span aria-hidden="true">
        {reduced ? phrase : chars.slice(0, length).join('')}
        <span
          data-typewriter-caret=""
          className={\`ml-[0.06em] inline-block bg-current align-baseline \${CARETS[caret]}\`}
          // solid while letters are moving, blinking while it waits
          style={{ animation: length < chars.length || deleting ? 'none' : 'typewriter-blink 1.05s steps(1) infinite' }}
        />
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