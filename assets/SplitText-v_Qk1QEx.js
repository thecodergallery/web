var e=`import { useEffect, useRef, useState } from 'react';
import './SplitText.css';

/**
 * SplitText — reveals text letter-by-letter (or word-by-word)
 * when it scrolls into view. Zero dependencies.
 */
/** @param {Record<string, any>} props */
export default function SplitText({
  text = 'Hello, CoderGallery!',
  splitBy = 'chars', // 'chars' | 'words'
  delay = 35, // ms between each piece
  duration = 700, // ms for each piece
  from = 'bottom', // 'bottom' | 'top' | 'blur'
  threshold = 0.2,
  as: Tag = 'p',
  className = '',
}) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          io.disconnect();
        }
      },
      { threshold }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);

  let index = 0;
  const piece = (content, key) => (
    <span
      key={key}
      className="split-text__piece"
      style={{
        transitionDelay: \`\${index++ * delay}ms\`,
        transitionDuration: \`\${duration}ms\`,
      }}
    >
      {content}
    </span>
  );

  const words = text.split(' ');

  return (
    <Tag
      ref={ref}
      style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif))', color: 'var(--cg-fg, revert-layer)' }} className={\`split-text split-text--\${from} \${visible ? 'is-visible' : ''} \${className}\`}
    >
      <span style={{ position: 'absolute', width: 1, height: 1, padding: 0, overflow: 'hidden', clipPath: 'inset(50%)', whiteSpace: 'nowrap' }}>{text}</span>
      {words.map((word, w) => (
        <span key={w} aria-hidden="true">
          <span style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif))' }} className="split-text__word">
            {splitBy === 'words'
              ? piece(word, w)
              : Array.from(word).map((char, c) => piece(char, \`\${w}-\${c}\`))}
          </span>
          {w < words.length - 1 && ' '}
        </span>
      ))}
    </Tag>
  );
}
`;export{e as default};