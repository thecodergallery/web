var e=`import { useEffect, useRef, useState, type CSSProperties } from 'react';
import './DayKeys.css';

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

export interface DayKeysProps {
  title?: string;
  /** The year to show. */
  year?: number;
  /** Amount per day, as { '2026-03-14': 5 }. Without it the year is filled with sample data. */
  data?: Record<string, number>;
  /** Singular and plural word for the amounts. */
  units?: [string, string];
  /** Highest amount of the first three levels. Anything above is the fourth. Worked out from the data by default. */
  steps?: [number, number, number];
  weekStart?: 'monday' | 'sunday';
  /** Day that starts picked, as '2026-03-14'. Defaults to the best day. */
  defaultDay?: string;
  showStats?: boolean;
  onPick?: (day: string, amount: number) => void;
  /** Colour theme. */
  theme?: 'dark' | 'light';
  /** Accent for what is on or selected. Text on it turns black or white by itself. */
  accent?: string;
  /** Anchor for links such as #pricing. */
  id?: string;
  className?: string;
}

const DAY = 86400000;
const MONTHS = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];
const WEEKDAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const sample = (i: number, weekday: number) => {
  const x = Math.sin(i * 78.233 + 11) * 43758.5453;
  const n = x - Math.floor(x);
  const season = 0.55 + 0.45 * Math.sin(i / 38);
  if (n < 0.24 || (weekday % 6 === 0 && n < 0.6)) return 0;
  return Math.round(n * season * 14);
};

// A year of days as small keys. The more a day has, the taller and brighter its key. Arrow keys walk through the days.
export default function DayKeys({
  title = 'A year of commits',
  year = 2026,
  data,
  units = ['commit', 'commits'],
  steps,
  weekStart = 'monday',
  defaultDay,
  showStats = true,
  onPick,
  theme = 'dark',
  accent = '#FF5A1F',
  id: anchor,
  className = '',
}: DayKeysProps) {
  const scroller = useRef<HTMLDivElement>(null);
  const first = Date.UTC(year, 0, 1);
  const length = Math.round((Date.UTC(year + 1, 0, 1) - first) / DAY);
  const shift = weekStart === 'monday' ? 1 : 0;
  const lead = (new Date(first).getUTCDay() - shift + 7) % 7;
  const days = Array.from({ length }, (_, i) => {
    const date = new Date(first + i * DAY);
    const id = date.toISOString().slice(0, 10);
    const weekday = date.getUTCDay();
    return {
      id,
      weekday,
      month: date.getUTCMonth(),
      date: date.getUTCDate(),
      amount: data ? (data[id] ?? 0) : sample(i, weekday),
    };
  });
  const most = Math.max(0, ...days.map((d) => d.amount));
  const [one, two, three] = steps ?? [most * 0.25, most * 0.5, most * 0.75];
  const level = (n: number) => (n <= 0 ? 0 : n <= one ? 1 : n <= two ? 2 : n <= three ? 3 : 4);
  const best = Math.max(
    0,
    days.findIndex((d) => d.amount === most),
  );
  const [picked, setPicked] = useState(() => {
    const i = days.findIndex((d) => d.id === defaultDay);
    return i < 0 ? best : i;
  });
  const at = Math.min(picked, length - 1);
  const now = days[at];
  const total = days.reduce((sum, d) => sum + d.amount, 0);
  let run = 0;
  let streak = 0;
  for (const d of days) {
    run = d.amount > 0 ? run + 1 : 0;
    streak = Math.max(streak, run);
  }
  const say = (n: number) => \`\${n.toLocaleString('en-US')} \${n === 1 ? units[0] : units[1]}\`;
  const long = (d?: (typeof days)[number]) => (d ? \`\${WEEKDAYS[d.weekday]}, \${d.date} \${MONTHS[d.month]}\` : '');
  const pick = (i: number) => {
    const next = Math.max(0, Math.min(length - 1, i));
    if (next === at) return;
    setPicked(next);
    const d = days[next];
    if (d) onPick?.(d.id, d.amount);
  };
  // On narrow screens the year scrolls sideways: keep the picked day in view without moving the page.
  useEffect(() => {
    const box = scroller.current;
    const key = box?.querySelector<HTMLElement>('[data-picked]');
    if (!box || !key || box.scrollWidth <= box.clientWidth) return;
    const x = key.offsetLeft;
    if (x < box.scrollLeft + 40 || x > box.scrollLeft + box.clientWidth - 40) box.scrollLeft = x - box.clientWidth / 2;
  }, [at]);

  const weeks = Math.ceil((lead + length) / 7);
  const step = { ArrowUp: -1, ArrowDown: 1, ArrowLeft: -7, ArrowRight: 7 };
  return (
    <section data-mech="day-keys" id={anchor}
      className={\`day-keys \${className}\`}
      data-theme={theme}
      aria-label={title}
      style={{ '--m-accent-prop': accent, '--dk-weeks': weeks } as CSSProperties}
    >
      <div data-panel="" data-m="pane">
        <div data-head="">
          <div>
            <h2>{title}</h2>
            <p>
              {say(total)} in {year}
            </p>
          </div>
          <div className="dk-now" data-m="well">
            <MechDrum text={String(now?.amount ?? 0)} />
            <span>
              {now?.amount === 1 ? units[0] : units[1]}
              <b>{long(now)}</b>
            </span>
          </div>
        </div>
        <div className="dk-frame">
          <div className="dk-rows" aria-hidden="true">
            {[0, 2, 4].map((row) => (
              <span key={row} style={{ gridRow: row + 2 }}>
                {WEEKDAYS[(row + shift) % 7]?.slice(0, 3)}
              </span>
            ))}
          </div>
          <div ref={scroller} className="dk-scroll">
            <div
              className="dk-year"
              role="slider"
              tabIndex={0}
              aria-label={\`\${title}, day\`}
              aria-valuemin={1}
              aria-valuemax={length}
              aria-valuenow={at + 1}
              aria-valuetext={\`\${long(now)}: \${say(now?.amount ?? 0)}\`}
              onKeyDown={(e) => {
                const move = step[e.key as keyof typeof step];
                const go = move ? at + move : e.key === 'Home' ? 0 : e.key === 'End' ? length - 1 : -1;
                if (!move && go < 0) return;
                e.preventDefault();
                pick(go);
              }}
              onClick={(e) => {
                const i = (e.target as HTMLElement).dataset['i'];
                if (i) pick(Number(i));
              }}
            >
              {MONTHS.map((name, m) => {
                const start = days.findIndex((d) => d.month === m);
                return (
                  <span
                    key={name}
                    className="dk-month"
                    style={{ gridColumn: \`\${Math.floor((lead + start + 6) / 7) + 1} / span 4\` }}
                  >
                    {name.slice(0, 3)}
                  </span>
                );
              })}
              {days.map((d, i) => (
                <i
                  key={d.id}
                  data-i={i}
                  data-level={level(d.amount)}
                  data-picked={i === at || undefined}
                  style={{ gridColumn: Math.floor((lead + i) / 7) + 1, gridRow: ((lead + i) % 7) + 2 }}
                />
              ))}
            </div>
          </div>
        </div>
        <div className="dk-foot">
          {showStats && (
            <dl>
              <div>
                <dt>Longest run</dt>
                <dd>
                  {streak} {streak === 1 ? 'day' : 'days'}
                </dd>
              </div>
              <div>
                <dt>Best day</dt>
                <dd>
                  <button type="button" data-m="key" aria-disabled={at === best || undefined} onClick={() => pick(best)}>
                    {days[best]?.date} {MONTHS[days[best]?.month ?? 0]?.slice(0, 3)}
                  </button>
                </dd>
              </div>
            </dl>
          )}
          <p className="dk-legend" aria-hidden="true">
            Less
            {[0, 1, 2, 3, 4].map((n) => (
              <i key={n} data-level={n} />
            ))}
            More
          </p>
        </div>
      </div>
    </section>
  );
}
`;export{e as default};