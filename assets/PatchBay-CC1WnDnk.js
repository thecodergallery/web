var e=`import { useRef, useState, type CSSProperties, type RefObject, useEffect } from 'react';
import './PatchBay.css';

export interface PatchTool {
  name: string;
  /** Starts unplugged. */
  off?: boolean;
}

const WHEEL = [9, 0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 0];

// Digits roll in their own windows. Screen readers get the plain text.
function MechDrum({ text }: { text: string }) {
  return (
    <span data-drum="">
      <span data-sr="">{text}</span>
      {Array.from(text).map((c, i) =>
        c >= '0' && c <= '9' ? (
          <span key={i - text.length} data-drum-col="" aria-hidden="true">
            <span data-drum-wheel="" style={{ '--d': Number(c), '--i': i } as CSSProperties}>
              {WHEEL.map((d, k) => (
                <span key={k}>{d}</span>
              ))}
            </span>
          </span>
        ) : (
          <span key={i - text.length} aria-hidden="true">
            {c}
          </span>
        ),
      )}
    </span>
  );
}

// True while the component is on screen, in a visible tab, and motion is welcome.
function useRunning(ref: RefObject<HTMLElement | null>, paused: boolean) {
  const [live, setLive] = useState(false);
  useEffect(() => {
    if (paused || !ref.current || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let seen = false;
    const update = () => setLive(seen && !document.hidden);
    const io = new IntersectionObserver(([entry]) => {
      seen = !!entry?.isIntersecting;
      update();
    });
    io.observe(ref.current);
    document.addEventListener('visibilitychange', update);
    return () => {
      io.disconnect();
      document.removeEventListener('visibilitychange', update);
      setLive(false);
    };
  }, [ref, paused]);
  return live;
}

export interface PatchBayProps {
  /** Shows the pause button. Keep it on, or offer your own: people must be able to stop motion that runs by itself. */
  showPause?: boolean;
  title?: string;
  text?: string;
  /** Up to five tools that feed your product. */
  inputs?: PatchTool[];
  /** Up to five tools your product acts on. */
  outputs?: PatchTool[];
  /** Name on the unit in the middle. */
  hub?: string;
  /** 1 is one signal along each cable every 2.4 seconds. */
  speed?: number;
  /** Stops the signals. Cables can still be plugged in and out. */
  paused?: boolean;
  /** Called with the names of every tool still plugged in. */
  onChange?: (connected: string[]) => void;
  /** Colour theme. */
  theme?: 'dark' | 'light';
  /** Accent for what is on or selected. Text on it turns black or white by itself. */
  accent?: string;
  /** Anchor for links such as #pricing. */
  id?: string;
  className?: string;
}

// Tools on both sides of your product, joined by cables. Press a tool to pull its plug or push it back in.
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

export default function PatchBay({
  title = 'Everything plugs in',
  text = 'Press a tool to pull its plug.',
  inputs = [{ name: 'Mail' }, { name: 'Calendar' }, { name: 'Files' }, { name: 'Forms', off: true }],
  outputs = [{ name: 'Chat' }, { name: 'Tickets' }, { name: 'Sheets' }, { name: 'Deploys' }],
  hub = 'Your app',
  speed = 1,
  paused = false,
  onChange,
  theme = 'dark',
  accent = '#FF5A1F',
  id: anchor,
  className = '',
  showPause = true,
}: PatchBayProps) {
  const root = useRef<HTMLElement>(null);
  const bay = useRef<HTMLDivElement>(null);
  const [held, setHeld] = useState(false);
  const running = useRunning(root, paused || held);
  // Cables are drawn in real pixels, so their bends and signals keep their shape at any width.
  const [size, setSize] = useState({ w: 150, h: 272 });
  useEffect(() => {
    const svg = bay.current?.querySelector('svg');
    if (!svg) return;
    const watch = new ResizeObserver(() => setSize({ w: svg.clientWidth || 1, h: svg.clientHeight || 1 }));
    watch.observe(svg);
    return () => watch.disconnect();
  }, []);
  const left = inputs.slice(0, 5);
  const right = outputs.slice(0, 5);
  const [flipped, setFlipped] = useState<string[]>([]);
  const id = (side: string, name: string) => \`\${side}:\${name}\`;
  const isOn = (side: string, tool: PatchTool, list = flipped) => !tool.off !== list.includes(id(side, tool.name));
  const connected = (list = flipped) =>
    [...left.filter((t) => isOn('in', t, list)), ...right.filter((t) => isOn('out', t, list))].map((t) => t.name);

  const side = (key: 'in' | 'out', tools: PatchTool[]) => {
    const list = (
      <ul key="list" className="pb-side" aria-label={key === 'in' ? 'Inputs' : 'Outputs'}>
        {tools.map((tool) => {
          const on = isOn(key, tool);
          return (
            <li key={tool.name}>
              <button
                type="button"
                className="pb-tool"
                data-m="key"
                aria-pressed={on}
                aria-label={\`\${tool.name}, \${on ? 'plugged in' : 'unplugged'}\`}
                onClick={() => {
                  const me = id(key, tool.name);
                  const next = flipped.includes(me) ? flipped.filter((x) => x !== me) : [...flipped, me];
                  setFlipped(next);
                  onChange?.(connected(next));
                }}
              >
                <span data-m="lamp" data-lit={on || undefined} aria-hidden="true" />
                {tool.name}
              </button>
            </li>
          );
        })}
      </ul>
    );
    const cables = (
      <svg
        key="cables"
        className="pb-cables"
        viewBox={\`0 0 \${size.w} \${size.h}\`}
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        {tools.map((tool, i) => {
          const { w, h } = size;
          const y = ((i + 0.5) / tools.length) * h;
          const port = h / 2 + (i - (tools.length - 1) / 2) * 19;
          // Drawn from the tool to the hub for inputs, and from the hub to the tool for outputs.
          const d =
            key === 'in'
              ? \`M0 \${y}C\${w * 0.6} \${y} \${w * 0.4} \${port} \${w} \${port}\`
              : \`M0 \${port}C\${w * 0.6} \${port} \${w * 0.4} \${y} \${w} \${y}\`;
          return (
            <g key={tool.name} data-on={isOn(key, tool) || undefined} data-side={key}>
              <path className="pb-cable" d={d} pathLength={100} />
              <path className="pb-core" d={d} pathLength={100} />
              <path className="pb-signal" d={d} pathLength={100} style={{ '--pb-i': i } as CSSProperties} />
            </g>
          );
        })}
      </svg>
    );
    return key === 'in' ? [list, cables] : [cables, list];
  };

  return (
    <section data-mech="patch-bay" id={anchor}
      ref={root}
      className={\`patch-bay \${className}\`}
      data-theme={theme}
      data-running={running || undefined}
      aria-label={title}
      style={{ '--m-accent-prop': accent, '--pb-pace': 1 / Math.max(0.1, speed) } as CSSProperties}
    >
      <div data-panel="" data-m="pane">
        <div data-head="">
          <div>
            <h2>{title}</h2>
            {text && <p>{text}</p>}
          </div>
          <div className="pb-count" role="status">
            <MechDrum text={String(connected().length).padStart(2, '0')} />
            <span>of {left.length + right.length} plugged in</span>
          </div>
          {showPause && !paused && <PauseButton held={held} onToggle={() => setHeld((h) => !h)} />}
        </div>
        <div ref={bay} className="pb-bay">
          {side('in', left)}
          <div className="pb-hub" data-long={hub.split(/\\s+/).some((word) => word.length > 7) || undefined}>
            <span className="pb-ports" aria-hidden="true">
              {left.map((t) => (
                <i key={t.name} data-on={isOn('in', t) || undefined} />
              ))}
            </span>
            <b>{hub}</b>
            <span className="pb-ports" aria-hidden="true">
              {right.map((t) => (
                <i key={t.name} data-on={isOn('out', t) || undefined} />
              ))}
            </span>
          </div>
          {side('out', right)}
        </div>
      </div>
    </section>
  );
}
`;export{e as default};