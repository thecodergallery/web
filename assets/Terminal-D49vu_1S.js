var e=`import { useEffect, useRef, useState, type CSSProperties } from 'react';
import './Terminal.css';

// "$ " starts a command, "✓ " a success line, "# " a quiet note; anything else is output
type Row = { kind: 'cmd' | 'ok' | 'dim' | 'out'; text: string };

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
 * from the start, so nothing jumps. Zero dependencies.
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
    <div data-m="pane" data-mech="terminal" id={anchor} ref={ref} className={\`terminal \${className}\`} style={{ fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)', '--term-accent': \`var(--cg-accent, \${accent})\` } as CSSProperties}>
      <div className="terminal__bar">
        <span className="terminal__dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif))' }} className="terminal__title">{title}</span>
        {showPause && <PauseButton held={held} onToggle={() => setHeld((h) => !h)} style={{ marginLeft: 'auto', width: 28, height: 28, border: 0 }} />}
      </div>
      <pre className="terminal__sr">{lines.join('\\n')}</pre>
      <div className="terminal__body" aria-hidden="true">
        {rows.map((row, i) => {
          const shown = i < done || (i === done && row.kind === 'cmd' && active);
          const text = i === done && row.kind === 'cmd' ? row.text.slice(0, chars) : row.text;
          const caret = !still && active && i === done && row.kind === 'cmd';
          return (
            <div key={i} className={\`terminal__line terminal__line--\${row.kind}\`} data-hidden={!shown || undefined}>
              {row.kind === 'cmd' && <span className="terminal__prompt">{prompt}</span>}
              {row.kind === 'ok' && <span className="terminal__tick">✓</span>}
              <span>{text}</span>
              {caret && <span className="terminal__caret" />}
            </div>
          );
        })}
      </div>
    </div>
  );
}
`;export{e as default};