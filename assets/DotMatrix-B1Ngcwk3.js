var e=`import { useSyncExternalStore, useEffect, useRef, type ReactNode } from 'react';

/**
 * DotMatrix — a halftone grid of dots. A slow wave breathes through it
 * and the dots swell and part around the cursor. Canvas based, pauses
 * off screen. Uses the text colour by default, so it fits light and dark
 * themes. Tailwind CSS (v3 or v4). Zero dependencies.
 */
export interface DotMatrixProps {
  /** Dot colour. 'currentColor' follows your text colour. */
  color?: string;
  /** Px between dots. */
  gap?: number;
  /** Resting dot radius in px. */
  dotSize?: number;
  /** Cursor reach in px, 0 = off. */
  radius?: number;
  wave?: boolean;
  speed?: number;
  className?: string;
  children?: ReactNode;
}

export default function DotMatrix({
  color = 'currentColor',
  gap = 22,
  dotSize = 1.4,
  radius = 150,
  wave = true,
  speed = 1,
  className = '',
  children,
}: DotMatrixProps) {
  const reduced = useSyncExternalStore(watchMotion, readMotion, () => true);
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const opts = useRef({ color, gap, dotSize, radius, wave, speed });
  useEffect(() => {
    opts.current = { color, gap, dotSize, radius, wave, speed };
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
    let raf = 0;
    let visible = true;
    let t = 0;
    let last = performance.now();

    const draw = () => {
      const { color, gap, dotSize, radius, wave, speed } = opts.current;
      const style = getComputedStyle(wrap);
      const ink = style.getPropertyValue('--cg-accent').trim() || (color === 'currentColor' ? style.color : color);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = ink;
      const cols = Math.ceil(w / gap) + 1;
      const rows = Math.ceil(h / gap) + 1;
      const ox = (w - (cols - 1) * gap) / 2;
      const oy = (h - (rows - 1) * gap) / 2;
      const cx = w / 2;
      const cy = h / 2;
      for (let j = 0; j < rows; j++) {
        for (let i = 0; i < cols; i++) {
          let x = ox + i * gap;
          let y = oy + j * gap;
          let a = 0.22;
          let r = dotSize;
          let face = 1;
          if (wave && !still) {
            const d = Math.hypot(x - cx, y - cy);
            const s = (Math.sin(d * 0.018 - t * 1.6 * speed) + 1) / 2;
            // a flip-dot: it turns edge-on halfway through, then shows its other face
            const k = Math.min(1, Math.max(0, (s - 0.42) * 6));
            face = Math.max(0.12, Math.abs(k * 2 - 1));
            a = k > 0.5 ? 0.62 : 0.16;
          }
          if (radius > 0 && mouse.f > 0.001) {
            const dx = x - mouse.x;
            const dy = y - mouse.y;
            const d = Math.hypot(dx, dy);
            if (d < radius) {
              const f = (1 - d / radius) ** 2 * mouse.f;
              a += f * 0.75;
              r += f * dotSize * 1.8;
              if (d > 0) {
                x += (dx / d) * f * 7;
                y += (dy / d) * f * 7;
              }
            }
          }
          ctx.globalAlpha = Math.min(1, a);
          ctx.beginPath();
          ctx.ellipse(x, y, r * face, r, 0, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.globalAlpha = 1;
    };

    const tick = (now: number) => {
      raf = 0;
      if (!visible) return;
      if (!still) t += Math.min(64, now - last) / 1000;
      last = now;
      // ease the cursor influence in and out
      mouse.f += ((mouse.on ? 1 : 0) - mouse.f) * 0.12;
      draw();
      if (!still || Math.abs(mouse.f - (mouse.on ? 1 : 0)) > 0.01) raf = requestAnimationFrame(tick);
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

    const onMove = (e: PointerEvent) => {
      if (reduced) return;
      const r = wrap.getBoundingClientRect();
      mouse.x = e.clientX - r.left;
      mouse.y = e.clientY - r.top;
      mouse.on = true;
      start();
    };
    const onLeave = () => {
      mouse.on = false;
      start();
    };
    wrap.addEventListener('pointermove', onMove);
    wrap.addEventListener('pointerleave', onLeave);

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
    };
  }, [reduced]);

  return (
    <div style={{ fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)' }} ref={wrapRef} className={\`relative isolate h-full w-full overflow-hidden \${className}\`}>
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