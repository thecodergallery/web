var e=`import { useState, useSyncExternalStore, useEffect, useRef, type CSSProperties } from 'react';
import './ContourCTA.css';

// marching squares: which cell edges (0 top, 1 right, 2 bottom, 3 left) each case joins
const CASES: [number, number][][] = [[], [[3, 2]], [[2, 1]], [[3, 1]], [[0, 1]], [[3, 0], [2, 1]], [[0, 2]], [[3, 0]], [[3, 0]], [[0, 2]], [[0, 1], [3, 2]], [[0, 1]], [[3, 1]], [[2, 1]], [[3, 2]], []];

/**
 * ContourCTA — a full-width call-to-action banner over a slowly shifting
 * topographic map. Big heading and text on one side, buttons on the
 * other; stacks on phones. The cursor raises a hill in the map. Canvas
 * based, pauses off screen. Dark or light theme, flat colours. Zero
 * dependencies.
 */
export interface ContourCTAProps {
  /** Shows the pause button. Keep it on, or offer your own: people must be able to stop motion that runs by itself. */
  showPause?: boolean;
  /** Small label above the heading. */
  eyebrow?: string;
  title?: string;
  text?: string;
  /** Main button text. Empty hides it. */
  primaryLabel?: string;
  primaryHref?: string;
  /** Second button text. Empty hides it. */
  secondaryLabel?: string;
  secondaryHref?: string;
  /** Number of contour lines. */
  levels?: number;
  /** How fast the map shifts. 0 stops it. */
  speed?: number;
  /** Dark: an accent card with ink lines. Light: an ink card with accent lines. */
  theme?: 'dark' | 'light';
  /** Card colour (dark) or line colour (light). */
  accent?: string;
  /** Anchor for links such as #pricing. */
  id?: string;
  className?: string;
}

/** Stops and restarts the motion. Hidden when the visitor asks for less motion. */
function PauseButton({ held, onToggle, style = {} }: { held: boolean; onToggle: () => void; style?: CSSProperties }) {
  return (
    <button type="button" data-cg-pause="" aria-label={held ? 'Play animation' : 'Pause animation'} style={style} onClick={onToggle}>
      <svg viewBox="0 0 12 12" aria-hidden="true">
        <path d={held ? 'M3 1l8 5-8 5z' : 'M2 1h3v10H2zM7 1h3v10H7z'} />
      </svg>
    </button>
  );
}

export default function ContourCTA({
  eyebrow = 'Get started',
  title = 'Ready when you are.',
  text = 'Set up in an afternoon, not a quarter. Your first project is on us.',
  primaryLabel = 'Start building',
  primaryHref = '#',
  secondaryLabel = 'Talk to sales',
  secondaryHref = '#',
  levels = 14, // number of contour lines
  speed = 1,
  theme = 'dark', // 'dark' | 'light'
  accent = '#FF5A1F',
  id,
  className = '',
  showPause = true,
}: ContourCTAProps) {
  const reduced = useSyncExternalStore(watchMotion, readMotion, () => true);
  const [held, setHeld] = useState(false);
  const hold = useRef(false);
  const wake = useRef<(() => void) | null>(null);
  useEffect(() => {
    hold.current = held;
    if (!held) wake.current?.();
  }, [held]);
  const cardRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const opts = useRef({ levels, speed });
  const redraw = useRef<(() => void) | null>(null);
  useEffect(() => {
    opts.current = { levels, speed };
  });

  useEffect(() => {
    const card = cardRef.current;
    // a shared --cg-card colour replaces the card colour, so the text and lines follow the shared foreground instead
    card?.toggleAttribute('data-cc-shared', !!card && getComputedStyle(card).getPropertyValue('--cg-card').trim() !== '');
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!card || !canvas || !ctx) return;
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
      const { levels, speed } = opts.current;
      const ink = getComputedStyle(card).getPropertyValue('--cc-lines').trim() || '#101011';
      const cell = 12;
      const cols = Math.ceil(w / cell) + 1;
      const rows = Math.ceil(h / cell) + 1;
      if (field.length < cols * rows) field = new Float32Array(cols * rows);
      const s = t * speed;
      for (let j = 0; j < rows; j++) {
        for (let i = 0; i < cols; i++) {
          const x = i * cell;
          const y = j * cell;
          let v =
            0.5 +
            0.2 * Math.sin(x * 0.0058 + s * 0.13) * Math.cos(y * 0.0069 - s * 0.1) +
            0.15 * Math.sin((x * 0.6 - y) * 0.0047 + s * 0.08) +
            0.11 * Math.cos(Math.hypot(x - w * 0.78, y - h * 0.4) * 0.0085 - s * 0.16);
          if (mouse.f > 0.001) {
            const dx = x - mouse.x;
            const dy = y - mouse.y;
            v += 0.3 * mouse.f * Math.exp(-(dx * dx + dy * dy) / 16200);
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
        const bold = l % 5 === 0;
        ctx.globalAlpha = bold ? 0.5 : 0.24;
        ctx.lineWidth = bold ? 1.8 : 1;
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
            const edge = (e: number): [number, number] => {
              if (e === 0) return [x0 + ((th - a) / (b - a)) * cell, y0];
              if (e === 1) return [x0 + cell, y0 + ((th - b) / (c - b)) * cell];
              if (e === 2) return [x0 + ((th - d) / (c - d)) * cell, y0 + cell];
              return [x0, y0 + ((th - a) / (d - a)) * cell];
            };
            for (const [e1, e2] of CASES[k]!) {
              const p = edge(e1);
              const q = edge(e2);
              ctx.moveTo(p[0], p[1]);
              ctx.lineTo(q[0], q[1]);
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
      const calm = still || hold.current;
      if (!calm) t += Math.min(64, now - last) / 1000;
      last = now;
      mouse.f += ((mouse.on ? 1 : 0) - mouse.f) * 0.08;
      draw();
      if (!calm || Math.abs(mouse.f - (mouse.on ? 1 : 0)) > 0.01) raf = requestAnimationFrame(tick);
    };
    const start = () => {
      if (!raf && visible) {
        last = performance.now();
        raf = requestAnimationFrame(tick);
      }
    };
    wake.current = start;
    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = card.getBoundingClientRect();
      w = rect.width;
      h = rect.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      draw();
    };
    const ro = new ResizeObserver(resize);
    ro.observe(card);
    resize();
    redraw.current = draw;

    const onMove = (e: PointerEvent) => {
      if (reduced) return;
      const r = card.getBoundingClientRect();
      mouse.x = e.clientX - r.left;
      mouse.y = e.clientY - r.top;
      mouse.on = true;
      start();
    };
    const onLeave = () => {
      mouse.on = false;
      start();
    };
    card.addEventListener('pointermove', onMove);
    card.addEventListener('pointerleave', onLeave);
    const io = new IntersectionObserver(([e]) => {
      visible = e!.isIntersecting;
      if (visible) start();
    });
    io.observe(card);
    start();

    return () => {
      cancelAnimationFrame(raf);
      redraw.current = null;
      ro.disconnect();
      io.disconnect();
      card.removeEventListener('pointermove', onMove);
      card.removeEventListener('pointerleave', onLeave);
    };
  }, [reduced]);

  // redraw at once when the theme changes the line colour
  useEffect(() => {
    redraw.current?.();
  }, [theme, accent]);

  return (
    <section id={id} data-mech="contour-cta" className={\`contour-cta \${className}\`} data-theme={theme} style={{ fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)', '--cc-accent': \`var(--cg-accent, \${accent})\` } as CSSProperties}>
      <div data-m="pane" ref={cardRef} className="contour-cta__card">
        <canvas ref={canvasRef} className="contour-cta__canvas" aria-hidden="true" />
        {showPause && <PauseButton held={held} onToggle={() => setHeld((h) => !h)} style={{ position: 'absolute', right: 16, top: 16, zIndex: 2 }} />}
        <div className="contour-cta__copy">
          {eyebrow && <span style={{ fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)' }} className="contour-cta__eyebrow">{eyebrow}</span>}
          <h2 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif))' }} className="contour-cta__title">{title}</h2>
          {text && <p className="contour-cta__text">{text}</p>}
        </div>
        <div className="contour-cta__actions">
          {primaryLabel && (
            <a data-m="main" className="contour-cta__btn contour-cta__btn--primary" href={primaryHref}>
              {primaryLabel}
              <span className="contour-cta__arrow" aria-hidden="true">
                →
              </span>
            </a>
          )}
          {secondaryLabel && (
            <a data-m="plain" className="contour-cta__btn contour-cta__btn--ghost" href={secondaryHref}>
              {secondaryLabel}
            </a>
          )}
        </div>
      </div>
    </section>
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