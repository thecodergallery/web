var e=`import { useEffect, useRef, useState, type CSSProperties } from 'react';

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

// Keys, drums, latches and the other moving parts.
const mech = \`/* Mechanical parts (docs/DESIGN_SYSTEM.md). */
[data-mech='stats-band'] {
  --m-a: var(--sb-accent);
  --m-on: var(--cg-on-accent, oklch(from var(--m-a) clamp(0, (0.64 - l) * 1000, 1) 0 0));
  --m-ground: var(--cg-bg, #0b0b0c);
  --m-face: var(--cg-card, #232328);
  --m-ink: var(--cg-card-fg, var(--cg-fg, #f4f4f5));
  --m-rim: var(--cg-border, #3a3a41);
  --m-edge: color-mix(in oklab, var(--m-face), #000 74%);
  --m-well: color-mix(in oklab, var(--m-ground), #000 40%);
  --m-snap: cubic-bezier(0.3, 1.5, 0.5, 1);
}
[data-mech='stats-band'][data-theme='light'] {
  --m-ground: var(--cg-bg, #f0f0ef);
  --m-face: var(--cg-card, #ffffff);
  --m-ink: var(--cg-card-fg, var(--cg-fg, #101011));
  --m-rim: var(--cg-border, #cfcfce);
  --m-edge: color-mix(in oklab, var(--m-face), #000 30%);
  --m-well: color-mix(in oklab, var(--m-ground), #000 7%);
}
/* Drum: every digit rolls in its own window. */
[data-drum] {
  display: inline-flex;
  align-items: center;
  gap: 0.05em;
  font-family: var(--cg-font-mono, Geist Mono Variable, Geist Mono, ui-monospace, SFMono-Regular, Menlo, monospace);
  letter-spacing: 0;
  line-height: 1.25;
  white-space: nowrap;
}
[data-drum] > span {
  white-space: pre;
}
[data-drum-text] {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
}
[data-drum-col] {
  display: inline-block;
  width: 0.76em;
  height: 1.25em;
  overflow: hidden;
  border-radius: min(6px, 0.14em);
  background: linear-gradient(#09090b, #2a2a30 44%, #212126 56%, #09090b);
  color: #fff;
}
[data-drum-wheel] {
  display: block;
  transform: translateY(calc(-1.25em * (var(--d) + 1)));
  transition: transform 0.9s cubic-bezier(0.2, 1.12, 0.3, 1) calc(var(--i) * 60ms);
}
[data-drum-wheel] > span {
  display: block;
  height: 1.25em;
  text-align: center;
}
@media (prefers-reduced-motion: reduce) {
  [data-mech] [data-m],
  [data-mech] [data-m]::before,
  [data-drum-wheel] {
    animation: none !important;
    transition: none !important;
  }
}\`;

const styles = \`.stats-band {
  --paper: var(--cg-bg, #f0f0ef);
  --ink: var(--cg-fg, #101011);
  --muted: var(--cg-muted, #57575c);
  --line: var(--cg-border, #d2d2d1);
  --a: var(--sb-accent);
  --soft: var(--cg-card, color-mix(in srgb, var(--ink) 5%, var(--paper)));
  container-type: inline-size;
  color: var(--ink);
  background: var(--paper);
  font: 16px/1.5 var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif);
  overflow-wrap: anywhere;
}
.stats-band[data-theme='dark'] {
  --paper: var(--cg-bg, #0b0b0c);
  --ink: var(--cg-fg, #f4f4f5);
  --muted: var(--cg-muted, #a3a3ab);
  --line: var(--cg-border, #2f2f35);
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
  max-width: var(--cg-section-max, 1240px);
  margin: auto;
  padding: var(--cg-section-y, clamp(64px, 9cqi, 120px)) var(--cg-section-x, clamp(20px, 5cqi, 56px));
}
.stats-band h2 {
  font-family: var(--cg-font-display, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif);
  font-weight: 600;
  font-size: var(--cg-title-size, clamp(2.2rem, 5.2cqi, 3.75rem));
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
  font: 600 13px/1.4 Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif;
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
      <style>{styles}</style>
      <div className="stats-band__inner relative mx-auto w-full">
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
    <style>{mech}</style></section>
  );
}
`;export{e as default};