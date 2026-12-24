var e=`import { useEffect, useRef, type ReactNode } from 'react';

interface SilkCurrentProps {
  color?: string;
  highlight?: string;
  background?: string;
  speed?: number;
  spread?: number;
  children?: ReactNode;
  className?: string;
}

/** Two translucent ribbons of light. The crossing moves towards the pointer. */
export default function SilkCurrent({
  color,
  highlight,
  background,
  speed = 1,
  spread = 1,
  children,
  className = '',
}: SilkCurrentProps) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current!;
    const tokens = getComputedStyle(canvas);
    const accent = tokens.getPropertyValue('--cg-accent').trim();
    const inkColor = color ?? (accent || '#FF5A1F');
    const strand = highlight ?? (accent || '#FFC400');
    const cool = color || highlight ? '#A1BFFF' : accent || '#A1BFFF';
    const base = background ?? (tokens.getPropertyValue('--cg-bg').trim() || '#0B0B0C');
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    let width = 0,
      height = 0,
      time = 0,
      last = 0,
      frame = 0,
      target = 0,
      shift = 0;
    let visible = false;
    // Light adds up to white on a pale base, so there the ribbons are laid on like ink.
    let blend: GlobalCompositeOperation | '' = '';
    const draw = () => {
      ctx.globalCompositeOperation = 'source-over';
      ctx.globalAlpha = 1;
      ctx.fillStyle = base;
      ctx.fillRect(0, 0, width, height);
      if (!blend) {
        const [r = 0, g = 0, b = 0] = ctx.getImageData(0, 0, 1, 1).data;
        blend = r * 0.3 + g * 0.59 + b * 0.11 > 150 ? 'multiply' : 'lighter';
      }
      ctx.globalCompositeOperation = blend;
      const glow = ctx.createRadialGradient(width * 0.53, height * 0.5, 0, width * 0.53, height * 0.5, width * 0.64);
      glow.addColorStop(0, inkColor);
      glow.addColorStop(1, base);
      ctx.fillStyle = glow;
      ctx.globalAlpha = 0.38;
      ctx.fillRect(0, 0, width, height);
      const { sin, cos } = Math;
      const u = sin(time) * 0.15 + shift;
      const v = cos(time * 0.78) * 0.14;
      // Draw at a fixed number of steps so the folds scale with the canvas.
      for (const layer of [0, 1]) {
        const ink = ctx.createLinearGradient(0, 0, width, 0);
        ink.addColorStop(0, inkColor);
        ink.addColorStop(layer ? 0.72 : 0.32, layer ? strand : cool);
        ink.addColorStop(1, layer ? inkColor : strand);
        ctx.strokeStyle = ink;
        for (let i = 0; i < 144; i++) {
          const k = i / 144;
          const wave = k * spread;
          ctx.beginPath();
          if (layer) {
            ctx.moveTo(-0.05 * width, height * (0.24 + 0.54 * wave - u));
            ctx.bezierCurveTo(
              width * 0.36,
              height * (1.5 - wave + v),
              width * 0.58,
              height * (-0.3 + 0.94 * wave + u),
              1.05 * width,
              height * (0.76 - 0.55 * wave),
            );
          } else {
            ctx.moveTo(-0.05 * width, height * (1.1 - 0.55 * wave));
            ctx.bezierCurveTo(
              width * 0.28,
              height * (-0.4 + 1.36 * wave + u),
              width * 0.62,
              height * (1.37 - 0.72 * wave + v),
              1.05 * width,
              height * (-0.2 + wave * 0.62),
            );
          }
          ctx.lineWidth = i % 8 ? height * 0.023 : height * 0.004;
          ctx.globalAlpha = Math.pow(1 - k, 0.65) * (i % 8 ? 0.054 : 0.34);
          ctx.stroke();
        }
      }
    };
    const tick = (now: number) => {
      frame = 0;
      if (!visible || motion.matches || speed === 0) return;
      if (now - last >= 32) {
        time += Math.min(now - last, 64) * speed * 0.00085;
        last = now;
        shift += (target - shift) * 0.1;
        draw();
      }
      frame = requestAnimationFrame(tick);
    };
    const start = () => {
      if (!frame) frame = requestAnimationFrame(tick);
    };
    const move = (event: PointerEvent) => {
      const box = canvas.getBoundingClientRect();
      target = (event.clientY - box.top) / box.height - 0.5;
    };
    const leave = () => {
      target = 0;
    };
    const resize = new ResizeObserver(() => {
      const ratio = Math.min(2, devicePixelRatio, 1152 / Math.max(1, canvas.clientWidth));
      width = canvas.width = Math.round(canvas.clientWidth * ratio);
      height = canvas.height = Math.round(canvas.clientHeight * ratio);
      if (width && height) draw();
    });
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry!.isIntersecting;
      if (visible) start();
    });
    const wrap = canvas.parentElement!;
    resize.observe(canvas);
    observer.observe(canvas);
    motion.addEventListener('change', start);
    wrap.addEventListener('pointermove', move);
    wrap.addEventListener('pointerleave', leave);
    return () => {
      resize.disconnect();
      observer.disconnect();
      cancelAnimationFrame(frame);
      motion.removeEventListener('change', start);
      wrap.removeEventListener('pointermove', move);
      wrap.removeEventListener('pointerleave', leave);
    };
  }, [color, highlight, background, speed, spread]);

  return (
    <div
      className={className}
      style={{ fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)', height: '100%', width: '100%', position: 'relative', isolation: 'isolate', background: background ?? 'var(--cg-bg, #0B0B0C)' }}
    >
      <canvas
        ref={ref}
        aria-hidden
        style={{ position: 'absolute', inset: 0, height: '100%', width: '100%', zIndex: -1 }}
      />
      {children}
    </div>
  );
}
`;export{e as default};