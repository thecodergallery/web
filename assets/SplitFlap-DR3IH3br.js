var e=`import { useEffect, useRef, useState } from 'react';\r
import './SplitFlap.css';\r
\r
const CHARSET = ' ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789.,:!?-&/';\r
\r
/** One tile. It steps through the alphabet until it shows its target. */\r
function Flap({ target, stepMs }) {\r
  const [cur, setCur] = useState(' ');\r
  const [prev, setPrev] = useState(' ');\r
  const [n, setN] = useState(0);\r
\r
  useEffect(() => {\r
    if (cur === target) return undefined;\r
    const id = setTimeout(() => {\r
      const i = CHARSET.indexOf(cur);\r
      const jump = i < 0 || CHARSET.indexOf(target) < 0 || window.matchMedia('(prefers-reduced-motion: reduce)').matches;\r
      const next = jump ? target : CHARSET[(i + 1) % CHARSET.length];\r
      setPrev(jump ? target : cur);\r
      setCur(next);\r
      setN((x) => x + 1);\r
    }, stepMs);\r
    return () => clearTimeout(id);\r
  }, [cur, target, stepMs]);\r
\r
  return (\r
    <span className="split-flap__tile">\r
      <span className="split-flap__half split-flap__half--top">\r
        <span className="split-flap__glyph">{cur}</span>\r
      </span>\r
      <span className="split-flap__half split-flap__half--bottom">\r
        <span className="split-flap__glyph">{prev}</span>\r
      </span>\r
      {n > 0 && (\r
        <>\r
          <span key={\`t\${n}\`} className="split-flap__half split-flap__half--top split-flap__leaf split-flap__leaf--top">\r
            <span className="split-flap__glyph">{prev}</span>\r
          </span>\r
          <span key={\`b\${n}\`} className="split-flap__half split-flap__half--bottom split-flap__leaf split-flap__leaf--bottom">\r
            <span className="split-flap__glyph">{cur}</span>\r
          </span>\r
        </>\r
      )}\r
    </span>\r
  );\r
}\r
\r
/**\r
 * SplitFlap — an airport departure board. Each tile flips through the\r
 * alphabet, one leaf at a time, until it lands on its letter, then the\r
 * board moves on to the next word. Starts when it scrolls into view.\r
 * Font size sets the tile size. Zero dependencies.\r
 */\r
export default function SplitFlap({\r
  words = ['DEPARTING', 'ON TIME', 'BOARDING'],\r
  interval = 3200, // ms a word stays after it lands\r
  stepMs = 60, // ms per flip\r
  length = 0, // tiles; 0 = the longest word\r
  tileColor = '#1B1B18',\r
  textColor = '#ECE8DF',\r
  className = '',\r
}) {\r
  const ref = useRef(null);\r
  const [active, setActive] = useState(false);\r
  const [index, setIndex] = useState(0);\r
  const list = words.length ? words.map((w) => String(w).toUpperCase()) : [''];\r
  const size = length || Math.max(...list.map((w) => w.length));\r
  const word = list[index % list.length];\r
  const shown = (active ? word : '').padEnd(size, ' ').slice(0, size);\r
\r
  useEffect(() => {\r
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setActive(true), { threshold: 0.3 });\r
    if (ref.current) io.observe(ref.current);\r
    return () => io.disconnect();\r
  }, []);\r
\r
  useEffect(() => {\r
    if (!active || list.length < 2) return undefined;\r
    // the longest a tile can take to land, plus the hold\r
    const id = setTimeout(() => setIndex((i) => (i + 1) % list.length), CHARSET.length * stepMs + interval);\r
    return () => clearTimeout(id);\r
  }, [active, index, list.length, stepMs, interval]);\r
\r
  return (\r
    <span\r
      ref={ref}\r
      className={\`split-flap \${className}\`}\r
      style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))', '--sf-tile': \`var(--cg-card, \${tileColor})\`, '--sf-text': \`var(--cg-fg, \${textColor})\`, '--sf-step': \`\${stepMs}ms\` }}\r
    >\r
      <span className="split-flap__sr" aria-live="polite">\r
        {word}\r
      </span>\r
      <span className="split-flap__board" aria-hidden="true">\r
        {Array.from(shown).map((c, i) => (\r
          <Flap key={i} target={c} stepMs={stepMs} />\r
        ))}\r
      </span>\r
    </span>\r
  );\r
}\r
`;export{e as default};