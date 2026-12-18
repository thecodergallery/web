var e=`import { useEffect, useRef } from 'react';\r
import './ScrollHighlight.css';\r
\r
/**\r
 * ScrollHighlight — a paragraph that lights up word by word as you\r
 * scroll through it. One CSS variable drives every word, so it stays\r
 * smooth even for long text. Zero dependencies.\r
 */\r
export default function ScrollHighlight({\r
  text = 'Great interfaces feel inevitable. Every pixel earns its place, every motion has a reason.',\r
  dimOpacity = 0.15,\r
  start = 0.85, // where it starts, as a fraction of viewport height\r
  end = 0.35, // where it finishes\r
  scrollContainer, // optional ref to a scrolling element (defaults to the page)\r
  as: Tag = 'p',\r
  className = '',\r
}) {\r
  const ref = useRef(null);\r
  const words = text.split(/\\s+/);\r
\r
  useEffect(() => {\r
    const el = ref.current;\r
    const scroller = scrollContainer?.current || window;\r
    let raf = 0;\r
\r
    const update = () => {\r
      raf = 0;\r
      const r = el.getBoundingClientRect();\r
      const box =\r
        scroller === window\r
          ? { top: 0, height: window.innerHeight }\r
          : scroller.getBoundingClientRect();\r
      const from = box.top + box.height * start;\r
      const to = box.top + box.height * end - r.height;\r
      const p = Math.min(1, Math.max(0, (from - r.top) / (from - to)));\r
      el.style.setProperty('--sh-p', p.toFixed(4));\r
    };\r
    const onScroll = () => {\r
      if (!raf) raf = requestAnimationFrame(update);\r
    };\r
\r
    update();\r
    scroller.addEventListener('scroll', onScroll, { passive: true });\r
    window.addEventListener('resize', onScroll);\r
    return () => {\r
      cancelAnimationFrame(raf);\r
      scroller.removeEventListener('scroll', onScroll);\r
      window.removeEventListener('resize', onScroll);\r
    };\r
  }, [scrollContainer, start, end]);\r
\r
  return (\r
    <Tag\r
      ref={ref}\r
      className={\`scroll-highlight \${className}\`}\r
      style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))', color: 'var(--cg-fg, revert-layer)', '--sh-n': words.length, '--sh-dim': dimOpacity }}\r
    >\r
      {words.map((w, i) => (\r
        <span key={i} className="scroll-highlight__word" style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))', '--i': i }}>\r
          {w}{' '}\r
        </span>\r
      ))}\r
    </Tag>\r
  );\r
}\r
`;export{e as default};