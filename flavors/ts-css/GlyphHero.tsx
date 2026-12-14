import { useEffect, useRef, useState, type CSSProperties, type FormEvent } from 'react';
import './GlyphHero.css';

/**
 * GlyphHero — a full hero section over a living field of ASCII glyphs.
 * The field drifts in slow waves, fades out behind the headline so the
 * text stays clear, brightens under the cursor and ripples on click.
 * Comes with an email signup. Canvas based, pauses off screen. Dark or
 * light theme, flat colours. Zero dependencies.
 */
export interface GlyphHeroProps {
  /** Small pill above the headline. */
  eyebrow?: string;
  title?: string;
  text?: string;
  /** Email field placeholder. */
  placeholder?: string;
  buttonLabel?: string;
  /** Shown after someone signs up. */
  successText?: string;
  /** Small print under the form. */
  note?: string;
  /** Called with the email. May return a Promise. */
  onSubmit?: ((email: string) => void | Promise<unknown>) | null;
  /** Glyphs from light to dense. */
  chars?: string;
  /** Px per glyph. */
  cellSize?: number;
  speed?: number;
  /** Colour theme. Both use flat colours. */
  theme?: 'dark' | 'light';
  /** Accent colour for dots, highlights and buttons. */
  accent?: string;
  /** Minimum height of the section. */
  height?: string;
  className?: string;
}

export default function GlyphHero({
  eyebrow = 'Private beta',
  title = 'Software that feels alive.',
  text = 'We are building a calmer way to make things for the web. Leave your email and get in before everyone else.',
  placeholder = 'you@company.com',
  buttonLabel = 'Join the list',
  successText = "You're on the list. We'll be in touch soon.",
  note = 'Join 2,400 builders. No spam, ever.',
  onSubmit = null, // (email) => void, or a Promise
  chars = ' .:-=+*#%@', // light to dense
  cellSize = 14, // px per glyph
  speed = 1,
  theme = 'dark', // 'dark' | 'light'
  accent = '#B3C7A6',
  height = '100svh', // min height of the section
  className = '',
}: GlyphHeroProps) {
  const wrapRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const opts = useRef({ chars, cellSize, speed });
  const redraw = useRef<(() => void) | null>(null);
  opts.current = { chars, cellSize, speed };
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!wrap || !canvas || !ctx) return;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let w = 0;
    let h = 0;
    let dpr = 1;
    const mouse = { x: -9999, y: -9999, on: false, f: 0 };
    const waves: { x: number; y: number; t: number }[] = []; // click ripples
    let raf = 0;
    let visible = true;
    let t = 0;
    let last = performance.now();

    const draw = () => {
      const { chars, cellSize, speed } = opts.current;
      const set = chars.length ? chars : ' .';
      const cell = Math.max(8, cellSize);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = getComputedStyle(wrap).getPropertyValue('--gh-glyph').trim() || '#ece8df';
      ctx.font = `${Math.round(cell * 0.92)}px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      const cols = Math.ceil(w / cell);
      const rows = Math.ceil(h / cell);
      const ox = (w - cols * cell) / 2 + cell / 2;
      const oy = (h - rows * cell) / 2 + cell / 2;
      const s = t * speed;
      // the quiet oval behind the headline
      const rx = Math.max(160, w * 0.36);
      const ry = Math.max(150, h * 0.3);
      for (let i = waves.length - 1; i >= 0; i--) if (t - waves[i].t > 2.4) waves.splice(i, 1);
      for (let j = 0; j < rows; j++) {
        for (let i = 0; i < cols; i++) {
          const x = ox + i * cell;
          const y = oy + j * cell;
          let v =
            0.5 +
            0.22 * Math.sin(x * 0.011 + s * 0.6) * Math.cos(y * 0.013 - s * 0.45) +
            0.18 * Math.sin((x + y) * 0.006 - s * 0.8) +
            0.1 * Math.sin(Math.hypot(x - w * 0.75, y - h * 0.25) * 0.02 - s * 1.2);
          v = v * 0.75 - 0.08;
          const e = Math.hypot((x - w / 2) / rx, (y - h / 2) / ry);
          v *= 0.1 + 0.9 * Math.min(1, Math.max(0, (e - 0.55) / 0.7));
          if (mouse.f > 0.001) {
            const d = Math.hypot(x - mouse.x, y - mouse.y);
            if (d < 150) v += (1 - d / 150) ** 2 * 0.75 * mouse.f;
          }
          for (const r of waves) {
            const age = t - r.t;
            const d = Math.hypot(x - r.x, y - r.y) - age * 440;
            v += Math.exp(-(d * d) / 700) * (1 - age / 2.4) * 0.85;
          }
          if (v <= 0.03) continue;
          const ch = set[Math.min(set.length - 1, Math.floor(Math.min(1, v) * set.length))];
          if (ch === ' ') continue;
          ctx.globalAlpha = Math.min(1, 0.18 + v * 0.7);
          ctx.fillText(ch, x, y);
        }
      }
      ctx.globalAlpha = 1;
    };

    const tick = (now: number) => {
      raf = 0;
      if (!visible) return;
      const dt = Math.min(64, now - last) / 1000;
      last = now;
      if (!still || waves.length) t += dt;
      mouse.f += ((mouse.on ? 1 : 0) - mouse.f) * 0.12;
      draw();
      if (!still || waves.length || Math.abs(mouse.f - (mouse.on ? 1 : 0)) > 0.01) raf = requestAnimationFrame(tick);
    };
    const start = () => {
      if (!raf && visible) {
        last = performance.now();
        raf = requestAnimationFrame(tick);
      }
    };
    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = wrap.getBoundingClientRect();
      w = rect.width;
      h = rect.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      draw();
    };
    const ro = new ResizeObserver(resize);
    ro.observe(wrap);
    resize();
    redraw.current = draw;

    const local = (e: PointerEvent): [number, number] => {
      const r = wrap.getBoundingClientRect();
      return [e.clientX - r.left, e.clientY - r.top];
    };
    const onMove = (e: PointerEvent) => {
      [mouse.x, mouse.y] = local(e);
      mouse.on = true;
      start();
    };
    const onLeave = () => {
      mouse.on = false;
      start();
    };
    const onDown = (e: PointerEvent) => {
      if ((e.target as Element).closest('input, button, a')) return;
      const [x, y] = local(e);
      waves.push({ x, y, t });
      if (waves.length > 6) waves.shift();
      start();
    };
    wrap.addEventListener('pointermove', onMove);
    wrap.addEventListener('pointerleave', onLeave);
    wrap.addEventListener('pointerdown', onDown);
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible) start();
    });
    io.observe(wrap);
    start();

    return () => {
      cancelAnimationFrame(raf);
      redraw.current = null;
      ro.disconnect();
      io.disconnect();
      wrap.removeEventListener('pointermove', onMove);
      wrap.removeEventListener('pointerleave', onLeave);
      wrap.removeEventListener('pointerdown', onDown);
    };
  }, []);

  // redraw at once when the theme changes the glyph colour
  useEffect(() => {
    redraw.current?.();
  }, [theme, accent]);

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!email.trim()) return;
    await onSubmit?.(email.trim());
    setSent(true);
  };

  return (
    <section
      ref={wrapRef}
      className={`glyph-hero ${className}`}
      data-theme={theme}
      style={{ '--gh-accent': accent, '--gh-h': height } as CSSProperties}
    >
      <canvas ref={canvasRef} className="glyph-hero__canvas" aria-hidden="true" />
      <div className="glyph-hero__inner">
        {eyebrow && (
          <span className="glyph-hero__eyebrow">
            <i className="glyph-hero__dot" aria-hidden="true" />
            {eyebrow}
          </span>
        )}
        <h1 className="glyph-hero__title">{title}</h1>
        {text && <p className="glyph-hero__text">{text}</p>}
        {sent ? (
          <p className="glyph-hero__done" role="status">
            <span className="glyph-hero__tick" aria-hidden="true">
              ✓
            </span>
            {successText}
          </p>
        ) : (
          <form className="glyph-hero__form" onSubmit={submit}>
            <input
              className="glyph-hero__input"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={placeholder}
              aria-label="Email address"
              autoComplete="email"
            />
            <button className="glyph-hero__btn" type="submit">
              {buttonLabel}
            </button>
          </form>
        )}
        {note && !sent && <p className="glyph-hero__note">{note}</p>}
      </div>
    </section>
  );
}
