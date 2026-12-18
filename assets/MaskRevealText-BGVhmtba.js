var e=`import { useEffect, useRef, useState, useSyncExternalStore } from 'react';\r
import './MaskRevealText.css';\r
\r
/**\r
 * MaskRevealText — large text that surfaces through a moving gradient mask.\r
 * When it scrolls into view a bright band sweeps across every line, turning\r
 * a quiet readable tone into an ember-to-lavender fill. Plays once or loops\r
 * (with a pause button). Real, selectable text; every colour the text can rest\r
 * on stays readable, and it falls back to one solid colour where gradient text\r
 * is not supported, in forced colours and before JavaScript runs.\r
 */\r
\r
const MOTION = '(prefers-reduced-motion: reduce)';\r
const readMotion = () => window.matchMedia(MOTION).matches;\r
const watchMotion = (update) => {\r
  const media = window.matchMedia(MOTION);\r
  media.addEventListener('change', update);\r
  return () => media.removeEventListener('change', update);\r
};\r
const easeInOut = (t) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);\r
\r
/** @param {Record<string, any>} props */\r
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
}) {\r
  const reduced = useSyncExternalStore(watchMotion, readMotion, () => false);\r
  const [paused, setPaused] = useState(false);\r
  const rootRef = useRef(null);\r
  const kick = useRef(() => {});\r
  const loop = mode === 'loop';\r
  const opts = useRef({ loop, duration, delay, hold, paused, reduced });\r
  const content = text.trim();\r
\r
  useEffect(() => {\r
    opts.current = {\r
      loop,\r
      duration: Math.max(200, duration),\r
      delay: Math.max(0, delay),\r
      hold: Math.max(0, hold),\r
      paused,\r
      reduced,\r
    };\r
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
    const paint = (v) => root.style.setProperty('--mrt-pos', v.toFixed(4));\r
    const at = (ms) => {\r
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
    const tick = (now) => {\r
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
  };\r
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