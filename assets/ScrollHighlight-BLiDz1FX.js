var e=`import { useEffect, useRef, type CSSProperties, type ElementType, type RefObject } from 'react';\r
\r
/**\r
 * ScrollHighlight — a paragraph that lights up word by word as you\r
 * scroll through it. One CSS variable drives every word, so it stays\r
 * smooth even for long text. Tailwind CSS (v3 or v4). Zero dependencies.\r
 */\r
export interface ScrollHighlightProps {\r
  text?: string;\r
  dimOpacity?: number;\r
  /** Where it starts, as a fraction of viewport height. */\r
  start?: number;\r
  /** Where it finishes. */\r
  end?: number;\r
  /** Optional ref to a scrolling element (defaults to the page). */\r
  scrollContainer?: RefObject<HTMLElement | null>;\r
  as?: ElementType;\r
  className?: string;\r
}\r
\r
const WORD = 'opacity-[clamp(var(--sh-dim),calc(var(--sh-p)*var(--sh-n)_-_var(--i)),1)] [transition:opacity_0.15s_linear] motion-reduce:opacity-100';\r
\r
export default function ScrollHighlight({\r
  text = 'Great interfaces feel inevitable. Every pixel earns its place, every motion has a reason.',\r
  dimOpacity = 0.15,\r
  start = 0.85,\r
  end = 0.35,\r
  scrollContainer,\r
  as: Tag = 'p',\r
  className = '',\r
}: ScrollHighlightProps) {\r
  const ref = useRef<HTMLElement>(null);\r
  const words = text.split(/\\s+/);\r
\r
  useEffect(() => {\r
    const el = ref.current;\r
    if (!el) return;\r
    const scroller: HTMLElement | Window = scrollContainer?.current || window;\r
    let raf = 0;\r
\r
    const update = () => {\r
      raf = 0;\r
      const r = el.getBoundingClientRect();\r
      const box = scroller === window ? { top: 0, height: window.innerHeight } : (scroller as HTMLElement).getBoundingClientRect();\r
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
    <Tag ref={ref} className={\`m-0 \${className}\`} style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))', color: 'var(--cg-fg, revert-layer)', '--sh-p': 0, '--sh-n': words.length, '--sh-dim': dimOpacity } as CSSProperties}>\r
      {words.map((w, i) => (\r
        <span key={i} className={WORD} style={{ '--i': i } as CSSProperties}>\r
          {w}{' '}\r
        </span>\r
      ))}\r
    </Tag>\r
  );\r
}\r
`;export{e as default};