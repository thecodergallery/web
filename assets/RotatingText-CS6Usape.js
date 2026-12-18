var e=`import { useSyncExternalStore, useEffect, useLayoutEffect, useRef, useState } from 'react';\r
import './RotatingText.css';\r
\r
/**\r
 * RotatingText — cycles through words with a staggered letter roll\r
 * and a smooth width change. Zero dependencies.\r
 */\r
export interface RotatingTextProps {\r
  words?: string[];\r
  /** Ms each word stays. */\r
  interval?: number;\r
  /** Ms between letters. */\r
  stagger?: number;\r
  className?: string;\r
}\r
\r
export default function RotatingText({\r
  words = ['websites', 'products', 'brands'],\r
  interval = 2200,\r
  stagger = 30,\r
  className = '',\r
}: RotatingTextProps) {\r
  const reduced = useSyncExternalStore(watchMotion, readMotion, () => true);\r
  const [index, setIndex] = useState(0);\r
  const [width, setWidth] = useState('auto');\r
  const measureRef = useRef<HTMLSpanElement>(null);\r
\r
  useEffect(() => {\r
    if (reduced || words.length < 2) return;\r
    const id = setInterval(() => setIndex((i) => (i + 1) % words.length), interval);\r
    return () => clearInterval(id);\r
  }, [reduced, words.length, interval]);\r
\r
  useLayoutEffect(() => {\r
    if (measureRef.current) setWidth(\`\${measureRef.current.offsetWidth}px\`);\r
  }, [index, words]);\r
\r
  const word = words[index % words.length] || '';\r
\r
  return (\r
    <span className={\`rotating-text \${className}\`} style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))', color: 'var(--cg-fg, revert-layer)', width }}>\r
      <span ref={measureRef} className="rotating-text__measure" aria-hidden="true">\r
        {word}\r
      </span>\r
      <span style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} key={index} className="rotating-text__word">\r
        <span style={{ position: 'absolute', width: 1, height: 1, padding: 0, overflow: 'hidden', clipPath: 'inset(50%)', whiteSpace: 'nowrap' }}>{word}</span>\r
        {Array.from(word).map((ch, i) => (\r
          <span key={i} aria-hidden="true" className="rotating-text__char" style={{ animationDelay: \`\${i * stagger}ms\` }}>\r
            {ch === ' ' ? '\xA0' : ch}\r
          </span>\r
        ))}\r
      </span>\r
    </span>\r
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