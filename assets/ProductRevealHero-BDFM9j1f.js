var e=`import { useEffect, useRef, type CSSProperties, type ReactNode, type RefObject } from 'react';\r
\r
const BARS = [38, 52, 44, 61, 57, 72, 66, 80, 74, 88, 83, 96];\r
\r
/** A flat stand-in for your product screenshot. Pass children to use your own. */\r
function MockApp() {\r
  return (\r
    <div className="flex h-full text-sm">\r
      <aside data-rh-side className="hidden w-[220px] flex-col gap-1 border-r border-[color:var(--rh-line)] px-4 py-6">\r
        <i className="mb-[22px] ml-2.5 h-7 w-7 rounded-lg bg-[var(--rh-accent)]" />\r
        {['Overview', 'Projects', 'Customers', 'Reports', 'Settings'].map((x, i) => (\r
          <span key={x} data-rh-nav className="rounded-[10px] px-3 py-[9px] text-[color:var(--rh-muted)]" data-on={i === 0 || undefined}>\r
            {x}\r
          </span>\r
        ))}\r
      </aside>\r
      <div className="flex min-w-0 flex-1 flex-col gap-[18px] p-[clamp(18px,3cqi,32px)]">\r
        <div className="flex items-center gap-3.5 text-lg">\r
          <strong>Overview</strong>\r
          <span className="ml-auto max-w-[280px] flex-1 rounded-[10px] bg-[var(--rh-panel)] px-3.5 py-[9px] text-[13px] text-[color:var(--rh-muted)]">Search</span>\r
          <i className="h-[34px] w-[34px] flex-none rounded-full bg-[#d98e6e]" />\r
        </div>\r
        <div className="grid grid-cols-[repeat(auto-fit,minmax(150px,1fr))] gap-3.5">\r
          {[\r
            ['Revenue', '$48,210', '+12%'],\r
            ['Active users', '3,904', '+8%'],\r
            ['Churn', '1.2%', '−0.4%'],\r
          ].map(([k, v, d]) => (\r
            <div key={k} className="flex flex-col gap-1.5 rounded-[14px] bg-[var(--rh-panel)] p-[18px] [&>span]:text-[13px] [&>span]:text-[color:var(--rh-muted)] [&>strong]:text-[28px] [&>strong]:font-semibold [&>strong]:tracking-[-0.03em] [&>em]:text-xs [&>em]:not-italic [&>em]:text-[color:var(--rh-muted)]">\r
              <span>{k}</span>\r
              <strong>{v}</strong>\r
              <em>{d} this month</em>\r
            </div>\r
          ))}\r
        </div>\r
        <div data-rh-chart className="flex min-h-[120px] flex-1 items-end gap-[2%] rounded-[14px] bg-[var(--rh-panel)] p-[22px] [&>i]:flex-1 [&>i]:rounded-[6px_6px_2px_2px] [&>i]:bg-[var(--rh-line)]">\r
          {BARS.map((b, i) => (\r
            <i key={i} style={{ height: \`\${b}%\` }} data-on={i === BARS.length - 1 || undefined} />\r
          ))}\r
        </div>\r
      </div>\r
    </div>\r
  );\r
}\r
\r
const STYLES = \`[data-reveal-hero]{--rh-bg:var(--cg-bg, #121210);--rh-fg:var(--cg-fg, #ece8df);--rh-muted:var(--cg-muted, rgba(236,232,223,.62));--rh-line:var(--cg-border, rgba(236,232,223,.14));--rh-surface:#1b1b18;--rh-panel:var(--cg-card, #23231f)}\r
[data-reveal-hero][data-theme=light]{--rh-bg:var(--cg-bg, #eef1ff);--rh-fg:var(--cg-fg, #232343);--rh-muted:var(--cg-muted, rgba(18,18,16,.62));--rh-line:var(--cg-border, rgba(18,18,16,.12));--rh-surface:#fff;--rh-panel:var(--cg-card, #f0ece3)}\r
[data-rh-stage]{--rh-x:7%;--rh-y:62%;--rh-s:.86;--rh-r:20px;--rh-fade:1;--rh-lift:0px}\r
[data-rh-frame]{transform:translate(var(--rh-x),var(--rh-y)) scale(var(--rh-s))}\r
[data-rh-frame]>img,[data-rh-frame]>video{display:block;width:100%;height:100%;object-fit:cover;object-position:top}\r
@container (min-width:720px){[data-rh-side]{display:flex}}\r
[data-rh-nav][data-on]{background:var(--rh-panel);color:var(--rh-fg)}\r
[data-rh-chart]>i[data-on]{background:var(--rh-accent)}\r
[data-reveal-hero] {background-image: var(--cg-decoration, radial-gradient(ellipse 70% 410px at 50% 490px,var(--rh-accent),transparent));}\`;\r
\r
/**\r
 * ProductRevealHero — a scroll scene for a product launch. The headline\r
 * sits above a small, framed screenshot of your product; as you scroll,\r
 * the headline steps back and the screenshot grows until it fills the\r
 * screen. Works with the page or any scrolling box. Dark or light theme,\r
 * flat colours. Tailwind CSS (v3 or v4). Zero dependencies.\r
 */\r
export interface ProductRevealHeroProps {\r
  /** Your screenshot or product UI. An img fills the frame. A sample dashboard by default. */\r
  children?: ReactNode;\r
  /** Small pill above the headline. */\r
  eyebrow?: string;\r
  title?: string;\r
  text?: string;\r
  /** Main button text. Empty hides it. */\r
  primaryLabel?: string;\r
  primaryHref?: string;\r
  /** Second button text. Empty hides it. */\r
  secondaryLabel?: string;\r
  secondaryHref?: string;\r
  /** Screens of scrolling the reveal takes. */\r
  length?: number;\r
  /** Colour theme. */\r
  theme?: 'dark' | 'light';\r
  /** Accent colour for dots, highlights and buttons. */\r
  decoration?: 'default' | 'none';\r
  accent?: string;\r
  /** Optional scrolling element. Defaults to the window. */\r
  scrollContainer?: RefObject<HTMLElement | null>;\r
  className?: string;\r
}\r
\r
export default function ProductRevealHero({\r
  children = null, // your screenshot or product UI; a sample dashboard by default\r
  eyebrow = 'New: Reports 2.0',\r
  title = 'Every number, finally in one place.',\r
  text = 'Connect your tools once and watch your business update itself, live.',\r
  primaryLabel = 'Try it free',\r
  primaryHref = '#',\r
  secondaryLabel = 'Book a demo',\r
  secondaryHref = '#',\r
  length = 2, // screens of scrolling the reveal takes\r
  theme = 'light', // 'dark' | 'light'\r
  decoration = 'default',\r
  accent = '#B6BCFF',\r
  scrollContainer, // optional ref to a scrolling element\r
  className = '',\r
}: ProductRevealHeroProps) {\r
  const outerRef = useRef<HTMLElement>(null);\r
  const stageRef = useRef<HTMLDivElement>(null);\r
  const copyRef = useRef<HTMLDivElement>(null);\r
  const lenRef = useRef(length);\r
  const refresh = useRef<(() => void) | null>(null);\r
  useEffect(() => {\r
    lenRef.current = length;\r
  });\r
\r
  useEffect(() => {\r
    const outer = outerRef.current;\r
    const stage = stageRef.current;\r
    const copy = copyRef.current;\r
    if (!outer || !stage || !copy) return undefined;\r
    const box = scrollContainer?.current ?? null;\r
    const target = box ?? window;\r
    let raf = 0;\r
\r
    const update = () => {\r
      raf = 0;\r
      const vh = box ? box.clientHeight : window.innerHeight;\r
      const H = Math.max(vh, vh * (1 + lenRef.current));\r
      if (Math.abs(outer.offsetHeight - H) > 1) outer.style.height = \`\${H}px\`;\r
      stage.style.height = \`\${vh}px\`;\r
      const W = stage.clientWidth;\r
      const top = outer.getBoundingClientRect().top - (box ? box.getBoundingClientRect().top : 0);\r
      const raw = Math.min(1, Math.max(0, -top / Math.max(1, H - vh)));\r
      const p = raw * raw * (3 - 2 * raw);\r
      // where the frame starts: just under the headline, inset from the sides\r
      const start = Math.min(copy.offsetTop + copy.offsetHeight + Math.min(56, vh * 0.06), vh * 0.8);\r
      const x0 = Math.max(16, (W - Math.min(W * 0.86, 1080)) / 2);\r
      const x = x0 * (1 - p);\r
      const s = (W - 2 * x) / Math.max(1, W);\r
      stage.style.setProperty('--rh-x', \`\${x}px\`);\r
      stage.style.setProperty('--rh-y', \`\${start * (1 - p)}px\`);\r
      stage.style.setProperty('--rh-s', s.toFixed(4));\r
      stage.style.setProperty('--rh-r', \`\${(18 * (1 - p)) / s}px\`);\r
      stage.style.setProperty('--rh-fade', Math.max(0, 1 - p * 1.8).toFixed(3));\r
      stage.style.setProperty('--rh-lift', \`\${-p * 64}px\`);\r
    };\r
    const queue = () => {\r
      if (!raf) raf = requestAnimationFrame(update);\r
    };\r
    update();\r
    refresh.current = queue;\r
    target.addEventListener('scroll', queue, { passive: true });\r
    window.addEventListener('resize', queue);\r
    const ro = new ResizeObserver(queue);\r
    ro.observe(stage);\r
    ro.observe(copy);\r
    return () => {\r
      cancelAnimationFrame(raf);\r
      refresh.current = null;\r
      target.removeEventListener('scroll', queue);\r
      window.removeEventListener('resize', queue);\r
      ro.disconnect();\r
    };\r
  }, [scrollContainer]);\r
\r
  useEffect(() => {\r
    refresh.current?.();\r
  }, [length]);\r
\r
  return (\r
    <section ref={outerRef} data-reveal-hero="" className={\`relative h-[300svh] bg-[var(--rh-bg)] text-[color:var(--rh-fg)] \${className}\`} data-theme={theme} style={{ fontFamily: 'var(--cg-font-body, revert-layer)', '--cg-decoration': decoration === 'none' ? 'none' : undefined, '--rh-accent': \`var(--cg-accent, \${accent})\` } as CSSProperties}>\r
      <div ref={stageRef} data-rh-stage className="sticky top-0 h-[100svh] overflow-hidden [container-type:inline-size]">\r
        <style>{STYLES}</style>\r
        <div ref={copyRef} className="relative mx-auto flex max-w-[900px] translate-y-[var(--rh-lift)] flex-col items-center px-[clamp(20px,6cqi,48px)] pt-[clamp(48px,8cqi,104px)] text-center opacity-[var(--rh-fade)]">\r
          {eyebrow && (\r
            <span className="inline-flex items-center gap-2.5 rounded-full border border-[color:var(--rh-line)] py-1.5 pl-2.5 pr-3.5 text-[13px] leading-[1.4] text-[color:var(--rh-muted)]">\r
              <i className="h-2 w-2 rounded-full bg-[var(--rh-accent)]" aria-hidden="true" />\r
              {eyebrow}\r
            </span>\r
          )}\r
          <h1 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="mb-0 mt-[22px] text-[clamp(2.25rem,6.6cqi,4.75rem)] font-semibold leading-[0.98] tracking-[-0.04em] [text-wrap:balance]">{title}</h1>\r
          {text && <p className="mb-0 mt-[18px] max-w-[30em] text-[clamp(1rem,1.6cqi,1.125rem)] leading-[1.55] text-[color:var(--rh-muted)] [text-wrap:balance]">{text}</p>}\r
          <div className="mt-7 flex flex-wrap justify-center gap-3">\r
            {primaryLabel && (\r
              <a className="group inline-flex h-12 items-center gap-2.5 rounded-full bg-[var(--rh-fg)] px-[22px] text-[15px] font-medium text-[color:var(--rh-bg)] no-underline transition-colors focus-visible:transition-none duration-200 hover:bg-[var(--rh-accent)] hover:text-[var(--cg-ink,#121210)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[color:var(--cg-focus,var(--rh-fg))]" href={primaryHref}>\r
                {primaryLabel}\r
                <span className="transition-transform duration-[250ms] group-hover:translate-x-[3px]" aria-hidden="true">\r
                  →\r
                </span>\r
              </a>\r
            )}\r
            {secondaryLabel && (\r
              <a className="inline-flex h-12 items-center rounded-full border border-[color:var(--rh-line)] px-[22px] text-[15px] font-medium text-[color:inherit] no-underline transition-colors focus-visible:transition-none duration-200 hover:border-[color:var(--rh-fg)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[color:var(--cg-focus,var(--rh-fg))]" href={secondaryHref}>\r
                {secondaryLabel}\r
              </a>\r
            )}\r
          </div>\r
        </div>\r
        <div data-rh-frame className="absolute left-0 top-0 h-full w-full origin-top-left overflow-hidden rounded-[var(--rh-r)] border border-[color:var(--rh-line)] bg-[var(--rh-surface)] [container-type:inline-size] [will-change:transform]">{children ?? <MockApp />}</div>\r
      </div>\r
    </section>\r
  );\r
}\r
`;export{e as default};