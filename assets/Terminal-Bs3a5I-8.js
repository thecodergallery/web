var e=`import { useEffect, useRef, useState, type CSSProperties } from 'react';

// "$ " starts a command, "✓ " a success line, "# " a quiet note; anything else is output
type Row = { kind: 'cmd' | 'ok' | 'dim' | 'out'; text: string };

const KEYFRAMES = \`/* Pause button for content that moves by itself. */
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
@keyframes terminal-blink{50%{opacity:0}}
[data-term-caret]{animation:terminal-blink 1s steps(1) infinite}
@media (prefers-reduced-motion:reduce){[data-term-caret]{animation:none}}\`;

const LINE = { cmd: '', ok: 'text-[color:var(--cg-accent-text,color-mix(in_srgb,var(--cg-fg,#f4f4f5)_68%,var(--term-accent)))]', dim: 'opacity-[0.72]', out: 'opacity-[0.78]' };

const parse = (line: string): Row => {
  if (line.startsWith('$ ')) return { kind: 'cmd', text: line.slice(2) };
  if (line.startsWith('✓ ')) return { kind: 'ok', text: line.slice(2) };
  if (line.startsWith('# ')) return { kind: 'dim', text: line.slice(2) };
  return { kind: 'out', text: line };
};

/**
 * Terminal — a terminal window that replays a session. Commands type
 * themselves out letter by letter, output lands line by line, then it
 * loops. Starts when it scrolls into view. Space for every line is kept
 * from the start, so nothing jumps. Tailwind CSS (v3 or v4). Zero dependencies.
 */
export interface TerminalProps {
  /** Shows the pause button. Keep it on, or offer your own: people must be able to stop motion that runs by itself. */
  showPause?: boolean;
  /** Session lines. "$ " starts a command, "✓ " a success line, "# " a quiet note. */
  lines?: string[];
  title?: string;
  prompt?: string;
  /** Ms per letter. */
  typeSpeed?: number;
  /** Ms between lines. */
  lineDelay?: number;
  loop?: boolean;
  /** Prompt and success colour. */
  accent?: string;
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

export default function Terminal({
  lines = [
    '$ npm create vite@latest my-app',
    '# Scaffolding project in ./my-app',
    '$ cd my-app && npm install',
    'added 214 packages in 6s',
    '$ npm run dev',
    '✓ ready in 312 ms',
    '# Local: http://localhost:5173/',
  ],
  title = 'zsh',
  prompt = '$',
  typeSpeed = 42,
  lineDelay = 420,
  loop = true,
  accent = '#FF5A1F',
  id: anchor,
  className = '',
  showPause = true,
}: TerminalProps) {
  const rows = lines.map(parse);
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);
  const [held, setHeld] = useState(false);
  const [line, setLine] = useState(0); // lines fully shown
  const [chars, setChars] = useState(0); // letters typed of the current command
  const [still, setStill] = useState(false);

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => e!.isIntersecting && setActive(true), { threshold: 0.35 });
    if (ref.current) io.observe(ref.current);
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
      if (loop)
        id = setTimeout(() => {
          setLine(0);
          setChars(0);
        }, 2600);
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
          row.kind === 'cmd' ? lineDelay * 1.4 : lineDelay,
        );
      }
    }
    return () => clearTimeout(id);
  }, [active, still, held, line, chars, lines, loop, typeSpeed, lineDelay]);

  const done = still ? rows.length : line;

  return (
    <div data-m="pane" data-mech="terminal" id={anchor} ref={ref} className={\`w-full max-w-[640px] overflow-hidden rounded-[16px] border border-[var(--cg-paper,#f4f4f5)]/[0.12] bg-[color:var(--cg-bg,#0b0b0c)] text-left text-[color:var(--cg-fg,#f4f4f5)] shadow-[0_6px_0_rgb(0_0_0_/_0.32)] \${className}\`} style={{ fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)', '--term-accent': \`var(--cg-accent, \${accent})\` } as CSSProperties}>
      <style>{KEYFRAMES}</style>
      <div className="relative flex h-[38px] items-center border-b border-[var(--cg-paper,#f4f4f5)]/[0.08] px-[14px]">
        <span className="flex gap-[7px]" aria-hidden="true">
          <i className="h-[11px] w-[11px] rounded-full bg-[var(--cg-paper,#f4f4f5)]/[0.16]" />
          <i className="h-[11px] w-[11px] rounded-full bg-[var(--cg-paper,#f4f4f5)]/[0.16]" />
          <i className="h-[11px] w-[11px] rounded-full bg-[var(--cg-paper,#f4f4f5)]/[0.16]" />
        </span>
        <span style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif))' }} className="absolute left-1/2 -translate-x-1/2 [font-family:var(--cg-font-mono,var(--font-mono,ui-monospace,SFMono-Regular,Menlo,monospace))] text-[13px] font-medium leading-none tracking-[0.04em] opacity-75">{title}</span>
        {showPause && <PauseButton held={held} onToggle={() => setHeld((h) => !h)} style={{ marginLeft: 'auto', width: 28, height: 28, border: 0 }} />}
      </div>
      <pre className="sr-only">{lines.join('\\n')}</pre>
      <div style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="px-5 pb-[22px] pt-[18px] [font-family:var(--cg-font-mono,var(--font-mono,ui-monospace,SFMono-Regular,Menlo,monospace))] text-[13.5px] leading-[1.75]" aria-hidden="true">
        {rows.map((row, i) => {
          const shown = i < done || (i === done && row.kind === 'cmd' && active);
          const text = i === done && row.kind === 'cmd' ? row.text.slice(0, chars) : row.text;
          const caret = !still && active && i === done && row.kind === 'cmd';
          return (
            <div key={i} className={\`flex min-h-[1.75em] gap-[0.7em] whitespace-pre-wrap break-words \${LINE[row.kind]} \${shown ? '' : 'invisible'}\`}>
              {row.kind === 'cmd' && <span className="text-[color:var(--cg-accent-text,color-mix(in_srgb,var(--cg-fg,#f4f4f5)_68%,var(--term-accent)))]">{prompt}</span>}
              {row.kind === 'ok' && <span className="text-[color:var(--cg-accent-text,color-mix(in_srgb,var(--cg-fg,#f4f4f5)_68%,var(--term-accent)))]">✓</span>}
              <span>{text}</span>
              {caret && <span data-term-caret="" className="-ml-[0.55em] inline-block h-[1.2em] w-[0.6em] self-center bg-current opacity-[0.85]" />}
            </div>
          );
        })}
      </div>
    </div>
  );
}
`;export{e as default};