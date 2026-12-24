var e=`import { Children, useEffect, useRef, type CSSProperties, type ReactNode, type RefObject } from 'react';
import './StackScroll.css';

/**
 * StackScroll — cards pin to the top as you scroll and pile up like a
 * deck: each new card slides over the last one, which shrinks and dims
 * a touch. Pure CSS sticky positioning, with a little JavaScript for the
 * depth. Your children are the cards. Zero dependencies.
 */
export interface StackScrollProps {
  children?: ReactNode;
  /** Px from the top where the first card pins. */
  top?: number;
  /** Px each next card pins lower, so the edges peek out. */
  offset?: number;
  /** Px of scrolling between cards. */
  gap?: number;
  /** How much a card shrinks for each card on top of it. */
  scaleStep?: number;
  /** How much a card darkens for each card on top of it. */
  dim?: number;
  /** Optional scrolling element (defaults to the page). */
  scrollContainer?: RefObject<HTMLElement | null>;
  /** Anchor for links such as #pricing. */
  id?: string;
  className?: string;
}

export default function StackScroll({
  children,
  top = 80,
  offset = 14,
  gap = 120,
  scaleStep = 0.05,
  dim = 0.12,
  scrollContainer,
  id,
  className = '',
}: StackScrollProps) {
  const ref = useRef<HTMLDivElement>(null);
  const cards = Children.toArray(children);

  useEffect(() => {
    const list = ref.current;
    if (!list) return;
    const box = scrollContainer?.current;
    const scroller: HTMLElement | Window = box || window;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let raf = 0;

    const update = () => {
      raf = 0;
      const items = (Array.from(list.children) as HTMLElement[]).filter((el) => el.tagName !== 'STYLE');
      const boxTop = box ? box.getBoundingClientRect().top : 0;
      // how far each card has slid over the one before it (0 to 1)
      const arrive = items.map((el, j) => {
        if (j === 0) return 0;
        const prev = items[j - 1]!.getBoundingClientRect();
        const pin = boxTop + top + (j - 1) * offset;
        const from = pin + prev.height;
        const to = pin + offset;
        const t = el.getBoundingClientRect().top;
        return Math.min(1, Math.max(0, (from - t) / Math.max(1, from - to)));
      });
      let above = 0;
      for (let i = items.length - 1; i >= 0; i--) {
        const card = items[i]!.firstElementChild as HTMLElement | null;
        card?.style.setProperty('--ss-scale', String(1 - above * scaleStep));
        card?.style.setProperty('--ss-dim', String(Math.max(0, 1 - above * dim)));
        above += arrive[i]!;
      }
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    if (still) return undefined;
    update();
    scroller.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(raf);
      scroller.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [scrollContainer, top, offset, scaleStep, dim, cards.length]);

  return (
    <div id={id} data-mech="stack-scroll" ref={ref} className={\`stack-scroll \${className}\`} style={{ fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)', color: 'var(--cg-fg, revert-layer)', '--ss-gap': \`\${gap}px\` } as CSSProperties}>
      {cards.map((card, i) => (
        <div key={i} className="stack-scroll__item" style={{ top: \`\${top + i * offset}px\` }}>
          <div data-m="plate" className="stack-scroll__card">{card}</div>
        </div>
      ))}
    </div>
  );
}
`;export{e as default};