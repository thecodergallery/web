var e=`import { useCallback, useEffect, useRef, useState, type ElementType } from 'react';


/**
 * ScrambleText — text that decrypts itself, left to right, out of random
 * glyphs. Plays when it scrolls into view and/or on hover. Tailwind CSS. Zero dependencies.
 */
export interface ScrambleTextProps {
  text?: string;
  trigger?: 'view' | 'hover' | 'both';
  /** Ms per frame. */
  speed?: number;
  /** Random frames before each letter settles. */
  scramble?: number;
  characters?: string;
  as?: ElementType;
  className?: string;
}

export default function ScrambleText({
  text = 'Decrypting the future',
  trigger = 'both',
  speed = 30,
  scramble = 6,
  characters = '!<>-_\\\\/[]{}—=+*^?#ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789',
  as: Tag = 'span',
  className = '',
}: ScrambleTextProps) {
  const ref = useRef<HTMLElement>(null);
  const timer = useRef<ReturnType<typeof setInterval>>(undefined);
  const [out, setOut] = useState(text);

  const play = useCallback(() => {
    clearInterval(timer.current);
    let frame = 0;
    const total = text.length + scramble;
    timer.current = setInterval(() => {
      const settled = Math.max(0, frame - scramble);
      setOut(
        Array.from(text)
          .map((ch, i) => {
            if (ch === ' ' || i < settled) return ch;
            return characters[Math.floor(Math.random() * characters.length)];
          })
          .join(''),
      );
      if (frame++ >= total) {
        clearInterval(timer.current);
        setOut(text);
      }
    }, speed);
  }, [text, speed, scramble, characters]);

  const [previous, remember] = useState(text);
  if (previous !== text) {
    remember(text);
    setOut(text);
  }
  useEffect(() => {
    if (trigger === 'hover') return;
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (e!.isIntersecting) {
        play();
        io.disconnect();
      }
    });
    io.observe(el);
    return () => {
      io.disconnect();
      clearInterval(timer.current);
    };
  }, [text, trigger, play]);

  return (
    <Tag ref={ref} aria-label={text} style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))', color: 'var(--cg-fg, revert-layer)' }} className={\`inline-block whitespace-pre-wrap tabular-nums \${className}\`} onMouseEnter={trigger !== 'view' ? play : undefined}>
      <span aria-hidden="true">{out}</span>
    </Tag>
  );
}
`;export{e as default};