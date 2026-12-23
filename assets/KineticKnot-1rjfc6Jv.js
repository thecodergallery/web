var e=`import { useEffect, useRef } from 'react';

interface KineticKnotProps {
  color?: string;
  folds?: number;
  speed?: number;
  interactive?: boolean;
  className?: string;
}

// Rotate a trefoil in space, then project the circular fins perpendicular
// to its tangent. Each fin becomes an ellipse viewed from the camera.
function draw(ctx: CanvasRenderingContext2D, pitch: number, yaw: number, roll: number, count: number, color: string) {
  const { sin, cos, hypot, PI } = Math;
  const curve = (t: number) => {
    const x = 1.21 * (sin(t) + 2.32 * sin(2 * t));
    const y = cos(t) - 2.32 * cos(2 * t);
    const z = -1.14 * sin(3 * t);
    const a = x * cos(yaw) + z * sin(yaw);
    const b = z * cos(yaw) - x * sin(yaw);
    const c = y * cos(pitch) - b * sin(pitch);
    return { x: a * cos(roll) - c * sin(roll), y: a * sin(roll) + c * cos(roll), z: b * cos(pitch) + y * sin(pitch) };
  };
  const layers = Array.from({ length: count }, (_, i) => {
    const t = (i * PI * 2) / count;
    const p = curve(t);
    const q = curve(t + 0.0001);
    const dx = q.x - p.x,
      dy = q.y - p.y,
      dz = q.z - p.z;
    return {
      ...p,
      angle: Math.atan2(dy, dx) + PI / 2,
      ratio: Math.abs(dz) / hypot(dx, dy, dz),
      radius: 0.94 + 0.42 * cos(3 * t + 0.06),
    };
  }).sort((a, b) => a.z - b.z);

  const rgb = parseInt(color.replace(/^#/, '').replace(/^(\\w)(\\w)(\\w)$/, '$1$1$2$2$3$3'), 16);
  const red = rgb >> 16,
    green = (rgb >> 8) & 255,
    blue = rgb & 255;
  const { width, height } = ctx.canvas;
  ctx.resetTransform();
  ctx.clearRect(0, 0, width, height);
  const scale = Math.min(width / 9.7, height / 8.9);
  ctx.translate(width / 2, height / 2);
  ctx.scale(scale, -scale);
  const stops = [
    [0, 0.9],
    [0.03, 1.85],
    [0.085, 1.4],
    [0.19, 1.05],
    [0.29, 1.4],
    [0.49, 1.03],
    [0.67, 0.6],
    [0.86, 0.35],
    [0.97, 0.9],
    [1, 1.5],
  ];
  for (const { x, y, z, angle, ratio, radius } of layers) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    const light = -0.58 * cos(angle) + 0.8 * sin(angle);
    const shade = 0.73 + 0.27 * z;
    const g = ctx.createLinearGradient(-radius, 0, radius, 0);
    for (const [p, value] of stops) {
      const f = shade * (0.95 + (value! - 0.95) * (0.53 + 0.47 * Math.abs(light)));
      const glint = Math.max(f - 1, 0) * 166;
      g.addColorStop(light < 0 ? p! : 1 - p!, \`rgb(\${red * f + glint} \${green * f + glint} \${blue * f + glint})\`);
    }
    ctx.beginPath();
    ctx.ellipse(0, 0, radius, hypot(radius * ratio, 21 / count), 0, 0, PI * 2);
    ctx.fillStyle = g;
    ctx.fill();
    ctx.lineWidth = 0.034;
    ctx.strokeStyle = \`rgba(\${red * 0.26},\${green * 0.16},\${blue * 0.28},.85)\`;
    ctx.stroke();
    ctx.lineWidth = 0.012;
    ctx.strokeStyle = \`rgba(\${red * 0.5 + 114},\${green * 0.5 + 124},\${blue * 0.5 + 142},.91)\`;
    ctx.stroke();
    ctx.restore();
  }
}

export default function KineticKnot({
  color,
  folds = 216,
  speed = 1,
  interactive = true,
  className = '',
}: KineticKnotProps) {
  const ref = useRef<HTMLCanvasElement>(null);
  const pose = useRef({ pitch: 0.32, yaw: -0.09, time: 0 });
  useEffect(() => {
    const el = ref.current!;
    const ink = color ?? (getComputedStyle(el).getPropertyValue('--cg-accent').trim() || '#FF5A1F');
    const ctx = el.getContext('2d');
    if (!ctx) return;
    const state = pose.current;
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    let visible = false;
    let frame = 0;
    let last = 0;
    let pointer: { x: number; y: number; id: number } | null = null;
    const render = () => {
      const t = state.time;
      draw(
        ctx,
        state.pitch + 0.13 * Math.sin(t * 1.3),
        state.yaw + 0.19 * Math.sin(t),
        0.56 + 0.26 * Math.sin(t * 0.74),
        Math.max(32, Math.min(360, Math.round(folds))), ink);
    };
    const tick = (now: number) => {
      frame = 0;
      if (!visible || motion.matches || !speed || pointer) return;
      if (now - last >= 32) {
        state.time += Math.min(64, now - last) * speed * 0.00052;
        last = now;
        render();
      }
      frame = requestAnimationFrame(tick);
    };
    const start = () => {
      if (!frame && visible && !motion.matches && speed) frame = requestAnimationFrame(tick);
    };
    const resize = new ResizeObserver(() => {
      const ratio = Math.min(2, Math.max(1.5, devicePixelRatio), 1300 / Math.max(el.clientWidth, el.clientHeight, 1));
      el.width = Math.round(el.clientWidth * ratio);
      el.height = Math.round(el.clientHeight * ratio);
      render();
    });
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry!.isIntersecting;
      start();
    });
    resize.observe(el);
    observer.observe(el);
    motion.addEventListener('change', start);
    const down = (e: PointerEvent) => {
      if (!interactive || !e.isPrimary || e.button !== 0) return;
      el.setPointerCapture(e.pointerId);
      pointer = { x: e.clientX, y: e.clientY, id: e.pointerId };
    };
    const move = (e: PointerEvent) => {
      if (!pointer || pointer.id !== e.pointerId) return;
      state.yaw += (e.clientX - pointer.x) * 0.009;
      state.pitch += (e.clientY - pointer.y) * 0.009;
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      render();
    };
    const up = () => {
      pointer = null;
      start();
    };
    const key = (e: KeyboardEvent) => {
      if (!interactive || !['ArrowUp', 'ArrowDown', 'ArrowRight', 'ArrowLeft'].includes(e.key)) return;
      e.preventDefault();
      e.stopPropagation();
      state.yaw += e.key === 'ArrowRight' ? 0.14 : e.key === 'ArrowLeft' ? -0.14 : 0;
      state.pitch += e.key === 'ArrowDown' ? 0.14 : e.key === 'ArrowUp' ? -0.14 : 0;
      render();
    };
    el.addEventListener('pointerdown', down);
    el.addEventListener('pointermove', move);
    el.addEventListener('lostpointercapture', up);
    el.addEventListener('keydown', key);
    return () => {
      resize.disconnect();
      observer.disconnect();
      cancelAnimationFrame(frame);
      motion.removeEventListener('change', start);
      el.removeEventListener('pointerdown', down);
      el.removeEventListener('pointermove', move);
      el.removeEventListener('lostpointercapture', up);
      el.removeEventListener('keydown', key);
    };
  }, [folds, color, speed, interactive]);

  return (
    <canvas
      ref={ref}
      className={className}
      role="img"
      aria-label={interactive ? 'Trefoil knot. Drag or use the arrow keys to rotate.' : 'Trefoil knot'}
      tabIndex={interactive ? 0 : undefined}
      style={{ fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)',
        width: '100%',
        height: '100%',
        display: 'block',
        cursor: interactive ? 'grab' : undefined,
        touchAction: 'pan-y',
      }}
    />
  );
}
`;export{e as default};