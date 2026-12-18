import { useEffect, useId, useRef, useState, type CSSProperties, type FormEvent } from 'react';
import './WaitlistHero.css';

export interface WaitlistJoinResult {
  /** The visitor's place in line, from your backend. */
  position: number;
}

export type WaitlistStatus = 'idle' | 'loading' | 'error' | 'success';

/**
 * WaitlistHero — a full hero whose join form is printed on an admission
 * ticket blank. When the join succeeds the number prints into the blank and
 * the stub tears away. The number always comes from onJoin or the position
 * prop, never from the component.
 */
export interface WaitlistHeroProps {
  eyebrow?: string;
  title?: string;
  text?: string;
  /** Short promises listed under the text. */
  points?: string[];
  /** Visible label of the email field. */
  label?: string;
  placeholder?: string;
  buttonLabel?: string;
  loadingLabel?: string;
  retryLabel?: string;
  /** Quiet line under the field. */
  note?: string;
  invalidText?: string;
  errorText?: string;
  /** Called with the trimmed email. Resolve with { position } to print it; throw to show the error state. */
  onJoin?: (email: string) => Promise<WaitlistJoinResult | void> | WaitlistJoinResult | void;
  /** Controlled state. Omit to let the component manage it. */
  status?: WaitlistStatus;
  /** Controlled place in line, shown on the ticket. */
  position?: number;
  /** Email shown on the ticket when status is controlled. */
  email?: string;
  /** Only without onJoin: the sample number the demo prints (labelled as a sample). */
  samplePosition?: number;
  /** Only without onJoin: make the demo join succeed or fail. */
  sampleResult?: 'success' | 'error';
  ticketTitle?: string;
  ticketText?: string;
  /** Ticket text when no position came back. */
  noNumberText?: string;
  stubLabel?: string;
  /** Locale for the number, e.g. 'de-DE'. Fixed so server and browser agree. */
  locale?: string;
  /** Minimum height of the section, e.g. '100svh'. Content is centred vertically. */
  height?: string;
  theme?: 'dark' | 'light';
  accent?: string;
  decoration?: 'default' | 'none';
  mode?: 'tide' | 'orbit';
  secondary?: string;
  particles?: number;
  speed?: number;
  intensity?: number;
  response?: number;
  glow?: number;
  grain?: number;
  className?: string;
}

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function WaitlistHero({
  eyebrow = 'Sample waitlist',
  title = 'Get in early.',
  text = 'Reserve your place in the first release.',
  points = ['One email when your turn comes', 'No card needed to join', 'Leave the list with one click'],
  label = 'Email address',
  placeholder = 'you@example.com',
  buttonLabel = 'Join the waitlist',
  loadingLabel = 'Saving your place…',
  retryLabel = 'Try again',
  note = 'We only use it to tell you when you are in.',
  invalidText = 'Enter an email address like name@example.com.',
  errorText = 'We could not save your place. Check your connection and try again.',
  onJoin,
  status,
  position,
  email,
  samplePosition = 1284,
  sampleResult = 'success',
  ticketTitle = 'Early access',
  ticketText = 'Keep this number. We will email you when it comes up.',
  noNumberText = 'Your number will arrive by email.',
  stubLabel = 'Admit one',
  locale = 'en-US',
  height,
  theme = 'dark',
  accent = '#91fbe0',
  decoration = 'default',
  mode = 'tide',
  secondary = '#7174ff',
  particles = 3000,
  speed = 1,
  intensity = 1,
  response = 1,
  glow = 0.6,
  grain = 0.25,
  className = '',
}: WaitlistHeroProps) {
  const uid = useId();
  const titleId = uid + '-title';
  const fieldId = uid + '-email';
  const msgId = uid + '-msg';
  const [value, setValue] = useState('');
  const [local, setLocal] = useState<WaitlistStatus>('idle');
  const [localPos, setLocalPos] = useState<number | undefined>(undefined);
  const [joined, setJoined] = useState('');
  const [sample, setSample] = useState(false);
  const [invalid, setInvalid] = useState(false);
  const [announce, setAnnounce] = useState('');
  const busy = useRef(false);
  const mounted = useRef(false);
  const timer = useRef(0);
  const focusAfter = useRef<'ticket' | 'field' | null>(null);
  const fieldRef = useRef<HTMLInputElement>(null);
  const ticketHeadRef = useRef<HTMLHeadingElement>(null);

  const state: WaitlistStatus = status ?? local;
  const controlled = status !== undefined;
  const rawPos = position ?? localPos;
  const shownPos = rawPos !== undefined && Number.isFinite(rawPos) ? Math.max(0, Math.round(rawPos)) : undefined;
  const isSample = sample && position === undefined;
  const shownEmail = email ?? joined;
  const done = state === 'success';
  const loading = state === 'loading';

  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
      window.clearTimeout(timer.current);
    };
  }, []);

  // Move focus to what replaced the control the visitor used, so it is never lost.
  useEffect(() => {
    if (focusAfter.current === 'ticket' && done) ticketHeadRef.current?.focus();
    if (focusAfter.current === 'field' && !done) fieldRef.current?.focus();
    focusAfter.current = null;
  });

  const say = (msg: string) => setAnnounce((prev) => (prev === msg ? msg + ' ' : msg));
  const format = (n: number) => new Intl.NumberFormat(locale, { maximumFractionDigits: 0 }).format(n);

  const sampleJoin = () =>
    new Promise<WaitlistJoinResult>((resolve, reject) => {
      timer.current = window.setTimeout(() => {
        if (sampleResult === 'error') reject(new Error('Sample error'));
        else resolve({ position: samplePosition });
      }, 1100);
    });

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (busy.current || loading || done) return;
    const addr = value.trim();
    if (!EMAIL.test(addr)) {
      setInvalid(true);
      fieldRef.current?.focus();
      say(invalidText);
      return;
    }
    setInvalid(false);
    busy.current = true;
    setLocal('loading');
    say(loadingLabel);
    try {
      const res = onJoin ? await onJoin(addr) : await sampleJoin();
      if (!mounted.current) return;
      const n = res && typeof res.position === 'number' && Number.isFinite(res.position) ? res.position : undefined;
      setLocalPos(n);
      setSample(!onJoin);
      setJoined(addr);
      setLocal('success');
      focusAfter.current = 'ticket';
      say(
        n !== undefined
          ? 'You are on the list. Your number is ' + format(Math.max(0, Math.round(n))) + '.'
          : 'You are on the list. ' + noNumberText,
      );
    } catch {
      if (!mounted.current) return;
      setLocal('error');
      say(errorText);
    } finally {
      busy.current = false;
    }
  };

  const reset = () => {
    setLocal('idle');
    setLocalPos(undefined);
    setSample(false);
    setValue('');
    focusAfter.current = 'field';
    say('Ready for another email.');
  };

  const message = invalid ? invalidText : state === 'error' ? errorText : note;
  const problem = invalid || state === 'error';
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const dots = useRef<{ a: number; b: number; v: number; u: number }[]>([]);
  const glyph = done && shownPos !== undefined ? String(shownPos) : '';
  const targets = useRef<number[]>([]);
  useEffect(() => {
    const points: number[] = [];
    if (glyph) {
      const mask = document.createElement('canvas');
      mask.width = 90 * glyph.length;
      mask.height = 120;
      const c = mask.getContext('2d')!;
      c.font = '900 144px Arial';
      c.textAlign = 'center';
      c.fillText(glyph, mask.width / 2, 110);
      const data = c.getImageData(0, 0, mask.width, 120).data;
      for (let j = 0; j < data.length; j += 4) if (data[j + 3]! > 120) points.push(j / 4);
    }
    targets.current = points;
  }, [glyph]);

  useEffect(() => {
    const canvas = canvasRef.current,
      ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    let hover = false,
      visible = false,
      frame = 0,
      last = 0,
      time = 0,
      x = 0,
      y = 0,
      px = 0,
      py = 0;
    const host = canvas.parentElement!;
    const noise = document.createElement('canvas');
    noise.width = noise.height = 128;
    const nc = noise.getContext('2d')!;
    for (let j = 0; j < 6000; j++) {
      nc.fillStyle = j % 2 ? 'white' : 'black';
      nc.fillRect(Math.random() * 128, Math.random() * 128, 1, 1);
    }
    const pattern = ctx.createPattern(noise, 'repeat');
    const paint = (now: number) => {
      frame = 0;
      if (!visible) return;
      const still = motion.matches,
        dt = Math.min(2, (now - last) * 0.06);
      last = now;
      const w = canvas.clientWidth,
        h = canvas.clientHeight,
        d = Math.min(2, devicePixelRatio);
      if (w && h) {
        if (canvas.width !== Math.round(w * d) || canvas.height !== Math.round(h * d)) {
          canvas.width = Math.round(w * d);
          canvas.height = Math.round(h * d);
        }
        ctx.setTransform(d, 0, 0, d, 0, 0);
        ctx.clearRect(0, 0, w, h);
        ctx.save();
        time = still ? 0 : time + dt * 0.016 * speed;
        x = still ? 0 : x + (px - x) * 0.09 * dt;
        y = still ? 0 : y + (py - y) * 0.09 * dt;
        const tint = getComputedStyle(canvas).color;

        const count = Math.min(7000, particles),
          points = targets.current;
        const scale = Math.min((w * 0.85) / (90 * glyph.length), (h * 0.78) / 120);
        const light = theme === 'light';
        const haze = ctx.createRadialGradient(w * 0.5, h * 0.5, 0, w * 0.5, h * 0.5, w * 0.56);
        haze.addColorStop(0, secondary);
        haze.addColorStop(1, 'transparent');
        ctx.globalAlpha = decoration === 'none' ? 0 : glow * 0.52;
        ctx.fillStyle = haze;
        ctx.fillRect(0, 0, w, h);
        ctx.globalCompositeOperation = light ? 'source-over' : 'lighter';
        const radius = Math.min(w, h) * 0.38;
        for (let j = 0; j < count; j++) {
          const seed = (j * 0.61803398875) % 1,
            band = j % 7,
            t = (seed + time * 0.028) % 1,
            phase = t * 6.28 + band * 0.31 + time * 0.64;
          let a = t * w,
            b =
              h *
              (0.5 +
                intensity * (0.19 * Math.sin(phase) + 0.105 * Math.cos(phase * 2 + band * 0.22)) +
                0.14 * Math.sin(j * 77 + time) * Math.cos(phase) +
                0.12 * Math.sin(j * 13) * Math.sin(j * 59));
          if (mode === 'orbit') {
            a = w * (0.5 + 0.36 * Math.cos(phase) * (0.54 + seed));
            b = h * (0.5 + 0.26 * Math.sin(phase + seed) * intensity + 0.13 * Math.cos(j * 13));
          }
          if (points.length && j % 12) {
            const p = points[Math.floor(seed * points.length)]!,
              mw = 90 * glyph.length;
            a = w / 2 + ((p % mw) - mw / 2) * scale;
            b = h / 2 + (Math.floor(p / mw) - 60) * scale;
          }
          const dx = a - (x + 0.5) * w,
            dy = b - (y + 0.5) * h;
          const force =
            still || !hover ? 0 : response * 2.6 * Math.exp(-(dx * dx + dy * dy) / (radius * radius * 0.39));
          const dot = (dots.current[j] ??= { a, b, v: 0, u: 0 });
          const step = Math.min(1.4, dt * Math.sqrt(speed));
          dot.v = (dot.v + (a + force * dx - dot.a) * 0.035 * step) * Math.pow(0.77, step);
          dot.u = (dot.u + (b + force * dy - dot.b) * 0.035 * step) * Math.pow(0.77, step);
          dot.a = still ? a : dot.a + dot.v * step;
          dot.b = still ? b : dot.b + dot.u * step;
          if (!points.length && mode === 'tide' && Math.abs(dot.a - a) > w * 0.65) dot.a = a;
          ctx.globalAlpha = 0.45 + 0.5 * Math.abs(Math.sin(j * 9 + time));
          ctx.fillStyle = j % 3 ? secondary : tint;
          const size = (w < 600 ? 0.64 : 1) * (1.3 + 2.25 * Math.pow(Math.cos(j * 89), 8) + glow);
          ctx.beginPath();
          ctx.arc(dot.a, dot.b, size / 2, 0, 7);
          ctx.fill();
        }

        ctx.restore();
        if (pattern && grain) {
          ctx.globalAlpha = grain * 0.15;
          ctx.fillStyle = pattern;
          ctx.fillRect(0, 0, w, h);
          ctx.globalAlpha = 1;
        }
      }
      if (!still) wake();
    };
    function wake() {
      if (visible && !frame) frame = requestAnimationFrame(paint);
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = !!entry?.isIntersecting;
      wake();
    });
    observer.observe(canvas);
    const resize = new ResizeObserver(wake);
    resize.observe(canvas);
    function move(e: PointerEvent) {
      hover = true;
      const rect = canvas!.getBoundingClientRect();
      px = (e.clientX - rect.left) / rect.width - 0.5;
      py = (e.clientY - rect.top) / rect.height - 0.5;
    }
    function leave() {
      hover = false;
      px = py = 0;
    }
    host.addEventListener('pointermove', move);
    host.addEventListener('pointerleave', leave);
    motion.addEventListener('change', wake);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      resize.disconnect();
      host.removeEventListener('pointermove', move);
      host.removeEventListener('pointerleave', leave);
      motion.removeEventListener('change', wake);
    };
  }, [theme, accent, decoration, mode, secondary, particles, speed, intensity, response, glow, grain, glyph]);
  const vars = { '--wl-accent-prop': accent, minHeight: height } as CSSProperties;

  return (
    <section
      className={'cg-wl ' + className}
      data-theme={theme}
      data-decoration={decoration}
      style={vars}
      aria-labelledby={titleId}
    >
      <canvas aria-hidden="true" ref={canvasRef} className="cg-wl__art" />
      <div className="cg-wl__glow" aria-hidden="true" />
      <div className="cg-wl__inner">
        <div className="cg-wl__grid">
          <div className="cg-wl__copy">
            {eyebrow && <p className="cg-wl__eyebrow">{eyebrow}</p>}
            <h1 id={titleId} className="cg-wl__title">
              {title}
            </h1>
            {text && <p className="cg-wl__text">{text}</p>}
            {points.length > 0 && (
              <ul className="cg-wl__points">
                {points.map((p, i) => (
                  <li key={i}>{p}</li>
                ))}
              </ul>
            )}
          </div>

          <div className="cg-wl__holder">
            <div className="cg-wl__ticket" data-state={state}>
              <div className="cg-wl__main">
                <div className="cg-wl__faces">
                  <form
                    className="cg-wl__face cg-wl__face--form"
                    onSubmit={submit}
                    noValidate
                    aria-busy={loading}
                    inert={done}
                  >
                    <p className="cg-wl__kicker">{stubLabel + ' · ' + ticketTitle}</p>
                    <p className="cg-wl__no" aria-hidden="true">
                      <span className="cg-wl__no-mark">No.</span>
                      <span className="cg-wl__blank" />
                    </p>
                    <label htmlFor={fieldId} className="cg-wl__label">
                      {label}
                    </label>
                    <div className="cg-wl__row">
                      <input
                        ref={fieldRef}
                        id={fieldId}
                        name="email"
                        type="email"
                        className="cg-wl__input"
                        autoComplete="email"
                        inputMode="email"
                        spellCheck={false}
                        placeholder={placeholder}
                        value={value}
                        readOnly={loading}
                        aria-invalid={invalid || undefined}
                        aria-describedby={msgId}
                        onChange={(e) => {
                          setValue(e.target.value);
                          if (invalid) setInvalid(false);
                          if (local === 'error') setLocal('idle');
                        }}
                      />
                      <button
                        type="submit"
                        className="cg-wl__button"
                        aria-disabled={loading || undefined}
                        data-busy={loading || undefined}
                      >
                        <span className="cg-wl__spin" aria-hidden="true" />
                        <span>{loading ? loadingLabel : state === 'error' ? retryLabel : buttonLabel}</span>
                      </button>
                    </div>
                    <p id={msgId} className="cg-wl__msg" data-problem={problem || undefined}>
                      {problem && (
                        <span className="cg-wl__bang" aria-hidden="true">
                          !
                        </span>
                      )}
                      <span>{message}</span>
                    </p>
                  </form>

                  <div className="cg-wl__face cg-wl__face--done" inert={!done}>
                    <p className="cg-wl__kicker">{stubLabel + ' · ' + ticketTitle}</p>
                    <h2 ref={ticketHeadRef} tabIndex={-1} className="cg-wl__done-title">
                      {shownPos !== undefined ? 'Your place in line' : 'You are on the list'}
                    </h2>
                    {shownPos !== undefined && (
                      <p className="cg-wl__no cg-wl__no--big">
                        <span className="cg-wl__no-mark">No.</span>
                        <span className="cg-wl__digits">{format(shownPos)}</span>
                      </p>
                    )}
                    {shownEmail && (
                      <p className="cg-wl__for">
                        Reserved for <strong>{shownEmail}</strong>
                      </p>
                    )}
                    <p className="cg-wl__ticket-text">{shownPos !== undefined ? ticketText : noNumberText}</p>
                    {(isSample || !controlled) && (
                      <div className="cg-wl__after">
                        {isSample && <span className="cg-wl__sample">Sample number</span>}
                        {!controlled && (
                          <button type="button" className="cg-wl__again" onClick={reset}>
                            Use a different email
                          </button>
                        )}
                      </div>
                    )}
                  </div>
                </div>
                <span className="cg-wl__progress" aria-hidden="true" />
              </div>
              <div className="cg-wl__stub" aria-hidden="true">
                <span className="cg-wl__stub-label">{stubLabel}</span>
                <span className="cg-wl__stub-mark" />
              </div>
            </div>
          </div>
        </div>
      </div>
      <p className="cg-wl__sr" role="status" aria-live="polite">
        {announce}
      </p>
    </section>
  );
}

