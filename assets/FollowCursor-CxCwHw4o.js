var e=`import { useEffect, useRef, type CSSProperties, type ReactNode } from 'react';\r
\r
/**\r
 * FollowCursor — a custom cursor for one area of your page: a dot that\r
 * sticks to the pointer and a ring that trails behind it. The ring grows\r
 * over links and buttons, and shows a label over anything with a\r
 * data-cursor="View" attribute. Mouse only; touch keeps the normal\r
 * behaviour. Tailwind CSS (v3 or v4). Zero dependencies.\r
 */\r
export interface FollowCursorProps {\r
  children?: ReactNode;\r
  color?: string;\r
  /** Text inside the ring when it shows a label. */\r
  labelColor?: string;\r
  /** Ring diameter in px. */\r
  size?: number;\r
  /** Dot diameter in px. */\r
  dotSize?: number;\r
  /** 0–1, lower trails further behind. */\r
  smoothing?: number;\r
  hoverScale?: number;\r
  /** mix-blend-mode: difference, inverts what's under it. */\r
  blend?: boolean;\r
  hideCursor?: boolean;\r
  className?: string;\r
}\r
\r
const TARGETS = '[data-cursor], a, button, [role="button"], input, textarea, select, label';\r
\r
const PART = 'pointer-events-none absolute left-0 top-0 z-10 rounded-full opacity-0 [transition:opacity_0.25s_ease]';\r
// State styles, switched by data attributes the effect sets (no re-render on every move).\r
const STATES = \`[data-fc][data-active] [data-fc-part]{opacity:1}\r
[data-fc][data-hover] [data-fc-ring]{background:color-mix(in srgb,var(--fc-color) 12%,transparent)}\r
[data-fc][data-label] [data-fc-ring]{background:var(--fc-color)}\r
[data-fc][data-label] [data-fc-dot]{opacity:0}\r
[data-fc][data-label] [data-fc-text]{opacity:1}\r
[data-fc][data-blend] [data-fc-part]{mix-blend-mode:difference}\r
@media (pointer:fine){[data-fc][data-hide][data-active],[data-fc][data-hide][data-active] *{cursor:none!important}}\`;\r
\r
export default function FollowCursor({\r
  children,\r
  color = '#ECE8DF',\r
  labelColor = '#121210',\r
  size = 34,\r
  dotSize = 6,\r
  smoothing = 0.18,\r
  hoverScale = 1.8,\r
  blend = false,\r
  hideCursor = true,\r
  className = '',\r
}: FollowCursorProps) {\r
  const wrapRef = useRef<HTMLDivElement>(null);\r
  const ringRef = useRef<HTMLDivElement>(null);\r
  const dotRef = useRef<HTMLDivElement>(null);\r
  const labelRef = useRef<HTMLSpanElement>(null);\r
  const opts = useRef({ smoothing, hoverScale });\r
  useEffect(() => {\r
    opts.current = { smoothing, hoverScale };\r
  });\r
\r
  useEffect(() => {\r
    const wrap = wrapRef.current;\r
    const ring = ringRef.current;\r
    const dot = dotRef.current;\r
    const label = labelRef.current;\r
    if (!wrap || !ring || !dot || !label) return;\r
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;\r
    const target = { x: 0, y: 0 };\r
    const pos = { x: 0, y: 0, s: 1 };\r
    let scale = 1;\r
    let raf = 0;\r
\r
    const render = () => {\r
      ring.style.transform = \`translate3d(\${pos.x}px, \${pos.y}px, 0) translate(-50%, -50%) scale(\${pos.s})\`;\r
      dot.style.transform = \`translate3d(\${target.x}px, \${target.y}px, 0) translate(-50%, -50%)\`;\r
    };\r
    const tick = () => {\r
      const k = still ? 1 : opts.current.smoothing;\r
      pos.x += (target.x - pos.x) * k;\r
      pos.y += (target.y - pos.y) * k;\r
      pos.s += (scale - pos.s) * (still ? 1 : 0.2);\r
      render();\r
      const done = Math.abs(target.x - pos.x) < 0.1 && Math.abs(target.y - pos.y) < 0.1 && Math.abs(scale - pos.s) < 0.005;\r
      raf = done ? 0 : requestAnimationFrame(tick);\r
    };\r
    const kick = () => {\r
      if (!raf) raf = requestAnimationFrame(tick);\r
    };\r
\r
    const onMove = (e: PointerEvent) => {\r
      if (e.pointerType !== 'mouse') return;\r
      const r = wrap.getBoundingClientRect();\r
      target.x = e.clientX - r.left;\r
      target.y = e.clientY - r.top;\r
      if (!wrap.hasAttribute('data-active')) {\r
        // first move: jump straight to the pointer instead of flying in from a corner\r
        pos.x = target.x;\r
        pos.y = target.y;\r
        wrap.setAttribute('data-active', '');\r
      }\r
      const found = e.target instanceof Element ? e.target.closest(TARGETS) : null;\r
      const hit = found && wrap.contains(found) ? found : null;\r
      const text = hit ? hit.getAttribute('data-cursor') : null;\r
      label.textContent = text || '';\r
      wrap.toggleAttribute('data-hover', Boolean(hit));\r
      wrap.toggleAttribute('data-label', Boolean(text));\r
      scale = hit ? (text ? opts.current.hoverScale * 1.6 : opts.current.hoverScale) : 1;\r
      kick();\r
    };\r
    const onLeave = () => wrap.removeAttribute('data-active');\r
    const onDown = () => {\r
      scale *= 0.8;\r
      kick();\r
    };\r
    const onUp = () => {\r
      scale /= 0.8;\r
      kick();\r
    };\r
\r
    wrap.addEventListener('pointermove', onMove);\r
    wrap.addEventListener('pointerleave', onLeave);\r
    wrap.addEventListener('pointerdown', onDown);\r
    wrap.addEventListener('pointerup', onUp);\r
    return () => {\r
      cancelAnimationFrame(raf);\r
      wrap.removeEventListener('pointermove', onMove);\r
      wrap.removeEventListener('pointerleave', onLeave);\r
      wrap.removeEventListener('pointerdown', onDown);\r
      wrap.removeEventListener('pointerup', onUp);\r
    };\r
  }, []);\r
\r
  return (\r
    <div\r
      ref={wrapRef}\r
      className={\`relative isolate \${className}\`}\r
      data-fc=""\r
      data-blend={blend ? '' : undefined}\r
      data-hide={hideCursor ? '' : undefined}\r
      style={{ fontFamily: 'var(--cg-font-body, revert-layer)', '--fc-color': \`var(--cg-accent, \${color})\`, '--fc-label': \`var(--cg-bg, \${labelColor})\`, '--fc-size': \`\${size}px\`, '--fc-dot': \`\${dotSize}px\` } as CSSProperties}\r
    >\r
      <style>{STATES}</style>\r
      {children}\r
      <div\r
        ref={ringRef}\r
        data-fc-part=""\r
        data-fc-ring=""\r
        className={\`\${PART} grid h-[var(--fc-size)] w-[var(--fc-size)] place-items-center border border-[var(--fc-color)] [transition:opacity_0.25s_ease,background-color_0.25s_ease]\`}\r
        aria-hidden="true"\r
      >\r
        <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}\r
          ref={labelRef}\r
          data-fc-text=""\r
          className="whitespace-nowrap font-mono text-[calc(var(--fc-size)*0.15)] uppercase tracking-[0.08em] text-[var(--fc-label)] opacity-0 [transition:opacity_0.2s_ease]"\r
        />\r
      </div>\r
      <div ref={dotRef} data-fc-part="" data-fc-dot="" className={\`\${PART} h-[var(--fc-dot)] w-[var(--fc-dot)] bg-[var(--fc-color)]\`} aria-hidden="true" />\r
    </div>\r
  );\r
}\r
`;export{e as default};