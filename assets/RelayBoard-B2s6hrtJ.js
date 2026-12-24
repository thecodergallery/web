var e=`import { useEffect, useRef, useState } from 'react';
import './RelayBoard.css';

const WHEEL = [9, 0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 0];

// Digits roll in their own windows. Screen readers get the plain text.
function MechDrum({ text }) {
  return (
    <span data-drum="">
      <span data-sr="">{text}</span>
      {Array.from(text).map((c, i) =>
        c >= '0' && c <= '9' ? (
          <span key={i - text.length} data-drum-col="" aria-hidden="true">
            <span data-drum-wheel="" style={{ '--d': Number(c), '--i': i }}>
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
function useRunning(ref, paused) {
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

// A lead sends one signal at a time down grooves in the board. Each agent it reaches drops in and switches on its tools.
/** @param {Record<string, any>} props */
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
}) {
  const root = useRef(null);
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
    <section
      data-mech="relay-board"
      id={anchor}
      ref={root}
      className={\`relay-board \${className}\`}
      data-theme={theme}
      aria-label={title}
      style={{
        '--m-accent-prop': accent,
        '--rb-n': crew.length,
        '--rb-to': \`\${centre}%\`,
        '--rb-left': \`\${Math.min(50, centre)}%\`,
        '--rb-width': \`\${Math.abs(centre - 50)}%\`,
        '--rb-pace': \`\${1 / Math.max(0.1, speed)}\`,
      }}
    >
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
                    <span key={tool} className="rb-tool" style={{ '--rb-k': k }}>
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