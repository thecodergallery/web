var e=`import { useSyncExternalStore, useEffect, useRef, type ReactNode } from 'react';

/**
 * TileTrail — a quiet grid that lights up tile by tile under the
 * cursor and fades back behind it, like a trail of mosaic pieces.
 * Fast moves fill every tile on the way, so the trail never breaks.
 * Canvas based, idle when nothing moves. Tailwind CSS (v3 or v4). Zero dependencies.
 */
export interface TileTrailProps {
  /** Tile colour. 'currentColor' follows your text colour. */
  color?: string;
  /** Px per tile. */
  cellSize?: number;
  /** Px between tiles. */
  gap?: number;
  /** Ms a tile takes to fade. */
  duration?: number;
  /** Tiles lit around the cursor. 1 = just the one under it. */
  brush?: number;
  /** Faint grid lines. */
  grid?: boolean;
  /** Anchor for links such as #pricing. */
  id?: string;
  className?: string;
  children?: ReactNode;
}

export default function TileTrail({
  color = 'currentColor',
  cellSize = 32,
  gap = 3,
  duration = 900,
  brush = 1,
  grid = true,
  id: anchor,
  className = '',
  children,
}: TileTrailProps) {
  const reduced = useSyncExternalStore(watchMotion, readMotion, () => true);
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const opts = useRef({ color, cellSize, gap, duration, brush, grid });
  const redraw = useRef<(() => void) | null>(null);
  useEffect(() => {
    opts.current = { color, cellSize, gap, duration, brush, grid };
  });

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!wrap || !canvas || !ctx) return;
    let w = 0;
    let h = 0;
    let dpr = 1;
    let raf = 0;
    const lit = new Map<string, number>(); // "i,j" -> time lit
    let lastPt: [number, number] | null = null;

    const draw = () => {
      const { color, cellSize, gap, duration, grid } = opts.current;
      const style = getComputedStyle(wrap);
      const ink = style.getPropertyValue('--cg-accent').trim() || (color === 'currentColor' ? style.color : color);
      const now = performance.now();
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = ink;
      ctx.strokeStyle = ink;
      if (grid) {
        ctx.globalAlpha = 0.07;
        ctx.lineWidth = 1;
        ctx.beginPath();
        for (let x = cellSize; x < w; x += cellSize) {
          ctx.moveTo(Math.round(x) + 0.5, 0);
          ctx.lineTo(Math.round(x) + 0.5, h);
        }
        for (let y = cellSize; y < h; y += cellSize) {
          ctx.moveTo(0, Math.round(y) + 0.5);
          ctx.lineTo(w, Math.round(y) + 0.5);
        }
        ctx.stroke();
      }
      for (const [key, t0] of lit) {
        const age = (now - t0) / duration;
        if (age >= 1) {
          lit.delete(key);
          continue;
        }
        const [i, j] = key.split(',').map(Number);
        const k = 1 - age;
        const inset = gap / 2 + age * cellSize * 0.18; // tiles shrink a little as they fade
        ctx.globalAlpha = k * k * 0.9;
        ctx.fillRect(i! * cellSize + inset, j! * cellSize + inset, cellSize - inset * 2, cellSize - inset * 2);
      }
      ctx.globalAlpha = 1;
    };

    const tick = () => {
      raf = 0;
      draw();
      if (lit.size) raf = requestAnimationFrame(tick);
    };
    const start = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };

    const light = (x: number, y: number) => {
      const { cellSize, brush } = opts.current;
      const ci = Math.floor(x / cellSize);
      const cj = Math.floor(y / cellSize);
      const r = Math.max(0, Math.round(brush) - 1);
      const now = performance.now();
      for (let dj = -r; dj <= r; dj++)
        for (let di = -r; di <= r; di++) {
          if (di * di + dj * dj > r * r + r) continue;
          lit.set(\`\${ci + di},\${cj + dj}\`, now);
        }
    };

    const onMove = (e: PointerEvent) => {
      if (reduced) return;
      const rect = wrap.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      // fill in every tile between this event and the last one
      if (lastPt) {
        const steps = Math.ceil(Math.hypot(x - lastPt[0], y - lastPt[1]) / (opts.current.cellSize / 2));
        for (let s = 1; s < steps; s++) light(lastPt[0] + ((x - lastPt[0]) * s) / steps, lastPt[1] + ((y - lastPt[1]) * s) / steps);
      }
      light(x, y);
      lastPt = [x, y];
      start();
    };
    const onLeave = () => {
      lastPt = null;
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
    wrap.addEventListener('pointermove', onMove);
    wrap.addEventListener('pointerleave', onLeave);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      redraw.current = null;
      wrap.removeEventListener('pointermove', onMove);
      wrap.removeEventListener('pointerleave', onLeave);
    };
  }, [reduced]);

  // redraw the grid when its look changes while idle
  useEffect(() => {
    const id = requestAnimationFrame(() => redraw.current?.());
    return () => cancelAnimationFrame(id);
  }, [color, cellSize, grid]);

  return (
    <div id={anchor} style={{ fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)' }} ref={wrapRef} className={\`relative isolate h-full w-full overflow-hidden \${className}\`}>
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