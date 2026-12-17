var e=`import { useEffect, useRef, useState, useSyncExternalStore } from 'react';\r
import './FlowField.css';\r
\r
/**\r
 * FlowField — thousands of fine streaks drifting along a smooth curl-noise\r
 * field, leaving soft trails on a 2D canvas, and parting around the pointer.\r
 * The particle count follows the area of the section. Reduced motion shows a\r
 * still, pre-drawn frame of the streamlines. Zero dependencies.\r
 */\r
\r
const MIN_COUNT = 60;\r
const STATIC_MAX = 1400;\r
const STATIC_STEPS = 90;\r
const RADIUS = 140;\r
const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));\r
const mix = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];\r
const rgba = (c, a) => \`rgba(\${Math.round(c[0])}, \${Math.round(c[1])}, \${Math.round(c[2])}, \${a})\`;\r
\r
/** Small seeded random number generator (same seed, same numbers). */\r
function mulberry32(seed) {\r
  let s = seed >>> 0;\r
  return () => {\r
    s = (s + 0x6d2b79f5) >>> 0;\r
    let t = s;\r
    t = Math.imul(t ^ (t >>> 15), t | 1);\r
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);\r
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;\r
  };\r
}\r
\r
/** 3D gradient noise (Perlin style) with a hashed lattice, so no lookup tables. */\r
function makeNoise(seed) {\r
  const s = Math.imul(seed | 0, 0x9e3779b1);\r
  const hash = (x, y, z) => {\r
    let h = Math.imul(x, 374761393) ^ Math.imul(y, 668265263) ^ Math.imul(z, 1274126177) ^ s;\r
    h = Math.imul(h ^ (h >>> 13), 1274126177);\r
    return (h ^ (h >>> 16)) & 15;\r
  };\r
  const grad = (h, x, y, z) => {\r
    const u = h < 8 ? x : y;\r
    const v = h < 4 ? y : h === 12 || h === 14 ? x : z;\r
    return (h & 1 ? -u : u) + (h & 2 ? -v : v);\r
  };\r
  const fade = (t) => t * t * t * (t * (t * 6 - 15) + 10);\r
  const lerp = (a, b, t) => a + (b - a) * t;\r
  return (x, y, z) => {\r
    const X = Math.floor(x);\r
    const Y = Math.floor(y);\r
    const Z = Math.floor(z);\r
    const fx = x - X;\r
    const fy = y - Y;\r
    const fz = z - Z;\r
    const u = fade(fx);\r
    const v = fade(fy);\r
    const w = fade(fz);\r
    return lerp(\r
      lerp(\r
        lerp(grad(hash(X, Y, Z), fx, fy, fz), grad(hash(X + 1, Y, Z), fx - 1, fy, fz), u),\r
        lerp(grad(hash(X, Y + 1, Z), fx, fy - 1, fz), grad(hash(X + 1, Y + 1, Z), fx - 1, fy - 1, fz), u),\r
        v,\r
      ),\r
      lerp(\r
        lerp(grad(hash(X, Y, Z + 1), fx, fy, fz - 1), grad(hash(X + 1, Y, Z + 1), fx - 1, fy, fz - 1), u),\r
        lerp(\r
          grad(hash(X, Y + 1, Z + 1), fx, fy - 1, fz - 1),\r
          grad(hash(X + 1, Y + 1, Z + 1), fx - 1, fy - 1, fz - 1),\r
          u,\r
        ),\r
        v,\r
      ),\r
      w,\r
    );\r
  };\r
}\r
\r
function DefaultCopy() {\r
  return (\r
    <div className="cg-ffield__copy">\r
      <p className="cg-ffield__eyebrow">Sample section</p>\r
      <h2 className="cg-ffield__title">Let your ideas find their current</h2>\r
      <p className="cg-ffield__text">\r
        Thousands of fine streaks drift along a smooth, ever-changing flow field behind your content. Move your pointer\r
        through it to part the stream.\r
      </p>\r
    </div>\r
  );\r
}\r
\r
/** @param {Record<string, any>} props */\r
export default function FlowField({\r
  density = 16,\r
  maxParticles = 4000,\r
  speed = 1,\r
  fieldScale = 1,\r
  trail = 0.6,\r
  interactive = true,\r
  defaultPaused = false,\r
  seed = 11,\r
  scrim = true,\r
  height = 520,\r
  pauseLabel = 'Pause background animation',\r
  theme = 'dark',\r
  accent = '#9BF26B',\r
  decoration = 'default',\r
  className = '',\r
  children,\r
}) {\r
  const reduced = useSyncExternalStore(watchMotion, readMotion, () => false);\r
  const [paused, setPaused] = useState(defaultPaused);\r
  const rootRef = useRef(null);\r
  const canvasRef = useRef(null);\r
  const engine = useRef(null);\r
  const opts = useRef({ density, maxParticles, speed, fieldScale, trail, interactive, paused, reduced, theme, accent });\r
\r
  // The engine: one canvas loop per instance, set up once per seed.\r
  useEffect(() => {\r
    const root = rootRef.current;\r
    const canvas = canvasRef.current;\r
    const ctx = canvas?.getContext('2d');\r
    if (!root || !canvas || !ctx) return;\r
    const noise = makeNoise(seed);\r
    const rand = mulberry32(seed * 7919 + 1);\r
    const probe = document.createElement('canvas');\r
    probe.width = probe.height = 1;\r
    const pc = probe.getContext('2d', { willReadFrequently: true });\r
    let parts = [];\r
    let w = 0;\r
    let h = 0;\r
    let dpr = 1;\r
    let raf = 0;\r
    let last = 0;\r
    let z = 0;\r
    let frames = 0;\r
    let onScreen = false;\r
    let shown = document.visibilityState !== 'hidden';\r
    let mode = 'live';\r
    let staticKey = '';\r
    let redraw = 0;\r
    let strokes = ['', '', ''];\r
    const widths = [1, 1.3, 0.7];\r
    const ptr = { x: 0, y: 0, on: false };\r
\r
    const toRgb = (c, fb) => {\r
      if (!pc || !c) return fb;\r
      pc.fillStyle = '#010203';\r
      pc.fillStyle = c;\r
      if (pc.fillStyle === '#010203' && c !== '#010203') return fb;\r
      pc.clearRect(0, 0, 1, 1);\r
      pc.fillRect(0, 0, 1, 1);\r
      const d = pc.getImageData(0, 0, 1, 1).data;\r
      return [d[0] ?? fb[0], d[1] ?? fb[1], d[2] ?? fb[2]];\r
    };\r
    const readColors = () => {\r
      const a = toRgb(getComputedStyle(root).getPropertyValue('--ff-accent').trim(), [155, 242, 107]);\r
      if (opts.current.theme === 'light') {\r
        const ink = [20, 48, 43];\r
        strokes = [rgba(mix(a, ink, 0.5), 0.5), rgba(ink, 0.42), rgba(mix(a, ink, 0.18), 0.6)];\r
      } else {\r
        strokes = [rgba(a, 0.55), rgba(mix(a, [15, 143, 134], 0.6), 0.62), rgba(mix(a, [255, 255, 255], 0.6), 0.7)];\r
      }\r
    };\r
\r
    const spawn = (q, r) => {\r
      q.x = q.px = r() * w;\r
      q.y = q.py = r() * h;\r
      q.life = 60 + r() * 220;\r
    };\r
    const target = () => {\r
      const o = opts.current;\r
      if (!w || !h) return 0;\r
      const max = Math.max(1, Math.round(o.maxParticles));\r
      return Math.round(clamp(((w * h) / 10000) * Math.max(0, o.density), Math.min(MIN_COUNT, max), max));\r
    };\r
    // Add or drop particles to match the area; the ones already flowing keep going.\r
    const fit = () => {\r
      const n = target();\r
      while (parts.length < n) {\r
        const i = parts.length % 5;\r
        const q = { x: 0, y: 0, px: 0, py: 0, life: 0, b: i < 2 ? 0 : i < 4 ? 1 : 2 };\r
        spawn(q, rand);\r
        parts.push(q);\r
      }\r
      if (parts.length > n) parts.length = n;\r
      for (const q of parts) if (q.x > w || q.y > h) spawn(q, rand);\r
      root.setAttribute('data-count', String(parts.length));\r
    };\r
\r
    /** Moves every particle one step; k is the step length (1 = one frame at speed 1). */\r
    const step = (k, zz, withPointer, r, list) => {\r
      const o = opts.current;\r
      const sc = 0.0021 / Math.max(0.2, o.fieldScale);\r
      const e = 0.35;\r
      const v = 1.25 * k;\r
      const R2 = RADIUS * RADIUS;\r
      for (const q of list) {\r
        q.px = q.x;\r
        q.py = q.y;\r
        const nx = q.x * sc;\r
        const ny = q.y * sc;\r
        const n0 = noise(nx, ny, zz);\r
        // Curl of a noise potential: a divergence-free flow, so streaks never clump.\r
        let vx = (noise(nx, ny + e, zz) - n0) / e + 0.18;\r
        let vy = -(noise(nx + e, ny, zz) - n0) / e - 0.05;\r
        if (withPointer && ptr.on) {\r
          const dx = q.x - ptr.x;\r
          const dy = q.y - ptr.y;\r
          const d2 = dx * dx + dy * dy;\r
          if (d2 < R2 && d2 > 0.01) {\r
            const d = Math.sqrt(d2);\r
            const f = 1 - d / RADIUS;\r
            const ux = dx / d;\r
            const uy = dy / d;\r
            const dot = vx * ux + vy * uy;\r
            if (dot < 0) {\r
              vx -= ux * dot * f * 2;\r
              vy -= uy * dot * f * 2;\r
            }\r
            vx += (ux - uy * 0.7) * f * 1.1;\r
            vy += (uy + ux * 0.7) * f * 1.1;\r
          }\r
        }\r
        q.x += vx * v;\r
        q.y += vy * v;\r
        q.life -= k;\r
        if (q.life <= 0 || q.x < -2 || q.x > w + 2 || q.y < -2 || q.y > h + 2) spawn(q, r);\r
      }\r
    };\r
    const draw = (list, alpha) => {\r
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);\r
      ctx.globalCompositeOperation = 'source-over';\r
      ctx.globalAlpha = alpha;\r
      for (let b = 0; b < 3; b++) {\r
        ctx.strokeStyle = strokes[b] ?? '';\r
        ctx.lineWidth = widths[b] ?? 1;\r
        ctx.beginPath();\r
        for (const q of list) {\r
          if (q.b !== b || (q.px === q.x && q.py === q.y)) continue;\r
          ctx.moveTo(q.px, q.py);\r
          ctx.lineTo(q.x, q.y);\r
        }\r
        ctx.stroke();\r
      }\r
      ctx.globalAlpha = 1;\r
    };\r
    // Trails: wipe a little alpha each frame (the CSS backdrop shows through).\r
    const fade = (amount) => {\r
      ctx.setTransform(1, 0, 0, 1, 0, 0);\r
      ctx.globalCompositeOperation = 'destination-out';\r
      ctx.fillStyle = \`rgba(0, 0, 0, \${amount})\`;\r
      ctx.fillRect(0, 0, canvas.width, canvas.height);\r
      ctx.globalCompositeOperation = 'source-over';\r
    };\r
\r
    // Reduced motion / speed 0: draw long streamlines once from a still field.\r
    const renderStatic = () => {\r
      ctx.setTransform(1, 0, 0, 1, 0, 0);\r
      ctx.clearRect(0, 0, canvas.width, canvas.height);\r
      if (!w || !h) return;\r
      const r = mulberry32(seed * 31 + 7);\r
      const list = parts.slice(0, STATIC_MAX).map((q) => {\r
        const c = { ...q };\r
        spawn(c, r);\r
        return c;\r
      });\r
      for (let i = 0; i < STATIC_STEPS; i++) {\r
        fade(0.012);\r
        step(1, 0.37, false, r, list);\r
        draw(list, 0.8);\r
      }\r
    };\r
\r
    // Warm up once so the field opens already flowing, not blank.\r
    const warm = () => {\r
      for (let i = 0; i < 36; i++) {\r
        fade(0.06);\r
        step(1, z, false, rand, parts);\r
        draw(parts, 1);\r
      }\r
      frames = Math.max(frames, 1);\r
    };\r
\r
    const running = () => raf !== 0;\r
    const shouldRun = () => {\r
      const o = opts.current;\r
      return mode === 'live' && !o.paused && onScreen && shown && w > 0 && h > 0;\r
    };\r
    const setState = () => {\r
      const o = opts.current;\r
      root.setAttribute(\r
        'data-state',\r
        mode === 'static' ? 'static' : running() ? 'running' : o.paused ? 'paused' : 'idle',\r
      );\r
    };\r
    const frame = (now) => {\r
      raf = 0;\r
      if (!shouldRun()) {\r
        setState();\r
        return;\r
      }\r
      raf = requestAnimationFrame(frame);\r
      const dt = last ? Math.min(now - last, 50) : 16.67;\r
      last = now;\r
      const k = dt / 16.67;\r
      const o = opts.current;\r
      if (frames === 0) warm();\r
      z += 0.00011 * dt * o.speed;\r
      fade(clamp((0.12 - 0.095 * clamp(o.trail, 0, 1)) * k, 0.01, 0.6));\r
      step(k * o.speed, z, o.interactive, rand, parts);\r
      draw(parts, 1);\r
      frames++;\r
      if (frames % 10 === 0) root.setAttribute('data-frames', String(frames));\r
    };\r
    const wake = () => {\r
      if (shouldRun()) {\r
        if (!raf) {\r
          last = 0;\r
          raf = requestAnimationFrame(frame);\r
        }\r
      } else if (raf) {\r
        cancelAnimationFrame(raf);\r
        raf = 0;\r
      }\r
      setState();\r
    };\r
\r
    const sync = () => {\r
      const o = opts.current;\r
      readColors();\r
      fit();\r
      if (o.reduced || o.speed <= 0) {\r
        const key = [w, h, dpr, o.density, o.maxParticles, o.fieldScale, strokes.join('|')].join(',');\r
        if (mode !== 'static' || key !== staticKey) {\r
          mode = 'static';\r
          staticKey = key;\r
          renderStatic();\r
        }\r
      } else {\r
        // Leaving the still frame: it simply fades out under the live trails.\r
        if (mode === 'static') frames = Math.max(frames, 1);\r
        mode = 'live';\r
        staticKey = '';\r
        // Starting paused: show a flowing frame rather than an empty canvas.\r
        if (frames === 0 && o.paused && w && h) warm();\r
      }\r
      wake();\r
    };\r
\r
    const resize = () => {\r
      const nw = root.clientWidth;\r
      const nh = root.clientHeight;\r
      const nd = Math.min(window.devicePixelRatio || 1, 2);\r
      if (nw === w && nh === h && nd === dpr) return;\r
      // Keep what is drawn: copy it, resize, paint it back at the same CSS size.\r
      let snap = null;\r
      if (canvas.width && canvas.height && w && h) {\r
        snap = document.createElement('canvas');\r
        snap.width = canvas.width;\r
        snap.height = canvas.height;\r
        snap.getContext('2d')?.drawImage(canvas, 0, 0);\r
      }\r
      const ow = w;\r
      const oh = h;\r
      w = nw;\r
      h = nh;\r
      dpr = nd;\r
      canvas.width = Math.max(1, Math.round(w * dpr));\r
      canvas.height = Math.max(1, Math.round(h * dpr));\r
      if (snap) {\r
        ctx.setTransform(1, 0, 0, 1, 0, 0);\r
        ctx.drawImage(snap, 0, 0, snap.width, snap.height, 0, 0, ow * dpr, oh * dpr);\r
      }\r
      fit();\r
      if (mode === 'static') {\r
        window.clearTimeout(redraw);\r
        redraw = window.setTimeout(sync, 140);\r
      } else wake();\r
    };\r
\r
    const ro = new ResizeObserver(resize);\r
    ro.observe(root);\r
    const io = new IntersectionObserver((entries) => {\r
      const e = entries[entries.length - 1];\r
      onScreen = !!e && e.isIntersecting;\r
      wake();\r
    });\r
    io.observe(root);\r
    const onVis = () => {\r
      shown = document.visibilityState !== 'hidden';\r
      wake();\r
    };\r
    document.addEventListener('visibilitychange', onVis);\r
    const onMove = (e) => {\r
      const r = root.getBoundingClientRect();\r
      ptr.x = e.clientX - r.left;\r
      ptr.y = e.clientY - r.top;\r
      ptr.on = true;\r
    };\r
    const onLeave = () => {\r
      ptr.on = false;\r
    };\r
    root.addEventListener('pointermove', onMove, { passive: true });\r
    root.addEventListener('pointerleave', onLeave);\r
    root.addEventListener('pointercancel', onLeave);\r
\r
    resize();\r
    engine.current = { sync };\r
    sync();\r
\r
    return () => {\r
      engine.current = null;\r
      if (raf) cancelAnimationFrame(raf);\r
      raf = 0;\r
      window.clearTimeout(redraw);\r
      ro.disconnect();\r
      io.disconnect();\r
      document.removeEventListener('visibilitychange', onVis);\r
      root.removeEventListener('pointermove', onMove);\r
      root.removeEventListener('pointerleave', onLeave);\r
      root.removeEventListener('pointercancel', onLeave);\r
    };\r
  }, [seed]);\r
\r
  // Options, pause, reduced motion and theme: hand them to the running engine.\r
  useEffect(() => {\r
    opts.current = { density, maxParticles, speed, fieldScale, trail, interactive, paused, reduced, theme, accent };\r
    engine.current?.sync();\r
  }, [density, maxParticles, speed, fieldScale, trail, interactive, paused, reduced, theme, accent]);\r
\r
  const style = {\r
    '--ff-accent-prop': accent,\r
    minHeight: typeof height === 'number' ? height + 'px' : height,\r
  };\r
\r
  return (\r
    <div\r
      ref={rootRef}\r
      className={'cg-ffield ' + className}\r
      data-theme={theme}\r
      data-decoration={decoration}\r
      data-scrim={scrim ? 'on' : 'off'}\r
      style={style}\r
    >\r
      <canvas ref={canvasRef} className="cg-ffield__canvas" aria-hidden="true" />\r
      <div className="cg-ffield__content">{children === undefined ? <DefaultCopy /> : children}</div>\r
      <button\r
        type="button"\r
        className="cg-ffield__pause"\r
        aria-pressed={paused}\r
        aria-label={pauseLabel}\r
        onClick={() => setPaused((p) => !p)}\r
      >\r
        <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false">\r
          {paused ? (\r
            <path d="M8 5.5v13l10.5-6.5z" fill="currentColor" />\r
          ) : (\r
            <path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" fill="currentColor" />\r
          )}\r
        </svg>\r
      </button>\r
    </div>\r
  );\r
}\r
\r
const motionQuery = '(prefers-reduced-motion: reduce)';\r
const readMotion = () => window.matchMedia(motionQuery).matches;\r
function watchMotion(update) {\r
  const media = window.matchMedia(motionQuery);\r
  media.addEventListener('change', update);\r
  return () => media.removeEventListener('change', update);\r
}\r
`;export{e as default};