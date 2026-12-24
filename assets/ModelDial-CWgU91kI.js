var e=`import { useEffect, useId, useRef, useState, type CSSProperties, type RefObject } from 'react';
import './ModelDial.css';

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
      className={\`model-dial \${className}\`}
      data-theme={theme}
      aria-label={title}
      style={{ '--m-accent-prop': accent, '--md-turn': \`\${(shown / count) * 360}deg\` } as CSSProperties}
    >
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