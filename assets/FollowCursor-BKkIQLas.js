var e=`import { useEffect, useRef, type CSSProperties, type ReactNode } from 'react';

/**
 * FollowCursor — a custom cursor for one area of your page: a dot that
 * sticks to the pointer and a ring that trails behind it. The ring grows
 * over links and buttons, and shows a label over anything with a
 * data-cursor="View" attribute. Mouse only; touch keeps the normal
 * behaviour. Tailwind CSS (v3 or v4). Zero dependencies.
 */
export interface FollowCursorProps {
  children?: ReactNode;
  color?: string;
  /** Text inside the ring when it shows a label. */
  labelColor?: string;
  /** Ring diameter in px. */
  size?: number;
  /** Dot diameter in px. */
  dotSize?: number;
  /** 0–1, lower trails further behind. */
  smoothing?: number;
  hoverScale?: number;
  /** mix-blend-mode: difference, inverts what's under it. */
  blend?: boolean;
  hideCursor?: boolean;
  /** Anchor for links such as #pricing. */
  id?: string;
  className?: string;
}

const TARGETS = '[data-cursor], a, button, [role="button"], input, textarea, select, label';

const PART = 'pointer-events-none absolute left-0 top-0 z-10 rounded-full opacity-0 [transition:opacity_0.25s_ease]';
// State styles, switched by data attributes the effect sets (no re-render on every move).
const STATES = \`[data-fc][data-active] [data-fc-part]{opacity:1}
[data-fc][data-hover] [data-fc-ring]{background:color-mix(in srgb,var(--fc-color) 12%,transparent)}
[data-fc][data-label] [data-fc-ring]{background:var(--fc-color)}
[data-fc][data-label] [data-fc-dot]{opacity:0}
[data-fc][data-label] [data-fc-text]{opacity:1}
[data-fc][data-blend] [data-fc-part]{mix-blend-mode:difference}
@media (pointer:fine){[data-fc][data-hide][data-active],[data-fc][data-hide][data-active] *{cursor:none!important}}\`;

export default function FollowCursor({
  children,
  color,
  labelColor,
  size = 34,
  dotSize = 6,
  smoothing = 0.18,
  hoverScale = 1.8,
  blend = false,
  hideCursor = true,
  id,
  className = '',
}: FollowCursorProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
  const opts = useRef({ smoothing, hoverScale });
  useEffect(() => {
    opts.current = { smoothing, hoverScale };
  });

  useEffect(() => {
    const wrap = wrapRef.current;
    const ring = ringRef.current;
    const dot = dotRef.current;
    const label = labelRef.current;
    if (!wrap || !ring || !dot || !label) return;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const target = { x: 0, y: 0 };
    const last = { x: 0, y: 0 };
    const pos = { x: 0, y: 0, s: 1 };
    let scale = 1;
    let raf = 0;

    const render = () => {
      ring.style.transform = \`translate3d(\${pos.x}px, \${pos.y}px, 0) translate(-50%, -50%) scale(\${pos.s})\`;
      dot.style.transform = \`translate3d(\${target.x}px, \${target.y}px, 0) translate(-50%, -50%)\`;
    };
    const tick = () => {
      const k = still ? 1 : opts.current.smoothing;
      pos.x += (target.x - pos.x) * k;
      pos.y += (target.y - pos.y) * k;
      pos.s += (scale - pos.s) * (still ? 1 : 0.2);
      render();
      const done = Math.abs(target.x - pos.x) < 0.1 && Math.abs(target.y - pos.y) < 0.1 && Math.abs(scale - pos.s) < 0.005;
      raf = done ? 0 : requestAnimationFrame(tick);
    };
    const kick = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      // An open dialog sits above everything, the ring included: give the normal pointer back there.
      if (e.target instanceof Element && e.target.closest('dialog[open]')) {
        wrap.removeAttribute('data-active');
        return;
      }
      last.x = e.clientX;
      last.y = e.clientY;
      const r = wrap.getBoundingClientRect();
      target.x = e.clientX - r.left;
      target.y = e.clientY - r.top;
      if (!wrap.hasAttribute('data-active')) {
        // first move: jump straight to the pointer instead of flying in from a corner
        pos.x = target.x;
        pos.y = target.y;
        wrap.setAttribute('data-active', '');
      }
      const found = e.target instanceof Element ? e.target.closest(TARGETS) : null;
      const hit = found && wrap.contains(found) ? found : null;
      const text = hit ? hit.getAttribute('data-cursor') : null;
      label.textContent = text || '';
      wrap.toggleAttribute('data-hover', Boolean(hit));
      wrap.toggleAttribute('data-label', Boolean(text));
      scale = hit ? (text ? opts.current.hoverScale * 1.6 : opts.current.hoverScale) : 1;
      kick();
    };
    // The page moves under a pointer that stands still, so the ring has to move back to it.
    const onScroll = () => {
      if (!wrap.hasAttribute('data-active')) return;
      const r = wrap.getBoundingClientRect();
      pos.x += last.x - r.left - target.x;
      pos.y += last.y - r.top - target.y;
      target.x = last.x - r.left;
      target.y = last.y - r.top;
      render();
    };
    const onLeave = () => wrap.removeAttribute('data-active');
    const onDown = () => {
      scale *= 0.8;
      kick();
    };
    const onUp = () => {
      scale /= 0.8;
      kick();
    };

    window.addEventListener('scroll', onScroll, { passive: true, capture: true });
    wrap.addEventListener('pointermove', onMove);
    wrap.addEventListener('pointerleave', onLeave);
    wrap.addEventListener('pointerdown', onDown);
    wrap.addEventListener('pointerup', onUp);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll, { capture: true });
      wrap.removeEventListener('pointermove', onMove);
      wrap.removeEventListener('pointerleave', onLeave);
      wrap.removeEventListener('pointerdown', onDown);
      wrap.removeEventListener('pointerup', onUp);
    };
  }, []);

  return (
    <div id={id}
      ref={wrapRef}
      className={\`relative isolate \${className}\`}
      data-fc=""
      data-blend={blend ? '' : undefined}
      data-hide={hideCursor ? '' : undefined}
      style={{ fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)', '--fc-color': color ?? 'var(--cg-accent, #FF5A1F)', '--fc-label': labelColor ?? 'var(--cg-on-accent, var(--cg-bg, #101011))', '--fc-size': \`\${size}px\`, '--fc-dot': \`\${dotSize}px\` } as CSSProperties}
    >
      <style>{STATES}</style>
      {children}
      <div
        ref={ringRef}
        data-fc-part=""
        data-fc-ring=""
        className={\`\${PART} grid h-[var(--fc-size)] w-[var(--fc-size)] place-items-center border border-[var(--fc-color)] [transition:opacity_0.25s_ease,background-color_0.25s_ease]\`}
        aria-hidden="true"
      >
        <span style={{ fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)' }}
          ref={labelRef}
          data-fc-text=""
          className="whitespace-nowrap text-[calc(var(--fc-size)*0.15)] text-[var(--fc-label)] opacity-0 [transition:opacity_0.2s_ease]"
        />
      </div>
      <div ref={dotRef} data-fc-part="" data-fc-dot="" className={\`\${PART} h-[var(--fc-dot)] w-[var(--fc-dot)] bg-[var(--fc-color)]\`} aria-hidden="true" />
    </div>
  );
}
`;export{e as default};