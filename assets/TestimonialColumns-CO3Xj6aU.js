var e=`import { useRef, useState, useEffect, type CSSProperties } from 'react';

// Keys, drums, latches and the other moving parts.
const mech = \`/* Mechanical parts (docs/DESIGN_SYSTEM.md). */
[data-mech='testimonial-columns'] {
  --m-a: var(--tc-accent);
  --m-on: var(--cg-on-accent, oklch(from var(--m-a) clamp(0, (0.64 - l) * 1000, 1) 0 0));
  --m-ground: var(--cg-bg, #0b0b0c);
  --m-face: var(--cg-card, #232328);
  --m-ink: var(--cg-card-fg, var(--cg-fg, #f4f4f5));
  --m-rim: var(--cg-border, #3a3a41);
  --m-edge: color-mix(in oklab, var(--m-face), #000 74%);
  --m-well: color-mix(in oklab, var(--m-ground), #000 40%);
  --m-snap: cubic-bezier(0.3, 1.5, 0.5, 1);
}
[data-mech='testimonial-columns'][data-theme='light'] {
  --m-ground: var(--cg-bg, #f0f0ef);
  --m-face: var(--cg-card, #ffffff);
  --m-ink: var(--cg-card-fg, var(--cg-fg, #101011));
  --m-rim: var(--cg-border, #cfcfce);
  --m-edge: color-mix(in oklab, var(--m-face), #000 30%);
  --m-well: color-mix(in oklab, var(--m-ground), #000 7%);
}
[data-mech='testimonial-columns'] .tc-roll figure {
  border-radius: 10px;
}
[data-mech='testimonial-columns'] .tc-window {
  background: repeating-linear-gradient(90deg, var(--m-rim) 0 4px, transparent 4px 10px) left top / 100% 6px no-repeat;
}
@media (prefers-reduced-motion: reduce) {
  [data-mech] [data-m],
  [data-mech] [data-m]::before,
  [data-drum-wheel] {
    animation: none !important;
    transition: none !important;
  }
}\`;

const styles = \`.testimonial-columns {
  --paper: var(--cg-bg, #f0f0ef);
  --ink: var(--cg-fg, #101011);
  --muted: var(--cg-muted, #57575c);
  --line: var(--cg-border, #d2d2d1);
  --a: var(--tc-accent);
  --soft: var(--cg-card, color-mix(in srgb, var(--ink) 5%, var(--paper)));
  container-type: inline-size;
  color: var(--ink);
  background: var(--paper);
  font: 16px/1.5 var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif);
  overflow-wrap: anywhere;
}
.testimonial-columns[data-theme='dark'] {
  --paper: var(--cg-bg, #0b0b0c);
  --ink: var(--cg-fg, #f4f4f5);
  --muted: var(--cg-muted, #a3a3ab);
  --line: var(--cg-border, #2f2f35);
}
.testimonial-columns * {
  box-sizing: border-box;
}
.testimonial-columns :where(h2, h3, blockquote, figure, p, dl, dd, ol, ul) {
  margin: 0;
  padding: 0;
}
.testimonial-columns :is(button, input) {
  font: inherit;
  color: inherit;
  background: none;
  border: 0;
  cursor: pointer;
  padding: 0;
}
.testimonial-columns :focus-visible {
  outline: 2px solid var(--cg-focus, var(--ink));
  outline-offset: -2px;
}
.testimonial-columns__inner,
.testimonial-columns .tc-room {
  max-width: var(--cg-section-max, 1240px);
  margin: auto;
  padding: var(--cg-section-y, clamp(64px, 9cqi, 120px)) var(--cg-section-x, clamp(20px, 5cqi, 56px));
}
.testimonial-columns h2 {
  font-family: var(--cg-font-display, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif);
  font-weight: 600;
  font-size: var(--cg-title-size, clamp(2.2rem, 5.2cqi, 3.75rem));
  letter-spacing: -0.058em;
  line-height: 1.02;
  max-width: 22ch;
  text-wrap: balance;
}
.testimonial-columns header p {
  color: var(--muted);
  max-width: 55ch;
  margin-top: 16px;
}
.testimonial-columns__eyebrow,
.testimonial-columns .fs-imprint,
.testimonial-columns header strong {
  display: flex;
  align-items: center;
  gap: 9px;
  font: 600 13px/1.4 var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif);
  margin-bottom: 20px;
}
.testimonial-columns__eyebrow:before,
.testimonial-columns .fs-imprint:before,
.testimonial-columns header strong:before {
  content: '';
  width: 18px;
  height: 10px;
  background: var(--a);
}

.tc-room header,
.tc-mix,
.tc-tape button {
  display: flex;
  align-items: center;
  gap: 3cqw;
}
.tc-room header {
  padding-bottom: 26px;
}
.tc-room header svg {
  margin-left: auto;
  width: 20%;
  fill: currentColor;
}
.tc-room header :is(p, strong) {
  margin: 0;
}
.tc-room header h2 {
  font-size: var(--cg-title-size, clamp(2.2rem, 5.2cqi, 3.75rem));
}
.tc-mix {
  align-items: stretch;
  gap: 14px;
}
.tc-room .tc-lead {
  width: 37%;
  background: var(--a);
  color: var(--cg-on-accent, oklch(from var(--a) clamp(0, (0.64 - l) * 1000, 1) 0 0));
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: 3cqw;
  gap: 32px;
}
.tc-lead svg {
  width: 68%;
  align-self: center;
}
.tc-lead blockquote {
  font-size: clamp(21px, 2.65cqw, 36px);
  line-height: 1.18;
  font-weight: 600;
  letter-spacing: -0.035em;
}
.tc-deck {
  display: grid;
  grid-template-columns: repeat(var(--tc-count), minmax(0, 1fr));
  gap: 14px;
  flex: 1;
  min-width: 0;
}
.tc-tape button {
  justify-content: space-between;
  background: var(--tc-accent);
  color: var(--cg-on-accent, oklch(from var(--tc-accent) clamp(0, (0.64 - l) * 1000, 1) 0 0));
  width: 100%;
  padding: 12px;
  font: 13px var(--cg-font-mono, Geist Mono Variable, Geist Mono, ui-monospace, SFMono-Regular, Menlo, monospace);
}
.tc-window {
  height: calc(var(--tc-wall) - 38px);
  overflow: hidden;
}
.tc-roll {
  display: grid;
  min-height: var(--tc-wall);
  gap: 12px;
  padding-top: 12px;
}
.tc-roll figure {
  border: 1px solid var(--line);
  padding: 20px;
  font-size: 16px;
}
.tc-roll b {
  display: grid;
  place-items: center;
  width: 34px;
  height: 34px;
  background: var(--soft);
  border-radius: 50%;
  font: 13px var(--cg-font-mono, Geist Mono Variable, Geist Mono, ui-monospace, SFMono-Regular, Menlo, monospace);
  margin-bottom: 16px;
}
.tc-room figcaption {
  font-size: 14px;
  font-weight: 650;
  margin-top: 20px;
}
.tc-room small {
  display: block;
  opacity: 0.9;
  font-weight: 400;
}
@container (max-width:620px) {
  .tc-room header {
    display: block;
  }
  .tc-room header svg {
    display: none;
  }
  .tc-mix {
    flex-direction: column;
  }
  .tc-room .tc-lead {
    width: 100%;
    padding: 20px;
  }
  .tc-lead svg {
    width: 100px;
    align-self: start;
  }
}
@media (prefers-reduced-motion: reduce) {
  .tc-tape > button {
    display: none;
  }
}
@media (prefers-reduced-motion: reduce) {
  .tc-window {
    overflow: auto;
  }
  .tc-roll[aria-hidden] {
    display: none;
  }
}
\`;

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
      <style>{styles}</style>
      <div className="tc-room relative mx-auto w-full">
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
    <style>{mech}</style></section>
  );
}
`;export{e as default};