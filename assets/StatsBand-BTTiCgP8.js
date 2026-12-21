var e=`import { useEffect, useRef, useState, type CSSProperties } from 'react';
const styles = \`.stats-band {
  --paper: var(--cg-bg, #fff);
  --ink: var(--cg-fg, #101010);
  --muted: var(--cg-muted, #595959);
  --line: var(--cg-border, #ddd);
  --a: var(--sb-accent);
  --soft: var(--cg-card, color-mix(in srgb, var(--ink) 5%, var(--paper)));
  container-type: inline-size;
  color: var(--ink);
  background: var(--paper);
  font: 16px/1.5 var(--cg-font-body, system-ui, sans-serif);
  overflow-wrap: anywhere;
}
.stats-band[data-theme='dark'] {
  --paper: var(--cg-bg, #0b0b0b);
  --ink: var(--cg-fg, #fafafa);
  --muted: var(--cg-muted, #aaa);
  --line: var(--cg-border, #333);
}
.stats-band * {
  box-sizing: border-box;
}
.stats-band :where(h2, h3, blockquote, figure, p, dl, dd, ol, ul) {
  margin: 0;
  padding: 0;
}
.stats-band :is(button, input) {
  font: inherit;
  color: inherit;
  background: none;
  border: 0;
  cursor: pointer;
  padding: 0;
}
.stats-band :focus-visible {
  outline: 2px solid var(--cg-focus, var(--ink));
  outline-offset: -2px;
}
.stats-band__inner {
  max-width: 1240px;
  margin: auto;
  padding: clamp(20px, 4cqw, 60px);
}
.stats-band h2 {
  font-family: var(--cg-font-display, inherit);
  font-weight: 650;
  font-size: clamp(32px, 5.2cqw, 68px);
  letter-spacing: -0.058em;
  line-height: 1.02;
  max-width: 22ch;
  text-wrap: balance;
}
.stats-band header p {
  color: var(--muted);
  max-width: 55ch;
  margin-top: 16px;
}
.stats-band__eyebrow,
.stats-band .fs-imprint,
.stats-band header strong {
  display: flex;
  align-items: center;
  gap: 9px;
  text-transform: uppercase;
  letter-spacing: 0.13em;
  font: 600 11px/1.4 monospace;
  margin-bottom: 20px;
}
.stats-band__eyebrow:before,
.stats-band .fs-imprint:before,
.stats-band header strong:before {
  content: '';
  width: 18px;
  height: 10px;
  background: var(--a);
}

.stats-band__head {
  display: flex;
  align-items: end;
  justify-content: space-between;
  gap: 4cqw;
}
.stats-band .stats-band__head p {
  max-width: 34ch;
}
.stats-band .stats-band__grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  margin-top: 5cqw;
  gap: 1px;
  background: var(--line);
  border-block: 1px solid var(--line);
}
.stats-band__stat {
  padding: 3cqw;
  background: var(--paper);
  min-width: 0;
  container-type: inline-size;
}
.stats-band__label {
  font-size: 15px;
  font-weight: 500;
  color: var(--muted);
}
.stats-band__number {
  font-size: clamp(34px, 20cqw, 100px);
  font-weight: 600;
  letter-spacing: -0.07em;
  font-variant-numeric: tabular-nums;
}
.stats-band__ticks {
  height: 56px;
  display: flex;
  gap: 1%;
  align-items: end;
}
.stats-band__ticks i {
  flex: 1;
  background: var(--line);
}
.stats-band__ticks [data-on] {
  background: var(--a);
}
.stats-band__sr {
  position: absolute;
  clip-path: inset(50%);
  width: 1px;
  height: 1px;
  overflow: hidden;
}
@container (max-width:660px) {
  .stats-band__head {
    display: block;
  }
  .stats-band__head p {
    max-width: none;
  }
  .stats-band__label {
    font-size: 13px;
    min-height: 42px;
  }
  .stats-band__ticks {
    height: 34px;
  }
  .stats-band__stat {
    padding-block: 20px;
  }
}
\`;

export interface Stat {
  /** The number to count up to. */
  value: number;
  /** What the number means. */
  label: string;
  prefix?: string;
  suffix?: string;
  /** Digits after the decimal point. */
  decimals?: number;
  /** How much of the tick bar lights up, 0 to 1. */
  fill?: number;
}

/**
 * StatsBand — a numbers section. Your headline beside four big figures that
 * count up when the section scrolls into view, each over a row of ticks that
 * light up as it climbs. Screen readers hear the final numbers straight away.
 * Sizes itself to its own width (two columns on phones, four on desktop).
 * Dark or light theme. Zero dependencies.
 */
export interface StatsBandProps {
  animate?: boolean;
  showLabels?: boolean;
  showTicks?: boolean;
  metricCount?: number;
  firstLabel?: string;
  firstValue?: number;
  /** Small label above the heading. */
  eyebrow?: string;
  title?: string;
  text?: string;
  /** The figures: { value, label, prefix?, suffix?, decimals?, fill? }. */
  stats?: Stat[];
  /** Length of the count, in milliseconds. */
  duration?: number;
  /** Ticks under each number. 0 hides them. */
  ticks?: number;
  /** Colour theme. */
  theme?: 'dark' | 'light';
  /** Accent colour for the lit ticks. */
  accent?: string;
  className?: string;
}

const ease = (t: number) => (t >= 1 ? 1 : 1 - Math.pow(2, -10 * t));
const format = (s: Stat, v: number) =>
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
  theme = 'dark', // 'dark' | 'light'
  accent = '#F8F966',
  animate = true,
  showLabels = true,
  showTicks = true,
  metricCount = undefined,
  firstLabel = undefined,
  firstValue = undefined,
  className = '',
}: StatsBandProps) {
  if (metricCount !== undefined) stats = stats.slice(0, Math.max(1, metricCount));
  if (firstValue !== undefined || firstLabel !== undefined)
    stats = stats.map((s, i) =>
      i ? s : { ...s, value: firstValue ?? s.value, label: firstLabel ?? s.label },
    );
  const ref = useRef<HTMLElement>(null);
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
        if (!e!.isIntersecting) return;
        io.disconnect();
        const t0 = performance.now();
        const step = (now: number) => {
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
      style={
        {
          fontFamily: 'var(--cg-font-body, system-ui, sans-serif)',
          '--sb-accent': \`var(--cg-accent, \${accent})\`,
        } as CSSProperties
      }
    >
      <style>{styles}</style>
      <div className="stats-band__inner relative mx-auto w-full">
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
            gridTemplateColumns:
              stats.length < 4 ? 'repeat(auto-fit,minmax(min(100%, 210px),1fr))' : undefined,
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
                          data-on={k < lit || undefined}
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