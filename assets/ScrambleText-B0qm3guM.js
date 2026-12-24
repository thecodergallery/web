var e=`import { useSyncExternalStore, useCallback, useEffect, useRef, useState } from 'react';

/**
 * ScrambleText — text that decrypts itself, left to right, out of random
 * glyphs. Plays when it scrolls into view and/or on hover. Tailwind CSS. Zero dependencies.
 */

/** @param {Record<string, any>} props */
export default function ScrambleText({
  text = 'Decrypting the future',
  trigger = 'both',
  speed = 30,
  scramble = 6,
  characters = '!<>-_\\\\/[]{}—=+*^?#ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789',
  as: Tag = 'span',
  className = '',
}) {
  const reduced = useSyncExternalStore(watchMotion, readMotion, () => true);
  const ref = useRef(null);
  const timer = useRef(undefined);
  const [out, setOut] = useState(text);

  const play = useCallback(() => {
    clearInterval(timer.current);
    if (reduced) return;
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
  }, [reduced, text, speed, scramble, characters]);

  const [previous, remember] = useState(text);
  if (previous !== text) {
    remember(text);
    setOut(text);
  }
  useEffect(() => {
    if (reduced || trigger === 'hover') return () => clearInterval(timer.current);
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        play();
        io.disconnect();
      }
    });
    io.observe(el);
    return () => {
      io.disconnect();
      clearInterval(timer.current);
    };
  }, [reduced, text, trigger, play]);

  return (
    <Tag
      ref={ref}
      style={{
        fontFamily:
          'var(--cg-font-display, var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif))',
        color: 'var(--cg-fg, revert-layer)',
      }}
      className={\`inline-block whitespace-pre-wrap tabular-nums \${className}\`}
      onMouseEnter={trigger !== 'view' ? play : undefined}
    >
      <span
        style={{
          position: 'absolute',
          width: 1,
          height: 1,
          padding: 0,
          overflow: 'hidden',
          clipPath: 'inset(50%)',
          whiteSpace: 'nowrap',
        }}
      >
        {text}
      </span>
      <span aria-hidden="true">
        {reduced || out === text
          ? text
          : // The real letters keep their place while others are shown over them, so the text never changes size.
            Array.from(out).map((shown, i) => {
              const real = Array.from(text)[i] ?? '';
              if (shown === real) return <span key={i}>{real}</span>;
              return (
                <span key={i} style={{ position: 'relative' }}>
                  <span style={{ visibility: 'hidden' }}>{real}</span>
                  <span
                    style={{
                      position: 'absolute',
                      top: 0,
                      left: '50%',
                      lineHeight: 'normal',
                      transform: 'translateX(-50%)',
                    }}
                  >
                    {shown}
                  </span>
                </span>
              );
            })}
      </span>
    </Tag>
  );
}

const motionQuery = '(prefers-reduced-motion: reduce)';
const readMotion = () => window.matchMedia(motionQuery).matches;
function watchMotion(update) {
  const media = window.matchMedia(motionQuery);
  media.addEventListener('change', update);
  return () => media.removeEventListener('change', update);
}
`;export{e as default};