var e=`import { useEffect, useRef, type CSSProperties, type ElementType, type RefObject } from 'react';
import './ScrollHighlight.css';

/**
 * ScrollHighlight — a paragraph that lights up word by word as you
 * scroll through it. One CSS variable drives every word, so it stays
 * smooth even for long text. Zero dependencies.
 */
export interface ScrollHighlightProps {
  text?: string;
  dimOpacity?: number;
  /** Where it starts, as a fraction of viewport height. */
  start?: number;
  /** Where it finishes. */
  end?: number;
  /** Optional ref to a scrolling element (defaults to the page). */
  scrollContainer?: RefObject<HTMLElement | null>;
  as?: ElementType;
  className?: string;
}

export default function ScrollHighlight({
  text = 'Great interfaces feel inevitable. Every pixel earns its place, every motion has a reason.',
  dimOpacity = 0.15,
  start = 0.85,
  end = 0.35,
  scrollContainer,
  as: Tag = 'p',
  className = '',
}: ScrollHighlightProps) {
  const ref = useRef<HTMLElement>(null);
  const words = text.split(/\\s+/);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const scroller: HTMLElement | Window = scrollContainer?.current || window;
    let raf = 0;

    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const box = scroller === window ? { top: 0, height: window.innerHeight } : (scroller as HTMLElement).getBoundingClientRect();
      const from = box.top + box.height * start;
      const to = box.top + box.height * end - r.height;
      const p = Math.min(1, Math.max(0, (from - r.top) / (from - to)));
      el.style.setProperty('--sh-p', p.toFixed(4));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    scroller.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(raf);
      scroller.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [scrollContainer, start, end]);

  return (
    <Tag ref={ref} className={\`scroll-highlight \${className}\`} style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif))', color: 'var(--cg-fg, revert-layer)', '--sh-n': words.length, '--sh-dim': dimOpacity } as CSSProperties}>
      {words.map((w, i) => (
        <span key={i} className="scroll-highlight__word" style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif))', '--i': i } as CSSProperties}>
          {w}{' '}
        </span>
      ))}
    </Tag>
  );
}
`;export{e as default};