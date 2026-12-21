var e=`import { useEffect, useRef, useState } from 'react';
import './StatsBand.css';
const ease = (t) => (t >= 1 ? 1 : 1 - Math.pow(2, -10 * t));
const format = (s, v) =>
  \`\${s.prefix ?? ''}\${v.toLocaleString('en-US', { minimumFractionDigits: s.decimals ?? 0, maximumFractionDigits: s.decimals ?? 0 })}\${s.suffix ?? ''}\`;
export default function StatsBand({
  eyebrow = 'By the numbers',
  title = 'Small team. Serious results.',
  text = 'What happens when the tools get out of the way. Figures from our customers over the last twelve months.',
  stats = [
    { value: 4200, suffix: '+', label: 'Teams shipping every week', fill: 0.84 },
    { value: 99.99, decimals: 2, suffix: '%', label: 'Uptime over the last year', fill: 1 },
    { value: 38, suffix: 'ms', label: 'Median response, worldwide', fill: 0.38 },
    { value: 2.4, decimals: 1, prefix: '$', suffix: 'M', label: 'Saved by customers in 2026', fill: 0.6 },
  ],
  duration = 1800,
  ticks = 24,
  theme = 'dark',
  // 'dark' | 'light'
  accent = '#F8F966',
  animate = true,
  showLabels = true,
  showTicks = true,
  metricCount = void 0,
  firstLabel = void 0,
  firstValue = void 0,
  className = '',
}) {
  if (metricCount !== void 0) stats = stats.slice(0, Math.max(1, metricCount));
  if (firstValue !== void 0 || firstLabel !== void 0)
    stats = stats.map((s, i) =>
      i ? s : { ...s, value: firstValue ?? s.value, label: firstLabel ?? s.label },
    );
  const ref = useRef(null);
  const [p, setP] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!animate || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const frame = requestAnimationFrame(() => setP(1));
      return () => cancelAnimationFrame(frame);
    }
    let raf = 0;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        const t0 = performance.now();
        const step = (now) => {
          const t = Math.min(1, Math.max(0, (now - t0) / duration));
          setP(ease(t));
          if (t < 1) raf = requestAnimationFrame(step);
        };
        raf = requestAnimationFrame(step);
      },
      { threshold: 0.3 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [duration, animate]);
  return (
    <section
      ref={ref}
      className={\`stats-band \${className}\`}
      data-theme={theme}
      style={{
        fontFamily: 'var(--cg-font-body, system-ui, sans-serif)',
        '--sb-accent': \`var(--cg-accent, \${accent})\`,
      }}
    >
      <div className="stats-band__inner">
        <header className="stats-band__head">
          <div>
            {eyebrow && (
              <span
                style={{ fontFamily: 'var(--cg-font-body, system-ui, sans-serif)' }}
                className="stats-band__eyebrow"
              >
                {eyebrow}
              </span>
            )}
            <h2
              style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, system-ui, sans-serif))' }}
              className="stats-band__title"
            >
              {title}
            </h2>
          </div>
          {text && <p className="stats-band__text">{text}</p>}
        </header>
        <dl
          style={{
            gridTemplateColumns: stats.length < 4 ? 'repeat(auto-fit,minmax(min(100%, 210px),1fr))' : void 0,
          }}
          className="stats-band__grid"
        >
          {stats.map((s, i) => {
            const lit = Math.round(p * Math.min(1, Math.max(0, s.fill ?? 1)) * ticks);
            return (
              <div key={i} className="stats-band__stat">
                {showLabels && <dt className="stats-band__label">{s.label}</dt>}
                <dd
                  style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, system-ui, sans-serif))' }}
                  className="stats-band__value"
                >
                  <span className="stats-band__sr">{format(s, s.value)}</span>
                  <span
                    style={{
                      fontFamily: 'var(--cg-font-display, var(--cg-font-body, system-ui, sans-serif))',
                    }}
                    className="stats-band__number"
                    aria-hidden="true"
                  >
                    {format(s, s.value * p)}
                  </span>
                  {showTicks && ticks > 0 && (
                    <span className="stats-band__ticks" aria-hidden="true">
                      {Array.from({ length: ticks }, (_, k) => (
                        <i
                          style={{ height: 18 + (65 * (k + 1)) / ticks + 16 * Math.sin(k * 4 + i * 3) + '%' }}
                          key={k}
                          data-on={k < lit || void 0}
                        />
                      ))}
                    </span>
                  )}
                </dd>
              </div>
            );
          })}
        </dl>
      </div>
    </section>
  );
}
`;export{e as default};