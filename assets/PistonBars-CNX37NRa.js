var e=`import { useId, useState, type CSSProperties } from 'react';
import './PistonBars.css';

export interface PistonBar {
  label: string;
  /** One or two parts, stacked from the bottom. */
  parts: number[];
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

export interface PistonBarsProps {
  title?: string;
  /** Up to 24 bars: { label, parts }. */
  bars?: PistonBar[];
  /** Names of the parts, bottom first. */
  parts?: string[];
  /** Word after the big number. */
  unit?: string;
  /** Solid pistons, or a column of small blocks. */
  variant?: 'solid' | 'blocks';
  /** Draws a line to beat. 0 hides it. */
  goal?: number;
  /** Bar that starts picked. Defaults to the best one. */
  defaultIndex?: number;
  height?: number;
  onPick?: (bar: PistonBar, index: number) => void;
  /** Colour theme. */
  theme?: 'dark' | 'light';
  /** Accent for what is on or selected. Text on it turns black or white by itself. */
  accent?: string;
  /** Anchor for links such as #pricing. */
  id?: string;
  className?: string;
}

// A bar chart of pistons in slots. The best one starts lit; pick any other and its total rolls into the counter.
export default function PistonBars({
  title = 'Sign-ups by week',
  bars = [
    { label: 'W1', parts: [68, 118] },
    { label: 'W2', parts: [84, 151] },
    { label: 'W3', parts: [60, 131] },
    { label: 'W4', parts: [98, 184] },
    { label: 'W5', parts: [77, 162] },
    { label: 'W6', parts: [152, 215] },
    { label: 'W7', parts: [88, 192] },
    { label: 'W8', parts: [146, 266] },
    { label: 'W9', parts: [102, 226] },
    { label: 'W10', parts: [81, 180] },
  ],
  parts = ['Paid', 'Organic'],
  unit = 'sign-ups',
  variant = 'solid',
  goal = 300,
  defaultIndex,
  height = 260,
  onPick,
  theme = 'dark',
  accent = '#FF5A1F',
  id,
  className = '',
}: PistonBarsProps) {
  const group = useId();
  const list = bars.slice(0, 24);
  const totals = list.map((b) => b.parts.slice(0, 2).reduce((sum, n) => sum + n, 0));
  const best = Math.max(0, totals.indexOf(Math.max(...totals)));
  const [picked, setPicked] = useState(defaultIndex ?? best);
  const at = Math.min(picked, Math.max(0, list.length - 1));
  const top = Math.max(1, goal, ...totals) * 1.06;
  const now = list[at];
  const width = Math.max(...totals, 0).toLocaleString('en-US').length;
  const pick = (i: number) => {
    setPicked(i);
    const bar = list[i];
    if (bar) onPick?.(bar, i);
  };
  return (
    <section id={id}
      className={\`piston-bars \${className}\`}
      data-theme={theme}
      data-variant={variant}
      aria-label={title}
      style={{ '--m-accent-prop': accent, '--pi-h': \`\${height}px\`, '--pi-n': list.length } as CSSProperties}
    >
      <div data-panel="">
        <div data-head="">
          <div>
            <h2>{title}</h2>
            {now && (
              <p className="pi-total">
                <MechDrum text={(totals[at] ?? 0).toLocaleString('en-US').padStart(width, '0')} />
                <span>
                  {unit} in {now.label}
                </span>
              </p>
            )}
          </div>
          <button type="button" data-m="key action" disabled={at === best} onClick={() => pick(best)}>
            {at === best ? 'This is the best' : 'Go to the best'}
          </button>
        </div>
        <div className="pi-chart">
          {goal > 0 && (
            <span className="pi-goal" style={{ bottom: \`\${(goal / top) * 100}%\` }}>
              <span>Goal {goal.toLocaleString('en-US')}</span>
            </span>
          )}
          <div className="pi-bars" role="radiogroup" aria-label={title}>
            {list.map((bar, i) => {
              const [low = 0, high = 0] = bar.parts;
              const said = bar.parts
                .slice(0, 2)
                .map((n, k) => \`\${parts[k] ?? \`Part \${k + 1}\`} \${n.toLocaleString('en-US')}\`);
              return (
                <label key={bar.label} data-picked={i === at || undefined}>
                  <input
                    type="radio"
                    name={group}
                    checked={i === at}
                    aria-label={\`\${bar.label}: \${(totals[i] ?? 0).toLocaleString('en-US')} \${unit}. \${said.join(', ')}\`}
                    onChange={() => pick(i)}
                  />
                  <span className="pi-slot">
                    <span
                      className="pi-piston"
                      style={{ height: \`\${((totals[i] ?? 0) / top) * 100}%\`, '--pi-i': i } as CSSProperties}
                    >
                      {high > 0 && <i data-part="1" style={{ flexGrow: high }} />}
                      <i data-part="0" style={{ flexGrow: low }} />
                    </span>
                  </span>
                  <span className="pi-label" aria-hidden="true">
                    {bar.label}
                  </span>
                </label>
              );
            })}
          </div>
        </div>
        {now && (
          <ul className="pi-parts">
            {now.parts.slice(0, 2).map((n, k) => (
              <li key={k}>
                <i data-part={k} aria-hidden="true" />
                {parts[k] ?? \`Part \${k + 1}\`}
                <b>{n.toLocaleString('en-US')}</b>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
`;export{e as default};