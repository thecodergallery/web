var e=`import { useEffect, useRef, useState, type CSSProperties, type RefObject } from 'react';

// Scoped styles, container queries and motion.
const styles = \`/* Relay Board: CoderGallery Mechanical. A signal shoots down grooves, drops an agent key and lights its tools. */
.relay-board-tw {
  /* Mechanical tokens: the same block opens every Mechanical component (docs/DESIGN_SYSTEM.md). */
  --m-accent: var(--cg-accent, var(--m-accent-prop, #ff5a1f));
  --m-on: var(--cg-on-accent, oklch(from var(--m-accent) clamp(0, (0.64 - l) * 1000, 1) 0 0));
  --m-bg: var(--cg-bg, #0b0b0c);
  --m-fg: var(--cg-fg, #f4f4f5);
  --m-muted: var(--cg-muted, #a3a3ab);
  --m-line: var(--cg-border, #2f2f35);
  --m-key: var(--cg-card, #232328);
  --m-key-fg: var(--cg-card-fg, var(--m-fg));
  --m-edge: color-mix(in oklab, var(--m-key), #000 72%);
  --m-well: color-mix(in oklab, var(--m-bg), #000 45%);
  --m-knob: color-mix(in oklab, var(--m-key), var(--m-fg) 38%);
  --m-down: color-mix(in oklab, var(--m-accent), #000 48%);
  --m-r1: 6px;
  --m-r2: 10px;
  --m-r3: 16px;
  --m-snap: cubic-bezier(0.3, 1.5, 0.5, 1);
  --m-roll: cubic-bezier(0.2, 1.12, 0.3, 1);
  --m-glide: cubic-bezier(0.2, 0.8, 0.2, 1);
  --m-body: var(--cg-font-body, "Geist Variable", Geist, ui-sans-serif, system-ui, sans-serif);
  --m-display: var(--cg-font-display, var(--m-body));
  --m-mono: var(--cg-font-mono, "Geist Mono Variable", "Geist Mono", ui-monospace, SFMono-Regular, Menlo, monospace);
  container-type: inline-size;
  width: 100%;
  box-sizing: border-box;
  /* Section spacing only when it spans the page. In a column or grid the parent sets the gaps, so this is 0. */
  --m-wide: calc((100% - 100vw + 20px) * 999);
  padding: var(--cg-section-y, clamp(0px, var(--m-wide), clamp(64px, 9cqi, 120px)))
    var(--cg-section-x, clamp(0px, var(--m-wide), clamp(20px, 5cqi, 56px)));
  color: var(--m-fg);
  font: 400 16px/1.5 var(--m-body);
  text-align: left;
  &[data-theme="light"] {
    --m-bg: var(--cg-bg, #f0f0ef);
    --m-fg: var(--cg-fg, #101011);
    --m-muted: var(--cg-muted, #57575c);
    --m-line: var(--cg-border, #d2d2d1);
    --m-key: var(--cg-card, #ffffff);
    --m-edge: color-mix(in oklab, var(--m-key), #000 30%);
    --m-well: color-mix(in oklab, var(--m-bg), #000 9%);
    --m-knob: var(--m-key);
  }
  & * {
    box-sizing: border-box;
  }
  & :is(h2, h3, h4, p, ul, ol, dl, dd, fieldset, legend) {
    margin: 0;
    padding: 0;
    border: 0;
    list-style: none;
  }
  & :is(button, input, textarea) {
    font: inherit;
    color: inherit;
  }
  & button {
    cursor: pointer;
    touch-action: manipulation;
    -webkit-tap-highlight-color: transparent;
  }
  & :is(a, button, input, textarea, [tabindex="0"]):focus-visible,
  & [data-m~="key"]:has(> input:focus-visible) {
    outline: 3px solid var(--cg-focus, var(--m-fg));
    outline-offset: 3px;
  }
  & [data-sr] {
    position: absolute;
    width: 1px;
    height: 1px;
    margin: 0;
    overflow: hidden;
    clip-path: inset(50%);
    white-space: nowrap;
  }
  & [data-panel] {
    position: relative;
    margin-inline: auto;
    padding: clamp(18px, 4cqi, 32px);
    border: 1px solid var(--m-line);
    border-radius: var(--m-r3);
    background: color-mix(in oklab, var(--m-bg), var(--m-key) 45%);
    box-shadow: 0 8px 0 var(--m-edge);
  }
  & [data-head] {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 12px 24px;
    margin-bottom: clamp(18px, 3.4cqi, 28px);
  }
  & [data-head] h2 {
    font: 600 clamp(20px, 3.4cqi, 26px) / 1.15 var(--m-display);
    letter-spacing: -0.025em;
    text-wrap: balance;
  }
  & [data-head] p {
    margin-top: 4px;
    color: var(--m-muted);
    font-size: 15px;
  }
  & [data-m~="key"] {
    border: 1px solid var(--m-line);
    border-radius: var(--m-r2);
    background: var(--m-key);
    color: var(--m-key-fg);
    box-shadow: 0 4px 0 var(--m-edge);
    transition:
      translate 0.18s var(--m-snap),
      box-shadow 0.18s var(--m-snap),
      background-color 0.18s,
      color 0.18s;
  }
  & [data-m~="key"]:active {
    box-shadow: 0 1px 0 var(--m-edge);
    translate: 0 3px;
  }
  & [data-m~="key"]:is([data-on], [aria-pressed="true"], :has(> input:checked)) {
    border-color: var(--m-accent);
    background: var(--m-accent);
    color: var(--m-on);
    box-shadow: 0 1px 0 var(--m-down);
    translate: 0 3px;
  }
  & [data-m~="key"]:is(:disabled, [aria-disabled="true"]) {
    color: var(--m-muted);
    box-shadow: 0 1px 0 var(--m-edge);
    translate: 0 3px;
    cursor: default;
  }
  & [data-m~="action"] {
    min-height: 44px;
    padding: 8px 18px;
    font-weight: 600;
  }
  & [data-m~="main"]:not(:disabled) {
    border-color: var(--m-accent);
    background: var(--m-accent);
    color: var(--m-on);
    box-shadow: 0 4px 0 var(--m-down);
  }
  & [data-m~="main"]:not(:disabled):active,
  & [data-m~="main"][data-down] {
    box-shadow: 0 1px 0 var(--m-down);
    translate: 0 3px;
  }
  & [data-m~="well"] {
    border: 1px solid var(--m-line);
    border-radius: var(--m-r2);
    background: var(--m-well);
    box-shadow: inset 0 2px 5px rgb(0 0 0 / 0.22);
  }
  & [data-m~="lamp"] {
    flex: none;
    width: 10px;
    height: 10px;
    border-radius: 50%;
    background: var(--m-well);
    box-shadow: inset 0 0 0 1px var(--m-line);
    transition:
      background-color 0.15s,
      box-shadow 0.15s;
  }
  & [data-m~="lamp"][data-lit] {
    background: var(--m-accent);
    box-shadow: 0 0 0 3px color-mix(in oklab, var(--m-accent), transparent 72%);
  }
  & [data-drum] {
    display: inline-flex;
    align-items: center;
    gap: 0.05em;
    font-family: var(--m-mono);
    line-height: 1.25;
    letter-spacing: 0;
    white-space: pre;
  }
  & [data-drum-col] {
    display: inline-block;
    width: 0.78em;
    height: 1.25em;
    overflow: hidden;
    border-radius: min(var(--m-r1), 0.14em);
    background: #0c0c0e;
    color: #fff;
    box-shadow: inset 0 0 0 1px rgb(255 255 255 / 0.09);
  }
  & [data-drum-wheel] {
    display: block;
    transform: translateY(calc(-1.25em * (var(--d) + 1)));
    transition: transform 0.7s var(--m-roll) calc(var(--i) * 45ms);
  }
  & [data-drum-wheel] > span {
    display: block;
    height: 1.25em;
    text-align: center;
  }
  & [data-panel] {
    max-width: 860px;
  }
  & .rb-count {
    display: flex;
    align-items: center;
    gap: 12px;
    color: var(--m-muted);
    font-size: 15px;
  }
  & .rb-count [data-drum] {
    font-size: 24px;
  }
  & .rb-lead {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 12px;
    width: max-content;
    min-width: 150px;
    min-height: 52px;
    margin-inline: auto;
    padding: 8px 22px;
    border: 1px solid var(--m-line);
    border-radius: var(--m-r2);
    background: var(--m-knob);
    color: var(--m-fg);
    box-shadow: 0 5px 0 var(--m-edge);
    font-weight: 650;
  }
  /* Grooves are wells 8px wide. The signal is a solid bar that fills them one after another. */
  & .rb-bus {
    position: relative;
    height: 30px;
  }
  & .rb-bus::before,
  & .rb-bus::after,
  & .rb-drop {
    background: var(--m-well);
    box-shadow:
      inset 0 1px 3px rgb(0 0 0 / 0.35),
      inset 0 0 0 1px var(--m-line);
  }
  & .rb-bus::before,
  & .rb-bus::after {
    content: "";
    position: absolute;
  }
  & .rb-bus::before {
    top: 5px;
    left: calc(50% - 4px);
    width: 8px;
    height: 18px;
  }
  & .rb-bus::after {
    top: 22px;
    left: calc(50% / var(--rb-n) - 4px);
    right: calc(50% / var(--rb-n) - 4px);
    height: 8px;
    border-radius: 4px;
  }
  & .rb-bus i {
    position: absolute;
    z-index: 1;
    top: 24px;
    left: calc(var(--rb-left) - 2px);
    width: calc(var(--rb-width) + 4px);
    height: 4px;
    background: var(--m-accent);
    animation: rb-x calc(0.34s * var(--rb-pace)) var(--m-glide) backwards;
    transform-origin: left;
  }
  & .rb-bus[data-side="left"] i {
    transform-origin: right;
  }
  & .rb-crew {
    display: grid;
    grid-template-columns: repeat(var(--rb-n), minmax(0, 1fr));
  }
  & .rb-crew li {
    display: flex;
    flex-direction: column;
    align-items: center;
    min-width: 0;
    padding-inline: 6px;
  }
  & .rb-drop {
    position: relative;
    width: 8px;
    height: 26px;
  }
  & .rb-drop i {
    position: absolute;
    inset: -2px 2px 0;
    background: var(--m-accent);
    transform-origin: top;
    animation: rb-y calc(0.16s * var(--rb-pace)) linear calc(0.3s * var(--rb-pace)) backwards;
  }
  & .rb-agent {
    width: 100%;
    min-height: 48px;
    padding: 6px;
    font-weight: 600;
    overflow-wrap: anywhere;
    transition-delay: calc(0.42s * var(--rb-pace));
  }
  & .rb-agent:active,
  & .rb-agent:not([data-on]) {
    transition-delay: 0s;
  }
  & .rb-tools {
    display: grid;
    gap: 8px;
    width: 100%;
    margin-top: 18px;
    padding-left: 8px;
  }
  & .rb-tool {
    display: flex;
    align-items: center;
    gap: 10px;
    color: var(--m-muted);
    font-size: 15px;
    overflow-wrap: anywhere;
    transition: color 0.15s;
  }
  & [data-now] :is(.rb-tool, .rb-tool [data-m~="lamp"]) {
    color: var(--m-fg);
    transition-delay: calc((0.55s + var(--rb-k) * 0.16s) * var(--rb-pace));
  }
  & .rb-status {
    display: flex;
    flex-wrap: wrap;
    gap: 2px 12px;
    align-items: baseline;
    margin-top: 26px;
    padding: 12px 16px;
  }
  & .rb-status span {
    color: var(--m-muted);
  }
  & .rb-status small {
    margin-left: auto;
    font: 500 14px var(--m-mono);
  }
  @media (hover: hover) {
    & [data-m~="key"]:not([data-on], [data-m~="main"], [aria-pressed="true"], :disabled, :has(> input:checked)):hover {
      background: color-mix(in oklab, var(--m-key), var(--m-key-fg) 9%);
    }
  }
  @container (max-width: 560px) {
    & .rb-board {
      position: relative;
      display: grid;
      grid-template-columns: 22px minmax(0, 1fr);
    }
    & .rb-lead {
      grid-column: 1 / -1;
      justify-self: start;
      margin: 0 0 6px;
    }
    & .rb-bus {
      height: auto;
    }
    & .rb-bus::before {
      display: none;
    }
    & .rb-bus::after {
      top: 0;
      bottom: calc(50% / var(--rb-n) - 4px);
      left: 8px;
      right: auto;
      width: 8px;
      height: auto;
    }
    & .rb-bus i {
      top: 0;
      left: 10px;
      width: 4px;
      height: calc(var(--rb-to) + 2px);
      transform-origin: top !important;
      animation-name: rb-y;
    }
    & .rb-crew {
      grid-template-columns: minmax(0, 1fr);
      grid-auto-rows: 1fr;
    }
    & .rb-crew li {
      flex-direction: row;
      padding: 8px 0;
    }
    & .rb-drop {
      flex: none;
      width: 22px;
      height: 8px;
      margin-left: -8px;
    }
    & .rb-drop i {
      inset: 2px 0 2px -2px;
      transform-origin: left;
      animation-name: rb-x;
    }
    & .rb-agent {
      flex: 0 0 104px;
      width: auto;
    }
    & .rb-tools {
      gap: 4px;
      margin: 0;
      padding-left: 16px;
    }
  }
  @media (prefers-reduced-motion: reduce) {
    & *,
    & *::before,
    & *::after {
      animation: none !important;
      transition: none !important;
    }
  }
  @media (forced-colors: active) {
    & [data-m~="key"]:is([data-on], [aria-pressed="true"], :has(> input:checked)) {
      outline: 3px solid Highlight;
    }
    & :is([data-m~="lamp"][data-lit], [data-m~="knob"]) {
      forced-color-adjust: none;
      background: Highlight;
    }
  }
}
@keyframes rb-x {
  from {
    transform: scaleX(0);
  }
}
@keyframes rb-y {
  from {
    transform: scaleY(0);
  }
}\`;

export interface RelayAgent {
  name: string;
  /** What it is doing, read out when its turn comes. */
  task?: string;
  /** Up to three tools under the agent. */
  tools?: string[];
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

export interface RelayBoardProps {
  title?: string;
  text?: string;
  /** The unit every signal starts from. */
  lead?: string;
  /** One to five agents: { name, task, tools }. */
  agents?: RelayAgent[];
  /** 1 is one signal every 2.6 seconds. */
  speed?: number;
  /** Holds the board where it is. */
  paused?: boolean;
  /** Shows the signal counter. */
  showCount?: boolean;
  /** Called each time an agent gets the signal. */
  onSignal?: (agent: RelayAgent) => void;
  /** Colour theme. */
  theme?: 'dark' | 'light';
  /** Accent for what is on or selected. Text on it turns black or white by itself. */
  accent?: string;
  /** Anchor for links such as #pricing. */
  id?: string;
  className?: string;
}

// A lead sends one signal at a time down grooves in the board. Each agent it reaches drops in and switches on its tools.
export default function RelayBoard({
  title = 'Weekly report run',
  text = 'Pick an agent to hold the signal there.',
  lead = 'Lead',
  agents = [
    { name: 'Research', task: 'Collecting sources', tools: ['Web', 'Files'] },
    { name: 'Analyst', task: 'Checking the numbers', tools: ['Sheets', 'SQL', 'Python'] },
    { name: 'Writer', task: 'Drafting the summary', tools: ['Docs', 'Style'] },
    { name: 'Review', task: 'Reading it twice', tools: ['Tests', 'Mail'] },
  ],
  speed = 1,
  paused = false,
  showCount = true,
  onSignal,
  theme = 'dark',
  accent = '#FF5A1F',
  id: anchor,
  className = '',
}: RelayBoardProps) {
  const root = useRef<HTMLElement>(null);
  const crew = agents.slice(0, 5);
  const [turn, setTurn] = useState({ at: 0, count: 1 });
  const [held, setHeld] = useState(false);
  const running = useRunning(root, paused || held);
  const send = useRef(onSignal);
  useEffect(() => {
    send.current = onSignal;
  });
  useEffect(() => {
    if (!running || crew.length < 2) return;
    const id = setTimeout(
      () => {
        const at = (turn.at + 1) % crew.length;
        const agent = agents[at];
        setTurn({ at, count: turn.count + 1 });
        if (agent) send.current?.(agent);
      },
      2600 / Math.max(0.1, speed),
    );
    return () => clearTimeout(id);
  }, [running, turn, crew.length, speed, agents]);

  const at = Math.min(turn.at, crew.length - 1);
  const now = crew[at];
  const centre = ((at + 0.5) / Math.max(1, crew.length)) * 100;
  return (
    <section data-mech="relay-board" id={anchor}
      ref={root}
      className={\`relay-board-tw \${className}\`}
      data-theme={theme}
      aria-label={title}
      style={
        {
          '--m-accent-prop': accent,
          '--rb-n': crew.length,
          '--rb-to': \`\${centre}%\`,
          '--rb-left': \`\${Math.min(50, centre)}%\`,
          '--rb-width': \`\${Math.abs(centre - 50)}%\`,
          '--rb-pace': \`\${1 / Math.max(0.1, speed)}\`,
        } as CSSProperties
      }
    >
      <style>{styles}</style>
      <div data-panel="" data-m="pane">
        <div data-head="">
          <div>
            <h2>{title}</h2>
            {text && <p>{text}</p>}
          </div>
          {showCount && (
            <div className="rb-count">
              <span>Signals</span>
              <MechDrum text={String(turn.count).padStart(4, '0')} />
            </div>
          )}
        </div>
        <div className="rb-board">
          <div className="rb-lead">
            <span data-m="lamp" data-lit="" aria-hidden="true" />
            {lead}
          </div>
          <div className="rb-bus" data-side={centre < 50 ? 'left' : 'right'} aria-hidden="true">
            <i key={turn.count} />
          </div>
          <ul className="rb-crew">
            {crew.map((agent, i) => (
              <li key={agent.name} data-now={i === at || undefined}>
                <span className="rb-drop" aria-hidden="true">
                  {i === at && <i key={turn.count} />}
                </span>
                <button
                  type="button"
                  className="rb-agent"
                  data-m="key"
                  data-on={i === at || undefined}
                  aria-pressed={held && i === at}
                  onClick={() => {
                    const release = held && i === at;
                    setHeld(!release);
                    if (i === at) return;
                    setTurn({ at: i, count: turn.count + 1 });
                    onSignal?.(agent);
                  }}
                >
                  {agent.name}
                </button>
                <span className="rb-tools">
                  {agent.tools?.slice(0, 3).map((tool, k) => (
                    <span key={tool} className="rb-tool" style={{ '--rb-k': k } as CSSProperties}>
                      <span data-m="lamp" data-lit={i === at || undefined} aria-hidden="true" />
                      {tool}
                    </span>
                  ))}
                </span>
              </li>
            ))}
          </ul>
        </div>
        {now && (
          <p className="rb-status" data-m="well" role={held ? 'status' : undefined}>
            <b>{now.name}</b>
            <span>{now.task || 'Working'}</span>
            <small>{held ? 'Held' : 'Running'}</small>
          </p>
        )}
      </div>
    </section>
  );
}
`;export{e as default};