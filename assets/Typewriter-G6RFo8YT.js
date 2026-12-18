var e=`import { useSyncExternalStore, useEffect, useState } from 'react';\r
import './Typewriter.css';\r
\r
/**\r
 * Typewriter — types a phrase, holds it, deletes it and types the next,\r
 * with a blinking caret. Screen readers get the full phrases. Inherits\r
 * your font and colour. Zero dependencies.\r
 */\r
export default function Typewriter({\r
  phrases = ['Hello, world.', 'Ship something today.'],\r
  typeSpeed = 70, // ms per letter\r
  deleteSpeed = 35, // ms per letter\r
  pause = 1600, // ms a finished phrase stays\r
  loop = true,\r
  caret = 'bar', // 'bar' | 'block' | 'underscore'\r
  as: Tag = 'span',\r
  className = '',\r
}) {\r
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
    let id;\r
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
    <Tag style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))', color: 'var(--cg-fg, revert-layer)' }} className={\`typewriter \${className}\`}>\r
      <span className="typewriter__sr">{phrases.join('. ')}</span>\r
      <span aria-hidden="true">\r
        {reduced ? phrase : chars.slice(0, length).join('')}\r
        <span className={\`typewriter__caret typewriter__caret--\${caret}\`} data-typing={length < chars.length || deleting ? '' : undefined} />\r
      </span>\r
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