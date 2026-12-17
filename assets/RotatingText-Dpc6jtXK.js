var e=`import { useSyncExternalStore, useEffect, useLayoutEffect, useRef, useState } from 'react';\r
\r
/**\r
 * RotatingText — cycles through words with a staggered letter roll\r
 * and a smooth width change. Tailwind CSS (v3 or v4). Zero dependencies.\r
 */\r
const KEYFRAMES = \`@keyframes rotating-text-in{from{transform:translateY(110%);opacity:0;filter:blur(6px)}to{transform:none;opacity:1;filter:none}}\r
@media (prefers-reduced-motion:reduce){[data-rotating-char]{animation:none!important}}\`;\r
\r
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
    <span\r
      className={\`relative inline-flex overflow-hidden pb-[0.08em] align-bottom [transition:width_0.5s_cubic-bezier(0.2,0.8,0.2,1)] \${className}\`}\r
      style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))', color: 'var(--cg-fg, revert-layer)', width }}\r
    >\r
      <style>{KEYFRAMES}</style>\r
      <span ref={measureRef} className="pointer-events-none invisible absolute whitespace-pre" aria-hidden="true">\r
        {word}\r
      </span>\r
      <span key={index} className="inline-flex whitespace-pre">\r
        <span style={{ position: 'absolute', width: 1, height: 1, padding: 0, overflow: 'hidden', clipPath: 'inset(50%)', whiteSpace: 'nowrap' }}>{word}</span>\r
        {Array.from(word).map((ch, i) => (\r
          <span\r
            key={i}\r
            aria-hidden="true"\r
            data-rotating-char=""\r
            className="inline-block"\r
            style={{ animation: \`rotating-text-in 0.6s cubic-bezier(0.2, 0.8, 0.2, 1) \${i * stagger}ms both\` }}\r
          >\r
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