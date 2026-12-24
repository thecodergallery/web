var e=`import { useEffect, useRef, useState, type CSSProperties } from 'react';

// Keys, drums, latches and the other moving parts.
const mech = \`[data-mech='terminal-hero'][data-held] * {
  animation-play-state: paused !important;
}
/* Pause button for content that moves by itself. */
[data-cg-pause][data-cg-pause] {
  display: inline-grid;
  place-items: center;
  flex: none;
  box-sizing: border-box;
  width: 32px;
  height: 32px;
  margin: 0;
  padding: 0;
  border: 1px solid color-mix(in srgb, currentColor 34%, transparent);
  border-radius: 10px;
  background: transparent;
  color: inherit;
  cursor: pointer;
}
[data-cg-pause] svg {
  width: 12px;
  height: 12px;
  fill: currentColor;
}
[data-cg-pause][data-cg-pause]:focus-visible {
  outline: 2px solid var(--cg-focus, currentColor);
  outline-offset: 2px;
}
@media (prefers-reduced-motion: reduce) {
  [data-cg-pause][data-cg-pause] {
    display: none;
  }
}
/* Mechanical parts (docs/DESIGN_SYSTEM.md). */
[data-mech='terminal-hero'] {
  --m-a: var(--th-accent);
  --m-on: var(--cg-on-accent, oklch(from var(--m-a) clamp(0, (0.64 - l) * 1000, 1) 0 0));
  --m-ground: var(--cg-bg, #0b0b0c);
  --m-face: var(--cg-card, #232328);
  --m-ink: var(--cg-card-fg, var(--cg-fg, #f4f4f5));
  --m-rim: var(--cg-border, #3a3a41);
  --m-edge: color-mix(in oklab, var(--m-face), #000 74%);
  --m-well: color-mix(in oklab, var(--m-ground), #000 40%);
  --m-snap: cubic-bezier(0.3, 1.5, 0.5, 1);
}
[data-mech='terminal-hero'][data-theme='light'] {
  --m-ground: var(--cg-bg, #f0f0ef);
  --m-face: var(--cg-card, #ffffff);
  --m-ink: var(--cg-card-fg, var(--cg-fg, #101011));
  --m-rim: var(--cg-border, #cfcfce);
  --m-edge: color-mix(in oklab, var(--m-face), #000 30%);
  --m-well: color-mix(in oklab, var(--m-ground), #000 7%);
}
/* Key: raised on a solid edge, goes down when pressed, stays down when selected. */
[data-mech] [data-m~='key'] {
  border: 1px solid var(--m-rim);
  border-radius: 10px;
  background: var(--m-face);
  color: var(--m-ink);
  box-shadow: 0 4px 0 var(--m-edge);
  transition: translate 0.18s var(--m-snap), box-shadow 0.18s var(--m-snap), background-color 0.18s, color 0.18s;
}
@media (hover: hover) {
  [data-mech] [data-m~='key']:hover {
    background: color-mix(in oklab, var(--m-face), var(--m-ink) 9%);
    color: var(--m-ink);
  }
}
[data-mech] [data-m~='key']:active {
  box-shadow: 0 1px 0 var(--m-edge);
  translate: 0 3px;
}
[data-mech] [data-m~='key']:is([aria-pressed="true"], [aria-selected="true"], [aria-checked="true"], [aria-current="true"], [aria-current="page"], [aria-current="step"], [data-on]:not([data-on="false"]), [data-current]:not([data-current="false"]), :has(> input:checked)) {
  border-color: var(--m-a);
  background: var(--m-a);
  color: var(--m-on);
  box-shadow: 0 1px 0 color-mix(in oklab, var(--m-a), #000 48%);
  translate: 0 3px;
}
[data-mech] [data-m~='key']:is([aria-pressed="true"], [aria-selected="true"], [aria-checked="true"], [aria-current="true"], [aria-current="page"], [aria-current="step"], [data-on]:not([data-on="false"]), [data-current]:not([data-current="false"]), :has(> input:checked)) :is(span, small, strong, b, em, time) {
  color: inherit;
}
[data-mech] [data-m~='key']:is(:disabled, [aria-disabled='true']) {
  box-shadow: none;
  translate: 0 3px;
}
/* Slab: a card with a thick edge that gives a little under the pointer. */
[data-mech] [data-m~='slab'] {
  box-shadow: 0 7px 0 var(--m-edge);
  transition: translate 0.22s var(--m-snap), box-shadow 0.22s var(--m-snap);
}
@media (hover: hover) {
  [data-mech] [data-m~='slab']:hover {
    box-shadow: 0 4px 0 var(--m-edge);
    translate: 0 3px;
  }
}
[data-mech] [data-m~='slab']:is(a, button, [role='button']):active {
  box-shadow: 0 1px 0 var(--m-edge);
  translate: 0 6px;
}
/* Lamp: a round light in a ring. */
[data-mech] [data-m~='lamp'] {
  border-radius: 50%;
  box-shadow: 0 0 0 3px color-mix(in oklab, currentColor, transparent 74%);
}
@media (prefers-reduced-motion: reduce) {
  [data-mech] [data-m],
  [data-mech] [data-m]::before,
  [data-drum-wheel] {
    animation: none !important;
    transition: none !important;
  }
}\`;

// "$ " starts a command, "✓ " a success line, "# " a quiet note; anything else is output
type Row = { kind: 'cmd' | 'ok' | 'dim' | 'out'; text: string };

const LINE = { cmd: '', ok: 'text-[color:var(--th-accent)]', dim: 'opacity-[0.62]', out: 'opacity-[0.72]' };

const parse = (line: string): Row => {
  if (line.startsWith('$ ')) return { kind: 'cmd', text: line.slice(2) };
  if (line.startsWith('✓ ')) return { kind: 'ok', text: line.slice(2) };
  if (line.startsWith('# ')) return { kind: 'dim', text: line.slice(2) };
  return { kind: 'out', text: line };
};

const STYLES = \`[data-terminal-hero]{--th-bg:var(--cg-bg, #0b0b0c);--th-fg:var(--cg-fg, #f4f4f5);--th-muted:var(--cg-muted, #a3a3ab);--th-line:var(--cg-border, #2f2f35);--th-term:#1b1b1f}
[data-terminal-hero][data-theme=light]{--th-bg:var(--cg-bg, #f0f0ef);--th-fg:var(--cg-fg, #101011);--th-muted:var(--cg-muted, #57575c);--th-line:var(--cg-border, #d2d2d1);--th-term:#161614}
@container (min-width:760px){[data-th-inner]{grid-template-columns:minmax(0,1.05fr) minmax(0,1fr)}}
[data-th-line]{animation:terminal-hero-in .35s ease both}
[data-th-line][data-hidden]{visibility:hidden;animation:none}
[data-th-caret]{animation:terminal-hero-blink 1s steps(1) infinite}
@keyframes terminal-hero-in{from{opacity:0;transform:translateY(4px)}}
@keyframes terminal-hero-blink{50%{opacity:0}}
@media (prefers-reduced-motion:reduce){[data-th-line],[data-th-caret]{animation:none}}
[data-terminal-hero] {background-image: var(--cg-decoration, linear-gradient(var(--th-line) 1px, transparent 1px)),var(--cg-decoration, linear-gradient(90deg,var(--th-line) 1px,transparent 1px)); background-size: 56px 56px;}
[data-terminal-hero] > div {background: var(--cg-decoration, radial-gradient(ellipse at 32% 50%,var(--th-bg) 13%,transparent 77%));}
[data-terminal-hero] h1 {font-family: var(--cg-font-mono, Geist Mono Variable, Geist Mono, ui-monospace, SFMono-Regular, Menlo, monospace); letter-spacing: -.075em; font-weight: 700;}
[data-terminal-hero] a {border-radius: 10px;}\`;

/**
 * TerminalHero — a full hero section. Headline, text and two buttons on
 * one side; a terminal on the other that replays your install, command by
 * command. Stacks on phones (it sizes itself to its own width, not the
 * window's). Dark or light theme. Tailwind CSS (v3 or v4). Zero dependencies.
 */
export interface TerminalHeroProps {
  /** Shows the pause button. Keep it on, or offer your own: people must be able to stop motion that runs by itself. */
  showPause?: boolean;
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
  /** Types the session again when it ends. */
  loop?: boolean;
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

/** Stops and restarts the motion. Hidden when the visitor asks for less motion. */
function PauseButton({ held, onToggle, style = {} }: { held: boolean; onToggle: () => void; style?: CSSProperties }) {
  return (
    <button type="button" data-cg-pause="" aria-label={held ? 'Play animation' : 'Pause animation'} style={style} onClick={onToggle}>
      <svg viewBox="0 0 12 12" aria-hidden="true">
        <path d={held ? 'M3 1l8 5-8 5z' : 'M2 1h3v10H2zM7 1h3v10H7z'} />
      </svg>
    </button>
  );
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
  loop = true,
  theme = 'dark', // 'dark' | 'light'
  decoration = 'none',
  accent = '#FF5A1F',
  height = '100svh', // min height of the section
  id: anchor,
  className = '',
  showPause = true,
}: TerminalHeroProps) {
  const rows = lines.map(parse);
  const termRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);
  const [still, setStill] = useState(false);
  const [held, setHeld] = useState(false);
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
    if (!active || still || held) return undefined;
    let id: ReturnType<typeof setTimeout> | undefined;
    if (line >= lines.length) {
      if (!loop) return undefined;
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
  }, [active, still, held, line, chars, lines, typeSpeed, loop]);

  const done = still ? rows.length : line;

  return (
    <section id={anchor} data-mech="terminal-hero" data-held={held || undefined}
      data-terminal-hero="" className={\`relative flex min-h-[var(--th-h,100svh)] items-center overflow-hidden bg-[var(--th-bg)] text-[color:var(--th-fg)] [container-type:inline-size] \${className}\`}
      data-theme={theme}
      style={{ fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)', '--cg-decoration': decoration === 'none' ? 'none' : undefined, '--th-accent': \`var(--cg-accent, \${accent})\`, '--th-h': height } as CSSProperties}
    >
      <style>{STYLES}</style>
      <div data-th-inner className="mx-auto grid w-full max-w-[var(--cg-section-max,1240px)] items-center gap-[clamp(44px,7cqi,80px)] px-[var(--cg-section-x,clamp(20px,5cqi,56px))] py-[clamp(56px,9cqi,120px)]">
        <div className="min-w-0">
          {eyebrow && (
            <span className="inline-flex items-center gap-2.5 rounded-[10px] border border-[color:var(--th-line)] py-1.5 pl-2.5 pr-3.5 text-[13px] leading-[1.4] text-[color:var(--th-muted)]">
              <i data-m="lamp" className="h-2 w-2 rounded-full bg-[var(--th-accent)]" aria-hidden="true" />
              {eyebrow}
            </span>
          )}
          <h1 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif))' }} className="mb-0 mt-[26px] text-[clamp(2.5rem,7.2cqi,4.9rem)] font-semibold leading-[0.98] tracking-[-0.04em] [text-wrap:balance]">{title}</h1>
          {text && <p className="mb-0 mt-[22px] max-w-[34em] text-[clamp(1rem,1.7cqi,1.1875rem)] leading-[1.55] text-[color:var(--th-muted)]">{text}</p>}
          <div className="mt-[34px] flex flex-wrap gap-3">
            {primaryLabel && (
              <a data-m="main" className="group inline-flex h-[50px] items-center gap-2.5 rounded-[10px] px-6 text-[15px] font-medium no-underline transition-colors focus-visible:transition-none duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[color:var(--cg-focus,var(--th-fg))] bg-[var(--th-accent)] text-[color:var(--cg-on-accent,oklch(from_var(--th-accent)_clamp(0,(0.64_-_l)_*_1000,1)_0_0))] border-transparent shadow-[0_4px_0_color-mix(in_oklab,var(--th-accent),#000_48%)] hover:bg-[color-mix(in_oklab,var(--th-accent),#fff_10%)] active:shadow-[0_1px_0_color-mix(in_oklab,var(--th-accent),#000_48%)] active:[translate:0_3px]" href={primaryHref}>
                {primaryLabel}
                <span className="transition-transform duration-[250ms] group-hover:translate-x-[3px]" aria-hidden="true">
                  →
                </span>
              </a>
            )}
            {secondaryLabel && (
              <a data-m="key" className="inline-flex h-[50px] items-center rounded-[10px] border border-[color:var(--th-line)] px-6 text-[15px] font-medium text-[color:inherit] no-underline transition-colors focus-visible:transition-none duration-200 hover:border-[color:var(--th-fg)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[color:var(--cg-focus,var(--th-fg))]" href={secondaryHref}>
                {secondaryLabel}
              </a>
            )}
          </div>
          {note && <p className="mb-0 mt-[22px] text-[13px] text-[color:var(--th-muted)]">{note}</p>}
        </div>

        <div className="relative pb-4 pr-4">
          <i aria-hidden="true" className="absolute inset-[16px_0_0_16px] rounded-[16px] bg-[var(--th-accent)]" />
          <div data-m="slab" style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} ref={termRef} className="relative overflow-hidden rounded-[16px] border border-[rgba(244,244,245,0.1)] bg-[var(--th-term)] text-left [font-family:var(--cg-font-mono,var(--font-mono,ui-monospace,SFMono-Regular,Menlo,monospace))] text-[clamp(12.5px,1.5cqi,14.5px)] text-[var(--cg-paper,#f4f4f5)]">
            <div className="relative flex h-[46px] items-center border-b border-[rgba(244,244,245,0.08)] px-[18px]">
              <span className="flex gap-2 [&>i]:h-[11px] [&>i]:w-[11px] [&>i]:rounded-full [&>i]:bg-[rgba(244,244,245,0.18)]" aria-hidden="true">
                <i />
                <i />
                <i />
              </span>
              <span className="absolute left-1/2 -translate-x-1/2 text-[13px] text-[rgba(244,244,245,0.45)]">{terminalTitle}</span>
              {showPause && <PauseButton held={held} onToggle={() => setHeld((h) => !h)} style={{ marginLeft: 'auto', width: 28, height: 28, border: 0 }} />}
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
    <style>{mech}</style></section>
  );
}
`;export{e as default};