var e=`import { Children, useEffect, useRef, useState, type KeyboardEvent, type PointerEvent, type ReactNode } from 'react';

/**
 * CardStack — a deck of cards. Drag the top card away (or click it, or
 * press Enter / arrow keys) and it flies off, then tucks in at the back.
 * Your children are the cards. Tailwind CSS (v3 or v4). Zero dependencies.
 */
export interface CardStackProps {
  children?: ReactNode;
  /** Px each card sits below the one in front. */
  offset?: number;
  /** How much smaller each card behind gets. */
  scaleStep?: number;
  /** Degrees the cards behind fan out. */
  rotate?: number;
  /** Cards shown behind each other. */
  visible?: number;
  /** Px of drag that throws a card. */
  threshold?: number;
  /** Anchor for links such as #pricing. */
  id?: string;
  className?: string;
}

export default function CardStack({
  children,
  offset = 14,
  scaleStep = 0.06,
  rotate = 2,
  visible = 3,
  threshold = 90,
  id,
  className = '',
}: CardStackProps) {
  const cards = Children.toArray(children);
  const n = cards.length;
  const [order, setOrder] = useState<number[]>(() => cards.map((_, i) => i));
  const [drag, setDrag] = useState<{ x: number; y: number } | null>(null);
  const [leaving, setLeaving] = useState<{ i: number; x: number; y: number } | null>(null);
  const start = useRef<{ x: number; y: number } | null>(null);
  const root = useRef<HTMLDivElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  // a different number of cards starts the deck over
  if (order.length !== n) setOrder(Array.from({ length: n }, (_, i) => i));
  useEffect(() => () => clearTimeout(timer.current), []);

  const top = order[0];

  const fling = (dx: number, dy: number) => {
    if (leaving || n < 2) return;
    const len = Math.hypot(dx, dy) || 1;
    setDrag(null);
    setLeaving({ i: top!, x: (dx / len) * 520, y: (dy / len) * 520 });
    timer.current = setTimeout(() => {
      const held = !!root.current?.contains(document.activeElement);
      setOrder((o) => [...o.slice(1), o[0]!]);
      setLeaving(null);
      // Keep the keyboard on the deck: the next card takes over.
      if (held) requestAnimationFrame(() => root.current?.querySelector<HTMLElement>('[tabindex="0"]')?.focus({ preventScroll: true }));
    }, 320);
  };

  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (leaving) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    start.current = { x: e.clientX, y: e.clientY };
    setDrag({ x: 0, y: 0 });
  };
  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!start.current) return;
    setDrag({ x: e.clientX - start.current.x, y: e.clientY - start.current.y });
  };
  const onPointerUp = (e: PointerEvent<HTMLDivElement>) => {
    if (!start.current) return;
    const dx = e.clientX - start.current.x;
    const dy = e.clientY - start.current.y;
    start.current = null;
    const moved = Math.hypot(dx, dy);
    if (moved > threshold) fling(dx, dy);
    else if (moved < 5) fling(1, -0.15); // a tap sends it away too
    else setDrag(null);
  };
  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'Enter' || e.key === ' ' || e.key === 'ArrowRight') {
      e.preventDefault();
      fling(1, -0.15);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      fling(-1, -0.15);
    }
  };

  return (
    <div id={id} ref={root}
      className={\`w-fit max-w-full relative isolate grid \${className}\`}
      style={{ fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)', color: 'var(--cg-fg, revert-layer)', paddingBottom: \`\${(Math.min(visible, n) - 1) * offset}px\` }}
      role="group"
      aria-roledescription="card stack"
    >
      {cards.map((card, i) => {
        const depth = (order.indexOf(i) + n) % n;
        const d = Math.min(depth, visible - 1);
        let transform = \`translate3d(0, \${d * offset}px, 0) scale(\${1 - d * scaleStep}) rotate(\${d ? (d % 2 ? rotate : -rotate) * d : 0}deg)\`;
        let opacity = depth < visible ? 1 : 0;
        let moving = false;
        if (leaving && leaving.i === i) {
          transform = \`translate3d(\${leaving.x}px, \${leaving.y}px, 0) rotate(\${leaving.x * 0.04}deg)\`;
          opacity = 0;
        } else if (i === top && drag) {
          transform = \`translate3d(\${drag.x}px, \${drag.y}px, 0) rotate(\${drag.x * 0.05}deg)\`;
          moving = true;
        }
        const isTop = i === top;
        return (
          <div
            key={i}
            className={\`origin-bottom select-none rounded-[20px] shadow-[0_6px_0_rgb(0_0_0_/_0.32)] will-change-transform [grid-area:1/1] motion-reduce:[transition:opacity_0.2s_ease] \${
              moving
                ? 'cursor-grabbing touch-pan-y'
                : \`[transition:transform_0.45s_cubic-bezier(0.2,0.8,0.2,1),opacity_0.35s_ease] \${isTop ? 'cursor-grab touch-pan-y' : ''}\`
            }\`}
            style={{ transform, opacity, zIndex: leaving?.i === i ? n + 1 : n - depth }}
            aria-hidden={!isTop}
            tabIndex={isTop ? 0 : -1}
            onPointerDown={isTop ? onPointerDown : undefined}
            onPointerMove={isTop ? onPointerMove : undefined}
            onPointerUp={isTop ? onPointerUp : undefined}
            onPointerCancel={isTop ? () => { start.current = null; setDrag(null); } : undefined}
            onKeyDown={isTop ? onKeyDown : undefined}
          >
            {card}
          </div>
        );
      })}
    </div>
  );
}
`;export{e as default};