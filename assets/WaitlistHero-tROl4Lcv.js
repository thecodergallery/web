var e=`import { useEffect, useId, useRef, useState, type CSSProperties, type FormEvent } from 'react';\r
import './WaitlistHero.css';\r
\r
export interface WaitlistJoinResult {\r
  /** The visitor's place in line, from your backend. */\r
  position: number;\r
}\r
\r
export type WaitlistStatus = 'idle' | 'loading' | 'error' | 'success';\r
\r
/**\r
 * WaitlistHero — a full hero whose join form is printed on an admission\r
 * ticket blank. When the join succeeds the number prints into the blank and\r
 * the stub tears away. The number always comes from onJoin or the position\r
 * prop, never from the component.\r
 */\r
export interface WaitlistHeroProps {\r
  eyebrow?: string;\r
  title?: string;\r
  text?: string;\r
  /** Short promises listed under the text. */\r
  points?: string[];\r
  /** Visible label of the email field. */\r
  label?: string;\r
  placeholder?: string;\r
  buttonLabel?: string;\r
  loadingLabel?: string;\r
  retryLabel?: string;\r
  /** Quiet line under the field. */\r
  note?: string;\r
  invalidText?: string;\r
  errorText?: string;\r
  /** Called with the trimmed email. Resolve with { position } to print it; throw to show the error state. */\r
  onJoin?: (email: string) => Promise<WaitlistJoinResult | void> | WaitlistJoinResult | void;\r
  /** Controlled state. Omit to let the component manage it. */\r
  status?: WaitlistStatus;\r
  /** Controlled place in line, shown on the ticket. */\r
  position?: number;\r
  /** Email shown on the ticket when status is controlled. */\r
  email?: string;\r
  /** Only without onJoin: the sample number the demo prints (labelled as a sample). */\r
  samplePosition?: number;\r
  /** Only without onJoin: make the demo join succeed or fail. */\r
  sampleResult?: 'success' | 'error';\r
  ticketTitle?: string;\r
  ticketText?: string;\r
  /** Ticket text when no position came back. */\r
  noNumberText?: string;\r
  stubLabel?: string;\r
  /** Locale for the number, e.g. 'de-DE'. Fixed so server and browser agree. */\r
  locale?: string;\r
  /** Minimum height of the section, e.g. '100svh'. Content is centred vertically. */\r
  height?: string;\r
  theme?: 'dark' | 'light';\r
  accent?: string;\r
  decoration?: 'default' | 'none';\r
  mode?: 'tide' | 'orbit';\r
  secondary?: string;\r
  particles?: number;\r
  speed?: number;\r
  intensity?: number;\r
  response?: number;\r
  glow?: number;\r
  grain?: number;\r
  className?: string;\r
}\r
\r
const EMAIL = /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/;\r
\r
export default function WaitlistHero({\r
  eyebrow = 'Sample waitlist',\r
  title = 'Get in early.',\r
  text = 'Reserve your place in the first release.',\r
  points = ['One email when your turn comes', 'No card needed to join', 'Leave the list with one click'],\r
  label = 'Email address',\r
  placeholder = 'you@example.com',\r
  buttonLabel = 'Join the waitlist',\r
  loadingLabel = 'Saving your place…',\r
  retryLabel = 'Try again',\r
  note = 'We only use it to tell you when you are in.',\r
  invalidText = 'Enter an email address like name@example.com.',\r
  errorText = 'We could not save your place. Check your connection and try again.',\r
  onJoin,\r
  status,\r
  position,\r
  email,\r
  samplePosition = 1284,\r
  sampleResult = 'success',\r
  ticketTitle = 'Early access',\r
  ticketText = 'Keep this number. We will email you when it comes up.',\r
  noNumberText = 'Your number will arrive by email.',\r
  stubLabel = 'Admit one',\r
  locale = 'en-US',\r
  height,\r
  theme = 'dark',\r
  accent = '#91fbe0',\r
  decoration = 'default',\r
  mode = 'tide',\r
  secondary = '#7174ff',\r
  particles = 3000,\r
  speed = 1,\r
  intensity = 1,\r
  response = 1,\r
  glow = 0.6,\r
  grain = 0.25,\r
  className = '',\r
}: WaitlistHeroProps) {\r
  const uid = useId();\r
  const titleId = uid + '-title';\r
  const fieldId = uid + '-email';\r
  const msgId = uid + '-msg';\r
  const [value, setValue] = useState('');\r
  const [local, setLocal] = useState<WaitlistStatus>('idle');\r
  const [localPos, setLocalPos] = useState<number | undefined>(undefined);\r
  const [joined, setJoined] = useState('');\r
  const [sample, setSample] = useState(false);\r
  const [invalid, setInvalid] = useState(false);\r
  const [announce, setAnnounce] = useState('');\r
  const busy = useRef(false);\r
  const mounted = useRef(false);\r
  const timer = useRef(0);\r
  const focusAfter = useRef<'ticket' | 'field' | null>(null);\r
  const fieldRef = useRef<HTMLInputElement>(null);\r
  const ticketHeadRef = useRef<HTMLHeadingElement>(null);\r
\r
  const state: WaitlistStatus = status ?? local;\r
  const controlled = status !== undefined;\r
  const rawPos = position ?? localPos;\r
  const shownPos = rawPos !== undefined && Number.isFinite(rawPos) ? Math.max(0, Math.round(rawPos)) : undefined;\r
  const isSample = sample && position === undefined;\r
  const shownEmail = email ?? joined;\r
  const done = state === 'success';\r
  const loading = state === 'loading';\r
\r
  useEffect(() => {\r
    mounted.current = true;\r
    return () => {\r
      mounted.current = false;\r
      window.clearTimeout(timer.current);\r
    };\r
  }, []);\r
\r
  // Move focus to what replaced the control the visitor used, so it is never lost.\r
  useEffect(() => {\r
    if (focusAfter.current === 'ticket' && done) ticketHeadRef.current?.focus();\r
    if (focusAfter.current === 'field' && !done) fieldRef.current?.focus();\r
    focusAfter.current = null;\r
  });\r
\r
  const say = (msg: string) => setAnnounce((prev) => (prev === msg ? msg + '\xA0' : msg));\r
  const format = (n: number) => new Intl.NumberFormat(locale, { maximumFractionDigits: 0 }).format(n);\r
\r
  const sampleJoin = () =>\r
    new Promise<WaitlistJoinResult>((resolve, reject) => {\r
      timer.current = window.setTimeout(() => {\r
        if (sampleResult === 'error') reject(new Error('Sample error'));\r
        else resolve({ position: samplePosition });\r
      }, 1100);\r
    });\r
\r
  const submit = async (e: FormEvent<HTMLFormElement>) => {\r
    e.preventDefault();\r
    if (busy.current || loading || done) return;\r
    const addr = value.trim();\r
    if (!EMAIL.test(addr)) {\r
      setInvalid(true);\r
      fieldRef.current?.focus();\r
      say(invalidText);\r
      return;\r
    }\r
    setInvalid(false);\r
    busy.current = true;\r
    setLocal('loading');\r
    say(loadingLabel);\r
    try {\r
      const res = onJoin ? await onJoin(addr) : await sampleJoin();\r
      if (!mounted.current) return;\r
      const n = res && typeof res.position === 'number' && Number.isFinite(res.position) ? res.position : undefined;\r
      setLocalPos(n);\r
      setSample(!onJoin);\r
      setJoined(addr);\r
      setLocal('success');\r
      focusAfter.current = 'ticket';\r
      say(\r
        n !== undefined\r
          ? 'You are on the list. Your number is ' + format(Math.max(0, Math.round(n))) + '.'\r
          : 'You are on the list. ' + noNumberText,\r
      );\r
    } catch {\r
      if (!mounted.current) return;\r
      setLocal('error');\r
      say(errorText);\r
    } finally {\r
      busy.current = false;\r
    }\r
  };\r
\r
  const reset = () => {\r
    setLocal('idle');\r
    setLocalPos(undefined);\r
    setSample(false);\r
    setValue('');\r
    focusAfter.current = 'field';\r
    say('Ready for another email.');\r
  };\r
\r
  const message = invalid ? invalidText : state === 'error' ? errorText : note;\r
  const problem = invalid || state === 'error';\r
  const canvasRef = useRef<HTMLCanvasElement>(null);\r
  const dots = useRef<{ a: number; b: number; v: number; u: number }[]>([]);\r
  const glyph = done && shownPos !== undefined ? String(shownPos) : '';\r
  const targets = useRef<number[]>([]);\r
  useEffect(() => {\r
    const points: number[] = [];\r
    if (glyph) {\r
      const mask = document.createElement('canvas');\r
      mask.width = 90 * glyph.length;\r
      mask.height = 120;\r
      const c = mask.getContext('2d')!;\r
      c.font = '900 144px Arial';\r
      c.textAlign = 'center';\r
      c.fillText(glyph, mask.width / 2, 110);\r
      const data = c.getImageData(0, 0, mask.width, 120).data;\r
      for (let j = 0; j < data.length; j += 4) if (data[j + 3]! > 120) points.push(j / 4);\r
    }\r
    targets.current = points;\r
  }, [glyph]);\r
\r
  useEffect(() => {\r
    const canvas = canvasRef.current,\r
      ctx = canvas?.getContext('2d');\r
    if (!canvas || !ctx) return;\r
    const motion = matchMedia('(prefers-reduced-motion: reduce)');\r
    let hover = false,\r
      visible = false,\r
      frame = 0,\r
      last = 0,\r
      time = 0,\r
      x = 0,\r
      y = 0,\r
      px = 0,\r
      py = 0;\r
    const host = canvas.parentElement!;\r
    const noise = document.createElement('canvas');\r
    noise.width = noise.height = 128;\r
    const nc = noise.getContext('2d')!;\r
    for (let j = 0; j < 6000; j++) {\r
      nc.fillStyle = j % 2 ? 'white' : 'black';\r
      nc.fillRect(Math.random() * 128, Math.random() * 128, 1, 1);\r
    }\r
    const pattern = ctx.createPattern(noise, 'repeat');\r
    const paint = (now: number) => {\r
      frame = 0;\r
      if (!visible) return;\r
      const still = motion.matches,\r
        dt = Math.min(2, (now - last) * 0.06);\r
      last = now;\r
      const w = canvas.clientWidth,\r
        h = canvas.clientHeight,\r
        d = Math.min(2, devicePixelRatio);\r
      if (w && h) {\r
        if (canvas.width !== Math.round(w * d) || canvas.height !== Math.round(h * d)) {\r
          canvas.width = Math.round(w * d);\r
          canvas.height = Math.round(h * d);\r
        }\r
        ctx.setTransform(d, 0, 0, d, 0, 0);\r
        ctx.clearRect(0, 0, w, h);\r
        ctx.save();\r
        time = still ? 0 : time + dt * 0.016 * speed;\r
        x = still ? 0 : x + (px - x) * 0.09 * dt;\r
        y = still ? 0 : y + (py - y) * 0.09 * dt;\r
        const tint = getComputedStyle(canvas).color;\r
\r
        const count = Math.min(7000, particles),\r
          points = targets.current;\r
        const scale = Math.min((w * 0.85) / (90 * glyph.length), (h * 0.78) / 120);\r
        const light = theme === 'light';\r
        const haze = ctx.createRadialGradient(w * 0.5, h * 0.5, 0, w * 0.5, h * 0.5, w * 0.56);\r
        haze.addColorStop(0, secondary);\r
        haze.addColorStop(1, 'transparent');\r
        ctx.globalAlpha = decoration === 'none' ? 0 : glow * 0.52;\r
        ctx.fillStyle = haze;\r
        ctx.fillRect(0, 0, w, h);\r
        ctx.globalCompositeOperation = light ? 'source-over' : 'lighter';\r
        const radius = Math.min(w, h) * 0.38;\r
        for (let j = 0; j < count; j++) {\r
          const seed = (j * 0.61803398875) % 1,\r
            band = j % 7,\r
            t = (seed + time * 0.028) % 1,\r
            phase = t * 6.28 + band * 0.31 + time * 0.64;\r
          let a = t * w,\r
            b =\r
              h *\r
              (0.5 +\r
                intensity * (0.19 * Math.sin(phase) + 0.105 * Math.cos(phase * 2 + band * 0.22)) +\r
                0.14 * Math.sin(j * 77 + time) * Math.cos(phase) +\r
                0.12 * Math.sin(j * 13) * Math.sin(j * 59));\r
          if (mode === 'orbit') {\r
            a = w * (0.5 + 0.36 * Math.cos(phase) * (0.54 + seed));\r
            b = h * (0.5 + 0.26 * Math.sin(phase + seed) * intensity + 0.13 * Math.cos(j * 13));\r
          }\r
          if (points.length && j % 12) {\r
            const p = points[Math.floor(seed * points.length)]!,\r
              mw = 90 * glyph.length;\r
            a = w / 2 + ((p % mw) - mw / 2) * scale;\r
            b = h / 2 + (Math.floor(p / mw) - 60) * scale;\r
          }\r
          const dx = a - (x + 0.5) * w,\r
            dy = b - (y + 0.5) * h;\r
          const force =\r
            still || !hover ? 0 : response * 2.6 * Math.exp(-(dx * dx + dy * dy) / (radius * radius * 0.39));\r
          const dot = (dots.current[j] ??= { a, b, v: 0, u: 0 });\r
          const step = Math.min(1.4, dt * Math.sqrt(speed));\r
          dot.v = (dot.v + (a + force * dx - dot.a) * 0.035 * step) * Math.pow(0.77, step);\r
          dot.u = (dot.u + (b + force * dy - dot.b) * 0.035 * step) * Math.pow(0.77, step);\r
          dot.a = still ? a : dot.a + dot.v * step;\r
          dot.b = still ? b : dot.b + dot.u * step;\r
          if (!points.length && mode === 'tide' && Math.abs(dot.a - a) > w * 0.65) dot.a = a;\r
          ctx.globalAlpha = 0.45 + 0.5 * Math.abs(Math.sin(j * 9 + time));\r
          ctx.fillStyle = j % 3 ? secondary : tint;\r
          const size = (w < 600 ? 0.64 : 1) * (1.3 + 2.25 * Math.pow(Math.cos(j * 89), 8) + glow);\r
          ctx.beginPath();\r
          ctx.arc(dot.a, dot.b, size / 2, 0, 7);\r
          ctx.fill();\r
        }\r
\r
        ctx.restore();\r
        if (pattern && grain) {\r
          ctx.globalAlpha = grain * 0.15;\r
          ctx.fillStyle = pattern;\r
          ctx.fillRect(0, 0, w, h);\r
          ctx.globalAlpha = 1;\r
        }\r
      }\r
      if (!still) wake();\r
    };\r
    function wake() {\r
      if (visible && !frame) frame = requestAnimationFrame(paint);\r
    }\r
    const observer = new IntersectionObserver(([entry]) => {\r
      visible = !!entry?.isIntersecting;\r
      wake();\r
    });\r
    observer.observe(canvas);\r
    const resize = new ResizeObserver(wake);\r
    resize.observe(canvas);\r
    function move(e: PointerEvent) {\r
      hover = true;\r
      const rect = canvas!.getBoundingClientRect();\r
      px = (e.clientX - rect.left) / rect.width - 0.5;\r
      py = (e.clientY - rect.top) / rect.height - 0.5;\r
    }\r
    function leave() {\r
      hover = false;\r
      px = py = 0;\r
    }\r
    host.addEventListener('pointermove', move);\r
    host.addEventListener('pointerleave', leave);\r
    motion.addEventListener('change', wake);\r
    return () => {\r
      cancelAnimationFrame(frame);\r
      observer.disconnect();\r
      resize.disconnect();\r
      host.removeEventListener('pointermove', move);\r
      host.removeEventListener('pointerleave', leave);\r
      motion.removeEventListener('change', wake);\r
    };\r
  }, [theme, accent, decoration, mode, secondary, particles, speed, intensity, response, glow, grain, glyph]);\r
  const vars = { '--wl-accent-prop': accent, minHeight: height } as CSSProperties;\r
\r
  return (\r
    <section\r
      className={'cg-wl ' + className}\r
      data-theme={theme}\r
      data-decoration={decoration}\r
      style={vars}\r
      aria-labelledby={titleId}\r
    >\r
      <canvas aria-hidden="true" ref={canvasRef} className="cg-wl__art" />\r
      <div className="cg-wl__glow" aria-hidden="true" />\r
      <div className="cg-wl__inner">\r
        <div className="cg-wl__grid">\r
          <div className="cg-wl__copy">\r
            {eyebrow && <p className="cg-wl__eyebrow">{eyebrow}</p>}\r
            <h1 id={titleId} className="cg-wl__title">\r
              {title}\r
            </h1>\r
            {text && <p className="cg-wl__text">{text}</p>}\r
            {points.length > 0 && (\r
              <ul className="cg-wl__points">\r
                {points.map((p, i) => (\r
                  <li key={i}>{p}</li>\r
                ))}\r
              </ul>\r
            )}\r
          </div>\r
\r
          <div className="cg-wl__holder">\r
            <div className="cg-wl__ticket" data-state={state}>\r
              <div className="cg-wl__main">\r
                <div className="cg-wl__faces">\r
                  <form\r
                    className="cg-wl__face cg-wl__face--form"\r
                    onSubmit={submit}\r
                    noValidate\r
                    aria-busy={loading}\r
                    inert={done}\r
                  >\r
                    <p className="cg-wl__kicker">{stubLabel + ' · ' + ticketTitle}</p>\r
                    <p className="cg-wl__no" aria-hidden="true">\r
                      <span className="cg-wl__no-mark">No.</span>\r
                      <span className="cg-wl__blank" />\r
                    </p>\r
                    <label htmlFor={fieldId} className="cg-wl__label">\r
                      {label}\r
                    </label>\r
                    <div className="cg-wl__row">\r
                      <input\r
                        ref={fieldRef}\r
                        id={fieldId}\r
                        name="email"\r
                        type="email"\r
                        className="cg-wl__input"\r
                        autoComplete="email"\r
                        inputMode="email"\r
                        spellCheck={false}\r
                        placeholder={placeholder}\r
                        value={value}\r
                        readOnly={loading}\r
                        aria-invalid={invalid || undefined}\r
                        aria-describedby={msgId}\r
                        onChange={(e) => {\r
                          setValue(e.target.value);\r
                          if (invalid) setInvalid(false);\r
                          if (local === 'error') setLocal('idle');\r
                        }}\r
                      />\r
                      <button\r
                        type="submit"\r
                        className="cg-wl__button"\r
                        aria-disabled={loading || undefined}\r
                        data-busy={loading || undefined}\r
                      >\r
                        <span className="cg-wl__spin" aria-hidden="true" />\r
                        <span>{loading ? loadingLabel : state === 'error' ? retryLabel : buttonLabel}</span>\r
                      </button>\r
                    </div>\r
                    <p id={msgId} className="cg-wl__msg" data-problem={problem || undefined}>\r
                      {problem && (\r
                        <span className="cg-wl__bang" aria-hidden="true">\r
                          !\r
                        </span>\r
                      )}\r
                      <span>{message}</span>\r
                    </p>\r
                  </form>\r
\r
                  <div className="cg-wl__face cg-wl__face--done" inert={!done}>\r
                    <p className="cg-wl__kicker">{stubLabel + ' · ' + ticketTitle}</p>\r
                    <h2 ref={ticketHeadRef} tabIndex={-1} className="cg-wl__done-title">\r
                      {shownPos !== undefined ? 'Your place in line' : 'You are on the list'}\r
                    </h2>\r
                    {shownPos !== undefined && (\r
                      <p className="cg-wl__no cg-wl__no--big">\r
                        <span className="cg-wl__no-mark">No.</span>\r
                        <span className="cg-wl__digits">{format(shownPos)}</span>\r
                      </p>\r
                    )}\r
                    {shownEmail && (\r
                      <p className="cg-wl__for">\r
                        Reserved for <strong>{shownEmail}</strong>\r
                      </p>\r
                    )}\r
                    <p className="cg-wl__ticket-text">{shownPos !== undefined ? ticketText : noNumberText}</p>\r
                    {(isSample || !controlled) && (\r
                      <div className="cg-wl__after">\r
                        {isSample && <span className="cg-wl__sample">Sample number</span>}\r
                        {!controlled && (\r
                          <button type="button" className="cg-wl__again" onClick={reset}>\r
                            Use a different email\r
                          </button>\r
                        )}\r
                      </div>\r
                    )}\r
                  </div>\r
                </div>\r
                <span className="cg-wl__progress" aria-hidden="true" />\r
              </div>\r
              <div className="cg-wl__stub" aria-hidden="true">\r
                <span className="cg-wl__stub-label">{stubLabel}</span>\r
                <span className="cg-wl__stub-mark" />\r
              </div>\r
            </div>\r
          </div>\r
        </div>\r
      </div>\r
      <p className="cg-wl__sr" role="status" aria-live="polite">\r
        {announce}\r
      </p>\r
    </section>\r
  );\r
}\r
\r
`;export{e as default};