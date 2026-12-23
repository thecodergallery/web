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
  sparkColor = '#FF5A1F',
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
  const opts = useRef({ sparkColor, sparkSize, sparkRadius, duration });
  useEffect(() => {
    opts.current = { sparkColor, sparkSize, sparkRadius, duration };
  });

  // keep the canvas the same size as the wrapper (sharp on retina)
  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas) return;
    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      const { width, height } = wrap.getBoundingClientRect();
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = \`\${width}px\`;
      canvas.style.height = \`\${height}px\`;
    };
    const ro = new ResizeObserver(resize);
    ro.observe(wrap);
    resize();
    return () => {
      ro.disconnect();
      cancelAnimationFrame(frame.current);
    };
  }, []);

  const draw = (now: number) => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;
    const dpr = window.devicePixelRatio || 1;
    const { sparkColor, sparkSize, sparkRadius, duration } = opts.current;

    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.strokeStyle = getComputedStyle(ctx.canvas).getPropertyValue('--cg-accent').trim() || sparkColor;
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
  };

  const handleClick = (e: MouseEvent<HTMLDivElement>) => {
    const wrap = wrapRef.current;
    if (!wrap) return;
    const rect = wrap.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const start = performance.now();
    for (let i = 0; i < sparkCount; i++) {
      sparks.current.push({ x, y, start, angle: (2 * Math.PI * i) / sparkCount });
    }
    if (!frame.current) frame.current = requestAnimationFrame(draw);
  };

  return (
    <div id={id} style={{ fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)' }} ref={wrapRef} onClick={handleClick} className={\`relative h-full w-full \${className}\`}>
      <canvas ref={canvasRef} className="pointer-events-none absolute inset-0 z-10" aria-hidden="true" />
      {children}
    </div>
  );
}
`;export{e as default};