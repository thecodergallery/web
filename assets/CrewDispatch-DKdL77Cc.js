var e=`import { useEffect, useId, useRef, useState, type CSSProperties, type RefObject } from 'react';
import './CrewDispatch.css';

export interface CrewMember {
  role: string;
  /** The job printed on the ticket. */
  job: string;
  /** Up to three tools. */
  tools?: string[];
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

export interface CrewDispatchProps {
  /** Shows the pause button. Keep it on, or offer your own: people must be able to stop motion that runs by itself. */
  showPause?: boolean;
  title?: string;
  /** The request typed into the field. */
  prompt?: string;
  /** One to four people or agents: { role, job, tools }. */
  crew?: CrewMember[];
  /** Milliseconds per character. */
  typeSpeed?: number;
  /** Seconds the finished crew stays before it starts again. 0 plays once. */
  hold?: number;
  /** Holds the scene where it is. */
  paused?: boolean;
  /** Text on the send key. */
  sendLabel?: string;
  /** Called when a visitor sends their own request. */
  onSend?: (prompt: string) => void;
  /** Colour theme. */
  theme?: 'dark' | 'light';
  /** Accent for what is on or selected. Text on it turns black or white by itself. */
  accent?: string;
  /** Anchor for links such as #pricing. */
  id?: string;
  className?: string;
}

// One request goes in, and a job ticket prints for everyone who will work on it.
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

export default function CrewDispatch({
  title = 'One request, a whole crew',
  prompt = 'Find out why sign-ups fell last week',
  crew = [
    { role: 'Researcher', job: 'Read the support inbox', tools: ['Mail', 'Search'] },
    { role: 'Analyst', job: 'Compare both weeks', tools: ['SQL', 'Sheets'] },
    { role: 'Writer', job: 'Put it on one page', tools: ['Docs'] },
  ],
  typeSpeed = 42,
  hold = 5,
  paused = false,
  sendLabel = 'Send',
  onSend,
  theme = 'dark',
  accent = '#FF5A1F',
  id: anchor,
  className = '',
  showPause = true,
}: CrewDispatchProps) {
  const root = useRef<HTMLElement>(null);
  const field = useId();
  const team = crew.slice(0, 4);
  // null means the demo is typing; a string is what the visitor typed.
  const [own, setOwn] = useState<string | null>(null);
  // The finished scene is what gets server-rendered and what reduced motion shows.
  const [typed, setTyped] = useState(prompt.length);
  const [out, setOut] = useState(team.length);
  const [down, setDown] = useState(false);
  const [run, setRun] = useState(0);
  const [held, setHeld] = useState(false);
  const running = useRunning(root, paused || held);
  const auto = own === null;
  const started = useRef(false);

  useEffect(() => {
    if (!running) return;
    const steps = team.length;
    let wait = 0;
    let next: () => void;
    if (auto && !started.current) {
      next = () => {
        started.current = true;
        setOut(0);
        setTyped(0);
      };
    } else if (auto && typed < prompt.length && !down) {
      wait = typed ? typeSpeed : 700;
      next = () => setTyped(typed + 1);
    } else if (out === 0 && !down && auto) {
      wait = 420;
      next = () => setDown(true);
    } else if (down) {
      wait = 190;
      next = () => {
        setDown(false);
        setRun(run + 1);
        setOut(1);
      };
    } else if (out > 0 && out < steps) {
      wait = 420;
      next = () => setOut(out + 1);
    } else if (auto && hold > 0) {
      wait = hold * 1000;
      next = () => {
        setOut(0);
        setTyped(0);
      };
    } else return;
    const id = setTimeout(next, wait);
    return () => clearTimeout(id);
  }, [running, auto, typed, out, down, run, prompt, typeSpeed, hold, team.length]);

  const value = own ?? prompt.slice(0, typed);
  // Keep the end of the demo text in view while it types.
  useEffect(() => {
    const input = document.getElementById(field) as HTMLInputElement | null;
    if (auto && input) input.scrollLeft = input.scrollWidth;
  }, [auto, typed, field]);
  return (
    <section data-mech="crew-dispatch" id={anchor}
      ref={root}
      className={\`crew-dispatch \${className}\`}
      data-theme={theme}
      aria-label={title}
      style={{ '--m-accent-prop': accent, '--cd-n': team.length } as CSSProperties}
    >
      <div data-panel="" data-m="pane">
        <div data-head="">
          <h2>{title}</h2>
          {showPause && !paused && <PauseButton held={held} onToggle={() => setHeld((h) => !h)} style={{ visibility: auto ? undefined : 'hidden' }} />}
        </div>
        <form
          className="cd-form"
          onSubmit={(e) => {
            e.preventDefault();
            if (!value.trim()) return;
            const still = matchMedia('(prefers-reduced-motion: reduce)').matches || paused;
            setOwn(value);
            onSend?.(value.trim());
            setOut(still ? team.length : 0);
            setDown(!still);
          }}
        >
          <label data-sr="" htmlFor={field}>
            Request
          </label>
          <input
            id={field}
            data-m="well"
            autoComplete="off"
            value={value}
            placeholder="Type a request"
            onFocus={() => {
              if (!auto) return;
              setOwn(prompt);
              setOut(team.length);
              setDown(false);
            }}
            onChange={(e) => setOwn(e.target.value)}
          />
          <button type="submit" data-m="key action main" data-down={down || undefined}>
            {sendLabel}
          </button>
        </form>
        <div className="cd-slot" aria-hidden="true" />
        <ol className="cd-crew" aria-label="Crew">
          {team.map((member, i) => (
            <li key={member.role}>
              <article key={run} data-out={i < out || undefined}>
                <span className="cd-no" aria-hidden="true">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h3>{member.role}</h3>
                <p>{member.job}</p>
                {!!member.tools?.length && (
                  <ul aria-label="Tools">
                    {member.tools.slice(0, 3).map((tool) => (
                      <li key={tool}>{tool}</li>
                    ))}
                  </ul>
                )}
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
`;export{e as default};