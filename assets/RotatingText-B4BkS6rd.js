var e=`import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import './RotatingText.css';

/**
 * RotatingText — cycles through words with a staggered letter roll
 * and a smooth width change. Zero dependencies.
 */
export interface RotatingTextProps {
  words?: string[];
  /** Ms each word stays. */
  interval?: number;
  /** Ms between letters. */
  stagger?: number;
  className?: string;
}

export default function RotatingText({
  words = ['websites', 'products', 'brands'],
  interval = 2200,
  stagger = 30,
  className = '',
}: RotatingTextProps) {
  const [index, setIndex] = useState(0);
  const [width, setWidth] = useState('auto');
  const measureRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (words.length < 2) return;
    const id = setInterval(() => setIndex((i) => (i + 1) % words.length), interval);
    return () => clearInterval(id);
  }, [words.length, interval]);

  useLayoutEffect(() => {
    if (measureRef.current) setWidth(\`\${measureRef.current.offsetWidth}px\`);
  }, [index, words]);

  const word = words[index % words.length] || '';

  return (
    <span className={\`rotating-text \${className}\`} style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))', color: 'var(--cg-fg, revert-layer)', width }} aria-live="polite">
      <span ref={measureRef} className="rotating-text__measure" aria-hidden="true">
        {word}
      </span>
      <span style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} key={index} className="rotating-text__word" aria-label={word}>
        {Array.from(word).map((ch, i) => (
          <span key={i} aria-hidden="true" className="rotating-text__char" style={{ animationDelay: \`\${i * stagger}ms\` }}>
            {ch === ' ' ? '\xA0' : ch}
          </span>
        ))}
      </span>
    </span>
  );
}
`;export{e as default};