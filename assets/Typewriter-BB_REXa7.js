var e=`import { useEffect, useState } from 'react';
import './Typewriter.css';

/**
 * Typewriter — types a phrase, holds it, deletes it and types the next,
 * with a blinking caret. Screen readers get the full phrases. Inherits
 * your font and colour. Zero dependencies.
 */
export default function Typewriter({
  phrases = ['Hello, world.', 'Ship something today.'],
  typeSpeed = 70, // ms per letter
  deleteSpeed = 35, // ms per letter
  pause = 1600, // ms a finished phrase stays
  loop = true,
  caret = 'bar', // 'bar' | 'block' | 'underscore'
  as: Tag = 'span',
  className = '',
}) {
  const [index, setIndex] = useState(0);
  const [length, setLength] = useState(0);
  const [deleting, setDeleting] = useState(false);
  const phrase = phrases[index % phrases.length] || '';
  const chars = Array.from(phrase);

  useEffect(() => {
    if (!phrases.length) return;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const last = index % phrases.length === phrases.length - 1;
    let id;
    if (still) {
      // no typing: show whole phrases and swap them
      if (length !== chars.length) id = setTimeout(() => setLength(chars.length), 0);
      else if (loop || !last)
        id = setTimeout(() => {
          setLength(0);
          setIndex((i) => (i + 1) % phrases.length);
        }, pause * 1.5);
    } else if (!deleting && length < chars.length) {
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
  }, [length, deleting, index, chars.length, phrases.length, typeSpeed, deleteSpeed, pause, loop]);

  return (
    <Tag style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))', color: 'var(--cg-fg, revert-layer)' }} className={\`typewriter \${className}\`}>
      <span className="typewriter__sr">{phrases.join('. ')}</span>
      <span aria-hidden="true">
        {chars.slice(0, length).join('')}
        <span className={\`typewriter__caret typewriter__caret--\${caret}\`} data-typing={length < chars.length || deleting ? '' : undefined} />
      </span>
    </Tag>
  );
}
`;export{e as default};