var e=`import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from 'react';\r
\r
/** Element the heading renders as. */\r
export type ProximityTypeTag = 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'p';\r
\r
/**\r
 * ProximityType — a large heading whose letters gain weight and width as a\r
 * cursor, pen or finger comes near, with a soft falloff. Uses the variable\r
 * font axes (wght, wdth) when the font has them and falls back to a gentle\r
 * scale, stroke and colour swell when it does not. Every letter keeps a box\r
 * sized for its boldest state, so the line never reflows. Screen readers get\r
 * the text once.\r
 */\r
export interface ProximityTypeProps {\r
  /** The heading text. Lines wrap between words. */\r
  text?: string;\r
  /** Element to render. */\r
  as?: ProximityTypeTag;\r
  /** CSS font-family. Defaults to --cg-font-display, then common variable fonts. */\r
  font?: string;\r
  /** CSS font-size. Defaults to a fluid size based on the component width. */\r
  size?: string;\r
  /** Reach of the pointer in px. */\r
  radius?: number;\r
  /** Weight of letters at rest (wght axis, 100–1000). */\r
  minWeight?: number;\r
  /** Weight of the letter right under the pointer. */\r
  maxWeight?: number;\r
  /** Width (wdth axis, %) of the letter under the pointer. 100 turns width off. */\r
  stretch?: number;\r
  /** A slow wave moves through the letters when nobody is pointing. Adds a pause button; off with reduced motion. */\r
  idle?: boolean;\r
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
const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));\r
const ease = (t: number) => t * t * (3 - 2 * t);\r
\r
const C = {\r
  root: "group/pxt relative box-border grid gap-3.5 w-full max-w-full min-w-0 [container-type:inline-size] p-[clamp(18px,4vw,44px)] rounded-[22px] overflow-hidden isolate bg-[color:var(--pxt-bg)] text-[color:var(--pxt-fg)] [font-family:var(--cg-font-body,ui-sans-serif,system-ui,sans-serif)] text-left [touch-action:pan-y_pinch-zoom] [--pxt-accent:var(--cg-accent,var(--pxt-accent-prop,#38e1ff))] [--pxt-focus:var(--cg-focus,var(--pxt-accent))] [--pxt-font:var(--pxt-font-prop,var(--cg-font-display,'Inter_var',InterVariable,Inter,'Roboto_Flex','Segoe_UI_Variable_Display',system-ui,sans-serif))] data-[theme=dark]:[--pxt-bg:var(--cg-bg,#0a0e17)] data-[theme=dark]:[--pxt-fg:var(--cg-fg,#e8eef8)] data-[theme=dark]:[--pxt-muted:var(--cg-muted,#8e9bb0)] data-[theme=dark]:[--pxt-line:#5b6884] data-[theme=dark]:[--pxt-hot:var(--pxt-accent)] data-[theme=dark]:[--pxt-halo:color-mix(in_oklab,var(--pxt-accent)_55%,transparent)] data-[theme=dark]:[--pxt-glow:color-mix(in_oklab,var(--pxt-accent)_20%,transparent)] data-[theme=light]:[--pxt-bg:var(--cg-bg,#f3f6fa)] data-[theme=light]:[--pxt-fg:var(--cg-fg,#111826)] data-[theme=light]:[--pxt-muted:var(--cg-muted,#566072)] data-[theme=light]:[--pxt-line:#7b8597] data-[theme=light]:[--pxt-hot:color-mix(in_oklab,var(--pxt-accent)_52%,#000)] data-[theme=light]:[--pxt-halo:transparent] data-[theme=light]:[--pxt-glow:color-mix(in_oklab,var(--pxt-accent)_22%,transparent)] before:content-[''] before:absolute before:inset-0 before:z-[-1] before:pointer-events-none before:[background:radial-gradient(260px_circle_at_var(--mx,50%)_var(--my,50%),var(--pxt-glow),transparent_70%)] before:opacity-[var(--glow,0)] after:content-[''] after:absolute after:inset-0 after:z-[-1] after:pointer-events-none after:[background:radial-gradient(60%_90%_at_0%_100%,color-mix(in_oklab,var(--pxt-accent)_8%,transparent),transparent_70%)] data-[decoration=none]:before:hidden data-[decoration=none]:after:hidden forced-colors:before:hidden forced-colors:after:hidden",\r
  title: "m-0 min-w-0 [font-family:var(--pxt-font)] text-[length:var(--pxt-size-prop,clamp(2.25rem,10.5cqi,6.5rem))] [font-weight:var(--pxt-wmin)] [font-optical-sizing:auto] leading-[1.06] tracking-normal text-[color:var(--pxt-fg)]",\r
  sr: "sr-only",\r
  vis: "inline",\r
  word: "inline-flex flex-wrap max-w-full",\r
  ch: "relative block",\r
  ghost: "block invisible [font-weight:var(--pxt-wmax)] [font-variation-settings:'wght'_var(--pxt-wmax),'wdth'_var(--pxt-smax)] whitespace-pre select-none",\r
  glyph: "absolute inset-0 block text-center whitespace-pre text-[color:color-mix(in_oklab,var(--pxt-hot)_var(--pp,0%),var(--pxt-fg))] [font-variation-settings:'wght'_var(--w,var(--pxt-wmin)),'wdth'_var(--s,100)] [text-shadow:0_0_0.32em_color-mix(in_oklab,var(--pxt-halo)_var(--pp,0%),transparent)] origin-[50%_78%] group-data-[decoration=none]/pxt:[text-shadow:none] group-data-[mode=fallback]/pxt:[transform:translateY(calc(var(--p,0)_*_-0.045em))_scale(calc(1_+_var(--p,0)_*_0.08))] group-data-[mode=fallback]/pxt:[-webkit-text-stroke:calc(var(--p,0)_*_0.03em)_currentColor] motion-reduce:group-data-[mode=fallback]/pxt:[transform:none] forced-colors:text-[color:CanvasText] forced-colors:[text-shadow:none] forced-colors:[-webkit-text-stroke:0]",\r
  probe: "absolute top-0 left-0 invisible pointer-events-none whitespace-nowrap [font-family:var(--pxt-font)] [font-size:48px] font-normal leading-none",\r
  pause: "justify-self-end inline-flex items-center gap-2 min-w-11 min-h-11 px-4 py-0 border border-[color:var(--pxt-line)] rounded-full bg-transparent text-[color:var(--pxt-muted)] [font:500_14px/1_var(--cg-font-body,ui-sans-serif,system-ui,sans-serif)] cursor-pointer [transition:color_.2s_ease,border-color_.2s_ease] hover:text-[color:var(--pxt-fg)] hover:border-[color:var(--pxt-hot)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--pxt-focus)] motion-reduce:invisible motion-reduce:[transition:none] forced-colors:border-[color:ButtonText] forced-colors:text-[color:ButtonText]",\r
};\r
\r
export default function ProximityType({\r
  text = 'Letters lean in when you come close',\r
  as: Tag = 'h2',\r
  font,\r
  size,\r
  radius = 170,\r
  minWeight = 320,\r
  maxWeight = 860,\r
  stretch = 112,\r
  idle = false,\r
  theme = 'dark',\r
  accent = '#38E1FF',\r
  decoration = 'default',\r
  className = '',\r
}: ProximityTypeProps) {\r
  const reduced = useSyncExternalStore(watchMotion, readMotion, () => false);\r
  const [paused, setPaused] = useState(false);\r
  const rootRef = useRef<HTMLDivElement>(null);\r
  const probeRef = useRef<HTMLSpanElement>(null);\r
  const cellRefs = useRef<(HTMLSpanElement | null)[]>([]);\r
  const glyphRefs = useRef<(HTMLSpanElement | null)[]>([]);\r
  const kick = useRef<() => void>(() => {});\r
  const lo = clamp(Math.min(minWeight, maxWeight), 1, 1000);\r
  const hi = clamp(Math.max(minWeight, maxWeight), 1, 1000);\r
  const wide = clamp(stretch, 25, 200);\r
  const opts = useRef({ radius, lo, hi, wide, idle, paused, reduced });\r
\r
  useEffect(() => {\r
    opts.current = { radius: Math.max(20, radius), lo, hi, wide, idle, paused, reduced };\r
    kick.current();\r
  });\r
\r
  const words = text.trim() ? text.trim().split(/\\s+/) : [];\r
  const count = words.reduce((n, w) => n + Array.from(w).length, 0);\r
\r
  useEffect(() => {\r
    const root = rootRef.current;\r
    if (!root || !count) return undefined;\r
    const cells = cellRefs.current.slice(0, count);\r
    const glyphs = glyphRefs.current.slice(0, count);\r
    const cx = new Float32Array(count);\r
    const cy = new Float32Array(count);\r
    const p = new Float32Array(count);\r
    const ptr = { x: 0, y: 0, near: false };\r
    let glow = 0;\r
    let raf = 0;\r
    let onScreen = false;\r
    let alive = true;\r
\r
    // Does the font respond to the wght axis? If not, the CSS switches to the scale/colour fallback.\r
    const detect = () => {\r
      const probe = probeRef.current;\r
      if (!probe || !alive) return;\r
      probe.style.fontVariationSettings = '"wght" 100';\r
      const thin = probe.getBoundingClientRect().width;\r
      probe.style.fontVariationSettings = '"wght" 900';\r
      const bold = probe.getBoundingClientRect().width;\r
      probe.style.fontVariationSettings = '';\r
      root.dataset['mode'] = Math.abs(bold - thin) > 0.5 ? 'variable' : 'fallback';\r
    };\r
    // Letter centres relative to the root. Cells never move (their size is fixed), so this only changes on resize.\r
    const measure = () => {\r
      if (!alive) return;\r
      const r = root.getBoundingClientRect();\r
      cells.forEach((cell, i) => {\r
        if (!cell) return;\r
        const c = cell.getBoundingClientRect();\r
        cx[i] = c.left - r.left + c.width / 2;\r
        cy[i] = c.top - r.top + c.height / 2;\r
      });\r
    };\r
    const write = (i: number, v: number) => {\r
      const g = glyphs[i];\r
      if (!g) return;\r
      const { lo, hi, wide } = opts.current;\r
      g.style.setProperty('--p', v.toFixed(3));\r
      g.style.setProperty('--pp', (v * 100).toFixed(1) + '%');\r
      g.style.setProperty('--w', (lo + (hi - lo) * v).toFixed(1));\r
      g.style.setProperty('--s', (100 + (wide - 100) * v).toFixed(2));\r
    };\r
\r
    const tick = (now: number) => {\r
      raf = 0;\r
      if (!onScreen || document.hidden) return;\r
      const o = opts.current;\r
      const wave = o.idle && !o.paused && !o.reduced && !ptr.near;\r
      const span = root.clientWidth;\r
      const waveX = ((now / 5200) % 1) * (span + o.radius * 2) - o.radius;\r
      const waveY = root.clientHeight / 2;\r
      const k = o.reduced ? 1 : 0.2;\r
      let busy = wave;\r
      for (let i = 0; i < count; i++) {\r
        let target = 0;\r
        if (ptr.near) {\r
          const d = Math.hypot((cx[i] ?? 0) - ptr.x, ((cy[i] ?? 0) - ptr.y) * 1.25);\r
          target = d < o.radius ? ease(1 - d / o.radius) : 0;\r
        } else if (wave) {\r
          const d = Math.abs((cx[i] ?? 0) - waveX);\r
          const reach = o.radius * 1.2;\r
          target = d < reach ? 0.55 * ease(1 - d / reach) : 0;\r
        }\r
        const cur = p[i] ?? 0;\r
        let next = cur + (target - cur) * k;\r
        if (Math.abs(target - next) < 0.003) next = target;\r
        else busy = true;\r
        if (next !== cur) {\r
          p[i] = next;\r
          write(i, next);\r
        }\r
      }\r
      const glowTarget = ptr.near ? 1 : wave ? 0.55 : 0;\r
      let g = glow + (glowTarget - glow) * (o.reduced ? 1 : 0.12);\r
      if (Math.abs(glowTarget - g) < 0.004) g = glowTarget;\r
      else busy = true;\r
      if (wave) {\r
        root.style.setProperty('--mx', waveX.toFixed(1) + 'px');\r
        root.style.setProperty('--my', waveY.toFixed(1) + 'px');\r
      }\r
      if (g !== glow) {\r
        glow = g;\r
        root.style.setProperty('--glow', g.toFixed(3));\r
      }\r
      if (busy) raf = requestAnimationFrame(tick);\r
    };\r
    const start = () => {\r
      if (!raf && alive && onScreen && !document.hidden) raf = requestAnimationFrame(tick);\r
    };\r
    kick.current = () => {\r
      // New weights or modes: repaint every letter at its current value, then let the loop settle.\r
      for (let i = 0; i < count; i++) write(i, p[i] ?? 0);\r
      start();\r
    };\r
\r
    const onPointer = (e: PointerEvent) => {\r
      if (!onScreen) return;\r
      const r = root.getBoundingClientRect();\r
      const reach = opts.current.radius;\r
      const x = e.clientX - r.left;\r
      const y = e.clientY - r.top;\r
      const near = x > -reach && x < r.width + reach && y > -reach && y < r.height + reach;\r
      if (!near && !ptr.near) return;\r
      ptr.x = x;\r
      ptr.y = y;\r
      ptr.near = near;\r
      if (near) {\r
        root.style.setProperty('--mx', x.toFixed(1) + 'px');\r
        root.style.setProperty('--my', y.toFixed(1) + 'px');\r
      }\r
      start();\r
    };\r
    const release = () => {\r
      if (!ptr.near) return;\r
      ptr.near = false;\r
      start();\r
    };\r
    const onUp = (e: PointerEvent) => {\r
      if (e.pointerType !== 'mouse') release();\r
    };\r
    const onOut = (e: PointerEvent) => {\r
      if (!e.relatedTarget) release();\r
    };\r
    const onVisibility = () => {\r
      if (document.hidden) {\r
        cancelAnimationFrame(raf);\r
        raf = 0;\r
      } else start();\r
    };\r
\r
    const io = new IntersectionObserver((entries) => {\r
      const entry = entries[entries.length - 1];\r
      onScreen = !!entry?.isIntersecting;\r
      if (onScreen) {\r
        measure();\r
        start();\r
      } else {\r
        cancelAnimationFrame(raf);\r
        raf = 0;\r
      }\r
    });\r
    const ro = new ResizeObserver(measure);\r
    const fonts = document.fonts;\r
    const onFonts = () => {\r
      detect();\r
      measure();\r
    };\r
    detect();\r
    measure();\r
    io.observe(root);\r
    ro.observe(root);\r
    fonts?.ready.then(onFonts).catch(() => {});\r
    fonts?.addEventListener('loadingdone', onFonts);\r
    window.addEventListener('pointermove', onPointer, { passive: true });\r
    window.addEventListener('pointerdown', onPointer, { passive: true });\r
    window.addEventListener('pointerup', onUp, { passive: true });\r
    window.addEventListener('pointercancel', release, { passive: true });\r
    window.addEventListener('pointerout', onOut, { passive: true });\r
    window.addEventListener('blur', release);\r
    document.addEventListener('visibilitychange', onVisibility);\r
\r
    return () => {\r
      alive = false;\r
      kick.current = () => {};\r
      cancelAnimationFrame(raf);\r
      io.disconnect();\r
      ro.disconnect();\r
      fonts?.removeEventListener('loadingdone', onFonts);\r
      window.removeEventListener('pointermove', onPointer);\r
      window.removeEventListener('pointerdown', onPointer);\r
      window.removeEventListener('pointerup', onUp);\r
      window.removeEventListener('pointercancel', release);\r
      window.removeEventListener('pointerout', onOut);\r
      window.removeEventListener('blur', release);\r
      document.removeEventListener('visibilitychange', onVisibility);\r
      for (const g of glyphs) for (const v of ['--p', '--pp', '--w', '--s']) g?.style.removeProperty(v);\r
      for (const v of ['--mx', '--my', '--glow']) root.style.removeProperty(v);\r
      delete root.dataset['mode'];\r
    };\r
  }, [text, count]);\r
\r
  const vars = {\r
    '--pxt-accent-prop': accent,\r
    '--pxt-wmin': String(lo),\r
    '--pxt-wmax': String(hi),\r
    '--pxt-smax': String(wide),\r
    ...(font ? { '--pxt-font-prop': font } : {}),\r
    ...(size ? { '--pxt-size-prop': size } : {}),\r
  } as CSSProperties;\r
\r
  let k = 0;\r
  return (\r
    <div ref={rootRef} className={C.root + ' ' + className} data-theme={theme} data-decoration={decoration} style={vars}>\r
      {count > 0 && (\r
        <>\r
          <Tag className={C.title}>\r
            <span className={C.sr}>{text.trim()}</span>\r
            <span className={C.vis} aria-hidden="true">\r
              {words.map((word, wi) => (\r
                <span key={wi}>\r
                  <span className={C.word}>\r
                    {Array.from(word).map((ch) => {\r
                      const i = k++;\r
                      return (\r
                        <span\r
                          key={i}\r
                          ref={(el) => {\r
                            cellRefs.current[i] = el;\r
                          }}\r
                          className={C.ch}\r
                        >\r
                          <span className={C.ghost}>{ch}</span>\r
                          <span\r
                            ref={(el) => {\r
                              glyphRefs.current[i] = el;\r
                            }}\r
                            className={C.glyph}\r
                          >\r
                            {ch}\r
                          </span>\r
                        </span>\r
                      );\r
                    })}\r
                  </span>\r
                  {wi < words.length - 1 ? ' ' : ''}\r
                </span>\r
              ))}\r
            </span>\r
          </Tag>\r
          <span ref={probeRef} className={C.probe} aria-hidden="true">\r
            Hamburgefonstiv\r
          </span>\r
          {idle && (\r
            <button type="button" className={C.pause} onClick={() => setPaused((v) => !v)}>\r
              <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">\r
                <path d={paused ? 'M8 5.5v13l10.5-6.5z' : 'M7 5h3.5v14H7zm6.5 0H17v14h-3.5z'} />\r
              </svg>\r
              {paused ? 'Play wave' : 'Pause wave'}\r
            </button>\r
          )}\r
        </>\r
      )}\r
    </div>\r
  );\r
}\r
`;export{e as default};