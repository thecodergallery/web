var e=`import { useSyncExternalStore, useEffect, useRef, useState, type CSSProperties, type FormEvent } from 'react';

// Keys, drums, latches and the other moving parts.
const mech = \`@container (max-width: 480px) {
  [data-gh-form] > input {
    flex: none !important;
    height: 46px !important;
  }
}
/* Pause button for content that moves by itself. */
[data-cg-pause][data-cg-pause] {
  display: inline-grid;
  place-items: center;
  flex: none;
  box-sizing: border-box;
  width: 32px;
  height: 32px;
  margin: 0;
  padding: 0;
  border: 1px solid color-mix(in srgb, currentColor 34%, transparent);
  border-radius: 10px;
  background: transparent;
  color: inherit;
  cursor: pointer;
}
[data-cg-pause] svg {
  width: 12px;
  height: 12px;
  fill: currentColor;
}
[data-cg-pause][data-cg-pause]:focus-visible {
  outline: 2px solid var(--cg-focus, currentColor);
  outline-offset: 2px;
}
@media (prefers-reduced-motion: reduce) {
  [data-cg-pause][data-cg-pause] {
    display: none;
  }
}
/* Mechanical parts (docs/DESIGN_SYSTEM.md). */
[data-mech='glyph-hero'] {
  --m-a: var(--gh-accent);
  --m-on: var(--cg-on-accent, oklch(from var(--m-a) clamp(0, (0.64 - l) * 1000, 1) 0 0));
  --m-ground: var(--cg-bg, #0b0b0c);
  --m-face: var(--cg-card, #232328);
  --m-ink: var(--cg-card-fg, var(--cg-fg, #f4f4f5));
  --m-rim: var(--cg-border, #3a3a41);
  --m-edge: color-mix(in oklab, var(--m-face), #000 74%);
  --m-well: color-mix(in oklab, var(--m-ground), #000 40%);
  --m-snap: cubic-bezier(0.3, 1.5, 0.5, 1);
}
[data-mech='glyph-hero'][data-theme='light'] {
  --m-ground: var(--cg-bg, #f0f0ef);
  --m-face: var(--cg-card, #ffffff);
  --m-ink: var(--cg-card-fg, var(--cg-fg, #101011));
  --m-rim: var(--cg-border, #cfcfce);
  --m-edge: color-mix(in oklab, var(--m-face), #000 30%);
  --m-well: color-mix(in oklab, var(--m-ground), #000 7%);
}
/* Well: sunk into the surface. */
[data-mech] [data-m~='well'] {
  background-color: var(--m-well);
  box-shadow: inset 0 2px 5px rgb(0 0 0 / 0.28);
}
/* Lamp: a round light in a ring. */
[data-mech] [data-m~='lamp'] {
  border-radius: 50%;
  box-shadow: 0 0 0 3px color-mix(in oklab, currentColor, transparent 74%);
}
/* Flap: turns over into place, one after another. */
[data-mech] [data-m~='flap'] {
  transform-origin: top;
  backface-visibility: hidden;
  animation: m-flap 0.5s var(--m-snap) backwards;
}
[data-mech] [data-m~='flap']:nth-child(2) {
  animation-delay: 0.06s;
}
[data-mech] [data-m~='flap']:nth-child(3) {
  animation-delay: 0.12s;
}
[data-mech] [data-m~='flap']:nth-child(4) {
  animation-delay: 0.18s;
}
[data-mech] [data-m~='flap']:nth-child(5) {
  animation-delay: 0.24s;
}
[data-mech] [data-m~='flap']:nth-child(n + 6) {
  animation-delay: 0.3s;
}
@keyframes m-flap {
  from {
    transform: perspective(800px) rotateX(-90deg);
  }
}
@media (prefers-reduced-motion: reduce) {
  [data-mech] [data-m],
  [data-mech] [data-m]::before,
  [data-drum-wheel] {
    animation: none !important;
    transition: none !important;
  }
}\`;

const STYLES = \`[data-glyph-hero]{--gh-bg:var(--cg-bg, #0b0b0c);--gh-fg:var(--cg-fg, #f4f4f5);--gh-muted:var(--cg-muted, #a3a3ab);--gh-line:var(--cg-border, #2f2f35);--gh-field:var(--cg-card, #1b1b1f);--gh-glyph:var(--gh-accent)}
[data-glyph-hero][data-theme=light]{--gh-bg:var(--cg-bg, #f0f0ef);--gh-fg:var(--cg-fg, #101011);--gh-muted:var(--cg-muted, #57575c);--gh-line:var(--cg-border, #d2d2d1);--gh-field:var(--cg-card, #fff);--gh-glyph:var(--cg-ink, #101011)}
@container (max-width:479px){[data-gh-form]{flex-direction:column;border-radius:22px}[data-gh-form] input{height:46px}}
[data-gh-done]{animation:glyph-hero-in .4s ease both}
@keyframes glyph-hero-in{from{opacity:0;transform:translateY(6px)}}
@media (prefers-reduced-motion:reduce){[data-gh-done]{animation:none}}
[data-glyph-hero][data-theme='light'] {--gh-glyph: #B40065; background-image: var(--cg-decoration, radial-gradient(ellipse at center,#fff9f8,transparent 70%));}
[data-glyph-hero] h1 {font-family: Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif; font-weight: 500; letter-spacing: -.065em;}\`;

/**
 * GlyphHero — a full hero section over a living field of ASCII glyphs.
 * The field drifts in slow waves, fades out behind the headline so the
 * text stays clear, brightens under the cursor and ripples on click.
 * Comes with an email signup. Canvas based, pauses off screen. Dark or
 * light theme. Tailwind CSS (v3 or v4). Zero dependencies.
 */
export interface GlyphHeroProps {
  /** Shows the pause button. Keep it on, or offer your own: people must be able to stop motion that runs by itself. */
  showPause?: boolean;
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
  /** Colour theme. */
  theme?: 'dark' | 'light';
  /** Accent colour for dots, highlights and buttons. */
  decoration?: 'default' | 'none';
  accent?: string;
  /** Minimum height of the section. */
  height?: string;
  /** Anchor for links such as #pricing. */
  id?: string;
  className?: string;
}

/** Stops and restarts the motion. Hidden when the visitor asks for less motion. */
function PauseButton({ held, onToggle, style = {} }: { held: boolean; onToggle: () => void; style?: CSSProperties }) {
  return (
    <button type="button" data-cg-pause="" aria-label={held ? 'Play animation' : 'Pause animation'} style={style} onClick={onToggle}>
      <svg viewBox="0 0 12 12" aria-hidden="true">
        <path d={held ? 'M3 1l8 5-8 5z' : 'M2 1h3v10H2zM7 1h3v10H7z'} />
      </svg>
    </button>
  );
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
  chars = ' .:-+*#%@', // light to dense
  cellSize = 14, // px per glyph
  speed = 1,
  theme = 'dark', // 'dark' | 'light'
  decoration = 'none',
  accent = '#FF5A1F',
  height = '100svh', // min height of the section
  id,
  className = '',
  showPause = true,
}: GlyphHeroProps) {
  const reduced = useSyncExternalStore(watchMotion, readMotion, () => true);
  const wrapRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const opts = useRef({ chars, cellSize, speed });
  const redraw = useRef<(() => void) | null>(null);
  useEffect(() => {
    opts.current = { chars, cellSize, speed };
  });
  const [email, setEmail] = useState('');
  const [held, setHeld] = useState(false);
  const hold = useRef(false);
  const wake = useRef<(() => void) | null>(null);
  useEffect(() => {
    hold.current = held;
    if (!held) wake.current?.();
  }, [held]);
  const [sent, setSent] = useState(false);
  // The form is replaced by this message, so the keyboard position moves here instead of getting lost.
  const doneRef = useRef<HTMLParagraphElement>(null);
  useEffect(() => {
    if (sent && (!document.activeElement || document.activeElement === document.body)) doneRef.current?.focus({ preventScroll: true });
  }, [sent]);

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!wrap || !canvas || !ctx) return;
    const still = reduced;

    // smooth 3D value noise, so the field drifts like smoke instead of stripes
    const perm = new Uint8Array(256);
    for (let i = 0; i < 256; i++) perm[i] = i;
    for (let i = 255, seed = 7; i > 0; i--) {
      seed = (seed * 16807) % 2147483647;
      const j = seed % (i + 1);
      [perm[i], perm[j]] = [perm[j]!, perm[i]!];
    }
    const hash = (x: number, y: number, z: number) => perm[(perm[(perm[x & 255]! + y) & 255]! + z) & 255]! / 255;
    const ease = (v: number) => v * v * (3 - 2 * v);
    const mix = (a: number, b: number, v: number) => a + (b - a) * v;
    const noise = (x: number, y: number, z: number) => {
      const xi = Math.floor(x);
      const yi = Math.floor(y);
      const zi = Math.floor(z);
      const u = ease(x - xi);
      const v = ease(y - yi);
      const q = ease(z - zi);
      const a = mix(mix(hash(xi, yi, zi), hash(xi + 1, yi, zi), u), mix(hash(xi, yi + 1, zi), hash(xi + 1, yi + 1, zi), u), v);
      const b = mix(
        mix(hash(xi, yi, zi + 1), hash(xi + 1, yi, zi + 1), u),
        mix(hash(xi, yi + 1, zi + 1), hash(xi + 1, yi + 1, zi + 1), u),
        v,
      );
      return mix(a, b, q);
    };
    const smooth = (a: number, b: number, v: number) => {
      const k = Math.min(1, Math.max(0, (v - a) / (b - a)));
      return k * k * (3 - 2 * k);
    };

    let w = 0;
    let h = 0;
    let dpr = 1;
    let colour = '#f4f4f5';
    // every glyph is drawn once into a strip, then copied: far faster than text per cell
    const atlas = document.createElement('canvas');
    const actx = atlas.getContext('2d');
    if (!actx) return;
    let atlasKey = '';
    let px = 0;
    const mouse = { x: 0, y: 0, sx: 0, sy: 0, on: false, f: 0 };
    const waves: { x: number; y: number; t: number }[] = []; // click ripples
    let raf = 0;
    let visible = true;
    let t = 0;
    let last = 0;

    const readColour = () => {
      colour = getComputedStyle(wrap).getPropertyValue('--gh-glyph').trim() || '#f4f4f5';
    };

    const draw = () => {
      if (!w || !h) return;
      const { chars, cellSize, speed } = opts.current;
      const set = chars.length > 1 ? chars : ' .';
      const cell = Math.max(8, cellSize);
      px = Math.max(1, Math.round(cell * dpr));
      const key = \`\${set}|\${px}|\${colour}\`;
      if (key !== atlasKey) {
        atlasKey = key;
        atlas.width = px * set.length;
        atlas.height = px;
        actx.clearRect(0, 0, atlas.width, atlas.height);
        actx.fillStyle = colour;
        actx.font = \`\${Math.round(px * 0.9)}px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace\`;
        actx.textAlign = 'center';
        actx.textBaseline = 'middle';
        for (let i = 0; i < set.length; i++) actx.fillText(set[i]!, i * px + px / 2, px / 2 + px * 0.04);
      }

      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const cols = Math.ceil(w / cell) + 1;
      const rows = Math.ceil(h / cell) + 1;
      const ox = (w - (cols - 1) * cell) / 2;
      const oy = (h - (rows - 1) * cell) / 2;
      const s = t * speed;
      const cx = w / 2;
      const cy = h / 2;
      const rx = Math.max(150, w * 0.34);
      const ry = Math.max(150, h * 0.3);
      const top = set.length - 1;
      for (let i = waves.length - 1; i >= 0; i--) if (t - waves[i]!.t > 2.2) waves.splice(i, 1);

      for (let j = 0; j < rows; j++) {
        const y = oy + j * cell;
        for (let i = 0; i < cols; i++) {
          const x = ox + i * cell;
          let v = 0.64 * noise(x * 0.0058, y * 0.0058, s * 0.16) + 0.36 * noise(x * 0.015 + 31, y * 0.015, s * 0.3);
          v = smooth(0.34, 0.86, v);
          // keep the middle quiet so the headline always reads
          const e = Math.hypot((x - cx) / rx, (y - cy) / ry);
          v *= 0.05 + 0.95 * smooth(0.62, 1.3, e);
          if (mouse.f > 0.002) {
            const d = Math.hypot(x - mouse.sx, y - mouse.sy);
            if (d < 170) v += smooth(170, 0, d) * 0.7 * mouse.f;
          }
          for (const r of waves) {
            const age = t - r.t;
            const d = Math.hypot(x - r.x, y - r.y) - age * 420;
            if (d > -60 && d < 60) v += Math.exp(-(d * d) / 650) * (1 - age / 2.2) * 0.8;
          }
          if (v < 0.04) continue;
          const k = Math.min(top, Math.round(Math.min(1, v) * top));
          if (k === 0 || set[k] === ' ') continue;
          ctx.globalAlpha = Math.min(0.92, 0.16 + v * 0.66);
          ctx.drawImage(atlas, k * px, 0, px, px, Math.round((x - cell / 2) * dpr), Math.round((y - cell / 2) * dpr), px, px);
        }
      }
      ctx.globalAlpha = 1;
    };

    const tick = (now: number) => {
      raf = 0;
      if (!visible) return;
      const dt = Math.min(50, now - (last || now)) / 1000;
      last = now;
      const calm = still || hold.current;
      if (!calm || waves.length) t += dt;
      const k = 1 - Math.exp(-dt * 12);
      mouse.f += ((mouse.on ? 1 : 0) - mouse.f) * k;
      mouse.sx += (mouse.x - mouse.sx) * Math.min(1, k * 1.6);
      mouse.sy += (mouse.y - mouse.sy) * Math.min(1, k * 1.6);
      draw();
      const settling = Math.abs(mouse.f - (mouse.on ? 1 : 0)) > 0.01 || Math.hypot(mouse.x - mouse.sx, mouse.y - mouse.sy) > 0.5;
      if (!calm || waves.length || settling) raf = requestAnimationFrame(tick);
    };
    const start = () => {
      if (!raf && visible) {
        last = 0;
        raf = requestAnimationFrame(tick);
      }
    };
    wake.current = start;
    const resize = () => {
      const rect = wrap.getBoundingClientRect();
      const nd = Math.min(window.devicePixelRatio || 1, 2);
      const cw = Math.round(rect.width * nd);
      const ch = Math.round(rect.height * nd);
      w = rect.width;
      h = rect.height;
      dpr = nd;
      // only touch the canvas when its size really changed: resetting it clears it
      if (canvas.width !== cw || canvas.height !== ch) {
        canvas.width = cw;
        canvas.height = ch;
      }
      draw();
    };
    readColour();
    const ro = new ResizeObserver(resize);
    ro.observe(wrap);
    resize();
    redraw.current = () => {
      readColour();
      draw();
    };

    const local = (e: PointerEvent): [number, number] => {
      const r = wrap.getBoundingClientRect();
      return [e.clientX - r.left, e.clientY - r.top] as [number, number];
    };
    const onMove = (e: PointerEvent) => {
      if (reduced) return;
      if (e.pointerType === 'touch') return;
      [mouse.x, mouse.y] = local(e);
      if (!mouse.on && mouse.f < 0.05) {
        mouse.sx = mouse.x;
        mouse.sy = mouse.y;
      }
      mouse.on = true;
      start();
    };
    const onLeave = () => {
      mouse.on = false;
      start();
    };
    const onDown = (e: PointerEvent) => {
      if (still || (e.target as Element).closest('input, button, a, label')) return;
      const [x, y] = local(e);
      waves.push({ x, y, t });
      if (waves.length > 5) waves.shift();
      start();
    };
    wrap.addEventListener('pointermove', onMove);
    wrap.addEventListener('pointerleave', onLeave);
    wrap.addEventListener('pointerdown', onDown);
    const io = new IntersectionObserver(([e]) => {
      visible = e!.isIntersecting;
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
  }, [reduced]);

  // redraw at once when the theme or accent changes the glyph colour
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
    <section id={id} data-mech="glyph-hero"
      ref={wrapRef}
      data-glyph-hero="" className={\`relative isolate flex min-h-[var(--gh-h,100svh)] items-center overflow-hidden bg-[var(--gh-bg)] text-[color:var(--gh-fg)] [container-type:inline-size] \${className}\`}
      data-theme={theme}
      style={{ position: 'relative', fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)', '--cg-decoration': decoration === 'none' ? 'none' : undefined, '--gh-accent': \`var(--cg-accent, \${accent})\`, '--gh-h': height } as CSSProperties}
    >
      <style>{STYLES}</style>
      <canvas ref={canvasRef} className="pointer-events-none absolute inset-0 -z-10 h-full w-full" aria-hidden="true" />
      <div className="mx-auto flex w-full max-w-[860px] flex-col items-center px-[clamp(20px,6cqi,48px)] py-[clamp(64px,10cqi,128px)] text-center">
        {eyebrow && (
          <span data-m="tag" className="inline-flex items-center gap-2.5 rounded-[10px] border border-[color:var(--gh-line)] bg-[var(--gh-bg)] py-1.5 pl-2.5 pr-3.5 text-[13px] leading-[1.4] text-[color:var(--gh-muted)]">
            <i data-m="lamp" className="h-2 w-2 rounded-full bg-[var(--gh-accent)]" aria-hidden="true" />
            {eyebrow}
          </span>
        )}
        <h1 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif))' }} className="mb-0 mt-[26px] text-[clamp(2.75rem,8.4cqi,6rem)] font-semibold leading-[0.96] tracking-[-0.045em] [text-wrap:balance]">{title}</h1>
        {text && <p className="mb-0 mt-6 max-w-[32em] text-[clamp(1rem,1.7cqi,1.1875rem)] leading-[1.55] text-[color:var(--gh-muted)] [text-wrap:balance]">{text}</p>}
        {sent ? (
          <p data-m="flap" data-gh-done className="mb-0 mt-9 inline-flex items-center gap-3 rounded-[10px] bg-[var(--gh-field)] px-[22px] py-3.5 text-[15px]" ref={doneRef} tabIndex={-1} style={{ outline: 'none' }} role="status">
            <span className="grid h-6 w-6 place-items-center rounded-full bg-[var(--gh-accent)] text-[13px] text-[color:var(--cg-on-accent,oklch(from_var(--gh-accent)_clamp(0,(0.64_-_l)_*_1000,1)_0_0))]" aria-hidden="true">
              ✓
            </span>
            {successText}
          </p>
        ) : (
          <form data-m="pane" data-gh-form className="mt-9 flex w-full max-w-[460px] gap-1.5 rounded-[10px] border border-[color:var(--gh-line)] bg-[var(--gh-field)] p-1.5 transition-colors duration-200 focus-within:outline-2 focus-within:outline-solid focus-within:outline-offset-2 focus-within:outline-[color:var(--cg-focus,var(--gh-fg))]" onSubmit={submit}>
            <input data-m="well" style={{ fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)' }}
              className="min-w-0 flex-1 border-0 bg-transparent px-4 text-[15px] text-[color:inherit] [outline:2px_solid_transparent] placeholder:text-[color:var(--gh-muted)]"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={placeholder}
              aria-label="Email address"
              autoComplete="email"
            />
            <button data-m="main" style={{ fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)' }} className="h-[46px] flex-none cursor-pointer rounded-[10px] border-0 px-[22px] text-[15px] font-medium transition-colors focus-visible:transition-none duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--cg-focus,var(--gh-fg))] bg-[var(--gh-accent)] text-[color:var(--cg-on-accent,oklch(from_var(--gh-accent)_clamp(0,(0.64_-_l)_*_1000,1)_0_0))] border-transparent shadow-[0_4px_0_color-mix(in_oklab,var(--gh-accent),#000_48%)] hover:bg-[color-mix(in_oklab,var(--gh-accent),#fff_10%)] active:shadow-[0_1px_0_color-mix(in_oklab,var(--gh-accent),#000_48%)] active:[translate:0_3px]" type="submit">
              {buttonLabel}
            </button>
          </form>
        )}
        {note && !sent && <p className="mb-0 mt-4 text-[13px] text-[color:var(--gh-muted)]">{note}</p>}
      </div>
      {showPause && <PauseButton held={held} onToggle={() => setHeld((h) => !h)} style={{ position: 'absolute', right: 20, bottom: 16, zIndex: 2 }} />}
    <style>{mech}</style></section>
  );
}

const motionQuery = '(prefers-reduced-motion: reduce)';
const readMotion = () => window.matchMedia(motionQuery).matches;
function watchMotion(update: () => void) {
  const media = window.matchMedia(motionQuery);
  media.addEventListener('change', update);
  return () => media.removeEventListener('change', update);
}
`;export{e as default};