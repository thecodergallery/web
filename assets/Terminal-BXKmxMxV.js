var e=`import { useEffect, useRef, useState, type CSSProperties } from 'react';\r
import './Terminal.css';\r
\r
// "$ " starts a command, "✓ " a success line, "# " a quiet note; anything else is output\r
type Row = { kind: 'cmd' | 'ok' | 'dim' | 'out'; text: string };\r
\r
const parse = (line: string): Row => {\r
  if (line.startsWith('$ ')) return { kind: 'cmd', text: line.slice(2) };\r
  if (line.startsWith('✓ ')) return { kind: 'ok', text: line.slice(2) };\r
  if (line.startsWith('# ')) return { kind: 'dim', text: line.slice(2) };\r
  return { kind: 'out', text: line };\r
};\r
\r
/**\r
 * Terminal — a terminal window that replays a session. Commands type\r
 * themselves out letter by letter, output lands line by line, then it\r
 * loops. Starts when it scrolls into view. Space for every line is kept\r
 * from the start, so nothing jumps. Zero dependencies.\r
 */\r
export interface TerminalProps {\r
  /** Session lines. "$ " starts a command, "✓ " a success line, "# " a quiet note. */\r
  lines?: string[];\r
  title?: string;\r
  prompt?: string;\r
  /** Ms per letter. */\r
  typeSpeed?: number;\r
  /** Ms between lines. */\r
  lineDelay?: number;\r
  loop?: boolean;\r
  /** Prompt and success colour. */\r
  accent?: string;\r
  className?: string;\r
}\r
\r
export default function Terminal({\r
  lines = [\r
    '$ npm create vite@latest my-app',\r
    '# Scaffolding project in ./my-app',\r
    '$ cd my-app && npm install',\r
    'added 214 packages in 6s',\r
    '$ npm run dev',\r
    '✓ ready in 312 ms',\r
    '# Local: http://localhost:5173/',\r
  ],\r
  title = 'zsh',\r
  prompt = '$',\r
  typeSpeed = 42,\r
  lineDelay = 420,\r
  loop = true,\r
  accent = '#B3C7A6',\r
  className = '',\r
}: TerminalProps) {\r
  const rows = lines.map(parse);\r
  const ref = useRef<HTMLDivElement>(null);\r
  const [active, setActive] = useState(false);\r
  const [line, setLine] = useState(0); // lines fully shown\r
  const [chars, setChars] = useState(0); // letters typed of the current command\r
  const [still, setStill] = useState(false);\r
\r
  useEffect(() => {\r
    const io = new IntersectionObserver(([e]) => e!.isIntersecting && setActive(true), { threshold: 0.35 });\r
    if (ref.current) io.observe(ref.current);\r
    const id = setTimeout(() => setStill(window.matchMedia('(prefers-reduced-motion: reduce)').matches));\r
    return () => {\r
      io.disconnect();\r
      clearTimeout(id);\r
    };\r
  }, []);\r
\r
  useEffect(() => {\r
    if (!active || still) return undefined;\r
    let id: ReturnType<typeof setTimeout> | undefined;\r
    if (line >= lines.length) {\r
      if (loop)\r
        id = setTimeout(() => {\r
          setLine(0);\r
          setChars(0);\r
        }, 2600);\r
    } else {\r
      const row = parse(lines[line]!);\r
      if (row.kind === 'cmd' && chars < row.text.length) {\r
        id = setTimeout(() => setChars((c) => c + 1), typeSpeed * (0.6 + Math.random() * 0.8));\r
      } else {\r
        id = setTimeout(\r
          () => {\r
            setLine((l) => l + 1);\r
            setChars(0);\r
          },\r
          row.kind === 'cmd' ? lineDelay * 1.4 : lineDelay,\r
        );\r
      }\r
    }\r
    return () => clearTimeout(id);\r
  }, [active, still, line, chars, lines, loop, typeSpeed, lineDelay]);\r
\r
  const done = still ? rows.length : line;\r
\r
  return (\r
    <div ref={ref} className={\`terminal \${className}\`} style={{ fontFamily: 'var(--cg-font-body, revert-layer)', '--term-accent': \`var(--cg-accent, \${accent})\` } as CSSProperties}>\r
      <div className="terminal__bar">\r
        <span className="terminal__dots" aria-hidden="true">\r
          <i />\r
          <i />\r
          <i />\r
        </span>\r
        <span style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="terminal__title">{title}</span>\r
      </div>\r
      <pre className="terminal__sr">{lines.join('\\n')}</pre>\r
      <div className="terminal__body" aria-hidden="true">\r
        {rows.map((row, i) => {\r
          const shown = i < done || (i === done && row.kind === 'cmd' && active);\r
          const text = i === done && row.kind === 'cmd' ? row.text.slice(0, chars) : row.text;\r
          const caret = !still && active && i === done && row.kind === 'cmd';\r
          return (\r
            <div key={i} className={\`terminal__line terminal__line--\${row.kind}\`} data-hidden={!shown || undefined}>\r
              {row.kind === 'cmd' && <span className="terminal__prompt">{prompt}</span>}\r
              {row.kind === 'ok' && <span className="terminal__tick">✓</span>}\r
              <span>{text}</span>\r
              {caret && <span className="terminal__caret" />}\r
            </div>\r
          );\r
        })}\r
      </div>\r
    </div>\r
  );\r
}\r
`;export{e as default};