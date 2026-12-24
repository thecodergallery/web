var e=`import { useEffect, useRef, type ReactNode, type RefObject } from 'react';
import './ZoomReveal.css';

/**
 * ZoomReveal — a scroll scene. A small window sits between two words;
 * as you scroll, the words slide apart and the window opens up until
 * your content fills the screen. Clipped, not scaled, so text stays
 * sharp. Works with the page or any scrolling box. Zero dependencies.
 */
export interface ZoomRevealProps {
  children?: ReactNode;
  left?: string;
  right?: string;
  /** Screens of scrolling the scene takes. */
  length?: number;
  /** Size of the window at the start, 0–1. */
  startScale?: number;
  /** Corner radius at the start, px. */
  radius?: number;
  /** Optional ref to a scrolling element. Defaults to the page. */
  scrollContainer?: RefObject<HTMLElement | null>;
  /** Anchor for links such as #pricing. */
  id?: string;
  className?: string;
}

export default function ZoomReveal({
  children,
  left = 'Look',
  right = 'closer.',
  length = 2.5,
  startScale = 0.28,
  radius = 16,
  scrollContainer,
  id,
  className = '',
}: ZoomRevealProps) {
  const outerRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const opts = useRef({ length, startScale, radius });
  const refresh = useRef<(() => void) | null>(null);
  useEffect(() => {
    opts.current = { length, startScale, radius };
  });

  useEffect(() => {
    const outer = outerRef.current;
    const stage = stageRef.current;
    if (!outer || !stage) return undefined;
    const box = scrollContainer?.current ?? null;
    const target: HTMLElement | Window = box ?? window;
    let raf = 0;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)');

    const update = () => {
      raf = 0;
      const { startScale, radius } = opts.current;
      const length = still.matches ? 1 : opts.current.length;
      const vh = box ? box.clientHeight : window.innerHeight;
      const H = Math.max(1, vh * length);
      if (Math.abs(outer.offsetHeight - H) > 1) outer.style.height = \`\${H}px\`;
      stage.style.height = \`\${vh}px\`;
      const top = outer.getBoundingClientRect().top - (box ? box.getBoundingClientRect().top : 0);
      // Without motion the scene is simply open.
      const raw = still.matches ? 1 : Math.min(1, Math.max(0, -top / Math.max(1, H - vh)));
      const p = raw * raw * (3 - 2 * raw); // ease in and out
      const s = startScale + (1 - startScale) * p;
      const W = stage.clientWidth;
      stage.style.setProperty('--zr-x', \`\${((1 - s) * W) / 2}px\`);
      stage.style.setProperty('--zr-y', \`\${((1 - s) * vh) / 2}px\`);
      stage.style.setProperty('--zr-r', \`\${radius * (1 - p)}px\`);
      stage.style.setProperty('--zr-gap', \`\${(startScale * W) / 2}px\`);
      stage.style.setProperty('--zr-shift', \`\${p * W * 0.35}px\`);
      stage.style.setProperty('--zr-p', p.toFixed(4));
    };
    const queue = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    refresh.current = queue;
    still.addEventListener('change', queue);
    target.addEventListener('scroll', queue, { passive: true });
    window.addEventListener('resize', queue);
    const ro = new ResizeObserver(queue);
    ro.observe(stage);
    return () => {
      cancelAnimationFrame(raf);
      refresh.current = null;
      still.removeEventListener('change', queue);
      target.removeEventListener('scroll', queue);
      window.removeEventListener('resize', queue);
      ro.disconnect();
    };
  }, [scrollContainer]);

  // re-measure when the scene's settings change
  useEffect(() => {
    refresh.current?.();
  }, [length, startScale, radius]);

  return (
    <div id={id} ref={outerRef} style={{ fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)', color: 'var(--cg-fg, revert-layer)' }} className={\`zoom-reveal \${className}\`}>
      <div ref={stageRef} className="zoom-reveal__stage">
        <div className="zoom-reveal__words" aria-hidden="true">
          <span style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif))' }} className="zoom-reveal__word zoom-reveal__word--left">{left}</span>
          <span style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif))' }} className="zoom-reveal__word zoom-reveal__word--right">{right}</span>
        </div>
        <span className="zoom-reveal__sr">{\`\${left} \${right}\`}</span>
        <div className="zoom-reveal__window">{children}</div>
      </div>
    </div>
  );
}
`;export{e as default};