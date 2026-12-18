var e=`import { useEffect, useRef, useState, type CSSProperties } from 'react';\r
\r
// "$ " starts a command, "✓ " a success line, "# " a quiet note; anything else is output\r
type Row = { kind: 'cmd' | 'ok' | 'dim' | 'out'; text: string };\r
\r
const LINE = { cmd: '', ok: 'text-[color:var(--th-accent)]', dim: 'opacity-[0.42]', out: 'opacity-[0.72]' };\r
\r
const parse = (line: string): Row => {\r
  if (line.startsWith('$ ')) return { kind: 'cmd', text: line.slice(2) };\r
  if (line.startsWith('✓ ')) return { kind: 'ok', text: line.slice(2) };\r
  if (line.startsWith('# ')) return { kind: 'dim', text: line.slice(2) };\r
  return { kind: 'out', text: line };\r
};\r
\r
const STYLES = \`[data-terminal-hero]{--th-bg:var(--cg-bg, #071611);--th-fg:var(--cg-fg, #eefff7);--th-muted:var(--cg-muted, rgba(236,232,223,.64));--th-line:var(--cg-border, rgba(236,232,223,.14));--th-term:#1b1b18}\r
[data-terminal-hero][data-theme=light]{--th-bg:var(--cg-bg, #f4f1ea);--th-fg:var(--cg-fg, #121210);--th-muted:var(--cg-muted, rgba(18,18,16,.64));--th-line:var(--cg-border, rgba(18,18,16,.14));--th-term:#161614}\r
@container (min-width:760px){[data-th-inner]{grid-template-columns:minmax(0,1.05fr) minmax(0,1fr)}}\r
[data-th-line]{animation:terminal-hero-in .35s ease both}\r
[data-th-line][data-hidden]{visibility:hidden;animation:none}\r
[data-th-caret]{animation:terminal-hero-blink 1s steps(1) infinite}\r
@keyframes terminal-hero-in{from{opacity:0;transform:translateY(4px)}}\r
@keyframes terminal-hero-blink{50%{opacity:0}}\r
@media (prefers-reduced-motion:reduce){[data-th-line],[data-th-caret]{animation:none}}\r
[data-terminal-hero] {background-image: var(--cg-decoration, linear-gradient(var(--th-line) 1px, transparent 1px)),var(--cg-decoration, linear-gradient(90deg,var(--th-line) 1px,transparent 1px)); background-size: 56px 56px;}\r
[data-terminal-hero] > div {background: var(--cg-decoration, radial-gradient(ellipse at 32% 50%,var(--th-bg) 13%,transparent 77%));}\r
[data-terminal-hero] h1 {font-family: ui-monospace,monospace; letter-spacing: -.075em; font-weight: 700;}\r
[data-terminal-hero] a {border-radius: 8px;}\`;\r
\r
/**\r
 * TerminalHero — a full hero section. Headline, text and two buttons on\r
 * one side; a terminal on the other that replays your install, command by\r
 * command. Stacks on phones (it sizes itself to its own width, not the\r
 * window's). Dark or light theme. Tailwind CSS (v3 or v4). Zero dependencies.\r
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
      data-terminal-hero="" className={\`relative flex min-h-[var(--th-h,100svh)] items-center overflow-hidden bg-[var(--th-bg)] text-[color:var(--th-fg)] [container-type:inline-size] \${className}\`}\r
      data-theme={theme}\r
      style={{ fontFamily: 'var(--cg-font-body, revert-layer)', '--cg-decoration': decoration === 'none' ? 'none' : undefined, '--th-accent': \`var(--cg-accent, \${accent})\`, '--th-h': height } as CSSProperties}\r
    >\r
      <style>{STYLES}</style>\r
      <div data-th-inner className="mx-auto grid w-full max-w-[1240px] items-center gap-[clamp(44px,7cqi,80px)] px-[clamp(20px,6cqi,72px)] py-[clamp(56px,9cqi,120px)]">\r
        <div className="min-w-0">\r
          {eyebrow && (\r
            <span className="inline-flex items-center gap-2.5 rounded-full border border-[color:var(--th-line)] py-1.5 pl-2.5 pr-3.5 text-[13px] leading-[1.4] text-[color:var(--th-muted)]">\r
              <i className="h-2 w-2 rounded-full bg-[var(--th-accent)]" aria-hidden="true" />\r
              {eyebrow}\r
            </span>\r
          )}\r
          <h1 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="mb-0 mt-[26px] text-[clamp(2.5rem,7.2cqi,4.9rem)] font-semibold leading-[0.98] tracking-[-0.04em] [text-wrap:balance]">{title}</h1>\r
          {text && <p className="mb-0 mt-[22px] max-w-[34em] text-[clamp(1rem,1.7cqi,1.1875rem)] leading-[1.55] text-[color:var(--th-muted)]">{text}</p>}\r
          <div className="mt-[34px] flex flex-wrap gap-3">\r
            {primaryLabel && (\r
              <a className="group inline-flex h-[50px] items-center gap-2.5 rounded-full bg-[var(--th-fg)] px-6 text-[15px] font-medium text-[color:var(--th-bg)] no-underline transition-colors focus-visible:transition-none duration-200 hover:bg-[var(--th-accent)] hover:text-[var(--cg-ink,#121210)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[color:var(--cg-focus,var(--th-fg))]" href={primaryHref}>\r
                {primaryLabel}\r
                <span className="transition-transform duration-[250ms] group-hover:translate-x-[3px]" aria-hidden="true">\r
                  →\r
                </span>\r
              </a>\r
            )}\r
            {secondaryLabel && (\r
              <a className="inline-flex h-[50px] items-center rounded-full border border-[color:var(--th-line)] px-6 text-[15px] font-medium text-[color:inherit] no-underline transition-colors focus-visible:transition-none duration-200 hover:border-[color:var(--th-fg)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[color:var(--cg-focus,var(--th-fg))]" href={secondaryHref}>\r
                {secondaryLabel}\r
              </a>\r
            )}\r
          </div>\r
          {note && <p className="mb-0 mt-[22px] text-[13px] text-[color:var(--th-muted)]">{note}</p>}\r
        </div>\r
\r
        <div className="relative pb-4 pr-4">\r
          <i aria-hidden="true" className="absolute inset-[16px_0_0_16px] rounded-[18px] bg-[var(--th-accent)]" />\r
          <div style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} ref={termRef} className="relative overflow-hidden rounded-[18px] border border-[rgba(236,232,223,0.1)] bg-[var(--th-term)] text-left font-mono text-[clamp(12.5px,1.5cqi,14.5px)] text-[var(--cg-paper,#ece8df)]">\r
            <div className="relative flex h-[46px] items-center border-b border-[rgba(236,232,223,0.08)] px-[18px]">\r
              <span className="flex gap-2 [&>i]:h-[11px] [&>i]:w-[11px] [&>i]:rounded-full [&>i]:bg-[rgba(236,232,223,0.18)]" aria-hidden="true">\r
                <i />\r
                <i />\r
                <i />\r
              </span>\r
              <span className="absolute left-1/2 -translate-x-1/2 text-xs text-[rgba(236,232,223,0.45)]">{terminalTitle}</span>\r
            </div>\r
            <pre className="sr-only">{lines.join('\\n')}</pre>\r
            <div className="px-6 pb-7 pt-[22px] leading-[1.95]" aria-hidden="true">\r
              {rows.map((row, i) => {\r
                const shown = i < done || (i === done && row.kind === 'cmd' && active);\r
                const typed = i === done && row.kind === 'cmd' ? row.text.slice(0, chars) : row.text;\r
                const caret = !still && active && i === done && row.kind === 'cmd';\r
                return (\r
                  <div key={i} data-th-line className={\`flex min-h-[1.95em] gap-[0.75em] [overflow-wrap:anywhere] \${LINE[row.kind]}\`} data-hidden={!shown || undefined}>\r
                    {row.kind === 'cmd' && <span className="text-[color:var(--th-accent)]">$</span>}\r
                    {row.kind === 'ok' && <span className="text-[color:var(--th-accent)]">✓</span>}\r
                    <span>{typed}</span>\r
                    {caret && <span data-th-caret className="my-auto -ml-[0.6em] inline-block h-[1.15em] w-[0.55em] bg-[var(--th-accent)]" />}\r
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