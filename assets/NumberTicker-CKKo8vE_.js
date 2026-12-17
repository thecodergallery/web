var e=`import { useEffect, useRef, useState } from 'react';\r
\r
const DIGITS = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9'];\r
\r
/** 12480.5 -> "12,480.50" with your separator and number of decimals. */\r
const format = (value: number, decimals: number, separator: string) => {\r
  const [int, frac] = Math.abs(value).toFixed(decimals).split('.');\r
  const grouped = int!.replace(/\\B(?=(\\d{3})+$)/g, separator);\r
  return frac ? \`\${grouped}.\${frac}\` : grouped;\r
};\r
\r
/**\r
 * NumberTicker — an odometer. Each digit rolls into place on its own\r
 * reel when the number scrolls into view, and rolls again whenever the\r
 * value changes. Inherits your font and colour. Tailwind CSS (v3 or v4). Zero dependencies.\r
 */\r
export interface NumberTickerProps {\r
  value?: number;\r
  decimals?: number;\r
  prefix?: string;\r
  suffix?: string;\r
  separator?: string;\r
  /** Ms per reel. */\r
  duration?: number;\r
  /** Ms between reels, starting from the right. */\r
  stagger?: number;\r
  className?: string;\r
}\r
\r
export default function NumberTicker({\r
  value = 12480,\r
  decimals = 0,\r
  prefix = '',\r
  suffix = '',\r
  separator = ',',\r
  duration = 1600,\r
  stagger = 70,\r
  className = '',\r
}: NumberTickerProps) {\r
  const ref = useRef<HTMLSpanElement>(null);\r
  const [shown, setShown] = useState(false);\r
\r
  useEffect(() => {\r
    const el = ref.current;\r
    if (!el) return;\r
    const io = new IntersectionObserver(\r
      ([e]) => {\r
        if (e!.isIntersecting) {\r
          setShown(true);\r
          io.disconnect();\r
        }\r
      },\r
      { threshold: 0.4 },\r
    );\r
    io.observe(el);\r
    return () => io.disconnect();\r
  }, []);\r
\r
  const text = format(value, decimals, separator);\r
  const sign = value < 0 ? '-' : '';\r
  const chars = Array.from(text);\r
  let digitFromEnd = chars.filter((c) => c >= '0' && c <= '9').length;\r
\r
  return (\r
    <span ref={ref} style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))', color: 'var(--cg-fg, revert-layer)' }} className={\`inline-flex items-baseline whitespace-nowrap leading-none tabular-nums \${className}\`} role="img" aria-label={\`\${sign}\${prefix}\${text}\${suffix}\`}>\r
      <span aria-hidden="true">{sign + prefix}</span>\r
      {chars.map((ch, i) => {\r
        const key = chars.length - i; // keyed from the right, so reels survive a change in length\r
        if (ch < '0' || ch > '9') {\r
          return (\r
            <span key={\`s\${key}\`} aria-hidden="true">\r
              {ch}\r
            </span>\r
          );\r
        }\r
        digitFromEnd--;\r
        return (\r
          <span key={\`d\${key}\`} className="inline-block h-[1em] overflow-hidden" aria-hidden="true">\r
            <span\r
              className="flex flex-col will-change-transform [transition-property:transform] [transition-timing-function:cubic-bezier(0.16,1,0.3,1)] motion-reduce:!transition-none"\r
              style={{\r
                transform: \`translateY(\${shown ? -Number(ch) * 10 : 0}%)\`,\r
                transitionDuration: \`\${duration}ms\`,\r
                transitionDelay: \`\${digitFromEnd * stagger}ms\`,\r
              }}\r
            >\r
              {DIGITS.map((d) => (\r
                <span key={d} className="block h-[1em] text-center leading-none">\r
                  {d}\r
                </span>\r
              ))}\r
            </span>\r
          </span>\r
        );\r
      })}\r
      <span aria-hidden="true">{suffix}</span>\r
    </span>\r
  );\r
}\r
`;export{e as default};