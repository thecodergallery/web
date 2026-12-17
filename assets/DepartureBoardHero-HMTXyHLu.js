var e=`import { useSyncExternalStore, useEffect, useRef, useState, type CSSProperties } from 'react';\r
\r
const CHARSET = ' ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789.,:!?-&/';\r
\r
const HALF = 'absolute inset-x-0 h-1/2 overflow-hidden bg-[var(--dh-tile)] text-[color:var(--dh-tile-text)] [backface-visibility:hidden]';\r
const TOP = \`\${HALF} top-0 origin-bottom rounded-t-[0.07em]\`;\r
const BOTTOM = \`\${HALF} bottom-0 origin-top rounded-b-[0.07em]\`;\r
const GLYPH = 'absolute inset-x-0 h-[1.22em] whitespace-pre text-center leading-[1.22em]';\r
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
    <span data-dh-tile className="relative inline-block h-[1.22em] w-[0.82em] [perspective:3em]">\r
      <span className={TOP}>\r
        <span className={GLYPH}>{cur}</span>\r
      </span>\r
      <span className={BOTTOM}>\r
        <span className={\`\${GLYPH} -top-[0.61em]\`}>{prev}</span>\r
      </span>\r
      {n > 0 && (\r
        <>\r
          <span key={\`t\${n}\`} data-dh-leaf="top" className={\`\${TOP} z-[2]\`}>\r
            <span className={GLYPH}>{prev}</span>\r
          </span>\r
          <span key={\`b\${n}\`} data-dh-leaf="bottom" className={\`\${BOTTOM} z-[2]\`}>\r
            <span className={\`\${GLYPH} -top-[0.61em]\`}>{cur}</span>\r
          </span>\r
        </>\r
      )}\r
    </span>\r
  );\r
}\r
\r
const clock = () => new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false });\r
\r
const STYLES = \`[data-departure-hero]{--dh-bg:var(--cg-bg, #121210);--dh-fg:var(--cg-fg, #ece8df);--dh-muted:var(--cg-muted, rgba(236,232,223,.62));--dh-line:var(--cg-border, rgba(236,232,223,.14));--dh-tile:var(--cg-card, #262622);--dh-tile-text:var(--cg-paper, #ece8df)}\r
[data-departure-hero][data-theme=light]{--dh-bg:var(--cg-bg, #ffbe37);--dh-fg:var(--cg-fg, #191716);--dh-muted:var(--cg-muted, rgba(18,18,16,.62));--dh-line:var(--cg-border, rgba(18,18,16,.14));--dh-tile:var(--cg-card, #1b1b18);--dh-tile-text:#f4f1ea}\r
[data-dh-board]{font-size:min(10.5rem,calc((100cqi - clamp(40px,12cqi,144px)) / (var(--dh-size) * 0.9)))}\r
[data-dh-tile]::after{content:'';position:absolute;left:0;right:0;top:50%;z-index:3;height:2px;margin-top:-1px;background:var(--dh-bg)}\r
[data-dh-leaf=top]{animation:departure-hero-fall calc(var(--dh-step) / 2) ease-in both}\r
[data-dh-leaf=bottom]{transform:rotateX(90deg);animation:departure-hero-land calc(var(--dh-step) / 2) ease-out calc(var(--dh-step) / 2) both}\r
[data-dh-dot]{animation:departure-hero-pulse 2.4s ease-in-out infinite}\r
@container (min-width:760px){[data-dh-foot]{grid-template-columns:minmax(0,1fr) auto;align-items:end}}\r
@keyframes departure-hero-fall{from{transform:rotateX(0deg)}to{transform:rotateX(-90deg)}}\r
@keyframes departure-hero-land{from{transform:rotateX(90deg)}to{transform:rotateX(0deg)}}\r
@keyframes departure-hero-pulse{50%{opacity:.35}}\r
@media (prefers-reduced-motion:reduce){[data-dh-leaf]{display:none}[data-dh-dot]{animation:none}}\r
[data-departure-hero][data-theme='light'] {--dh-tile-text: var(--dh-accent); border-block: 12px solid; border-image: var(--cg-decoration, repeating-linear-gradient(125deg,#161718 0 14px,transparent 14px 28px)) 12;}\r
[data-departure-hero] a {border-radius: 3px; font-family: ui-monospace,monospace;}\`;\r
\r
/**\r
 * DepartureBoardHero — a full hero section built around an airport\r
 * departure board. A huge split-flap headline flips through your words,\r
 * with a live clock above it and your text and buttons below. Sizes itself\r
 * to its own width, so it works from phones up. Dark or light theme, flat\r
 * colours. Tailwind CSS (v3 or v4). Zero dependencies.\r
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
      data-departure-hero="" className={\`relative flex min-h-[var(--dh-h,100svh)] items-center overflow-hidden bg-[var(--dh-bg)] text-[color:var(--dh-fg)] [container-type:inline-size] \${className}\`}\r
      data-theme={theme}\r
      style={{ fontFamily: 'var(--cg-font-body, revert-layer)', '--cg-decoration': decoration === 'none' ? 'none' : undefined, '--dh-accent': \`var(--cg-accent, \${accent})\`, '--dh-h': height, '--dh-step': \`\${stepMs}ms\`, '--dh-size': size } as CSSProperties}\r
    >\r
      <style>{STYLES}</style>\r
      <div className="mx-auto w-full max-w-[1240px] px-[clamp(20px,6cqi,72px)] py-[clamp(56px,8cqi,112px)]">\r
        <div style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="flex items-center gap-3.5 font-mono text-xs uppercase tracking-[0.14em] text-[color:var(--dh-muted)]">\r
          <span>{board}</span>\r
          <i className="h-px flex-1 bg-[var(--dh-line)]" aria-hidden="true" />\r
          <span className="inline-flex items-center gap-2">\r
            <i data-dh-dot className="h-[7px] w-[7px] rounded-full bg-[var(--dh-accent)]" aria-hidden="true" />\r
            {status}\r
          </span>\r
          <span className="min-w-[5ch] text-right text-[color:var(--dh-fg)]">{time || '--:--'}</span>\r
        </div>\r
\r
        <h1 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="mb-0 mt-[clamp(36px,6cqi,72px)] font-semibold">\r
          <span className="block text-[clamp(1.375rem,3.6cqi,2.75rem)] font-medium leading-[1.1] tracking-[-0.025em] text-[color:var(--dh-muted)]">{lead}</span>\r
          <span className="sr-only" aria-live="polite">\r
            {word.toLowerCase()}\r
          </span>\r
          <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} data-dh-board className="mt-[0.22em] inline-flex gap-[0.08em] font-mono leading-none" aria-hidden="true">\r
            {Array.from(shown).map((c, i) => (\r
              <Flap key={i} target={c} stepMs={stepMs} />\r
            ))}\r
          </span>\r
        </h1>\r
\r
        <div data-dh-foot className="mt-[clamp(36px,6cqi,64px)] grid gap-7 border-t border-[color:var(--dh-line)] pt-7">\r
          {text && <p className="m-0 max-w-[32em] text-[clamp(1rem,1.6cqi,1.1875rem)] leading-[1.55] text-[color:var(--dh-muted)]">{text}</p>}\r
          <div className="flex flex-wrap gap-3">\r
            {primaryLabel && (\r
              <a className="group inline-flex h-[50px] items-center gap-2.5 rounded-full bg-[var(--dh-accent)] px-6 text-[15px] font-medium text-[var(--cg-ink,#121210)] no-underline transition-colors focus-visible:transition-none duration-200 hover:bg-[var(--dh-fg)] hover:text-[color:var(--dh-bg)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[color:var(--cg-focus,var(--dh-fg))]" href={primaryHref}>\r
                {primaryLabel}\r
                <span className="transition-transform duration-[250ms] group-hover:translate-x-[3px]" aria-hidden="true">\r
                  →\r
                </span>\r
              </a>\r
            )}\r
            {secondaryLabel && (\r
              <a className="inline-flex h-[50px] items-center rounded-full border border-[color:var(--dh-line)] px-6 text-[15px] font-medium text-[color:inherit] no-underline transition-colors focus-visible:transition-none duration-200 hover:border-[color:var(--dh-fg)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[color:var(--cg-focus,var(--dh-fg))]" href={secondaryHref}>\r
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