var e=`import { useEffect, useRef, useState } from 'react';

// Keys, drums, latches and the other moving parts.
const mech = \`/* Mechanical parts (docs/DESIGN_SYSTEM.md). */
[data-mech='number-ticker'] {
  --m-a: var(--cg-accent, var(--m-accent-prop, #ff5a1f));
  --m-on: var(--cg-on-accent, oklch(from var(--m-a) clamp(0, (0.64 - l) * 1000, 1) 0 0));
  --m-ground: var(--cg-bg, #0b0b0c);
  --m-face: var(--cg-card, #232328);
  --m-ink: var(--cg-card-fg, var(--cg-fg, #f4f4f5));
  --m-rim: var(--cg-border, #3a3a41);
  --m-edge: color-mix(in oklab, var(--m-face), #000 74%);
  --m-well: color-mix(in oklab, var(--m-ground), #000 40%);
  --m-snap: cubic-bezier(0.3, 1.5, 0.5, 1);
}
[data-mech='number-ticker'][data-theme='light'] {
  --m-ground: var(--cg-bg, #f0f0ef);
  --m-face: var(--cg-card, #ffffff);
  --m-ink: var(--cg-card-fg, var(--cg-fg, #101011));
  --m-rim: var(--cg-border, #cfcfce);
  --m-edge: color-mix(in oklab, var(--m-face), #000 30%);
  --m-well: color-mix(in oklab, var(--m-ground), #000 7%);
}
[data-mech='number-ticker'] {
  gap: 0.04em;
}
[data-mech='number-ticker'] [data-m~='win'] {
  border-radius: min(8px, 0.12em);
  background: linear-gradient(#09090b, #2a2a30 44%, #212126 56%, #09090b);
  color: #fff;
}
[data-mech='number-ticker'] [data-m~='win'] span {
  padding-inline: 0.03em;
}
@media (prefers-reduced-motion: reduce) {
  [data-mech] [data-m],
  [data-mech] [data-m]::before,
  [data-drum-wheel] {
    animation: none !important;
    transition: none !important;
  }
}\`;

const DIGITS = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9'];

/** 12480.5 -> "12,480.50" with your separator and number of decimals. */
const format = (value: number, decimals: number, separator: string) => {
  const [int, frac] = Math.abs(value).toFixed(decimals).split('.');
  const grouped = int!.replace(/\\B(?=(\\d{3})+$)/g, separator);
  return frac ? \`\${grouped}.\${frac}\` : grouped;
};

/**
 * NumberTicker — an odometer. Each digit rolls into place on its own
 * reel when the number scrolls into view, and rolls again whenever the
 * value changes. Inherits your font and colour. Tailwind CSS (v3 or v4). Zero dependencies.
 */
export interface NumberTickerProps {
  value?: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  separator?: string;
  /** Ms per reel. */
  duration?: number;
  /** Ms between reels, starting from the right. */
  stagger?: number;
  className?: string;
}

export default function NumberTicker({
  value = 12480,
  decimals = 0,
  prefix = '',
  suffix = '',
  separator = ',',
  duration = 1600,
  stagger = 70,
  className = '',
}: NumberTickerProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e!.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const text = format(value, decimals, separator);
  const sign = value < 0 ? '-' : '';
  const chars = Array.from(text);
  let digitFromEnd = chars.filter((c) => c >= '0' && c <= '9').length;

  return (
    <span data-mech="number-ticker" ref={ref} style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif))', color: 'var(--cg-fg, revert-layer)' }} className={\`inline-flex items-baseline whitespace-nowrap leading-none tabular-nums \${className}\`} role="img" aria-label={\`\${sign}\${prefix}\${text}\${suffix}\`}>
      <span aria-hidden="true">{sign + prefix}</span>
      {chars.map((ch, i) => {
        const key = chars.length - i; // keyed from the right, so reels survive a change in length
        if (ch < '0' || ch > '9') {
          return (
            <span key={\`s\${key}\`} aria-hidden="true">
              {ch}
            </span>
          );
        }
        digitFromEnd--;
        return (
          <span data-m="win" key={\`d\${key}\`} className="inline-block h-[1em] overflow-hidden" aria-hidden="true">
            <span
              className="flex flex-col will-change-transform [transition-property:transform] [transition-timing-function:cubic-bezier(0.2,0.8,0.2,1)] motion-reduce:!transition-none"
              style={{
                transform: \`translateY(\${shown ? -Number(ch) * 10 : 0}%)\`,
                transitionDuration: \`\${duration}ms\`,
                transitionDelay: \`\${digitFromEnd * stagger}ms\`,
              }}
            >
              {DIGITS.map((d) => (
                <span key={d} className="block h-[1em] text-center leading-none">
                  {d}
                </span>
              ))}
            </span>
          </span>
        );
      })}
      <span aria-hidden="true">{suffix}</span>
    <style>{mech}</style></span>
  );
}
`;export{e as default};