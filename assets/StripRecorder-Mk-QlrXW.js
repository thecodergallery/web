var e=`import { useState, type CSSProperties } from 'react';

// Scoped styles, container queries and motion.
const styles = \`/* Strip Recorder: CoderGallery Mechanical. An area chart with a sliding needle and rolling readings. */
.strip-recorder-tw {
  /* Mechanical tokens: the same block opens every Mechanical component (docs/DESIGN_SYSTEM.md). */
  --m-accent: var(--cg-accent, var(--m-accent-prop, #ff5a1f));
  --m-on: var(--cg-on-accent, oklch(from var(--m-accent) clamp(0, (0.64 - l) * 1000, 1) 0 0));
  --m-bg: var(--cg-bg, #0b0b0c);
  --m-fg: var(--cg-fg, #f4f4f5);
  --m-muted: var(--cg-muted, #a3a3ab);
  --m-line: var(--cg-border, #2f2f35);
  --m-key: var(--cg-card, #232328);
  --m-key-fg: var(--cg-card-fg, var(--m-fg));
  --m-edge: color-mix(in oklab, var(--m-key), #000 72%);
  --m-well: color-mix(in oklab, var(--m-bg), #000 45%);
  --m-knob: color-mix(in oklab, var(--m-key), var(--m-fg) 38%);
  --m-down: color-mix(in oklab, var(--m-accent), #000 48%);
  --m-r1: 6px;
  --m-r2: 10px;
  --m-r3: 16px;
  --m-snap: cubic-bezier(0.3, 1.5, 0.5, 1);
  --m-roll: cubic-bezier(0.2, 1.12, 0.3, 1);
  --m-glide: cubic-bezier(0.2, 0.8, 0.2, 1);
  --m-body: var(--cg-font-body, "Geist Variable", Geist, ui-sans-serif, system-ui, sans-serif);
  --m-display: var(--cg-font-display, var(--m-body));
  --m-mono: var(--cg-font-mono, "Geist Mono Variable", "Geist Mono", ui-monospace, SFMono-Regular, Menlo, monospace);
  container-type: inline-size;
  width: 100%;
  box-sizing: border-box;
  /* Section spacing only when it spans the page. In a column or grid the parent sets the gaps, so this is 0. */
  --m-wide: calc((100% - 100vw + 20px) * 999);
  padding: var(--cg-section-y, clamp(0px, var(--m-wide), clamp(64px, 9cqi, 120px)))
    var(--cg-section-x, clamp(0px, var(--m-wide), clamp(20px, 5cqi, 56px)));
  color: var(--m-fg);
  font: 400 16px/1.5 var(--m-body);
  text-align: left;
  &[data-theme="light"] {
    --m-bg: var(--cg-bg, #f0f0ef);
    --m-fg: var(--cg-fg, #101011);
    --m-muted: var(--cg-muted, #57575c);
    --m-line: var(--cg-border, #d2d2d1);
    --m-key: var(--cg-card, #ffffff);
    --m-edge: color-mix(in oklab, var(--m-key), #000 30%);
    --m-well: color-mix(in oklab, var(--m-bg), #000 9%);
    --m-knob: var(--m-key);
  }
  & * {
    box-sizing: border-box;
  }
  & :is(h2, h3, h4, p, ul, ol, dl, dd, fieldset, legend) {
    margin: 0;
    padding: 0;
    border: 0;
    list-style: none;
  }
  & :is(button, input, textarea) {
    font: inherit;
    color: inherit;
  }
  & button {
    cursor: pointer;
    touch-action: manipulation;
    -webkit-tap-highlight-color: transparent;
  }
  & :is(a, button, input, textarea, [tabindex="0"]):focus-visible,
  & [data-m~="key"]:has(> input:focus-visible) {
    outline: 3px solid var(--cg-focus, var(--m-fg));
    outline-offset: 3px;
  }
  & [data-sr] {
    position: absolute;
    width: 1px;
    height: 1px;
    margin: 0;
    overflow: hidden;
    clip-path: inset(50%);
    white-space: nowrap;
  }
  & [data-panel] {
    position: relative;
    margin-inline: auto;
    padding: clamp(18px, 4cqi, 32px);
    border: 1px solid var(--m-line);
    border-radius: var(--m-r3);
    background: color-mix(in oklab, var(--m-bg), var(--m-key) 45%);
    box-shadow: 0 8px 0 var(--m-edge);
  }
  & [data-head] {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 12px 24px;
    margin-bottom: clamp(18px, 3.4cqi, 28px);
  }
  & [data-head] h2 {
    font: 600 clamp(20px, 3.4cqi, 26px) / 1.15 var(--m-display);
    letter-spacing: -0.025em;
    text-wrap: balance;
  }
  & [data-head] p {
    margin-top: 4px;
    color: var(--m-muted);
    font-size: 15px;
  }
  & [data-m~="key"] {
    border: 1px solid var(--m-line);
    border-radius: var(--m-r2);
    background: var(--m-key);
    color: var(--m-key-fg);
    box-shadow: 0 4px 0 var(--m-edge);
    transition:
      translate 0.18s var(--m-snap),
      box-shadow 0.18s var(--m-snap),
      background-color 0.18s,
      color 0.18s;
  }
  & [data-m~="key"]:active {
    box-shadow: 0 1px 0 var(--m-edge);
    translate: 0 3px;
  }
  & [data-m~="key"]:is([data-on], [aria-pressed="true"], :has(> input:checked)) {
    border-color: var(--m-accent);
    background: var(--m-accent);
    color: var(--m-on);
    box-shadow: 0 1px 0 var(--m-down);
    translate: 0 3px;
  }
  & [data-m~="key"]:is(:disabled, [aria-disabled="true"]) {
    color: var(--m-muted);
    box-shadow: 0 1px 0 var(--m-edge);
    translate: 0 3px;
    cursor: default;
  }
  & [data-m~="action"] {
    min-height: 44px;
    padding: 8px 18px;
    font-weight: 600;
  }
  & [data-m~="main"]:not(:disabled) {
    border-color: var(--m-accent);
    background: var(--m-accent);
    color: var(--m-on);
    box-shadow: 0 4px 0 var(--m-down);
  }
  & [data-m~="main"]:not(:disabled):active,
  & [data-m~="main"][data-down] {
    box-shadow: 0 1px 0 var(--m-down);
    translate: 0 3px;
  }
  & [data-m~="well"] {
    border: 1px solid var(--m-line);
    border-radius: var(--m-r2);
    background: var(--m-well);
    box-shadow: inset 0 2px 5px rgb(0 0 0 / 0.22);
  }
  & [data-drum] {
    display: inline-flex;
    align-items: center;
    gap: 0.05em;
    font-family: var(--m-mono);
    line-height: 1.25;
    letter-spacing: 0;
    white-space: pre;
  }
  & [data-drum-col] {
    display: inline-block;
    width: 0.78em;
    height: 1.25em;
    overflow: hidden;
    border-radius: min(var(--m-r1), 0.14em);
    background: #0c0c0e;
    color: #fff;
    box-shadow: inset 0 0 0 1px rgb(255 255 255 / 0.09);
  }
  & [data-drum-wheel] {
    display: block;
    transform: translateY(calc(-1.25em * (var(--d) + 1)));
    transition: transform 0.7s var(--m-roll) calc(var(--i) * 45ms);
  }
  & [data-drum-wheel] > span {
    display: block;
    height: 1.25em;
    text-align: center;
  }
  & [data-m~="fader"] {
    -webkit-appearance: none;
    appearance: none;
    display: block;
    width: 100%;
    height: 44px;
    margin: 0;
    background: linear-gradient(var(--m-line), var(--m-line)) center / 100% 6px no-repeat;
    cursor: grab;
  }
  & [data-m~="fader"]::-webkit-slider-thumb {
    -webkit-appearance: none;
    width: 22px;
    height: 32px;
    border: 1px solid var(--m-line);
    border-radius: var(--m-r1);
    background: linear-gradient(90deg, transparent 9px, var(--m-accent) 9px 11px, transparent 11px) var(--m-knob);
    box-shadow: 0 3px 0 var(--m-edge);
  }
  & [data-m~="fader"]::-moz-range-thumb {
    width: 20px;
    height: 30px;
    border: 1px solid var(--m-line);
    border-radius: var(--m-r1);
    background: linear-gradient(90deg, transparent 9px, var(--m-accent) 9px 11px, transparent 11px) var(--m-knob);
    box-shadow: 0 3px 0 var(--m-edge);
  }
  & [data-panel] {
    max-width: 860px;
  }
  & .sr-time {
    min-width: 86px;
    padding: 7px 14px;
    font: 500 17px var(--m-mono);
    text-align: center;
  }
  /* The first pen has the accent. The others differ by shade and by dash, so colour is never the only clue. */
  & [data-pen="0"] {
    --sr-ink: var(--m-accent);
  }
  & [data-pen="1"] {
    --sr-ink: var(--m-fg);
    --sr-dash: 0;
  }
  & [data-pen="2"] {
    --sr-ink: var(--m-muted);
    --sr-dash: 7 4;
  }
  & [data-pen="3"] {
    --sr-ink: var(--m-fg);
    --sr-dash: 2 4;
  }
  & .sr-pens {
    display: grid;
    grid-template-columns: repeat(var(--sr-n), minmax(0, 1fr));
    gap: 12px;
  }
  & .sr-pens li {
    display: grid;
  }
  & .sr-pens button {
    display: grid;
    gap: 4px;
    align-content: start;
    padding: 12px 14px;
    text-align: left;
  }
  & .sr-pens button[aria-pressed="true"] {
    border-color: var(--m-line);
    background: var(--m-key);
    color: var(--m-key-fg);
    box-shadow: 0 1px 0 var(--m-edge);
  }
  & .sr-pens button[aria-pressed="false"] {
    color: var(--m-muted);
  }
  & .sr-name {
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: 15px;
    overflow-wrap: anywhere;
  }
  & .sr-name svg {
    flex: none;
    width: 22px;
    height: 6px;
  }
  & :is(.sr-name path, .sr-line) {
    fill: none;
    stroke: var(--sr-ink);
    stroke-width: 3;
    stroke-dasharray: var(--sr-dash, 0);
  }
  & .sr-value {
    display: flex;
    align-items: center;
    gap: 5px;
    font: 500 clamp(20px, 3.8cqi, 28px) / 1.3 var(--m-mono);
  }
  & .sr-value small {
    color: var(--m-muted);
    font: 400 15px var(--m-body);
  }
  & .sr-change {
    color: var(--m-muted);
    font: 500 14px var(--m-mono);
  }
  & .sr-chart {
    display: flex;
    gap: 10px;
    margin-top: 22px;
  }
  & .sr-scale {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    min-width: 30px;
    margin-block: -9px;
    color: var(--m-muted);
    font: 500 13px/18px var(--m-mono);
    text-align: right;
  }
  & .sr-paper {
    position: relative;
    flex: 1;
    min-width: 0;
    height: var(--sr-h);
    cursor: ew-resize;
    touch-action: pan-y;
  }
  & .sr-paper svg {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    overflow: visible;
  }
  & .sr-paper path {
    vector-effect: non-scaling-stroke;
  }
  & .sr-rule {
    stroke: var(--m-line);
  }
  & .sr-line {
    stroke-width: 2.5;
    stroke-linejoin: round;
  }
  & .sr-fill {
    fill: var(--sr-ink);
    opacity: 0.12;
  }
  & .sr-paper g {
    transform-origin: bottom;
    transition:
      opacity 0.18s,
      transform 0.3s var(--m-snap);
  }
  & .sr-paper g[data-off] {
    opacity: 0;
    transform: translateY(-14px);
  }
  & .sr-needle {
    position: absolute;
    top: -8px;
    bottom: -16px;
    left: var(--sr-x);
    width: 2px;
    margin-left: -1px;
    background: var(--m-fg);
    transition: left 0.16s var(--m-snap);
    pointer-events: none;
  }
  & .sr-needle i {
    position: absolute;
    left: -5px;
    width: 12px;
    height: 12px;
    margin-top: 2px;
    border: 2px solid var(--m-bg);
    border-radius: 3px;
    background: var(--sr-ink);
    transition: top 0.16s var(--m-snap);
  }
  /* The thumb is 22px wide, so the track sticks out by half of it to line up with the needle. */
  & .sr-fader {
    width: calc(100% - 40px + 22px);
    margin: 4px 0 0 29px;
  }
  & .sr-ends {
    display: flex;
    justify-content: space-between;
    margin-left: 40px;
    color: var(--m-muted);
    font: 500 13px var(--m-mono);
  }
  @media (hover: hover) {
    & [data-m~="key"]:not([data-on], [data-m~="main"], [aria-pressed="true"], :disabled, :has(> input:checked)):hover {
      background: color-mix(in oklab, var(--m-key), var(--m-key-fg) 9%);
    }
  }
  @container (max-width: 600px) {
    & .sr-pens {
      grid-template-columns: minmax(0, 1fr);
    }
    & .sr-pens button {
      grid-template-columns: minmax(0, 1fr) auto;
      align-items: center;
    }
    & .sr-change {
      grid-column: 2;
      text-align: right;
    }
    & .sr-name {
      grid-row: span 2;
    }
  }
  @media (prefers-reduced-motion: reduce) {
    & *,
    & *::before,
    & *::after {
      animation: none !important;
      transition: none !important;
    }
  }
  @media (forced-colors: active) {
    & [data-m~="key"]:is([data-on], [aria-pressed="true"], :has(> input:checked)) {
      outline: 3px solid Highlight;
    }
    & :is([data-m~="lamp"][data-lit], [data-m~="knob"]) {
      forced-color-adjust: none;
      background: Highlight;
    }
  }
}\`;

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
      className={\`strip-recorder-tw \${className}\`}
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
      <style>{styles}</style>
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