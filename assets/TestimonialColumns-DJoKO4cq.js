var e=`import { useRef, useState, useEffect, type CSSProperties } from 'react';
import './TestimonialColumns.css';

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
  /** Anchor for links such as #pricing. */
  id?: string;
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

function Tape({
  direction,
  startPaused,
  showRoles,
  entries,
  index,
  duration,
}: {
  entries: Testimonial[];
  direction: string;
  startPaused: boolean;
  showRoles: boolean;
  index: number;
  duration: number;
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
      strip.style.transform =
        'translateY(' +
        (direction === 'down' || (direction === 'alternate' && index % 2) ? progress - 1 : -progress) * 50 +
        '%)';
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
    <div data-m="tape"
      className="tc-tape"
      onPointerEnter={(e) => setHeld(e.pointerType === 'mouse')}
      onPointerLeave={() => setHeld(false)}
      onFocus={(e) => setFocused(e.target.matches(':focus-visible'))}
      onBlur={() => setFocused(false)}
    >
      <button
        type="button"
        aria-label={(paused ? 'Play' : 'Pause') + ' track ' + (index + 1)}
        onClick={() => {
          setPaused(!paused);
          setFocused(false);
          setHeld(false);
        }}
      >
        <span>
          {paused ? '▶' : 'Ⅱ'} TRK {String(index + 1).padStart(2, '0')}
        </span>
        <span ref={counter}>00:00</span>
      </button>
      <div className="tc-window">
        <div ref={track}>
          {[0, 1].map((copy) => (
            <div className="tc-roll" key={copy} aria-hidden={copy === 1 || undefined}>
              {entries.map((t, i) => (
                <figure data-m="tile" key={i}>
                  <b aria-hidden="true">
                    {t.name
                      .split(' ')
                      .filter((word) => /^[\\p{L}\\p{N}]/u.test(word))
                      .map((word) => word[0])
                      .join('')
                      .slice(0, 2)}
                  </b>
                  <blockquote>“{t.quote}”</blockquote>
                  <figcaption>
                    {t.name}
                    <small>{showRoles ? t.role : null}</small>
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
  accent = '#FF5A1F',
  featuredIndex = 1,
  direction = 'alternate',
  startPaused = false,
  showRoles = true,
  showPortrait = true,
  id,
  className = '',
}: TestimonialColumnsProps) {
  const root = useRef<HTMLElement>(null);
  const [capacity, setCapacity] = useState(1);
  useEffect(() => {
    const observer = new ResizeObserver(([entry]) =>
      setCapacity(Math.max(1, Math.floor(entry!.contentRect.width / (showPortrait ? 410 : 230)))),
    );
    observer.observe(root.current!);
    return () => observer.disconnect();
  }, [showPortrait]);

  const featured = Math.min(testimonials.length - 1, Math.max(0, featuredIndex - 1));
  const lead = testimonials[featured];
  const rest = showPortrait ? testimonials.filter((_, i) => i !== featured) : testimonials;
  const count = Math.min(Math.max(1, Math.floor(columns) || 1), capacity, rest.length);
  return (
    <section id={id} data-mech="testimonial-columns"
      ref={root}
      className={\`testimonial-columns \${className}\`}
      data-theme={theme}
      style={
        {
          '--tc-accent': \`var(--cg-accent, \${accent})\`,
          '--tc-wall': wallHeight + 'px',
          '--tc-count': count,
        } as CSSProperties
      }
    >
      <div className="tc-room">
        <header>
          <h2>{title}</h2>
          <div>
            {eyebrow && <strong>{eyebrow}</strong>}
            {text && <p>{text}</p>}
          </div>
          <svg viewBox="0 0 180 48" aria-hidden="true">
            {Array.from({ length: 45 }, (_, i) => (
              <rect key={i} x={i * 4} y={24 - ((i * 37) % 22)} width="2" height={2 + 2 * ((i * 37) % 22)} />
            ))}
          </svg>
        </header>
        <div className="tc-mix">
          {showPortrait && lead && (
            <figure data-m="lead" className="tc-lead">
              <svg viewBox="0 0 200 200" aria-hidden="true">
                <circle cx="100" cy="100" r="99" fill="#101010" />
                {Array.from({ length: 17 }, (_, i) => (
                  <circle
                    key={i}
                    cx="100"
                    cy="100"
                    r={43 + i * 3.3}
                    fill="none"
                    stroke="#555"
                    strokeWidth=".65"
                  />
                ))}
                <circle cx="100" cy="100" r="38" fill="var(--a)" />
                <circle cx="100" cy="100" r="5" />
              </svg>
              <div>
                <blockquote>“{lead.quote}”</blockquote>
                <figcaption>
                  {lead.name}
                  <small>{showRoles ? lead.role : null}</small>
                </figcaption>
              </div>
            </figure>
          )}
          {count > 0 && (
            <div style={{ width: showPortrait ? undefined : '100%' }} className="tc-deck">
              {Array.from({ length: count }, (_, i) => (
                <Tape
                  direction={direction}
                  startPaused={startPaused}
                  showRoles={showRoles}
                  key={i}
                  entries={rest.filter((_, j) => j % count === i)}
                  index={i}
                  duration={duration}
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