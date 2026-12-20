var e=`import { useEffect, useRef, useState } from 'react';\r
import './StatsBand.css';\r
\r
/**\r
 * StatsBand — a numbers section. Your headline beside four big figures that\r
 * count up when the section scrolls into view, each over a row of ticks that\r
 * light up as it climbs. Screen readers hear the final numbers straight away.\r
 * Sizes itself to its own width (two columns on phones, four on desktop).\r
 * Dark or light theme. Zero dependencies.\r
 */\r
\r
const ease = (t) => (t >= 1 ? 1 : 1 - Math.pow(2, -10 * t));\r
const format = (s, v) =>\r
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
}) {\r
  if (metricCount !== undefined) stats = stats.slice(0, Math.max(1, metricCount));\r
  if (firstValue !== undefined || firstLabel !== undefined) stats = stats.map((s,i) => i ? s : {...s, value:firstValue ?? s.value,label:firstLabel ?? s.label});\r
  const ref = useRef(null);\r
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
        if (!e.isIntersecting) return;\r
        io.disconnect();\r
        const t0 = performance.now();\r
        const step = (now) => {\r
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
    <section ref={ref} className={\`stats-band \${className}\`} data-theme={theme} style={{ fontFamily: 'var(--cg-font-body, revert-layer)', '--sb-accent': \`var(--cg-accent, \${accent})\` }}>\r
      <div className="stats-band__inner">\r
        <header className="stats-band__head">\r
          <div>\r
            {eyebrow && <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="stats-band__eyebrow">{eyebrow}</span>}\r
            <h2 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="stats-band__title">{title}</h2>\r
          </div>\r
          {text && <p className="stats-band__text">{text}</p>}\r
        </header>\r
        <dl style={{gridTemplateColumns:stats.length < 4 ? "repeat(auto-fit,minmax(min(100%, 210px),1fr))" : undefined}} className="stats-band__grid">\r
          {stats.map((s, i) => {\r
            const lit = Math.round(p * Math.min(1, Math.max(0, s.fill ?? 1)) * ticks);\r
            return (\r
              <div key={i} className="stats-band__stat">\r
                {showLabels && (<dt className="stats-band__label">{s.label}</dt>)}\r
                <dd style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="stats-band__value">\r
                  <span className="stats-band__sr">{format(s, s.value)}</span>\r
                  <span style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="stats-band__number" aria-hidden="true">\r
                    {format(s, s.value * p)}\r
                  </span>\r
                  {showTicks && ticks > 0 && (\r
                    <span className="stats-band__ticks" aria-hidden="true">\r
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