var e=`import { useEffect, useRef, useState, type CSSProperties } from 'react';\r
\r
// "$ " starts a command, "✓ " a success line, "# " a quiet note; anything else is output\r
type Row = { kind: 'cmd' | 'ok' | 'dim' | 'out'; text: string };\r
\r
const KEYFRAMES = \`@keyframes terminal-blink{50%{opacity:0}}\r
[data-term-caret]{animation:terminal-blink 1s steps(1) infinite}\r
@media (prefers-reduced-motion:reduce){[data-term-caret]{animation:none}}\`;\r
\r
const LINE = { cmd: '', ok: 'text-[color:var(--cg-accent-text,color-mix(in_srgb,var(--cg-fg,#ece8df)_68%,var(--term-accent)))]', dim: 'opacity-[0.72]', out: 'opacity-[0.78]' };\r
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
 * from the start, so nothing jumps. Tailwind CSS (v3 or v4). Zero dependencies.\r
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
    <div ref={ref} className={\`w-full max-w-[640px] overflow-hidden rounded-[14px] border border-[var(--cg-paper,#ECE8DF)]/[0.12] bg-[color:var(--cg-bg,#1B1B18)] text-left text-[color:var(--cg-fg,#ECE8DF)] shadow-[0_24px_60px_-24px_rgba(0,0,0,0.6)] \${className}\`} style={{ fontFamily: 'var(--cg-font-body, revert-layer)', '--term-accent': \`var(--cg-accent, \${accent})\` } as CSSProperties}>\r
      <style>{KEYFRAMES}</style>\r
      <div className="relative flex h-[38px] items-center border-b border-[var(--cg-paper,#ECE8DF)]/[0.08] px-[14px]">\r
        <span className="flex gap-[7px]" aria-hidden="true">\r
          <i className="h-[11px] w-[11px] rounded-full bg-[var(--cg-paper,#ECE8DF)]/[0.16]" />\r
          <i className="h-[11px] w-[11px] rounded-full bg-[var(--cg-paper,#ECE8DF)]/[0.16]" />\r
          <i className="h-[11px] w-[11px] rounded-full bg-[var(--cg-paper,#ECE8DF)]/[0.16]" />\r
        </span>\r
        <span style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="absolute left-1/2 -translate-x-1/2 font-mono text-[12px] font-medium leading-none tracking-[0.04em] opacity-75">{title}</span>\r
      </div>\r
      <pre className="sr-only">{lines.join('\\n')}</pre>\r
      <div style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="px-5 pb-[22px] pt-[18px] font-mono text-[13.5px] leading-[1.75]" aria-hidden="true">\r
        {rows.map((row, i) => {\r
          const shown = i < done || (i === done && row.kind === 'cmd' && active);\r
          const text = i === done && row.kind === 'cmd' ? row.text.slice(0, chars) : row.text;\r
          const caret = !still && active && i === done && row.kind === 'cmd';\r
          return (\r
            <div key={i} className={\`flex min-h-[1.75em] gap-[0.7em] whitespace-pre-wrap break-words \${LINE[row.kind]} \${shown ? '' : 'invisible'}\`}>\r
              {row.kind === 'cmd' && <span className="text-[color:var(--cg-accent-text,color-mix(in_srgb,var(--cg-fg,#ece8df)_68%,var(--term-accent)))]">{prompt}</span>}\r
              {row.kind === 'ok' && <span className="text-[color:var(--cg-accent-text,color-mix(in_srgb,var(--cg-fg,#ece8df)_68%,var(--term-accent)))]">✓</span>}\r
              <span>{text}</span>\r
              {caret && <span data-term-caret="" className="-ml-[0.55em] inline-block h-[1.2em] w-[0.6em] self-center bg-current opacity-[0.85]" />}\r
            </div>\r
          );\r
        })}\r
      </div>\r
    </div>\r
  );\r
}\r
`;export{e as default};