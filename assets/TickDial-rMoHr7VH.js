var e=`import { useId, useState, type CSSProperties } from 'react';
import './TickDial.css';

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
      className={\`tick-dial \${className}\`}
      data-theme={theme}
      aria-label={title}
      style={{ '--m-accent-prop': accent } as CSSProperties}
    >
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