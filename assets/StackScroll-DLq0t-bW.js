var e=`import { Children, useEffect, useRef } from 'react';
import './StackScroll.css';

/**
 * StackScroll — cards pin to the top as you scroll and pile up like a
 * deck: each new card slides over the last one, which shrinks and dims
 * a touch. Pure CSS sticky positioning, with a little JavaScript for the
 * depth. Your children are the cards. Zero dependencies.
 */
/** @param {Record<string, any>} props */
export default function StackScroll({
  children,
  top = 80, // px from the top where the first card pins
  offset = 14, // px each next card pins lower, so the edges peek out
  gap = 120, // px of scrolling between cards
  scaleStep = 0.05, // how much a card shrinks for each card on top of it
  dim = 0.12, // how much a card darkens for each card on top of it
  scrollContainer, // optional ref to a scrolling element (defaults to the page)
  id,
  className = '',
}) {
  const ref = useRef(null);
  const cards = Children.toArray(children);

  useEffect(() => {
    const list = ref.current;
    const scroller = scrollContainer?.current || window;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let raf = 0;

    const update = () => {
      raf = 0;
      const items = Array.from(list.children);
      const boxTop = scroller === window ? 0 : scroller.getBoundingClientRect().top;
      // how far each card has slid over the one before it (0 to 1)
      const arrive = items.map((el, j) => {
        if (j === 0) return 0;
        const prev = items[j - 1].getBoundingClientRect();
        const pin = boxTop + top + (j - 1) * offset;
        const from = pin + prev.height;
        const to = pin + offset;
        const t = el.getBoundingClientRect().top;
        return Math.min(1, Math.max(0, (from - t) / Math.max(1, from - to)));
      });
      let above = 0;
      for (let i = items.length - 1; i >= 0; i--) {
        const card = items[i].firstElementChild;
        card.style.setProperty('--ss-scale', String(1 - above * scaleStep));
        card.style.setProperty('--ss-dim', String(Math.max(0, 1 - above * dim)));
        above += arrive[i];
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
    <div id={id}
      data-mech="stack-scroll"
      ref={ref}
      className={\`stack-scroll \${className}\`}
      style={{
        fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)',
        color: 'var(--cg-fg, revert-layer)',
        '--ss-gap': \`\${gap}px\`,
      }}
    >
      {cards.map((card, i) => (
        <div key={i} className="stack-scroll__item" style={{ top: \`\${top + i * offset}px\` }}>
          <div data-m="plate" className="stack-scroll__card">
            {card}
          </div>
        </div>
      ))}
    </div>
  );
}
`;export{e as default};