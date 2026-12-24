var e=`import { Children, useEffect, useRef, type CSSProperties, type ReactNode, type RefObject } from 'react';

// Keys, drums, latches and the other moving parts.
const mech = \`/* Mechanical parts (docs/DESIGN_SYSTEM.md). */
[data-mech='stack-scroll'] {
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
[data-mech='stack-scroll'][data-theme='light'] {
  --m-ground: var(--cg-bg, #f0f0ef);
  --m-face: var(--cg-card, #ffffff);
  --m-ink: var(--cg-card-fg, var(--cg-fg, #101011));
  --m-rim: var(--cg-border, #cfcfce);
  --m-edge: color-mix(in oklab, var(--m-face), #000 30%);
  --m-well: color-mix(in oklab, var(--m-ground), #000 7%);
}
[data-mech='stack-scroll'] [data-m~='plate'] {
  box-shadow: 0 8px 0 rgb(0 0 0 / 0.45);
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
    <div id={id} data-mech="stack-scroll" ref={ref} className={\`flex flex-col gap-[var(--ss-gap)] \${className}\`} style={{ fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)', color: 'var(--cg-fg, revert-layer)', '--ss-gap': \`\${gap}px\` } as CSSProperties}>
      {cards.map((card, i) => (
        <div key={i} className="sticky" style={{ top: \`\${top + i * offset}px\` }}>
          <div data-m="plate" className="origin-top overflow-hidden rounded-[16px] shadow-[0_6px_0_rgb(0_0_0_/_0.32)] will-change-transform [filter:brightness(var(--ss-dim,1))] [transform:scale(var(--ss-scale,1))]">{card}</div>
        </div>
      ))}
    <style>{mech}</style></div>
  );
}
`;export{e as default};