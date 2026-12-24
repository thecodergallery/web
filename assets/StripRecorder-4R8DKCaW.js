var e=`import { useState, type CSSProperties } from 'react';
import './StripRecorder.css';

export interface RecorderSeries {
  name: string;
  values: number[];
}

const WHEEL = [9, 0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 0];

// Digits roll in their own windows. Screen readers get the plain text.
function MechDrum({ text }: { text: string }) {
  return (
    <span data-drum="">
      <span data-sr="">{text}</span>
      {Array.from(text).map((c, i) =>
        c >= '0' && c <= '9' ? (
          <span key={i - text.length} data-drum-col="" aria-hidden="true">
            <span data-drum-wheel="" style={{ '--d': Number(c), '--i': i } as CSSProperties}>
              {WHEEL.map((d, k) => (
                <span key={k}>{d}</span>
              ))}
            </span>
          </span>
        ) : (
          <span key={i - text.length} aria-hidden="true">
            {c}
          </span>
        ),
      )}
    </span>
  );
}

const nice = (value: number) => {
  const size = 10 ** Math.floor(Math.log10(value || 1));
  return ([1, 2, 4, 6, 8, 10].find((n) => n * size >= value) ?? 10) * size;
};
const print = (value: number, decimals: number) =>
  value.toLocaleString('en-US', { minimumFractionDigits: decimals, maximumFractionDigits: decimals });

export interface StripRecorderProps {
  title?: string;
  text?: string;
  /** One to four lines: { name, values }. The first uses the accent. */
  series?: RecorderSeries[];
  /** One label per value. */
  labels?: string[];
  /** Printed before and after every number. */
  prefix?: string;
  unit?: string;
  decimals?: number;
  /** Straight lines or steps. */
  shape?: 'line' | 'step';
  /** Fills the space under each line. */
  fill?: boolean;
  /** Shows the change since the first reading. */
  showChange?: boolean;
  /** Where the needle starts. Defaults to the last reading. */
  defaultIndex?: number;
  height?: number;
  onIndexChange?: (index: number) => void;
  /** Colour theme. */
  theme?: 'dark' | 'light';
  /** Accent for what is on or selected. Text on it turns black or white by itself. */
  accent?: string;
  /** Anchor for links such as #pricing. */
  id?: string;
  className?: string;
}

const W = 600;
const H = 240;

// An area chart on recorder paper. Slide the needle and every reading rolls to that moment; press a reading to lift its pen.
export default function StripRecorder({
  title = 'Response time',
  text = 'Last 30 minutes',
  series = [
    { name: 'Slowest 1%', values: [188, 192, 201, 240, 226, 204, 198, 214, 268, 312, 286, 241, 220, 208, 204] },
    { name: 'Slowest 5%', values: [94, 96, 99, 118, 110, 101, 97, 104, 126, 148, 139, 119, 108, 101, 98] },
    { name: 'Typical', values: [21, 22, 22, 25, 24, 22, 21, 23, 27, 31, 29, 25, 23, 22, 21] },
  ],
  labels = Array.from({ length: 15 }, (_, i) => \`13:\${String(6 + i * 2).padStart(2, '0')}\`),
  prefix = '',
  unit = 'ms',
  decimals = 0,
  shape = 'line',
  fill = true,
  showChange = true,
  defaultIndex,
  height = 260,
  onIndexChange,
  theme = 'dark',
  accent = '#FF5A1F',
  id,
  className = '',
}: StripRecorderProps) {
  const pens = series.slice(0, 4);
  const count = Math.max(0, ...pens.map((s) => s.values.length));
  const last = Math.max(0, count - 1);
  const [index, setIndex] = useState(defaultIndex ?? last);
  const [lifted, setLifted] = useState<string[]>([]);
  const at = Math.min(Math.max(0, index), last);
  const drawn = pens.filter((s) => !lifted.includes(s.name));
  const top = nice(Math.max(1, ...drawn.flatMap((s) => s.values)));
  const low = Math.min(0, ...drawn.flatMap((s) => s.values));
  const x = (i: number) => (last ? (i / last) * W : W / 2);
  const y = (v: number) => H - ((v - low) / (top - low)) * H;
  const line = (values: number[]) =>
    values
      .map((v, i) => (i === 0 ? \`M\${x(0)} \${y(v)}\` : shape === 'step' ? \`H\${x(i)}V\${y(v)}\` : \`L\${x(i)} \${y(v)}\`))
      .join('');
  const move = (i: number) => {
    if (i === at || i < 0 || i > last) return;
    setIndex(i);
    onIndexChange?.(i);
  };
  const marks = [1, 0.75, 0.5, 0.25, 0].map((n) => low + (top - low) * n);
  // As many decimals as the lines of the scale really need.
  const places = [0, 1, 2].find((n) => marks.every((m) => Math.abs(m * 10 ** n - Math.round(m * 10 ** n)) < 1e-6)) ?? 3;
  return (
    <section data-mech="strip-recorder" id={id}
      className={\`strip-recorder \${className}\`}
      data-theme={theme}
      aria-label={title}
      style={
        {
          '--m-accent-prop': accent,
          '--sr-x': \`\${last ? (at / last) * 100 : 50}%\`,
          '--sr-h': \`\${height}px\`,
          '--sr-n': pens.length,
        } as CSSProperties
      }
    >
      <div data-panel="" data-m="pane">
        <div data-head="">
          <div>
            <h2>{title}</h2>
            {text && <p>{text}</p>}
          </div>
          <span className="sr-time" data-m="well">
            {labels[at] ?? at + 1}
          </span>
        </div>
        <ul className="sr-pens">
          {pens.map((s, i) => {
            const value = s.values[at] ?? 0;
            const first = s.values[0] ?? 0;
            const change = first ? ((value - first) / Math.abs(first)) * 100 : 0;
            const on = !lifted.includes(s.name);
            return (
              <li key={s.name} data-pen={i}>
                <button
                  type="button"
                  data-m="key"
                  aria-pressed={on}
                  onClick={() => setLifted(on ? [...lifted, s.name] : lifted.filter((n) => n !== s.name))}
                >
                  <span className="sr-name">
                    <svg viewBox="0 0 22 6" aria-hidden="true">
                      <path d="M0 3H22" />
                    </svg>
                    {s.name}
                  </span>
                  <span className="sr-value">
                    {value < 0 && '-'}
                    {prefix}
                    <MechDrum text={print(Math.abs(value), decimals)} />
                    {unit && <small>{unit}</small>}
                  </span>
                  {showChange && (
                    <span className="sr-change">
                      {change > 0 ? '+' : ''}
                      {change.toFixed(1)}%<span data-sr=""> since {labels[0] ?? 'the start'}</span>
                    </span>
                  )}
                </button>
              </li>
            );
          })}
        </ul>
        <div className="sr-chart">
          <div className="sr-scale" aria-hidden="true">
            {marks.map((m) => (
              <span key={m}>{print(m, places)}</span>
            ))}
          </div>
          <div
            className="sr-paper"
            onPointerDown={(e) => {
              const box = e.currentTarget.getBoundingClientRect();
              move(Math.round(((e.clientX - box.left) / box.width) * last));
            }}
            onPointerMove={(e) => {
              if (e.pointerType !== 'mouse') return;
              const box = e.currentTarget.getBoundingClientRect();
              move(Math.round(((e.clientX - box.left) / box.width) * last));
            }}
          >
            <svg viewBox={\`0 0 \${W} \${H}\`} preserveAspectRatio="none" aria-hidden="true">
              {marks.map((m) => (
                <path key={m} className="sr-rule" d={\`M0 \${y(m)}H\${W}\`} />
              ))}
              {pens.map((s, i) => {
                const d = line(s.values);
                return (
                  <g key={s.name} data-pen={i} data-off={lifted.includes(s.name) || undefined}>
                    {fill && <path className="sr-fill" d={\`\${d}L\${x(s.values.length - 1)} \${H}L0 \${H}Z\`} />}
                    <path className="sr-line" d={d} />
                  </g>
                );
              })}
            </svg>
            <span className="sr-needle" aria-hidden="true">
              {pens.map(
                (s, i) =>
                  !lifted.includes(s.name) && (
                    <i key={s.name} data-pen={i} style={{ top: \`\${(y(s.values[at] ?? 0) / H) * 100}%\` }} />
                  ),
              )}
            </span>
          </div>
        </div>
        <input
          type="range"
          className="sr-fader"
          data-m="fader"
          min={0}
          max={last}
          value={at}
          aria-label={\`\${title}, reading\`}
          aria-valuetext={\`\${labels[at] ?? at + 1}: \${drawn
            .map((s) => \`\${s.name} \${prefix}\${print(s.values[at] ?? 0, decimals)} \${unit}\`.trim())
            .join(', ')}\`}
          onChange={(e) => move(Number(e.target.value))}
        />
        <div className="sr-ends" aria-hidden="true">
          <span>{labels[0]}</span>
          <span>{labels[last]}</span>
        </div>
        <div data-sr="">
          <table>
            <caption>{title}</caption>
            <thead>
              <tr>
                <th scope="col">Reading</th>
                {pens.map((s) => (
                  <th key={s.name} scope="col">
                    {s.name}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {Array.from({ length: count }, (_, i) => (
                <tr key={i}>
                  <th scope="row">{labels[i] ?? i + 1}</th>
                  {pens.map((s) => (
                    <td key={s.name}>{s.values[i]}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
`;export{e as default};