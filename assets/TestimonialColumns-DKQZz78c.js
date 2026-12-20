var e=`import { useRef, useState, useEffect, type CSSProperties } from 'react';\r
import './TestimonialColumns.css';\r
\r
export type Testimonial = { quote: string; name: string; role?: string };\r
\r
export interface TestimonialColumnsProps {\r
  featuredIndex?: number;\r
  direction?: 'alternate' | 'up' | 'down';\r
  startPaused?: boolean;\r
  showRoles?: boolean;\r
  showPortrait?: boolean;\r
  /** Section label. */\r
  eyebrow?: string;\r
  title?: string;\r
  text?: string;\r
  /** The quotes: { quote, name, role }. They are dealt out over the columns. */\r
  testimonials?: Testimonial[];\r
  /** Maximum number of moving strips beside the lead quote. */\r
  columns?: number;\r
  /** Seconds per loop of the first strip. */\r
  duration?: number;\r
  /** Height of the moving wall in px. */\r
  wallHeight?: number;\r
  /** Colour theme. Both use flat colours. */\r
  theme?: 'dark' | 'light';\r
  /** Section accent. */\r
  accent?: string;\r
  className?: string;\r
}\r
\r
// Room 04 — a studio portrait beside moving strips of session notes.\r
const sessions: Testimonial[] = [\r
  {\r
    quote: 'You can still hear the stool creak before the first chord. I’m so glad we left it in.',\r
    name: 'Mara Ellis',\r
    role: 'Piano & vocals',\r
  },\r
  {\r
    quote: 'We put the brass in the stairwell. That last note hangs there for a full four seconds.',\r
    name: 'Jon Bell',\r
    role: 'Trumpet',\r
  },\r
  {\r
    quote: 'By take three, I’d forgotten there was a microphone in the room.',\r
    name: 'Etta Cole',\r
    role: 'Vocals',\r
  },\r
  {\r
    quote: 'One ribbon mic, twelve strings and a single take. That’s the whole B-side.',\r
    name: 'Luis Vera',\r
    role: 'Guitar',\r
  },\r
  {\r
    quote: 'I brought in a voice memo from the night bus. We built the opening track around it.',\r
    name: 'Aya Min',\r
    role: 'Producer',\r
  },\r
  {\r
    quote: 'They tuned the room around my kick drum before anyone touched a fader.',\r
    name: 'Sam Ward',\r
    role: 'Drums',\r
  },\r
  {\r
    quote: 'We tracked the quartet in a circle. You can hear us breathe together.',\r
    name: 'Iris Lowe',\r
    role: 'Viola',\r
  },\r
];\r
const photos = [\r
  '1534528741775-53994a69daeb',\r
  '1500648767791-00dcc994a43e',\r
  '1531123897727-8f129e1688ce',\r
  '1506794778202-cad84cf45f1d',\r
  '1524504388940-b1c1722653e1',\r
  '1507003211169-0a1dd7228f2d',\r
  '1534751516642-a1af1ef26a56',\r
];\r
function Tape({ direction, startPaused, showRoles,\r
  entries,\r
  index,\r
  duration,\r
  demo,\r
}: {\r
  entries: Testimonial[];\r
  direction: string; startPaused: boolean; showRoles: boolean;\r
  index: number;\r
  duration: number;\r
  demo: boolean;\r
}) {\r
  const track = useRef<HTMLDivElement>(null);\r
  const counter = useRef<HTMLSpanElement>(null);\r
  const [paused, setPaused] = useState(startPaused);\r
  const [held, setHeld] = useState(false);\r
  const [focused, setFocused] = useState(false);\r
  const braking = useRef(false);\r
  useEffect(() => {\r
    braking.current = held || focused || paused;\r
  }, [held, focused, paused]);\r
  useEffect(() => {\r
    const strip = track.current;\r
    if (!strip) return;\r
    const reduce = matchMedia('(prefers-reduced-motion: reduce)');\r
    let id = 0,\r
      last = 0,\r
      speed = 1,\r
      elapsed = 0,\r
      second = -1;\r
    const period = Math.max(6, duration) * (1 + index * 0.14);\r
    const frame = (time: number) => {\r
      const dt = Math.min(0.08, (time - last) / 1000);\r
      last = time;\r
      speed = Math.max(0, Math.min(1, speed + (braking.current ? -4 : 3) * dt));\r
      elapsed += dt * speed;\r
      const progress = (elapsed / period + (index % 2 ? 0.165 : 0)) % 1;\r
      strip.style.transform = 'translateY(' + ((direction === 'down' || (direction === 'alternate' && index % 2)) ? progress - 1 : -progress) * 50 + '%)';\r
      if (second !== Math.floor(elapsed) && counter.current) {\r
        second = Math.floor(elapsed);\r
        counter.current.textContent =\r
          String(Math.floor(second / 60)).padStart(2, '0') + ':' + String(second % 60).padStart(2, '0');\r
      }\r
      id = requestAnimationFrame(frame);\r
    };\r
    function start() {\r
      cancelAnimationFrame(id);\r
      if (!reduce.matches) id = requestAnimationFrame(frame);\r
    }\r
    reduce.addEventListener('change', start);\r
    start();\r
    return () => {\r
      cancelAnimationFrame(id);\r
      reduce.removeEventListener('change', start);\r
    };\r
  }, [duration, index, direction]);\r
  return (\r
    <div\r
      className="tc-tape"\r
      onPointerEnter={(e) => setHeld(e.pointerType === 'mouse')}\r
      onPointerLeave={() => setHeld(false)}\r
      onFocus={(e) => setFocused(e.target.matches(':focus-visible'))}\r
      onBlur={() => setFocused(false)}\r
    >\r
      <button\r
        type="button"\r
        aria-label={'Pause track ' + (index + 1)}\r
        aria-pressed={paused}\r
        onClick={() => {\r
          setPaused(!paused);\r
          setFocused(false);\r
          setHeld(false);\r
        }}\r
      >\r
        <span>\r
          {paused || focused || held ? 'Ⅱ' : '▶'} TRK {String(index + 1).padStart(2, '0')}\r
        </span>\r
        <span ref={counter}>00:00</span>\r
      </button>\r
      <div className="tc-window">\r
        <div ref={track}>\r
          {[0, 1].map((copy) => (\r
            <div className="tc-roll" key={copy} aria-hidden={copy === 1 || undefined}>\r
              {entries.map((t, i) => (\r
                <figure key={i}>\r
                  {demo && (\r
                    <img\r
                      alt=""\r
                      src={'https://images.unsplash.com/photo-' + photos[sessions.indexOf(t)] + '?w=640&q=80'}\r
                    />\r
                  )}\r
                  <blockquote>“{t.quote}”</blockquote>\r
                  <figcaption>\r
                    {t.name}\r
                    <small>{showRoles ? t.role : null}</small>\r
                  </figcaption>\r
                </figure>\r
              ))}\r
            </div>\r
          ))}\r
        </div>\r
      </div>\r
    </div>\r
  );\r
}\r
export default function TestimonialColumns({\r
  eyebrow = 'Studio journals',\r
  title = 'Room 04',\r
  text = 'Field recordings from our artists',\r
  testimonials = sessions,\r
  columns = 2,\r
  duration = 40,\r
  wallHeight = 620,\r
  theme = 'dark',\r
  accent = '#d68b39',\r
  featuredIndex = 1,\r
  direction = "alternate",\r
  startPaused = false,\r
  showRoles = true,\r
  showPortrait = true,\r
  className = '',\r
}: TestimonialColumnsProps) {\r
  const root = useRef<HTMLElement>(null);\r
  const [capacity, setCapacity] = useState(1);\r
  useEffect(() => {\r
    const observer = new ResizeObserver(([entry]) =>\r
      setCapacity(Math.max(1, Math.floor(entry!.contentRect.width / (showPortrait ? 460 : 230)))),\r
    );\r
    observer.observe(root.current!);\r
    return () => observer.disconnect();\r
  }, [showPortrait]);\r
  const demo = testimonials === sessions;\r
  const featured = Math.min(testimonials.length - 1, Math.max(0, featuredIndex - 1));\r
  const lead = testimonials[featured];\r
  const rest = showPortrait ? testimonials.filter((_, i) => i !== featured) : testimonials;\r
  const count = Math.min(Math.max(1, Math.floor(columns) || 1), capacity, rest.length);\r
  return (\r
    <section\r
      ref={root}\r
      className={\`testimonial-columns \${className}\`}\r
      data-theme={theme}\r
      style={\r
        {\r
          '--tc-accent': \`var(--cg-accent, \${accent})\`,\r
          '--tc-wall': wallHeight + 'px',\r
          '--tc-count': count,\r
        } as CSSProperties\r
      }\r
    >\r
      <div className="tc-room">\r
        <header>\r
          <h2>{title}</h2>\r
          <div>\r
            {eyebrow && <strong>{eyebrow}</strong>}\r
            {text && <p>{text}</p>}\r
          </div>\r
          <svg viewBox="0 0 116 56" aria-hidden="true">\r
            {[28, 88].map((x) => (\r
              <g key={x} transform={'translate(' + x + ' 28)'}>\r
                <circle r="28" fill="currentColor" />\r
                {[0, 120, 240].map((a) => (\r
                  <ellipse key={a} transform={'rotate(' + a + ')'} cy="-15" rx="9" ry="7" />\r
                ))}\r
                <circle r="3" />\r
              </g>\r
            ))}\r
          </svg>\r
        </header>\r
        <div className="tc-mix">\r
          {showPortrait && lead && (\r
            <figure className="tc-lead">\r
              {demo && <img src={'https://images.unsplash.com/photo-' + photos[featured] + '?w=1200&q=90'} alt="" />}\r
              <div>\r
                <blockquote>“{lead.quote}”</blockquote>\r
                <figcaption>\r
                  {lead.name}\r
                  <small>{showRoles ? lead.role : null}</small>\r
                </figcaption>\r
              </div>\r
            </figure>\r
          )}\r
          {count > 0 && (\r
            <div style={{width:showPortrait?undefined:"100%"}} className="tc-deck">\r
              {Array.from({ length: count }, (_, i) => (\r
                <Tape direction={direction} startPaused={startPaused} showRoles={showRoles}\r
                  key={i}\r
                  entries={rest.filter((_, j) => j % count === i)}\r
                  index={i}\r
                  duration={duration}\r
                  demo={demo}\r
                />\r
              ))}\r
            </div>\r
          )}\r
        </div>\r
      </div>\r
    </section>\r
  );\r
}\r
`;export{e as default};