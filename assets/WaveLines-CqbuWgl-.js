var e=`import { useSyncExternalStore, useEffect, useRef, type ReactNode } from 'react';

/**
 * WaveLines — layered contour lines that roll like a slow sea and bend
 * away from the cursor. Canvas based, pauses off screen. Uses the text
 * colour by default, so it fits light and dark themes. Tailwind CSS (v3 or v4). Zero dependencies.
 */
export interface WaveLinesProps {
  /** Line colour. 'currentColor' follows your text colour. */
  color?: string;
  lines?: number;
  /** Height of the swell in px. */
  amplitude?: number;
  speed?: number;
  lineWidth?: number;
  /** Cursor reach in px, 0 = off. */
  radius?: number;
  className?: string;
  children?: ReactNode;
}

export default function WaveLines({
  color,
  lines = 22,
  amplitude = 18,
  speed = 1,
  lineWidth = 1,
  radius = 160,
  className = '',
  children,
}: WaveLinesProps) {
  const reduced = useSyncExternalStore(watchMotion, readMotion, () => true);
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const opts = useRef({ color, lines, amplitude, speed, lineWidth, radius });
  useEffect(() => {
    opts.current = { color, lines, amplitude, speed, lineWidth, radius };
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
      const { color, lines, amplitude, speed, lineWidth, radius } = opts.current;
      const style = getComputedStyle(wrap);
      const ink = color === 'currentColor' ? style.color : (color ?? (style.getPropertyValue('--cg-accent').trim() || style.color));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      ctx.strokeStyle = ink;
      ctx.lineWidth = lineWidth;
      ctx.lineJoin = 'round';
      const step = 8;
      const time = t * speed;
      for (let i = 0; i < lines; i++) {
        const base = ((i + 0.5) / lines) * h;
        const k = i / Math.max(1, lines - 1);
        // lines near the middle are a little brighter
        ctx.globalAlpha = 0.18 + 0.42 * (1 - Math.abs(k - 0.5) * 2);
        ctx.beginPath();
        for (let x = -step; x <= w + step; x += step) {
          let y =
            base +
            Math.sin(x * 0.006 + time * 0.9 + i * 0.35) * amplitude +
            Math.sin(x * 0.013 - time * 0.6 + i * 0.6) * amplitude * 0.45;
          if (radius > 0 && mouse.f > 0.001) {
            const dx = x - mouse.x;
            const dy = y - mouse.y;
            const d = Math.hypot(dx, dy);
            if (d < radius) {
              const f = (1 - d / radius) ** 2 * mouse.f;
              y += Math.tanh(dy / 24) * f * radius * 0.35; // smooth push up or down, no seam
            }
          }
          if (x === -step) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
    };

    const tick = (now: number) => {
      raf = 0;
      if (!visible) return;
      if (!still) t += Math.min(64, now - last) / 1000;
      last = now;
      const target = mouse.on ? 1 : 0;
      mouse.f += (target - mouse.f) * 0.1;
      draw();
      if (!still || Math.abs(mouse.f - target) > 0.01) raf = requestAnimationFrame(tick);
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