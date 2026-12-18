var e=`import { Children, useEffect, useRef, type CSSProperties, type ReactNode, type RefObject } from 'react';

/**
 * StackScroll — cards pin to the top as you scroll and pile up like a
 * deck: each new card slides over the last one, which shrinks and dims
 * a touch. Pure CSS sticky positioning, with a little JavaScript for the
 * depth. Your children are the cards. Tailwind CSS (v3 or v4). Zero dependencies.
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
      const items = Array.from(list.children) as HTMLElement[];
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
    <div ref={ref} className={\`flex flex-col gap-[var(--ss-gap)] \${className}\`} style={{ fontFamily: 'var(--cg-font-body, revert-layer)', color: 'var(--cg-fg, revert-layer)', '--ss-gap': \`\${gap}px\` } as CSSProperties}>
      {cards.map((card, i) => (
        <div key={i} className="sticky" style={{ top: \`\${top + i * offset}px\` }}>
          <div className="origin-top overflow-hidden rounded-[22px] shadow-[0_-12px_40px_-24px_rgba(0,0,0,0.5)] will-change-transform [filter:brightness(var(--ss-dim,1))] [transform:scale(var(--ss-scale,1))]">{card}</div>
        </div>
      ))}
    </div>
  );
}
`;export{e as default};