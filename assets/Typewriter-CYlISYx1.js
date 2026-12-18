var e=`import { useSyncExternalStore, useEffect, useState, type ElementType } from 'react';\r
\r
/**\r
 * Typewriter — types a phrase, holds it, deletes it and types the next,\r
 * with a blinking caret. Screen readers get the full phrases. Inherits\r
 * your font and colour. Tailwind CSS (v3 or v4). Zero dependencies.\r
 */\r
export interface TypewriterProps {\r
  phrases?: string[];\r
  /** Ms per letter while typing. */\r
  typeSpeed?: number;\r
  /** Ms per letter while deleting. */\r
  deleteSpeed?: number;\r
  /** Ms a finished phrase stays. */\r
  pause?: number;\r
  loop?: boolean;\r
  caret?: 'bar' | 'block' | 'underscore';\r
  as?: ElementType;\r
  className?: string;\r
}\r
\r
const KEYFRAMES = \`@keyframes typewriter-blink{50%{opacity:0}}\r
@media (prefers-reduced-motion:reduce){[data-typewriter-caret]{animation:none!important}}\`;\r
\r
const CARETS = {\r
  bar: 'h-[0.9em] w-[0.08em] translate-y-[0.1em]',\r
  block: 'h-[0.9em] w-[0.55em] translate-y-[0.1em] opacity-[0.85]',\r
  underscore: 'h-[0.08em] w-[0.55em]',\r
};\r
\r
export default function Typewriter({\r
  phrases = ['Hello, world.', 'Ship something today.'],\r
  typeSpeed = 70,\r
  deleteSpeed = 35,\r
  pause = 1600,\r
  loop = true,\r
  caret = 'bar',\r
  as: Tag = 'span',\r
  className = '',\r
}: TypewriterProps) {\r
  const reduced = useSyncExternalStore(watchMotion, readMotion, () => true);\r
  const [index, setIndex] = useState(0);\r
  const [length, setLength] = useState(0);\r
  const [deleting, setDeleting] = useState(false);\r
  const phrase = phrases[index % phrases.length] || '';\r
  const chars = Array.from(phrase);\r
\r
  useEffect(() => {\r
    if (!phrases.length) return;\r
    if (reduced) return;\r
    const last = index % phrases.length === phrases.length - 1;\r
    let id: ReturnType<typeof setTimeout> | undefined;\r
    if (!deleting && length < chars.length) {\r
      id = setTimeout(() => setLength((n) => n + 1), typeSpeed * (0.6 + Math.random() * 0.8));\r
    } else if (!deleting) {\r
      if (loop || !last) id = setTimeout(() => setDeleting(true), pause);\r
    } else if (length > 0) {\r
      id = setTimeout(() => setLength((n) => n - 1), deleteSpeed);\r
    } else {\r
      id = setTimeout(() => {\r
        setDeleting(false);\r
        setIndex((i) => (i + 1) % phrases.length);\r
      }, typeSpeed * 3);\r
    }\r
    return () => clearTimeout(id);\r
  }, [reduced, length, deleting, index, chars.length, phrases.length, typeSpeed, deleteSpeed, pause, loop]);\r
\r
  return (\r
    <Tag style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))', color: 'var(--cg-fg, revert-layer)' }} className={\`whitespace-pre-wrap \${className}\`}>\r
      <style>{KEYFRAMES}</style>\r
      <span className="sr-only">{phrases.join('. ')}</span>\r
      <span aria-hidden="true">\r
        {reduced ? phrase : chars.slice(0, length).join('')}\r
        <span\r
          data-typewriter-caret=""\r
          className={\`ml-[0.06em] inline-block bg-current align-baseline \${CARETS[caret]}\`}\r
          // solid while letters are moving, blinking while it waits\r
          style={{ animation: length < chars.length || deleting ? 'none' : 'typewriter-blink 1.05s steps(1) infinite' }}\r
        />\r
      </span>\r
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