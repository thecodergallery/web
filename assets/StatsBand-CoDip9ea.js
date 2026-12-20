var e=`import { useEffect, useRef, useState, type CSSProperties } from 'react';\r
\r
const STYLES = \`[data-stats-band]{--sb-bg:var(--cg-bg, #163bcd);--sb-fg:var(--cg-fg, #ffffff);--sb-muted:var(--cg-muted, rgba(236,232,223,0.62));--sb-line:var(--cg-border, rgba(236,232,223,0.14))}\r
[data-stats-band][data-theme='light']{--sb-bg:var(--cg-bg, #f4f1ea);--sb-fg:var(--cg-fg, #121210);--sb-muted:var(--cg-muted, rgba(18,18,16,0.62));--sb-line:var(--cg-border, rgba(18,18,16,0.12))}\r
[data-sb-ticks] i{flex:1;height:12px;border-radius:1px;background:var(--sb-line);transition:background-color 0.25s,transform 0.25s}\r
[data-sb-ticks] i[data-on]{background:var(--sb-accent);transform:scaleY(1.35)}\r
@container (min-width:760px){[data-sb-head]{grid-template-columns:minmax(0,1.2fr) minmax(0,0.8fr);align-items:end}}\r
@container (min-width:920px){[data-sb-grid]{grid-template-columns:repeat(4,minmax(0,1fr))}}\r
[data-stats-band] h2 {font-weight: 750; letter-spacing: -.065em;}\r
[data-stats-band][data-theme='dark'] {--sb-muted: var(--cg-muted, #c6d8ff); --sb-line: var(--cg-border, #ffffff40);}\`;\r
\r
export interface Stat {\r
  /** The number to count up to. */\r
  value: number;\r
  /** What the number means. */\r
  label: string;\r
  prefix?: string;\r
  suffix?: string;\r
  /** Digits after the decimal point. */\r
  decimals?: number;\r
  /** How much of the tick bar lights up, 0 to 1. */\r
  fill?: number;\r
}\r
\r
/**\r
 * StatsBand — a numbers section. Your headline beside four big figures that\r
 * count up when the section scrolls into view, each over a row of ticks that\r
 * light up as it climbs. Screen readers hear the final numbers straight away.\r
 * Sizes itself to its own width (two columns on phones, four on desktop).\r
 * Dark or light theme. Tailwind CSS (v3 or v4). Zero dependencies.\r
 */\r
export interface StatsBandProps {\r
  animate?: boolean;\r
  showLabels?: boolean;\r
  showTicks?: boolean;\r
  metricCount?: number;\r
  firstLabel?: string;\r
  firstValue?: number;\r
  /** Small label above the heading. */\r
  eyebrow?: string;\r
  title?: string;\r
  text?: string;\r
  /** The figures: { value, label, prefix?, suffix?, decimals?, fill? }. */\r
  stats?: Stat[];\r
  /** Length of the count, in milliseconds. */\r
  duration?: number;\r
  /** Ticks under each number. 0 hides them. */\r
  ticks?: number;\r
  /** Colour theme. */\r
  theme?: 'dark' | 'light';\r
  /** Accent colour for the lit ticks. */\r
  accent?: string;\r
  className?: string;\r
}\r
\r
const ease = (t: number) => (t >= 1 ? 1 : 1 - Math.pow(2, -10 * t));\r
const format = (s: Stat, v: number) =>\r
  \`\${s.prefix ?? ''}\${v.toLocaleString('en-US', { minimumFractionDigits: s.decimals ?? 0, maximumFractionDigits: s.decimals ?? 0 })}\${s.suffix ?? ''}\`;\r
\r
export default function StatsBand({\r
  eyebrow = 'By the numbers',\r
  title = 'Small team. Serious results.',\r
  text = 'What happens when the tools get out of the way. Figures from our customers over the last twelve months.',\r
  stats = [\r
    { value: 4200, suffix: '+', label: 'Teams shipping every week', fill: 0.84 },\r
    { value: 99.99, decimals: 2, suffix: '%', label: 'Uptime over the last year', fill: 1 },\r
    { value: 38, suffix: 'ms', label: 'Median response, worldwide', fill: 0.38 },\r
    { value: 2.4, decimals: 1, prefix: '$', suffix: 'M', label: 'Saved by customers in 2026', fill: 0.6 },\r
  ],\r
  duration = 1800,\r
  ticks = 24,\r
  theme = 'dark', // 'dark' | 'light'\r
  accent = '#F8F966',\r
  animate = true,\r
  showLabels = true,\r
  showTicks = true,\r
  metricCount = undefined,\r
  firstLabel = undefined,\r
  firstValue = undefined,\r
  className = '',\r
}: StatsBandProps) {\r
  if (metricCount !== undefined) stats = stats.slice(0, Math.max(1, metricCount));\r
  if (firstValue !== undefined || firstLabel !== undefined) stats = stats.map((s,i) => i ? s : {...s, value:firstValue ?? s.value,label:firstLabel ?? s.label});\r
  const ref = useRef<HTMLElement>(null);\r
  const [p, setP] = useState(0);\r
\r
  useEffect(() => {\r
    const el = ref.current;\r
    if (!el) return;\r
    if (!animate || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {\r
      const frame = requestAnimationFrame(() => setP(1));\r
      return () => cancelAnimationFrame(frame);\r
    }\r
    let raf = 0;\r
    const io = new IntersectionObserver(\r
      ([e]) => {\r
        if (!e!.isIntersecting) return;\r
        io.disconnect();\r
        const t0 = performance.now();\r
        const step = (now: number) => {\r
          const t = Math.min(1, Math.max(0, (now - t0) / duration));\r
          setP(ease(t));\r
          if (t < 1) raf = requestAnimationFrame(step);\r
        };\r
        raf = requestAnimationFrame(step);\r
      },\r
      { threshold: 0.3 },\r
    );\r
    io.observe(el);\r
    return () => {\r
      io.disconnect();\r
      cancelAnimationFrame(raf);\r
    };\r
  }, [duration, animate]);\r
\r
  return (\r
    <section\r
      ref={ref}\r
      data-stats-band=""\r
      className={\`[container-type:inline-size] bg-[var(--sb-bg)] text-[color:var(--sb-fg)] \${className}\`}\r
      data-theme={theme}\r
      style={{ fontFamily: 'var(--cg-font-body, revert-layer)', '--sb-accent': \`var(--cg-accent, \${accent})\` } as CSSProperties}\r
    >\r
      <style>{STYLES}</style>\r
      <div className="max-w-[1240px] mx-auto p-[clamp(64px,9cqi,120px)_clamp(20px,5cqi,56px)]">\r
        <header data-sb-head="" className="grid gap-[20px] mb-[clamp(40px,6cqi,80px)]">\r
          <div>\r
            {eyebrow && <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="font-mono [font-size:12px] tracking-[0.14em] uppercase text-[color:var(--sb-muted)]">{eyebrow}</span>}\r
            <h2 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="max-w-[14em] m-[18px_0_0] [font-size:clamp(2.2rem,5.2cqi,3.75rem)] font-semibold leading-none tracking-[-0.04em]">{title}</h2>\r
          </div>\r
          {text && <p className="max-w-[26em] m-0 text-[color:var(--sb-muted)] [font-size:clamp(1rem,1.5cqi,1.125rem)] leading-[1.55]">{text}</p>}\r
        </header>\r
        <dl style={{gridTemplateColumns:stats.length < 4 ? "repeat(auto-fit,minmax(min(100%, 210px),1fr))" : undefined}} data-sb-grid="" className="grid grid-cols-[repeat(2,minmax(0,1fr))] gap-[clamp(32px,4cqi,48px)_clamp(20px,3cqi,40px)] m-0">\r
          {stats.map((s, i) => {\r
            const lit = Math.round(p * Math.min(1, Math.max(0, s.fill ?? 1)) * ticks);\r
            return (\r
              <div key={i} className="flex flex-col-reverse justify-end gap-[14px] pt-[22px] [border-top:1px_solid_var(--sb-line)]">\r
                {showLabels && (<dt className="text-[color:var(--sb-muted)] [font-size:15px] leading-[1.4]">{s.label}</dt>)}\r
                <dd style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="flex flex-col gap-[18px] m-0">\r
                  <span className="absolute w-[1px] h-[1px] overflow-hidden [clip-path:inset(50%)] whitespace-nowrap">{format(s, s.value)}</span>\r
                  <span\r
                    className="[font-size:clamp(2.5rem,6.4cqi,5rem)] font-semibold tabular-nums leading-none tracking-[-0.05em] whitespace-nowrap"\r
                    aria-hidden="true"\r
                  >\r
                    {format(s, s.value * p)}\r
                  </span>\r
                  {showTicks && ticks > 0 && (\r
                    <span data-sb-ticks="" className="flex gap-[3px]" aria-hidden="true">\r
                      {Array.from({ length: ticks }, (_, k) => (\r
                        <i key={k} data-on={k < lit || undefined} />\r
                      ))}\r
                    </span>\r
                  )}\r
                </dd>\r
              </div>\r
            );\r
          })}\r
        </dl>\r
      </div>\r
    </section>\r
  );\r
}\r
`;export{e as default};