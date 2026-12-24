var e=`import { useEffect, useRef, useState } from 'react';
import './NumberTicker.css';

const DIGITS = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9'];

/** 12480.5 -> "12,480.50" with your separator and number of decimals. */
const format = (value, decimals, separator) => {
  const [int, frac] = Math.abs(value).toFixed(decimals).split('.');
  const grouped = int.replace(/\\B(?=(\\d{3})+$)/g, separator);
  return frac ? \`\${grouped}.\${frac}\` : grouped;
};

/**
 * NumberTicker — an odometer. Each digit rolls into place on its own
 * reel when the number scrolls into view, and rolls again whenever the
 * value changes. Inherits your font and colour. Zero dependencies.
 */
/** @param {Record<string, any>} props */
export default function NumberTicker({
  value = 12480,
  decimals = 0,
  prefix = '',
  suffix = '',
  separator = ',',
  duration = 1600, // ms per reel
  stagger = 70, // ms between reels, starting from the right
  className = '',
}) {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold: 0.4 },
    );
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);

  const text = format(value, decimals, separator);
  const sign = value < 0 ? '-' : '';
  const chars = Array.from(text);
  let digitFromEnd = chars.filter((c) => c >= '0' && c <= '9').length;

  return (
    <span
      data-mech="number-ticker"
      ref={ref}
      style={{
        fontFamily:
          'var(--cg-font-display, var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif))',
        color: 'var(--cg-fg, revert-layer)',
      }}
      className={\`number-ticker \${className}\`}
      role="img"
      aria-label={\`\${sign}\${prefix}\${text}\${suffix}\`}
    >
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
          <span data-m="win" key={\`d\${key}\`} className="number-ticker__window" aria-hidden="true">
            <span
              className="number-ticker__reel"
              style={{
                transform: \`translateY(\${shown ? -Number(ch) * 10 : 0}%)\`,
                transitionDuration: \`\${duration}ms\`,
                transitionDelay: \`\${digitFromEnd * stagger}ms\`,
              }}
            >
              {DIGITS.map((d) => (
                <span key={d}>{d}</span>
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