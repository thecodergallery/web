var e=`import { useRef, useState, useEffect, type CSSProperties } from 'react';

// Scoped theme, container queries and motion.
const styles = \`/* Testimonial Columns: flat black and white, one accent used sparingly. */
.testimonial-columns-tw {
  --base: var(--cg-bg, #0a0a0a);
  --ink: var(--cg-fg, #f5f5f5);
  --face: var(--cg-font-display, var(--cg-font-body, ui-sans-serif, system-ui, sans-serif));
  --sea: var(--cg-muted, #a3a3a3);
  --line: var(--cg-border, #262626);
  container-type: inline-size;
  color: var(--ink);
  background: var(--base);
  font-family: var(--cg-font-body, ui-sans-serif, system-ui, sans-serif);
  &[data-theme='light'] {
    --base: var(--cg-bg, #ffffff);
    --ink: var(--cg-fg, #0a0a0a);
    --sea: var(--cg-muted, #525252);
    --line: var(--cg-border, #e5e5e5);
  }
  & * {
    box-sizing: border-box;
  }
  & :is(figure, blockquote, h2, p) {
    margin: 0;
  }
  & .tc-room {
    padding: 2cqi 4cqi 4cqi;
    overflow-wrap: anywhere;
  }
  & header {
    display: flex;
    align-items: center;
    gap: 3cqi;
    margin-bottom: 2cqi;
  }
  & h2 {
    font: 600 8.4cqi/1.04 var(--face);
    letter-spacing: -0.045em;
  }
  & header div {
    font-size: clamp(14px, 1.25cqi, 22px);
  }
  & strong {
    color: var(--ink);
  }
  & svg {
    width: 7cqi;
    margin-left: auto;
    color: var(--tc-accent);
    fill: var(--base);
    flex: none;
  }
  & .tc-mix {
    display: flex;
    gap: 2cqi;
  }
  & .tc-lead {
    position: relative;
    display: flex;
    align-items: end;
    flex: 1;
    min-height: var(--tc-wall);
    isolation: isolate;
    border-radius: 10px;
    overflow: hidden;
    background: #111111;
    color: #ffffff;
  }
  & img {
    display: block;
    width: 100%;
    object-fit: cover;
    filter: grayscale(1);
  }
  & .tc-lead img,
  & .tc-lead:after {
    position: absolute;
    inset: 0;
    height: 100%;
    z-index: -1;
    object-position: 50% 46%;
  }
  & .tc-lead:after {
    content: '';
    background: rgb(0 0 0 / 0.55);
  }
  & .tc-lead div {
    padding: 3cqi;
  }
  & .tc-lead blockquote {
    font: 600 3cqi/1.15 var(--face);
    letter-spacing: -0.03em;
    text-wrap: balance;
  }
  & figcaption {
    display: flex;
    align-items: baseline;
    gap: 0.6em;
    flex-wrap: wrap;
    margin-top: 1.3em;
    font-weight: 700;
  }
  & small {
    color: var(--sea);
    font-weight: 400;
  }
  & .tc-lead small {
    color: #d4d4d4;
  }
  & .tc-deck {
    width: 48%;
    display: grid;
    grid-template-columns: repeat(var(--tc-count), minmax(0, 1fr));
    gap: 2cqi;
  }
  & .tc-tape {
    height: var(--tc-wall);
    display: flex;
    flex-direction: column;
  }
  & button {
    display: flex;
    justify-content: space-between;
    padding: 0.7em 0.3em;
    cursor: pointer;
    background: none;
    border: 0;
    border-block: 1px solid var(--line);
    color: inherit;
    font: 500 14px var(--cg-font-body, ui-sans-serif, system-ui, sans-serif);
    font-variant-numeric: tabular-nums;
  }
  & button:hover {
    color: var(--ink);
  }
  & button:focus-visible {
    outline: 2px solid var(--cg-focus, var(--ink));
  }
  & button span:first-child {
    color: var(--sea);
  }
  & .tc-window {
    overflow: hidden;
    mask-image: linear-gradient(transparent, #000 4%, #000 91%, transparent);
  }
  & .tc-roll {
    display: flex;
    flex-direction: column;
    justify-content: space-around;
    min-height: var(--tc-wall);
  }
  & .tc-roll figure {
    padding: 1.35em 0;
    border-bottom: 1px solid var(--line);
  }
  & .tc-roll img {
    border-radius: 8px;
    aspect-ratio: 1.75;
    object-position: 50% 36%;
    margin-bottom: 1em;
  }
  & .tc-roll blockquote {
    font-size: clamp(18px, 1.5cqi, 30px);
    line-height: 1.3;
    letter-spacing: -0.025em;
  }
  @container (max-width:919px) {
    & .tc-room {
      padding: 5cqi;
    }
    & header {
      display: grid;
      grid-template-columns: 1fr auto;
      margin-bottom: 6cqi;
    }
    & header div {
      grid-column: 1/-1;
    }
    & svg {
      grid-area: 1/2;
      width: 13cqi;
    }
    & h2 {
      font-size: 13cqi;
    }
    & .tc-mix {
      display: block;
    }
    & .tc-lead {
      min-height: clamp(445px, 112cqi, 650px);
    }
    & .tc-lead div {
      padding: 6cqi;
    }
    & .tc-lead blockquote {
      font-size: clamp(26px, 5.6cqi, 40px);
    }
    & .tc-deck {
      width: 100%;
      margin-top: 6cqi;
    }
  }
  @media (prefers-reduced-motion: reduce) {
    & .tc-window,
    & .tc-tape {
      height: auto;
      overflow: visible;
      mask-image: none;
    }
    & .tc-window > div {
      transform: none !important;
    }
    & button,
    & .tc-roll[aria-hidden] {
      display: none;
    }
    & .tc-roll {
      min-height: 0;
    }
  }
}\`;

export type Testimonial = { quote: string; name: string; role?: string };

export interface TestimonialColumnsProps {
  featuredIndex?: number;
  direction?: 'alternate' | 'up' | 'down';
  startPaused?: boolean;
  showRoles?: boolean;
  showPortrait?: boolean;
  /** Section label. */
  eyebrow?: string;
  title?: string;
  text?: string;
  /** The quotes: { quote, name, role }. They are dealt out over the columns. */
  testimonials?: Testimonial[];
  /** Maximum number of moving strips beside the lead quote. */
  columns?: number;
  /** Seconds per loop of the first strip. */
  duration?: number;
  /** Height of the moving wall in px. */
  wallHeight?: number;
  /** Colour theme. Both use flat colours. */
  theme?: 'dark' | 'light';
  /** Section accent. */
  accent?: string;
  className?: string;
}

// Room 04 — a studio portrait beside moving strips of session notes.
const sessions: Testimonial[] = [
  {
    quote: 'You can still hear the stool creak before the first chord. I’m so glad we left it in.',
    name: 'Mara Ellis',
    role: 'Piano & vocals',
  },
  {
    quote: 'We put the brass in the stairwell. That last note hangs there for a full four seconds.',
    name: 'Jon Bell',
    role: 'Trumpet',
  },
  {
    quote: 'By take three, I’d forgotten there was a microphone in the room.',
    name: 'Etta Cole',
    role: 'Vocals',
  },
  {
    quote: 'One ribbon mic, twelve strings and a single take. That’s the whole B-side.',
    name: 'Luis Vera',
    role: 'Guitar',
  },
  {
    quote: 'I brought in a voice memo from the night bus. We built the opening track around it.',
    name: 'Aya Min',
    role: 'Producer',
  },
  {
    quote: 'They tuned the room around my kick drum before anyone touched a fader.',
    name: 'Sam Ward',
    role: 'Drums',
  },
  {
    quote: 'We tracked the quartet in a circle. You can hear us breathe together.',
    name: 'Iris Lowe',
    role: 'Viola',
  },
];
const photos = [
  '1534528741775-53994a69daeb',
  '1500648767791-00dcc994a43e',
  '1531123897727-8f129e1688ce',
  '1506794778202-cad84cf45f1d',
  '1524504388940-b1c1722653e1',
  '1507003211169-0a1dd7228f2d',
  '1534751516642-a1af1ef26a56',
];
function Tape({ direction, startPaused, showRoles,
  entries,
  index,
  duration,
  demo,
}: {
  entries: Testimonial[];
  direction: string; startPaused: boolean; showRoles: boolean;
  index: number;
  duration: number;
  demo: boolean;
}) {
  const track = useRef<HTMLDivElement>(null);
  const counter = useRef<HTMLSpanElement>(null);
  const [paused, setPaused] = useState(startPaused);
  const [held, setHeld] = useState(false);
  const [focused, setFocused] = useState(false);
  const braking = useRef(false);
  useEffect(() => {
    braking.current = held || focused || paused;
  }, [held, focused, paused]);
  useEffect(() => {
    const strip = track.current;
    if (!strip) return;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)');
    let id = 0,
      last = 0,
      speed = 1,
      elapsed = 0,
      second = -1;
    const period = Math.max(6, duration) * (1 + index * 0.14);
    const frame = (time: number) => {
      const dt = Math.min(0.08, (time - last) / 1000);
      last = time;
      speed = Math.max(0, Math.min(1, speed + (braking.current ? -4 : 3) * dt));
      elapsed += dt * speed;
      const progress = (elapsed / period + (index % 2 ? 0.165 : 0)) % 1;
      strip.style.transform = 'translateY(' + ((direction === 'down' || (direction === 'alternate' && index % 2)) ? progress - 1 : -progress) * 50 + '%)';
      if (second !== Math.floor(elapsed) && counter.current) {
        second = Math.floor(elapsed);
        counter.current.textContent =
          String(Math.floor(second / 60)).padStart(2, '0') + ':' + String(second % 60).padStart(2, '0');
      }
      id = requestAnimationFrame(frame);
    };
    function start() {
      cancelAnimationFrame(id);
      if (!reduce.matches) id = requestAnimationFrame(frame);
    }
    reduce.addEventListener('change', start);
    start();
    return () => {
      cancelAnimationFrame(id);
      reduce.removeEventListener('change', start);
    };
  }, [duration, index, direction]);
  return (
    <div
      className="tc-tape [height:var(--tc-wall)] flex flex-col"
      onPointerEnter={(e) => setHeld(e.pointerType === 'mouse')}
      onPointerLeave={() => setHeld(false)}
      onFocus={(e) => setFocused(e.target.matches(':focus-visible'))}
      onBlur={() => setFocused(false)}
    >
      <button
        className="flex justify-between [padding:0.7em_0.3em] cursor-pointer text-inherit tabular-nums"
        type="button"
        aria-label={'Pause track ' + (index + 1)}
        aria-pressed={paused}
        onClick={() => {
          setPaused(!paused);
          setFocused(false);
          setHeld(false);
        }}
      >
        <span>
          {paused || focused || held ? 'Ⅱ' : '▶'} TRK {String(index + 1).padStart(2, '0')}
        </span>
        <span ref={counter}>00:00</span>
      </button>
      <div className="tc-window overflow-hidden">
        <div ref={track}>
          {[0, 1].map((copy) => (
            <div
              className="tc-roll flex flex-col justify-around [min-height:var(--tc-wall)]"
              key={copy}
              aria-hidden={copy === 1 || undefined}
            >
              {entries.map((t, i) => (
                <figure key={i}>
                  {demo && (
                    <img
                      className="block w-full object-cover"
                      alt=""
                      src={'https://images.unsplash.com/photo-' + photos[sessions.indexOf(t)] + '?w=640&q=80'}
                    />
                  )}
                  <blockquote>“{t.quote}”</blockquote>
                  <figcaption className="flex items-baseline [gap:0.6em] flex-wrap [margin-top:1.3em] font-bold">
                    {t.name}
                    <small className="[color:var(--sea)] font-normal">{showRoles ? t.role : null}</small>
                  </figcaption>
                </figure>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
export default function TestimonialColumns({
  eyebrow = 'Studio journals',
  title = 'Room 04',
  text = 'Field recordings from our artists',
  testimonials = sessions,
  columns = 2,
  duration = 40,
  wallHeight = 620,
  theme = 'dark',
  accent = '#2563EB',
  featuredIndex = 1,
  direction = "alternate",
  startPaused = false,
  showRoles = true,
  showPortrait = true,
  className = '',
}: TestimonialColumnsProps) {
  const root = useRef<HTMLElement>(null);
  const [capacity, setCapacity] = useState(1);
  useEffect(() => {
    const observer = new ResizeObserver(([entry]) =>
      setCapacity(Math.max(1, Math.floor(entry!.contentRect.width / (showPortrait ? 460 : 230)))),
    );
    observer.observe(root.current!);
    return () => observer.disconnect();
  }, [showPortrait]);
  const demo = testimonials === sessions;
  const featured = Math.min(testimonials.length - 1, Math.max(0, featuredIndex - 1));
  const lead = testimonials[featured];
  const rest = showPortrait ? testimonials.filter((_, i) => i !== featured) : testimonials;
  const count = Math.min(Math.max(1, Math.floor(columns) || 1), capacity, rest.length);
  return (
    <section
      ref={root}
      className={\`testimonial-columns-tw [container-type:inline-size] leading-[normal] \${className}\`}
      data-theme={theme}
      style={
        {
          '--tc-accent': \`var(--cg-accent, \${accent})\`,
          '--tc-wall': wallHeight + 'px',
          '--tc-count': count,
        } as CSSProperties
      }
    >
      <style>{styles}</style>
      <div className="tc-room [padding:2cqi_4cqi_4cqi] [overflow-wrap:anywhere]">
        <header className="flex items-center [gap:3cqi] [margin-bottom:2cqi]">
          <h2>{title}</h2>
          <div>
            {eyebrow && <strong className="[color:var(--sea)]">{eyebrow}</strong>}
            {text && <p>{text}</p>}
          </div>
          <svg
            className="[width:11cqi] ml-auto [color:var(--tc-accent)] fill-[var(--base)] flex-none"
            viewBox="0 0 116 56"
            aria-hidden="true"
          >
            {[28, 88].map((x) => (
              <g key={x} transform={'translate(' + x + ' 28)'}>
                <circle r="28" fill="currentColor" />
                {[0, 120, 240].map((a) => (
                  <ellipse key={a} transform={'rotate(' + a + ')'} cy="-15" rx="9" ry="7" />
                ))}
                <circle r="3" />
              </g>
            ))}
          </svg>
        </header>
        <div className="tc-mix flex [gap:2cqi]">
          {showPortrait && lead && (
            <figure className="tc-lead relative flex items-end flex-1 [min-height:var(--tc-wall)] isolate [color:#ffffff]">
              {demo && (
                <img
                  className="block w-full object-cover"
                  src={'https://images.unsplash.com/photo-' + photos[featured] + '?w=1200&q=90'}
                  alt=""
                />
              )}
              <div>
                <blockquote>“{lead.quote}”</blockquote>
                <figcaption className="flex items-baseline [gap:0.6em] flex-wrap [margin-top:1.3em] font-bold">
                  {lead.name}
                  <small className="[color:var(--sea)] font-normal">{showRoles ? lead.role : null}</small>
                </figcaption>
              </div>
            </figure>
          )}
          {count > 0 && (
            <div style={{width:showPortrait?undefined:"100%"}} className="tc-deck [width:48%] grid [grid-template-columns:repeat(var(--tc-count),_minmax(0,_1fr))] [gap:2cqi]">
              {Array.from({ length: count }, (_, i) => (
                <Tape direction={direction} startPaused={startPaused} showRoles={showRoles}
                  key={i}
                  entries={rest.filter((_, j) => j % count === i)}
                  index={i}
                  duration={duration}
                  demo={demo}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
`;export{e as default};