var e=`import { useRef, useState, useEffect, type CSSProperties } from 'react';
import './TestimonialColumns.css';

export type Testimonial = { quote: string; name: string; role?: string };

export interface TestimonialColumnsProps {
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
function Tape({
  entries,
  index,
  duration,
  demo,
}: {
  entries: Testimonial[];
  index: number;
  duration: number;
  demo: boolean;
}) {
  const track = useRef<HTMLDivElement>(null);
  const counter = useRef<HTMLSpanElement>(null);
  const [paused, setPaused] = useState(false);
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
      strip.style.transform = 'translateY(' + (index % 2 ? progress - 1 : -progress) * 50 + '%)';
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
  }, [duration, index]);
  return (
    <div
      className="tc-tape"
      onPointerEnter={(e) => setHeld(e.pointerType === 'mouse')}
      onPointerLeave={() => setHeld(false)}
      onFocus={(e) => setFocused(e.target.matches(':focus-visible'))}
      onBlur={() => setFocused(false)}
    >
      <button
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
      <div className="tc-window">
        <div ref={track}>
          {[0, 1].map((copy) => (
            <div className="tc-roll" key={copy} aria-hidden={copy === 1 || undefined}>
              {entries.map((t, i) => (
                <figure key={i}>
                  {demo && (
                    <img
                      alt=""
                      src={'https://images.unsplash.com/photo-' + photos[sessions.indexOf(t)] + '?w=640&q=80'}
                    />
                  )}
                  <blockquote>“{t.quote}”</blockquote>
                  <figcaption>
                    {t.name}
                    <small>{t.role}</small>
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
  accent = '#d68b39',
  className = '',
}: TestimonialColumnsProps) {
  const root = useRef<HTMLElement>(null);
  const [capacity, setCapacity] = useState(1);
  useEffect(() => {
    const observer = new ResizeObserver(([entry]) =>
      setCapacity(Math.max(1, Math.floor(entry!.contentRect.width / 460))),
    );
    observer.observe(root.current!);
    return () => observer.disconnect();
  }, []);
  const demo = testimonials === sessions;
  const [lead, ...rest] = testimonials;
  const count = Math.min(Math.max(1, Math.floor(columns) || 1), capacity, rest.length);
  return (
    <section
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
          <svg viewBox="0 0 116 56" aria-hidden="true">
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
        <div className="tc-mix">
          {lead && (
            <figure className="tc-lead">
              {demo && <img src={'https://images.unsplash.com/photo-' + photos[0] + '?w=1200&q=90'} alt="" />}
              <div>
                <blockquote>“{lead.quote}”</blockquote>
                <figcaption>
                  {lead.name}
                  <small>{lead.role}</small>
                </figcaption>
              </div>
            </figure>
          )}
          {count > 0 && (
            <div className="tc-deck">
              {Array.from({ length: count }, (_, i) => (
                <Tape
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
}\r
`;export{e as default};