var e=`import { useEffect, useRef, type MouseEvent, type ReactNode } from 'react';


/**
 * ClickSpark — bursts of sparks wherever you click inside it.
 * Canvas based, only animates while sparks are alive. Tailwind CSS. Zero dependencies.
 */
export interface ClickSparkProps {
  children?: ReactNode;
  sparkColor?: string;
  /** Length of each spark line in px. */
  sparkSize?: number;
  /** How far sparks travel in px. */
  sparkRadius?: number;
  sparkCount?: number;
  /** Duration in ms. */
  duration?: number;
  /** Anchor for links such as #pricing. */
  id?: string;
  className?: string;
}

interface Spark {
  x: number;
  y: number;
  start: number;
  angle: number;
}

export default function ClickSpark({
  children,
  sparkColor,
  sparkSize = 12,
  sparkRadius = 22,
  sparkCount = 8,
  duration = 450,
  id,
  className = '',
}: ClickSparkProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const sparks = useRef<Spark[]>([]);
  const frame = useRef(0);
  const origin = useRef({ left: 0, top: 0, dpr: 1 });
  const opts = useRef({ sparkColor, sparkSize, sparkRadius, duration });
  useEffect(() => {
    opts.current = { sparkColor, sparkSize, sparkRadius, duration };
  });

  useEffect(() => () => cancelAnimationFrame(frame.current), []);

  // The canvas covers only the part of the wrapper that is on screen, so wrapping a long page stays cheap.
  const place = () => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas) return;
    const box = wrap.getBoundingClientRect();
    const left = Math.max(0, -box.left);
    const top = Math.max(0, -box.top);
    const width = Math.max(1, Math.min(box.right, window.innerWidth) - Math.max(0, box.left));
    const height = Math.max(1, Math.min(box.bottom, window.innerHeight) - Math.max(0, box.top));
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    origin.current = { left, top, dpr };
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    canvas.style.width = \`\${width}px\`;
    canvas.style.height = \`\${height}px\`;
    canvas.style.left = \`\${left}px\`;
    canvas.style.top = \`\${top}px\`;
  };

  const draw = (now: number) => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;
    const { left, top, dpr } = origin.current;
    const { sparkColor, sparkSize, sparkRadius, duration } = opts.current;

    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.setTransform(dpr, 0, 0, dpr, -left * dpr, -top * dpr);
    ctx.strokeStyle = sparkColor ?? (getComputedStyle(ctx.canvas).getPropertyValue('--cg-accent').trim() || '#FF5A1F');
    ctx.lineWidth = 2;
    ctx.lineCap = 'round';

    sparks.current = sparks.current.filter((s) => {
      const t = (now - s.start) / duration;
      if (t >= 1) return false;
      const eased = t * (2 - t); // ease-out
      const dist = eased * sparkRadius;
      const len = sparkSize * (1 - eased);
      const cos = Math.cos(s.angle);
      const sin = Math.sin(s.angle);
      ctx.globalAlpha = 1 - t * 0.6;
      ctx.beginPath();
      ctx.moveTo(s.x + dist * cos, s.y + dist * sin);
      ctx.lineTo(s.x + (dist + len) * cos, s.y + (dist + len) * sin);
      ctx.stroke();
      return true;
    });
    ctx.globalAlpha = 1;

    frame.current = sparks.current.length ? requestAnimationFrame(draw) : 0;
    // Nothing left to draw: give the memory back.
    if (!frame.current) {
      canvas.width = canvas.height = 0;
      canvas.style.width = canvas.style.height = '0px';
    }
  };

  const handleClick = (e: MouseEvent<HTMLDivElement>) => {
    const wrap = wrapRef.current;
    if (!wrap || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = wrap.getBoundingClientRect();
    // A click from the keyboard has no pointer position: spark from the middle of the control.
    const from = e.detail === 0 && e.target instanceof Element ? e.target.getBoundingClientRect() : null;
    const x = (from ? from.left + from.width / 2 : e.clientX) - rect.left;
    const y = (from ? from.top + from.height / 2 : e.clientY) - rect.top;
    place();
    const start = performance.now();
    for (let i = 0; i < sparkCount; i++) {
      sparks.current.push({ x, y, start, angle: (2 * Math.PI * i) / sparkCount });
    }
    if (!frame.current) frame.current = requestAnimationFrame(draw);
  };

  return (
    <div id={id} style={{ fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)' }} ref={wrapRef} onClick={handleClick} className={\`relative h-full w-full \${className}\`}>
      <canvas ref={canvasRef} className="pointer-events-none absolute left-0 top-0 z-10 h-0 w-0" aria-hidden="true" />
      {children}
    </div>
  );
}
`;export{e as default};