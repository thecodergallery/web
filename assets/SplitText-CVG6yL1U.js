var e=`import { useEffect, useRef, useState, type ElementType, type ReactNode } from 'react';

/**
 * SplitText — reveals text letter-by-letter (or word-by-word)
 * when it scrolls into view. Tailwind CSS (v3 or v4). Zero dependencies.
 */
export interface SplitTextProps {
  text?: string;
  splitBy?: 'chars' | 'words';
  /** Ms between each piece. */
  delay?: number;
  /** Ms for each piece. */
  duration?: number;
  from?: 'bottom' | 'top' | 'blur';
  threshold?: number;
  as?: ElementType;
  className?: string;
}

const HIDDEN = {
  bottom: 'opacity-0 [transform:perspective(5em)_rotateX(-90deg)] origin-top',
  top: 'opacity-0 [transform:perspective(5em)_rotateX(90deg)] origin-bottom',
  blur: 'opacity-0 [filter:blur(10px)] [transform:scale(1.15)]',
};
const SHOWN = 'opacity-100 [filter:none] [transform:none]';
const PIECE =
  'inline-block [transition-property:opacity,transform,filter] [transition-timing-function:cubic-bezier(0.3,1.5,0.5,1)] [will-change:opacity,transform] motion-reduce:opacity-100 motion-reduce:[filter:none] motion-reduce:[transform:none] motion-reduce:[transition:none]';

export default function SplitText({
  text = 'Hello, CoderGallery!',
  splitBy = 'chars',
  delay = 35,
  duration = 700,
  from = 'bottom',
  threshold = 0.2,
  as: Tag = 'p',
  className = '',
}: SplitTextProps) {
  const ref = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry!.isIntersecting) {
          setVisible(true);
          io.disconnect();
        }
      },
      { threshold },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);

  let index = 0;
  const piece = (content: ReactNode, key: string | number) => (
    <span
      key={key}
      className={\`\${PIECE} \${visible ? SHOWN : HIDDEN[from]}\`}
      style={{ transitionDelay: \`\${index++ * delay}ms\`, transitionDuration: \`\${duration}ms\` }}
    >
      {content}
    </span>
  );

  const words = text.split(' ');

  return (
    <Tag ref={ref} style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif))', color: 'var(--cg-fg, revert-layer)' }} className={\`m-0 \${className}\`}>
      <span style={{ position: 'absolute', width: 1, height: 1, padding: 0, overflow: 'hidden', clipPath: 'inset(50%)', whiteSpace: 'nowrap' }}>{text}</span>
      {words.map((word, w) => (
        <span key={w} aria-hidden="true">
          <span className="inline-block whitespace-nowrap">
            {splitBy === 'words' ? piece(word, w) : Array.from(word).map((char, c) => piece(char, \`\${w}-\${c}\`))}
          </span>
          {w < words.length - 1 && ' '}
        </span>
      ))}
    </Tag>
  );
}
`;export{e as default};