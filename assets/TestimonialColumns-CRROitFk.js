var e=`import { useRef, useState, useEffect, type CSSProperties } from 'react';\r
\r
// Scoped theme, container queries and motion.\r
const styles = \`@import url('https://fonts.googleapis.com/css2?family=Bodoni+Moda:opsz,wght@6..96,500&family=Space+Grotesk:wght@400;500;700&display=swap');\r
.testimonial-columns-tw {\r
  --base: var(--cg-bg, #211a17);\r
  --ink: var(--cg-fg, #f2e3bf);\r
  --face: var(--cg-font-display, var(--cg-font-body, 'Bodoni Moda', serif));\r
  --sea: var(--cg-muted, #89c7bc);\r
  color: var(--ink);\r
  background: var(--base);\r
  font-family: var(--cg-font-body, 'Space Grotesk', sans-serif);\r
  &[data-theme='light'] {\r
    --base: var(--cg-bg, #f2e3bf);\r
    --ink: var(--cg-fg, #211a17);\r
    --sea: var(--cg-muted, #255851);\r
  }\r
  & * {\r
    box-sizing: border-box;\r
  }\r
  & :is(figure, blockquote, h2, p) {\r
    margin: 0;\r
  }\r
  & h2 {\r
    font: 500 10cqi/1.12 var(--face);\r
    letter-spacing: -0.065em;\r
  }\r
  & header div {\r
    font-size: clamp(14px, 1.25cqi, 22px);\r
  }\r
  & .tc-lead {\r
    background: #181210;\r
  }\r
  & img {\r
    filter: grayscale(1) sepia(0.22);\r
  }\r
  & .tc-lead img,\r
  & .tc-lead:after {\r
    position: absolute;\r
    inset: 0;\r
    height: 100%;\r
    z-index: -1;\r
    object-position: 50% 46%;\r
  }\r
  & .tc-lead:after {\r
    content: '';\r
    background: linear-gradient(transparent 12%, #130e0b22 31%, #130e0baa 55%, #130e0bfc);\r
  }\r
  & .tc-lead div {\r
    padding: 3cqi;\r
  }\r
  & .tc-lead blockquote {\r
    font: 500 3.22cqi/1.1 var(--face);\r
    letter-spacing: -0.045em;\r
    text-wrap: balance;\r
  }\r
  & .tc-lead small {\r
    color: #eac28e;\r
  }\r
  & button {\r
    background: none;\r
    border: 0;\r
    border-block: 1px solid;\r
    font: 500 14px var(--cg-font-body, 'Space Grotesk', sans-serif);\r
  }\r
  & button:focus-visible {\r
    outline: 3px solid var(--tc-accent);\r
  }\r
  & button span:first-child {\r
    color: var(--sea);\r
  }\r
  & .tc-window {\r
    mask-image: linear-gradient(transparent, #000 4%, #000 91%, transparent);\r
  }\r
  & .tc-roll figure {\r
    padding: 1.35em 0;\r
    border-bottom: 1px solid var(--cg-border, #90837570);\r
  }\r
  & .tc-roll img {\r
    aspect-ratio: 1.75;\r
    object-position: 50% 36%;\r
    margin-bottom: 1em;\r
  }\r
  & .tc-roll blockquote {\r
    font-size: clamp(18px, 1.5cqi, 30px);\r
    line-height: 1.3;\r
    letter-spacing: -0.025em;\r
  }\r
  @container (max-width:919px) {\r
    & .tc-room {\r
      padding: 5cqi;\r
    }\r
    & header {\r
      display: grid;\r
      grid-template-columns: 1fr auto;\r
      margin-bottom: 6cqi;\r
    }\r
    & header div {\r
      grid-column: 1/-1;\r
    }\r
    & svg {\r
      grid-area: 1/2;\r
      width: 20cqi;\r
    }\r
    & h2 {\r
      font-size: 16cqi;\r
    }\r
    & .tc-mix {\r
      display: block;\r
    }\r
    & .tc-lead {\r
      min-height: clamp(445px, 112cqi, 650px);\r
    }\r
    & .tc-lead div {\r
      padding: 6cqi;\r
    }\r
    & .tc-lead blockquote {\r
      font-size: clamp(29px, 6cqi, 44px);\r
    }\r
    & .tc-deck {\r
      width: 100%;\r
      margin-top: 6cqi;\r
    }\r
  }\r
  @media (prefers-reduced-motion: reduce) {\r
    & .tc-window,\r
    & .tc-tape {\r
      height: auto;\r
      overflow: visible;\r
      mask-image: none;\r
    }\r
    & .tc-window > div {\r
      transform: none !important;\r
    }\r
    & button,\r
    & .tc-roll[aria-hidden] {\r
      display: none;\r
    }\r
    & .tc-roll {\r
      min-height: 0;\r
    }\r
  }\r
}\`;\r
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
      className="tc-tape [height:var(--tc-wall)] flex flex-col"\r
      onPointerEnter={(e) => setHeld(e.pointerType === 'mouse')}\r
      onPointerLeave={() => setHeld(false)}\r
      onFocus={(e) => setFocused(e.target.matches(':focus-visible'))}\r
      onBlur={() => setFocused(false)}\r
    >\r
      <button\r
        className="flex justify-between [padding:0.7em_0.3em] cursor-pointer text-inherit tabular-nums"\r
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
      <div className="tc-window overflow-hidden">\r
        <div ref={track}>\r
          {[0, 1].map((copy) => (\r
            <div\r
              className="tc-roll flex flex-col justify-around [min-height:var(--tc-wall)]"\r
              key={copy}\r
              aria-hidden={copy === 1 || undefined}\r
            >\r
              {entries.map((t, i) => (\r
                <figure key={i}>\r
                  {demo && (\r
                    <img\r
                      className="block w-full object-cover"\r
                      alt=""\r
                      src={'https://images.unsplash.com/photo-' + photos[sessions.indexOf(t)] + '?w=640&q=80'}\r
                    />\r
                  )}\r
                  <blockquote>“{t.quote}”</blockquote>\r
                  <figcaption className="flex items-baseline [gap:0.6em] flex-wrap [margin-top:1.3em] font-bold">\r
                    {t.name}\r
                    <small className="[color:var(--sea)] font-normal">{showRoles ? t.role : null}</small>\r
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
      className={\`testimonial-columns-tw [container-type:inline-size] leading-[normal] \${className}\`}\r
      data-theme={theme}\r
      style={\r
        {\r
          '--tc-accent': \`var(--cg-accent, \${accent})\`,\r
          '--tc-wall': wallHeight + 'px',\r
          '--tc-count': count,\r
        } as CSSProperties\r
      }\r
    >\r
      <style>{styles}</style>\r
      <div className="tc-room [padding:2cqi_4cqi_4cqi] [overflow-wrap:anywhere]">\r
        <header className="flex items-center [gap:3cqi] [margin-bottom:2cqi]">\r
          <h2>{title}</h2>\r
          <div>\r
            {eyebrow && <strong className="[color:var(--sea)]">{eyebrow}</strong>}\r
            {text && <p>{text}</p>}\r
          </div>\r
          <svg\r
            className="[width:11cqi] ml-auto [color:var(--tc-accent)] fill-[var(--base)] flex-none"\r
            viewBox="0 0 116 56"\r
            aria-hidden="true"\r
          >\r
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
        <div className="tc-mix flex [gap:2cqi]">\r
          {showPortrait && lead && (\r
            <figure className="tc-lead relative flex items-end flex-1 [min-height:var(--tc-wall)] isolate [color:#fff2d5]">\r
              {demo && (\r
                <img\r
                  className="block w-full object-cover"\r
                  src={'https://images.unsplash.com/photo-' + photos[featured] + '?w=1200&q=90'}\r
                  alt=""\r
                />\r
              )}\r
              <div>\r
                <blockquote>“{lead.quote}”</blockquote>\r
                <figcaption className="flex items-baseline [gap:0.6em] flex-wrap [margin-top:1.3em] font-bold">\r
                  {lead.name}\r
                  <small className="[color:var(--sea)] font-normal">{showRoles ? lead.role : null}</small>\r
                </figcaption>\r
              </div>\r
            </figure>\r
          )}\r
          {count > 0 && (\r
            <div style={{width:showPortrait?undefined:"100%"}} className="tc-deck [width:48%] grid [grid-template-columns:repeat(var(--tc-count),_minmax(0,_1fr))] [gap:2cqi]">\r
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