var e=`import { useState, useSyncExternalStore, useEffect, useRef, type ReactNode, type CSSProperties } from 'react';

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
/* Without motion every item stays on screen: the belt wraps instead of running off the side. */
@media (prefers-reduced-motion: reduce) {
  [data-vm-window] {
    -webkit-mask-image: none !important;
    mask-image: none !important;
  }
  [data-vm-window] > div {
    width: auto !important;
  }
  [data-vm-window] > div > div {
    flex: 1 1 auto !important;
    flex-wrap: wrap;
    justify-content: center;
    min-width: 0;
    padding-right: 0 !important;
  }
  [data-vm-window] > div > div[aria-hidden='true'] {
    display: none;
  }
}
/* Mechanical parts (docs/DESIGN_SYSTEM.md). */
[data-mech='velocity-marquee'] {
  --m-a: var(--cg-accent, var(--m-accent-prop, #ff5a1f));
  --m-on: var(--cg-on-accent, oklch(from var(--m-a) clamp(0, (0.64 - l) * 1000, 1) 0 0));
  --m-ground: var(--cg-bg, #0b0b0c);
  --m-face: var(--cg-card, #232328);
  --m-ink: var(--cg-card-fg, var(--cg-fg, #f4f4f5));
  --m-rim: var(--cg-border, #3a3a41);
  --m-edge: color-mix(in oklab, var(--m-face), #000 74%);
  --m-well: color-mix(in oklab, var(--m-ground), #000 40%);
  --m-snap: cubic-bezier(0.3, 1.5, 0.5, 1);
}
[data-mech='velocity-marquee'][data-theme='light'] {
  --m-ground: var(--cg-bg, #f0f0ef);
  --m-face: var(--cg-card, #ffffff);
  --m-ink: var(--cg-card-fg, var(--cg-fg, #101011));
  --m-rim: var(--cg-border, #cfcfce);
  --m-edge: color-mix(in oklab, var(--m-face), #000 30%);
  --m-well: color-mix(in oklab, var(--m-ground), #000 7%);
}
/* A toothed belt under the words. */
[data-mech='velocity-marquee'] [data-m~='belt'] {
  padding-bottom: 14px;
  background: repeating-linear-gradient(90deg, currentColor 0 10px, transparent 10px 24px) left bottom / 100% 7px repeat-x;
}
@media (prefers-reduced-motion: reduce) {
  [data-mech] [data-m],
  [data-mech] [data-m]::before,
  [data-drum-wheel] {
    animation: none !important;
    transition: none !important;
  }
}\`;

/**
 * VelocityMarquee — an endless marquee that speeds up and flips
 * direction with your scroll. Fades at the edges. Tailwind CSS. Zero dependencies.
 */
export interface VelocityMarqueeProps {
  /** Shows the pause button. Keep it on, or offer your own: people must be able to stop motion that runs by itself. */
  showPause?: boolean;
  children?: ReactNode;
  /** Px per second at rest. */
  speed?: number;
  /** How much scrolling boosts it. */
  velocityFactor?: number;
  direction?: 'left' | 'right';
  pauseOnHover?: boolean;
  /** Px between items. */
  gap?: number;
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

export default function VelocityMarquee({
  children,
  speed = 60,
  velocityFactor = 4,
  direction = 'left',
  pauseOnHover = true,
  gap = 40,
  id,
  className = '',
  showPause = true,
}: VelocityMarqueeProps) {
  const reduced = useSyncExternalStore(watchMotion, readMotion, () => true);
  const [held, setHeld] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const opts = useRef({ speed, velocityFactor, direction, pauseOnHover, held });
  useEffect(() => {
    opts.current = { speed, velocityFactor, direction, pauseOnHover, held };
  });

  useEffect(() => {
    const track = trackRef.current;
    const wrap = wrapRef.current;
    if (!track || !wrap) return;
    if (reduced) {
      track.style.transform = 'none';
      return;
    }
    let x = 0;
    let boost = 0;
    let dir = 1;
    let hovered = false;
    let lastY = window.scrollY;
    let last = performance.now();
    let raf = 0;

    const onEnter = () => (hovered = true);
    const onLeave = () => (hovered = false);
    wrap.addEventListener('pointerenter', onEnter);
    wrap.addEventListener('pointerleave', onLeave);


    const tick = (now: number) => {
      const o = opts.current;
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;

      const dy = window.scrollY - lastY;
      lastY = window.scrollY;
      if (dy !== 0) dir = dy > 0 ? 1 : -1;
      boost += ((Math.abs(dy) * o.velocityFactor) / 20 - boost) * 0.08;

      const base = o.direction === 'left' ? 1 : -1;
      const paused = o.held || (o.pauseOnHover && hovered);
      const v = paused ? 0 : o.speed * (1 + boost) * base * dir;

      const half = track.scrollWidth / 2; // the content is rendered twice
      x -= v * dt;
      if (half > 0) {
        if (x <= -half) x += half;
        if (x > 0) x -= half;
      }
      track.style.transform = \`translate3d(\${x}px, 0, 0)\`;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      wrap.removeEventListener('pointerenter', onEnter);
      wrap.removeEventListener('pointerleave', onLeave);
    };
  }, [reduced]);

  const copy = (key: 'a' | 'b') => (
    <div className="flex flex-none items-center" key={key} aria-hidden={key === 'b'} style={{ gap, paddingRight: gap }}>
      {children}
    </div>
  );

  return (
    <div id={id} data-mech="velocity-marquee" ref={wrapRef} style={{ fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)', color: 'var(--cg-fg, revert-layer)' }} className={\`relative w-full \${className}\`}>
      <div data-vm-window="" className="overflow-hidden [-webkit-mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)] [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]">
      <div data-m="belt" ref={trackRef} className="flex w-max will-change-transform">
        {copy('a')}
        {copy('b')}
      </div>
      </div>
      {showPause && <PauseButton held={held} onToggle={() => setHeld((h) => !h)} style={{ position: 'absolute', right: 4, top: '50%', transform: 'translateY(-50%)', border: 0 }} />}
    <style>{mech}</style></div>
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