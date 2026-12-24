var e=`import { useEffect, useRef, type CSSProperties, type ReactNode, type RefObject } from 'react';

/**
 * ZoomReveal — a scroll scene. A small window sits between two words;
 * as you scroll, the words slide apart and the window opens up until
 * your content fills the screen. Clipped, not scaled, so text stays
 * sharp. Works with the page or any scrolling box. Tailwind CSS (v3 or v4). Zero dependencies.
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
  const STAGE = {
    '--zr-x': '36%',
    '--zr-y': '36%',
    '--zr-r': '24px',
    '--zr-gap': '14%',
    '--zr-shift': '0px',
    '--zr-p': 0,
  } as CSSProperties;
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
    <div id={id} ref={outerRef} style={{ fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)', color: 'var(--cg-fg, revert-layer)' }} className={\`relative w-full \${className}\`}>
      <div ref={stageRef} className="sticky top-0 h-screen overflow-hidden [container-type:inline-size]" style={STAGE}>
        <div className="pointer-events-none absolute inset-0 flex items-center" aria-hidden="true">
          <span className="absolute whitespace-nowrap text-[clamp(1.5rem,9cqi,6rem)] font-semibold leading-none tracking-[-0.03em] opacity-[calc(1_-_var(--zr-p)*1.4)] right-[calc(50%_+_var(--zr-gap)_+_0.3em)] translate-x-[calc(var(--zr-shift)*-1)]">{left}</span>
          <span className="absolute whitespace-nowrap text-[clamp(1.5rem,9cqi,6rem)] font-semibold leading-none tracking-[-0.03em] opacity-[calc(1_-_var(--zr-p)*1.4)] left-[calc(50%_+_var(--zr-gap)_+_0.3em)] translate-x-[var(--zr-shift)]">{right}</span>
        </div>
        <span className="sr-only">{\`\${left} \${right}\`}</span>
        <div className="absolute inset-0 [clip-path:inset(var(--zr-y)_var(--zr-x)_round_var(--zr-r))]">{children}</div>
      </div>
    </div>
  );
}
`;export{e as default};