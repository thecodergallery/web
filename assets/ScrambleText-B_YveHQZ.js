var e=`import { useSyncExternalStore, useCallback, useEffect, useRef, useState } from 'react';\r
import './ScrambleText.css';\r
\r
/**\r
 * ScrambleText — text that decrypts itself, left to right, out of random\r
 * glyphs. Plays when it scrolls into view and/or on hover. Zero dependencies.\r
 */\r
export default function ScrambleText({\r
  text = 'Decrypting the future',\r
  trigger = 'both', // 'view' | 'hover' | 'both'\r
  speed = 30, // ms per frame\r
  scramble = 6, // random frames before each letter settles\r
  characters = '!<>-_\\\\/[]{}—=+*^?#ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789',\r
  as: Tag = 'span',\r
  className = '',\r
}) {\r
  const reduced = useSyncExternalStore(watchMotion, readMotion, () => true);\r
  const ref = useRef(null);\r
  const timer = useRef(0);\r
  const [out, setOut] = useState(text);\r
\r
  const play = useCallback(() => {\r
    clearInterval(timer.current);\r
    if (reduced) return;\r
    let frame = 0;\r
    const total = text.length * 1 + scramble;\r
    timer.current = setInterval(() => {\r
      const settled = Math.max(0, frame - scramble);\r
      setOut(\r
        Array.from(text)\r
          .map((ch, i) => {\r
            if (ch === ' ' || i < settled) return ch;\r
            return characters[Math.floor(Math.random() * characters.length)];\r
          })\r
          .join('')\r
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
    const io = new IntersectionObserver(([e]) => {\r
      if (e.isIntersecting) {\r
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
    <Tag\r
      ref={ref}\r
      style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))', color: 'var(--cg-fg, revert-layer)' }} className={\`scramble-text \${className}\`}\r
      onMouseEnter={trigger !== 'view' ? play : undefined}\r
    >\r
      <span style={{ position: 'absolute', width: 1, height: 1, padding: 0, overflow: 'hidden', clipPath: 'inset(50%)', whiteSpace: 'nowrap' }}>{text}</span>\r
      <span aria-hidden="true">{reduced ? text : out}</span>\r
    </Tag>\r
  );\r
}\r
\r
const motionQuery = '(prefers-reduced-motion: reduce)';\r
const readMotion = () => window.matchMedia(motionQuery).matches;\r
function watchMotion(update) {\r
  const media = window.matchMedia(motionQuery);\r
  media.addEventListener('change', update);\r
  return () => media.removeEventListener('change', update);\r
}\r
`;export{e as default};