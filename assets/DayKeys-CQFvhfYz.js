var e=`import { useEffect, useRef, useState, type CSSProperties } from 'react';

// Scoped styles, container queries and motion.
const styles = \`/* Day Keys: CoderGallery Mechanical. A calendar heatmap where busy days are taller keys. */
.day-keys-tw {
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
  & [data-panel] {
    max-width: 1020px;
  }
  & .dk-now {
    display: flex;
    align-items: center;
    gap: 14px;
    min-width: 270px;
    padding: 10px 16px 10px 12px;
  }
  & .dk-now [data-drum] {
    font-size: 32px;
    font-weight: 500;
  }
  & .dk-now > span:last-child {
    color: var(--m-muted);
    font-size: 15px;
    line-height: 1.35;
  }
  & .dk-now b {
    display: block;
    color: var(--m-fg);
    font-weight: 600;
  }
  & .dk-frame {
    display: flex;
    gap: 8px;
  }
  & :is(.dk-rows, .dk-year) {
    display: grid;
    grid-template-rows: 22px repeat(7, auto);
    gap: 5px 3px;
  }
  & .dk-rows {
    grid-template-rows: 22px repeat(7, 1fr);
    padding-block: 4px 8px;
    color: var(--m-muted);
    font: 500 13px/1 var(--m-mono);
  }
  & .dk-rows span {
    align-self: center;
  }
  & .dk-scroll {
    flex: 1;
    min-width: 0;
    overflow-x: auto;
    scrollbar-width: thin;
  }
  & .dk-year {
    position: relative;
    grid-template-columns: repeat(var(--dk-weeks), minmax(10px, 1fr));
    min-width: 700px;
    padding: 4px 4px 8px;
    border-radius: var(--m-r1);
    outline-offset: -3px !important;
  }
  & .dk-month {
    grid-row: 1;
    color: var(--m-muted);
    font: 500 13px/1.2 var(--m-mono);
  }
  /* Level sets both the colour and the height of the key, so it does not rest on colour alone. */
  & i {
    --dk-lift: 0px;
    --dk-face: var(--m-well);
    aspect-ratio: 1;
    border-radius: 3px;
    background: var(--dk-face);
    box-shadow:
      0 var(--dk-lift) 0 color-mix(in oklab, var(--dk-face), #000 48%),
      inset 0 0 0 1px var(--dk-line, transparent);
    translate: 0 calc(var(--dk-lift) * -1);
    transition:
      translate 0.18s var(--m-snap),
      box-shadow 0.18s var(--m-snap);
  }
  & i[data-level="0"] {
    --dk-line: var(--m-line);
  }
  & i[data-level="1"] {
    --dk-lift: 1px;
    --dk-face: color-mix(in oklab, var(--m-accent) 32%, var(--m-key));
  }
  & i[data-level="2"] {
    --dk-lift: 2px;
    --dk-face: color-mix(in oklab, var(--m-accent) 56%, var(--m-key));
  }
  & i[data-level="3"] {
    --dk-lift: 3px;
    --dk-face: color-mix(in oklab, var(--m-accent) 80%, var(--m-key));
  }
  & i[data-level="4"] {
    --dk-lift: 4px;
    --dk-face: var(--m-accent);
  }
  & .dk-year i {
    cursor: pointer;
  }
  & .dk-year i[data-picked] {
    translate: 0 0;
    box-shadow:
      0 0 0 2px color-mix(in oklab, var(--m-bg), var(--m-key) 45%),
      0 0 0 4px var(--m-fg);
    z-index: 1;
  }
  & .dk-foot {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 16px 28px;
    margin-top: 18px;
  }
  & dl,
  & dl > div {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 8px 28px;
  }
  & dl > div {
    gap: 10px;
  }
  & dt {
    color: var(--m-muted);
  }
  & dd {
    font: 600 15px var(--m-mono);
  }
  & dd button {
    min-height: 40px;
    padding: 6px 14px;
  }
  & .dk-legend {
    display: flex;
    align-items: center;
    gap: 6px;
    margin-left: auto;
    color: var(--m-muted);
    font-size: 15px;
  }
  & .dk-legend i {
    width: 15px;
  }
  @media (hover: hover) {
    & [data-m~="key"]:not([data-on], [data-m~="main"], [aria-pressed="true"], :disabled, :has(> input:checked)):hover {
      background: color-mix(in oklab, var(--m-key), var(--m-key-fg) 9%);
    }
  }
  @container (max-width: 560px) {
    & .dk-now {
      width: 100%;
      min-width: 0;
    }
    & .dk-legend {
      margin-left: 0;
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
      className={\`day-keys-tw \${className}\`}
      data-theme={theme}
      aria-label={title}
      style={{ '--m-accent-prop': accent, '--dk-weeks': weeks } as CSSProperties}
    >
      <style>{styles}</style>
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