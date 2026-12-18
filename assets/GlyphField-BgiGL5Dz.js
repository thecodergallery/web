var e=`import { useSyncExternalStore, useEffect, useRef, type ReactNode } from 'react';

/**
 * GlyphField — a living field of ASCII glyphs. Slow interference waves
 * set how dense each character is, the cursor brightens the field around
 * it and a click sends a ripple through it. Canvas based, pauses off
 * screen. Uses the text colour by default. Tailwind CSS (v3 or v4). Zero dependencies.
 */
export interface GlyphFieldProps {
  /** Glyph colour. 'currentColor' follows your text colour. */
  color?: string;
  /** Characters from light to dense. */
  chars?: string;
  /** Px per glyph. */
  cellSize?: number;
  speed?: number;
  /** Cursor reach in px, 0 = off. */
  radius?: number;
  /** Click to send a ripple. */
  ripple?: boolean;
  className?: string;
  children?: ReactNode;
}

export default function GlyphField({
  color = 'currentColor',
  chars = ' .:-=+*#%@',
  cellSize = 14,
  speed = 1,
  radius = 140,
  ripple = true,
  className = '',
  children,
}: GlyphFieldProps) {
  const reduced = useSyncExternalStore(watchMotion, readMotion, () => true);
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const opts = useRef({ color, chars, cellSize, speed, radius, ripple });
  useEffect(() => {
    opts.current = { color, chars, cellSize, speed, radius, ripple };
  });

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!wrap || !canvas || !ctx) return;
    const still = reduced;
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
      const { color, chars, cellSize, speed, radius } = opts.current;
      const set = chars.length ? chars : ' .';
      const style = getComputedStyle(wrap);
      const ink = style.getPropertyValue('--cg-accent').trim() || (color === 'currentColor' ? style.color : color);
      const cell = Math.max(6, cellSize);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = ink;
      ctx.font = \`\${Math.round(cell * 0.92)}px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace\`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      const cols = Math.ceil(w / cell);
      const rows = Math.ceil(h / cell);
      const ox = (w - cols * cell) / 2 + cell / 2;
      const oy = (h - rows * cell) / 2 + cell / 2;
      const s = t * speed;
      for (let i = waves.length - 1; i >= 0; i--) if (t - waves[i]!.t > 2.2) waves.splice(i, 1);
      for (let j = 0; j < rows; j++) {
        for (let i = 0; i < cols; i++) {
          const x = ox + i * cell;
          const y = oy + j * cell;
          // three slow waves crossing each other
          let v =
            0.5 +
            0.22 * Math.sin(x * 0.011 + s * 0.6) * Math.cos(y * 0.013 - s * 0.45) +
            0.18 * Math.sin((x + y) * 0.006 - s * 0.8) +
            0.1 * Math.sin(Math.hypot(x - w * 0.7, y - h * 0.3) * 0.02 - s * 1.2);
          v = v * 0.75 - 0.08;
          if (radius > 0 && mouse.f > 0.001) {
            const d = Math.hypot(x - mouse.x, y - mouse.y);
            if (d < radius) v += (1 - d / radius) ** 2 * 0.85 * mouse.f;
          }
          for (const r of waves) {
            const age = t - r.t;
            const ring = age * 420;
            const d = Math.hypot(x - r.x, y - r.y) - ring;
            v += Math.exp(-(d * d) / 700) * (1 - age / 2.2) * 0.9;
          }
          if (v <= 0.02) continue;
          const k = Math.min(set.length - 1, Math.floor(Math.min(1, v) * set.length));
          const ch = set[k]!;
          if (ch === ' ') continue;
          ctx.globalAlpha = Math.min(1, 0.2 + v * 0.8);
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
      if (!still) t += dt;
      else if (waves.length) t += dt; // ripples are user driven, so they still play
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

    const local = (e: PointerEvent) => {
      const r = wrap.getBoundingClientRect();
      return [e.clientX - r.left, e.clientY - r.top] as [number, number];
    };
    const onMove = (e: PointerEvent) => {
      if (reduced) return;
      [mouse.x, mouse.y] = local(e);
      mouse.on = true;
      start();
    };
    const onLeave = () => {
      mouse.on = false;
      start();
    };
    const onDown = (e: PointerEvent) => {
      if (!opts.current.ripple) return;
      const [x, y] = local(e);
      waves.push({ x, y, t });
      if (waves.length > 6) waves.shift();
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
      ro.disconnect();
      io.disconnect();
      wrap.removeEventListener('pointermove', onMove);
      wrap.removeEventListener('pointerleave', onLeave);
      wrap.removeEventListener('pointerdown', onDown);
    };
  }, [reduced]);

  return (
    <div style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} ref={wrapRef} className={\`relative isolate h-full w-full overflow-hidden \${className}\`}>
      <canvas ref={canvasRef} className="pointer-events-none absolute inset-0 -z-10 h-full w-full" aria-hidden="true" />
      {children && <div className="relative h-full">{children}</div>}
    </div>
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