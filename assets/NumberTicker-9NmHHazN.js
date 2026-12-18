var e=`import { useEffect, useRef, useState } from 'react';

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
    <span ref={ref} style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))', color: 'var(--cg-fg, revert-layer)' }} className={\`inline-flex items-baseline whitespace-nowrap leading-none tabular-nums \${className}\`} role="img" aria-label={\`\${sign}\${prefix}\${text}\${suffix}\`}>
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
          <span key={\`d\${key}\`} className="inline-block h-[1em] overflow-hidden" aria-hidden="true">
            <span
              className="flex flex-col will-change-transform [transition-property:transform] [transition-timing-function:cubic-bezier(0.16,1,0.3,1)] motion-reduce:!transition-none"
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
    </span>
  );
}
`;export{e as default};