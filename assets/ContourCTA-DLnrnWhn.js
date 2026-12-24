var e=`import { useState, useSyncExternalStore, useEffect, useRef, type CSSProperties } from 'react';

// Keys, drums, latches and the other moving parts.
const mech = \`/* Pause button for content that moves by itself. */
[data-cg-pause][data-cg-pause] {
  display: inline-grid;
  place-items: center;
  flex: none;
  box-sizing: border-box;
  width: 32px;
  height: 32px;
  margin: 0;
  padding: 0;
  border: 1px solid color-mix(in srgb, currentColor 34%, transparent);
  border-radius: 10px;
  background: transparent;
  color: inherit;
  cursor: pointer;
}
[data-cg-pause] svg {
  width: 12px;
  height: 12px;
  fill: currentColor;
}
[data-cg-pause][data-cg-pause]:focus-visible {
  outline: 2px solid var(--cg-focus, currentColor);
  outline-offset: 2px;
}
@media (prefers-reduced-motion: reduce) {
  [data-cg-pause][data-cg-pause] {
    display: none;
  }
}
/* Mechanical parts (docs/DESIGN_SYSTEM.md). */
[data-mech='contour-cta'] {
  --m-a: var(--cc-accent);
  --m-on: var(--cg-on-accent, oklch(from var(--m-a) clamp(0, (0.64 - l) * 1000, 1) 0 0));
  --m-ground: var(--cg-bg, #0b0b0c);
  --m-face: var(--cg-card, #232328);
  --m-ink: var(--cg-card-fg, var(--cg-fg, #f4f4f5));
  --m-rim: var(--cg-border, #3a3a41);
  --m-edge: color-mix(in oklab, var(--m-face), #000 74%);
  --m-well: color-mix(in oklab, var(--m-ground), #000 40%);
  --m-snap: cubic-bezier(0.3, 1.5, 0.5, 1);
}
[data-mech='contour-cta'][data-theme='light'] {
  --m-ground: var(--cg-bg, #f0f0ef);
  --m-face: var(--cg-card, #ffffff);
  --m-ink: var(--cg-card-fg, var(--cg-fg, #101011));
  --m-rim: var(--cg-border, #cfcfce);
  --m-edge: color-mix(in oklab, var(--m-face), #000 30%);
  --m-well: color-mix(in oklab, var(--m-ground), #000 7%);
}
@media (prefers-reduced-motion: reduce) {
  [data-mech] [data-m],
  [data-mech] [data-m]::before,
  [data-drum-wheel] {
    animation: none !important;
    transition: none !important;
  }
}\`;

// marching squares: which cell edges (0 top, 1 right, 2 bottom, 3 left) each case joins
const CASES: [number, number][][] = [[], [[3, 2]], [[2, 1]], [[3, 1]], [[0, 1]], [[3, 0], [2, 1]], [[0, 2]], [[3, 0]], [[3, 0]], [[0, 2]], [[0, 1], [3, 2]], [[0, 1]], [[3, 1]], [[2, 1]], [[3, 2]], []];

const STYLES = \`[data-contour-cta]{--cc-bg:var(--cg-bg, #0b0b0c);--cc-card:var(--cg-card, var(--cc-accent));--cc-ink:var(--cg-on-accent, oklch(from var(--cc-accent) clamp(0, (0.64 - l) * 1000, 1) 0 0));--cc-lines:var(--cg-ink, #101011)}
[data-contour-cta][data-theme=light]{--cc-bg:var(--cg-bg, #f0f0ef);--cc-card:var(--cg-card, var(--cc-accent));--cc-ink:var(--cg-on-accent, oklch(from var(--cc-accent) clamp(0, (0.64 - l) * 1000, 1) 0 0));--cc-lines:var(--cg-ink, #101011)}
@container (min-width:760px){[data-cc-card]{grid-template-columns:minmax(0,1fr) auto;align-items:end}}
[data-cc-card][data-cc-shared]{--cc-ink:var(--cg-card-fg, var(--cg-fg, #101011));--cc-lines:var(--cc-accent)}\`;

/**
 * ContourCTA — a full-width call-to-action banner over a slowly shifting
 * topographic map. Big heading and text on one side, buttons on the
 * other; stacks on phones. The cursor raises a hill in the map. Canvas
 * based, pauses off screen. Dark or light theme, flat colours. Tailwind CSS (v3 or v4). Zero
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
    <section id={id} data-mech="contour-cta" data-contour-cta="" className={\`bg-[var(--cc-bg)] p-[clamp(16px,4%,48px)] [container-type:inline-size] \${className}\`} data-theme={theme} style={{ fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)', '--cc-accent': \`var(--cg-accent, \${accent})\` } as CSSProperties}>
      <style>{STYLES}</style>
      <div data-m="pane" ref={cardRef} data-cc-card className="relative isolate mx-auto grid min-h-[clamp(360px,42cqi,500px)] max-w-[var(--cg-section-max,1240px)] content-center gap-9 overflow-hidden rounded-[clamp(16px,3cqi,16px)] bg-[var(--cc-card)] p-[clamp(32px,7cqi,88px)] text-[color:var(--cc-ink)]">
        <canvas ref={canvasRef} className="pointer-events-none absolute inset-0 -z-10 h-full w-full" aria-hidden="true" />
        {showPause && <PauseButton held={held} onToggle={() => setHeld((h) => !h)} style={{ position: 'absolute', right: 16, top: 16, zIndex: 2 }} />}
        <div className="min-w-0">
          {eyebrow && <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="inline-block text-[13px] opacity-70">{eyebrow}</span>}
          <h2 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif))' }} className="mb-0 mt-[18px] max-w-[12ch] text-[clamp(2.5rem,7.4cqi,5.5rem)] font-semibold leading-[0.95] tracking-[-0.045em] [text-wrap:balance]">{title}</h2>
          {text && <p className="mb-0 mt-[22px] max-w-[30em] text-[clamp(1rem,1.6cqi,1.1875rem)] leading-[1.55] opacity-[0.78]">{text}</p>}
        </div>
        <div className="flex flex-wrap gap-3">
          {primaryLabel && (
            <a data-m="main" className="group inline-flex h-[54px] items-center gap-2.5 rounded-[10px] border border-transparent bg-[var(--cc-ink)] shadow-[0_4px_0_color-mix(in_oklab,var(--cc-accent),#000_48%)] active:shadow-[0_1px_0_color-mix(in_oklab,var(--cc-accent),#000_48%)] active:[translate:0_3px] px-[26px] text-[15px] font-medium text-[color:var(--cc-card)] no-underline transition-colors focus-visible:transition-none duration-200 hover:border-[color:var(--cc-ink)] hover:bg-[var(--cc-card)] hover:text-[color:var(--cc-ink)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[color:var(--cc-ink)]" href={primaryHref}>
              {primaryLabel}
              <span className="transition-transform duration-[250ms] group-hover:translate-x-[3px]" aria-hidden="true">
                →
              </span>
            </a>
          )}
          {secondaryLabel && (
            <a data-m="plain" className="inline-flex h-[54px] items-center rounded-[10px] border border-current bg-[var(--cc-card)] px-[26px] text-[15px] font-medium text-[color:inherit] no-underline transition-colors focus-visible:transition-none duration-200 hover:bg-[var(--cc-ink)] hover:text-[color:var(--cc-card)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[color:var(--cc-ink)]" href={secondaryHref}>
              {secondaryLabel}
            </a>
          )}
        </div>
      </div>
    <style>{mech}</style></section>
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