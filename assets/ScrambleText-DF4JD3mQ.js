var e=`import { useSyncExternalStore, useCallback, useEffect, useRef, useState, type ElementType } from 'react';\r
\r
\r
/**\r
 * ScrambleText — text that decrypts itself, left to right, out of random\r
 * glyphs. Plays when it scrolls into view and/or on hover. Tailwind CSS. Zero dependencies.\r
 */\r
export interface ScrambleTextProps {\r
  text?: string;\r
  trigger?: 'view' | 'hover' | 'both';\r
  /** Ms per frame. */\r
  speed?: number;\r
  /** Random frames before each letter settles. */\r
  scramble?: number;\r
  characters?: string;\r
  as?: ElementType;\r
  className?: string;\r
}\r
\r
export default function ScrambleText({\r
  text = 'Decrypting the future',\r
  trigger = 'both',\r
  speed = 30,\r
  scramble = 6,\r
  characters = '!<>-_\\\\/[]{}—=+*^?#ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789',\r
  as: Tag = 'span',\r
  className = '',\r
}: ScrambleTextProps) {\r
  const reduced = useSyncExternalStore(watchMotion, readMotion, () => true);\r
  const ref = useRef<HTMLElement>(null);\r
  const timer = useRef<ReturnType<typeof setInterval>>(undefined);\r
  const [out, setOut] = useState(text);\r
\r
  const play = useCallback(() => {\r
    clearInterval(timer.current);\r
    if (reduced) return;\r
    let frame = 0;\r
    const total = text.length + scramble;\r
    timer.current = setInterval(() => {\r
      const settled = Math.max(0, frame - scramble);\r
      setOut(\r
        Array.from(text)\r
          .map((ch, i) => {\r
            if (ch === ' ' || i < settled) return ch;\r
            return characters[Math.floor(Math.random() * characters.length)];\r
          })\r
          .join(''),\r
      );\r
      if (frame++ >= total) {\r
        clearInterval(timer.current);\r
        setOut(text);\r
      }\r
    }, speed);\r
  }, [reduced, text, speed, scramble, characters]);\r
\r
  const [previous, remember] = useState(text);\r
  if (previous !== text) {\r
    remember(text);\r
    setOut(text);\r
  }\r
  useEffect(() => {\r
    if (reduced || trigger === 'hover') return () => clearInterval(timer.current);\r
    const el = ref.current;\r
    if (!el) return;\r
    const io = new IntersectionObserver(([e]) => {\r
      if (e!.isIntersecting) {\r
        play();\r
        io.disconnect();\r
      }\r
    });\r
    io.observe(el);\r
    return () => {\r
      io.disconnect();\r
      clearInterval(timer.current);\r
    };\r
  }, [reduced, text, trigger, play]);\r
\r
  return (\r
    <Tag ref={ref} style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))', color: 'var(--cg-fg, revert-layer)' }} className={\`inline-block whitespace-pre-wrap tabular-nums \${className}\`} onMouseEnter={trigger !== 'view' ? play : undefined}>\r
      <span style={{ position: 'absolute', width: 1, height: 1, padding: 0, overflow: 'hidden', clipPath: 'inset(50%)', whiteSpace: 'nowrap' }}>{text}</span>\r
      <span aria-hidden="true">{reduced ? text : out}</span>\r
    </Tag>\r
  );\r
}\r
\r
const motionQuery = '(prefers-reduced-motion: reduce)';\r
const readMotion = () => window.matchMedia(motionQuery).matches;\r
function watchMotion(update: () => void) {\r
  const media = window.matchMedia(motionQuery);\r
  media.addEventListener('change', update);\r
  return () => media.removeEventListener('change', update);\r
}\r
`;export{e as default};