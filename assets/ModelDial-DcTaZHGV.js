var e=`import { useEffect, useId, useRef, useState, type CSSProperties, type RefObject } from 'react';

// Scoped styles, container queries and motion.
const styles = \`/* Model Dial: CoderGallery Mechanical. A rotary switch that clicks between models. */
.model-dial-tw {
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
  & [data-panel] {
    max-width: 860px;
  }
  & .md-body {
    display: grid;
    grid-template-columns: minmax(0, 1.15fr) minmax(0, 1fr);
    align-items: center;
    gap: clamp(20px, 4cqi, 40px);
  }
  & .md-dial {
    position: relative;
    width: 100%;
    max-width: 400px;
    aspect-ratio: 1;
    margin-inline: auto;
  }
  & .md-dial label {
    position: absolute;
    z-index: 1;
    display: grid;
    place-items: center;
    min-width: 64px;
    min-height: 44px;
    margin: 0;
    padding: 6px 12px;
    transform: translate(-50%, -50%);
    font-size: 15px;
    font-weight: 600;
    white-space: nowrap;
    cursor: pointer;
    -webkit-tap-highlight-color: transparent;
  }
  & .md-dial input {
    position: absolute;
    width: 1px;
    height: 1px;
    margin: 0;
    opacity: 0;
  }
  & .md-ticks i {
    position: absolute;
    left: calc(50% - 1px);
    top: 21%;
    width: 2px;
    height: 29%;
    transform: rotate(var(--md-a));
    transform-origin: bottom;
  }
  & .md-ticks i::before {
    content: "";
    position: absolute;
    inset: 0 0 auto;
    height: 6px;
    background: var(--m-line);
  }
  & .md-ticks i[data-stop]::before {
    inset: -2px -1px auto;
    height: 10px;
    border-radius: 1px;
    background: var(--m-muted);
    transition: background-color 0.15s;
  }
  & .md-ticks i[data-lit]::before {
    background: var(--m-accent);
  }
  & .md-knob {
    position: absolute;
    inset: 27%;
    border-radius: 50%;
    background: var(--m-edge);
    cursor: grab;
    touch-action: none;
  }
  & .md-knob[data-drag] {
    cursor: grabbing;
  }
  /* A ridged skirt and a flat cap, turned together. */
  & .md-knob > span {
    position: absolute;
    inset: 0;
    border: 1px solid var(--m-line);
    border-radius: 50%;
    background: repeating-conic-gradient(
      color-mix(in oklab, var(--m-key), var(--m-fg) 40%) 0 5deg,
      var(--m-key) 5deg 10deg
    );
    translate: 0 -8px;
    transform: rotate(var(--md-turn));
    transition: transform 0.36s var(--m-snap);
  }
  & .md-knob > span::before {
    content: "";
    position: absolute;
    inset: 11%;
    border: 1px solid var(--m-line);
    border-radius: 50%;
    background: var(--m-key);
  }
  & .md-knob i {
    position: absolute;
    top: 14%;
    left: calc(50% - 5px);
    width: 10px;
    height: 27%;
    border-radius: 3px;
    background: var(--m-accent);
  }
  & .md-window {
    overflow: hidden;
    padding: 20px;
  }
  & .md-card {
    min-height: 92px;
    transform-origin: top;
    animation: md-flip 0.36s var(--m-snap);
  }
  & h3 {
    margin: 0;
    font: 650 28px/1.1 var(--m-display);
    letter-spacing: -0.03em;
  }
  & .md-card p {
    margin-top: 8px;
    color: var(--m-muted);
  }
  & dl {
    display: grid;
    gap: 12px;
    margin-top: 8px;
    padding-top: 18px;
    border-top: 1px solid var(--m-line);
  }
  & dl > div {
    display: grid;
    grid-template-columns: 58px minmax(0, 1fr);
    align-items: center;
    gap: 10px;
  }
  & dt {
    font-size: 15px;
  }
  & dd {
    position: relative;
    display: flex;
    gap: 3px;
  }
  & dd i {
    flex: 1;
    height: 16px;
    border-radius: 2px;
    background: color-mix(in oklab, var(--m-well), var(--m-fg) 18%);
    transition: background-color 0.1s calc(var(--md-i) * 24ms);
  }
  & dd i[data-lit] {
    background: var(--m-fg);
  }
  @media (hover: hover) {
    & [data-m~="key"]:not([data-on], [data-m~="main"], [aria-pressed="true"], :disabled, :has(> input:checked)):hover {
      background: color-mix(in oklab, var(--m-key), var(--m-key-fg) 9%);
    }
  }
  @container (max-width: 640px) {
    & .md-body {
      grid-template-columns: minmax(0, 1fr);
    }
    & .md-dial label {
      min-width: 0;
      padding-inline: 10px;
      font-size: 14px;
    }
    & .md-card {
      min-height: 0;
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
@keyframes md-flip {
  from {
    transform: perspective(700px) rotateX(-80deg);
  }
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
}\`;

export interface DialModel {
  name: string;
  note?: string;
  /** Up to three scores from 0 to 10, such as { Speed: 9, Depth: 4 }. */
  scores?: Record<string, number>;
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

export interface ModelDialProps {
  /** Shows the pause button. Keep it on, or offer your own: people must be able to stop motion that runs by itself. */
  showPause?: boolean;
  title?: string;
  text?: string;
  /** Two to eight models around the dial: { name, note, scores }. */
  models?: DialModel[];
  /** Picked model by name. Leave it out and the dial keeps its own state. */
  value?: string;
  defaultValue?: string;
  onChange?: (name: string) => void;
  /** Seconds between automatic turns, until someone touches the dial. 0 turns it off. */
  cycle?: number;
  paused?: boolean;
  /** Colour theme. */
  theme?: 'dark' | 'light';
  /** Accent for what is on or selected. Text on it turns black or white by itself. */
  accent?: string;
  /** Anchor for links such as #pricing. */
  id?: string;
  className?: string;
}

const mod = (n: number, m: number) => ((n % m) + m) % m;

// A rotary switch for choosing a model. Turn the knob, press a name, or use the arrow keys: it clicks from stop to stop.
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

export default function ModelDial({
  title = 'Pick a model',
  text = 'Turn the knob or press a name.',
  models = [
    { name: 'Swift', note: 'Quick replies and small edits.', scores: { Speed: 10, Depth: 4, Cost: 2 } },
    { name: 'Balanced', note: 'The everyday choice.', scores: { Speed: 7, Depth: 7, Cost: 4 } },
    { name: 'Deep', note: 'Long problems that need care.', scores: { Speed: 3, Depth: 10, Cost: 9 } },
    { name: 'Code', note: 'Reads and changes whole projects.', scores: { Speed: 6, Depth: 9, Cost: 6 } },
    { name: 'Vision', note: 'Screenshots, charts and photos.', scores: { Speed: 6, Depth: 7, Cost: 5 } },
    { name: 'Local', note: 'Stays on your own machine.', scores: { Speed: 5, Depth: 5, Cost: 1 } },
  ],
  value,
  defaultValue,
  onChange,
  cycle = 4,
  paused = false,
  theme = 'dark',
  accent = '#FF5A1F',
  id: anchor,
  className = '',
  showPause = true,
}: ModelDialProps) {
  const root = useRef<HTMLElement>(null);
  const knob = useRef<HTMLSpanElement>(null);
  const group = useId();
  const list = models.slice(0, 8);
  const count = Math.max(1, list.length);
  const find = (name?: string) =>
    Math.max(
      0,
      list.findIndex((m) => m.name === name),
    );
  // Stops keep counting past a full turn, so the knob always takes the short way round.
  const [stop, setStop] = useState(() => find(value ?? defaultValue));
  const [touched, setTouched] = useState(false);
  const [dragging, setDragging] = useState(false);
  const at = value === undefined ? mod(stop, count) : find(value);
  const shown = mod(stop, count) === at ? stop : at;
  const [held, setHeld] = useState(false);
  const running = useRunning(root, paused || held || touched || cycle <= 0);

  const go = (index: number) => {
    let step = mod(index - mod(shown, count), count);
    if (step > count / 2) step -= count;
    if (!step) return;
    setStop(shown + step);
    const model = list[mod(index, count)];
    if (model) onChange?.(model.name);
  };
  const turn = useRef(go);
  useEffect(() => {
    turn.current = go;
  });
  useEffect(() => {
    if (!running) return;
    const id = setTimeout(() => turn.current(at + 1), cycle * 1000);
    return () => clearTimeout(id);
  }, [running, at, cycle]);

  const follow = (x: number, y: number) => {
    const box = knob.current?.getBoundingClientRect();
    if (!box) return;
    const angle = Math.atan2(x - box.left - box.width / 2, box.top + box.height / 2 - y);
    go(mod(Math.round((angle / (Math.PI * 2)) * count), count));
  };
  const now = list[at];
  return (
    <section data-mech="model-dial" id={anchor}
      ref={root}
      className={\`model-dial-tw \${className}\`}
      data-theme={theme}
      aria-label={title}
      style={{ '--m-accent-prop': accent, '--md-turn': \`\${(shown / count) * 360}deg\` } as CSSProperties}
    >
      <style>{styles}</style>
      <div data-panel="" data-m="pane">
        <div data-head="">
          <div>
            <h2>{title}</h2>
            {text && <p>{text}</p>}
          </div>
          {/* It keeps its place when the visitor takes over, so nothing moves under the pointer. */}
          {showPause && cycle > 0 && !paused && <PauseButton held={held} onToggle={() => setHeld((h) => !h)} style={{ visibility: touched ? 'hidden' : undefined }} />}
        </div>
        <div className="md-body">
          <div className="md-dial" role="radiogroup" aria-label={title} onPointerDown={() => setTouched(true)} onFocus={() => setTouched(true)}>
            <span className="md-ticks" aria-hidden="true">
              {Array.from({ length: count * 6 }, (_, i) => (
                <i
                  key={i}
                  data-stop={i % 6 === 0 || undefined}
                  data-lit={i === at * 6 || undefined}
                  style={{ '--md-a': \`\${(i / (count * 6)) * 360}deg\` } as CSSProperties}
                />
              ))}
            </span>
            <span
              ref={knob}
              className="md-knob"
              data-drag={dragging || undefined}
              aria-hidden="true"
              onPointerDown={(e) => {
                e.currentTarget.setPointerCapture(e.pointerId);
                setDragging(true);
                follow(e.clientX, e.clientY);
              }}
              onPointerMove={(e) => dragging && follow(e.clientX, e.clientY)}
              onPointerUp={() => setDragging(false)}
              onPointerCancel={() => setDragging(false)}
            >
              <span>
                <i />
              </span>
            </span>
            {list.map((model, i) => {
              const angle = (i / count) * Math.PI * 2;
              return (
                <label
                  key={model.name}
                  data-m="key"
                  style={{
                    left: \`\${50 + Math.sin(angle) * 41}%\`,
                    top: \`\${50 - Math.cos(angle) * 42}%\`,
                  }}
                >
                  <input
                    type="radio"
                    name={group}
                    checked={i === at}
                    onChange={() => {
                      setTouched(true);
                      go(i);
                    }}
                  />
                  {model.name}
                </label>
              );
            })}
          </div>
          {now && (
            <div className="md-window" data-m="well">
              <div key={now.name} className="md-card">
                <h3>{now.name}</h3>
                {now.note && <p>{now.note}</p>}
              </div>
              {now.scores && (
                <dl>
                  {Object.entries(now.scores)
                    .slice(0, 3)
                    .map(([label, score]) => (
                      <div key={label}>
                        <dt>{label}</dt>
                        <dd>
                          <span data-sr="">{score} out of 10</span>
                          {Array.from({ length: 10 }, (_, i) => (
                            <i
                              key={i}
                              data-lit={i < score || undefined}
                              style={{ '--md-i': i } as CSSProperties}
                              aria-hidden="true"
                            />
                          ))}
                        </dd>
                      </div>
                    ))}
                </dl>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
`;export{e as default};