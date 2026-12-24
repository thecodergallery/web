var e=`import { useId, useState, type CSSProperties } from 'react';

// Scoped styles, container queries and motion.
const styles = \`/* Tick Dial: CoderGallery Mechanical. A pie chart of ticks that click outwards when picked. */
.tick-dial-tw {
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
  & [data-panel] {
    max-width: 860px;
  }
  & .ti-body {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
    align-items: center;
    gap: clamp(20px, 5cqi, 48px);
  }
  & .ti-ring {
    position: relative;
    width: 100%;
    max-width: 340px;
    aspect-ratio: 1;
    margin-inline: auto;
  }
  & svg {
    display: block;
    width: 100%;
    height: 100%;
    overflow: visible;
  }
  & svg path {
    fill: none;
    stroke: var(--ti-tone);
    stroke-width: 3;
    transition: stroke 0.16s;
  }
  & g {
    --ti-tone: color-mix(in oklab, var(--m-key), var(--m-fg) 58%);
    cursor: pointer;
    transition: transform 0.32s var(--m-snap);
  }
  & g[data-tone="1"] {
    --ti-tone: color-mix(in oklab, var(--m-key), var(--m-fg) 34%);
  }
  & g[data-tone="2"] {
    --ti-tone: color-mix(in oklab, var(--m-key), var(--m-fg) 82%);
  }
  & g[data-picked] {
    --ti-tone: var(--m-accent);
    transform: translate(var(--ti-x), var(--ti-y));
  }
  & svg .ti-hit {
    stroke: transparent;
    stroke-width: 6;
  }
  & .ti-centre {
    position: absolute;
    inset: 22%;
    display: grid;
    place-content: center;
    justify-items: center;
    gap: 4px;
    text-align: center;
    pointer-events: none;
  }
  & .ti-centre [data-drum] {
    font-size: clamp(30px, 7cqi, 46px);
    font-weight: 500;
  }
  & .ti-centre > span:last-child:not([data-drum]) {
    color: var(--m-muted);
    font-size: 15px;
  }
  & .ti-list {
    display: grid;
    gap: 12px;
  }
  & .ti-list label {
    display: flex;
    align-items: center;
    gap: 14px;
    min-height: 48px;
    padding: 8px 14px;
    font-weight: 600;
    cursor: pointer;
    overflow-wrap: anywhere;
    -webkit-tap-highlight-color: transparent;
  }
  & .ti-list input {
    position: absolute;
    width: 1px;
    height: 1px;
    margin: 0;
    opacity: 0;
  }
  & .ti-value {
    margin-left: auto;
    font: 500 15px var(--m-mono);
  }
  & .ti-list b {
    min-width: 3ch;
    font: 700 15px var(--m-mono);
    text-align: right;
  }
  & .ti-meters {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(130px, 1fr));
    gap: 22px;
  }
  & .ti-meters li {
    display: grid;
    justify-items: center;
    gap: 10px;
    text-align: center;
  }
  & .ti-meters .ti-ring {
    max-width: 180px;
  }
  & .ti-meters [data-drum] {
    font-size: 26px;
  }
  & .ti-meters path {
    --ti-tone: var(--m-line);
    stroke-width: 3.6;
    transition: stroke 0.12s calc(var(--ti-i) * 14ms);
  }
  & .ti-meters path[data-lit] {
    --ti-tone: var(--m-accent);
  }
  @media (hover: hover) {
    & [data-m~="key"]:not([data-on], [data-m~="main"], [aria-pressed="true"], :disabled, :has(> input:checked)):hover {
      background: color-mix(in oklab, var(--m-key), var(--m-key-fg) 9%);
    }
  }
  @container (max-width: 600px) {
    & .ti-body {
      grid-template-columns: minmax(0, 1fr);
    }
    & .ti-ring {
      max-width: 280px;
    }
    & .ti-centre [data-drum] {
      font-size: 38px;
    }
    & .ti-meters [data-drum] {
      font-size: 24px;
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

export interface TickItem {
  name: string;
  value: number;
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

export interface TickDialProps {
  title?: string;
  text?: string;
  /** Up to eight parts: { name, value }. For meters, each value is a percentage. */
  items?: TickItem[];
  /** One ring split into parts, or one ring for every item. */
  variant?: 'share' | 'meters';
  /** Printed before each value in the list. */
  prefix?: string;
  unit?: string;
  /** Ticks in a full ring. */
  ticks?: number;
  defaultIndex?: number;
  onPick?: (item: TickItem, index: number) => void;
  /** Colour theme. */
  theme?: 'dark' | 'light';
  /** Accent for what is on or selected. Text on it turns black or white by itself. */
  accent?: string;
  /** Anchor for links such as #pricing. */
  id?: string;
  className?: string;
}

// Round x and y so the server and the browser print the same numbers.
const point = (angle: number, radius: number) =>
  \`\${(50 + Math.sin(angle) * radius).toFixed(2)} \${(50 - Math.cos(angle) * radius).toFixed(2)}\`;
const tick = (i: number, count: number, from: number, to: number) => {
  const angle = ((i + 0.5) / count) * Math.PI * 2;
  return \`M\${point(angle, from)}L\${point(angle, to)}\`;
};

// A pie chart made of ticks. Pick a part and its ticks click outwards while the middle rolls to its share.
export default function TickDial({
  title = 'Where the traffic comes from',
  text = 'Share of 48,200 visits',
  items = [
    { name: 'Search', value: 18300 },
    { name: 'Instagram', value: 13500 },
    { name: 'Direct', value: 8200 },
    { name: 'Newsletter', value: 5300 },
    { name: 'Other', value: 2900 },
  ],
  variant = 'share',
  prefix = '',
  unit = '',
  ticks = 90,
  defaultIndex = 0,
  onPick,
  theme = 'dark',
  accent = '#FF5A1F',
  id,
  className = '',
}: TickDialProps) {
  const group = useId();
  const [picked, setPicked] = useState(defaultIndex);
  const list = items.slice(0, 8);
  const at = Math.min(picked, Math.max(0, list.length - 1));
  const total = list.reduce((sum, item) => sum + Math.max(0, item.value), 0) || 1;
  const count = Math.max(24, Math.min(180, Math.round(ticks)));
  const share = (item?: TickItem) => Math.round(((item?.value ?? 0) / total) * 100);
  const pick = (i: number) => {
    setPicked(i);
    const item = list[i];
    if (item) onPick?.(item, i);
  };
  const ends = list.map((_, i) =>
    Math.round((list.slice(0, i + 1).reduce((sum, item) => sum + Math.max(0, item.value), 0) / total) * count),
  );
  return (
    <section data-mech="tick-dial" id={id}
      className={\`tick-dial-tw \${className}\`}
      data-theme={theme}
      aria-label={title}
      style={{ '--m-accent-prop': accent } as CSSProperties}
    >
      <style>{styles}</style>
      <div data-panel="" data-m="pane">
        <div data-head="">
          <div>
            <h2>{title}</h2>
            {text && <p>{text}</p>}
          </div>
        </div>
        {variant === 'meters' ? (
          <ul className="ti-meters">
            {list.map((item) => {
              const value = Math.round(Math.max(0, Math.min(100, item.value)));
              return (
                <li key={item.name}>
                  <div className="ti-ring">
                    <svg viewBox="0 0 100 100" aria-hidden="true">
                      {Array.from({ length: 40 }, (_, i) => (
                        <path
                          key={i}
                          d={tick(i, 40, 39, 47)}
                          data-lit={i < Math.round((value / 100) * 40) || undefined}
                          style={{ '--ti-i': i } as CSSProperties}
                        />
                      ))}
                    </svg>
                    <span className="ti-centre">
                      <MechDrum text={\`\${value}%\`} />
                    </span>
                  </div>
                  <span>{item.name}</span>
                </li>
              );
            })}
          </ul>
        ) : (
          <div className="ti-body">
            <div className="ti-ring">
              <svg viewBox="0 0 100 100" aria-hidden="true">
                {list.map((item, s) => {
                  const start = s ? (ends[s - 1] ?? 0) : 0;
                  const end = ends[s] ?? start;
                  const middle = ((start + end) / 2 / count) * Math.PI * 2;
                  const d = Array.from({ length: Math.max(0, end - start - 1) }, (_, i) =>
                    tick(start + i, count, 33, 43),
                  ).join('');
                  return (
                    <g
                      key={item.name}
                      data-picked={s === at || undefined}
                      data-tone={s % 3}
                      style={
                        {
                          '--ti-x': \`\${(Math.sin(middle) * 4.5).toFixed(2)}px\`,
                          '--ti-y': \`\${(-Math.cos(middle) * 4.5).toFixed(2)}px\`,
                        } as CSSProperties
                      }
                      onClick={() => pick(s)}
                    >
                      <path d={d} style={{ strokeWidth: (150 / count).toFixed(2) }} />
                      <path className="ti-hit" d={d} />
                    </g>
                  );
                })}
              </svg>
              <span className="ti-centre">
                <MechDrum text={\`\${share(list[at])}%\`} />
                <span>{list[at]?.name}</span>
              </span>
            </div>
            <div className="ti-list" role="radiogroup" aria-label={title}>
              {list.map((item, i) => (
                <label key={item.name} data-m="key">
                  <input type="radio" name={group} checked={i === at} onChange={() => pick(i)} />
                  <span>{item.name}</span>
                  <span className="ti-value">
                    {prefix}
                    {item.value.toLocaleString('en-US')}
                    {unit}
                  </span>
                  <b>{share(item)}%</b>
                </label>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
`;export{e as default};