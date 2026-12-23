var e=`import { useEffect, useRef, useState, type CSSProperties } from 'react';
import './TerminalHero.css';

// "$ " starts a command, "✓ " a success line, "# " a quiet note; anything else is output
type Row = { kind: 'cmd' | 'ok' | 'dim' | 'out'; text: string };

const parse = (line: string): Row => {
  if (line.startsWith('$ ')) return { kind: 'cmd', text: line.slice(2) };
  if (line.startsWith('✓ ')) return { kind: 'ok', text: line.slice(2) };
  if (line.startsWith('# ')) return { kind: 'dim', text: line.slice(2) };
  return { kind: 'out', text: line };
};

/**
 * TerminalHero — a full hero section. Headline, text and two buttons on
 * one side; a terminal on the other that replays your install, command by
 * command. Stacks on phones (it sizes itself to its own width, not the
 * window's). Dark or light theme. Zero dependencies.
 */
export interface TerminalHeroProps {
  /** Small pill above the headline. */
  eyebrow?: string;
  title?: string;
  text?: string;
  /** Main button text. Empty hides it. */
  primaryLabel?: string;
  primaryHref?: string;
  /** Second button text. Empty hides it. */
  secondaryLabel?: string;
  secondaryHref?: string;
  /** Small print under the buttons. */
  note?: string;
  /** Terminal lines. "$ " types a command, "✓ " is a success line, "# " a quiet note. */
  lines?: string[];
  terminalTitle?: string;
  /** Ms per typed letter. */
  typeSpeed?: number;
  /** Colour theme. */
  theme?: 'dark' | 'light';
  /** Accent colour for dots, highlights and buttons. */
  decoration?: 'default' | 'none';
  accent?: string;
  /** Minimum height of the section. */
  height?: string;
  /** Anchor for links such as #pricing. */
  id?: string;
  className?: string;
}

export default function TerminalHero({
  eyebrow = 'Version 2.0 is out',
  title = 'Ship your next idea tonight.',
  text = 'A tiny toolkit for fast React apps. One command to install, no config, nothing new to learn.',
  primaryLabel = 'Get started',
  primaryHref = '#',
  secondaryLabel = 'Read the docs',
  secondaryHref = '#',
  note = 'Free and open source. MIT licence.',
  lines = [
    '$ npm create tiny-app@latest',
    '# Scaffolding project in ./tiny-app',
    '$ cd tiny-app && npm install',
    'added 38 packages in 2s',
    '$ npm run dev',
    '✓ ready in 212 ms',
    '# Local: http://localhost:5173/',
  ],
  terminalTitle = 'zsh',
  typeSpeed = 42, // ms per letter
  theme = 'dark', // 'dark' | 'light'
  decoration = 'none',
  accent = '#FF5A1F',
  height = '100svh', // min height of the section
  id: anchor,
  className = '',
}: TerminalHeroProps) {
  const rows = lines.map(parse);
  const termRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);
  const [still, setStill] = useState(false);
  const [line, setLine] = useState(0); // lines fully shown
  const [chars, setChars] = useState(0); // letters typed of the current command

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => e!.isIntersecting && setActive(true), { threshold: 0.3 });
    if (termRef.current) io.observe(termRef.current);
    const id = setTimeout(() => setStill(window.matchMedia('(prefers-reduced-motion: reduce)').matches));
    return () => {
      io.disconnect();
      clearTimeout(id);
    };
  }, []);

  useEffect(() => {
    if (!active || still) return undefined;
    let id: ReturnType<typeof setTimeout> | undefined;
    if (line >= lines.length) {
      id = setTimeout(() => {
        setLine(0);
        setChars(0);
      }, 3200);
    } else {
      const row = parse(lines[line]!);
      if (row.kind === 'cmd' && chars < row.text.length) {
        id = setTimeout(() => setChars((c) => c + 1), typeSpeed * (0.6 + Math.random() * 0.8));
      } else {
        id = setTimeout(
          () => {
            setLine((l) => l + 1);
            setChars(0);
          },
          row.kind === 'cmd' ? 560 : 380,
        );
      }
    }
    return () => clearTimeout(id);
  }, [active, still, line, chars, lines, typeSpeed]);

  const done = still ? rows.length : line;

  return (
    <section id={anchor} data-mech="terminal-hero"
      className={\`terminal-hero \${className}\`}
      data-theme={theme}
      style={{ fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)', '--cg-decoration': decoration === 'none' ? 'none' : undefined, '--th-accent': \`var(--cg-accent, \${accent})\`, '--th-h': height } as CSSProperties}
    >
      <div className="terminal-hero__inner">
        <div className="terminal-hero__copy">
          {eyebrow && (
            <span className="terminal-hero__eyebrow">
              <i data-m="lamp" className="terminal-hero__dot" aria-hidden="true" />
              {eyebrow}
            </span>
          )}
          <h1 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif))' }} className="terminal-hero__title">{title}</h1>
          {text && <p className="terminal-hero__text">{text}</p>}
          <div className="terminal-hero__actions">
            {primaryLabel && (
              <a className="terminal-hero__btn terminal-hero__btn--primary" href={primaryHref}>
                {primaryLabel}
                <span className="terminal-hero__arrow" aria-hidden="true">
                  →
                </span>
              </a>
            )}
            {secondaryLabel && (
              <a data-m="key" className="terminal-hero__btn terminal-hero__btn--ghost" href={secondaryHref}>
                {secondaryLabel}
              </a>
            )}
          </div>
          {note && <p className="terminal-hero__note">{note}</p>}
        </div>

        <div className="terminal-hero__stage">
          <div data-m="slab" style={{ fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)' }} ref={termRef} className="terminal-hero__term">
            <div className="terminal-hero__bar">
              <span className="terminal-hero__lights" aria-hidden="true">
                <i />
                <i />
                <i />
              </span>
              <span className="terminal-hero__name">{terminalTitle}</span>
            </div>
            <pre className="terminal-hero__sr">{lines.join('\\n')}</pre>
            <div className="terminal-hero__body" aria-hidden="true">
              {rows.map((row, i) => {
                const shown = i < done || (i === done && row.kind === 'cmd' && active);
                const typed = i === done && row.kind === 'cmd' ? row.text.slice(0, chars) : row.text;
                const caret = !still && active && i === done && row.kind === 'cmd';
                return (
                  <div key={i} className={\`terminal-hero__line terminal-hero__line--\${row.kind}\`} data-hidden={!shown || undefined}>
                    {row.kind === 'cmd' && <span className="terminal-hero__prompt">$</span>}
                    {row.kind === 'ok' && <span className="terminal-hero__prompt">✓</span>}
                    <span>{typed}</span>
                    {caret && <span className="terminal-hero__caret" />}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
`;export{e as default};