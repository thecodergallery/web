var e=`import { Children, useEffect, useRef } from 'react';\r
import './StackScroll.css';\r
\r
/**\r
 * StackScroll — cards pin to the top as you scroll and pile up like a\r
 * deck: each new card slides over the last one, which shrinks and dims\r
 * a touch. Pure CSS sticky positioning, with a little JavaScript for the\r
 * depth. Your children are the cards. Zero dependencies.\r
 */\r
export default function StackScroll({\r
  children,\r
  top = 80, // px from the top where the first card pins\r
  offset = 14, // px each next card pins lower, so the edges peek out\r
  gap = 120, // px of scrolling between cards\r
  scaleStep = 0.05, // how much a card shrinks for each card on top of it\r
  dim = 0.12, // how much a card darkens for each card on top of it\r
  scrollContainer, // optional ref to a scrolling element (defaults to the page)\r
  className = '',\r
}) {\r
  const ref = useRef(null);\r
  const cards = Children.toArray(children);\r
\r
  useEffect(() => {\r
    const list = ref.current;\r
    const scroller = scrollContainer?.current || window;\r
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;\r
    let raf = 0;\r
\r
    const update = () => {\r
      raf = 0;\r
      const items = Array.from(list.children);\r
      const boxTop = scroller === window ? 0 : scroller.getBoundingClientRect().top;\r
      // how far each card has slid over the one before it (0 to 1)\r
      const arrive = items.map((el, j) => {\r
        if (j === 0) return 0;\r
        const prev = items[j - 1].getBoundingClientRect();\r
        const pin = boxTop + top + (j - 1) * offset;\r
        const from = pin + prev.height;\r
        const to = pin + offset;\r
        const t = el.getBoundingClientRect().top;\r
        return Math.min(1, Math.max(0, (from - t) / Math.max(1, from - to)));\r
      });\r
      let above = 0;\r
      for (let i = items.length - 1; i >= 0; i--) {\r
        const card = items[i].firstElementChild;\r
        card.style.setProperty('--ss-scale', String(1 - above * scaleStep));\r
        card.style.setProperty('--ss-dim', String(Math.max(0, 1 - above * dim)));\r
        above += arrive[i];\r
      }\r
    };\r
    const onScroll = () => {\r
      if (!raf) raf = requestAnimationFrame(update);\r
    };\r
\r
    if (still) return undefined;\r
    update();\r
    scroller.addEventListener('scroll', onScroll, { passive: true });\r
    window.addEventListener('resize', onScroll);\r
    return () => {\r
      cancelAnimationFrame(raf);\r
      scroller.removeEventListener('scroll', onScroll);\r
      window.removeEventListener('resize', onScroll);\r
    };\r
  }, [scrollContainer, top, offset, scaleStep, dim, cards.length]);\r
\r
  return (\r
    <div ref={ref} className={\`stack-scroll \${className}\`} style={{ fontFamily: 'var(--cg-font-body, revert-layer)', color: 'var(--cg-fg, revert-layer)', '--ss-gap': \`\${gap}px\` }}>\r
      {cards.map((card, i) => (\r
        <div key={i} className="stack-scroll__item" style={{ top: \`\${top + i * offset}px\` }}>\r
          <div className="stack-scroll__card">{card}</div>\r
        </div>\r
      ))}\r
    </div>\r
  );\r
}\r
`;export{e as default};