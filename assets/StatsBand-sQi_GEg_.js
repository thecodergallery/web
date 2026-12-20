var e=`import { useEffect, useRef, useState, type CSSProperties } from 'react';

const STYLES = \`[data-stats-band]{--sb-bg:var(--cg-bg, #0a0a0a);--sb-fg:var(--cg-fg, #ffffff);--sb-muted:var(--cg-muted, #a3a3a3);--sb-line:var(--cg-border, #262626)}
[data-stats-band][data-theme='light']{--sb-bg:var(--cg-bg, #ffffff);--sb-fg:var(--cg-fg, #0a0a0a);--sb-muted:var(--cg-muted, #525252);--sb-line:var(--cg-border, #e5e5e5)}
[data-sb-ticks] i{flex:1;height:12px;border-radius:1px;background:var(--sb-line);transition:background-color 0.25s,transform 0.25s}
[data-sb-ticks] i[data-on]{background:var(--sb-accent);transform:scaleY(1.35)}
@container (min-width:760px){[data-sb-head]{grid-template-columns:minmax(0,1.2fr) minmax(0,0.8fr);align-items:end}}
@container (min-width:920px){[data-sb-grid]{grid-template-columns:repeat(4,minmax(0,1fr))}}
[data-stats-band] h2 {font-weight: 600; letter-spacing: -.04em;}
[data-stats-band][data-theme='dark'] {--sb-muted: var(--cg-muted, #a3a3a3); --sb-line: var(--cg-border, #262626);}\`;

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
 * Dark or light theme. Tailwind CSS (v3 or v4). Zero dependencies.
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
  accent = '#2563EB',
  animate = true,
  showLabels = true,
  showTicks = true,
  metricCount = undefined,
  firstLabel = undefined,
  firstValue = undefined,
  className = '',
}: StatsBandProps) {
  if (metricCount !== undefined) stats = stats.slice(0, Math.max(1, metricCount));
  if (firstValue !== undefined || firstLabel !== undefined) stats = stats.map((s,i) => i ? s : {...s, value:firstValue ?? s.value,label:firstLabel ?? s.label});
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
      data-stats-band=""
      className={\`[container-type:inline-size] bg-[var(--sb-bg)] text-[color:var(--sb-fg)] \${className}\`}
      data-theme={theme}
      style={{ fontFamily: 'var(--cg-font-body, revert-layer)', '--sb-accent': \`var(--cg-accent, \${accent})\` } as CSSProperties}
    >
      <style>{STYLES}</style>
      <div className="max-w-[1240px] mx-auto p-[clamp(64px,9cqi,120px)_clamp(20px,5cqi,56px)]">
        <header data-sb-head="" className="grid gap-[20px] mb-[clamp(40px,6cqi,80px)]">
          <div>
            {eyebrow && <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="inline-flex items-center gap-2.5 [font-size:14px] font-medium text-[color:var(--sb-muted)] before:content-[''] before:flex-none before:size-2 before:rounded-[2px] before:bg-[var(--sb-accent)]">{eyebrow}</span>}
            <h2 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="max-w-[14em] m-[18px_0_0] [font-size:clamp(2.2rem,5.2cqi,3.75rem)] font-semibold leading-none tracking-[-0.04em]">{title}</h2>
          </div>
          {text && <p className="max-w-[26em] m-0 text-[color:var(--sb-muted)] [font-size:clamp(1rem,1.5cqi,1.125rem)] leading-[1.55]">{text}</p>}
        </header>
        <dl style={{gridTemplateColumns:stats.length < 4 ? "repeat(auto-fit,minmax(min(100%, 210px),1fr))" : undefined}} data-sb-grid="" className="grid grid-cols-[repeat(2,minmax(0,1fr))] gap-[clamp(32px,4cqi,48px)_clamp(20px,3cqi,40px)] m-0">
          {stats.map((s, i) => {
            const lit = Math.round(p * Math.min(1, Math.max(0, s.fill ?? 1)) * ticks);
            return (
              <div key={i} className="flex flex-col-reverse justify-end gap-[14px] pt-[22px] [border-top:1px_solid_var(--sb-line)]">
                {showLabels && (<dt className="text-[color:var(--sb-muted)] [font-size:15px] leading-[1.4]">{s.label}</dt>)}
                <dd style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="flex flex-col gap-[18px] m-0">
                  <span className="absolute w-[1px] h-[1px] overflow-hidden [clip-path:inset(50%)] whitespace-nowrap">{format(s, s.value)}</span>
                  <span
                    className="[font-size:clamp(2.5rem,6.4cqi,5rem)] font-semibold tabular-nums leading-none tracking-[-0.05em] whitespace-nowrap"
                    aria-hidden="true"
                  >
                    {format(s, s.value * p)}
                  </span>
                  {showTicks && ticks > 0 && (
                    <span data-sb-ticks="" className="flex gap-[3px]" aria-hidden="true">
                      {Array.from({ length: ticks }, (_, k) => (
                        <i key={k} data-on={k < lit || undefined} />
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