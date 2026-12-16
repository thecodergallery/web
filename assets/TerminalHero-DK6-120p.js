var e=`import { useEffect, useRef, useState, type CSSProperties } from 'react';

// "$ " starts a command, "✓ " a success line, "# " a quiet note; anything else is output
type Row = { kind: 'cmd' | 'ok' | 'dim' | 'out'; text: string };

const LINE = { cmd: '', ok: 'text-[color:var(--th-accent)]', dim: 'opacity-[0.42]', out: 'opacity-[0.72]' };

const parse = (line: string): Row => {
  if (line.startsWith('$ ')) return { kind: 'cmd', text: line.slice(2) };
  if (line.startsWith('✓ ')) return { kind: 'ok', text: line.slice(2) };
  if (line.startsWith('# ')) return { kind: 'dim', text: line.slice(2) };
  return { kind: 'out', text: line };
};

const STYLES = \`[data-terminal-hero]{--th-bg:var(--cg-bg, #071611);--th-fg:var(--cg-fg, #eefff7);--th-muted:var(--cg-muted, rgba(236,232,223,.64));--th-line:var(--cg-border, rgba(236,232,223,.14));--th-term:#1b1b18}
[data-terminal-hero][data-theme=light]{--th-bg:var(--cg-bg, #f4f1ea);--th-fg:var(--cg-fg, #121210);--th-muted:var(--cg-muted, rgba(18,18,16,.64));--th-line:var(--cg-border, rgba(18,18,16,.14));--th-term:#161614}
@container (min-width:760px){[data-th-inner]{grid-template-columns:minmax(0,1.05fr) minmax(0,1fr)}}
[data-th-line]{animation:terminal-hero-in .35s ease both}
[data-th-line][data-hidden]{visibility:hidden;animation:none}
[data-th-caret]{animation:terminal-hero-blink 1s steps(1) infinite}
@keyframes terminal-hero-in{from{opacity:0;transform:translateY(4px)}}
@keyframes terminal-hero-blink{50%{opacity:0}}
@media (prefers-reduced-motion:reduce){[data-th-line],[data-th-caret]{animation:none}}
[data-terminal-hero] {background-image: var(--cg-decoration, linear-gradient(var(--th-line) 1px, transparent 1px)),var(--cg-decoration, linear-gradient(90deg,var(--th-line) 1px,transparent 1px)); background-size: 56px 56px;}
[data-terminal-hero] > div {background: var(--cg-decoration, radial-gradient(ellipse at 32% 50%,var(--th-bg) 13%,transparent 77%));}
[data-terminal-hero] h1 {font-family: ui-monospace,monospace; letter-spacing: -.075em; font-weight: 700;}
[data-terminal-hero] a {border-radius: 8px;}\`;

/**
 * TerminalHero — a full hero section. Headline, text and two buttons on
 * one side; a terminal on the other that replays your install, command by
 * command. Stacks on phones (it sizes itself to its own width, not the
 * window's). Dark or light theme. Tailwind CSS (v3 or v4). Zero dependencies.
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
  decoration = 'default',
  accent = '#50F3AE',
  height = '100svh', // min height of the section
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
    <section
      data-terminal-hero="" className={\`relative flex min-h-[var(--th-h,100svh)] items-center overflow-hidden bg-[var(--th-bg)] text-[color:var(--th-fg)] [container-type:inline-size] \${className}\`}
      data-theme={theme}
      style={{ fontFamily: 'var(--cg-font-body, revert-layer)', '--cg-decoration': decoration === 'none' ? 'none' : undefined, '--th-accent': \`var(--cg-accent, \${accent})\`, '--th-h': height } as CSSProperties}
    >
      <style>{STYLES}</style>
      <div data-th-inner className="mx-auto grid w-full max-w-[1240px] items-center gap-[clamp(44px,7cqi,80px)] px-[clamp(20px,6cqi,72px)] py-[clamp(56px,9cqi,120px)]">
        <div className="min-w-0">
          {eyebrow && (
            <span className="inline-flex items-center gap-2.5 rounded-full border border-[color:var(--th-line)] py-1.5 pl-2.5 pr-3.5 text-[13px] leading-[1.4] text-[color:var(--th-muted)]">
              <i className="h-2 w-2 rounded-full bg-[var(--th-accent)]" aria-hidden="true" />
              {eyebrow}
            </span>
          )}
          <h1 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="mb-0 mt-[26px] text-[clamp(2.5rem,7.2cqi,4.9rem)] font-semibold leading-[0.98] tracking-[-0.04em] [text-wrap:balance]">{title}</h1>
          {text && <p className="mb-0 mt-[22px] max-w-[34em] text-[clamp(1rem,1.7cqi,1.1875rem)] leading-[1.55] text-[color:var(--th-muted)]">{text}</p>}
          <div className="mt-[34px] flex flex-wrap gap-3">
            {primaryLabel && (
              <a className="group inline-flex h-[50px] items-center gap-2.5 rounded-full bg-[var(--th-fg)] px-6 text-[15px] font-medium text-[color:var(--th-bg)] no-underline transition-colors focus-visible:transition-none duration-200 hover:bg-[var(--th-accent)] hover:text-[var(--cg-ink,#121210)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[color:var(--cg-focus,var(--th-fg))]" href={primaryHref}>
                {primaryLabel}
                <span className="transition-transform duration-[250ms] group-hover:translate-x-[3px]" aria-hidden="true">
                  →
                </span>
              </a>
            )}
            {secondaryLabel && (
              <a className="inline-flex h-[50px] items-center rounded-full border border-[color:var(--th-line)] px-6 text-[15px] font-medium text-[color:inherit] no-underline transition-colors focus-visible:transition-none duration-200 hover:border-[color:var(--th-fg)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[color:var(--cg-focus,var(--th-fg))]" href={secondaryHref}>
                {secondaryLabel}
              </a>
            )}
          </div>
          {note && <p className="mb-0 mt-[22px] text-[13px] text-[color:var(--th-muted)]">{note}</p>}
        </div>

        <div className="relative pb-4 pr-4">
          <i aria-hidden="true" className="absolute inset-[16px_0_0_16px] rounded-[18px] bg-[var(--th-accent)]" />
          <div style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} ref={termRef} className="relative overflow-hidden rounded-[18px] border border-[rgba(236,232,223,0.1)] bg-[var(--th-term)] text-left font-mono text-[clamp(12.5px,1.5cqi,14.5px)] text-[var(--cg-paper,#ece8df)]">
            <div className="relative flex h-[46px] items-center border-b border-[rgba(236,232,223,0.08)] px-[18px]">
              <span className="flex gap-2 [&>i]:h-[11px] [&>i]:w-[11px] [&>i]:rounded-full [&>i]:bg-[rgba(236,232,223,0.18)]" aria-hidden="true">
                <i />
                <i />
                <i />
              </span>
              <span className="absolute left-1/2 -translate-x-1/2 text-xs text-[rgba(236,232,223,0.45)]">{terminalTitle}</span>
            </div>
            <pre className="sr-only">{lines.join('\\n')}</pre>
            <div className="px-6 pb-7 pt-[22px] leading-[1.95]" aria-hidden="true">
              {rows.map((row, i) => {
                const shown = i < done || (i === done && row.kind === 'cmd' && active);
                const typed = i === done && row.kind === 'cmd' ? row.text.slice(0, chars) : row.text;
                const caret = !still && active && i === done && row.kind === 'cmd';
                return (
                  <div key={i} data-th-line className={\`flex min-h-[1.95em] gap-[0.75em] [overflow-wrap:anywhere] \${LINE[row.kind]}\`} data-hidden={!shown || undefined}>
                    {row.kind === 'cmd' && <span className="text-[color:var(--th-accent)]">$</span>}
                    {row.kind === 'ok' && <span className="text-[color:var(--th-accent)]">✓</span>}
                    <span>{typed}</span>
                    {caret && <span data-th-caret className="my-auto -ml-[0.6em] inline-block h-[1.15em] w-[0.55em] bg-[var(--th-accent)]" />}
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