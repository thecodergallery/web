var e=`import { Children, useEffect, useRef, useState, type KeyboardEvent, type PointerEvent, type ReactNode } from 'react';\r
\r
/**\r
 * CardStack — a deck of cards. Drag the top card away (or click it, or\r
 * press Enter / arrow keys) and it flies off, then tucks in at the back.\r
 * Your children are the cards. Tailwind CSS (v3 or v4). Zero dependencies.\r
 */\r
export interface CardStackProps {\r
  children?: ReactNode;\r
  /** Px each card sits below the one in front. */\r
  offset?: number;\r
  /** How much smaller each card behind gets. */\r
  scaleStep?: number;\r
  /** Degrees the cards behind fan out. */\r
  rotate?: number;\r
  /** Cards shown behind each other. */\r
  visible?: number;\r
  /** Px of drag that throws a card. */\r
  threshold?: number;\r
  className?: string;\r
}\r
\r
export default function CardStack({\r
  children,\r
  offset = 14,\r
  scaleStep = 0.06,\r
  rotate = 2,\r
  visible = 3,\r
  threshold = 90,\r
  className = '',\r
}: CardStackProps) {\r
  const cards = Children.toArray(children);\r
  const n = cards.length;\r
  const [order, setOrder] = useState<number[]>(() => cards.map((_, i) => i));\r
  const [drag, setDrag] = useState<{ x: number; y: number } | null>(null);\r
  const [leaving, setLeaving] = useState<{ i: number; x: number; y: number } | null>(null);\r
  const start = useRef<{ x: number; y: number } | null>(null);\r
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);\r
\r
  // a different number of cards starts the deck over\r
  if (order.length !== n) setOrder(Array.from({ length: n }, (_, i) => i));\r
  useEffect(() => () => clearTimeout(timer.current), []);\r
\r
  const top = order[0];\r
\r
  const fling = (dx: number, dy: number) => {\r
    if (leaving || n < 2) return;\r
    const len = Math.hypot(dx, dy) || 1;\r
    setDrag(null);\r
    setLeaving({ i: top!, x: (dx / len) * 520, y: (dy / len) * 520 });\r
    timer.current = setTimeout(() => {\r
      setOrder((o) => [...o.slice(1), o[0]!]);\r
      setLeaving(null);\r
    }, 320);\r
  };\r
\r
  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {\r
    if (leaving) return;\r
    e.currentTarget.setPointerCapture(e.pointerId);\r
    start.current = { x: e.clientX, y: e.clientY };\r
    setDrag({ x: 0, y: 0 });\r
  };\r
  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {\r
    if (!start.current) return;\r
    setDrag({ x: e.clientX - start.current.x, y: e.clientY - start.current.y });\r
  };\r
  const onPointerUp = (e: PointerEvent<HTMLDivElement>) => {\r
    if (!start.current) return;\r
    const dx = e.clientX - start.current.x;\r
    const dy = e.clientY - start.current.y;\r
    start.current = null;\r
    const moved = Math.hypot(dx, dy);\r
    if (moved > threshold) fling(dx, dy);\r
    else if (moved < 5) fling(1, -0.15); // a tap sends it away too\r
    else setDrag(null);\r
  };\r
  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {\r
    if (e.key === 'Enter' || e.key === ' ' || e.key === 'ArrowRight') {\r
      e.preventDefault();\r
      fling(1, -0.15);\r
    } else if (e.key === 'ArrowLeft') {\r
      e.preventDefault();\r
      fling(-1, -0.15);\r
    }\r
  };\r
\r
  return (\r
    <div\r
      className={\`relative isolate grid \${className}\`}\r
      style={{ fontFamily: 'var(--cg-font-body, revert-layer)', color: 'var(--cg-fg, revert-layer)', paddingBottom: \`\${(Math.min(visible, n) - 1) * offset}px\` }}\r
      role="group"\r
      aria-roledescription="card stack"\r
    >\r
      {cards.map((card, i) => {\r
        const depth = (order.indexOf(i) + n) % n;\r
        const d = Math.min(depth, visible - 1);\r
        let transform = \`translate3d(0, \${d * offset}px, 0) scale(\${1 - d * scaleStep}) rotate(\${d ? (d % 2 ? rotate : -rotate) * d : 0}deg)\`;\r
        let opacity = depth < visible ? 1 : 0;\r
        let moving = false;\r
        if (leaving && leaving.i === i) {\r
          transform = \`translate3d(\${leaving.x}px, \${leaving.y}px, 0) rotate(\${leaving.x * 0.04}deg)\`;\r
          opacity = 0;\r
        } else if (i === top && drag) {\r
          transform = \`translate3d(\${drag.x}px, \${drag.y}px, 0) rotate(\${drag.x * 0.05}deg)\`;\r
          moving = true;\r
        }\r
        const isTop = i === top;\r
        return (\r
          <div\r
            key={i}\r
            className={\`origin-bottom select-none rounded-[20px] shadow-[0_24px_48px_-28px_rgba(0,0,0,0.55)] will-change-transform [grid-area:1/1] motion-reduce:[transition:opacity_0.2s_ease] \${\r
              moving\r
                ? 'cursor-grabbing touch-none'\r
                : \`[transition:transform_0.45s_cubic-bezier(0.22,1,0.36,1),opacity_0.35s_ease] \${isTop ? 'cursor-grab touch-none' : ''}\`\r
            }\`}\r
            style={{ transform, opacity, zIndex: leaving?.i === i ? n + 1 : n - depth }}\r
            aria-hidden={!isTop}\r
            tabIndex={isTop ? 0 : -1}\r
            onPointerDown={isTop ? onPointerDown : undefined}\r
            onPointerMove={isTop ? onPointerMove : undefined}\r
            onPointerUp={isTop ? onPointerUp : undefined}\r
            onPointerCancel={isTop ? () => { start.current = null; setDrag(null); } : undefined}\r
            onKeyDown={isTop ? onKeyDown : undefined}\r
          >\r
            {card}\r
          </div>\r
        );\r
      })}\r
    </div>\r
  );\r
}\r
`;export{e as default};