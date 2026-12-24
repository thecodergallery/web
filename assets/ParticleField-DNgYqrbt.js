var e=`import { useSyncExternalStore, useEffect, useRef, type ReactNode } from 'react';


/**
 * ParticleField — drifting particles that link up when close and
 * scatter away from the cursor. Canvas based. Tailwind CSS. Zero dependencies.
 */
export interface ParticleFieldProps {
  count?: number;
  color?: string;
  /** Px within which particles link up. */
  linkDistance?: number;
  speed?: number;
  /** Px around the cursor, 0 = no interaction. */
  mouseRadius?: number;
  className?: string;
  children?: ReactNode;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
}

export default function ParticleField({
  count = 90,
  color,
  linkDistance = 120,
  speed = 0.4,
  mouseRadius = 140,
  className = '',
  children,
}: ParticleFieldProps) {
  const reduced = useSyncExternalStore(watchMotion, readMotion, () => true);
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const opts = useRef({ color, linkDistance, speed, mouseRadius });
  useEffect(() => {
    opts.current = { color, linkDistance, speed, mouseRadius };
  });

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!wrap || !canvas || !ctx) return;
    let w = 0;
    let h = 0;
    let dpr = 1;
    let parts: Particle[] = [];
    const mouse = { x: -9999, y: -9999 };

    const seed = () => {
      // count is meant for a wide section; a small one gets fewer, so the web is no denser behind the text.
      parts = Array.from({ length: Math.max(12, Math.round(count * Math.min(1, (w * h) / 450000))) }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: Math.random() - 0.5,
        vy: Math.random() - 0.5,
        r: Math.random() * 1.6 + 0.6,
      }));
    };
    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = wrap.getBoundingClientRect();
      w = rect.width;
      h = rect.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      if (!parts.length) seed();
    };
    const ro = new ResizeObserver(() => {
      resize();
      if (reduced) tick();
    });
    ro.observe(wrap);
    resize();

    const onMove = (e: PointerEvent) => {
      const r = wrap.getBoundingClientRect();
      mouse.x = e.clientX - r.left;
      mouse.y = e.clientY - r.top;
    };
    const onLeave = () => {
      mouse.x = mouse.y = -9999;
    };
    window.addEventListener('pointermove', onMove);
    document.addEventListener('pointerleave', onLeave);

    let visible = true;
    let raf = 0;
    const io = new IntersectionObserver(([e]) => {
      visible = e!.isIntersecting;
      if (visible && !raf && !reduced) raf = requestAnimationFrame(tick);
    });
    io.observe(wrap);

    const tick = () => {
      raf = !reduced && visible ? requestAnimationFrame(tick) : 0;
      if (!visible && !reduced) return;
      const { color: chosen, linkDistance, speed, mouseRadius } = opts.current;
      const color = chosen ?? (getComputedStyle(wrap).getPropertyValue('--cg-accent').trim() || '#FF5A1F');
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = color;
      ctx.strokeStyle = color;

      if (!reduced) {
        for (const p of parts) {
          if (mouseRadius > 0) {
            const dx = p.x - mouse.x;
            const dy = p.y - mouse.y;
            const d = Math.hypot(dx, dy);
            if (d < mouseRadius && d > 0) {
              const f = (1 - d / mouseRadius) * 1.6;
              p.x += (dx / d) * f;
              p.y += (dy / d) * f;
            }
          }
          p.x += p.vx * speed;
          p.y += p.vy * speed;
          if (p.x < 0) p.x += w;
          if (p.x > w) p.x -= w;
          if (p.y < 0) p.y += h;
          if (p.y > h) p.y -= h;
        }
      }

      ctx.lineWidth = 1;
      for (let i = 0; i < parts.length; i++) {
        const a = parts[i]!;
        for (let j = i + 1; j < parts.length; j++) {
          const b = parts[j]!;
          const d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < linkDistance) {
            ctx.globalAlpha = (1 - d / linkDistance) * 0.35;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }
      ctx.globalAlpha = 0.9;
      for (const p of parts) {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    };
    const observer = reduced ? new MutationObserver(() => tick()) : null;
    if (observer) {
      for (let el: HTMLElement | null = wrap; el; el = el.parentElement) {
        observer.observe(el, { attributes: true, attributeFilter: ['class', 'style', 'data-theme'] });
      }
    }
    raf = requestAnimationFrame(tick);

    return () => {
      observer?.disconnect();
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerleave', onLeave);
    };
  }, [count, reduced]);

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