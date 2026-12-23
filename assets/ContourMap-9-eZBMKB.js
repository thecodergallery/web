var e=`import { useSyncExternalStore, useEffect, useRef, type ReactNode } from 'react';

// marching squares: which cell edges (0 top, 1 right, 2 bottom, 3 left) each case joins
const CASES: [number, number][][] = [[], [[3, 2]], [[2, 1]], [[3, 1]], [[0, 1]], [[3, 0], [2, 1]], [[0, 2]], [[3, 0]], [[3, 0]], [[0, 2]], [[0, 1], [3, 2]], [[0, 1]], [[3, 1]], [[2, 1]], [[3, 2]], []];

/**
 * ContourMap — a topographic map that slowly shifts, drawn as contour
 * lines like a hiking map, with a bolder index line every few levels.
 * The cursor raises a hill under it. Canvas based, pauses off screen.
 * Uses the text colour by default. Tailwind CSS (v3 or v4). Zero dependencies.
 */
export interface ContourMapProps {
  /** Line colour. 'currentColor' follows your text colour. */
  color?: string;
  /** Number of contour lines. */
  levels?: number;
  /** Px per sample. Lower is smoother and heavier. */
  detail?: number;
  speed?: number;
  lineWidth?: number;
  /** Size of the cursor hill in px, 0 = off. */
  radius?: number;
  /** Every Nth line is drawn bolder, 0 = off. */
  indexEvery?: number;
  className?: string;
  children?: ReactNode;
}

export default function ContourMap({
  color = 'currentColor',
  levels = 14,
  detail = 12,
  speed = 1,
  lineWidth = 1,
  radius = 180,
  indexEvery = 5,
  className = '',
  children,
}: ContourMapProps) {
  const reduced = useSyncExternalStore(watchMotion, readMotion, () => true);
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const opts = useRef({ color, levels, detail, speed, lineWidth, radius, indexEvery });
  useEffect(() => {
    opts.current = { color, levels, detail, speed, lineWidth, radius, indexEvery };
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
    let field = new Float32Array(0);

    const draw = () => {
      const { color, levels, detail, speed, lineWidth, radius, indexEvery } = opts.current;
      const style = getComputedStyle(wrap);
      const ink = style.getPropertyValue('--cg-accent').trim() || (color === 'currentColor' ? style.color : color);
      const cell = Math.max(4, detail);
      const cols = Math.ceil(w / cell) + 1;
      const rows = Math.ceil(h / cell) + 1;
      if (field.length < cols * rows) field = new Float32Array(cols * rows);
      const s = t * speed;
      const sig = (radius / 2) ** 2 * 2;
      for (let j = 0; j < rows; j++) {
        for (let i = 0; i < cols; i++) {
          const x = i * cell;
          const y = j * cell;
          let v =
            0.5 +
            0.2 * Math.sin(x * 0.0058 + s * 0.13) * Math.cos(y * 0.0069 - s * 0.1) +
            0.15 * Math.sin((x * 0.6 - y) * 0.0047 + s * 0.08) +
            0.11 * Math.cos(Math.hypot(x - w * 0.3, y - h * 0.62) * 0.0085 - s * 0.16);
          if (radius > 0 && mouse.f > 0.001) {
            const dx = x - mouse.x;
            const dy = y - mouse.y;
            v += 0.3 * mouse.f * Math.exp(-(dx * dx + dy * dy) / sig);
          }
          field[j * cols + i] = v;
        }
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      ctx.strokeStyle = ink;
      ctx.lineJoin = 'round';
      ctx.lineCap = 'round';
      const n = Math.max(2, Math.round(levels));
      for (let l = 1; l < n; l++) {
        const th = 0.12 + (l / n) * 0.82;
        const bold = indexEvery > 0 && l % indexEvery === 0;
        ctx.globalAlpha = bold ? 0.85 : 0.38;
        ctx.lineWidth = bold ? lineWidth * 1.9 : lineWidth;
        ctx.beginPath();
        for (let j = 0; j < rows - 1; j++) {
          for (let i = 0; i < cols - 1; i++) {
            const a = field[j * cols + i]!;
            const b = field[j * cols + i + 1]!;
            const c = field[(j + 1) * cols + i + 1]!;
            const d = field[(j + 1) * cols + i]!;
            const k = (a > th ? 8 : 0) | (b > th ? 4 : 0) | (c > th ? 2 : 0) | (d > th ? 1 : 0);
            if (k === 0 || k === 15) continue;
            const x0 = i * cell;
            const y0 = j * cell;
            const edge = (e: number) => {
              if (e === 0) return [x0 + ((th - a) / (b - a)) * cell, y0];
              if (e === 1) return [x0 + cell, y0 + ((th - b) / (c - b)) * cell];
              if (e === 2) return [x0 + ((th - d) / (c - d)) * cell, y0 + cell];
              return [x0, y0 + ((th - a) / (d - a)) * cell];
            };
            for (const [e1, e2] of CASES[k]!) {
              const p = edge(e1);
              const q = edge(e2);
              ctx.moveTo(p[0]!, p[1]!);
              ctx.lineTo(q[0]!, q[1]!);
            }
          }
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
      mouse.f += ((mouse.on ? 1 : 0) - mouse.f) * 0.08;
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