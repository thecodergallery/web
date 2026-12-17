var e=`import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from 'react';\r
import './MaskRevealText.css';\r
\r
/** Element the text renders as. */\r
export type MaskRevealTextTag = 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'p';\r
\r
/**\r
 * MaskRevealText — large text that surfaces through a moving gradient mask.\r
 * When it scrolls into view a bright band sweeps across every line, turning\r
 * a quiet readable tone into an ember-to-lavender fill. Plays once or loops\r
 * (with a pause button). Real, selectable text; every colour the text can rest\r
 * on stays readable, and it falls back to one solid colour where gradient text\r
 * is not supported, in forced colours and before JavaScript runs.\r
 */\r
export interface MaskRevealTextProps {\r
  /** The text. */\r
  text?: string;\r
  /** Element to render. */\r
  as?: MaskRevealTextTag;\r
  /** 'once' reveals when it comes into view; 'loop' keeps revealing and hiding while on screen. */\r
  mode?: 'once' | 'loop';\r
  /** Length of one sweep in ms. */\r
  duration?: number;\r
  /** Wait before the first sweep, in ms. */\r
  delay?: number;\r
  /** In loop mode, how long the text rests between sweeps, in ms. */\r
  hold?: number;\r
  /** How much of the text must be visible before it starts (0–1). */\r
  threshold?: number;\r
  /** CSS font-size. Defaults to a fluid size based on the component width. */\r
  size?: string;\r
  theme?: 'dark' | 'light';\r
  accent?: string;\r
  decoration?: 'default' | 'none';\r
  className?: string;\r
}\r
\r
const MOTION = '(prefers-reduced-motion: reduce)';\r
const readMotion = () => window.matchMedia(MOTION).matches;\r
const watchMotion = (update: () => void) => {\r
  const media = window.matchMedia(MOTION);\r
  media.addEventListener('change', update);\r
  return () => media.removeEventListener('change', update);\r
};\r
const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);\r
\r
export default function MaskRevealText({\r
  text = 'Every line surfaces through a slow band of light as it scrolls into view.',\r
  as: Tag = 'h2',\r
  mode = 'once',\r
  duration = 1800,\r
  delay = 120,\r
  hold = 2200,\r
  threshold = 0.35,\r
  size,\r
  theme = 'dark',\r
  accent = '#FF8A5B',\r
  decoration = 'default',\r
  className = '',\r
}: MaskRevealTextProps) {\r
  const reduced = useSyncExternalStore(watchMotion, readMotion, () => false);\r
  const [paused, setPaused] = useState(false);\r
  const rootRef = useRef<HTMLDivElement>(null);\r
  const kick = useRef<() => void>(() => {});\r
  const loop = mode === 'loop';\r
  const opts = useRef({ loop, duration, delay, hold, paused, reduced });\r
  const content = text.trim();\r
\r
  useEffect(() => {\r
    opts.current = { loop, duration: Math.max(200, duration), delay: Math.max(0, delay), hold: Math.max(0, hold), paused, reduced };\r
    kick.current();\r
  });\r
\r
  useEffect(() => {\r
    const root = rootRef.current;\r
    if (!root || !content) return undefined;\r
    let raf = 0;\r
    let last = 0;\r
    let elapsed = 0;\r
    let seen = false;\r
    let done = false;\r
    let onScreen = false;\r
\r
    // 1 = resting tone, 0 = fully revealed. CSS turns it into the gradient's position.\r
    const paint = (v: number) => root.style.setProperty('--mrt-pos', v.toFixed(4));\r
    const at = (ms: number) => {\r
      const { loop, duration: d, delay, hold } = opts.current;\r
      let t = ms - delay;\r
      if (t <= 0) return 1;\r
      if (!loop) return t >= d ? 0 : 1 - easeInOut(t / d);\r
      t %= d * 2 + hold * 1.5;\r
      if (t < d) return 1 - easeInOut(t / d);\r
      if (t < d + hold) return 0;\r
      if (t < d * 2 + hold) return easeInOut((t - d - hold) / d);\r
      return 1;\r
    };\r
    const running = () => {\r
      const o = opts.current;\r
      return seen && onScreen && !done && !o.reduced && !(o.loop && o.paused) && !document.hidden;\r
    };\r
    const tick = (now: number) => {\r
      raf = 0;\r
      if (!running()) return;\r
      if (last) elapsed += Math.min(64, now - last);\r
      last = now;\r
      paint(at(elapsed));\r
      const o = opts.current;\r
      if (!o.loop && elapsed >= o.delay + o.duration) {\r
        done = true;\r
        root.dataset['state'] = 'done';\r
        return;\r
      }\r
      raf = requestAnimationFrame(tick);\r
    };\r
    const stop = () => {\r
      cancelAnimationFrame(raf);\r
      raf = 0;\r
      last = 0;\r
    };\r
    const sync = () => {\r
      const o = opts.current;\r
      if (o.reduced) {\r
        // Reduced motion: the final state, at once.\r
        stop();\r
        paint(0);\r
        if (!o.loop) {\r
          done = true;\r
          root.dataset['state'] = 'done';\r
        }\r
        return;\r
      }\r
      if (!done) paint(at(elapsed));\r
      if (running()) {\r
        if (!raf) raf = requestAnimationFrame(tick);\r
      } else stop();\r
    };\r
    kick.current = sync;\r
\r
    const io = new IntersectionObserver(\r
      (entries) => {\r
        const entry = entries[entries.length - 1];\r
        onScreen = !!entry?.isIntersecting;\r
        if (onScreen) seen = true;\r
        sync();\r
      },\r
      { threshold: Math.min(1, Math.max(0, threshold)) },\r
    );\r
    root.dataset['js'] = '';\r
    sync();\r
    io.observe(root);\r
    document.addEventListener('visibilitychange', sync);\r
\r
    return () => {\r
      kick.current = () => {};\r
      stop();\r
      io.disconnect();\r
      document.removeEventListener('visibilitychange', sync);\r
      root.style.removeProperty('--mrt-pos');\r
      delete root.dataset['js'];\r
      delete root.dataset['state'];\r
    };\r
  }, [content, loop, threshold]);\r
\r
  const vars = {\r
    '--mrt-accent-prop': accent,\r
    ...(size ? { '--mrt-size-prop': size } : {}),\r
  } as CSSProperties;\r
\r
  return (\r
    <div ref={rootRef} className={'cg-mrt ' + className} data-theme={theme} data-decoration={decoration} style={vars}>\r
      {content && (\r
        <Tag className="cg-mrt__title">\r
          <span className="cg-mrt__text">{content}</span>\r
        </Tag>\r
      )}\r
      {content && loop && (\r
        <button type="button" className="cg-mrt__pause" onClick={() => setPaused((v) => !v)}>\r
          <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">\r
            <path d={paused ? 'M8 5.5v13l10.5-6.5z' : 'M7 5h3.5v14H7zm6.5 0H17v14h-3.5z'} />\r
          </svg>\r
          {paused ? 'Play animation' : 'Pause animation'}\r
        </button>\r
      )}\r
    </div>\r
  );\r
}\r
`;export{e as default};