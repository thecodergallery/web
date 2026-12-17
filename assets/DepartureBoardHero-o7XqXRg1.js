var e=`import { useSyncExternalStore, useEffect, useRef, useState, type CSSProperties } from 'react';\r
import './DepartureBoardHero.css';\r
\r
const CHARSET = ' ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789.,:!?-&/';\r
\r
/** One split-flap tile. It steps through the alphabet until it shows its target. */\r
function Flap({ target, stepMs }: { target: string; stepMs: number }) {\r
  const [cur, setCur] = useState(' ');\r
  const [prev, setPrev] = useState(' ');\r
  const [n, setN] = useState(0);\r
\r
  useEffect(() => {\r
    if (cur === target) return undefined;\r
    const id = setTimeout(() => {\r
      const i = CHARSET.indexOf(cur);\r
      const jump = i < 0 || CHARSET.indexOf(target) < 0 || window.matchMedia('(prefers-reduced-motion: reduce)').matches;\r
      setPrev(cur);\r
      setCur(jump ? target : CHARSET[(i + 1) % CHARSET.length]!);\r
      setN((x) => x + 1);\r
    }, stepMs);\r
    return () => clearTimeout(id);\r
  }, [cur, target, stepMs]);\r
\r
  return (\r
    <span className="departure-hero__tile">\r
      <span className="departure-hero__half departure-hero__half--top">\r
        <span className="departure-hero__glyph">{cur}</span>\r
      </span>\r
      <span className="departure-hero__half departure-hero__half--bottom">\r
        <span className="departure-hero__glyph">{prev}</span>\r
      </span>\r
      {n > 0 && (\r
        <>\r
          <span key={\`t\${n}\`} className="departure-hero__half departure-hero__half--top departure-hero__leaf departure-hero__leaf--top">\r
            <span className="departure-hero__glyph">{prev}</span>\r
          </span>\r
          <span key={\`b\${n}\`} className="departure-hero__half departure-hero__half--bottom departure-hero__leaf departure-hero__leaf--bottom">\r
            <span className="departure-hero__glyph">{cur}</span>\r
          </span>\r
        </>\r
      )}\r
    </span>\r
  );\r
}\r
\r
const clock = () => new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false });\r
\r
/**\r
 * DepartureBoardHero — a full hero section built around an airport\r
 * departure board. A huge split-flap headline flips through your words,\r
 * with a live clock above it and your text and buttons below. Sizes itself\r
 * to its own width, so it works from phones up. Dark or light theme, flat\r
 * colours. Zero dependencies.\r
 */\r
export interface DepartureBoardHeroProps {\r
  /** The line above the board. */\r
  lead?: string;\r
  /** Words the board flips through. */\r
  words?: string[];\r
  /** Label at the top left. */\r
  board?: string;\r
  /** Status next to the live clock. */\r
  status?: string;\r
  text?: string;\r
  /** Main button text. Empty hides it. */\r
  primaryLabel?: string;\r
  primaryHref?: string;\r
  /** Second button text. Empty hides it. */\r
  secondaryLabel?: string;\r
  secondaryHref?: string;\r
  /** Ms a word stays after it lands. */\r
  interval?: number;\r
  /** Ms per flip. */\r
  stepMs?: number;\r
  /** Colour theme. */\r
  theme?: 'dark' | 'light';\r
  /** Accent colour for dots, highlights and buttons. */\r
  decoration?: 'default' | 'none';\r
  accent?: string;\r
  /** Minimum height of the section. */\r
  height?: string;\r
  className?: string;\r
}\r
\r
export default function DepartureBoardHero({\r
  lead = 'Your team is cleared to',\r
  words = ['SHIP', 'LAUNCH', 'GROW', 'SCALE'],\r
  board = 'Departures',\r
  status = 'On time',\r
  text = 'Plan, build and release from one calm place. No more chasing updates across six different tools.',\r
  primaryLabel = 'Start for free',\r
  primaryHref = '#',\r
  secondaryLabel = 'See how it works',\r
  secondaryHref = '#',\r
  interval = 2600, // ms a word stays after it lands\r
  stepMs = 55, // ms per flip\r
  theme = 'light', // 'dark' | 'light'\r
  decoration = 'default',\r
  accent = '#FFD553',\r
  height = '100svh', // min height of the section\r
  className = '',\r
}: DepartureBoardHeroProps) {\r
  const reduced = useSyncExternalStore(watchMotion, readMotion, () => true);\r
  const ref = useRef<HTMLElement>(null);\r
  const [active, setActive] = useState(false);\r
  const [index, setIndex] = useState(0);\r
  const [time, setTime] = useState('');\r
  const list = words.length ? words.map((w) => String(w).toUpperCase()) : [''];\r
  const size = Math.max(...list.map((w) => w.length));\r
  const word = list[index % list.length]!;\r
  const shown = (active ? word : '').padEnd(size, ' ').slice(0, size);\r
\r
  useEffect(() => {\r
    const io = new IntersectionObserver(([e]) => e!.isIntersecting && setActive(true), { threshold: 0.25 });\r
    if (ref.current) io.observe(ref.current);\r
    const tick = () => setTime(clock());\r
    const first = setTimeout(tick);\r
    const id = setInterval(tick, 10000);\r
    return () => {\r
      io.disconnect();\r
      clearTimeout(first);\r
      clearInterval(id);\r
    };\r
  }, []);\r
\r
  useEffect(() => {\r
    if (reduced || !active || list.length < 2) return undefined;\r
    // the longest a tile can take to land, plus the hold\r
    const id = setTimeout(() => setIndex((i) => (i + 1) % list.length), CHARSET.length * stepMs + interval);\r
    return () => clearTimeout(id);\r
  }, [reduced, active, index, list.length, stepMs, interval]);\r
\r
  return (\r
    <section\r
      ref={ref}\r
      className={\`departure-hero \${className}\`}\r
      data-theme={theme}\r
      style={{ fontFamily: 'var(--cg-font-body, revert-layer)', '--cg-decoration': decoration === 'none' ? 'none' : undefined, '--dh-accent': \`var(--cg-accent, \${accent})\`, '--dh-h': height, '--dh-step': \`\${stepMs}ms\`, '--dh-size': size } as CSSProperties}\r
    >\r
      <div className="departure-hero__inner">\r
        <div style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="departure-hero__meta">\r
          <span>{board}</span>\r
          <i className="departure-hero__rule" aria-hidden="true" />\r
          <span className="departure-hero__status">\r
            <i className="departure-hero__dot" aria-hidden="true" />\r
            {status}\r
          </span>\r
          <span className="departure-hero__time">{time || '--:--'}</span>\r
        </div>\r
\r
        <h1 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="departure-hero__title">\r
          <span className="departure-hero__lead">{lead}</span>\r
          <span className="departure-hero__sr" aria-live="polite">\r
            {word.toLowerCase()}\r
          </span>\r
          <span className="departure-hero__board" aria-hidden="true">\r
            {Array.from(shown).map((c, i) => (\r
              <Flap key={i} target={c} stepMs={stepMs} />\r
            ))}\r
          </span>\r
        </h1>\r
\r
        <div className="departure-hero__foot">\r
          {text && <p className="departure-hero__text">{text}</p>}\r
          <div className="departure-hero__actions">\r
            {primaryLabel && (\r
              <a className="departure-hero__btn departure-hero__btn--primary" href={primaryHref}>\r
                {primaryLabel}\r
                <span className="departure-hero__arrow" aria-hidden="true">\r
                  →\r
                </span>\r
              </a>\r
            )}\r
            {secondaryLabel && (\r
              <a className="departure-hero__btn departure-hero__btn--ghost" href={secondaryHref}>\r
                {secondaryLabel}\r
              </a>\r
            )}\r
          </div>\r
        </div>\r
      </div>\r
    </section>\r
  );\r
}\r
\r
const motionQuery = '(prefers-reduced-motion: reduce)';\r
const readMotion = () => window.matchMedia(motionQuery).matches;\r
function watchMotion(update: () => void) {\r
  const media = window.matchMedia(motionQuery);\r
  media.addEventListener('change', update);\r
  return () => media.removeEventListener('change', update);\r
}\r
`;export{e as default};