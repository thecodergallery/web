var e=`import { useState, useSyncExternalStore, useEffect, useRef, type ReactNode, type CSSProperties } from 'react';
import './VelocityMarquee.css';

/**
 * VelocityMarquee — an endless marquee that speeds up and flips
 * direction with your scroll. Fades at the edges. Zero dependencies.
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
    <div className="velocity-marquee__group" key={key} aria-hidden={key === 'b'} style={{ gap, paddingRight: gap }}>
      {children}
    </div>
  );

  return (
    <div id={id} data-mech="velocity-marquee" ref={wrapRef} style={{ fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)', color: 'var(--cg-fg, revert-layer)' }} className={\`velocity-marquee \${className}\`}>
      <div data-vm-window="" className="velocity-marquee__window">
      <div data-m="belt" ref={trackRef} className="velocity-marquee__track">
        {copy('a')}
        {copy('b')}
      </div>
      </div>
      {showPause && <PauseButton held={held} onToggle={() => setHeld((h) => !h)} style={{ position: 'absolute', right: 4, top: '50%', transform: 'translateY(-50%)', border: 0 }} />}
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