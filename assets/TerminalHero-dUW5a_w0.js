var e=`import { useEffect, useRef, useState, type CSSProperties } from 'react';\r
import './TerminalHero.css';\r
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
 * TerminalHero — a full hero section. Headline, text and two buttons on\r
 * one side; a terminal on the other that replays your install, command by\r
 * command. Stacks on phones (it sizes itself to its own width, not the\r
 * window's). Dark or light theme. Zero dependencies.\r
 */\r
export interface TerminalHeroProps {\r
  /** Small pill above the headline. */\r
  eyebrow?: string;\r
  title?: string;\r
  text?: string;\r
  /** Main button text. Empty hides it. */\r
  primaryLabel?: string;\r
  primaryHref?: string;\r
  /** Second button text. Empty hides it. */\r
  secondaryLabel?: string;\r
  secondaryHref?: string;\r
  /** Small print under the buttons. */\r
  note?: string;\r
  /** Terminal lines. "$ " types a command, "✓ " is a success line, "# " a quiet note. */\r
  lines?: string[];\r
  terminalTitle?: string;\r
  /** Ms per typed letter. */\r
  typeSpeed?: number;\r
  /** Colour theme. */\r
  theme?: 'dark' | 'light';\r
  /** Accent colour for dots, highlights and buttons. */\r
  decoration?: 'default' | 'none';\r
  accent?: string;\r
  /** Minimum height of the section. */\r
  height?: string;\r
  className?: string;\r
}\r
\r
export default function TerminalHero({\r
  eyebrow = 'Version 2.0 is out',\r
  title = 'Ship your next idea tonight.',\r
  text = 'A tiny toolkit for fast React apps. One command to install, no config, nothing new to learn.',\r
  primaryLabel = 'Get started',\r
  primaryHref = '#',\r
  secondaryLabel = 'Read the docs',\r
  secondaryHref = '#',\r
  note = 'Free and open source. MIT licence.',\r
  lines = [\r
    '$ npm create tiny-app@latest',\r
    '# Scaffolding project in ./tiny-app',\r
    '$ cd tiny-app && npm install',\r
    'added 38 packages in 2s',\r
    '$ npm run dev',\r
    '✓ ready in 212 ms',\r
    '# Local: http://localhost:5173/',\r
  ],\r
  terminalTitle = 'zsh',\r
  typeSpeed = 42, // ms per letter\r
  theme = 'dark', // 'dark' | 'light'\r
  decoration = 'default',\r
  accent = '#50F3AE',\r
  height = '100svh', // min height of the section\r
  className = '',\r
}: TerminalHeroProps) {\r
  const rows = lines.map(parse);\r
  const termRef = useRef<HTMLDivElement>(null);\r
  const [active, setActive] = useState(false);\r
  const [still, setStill] = useState(false);\r
  const [line, setLine] = useState(0); // lines fully shown\r
  const [chars, setChars] = useState(0); // letters typed of the current command\r
\r
  useEffect(() => {\r
    const io = new IntersectionObserver(([e]) => e!.isIntersecting && setActive(true), { threshold: 0.3 });\r
    if (termRef.current) io.observe(termRef.current);\r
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
      id = setTimeout(() => {\r
        setLine(0);\r
        setChars(0);\r
      }, 3200);\r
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
          row.kind === 'cmd' ? 560 : 380,\r
        );\r
      }\r
    }\r
    return () => clearTimeout(id);\r
  }, [active, still, line, chars, lines, typeSpeed]);\r
\r
  const done = still ? rows.length : line;\r
\r
  return (\r
    <section\r
      className={\`terminal-hero \${className}\`}\r
      data-theme={theme}\r
      style={{ fontFamily: 'var(--cg-font-body, revert-layer)', '--cg-decoration': decoration === 'none' ? 'none' : undefined, '--th-accent': \`var(--cg-accent, \${accent})\`, '--th-h': height } as CSSProperties}\r
    >\r
      <div className="terminal-hero__inner">\r
        <div className="terminal-hero__copy">\r
          {eyebrow && (\r
            <span className="terminal-hero__eyebrow">\r
              <i className="terminal-hero__dot" aria-hidden="true" />\r
              {eyebrow}\r
            </span>\r
          )}\r
          <h1 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="terminal-hero__title">{title}</h1>\r
          {text && <p className="terminal-hero__text">{text}</p>}\r
          <div className="terminal-hero__actions">\r
            {primaryLabel && (\r
              <a className="terminal-hero__btn terminal-hero__btn--primary" href={primaryHref}>\r
                {primaryLabel}\r
                <span className="terminal-hero__arrow" aria-hidden="true">\r
                  →\r
                </span>\r
              </a>\r
            )}\r
            {secondaryLabel && (\r
              <a className="terminal-hero__btn terminal-hero__btn--ghost" href={secondaryHref}>\r
                {secondaryLabel}\r
              </a>\r
            )}\r
          </div>\r
          {note && <p className="terminal-hero__note">{note}</p>}\r
        </div>\r
\r
        <div className="terminal-hero__stage">\r
          <div style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} ref={termRef} className="terminal-hero__term">\r
            <div className="terminal-hero__bar">\r
              <span className="terminal-hero__lights" aria-hidden="true">\r
                <i />\r
                <i />\r
                <i />\r
              </span>\r
              <span className="terminal-hero__name">{terminalTitle}</span>\r
            </div>\r
            <pre className="terminal-hero__sr">{lines.join('\\n')}</pre>\r
            <div className="terminal-hero__body" aria-hidden="true">\r
              {rows.map((row, i) => {\r
                const shown = i < done || (i === done && row.kind === 'cmd' && active);\r
                const typed = i === done && row.kind === 'cmd' ? row.text.slice(0, chars) : row.text;\r
                const caret = !still && active && i === done && row.kind === 'cmd';\r
                return (\r
                  <div key={i} className={\`terminal-hero__line terminal-hero__line--\${row.kind}\`} data-hidden={!shown || undefined}>\r
                    {row.kind === 'cmd' && <span className="terminal-hero__prompt">$</span>}\r
                    {row.kind === 'ok' && <span className="terminal-hero__prompt">✓</span>}\r
                    <span>{typed}</span>\r
                    {caret && <span className="terminal-hero__caret" />}\r
                  </div>\r
                );\r
              })}\r
            </div>\r
          </div>\r
        </div>\r
      </div>\r
    </section>\r
  );\r
}\r
`;export{e as default};