var e=`import { useEffect, useRef, useState, type CSSProperties } from 'react';
import './StatsBand.css';

// The wheel carries a 9 above the 0 and a 0 below the 9, so its overshoot never shows a gap.
const WHEEL = [9, 0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 0];

/** Number drums: each digit rolls in its own window, first when it scrolls into view and again on every change. */
function MechDrum({ text }: { text: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver((entries) => {
      if (!entries.some((e) => e.isIntersecting)) return;
      setOn(true);
      io.disconnect();
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const chars = Array.from(text);
  return (
    <span ref={ref} data-drum={/\\d/.test(text) ? '' : undefined}>
      <span data-drum-text="">{text}</span>
      {chars.map((c, i) =>
        c >= '0' && c <= '9' ? (
          <span key={'d' + (chars.length - i)} data-drum-col="" aria-hidden="true" style={{ '--d': on ? Number(c) : 0, '--i': i } as CSSProperties}>
            <span data-drum-wheel="">
              {WHEEL.map((n, k) => (
                <span key={k}>{n}</span>
              ))}
            </span>
          </span>
        ) : (
          <span key={'t' + (chars.length - i)} aria-hidden="true">
            {c}
          </span>
        ),
      )}
    </span>
  );
}

export interface Stat {
  /** The number to count up to. */
  value: number;
  /** What the number means. */
  label: string;
  prefix?: string;
  suffix?: string;
  /** Digits after the decimal point. */
  decimals?: number;
  /** Set to false for years and other numbers without thousands separators. */
  grouping?: boolean;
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
  /** Anchor for links such as #pricing. */
  id?: string;
  className?: string;
}

const ease = (t: number) => (t >= 1 ? 1 : 1 - Math.pow(2, -10 * t));
const format = (s: Stat, v: number) =>
  \`\${s.prefix ?? ''}\${v.toLocaleString('en-US', { useGrouping: s.grouping ?? true, minimumFractionDigits: s.decimals ?? 0, maximumFractionDigits: s.decimals ?? 0 })}\${s.suffix ?? ''}\`;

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
  accent = '#FF5A1F',
  animate = true,
  showLabels = true,
  showTicks = true,
  metricCount = undefined,
  firstLabel = undefined,
  firstValue = undefined,
  id,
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
    <section id={id} data-mech="stats-band"
      ref={ref}
      className={\`stats-band \${className}\`}
      data-theme={theme}
      style={
        {
          fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)',
          '--sb-accent': \`var(--cg-accent, \${accent})\`,
        } as CSSProperties
      }
    >
      <div className="stats-band__inner">
        <header className="stats-band__head">
          <div>
            {eyebrow && (
              <span
                style={{ fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)' }}
                className="stats-band__eyebrow"
              >
                {eyebrow}
              </span>
            )}
            <h2
              style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif))' }}
              className="stats-band__title"
            >
              {title}
            </h2>
          </div>
          {text && <p className="stats-band__text">{text}</p>}
        </header>
        <dl data-m="pane"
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
                  style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif))' }}
                  className="stats-band__value"
                >
                  <span className="stats-band__sr">{format(s, s.value)}</span>
                  <span
                    style={{
                      fontFamily: 'var(--cg-font-display, var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif))',
                    }}
                    className="stats-band__number"
                    aria-hidden="true"
                  ><MechDrum text={format(s, s.value)} /></span>
                  {showTicks && ticks > 0 && (
                    <span className="stats-band__ticks" aria-hidden="true">
                      {Array.from({ length: ticks }, (_, k) => (
                        <i
                          style={{ height: (18 + (65 * (k + 1)) / ticks + 16 * Math.sin(k * 4 + i * 3)).toFixed(2) + '%' }}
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