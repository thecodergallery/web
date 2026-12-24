var e=`import { useEffect, useId, useMemo, useRef, useState, type CSSProperties, type FormEvent } from 'react';

// The wheel carries a 9 above the 0 and a 0 below the 9, so its overshoot never shows a gap.
const WHEEL = [9, 0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 0];

/** Number drums: each digit rolls in its own window, first when it scrolls into view and again on every change. */
function MechDrum({ text }: { text: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver((entries) => {
      if (!entries.some((e) => e.isIntersecting)) return;
      setOn(true);
      io.disconnect();
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const chars = Array.from(text);
  return (
    <span ref={ref} data-drum={/\\d/.test(text) ? '' : undefined}>
      <span data-drum-text="">{text}</span>
      {chars.map((c, i) =>
        c >= '0' && c <= '9' ? (
          <span key={'d' + (chars.length - i)} data-drum-col="" aria-hidden="true" style={{ '--d': on ? Number(c) : 0, '--i': i } as CSSProperties}>
            <span data-drum-wheel="">
              {WHEEL.map((n, k) => (
                <span key={k}>{n}</span>
              ))}
            </span>
          </span>
        ) : (
          <span key={'t' + (chars.length - i)} aria-hidden="true">
            {c}
          </span>
        ),
      )}
    </span>
  );
}

// Keys, drums, latches and the other moving parts.
const mech = \`/* Mechanical parts (docs/DESIGN_SYSTEM.md). */
[data-mech='poll-card'] {
  --m-a: var(--poll-accent);
  --m-on: var(--cg-on-accent, oklch(from var(--m-a) clamp(0, (0.64 - l) * 1000, 1) 0 0));
  --m-ground: var(--cg-bg, #0b0b0c);
  --m-face: var(--cg-card, #232328);
  --m-ink: var(--cg-card-fg, var(--cg-fg, #f4f4f5));
  --m-rim: var(--cg-border, #3a3a41);
  --m-edge: color-mix(in oklab, var(--m-face), #000 74%);
  --m-well: color-mix(in oklab, var(--m-ground), #000 40%);
  --m-snap: cubic-bezier(0.3, 1.5, 0.5, 1);
}
[data-mech='poll-card'][data-theme='light'] {
  --m-ground: var(--cg-bg, #f0f0ef);
  --m-face: var(--cg-card, #ffffff);
  --m-ink: var(--cg-card-fg, var(--cg-fg, #101011));
  --m-rim: var(--cg-border, #cfcfce);
  --m-edge: color-mix(in oklab, var(--m-face), #000 30%);
  --m-well: color-mix(in oklab, var(--m-ground), #000 7%);
}
/* Key: raised on a solid edge, goes down when pressed, stays down when selected. */
[data-mech] [data-m~='key'] {
  border: 1px solid var(--m-rim);
  border-radius: 10px;
  background: var(--m-face);
  color: var(--m-ink);
  box-shadow: 0 4px 0 var(--m-edge);
  transition: translate 0.18s var(--m-snap), box-shadow 0.18s var(--m-snap), background-color 0.18s, color 0.18s;
}
@media (hover: hover) {
  [data-mech] [data-m~='key']:hover {
    background: color-mix(in oklab, var(--m-face), var(--m-ink) 9%);
    color: var(--m-ink);
  }
}
[data-mech] [data-m~='key']:active {
  box-shadow: 0 1px 0 var(--m-edge);
  translate: 0 3px;
}
[data-mech] [data-m~='key']:is([aria-pressed="true"], [aria-selected="true"], [aria-checked="true"], [aria-current="true"], [aria-current="page"], [aria-current="step"], [data-on]:not([data-on="false"]), [data-current]:not([data-current="false"]), :has(> input:checked)) {
  border-color: var(--m-a);
  background: var(--m-a);
  color: var(--m-on);
  box-shadow: 0 1px 0 color-mix(in oklab, var(--m-a), #000 48%);
  translate: 0 3px;
}
[data-mech] [data-m~='key']:is([aria-pressed="true"], [aria-selected="true"], [aria-checked="true"], [aria-current="true"], [aria-current="page"], [aria-current="step"], [data-on]:not([data-on="false"]), [data-current]:not([data-current="false"]), :has(> input:checked)) :is(span, small, strong, b, em, time) {
  color: inherit;
}
[data-mech] [data-m~='key']:is(:disabled, [aria-disabled='true']) {
  box-shadow: none;
  translate: 0 3px;
}
/* Socket: a checkbox whose block snaps in. */
[data-mech] [data-m~='socket'] {
  -webkit-appearance: none;
  appearance: none;
  position: relative;
  flex: none;
  width: 22px;
  height: 22px;
  margin: 0;
  border: 1px solid var(--m-rim);
  border-radius: 6px;
  background: var(--m-well);
  box-shadow: inset 0 2px 4px rgb(0 0 0 / 0.35);
  cursor: pointer;
}
[data-mech] [data-m~='socket']::before {
  content: '';
  position: absolute;
  inset: 3px;
  border-radius: 3px;
  background: var(--m-a);
  transform: scale(0);
  transition: transform 0.24s var(--m-snap);
}
[data-mech] [data-m~='socket']:checked::before {
  transform: none;
}
/* Gauge: progress shown as separate ticks. */
[data-mech] [data-m~='gauge'] {
  min-height: 8px;
  border-radius: 2px;
  -webkit-mask: repeating-linear-gradient(90deg, #000 0 5px, transparent 5px 8px);
  mask: repeating-linear-gradient(90deg, #000 0 5px, transparent 5px 8px);
}
/* Flap: turns over into place, one after another. */
[data-mech] [data-m~='flap'] {
  transform-origin: top;
  backface-visibility: hidden;
  animation: m-flap 0.5s var(--m-snap) backwards;
}
[data-mech] [data-m~='flap']:nth-child(2) {
  animation-delay: 0.06s;
}
[data-mech] [data-m~='flap']:nth-child(3) {
  animation-delay: 0.12s;
}
[data-mech] [data-m~='flap']:nth-child(4) {
  animation-delay: 0.18s;
}
[data-mech] [data-m~='flap']:nth-child(5) {
  animation-delay: 0.24s;
}
[data-mech] [data-m~='flap']:nth-child(n + 6) {
  animation-delay: 0.3s;
}
@keyframes m-flap {
  from {
    transform: perspective(800px) rotateX(-90deg);
  }
}
/* Drum: every digit rolls in its own window. */
[data-drum] {
  display: inline-flex;
  align-items: center;
  gap: 0.05em;
  font-family: var(--cg-font-mono, Geist Mono Variable, Geist Mono, ui-monospace, SFMono-Regular, Menlo, monospace);
  letter-spacing: 0;
  line-height: 1.25;
  white-space: nowrap;
}
[data-drum] > span {
  white-space: pre;
}
[data-drum-text] {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
}
[data-drum-col] {
  display: inline-block;
  width: 0.76em;
  height: 1.25em;
  overflow: hidden;
  border-radius: min(6px, 0.14em);
  background: linear-gradient(#09090b, #2a2a30 44%, #212126 56%, #09090b);
  color: #fff;
}
[data-drum-wheel] {
  display: block;
  transform: translateY(calc(-1.25em * (var(--d) + 1)));
  transition: transform 0.9s cubic-bezier(0.2, 1.12, 0.3, 1) calc(var(--i) * 60ms);
}
[data-drum-wheel] > span {
  display: block;
  height: 1.25em;
  text-align: center;
}
@media (prefers-reduced-motion: reduce) {
  [data-mech] [data-m],
  [data-mech] [data-m]::before,
  [data-drum-wheel] {
    animation: none !important;
    transition: none !important;
  }
}\`;

export interface PollOption {
  /** Unique within the poll. Also the key in counts. */
  id: string;
  label: string;
}

/** Votes per option id. */
export type PollCounts = Record<string, number>;

export type PollDemoState = 'idle' | 'loading' | 'error' | 'voted';

/**
 * PollCard — a one-question poll. Pick an option (native radios in a
 * fieldset), press Vote, and each row turns into a bar that grows to its
 * share, with the percentage and vote count written out and your choice
 * marked "Your vote". Zero dependencies besides React.
 */
export interface PollCardProps {
  /** The question. Also names the card. */
  question?: string;
  /** 2 to 10 options; only the first 10 are used. Defaults to a sample poll. */
  options?: PollOption[];
  /** Votes so far, per option id. Missing ids count as 0. */
  counts?: PollCounts;
  /** Send the vote and resolve with the new counts. Without it the vote is added locally. */
  onVote?: (optionId: string) => Promise<PollCounts>;
  /** Option picked at the start (and the marked vote with demoState="voted"). */
  defaultChoice?: string;
  /** Show results only, with no voting. */
  closed?: boolean;
  /** Locale for numbers, fixed so server and client print the same text. */
  locale?: string;
  /** Start in a given state, for demos and docs. */
  demoState?: PollDemoState;
  /** Small label above the question. */
  eyebrow?: string;
  /** Pill next to the eyebrow. Defaults to "Sample data" with the sample poll. */
  note?: string;
  voteLabel?: string;
  /** Singular and plural word for votes. */
  units?: [string, string];
  /** Shown when onVote fails. */
  errorText?: string;
  /** Shown when there are no options. */
  emptyText?: string;
  theme?: 'dark' | 'light';
  accent?: string;
  decoration?: 'default' | 'none';
  /** Anchor for links such as #pricing. */
  id?: string;
  className?: string;
}

/** Every class is written out in full so Tailwind finds it. */
const C = {
  root: "[--poll-accent:var(--cg-accent,var(--poll-accent-prop,#ff5a1f))] [--poll-focus:var(--cg-focus,var(--poll-fg))] [--poll-on-accent:var(--cg-on-accent,oklch(from_var(--poll-accent)_clamp(0,(0.64_-_l)_*_1000,1)_0_0))] box-border w-[min(560px,100%)] @container [font-family:var(--cg-font-body,Geist_Variable,Geist,ui-sans-serif,system-ui,sans-serif)] data-[theme=dark]:[--poll-bg:var(--cg-card,#232328)] data-[theme=dark]:[--poll-fg:var(--cg-card-fg,var(--cg-fg,#f4f4f5))] data-[theme=dark]:[--poll-muted:var(--cg-muted,#a3a3ab)] data-[theme=dark]:[--poll-border:var(--cg-border,#2f2f35)] data-[theme=dark]:[--poll-ink:color-mix(in_oklab,var(--poll-accent)_65%,#ffffff)] data-[theme=dark]:[--poll-fill:color-mix(in_oklab,var(--poll-accent)_24%,var(--poll-bg))] data-[theme=dark]:[--poll-fill-mine:color-mix(in_oklab,var(--poll-accent)_34%,var(--poll-bg))] data-[theme=dark]:[--poll-soft:color-mix(in_oklab,var(--poll-fg)_4%,var(--poll-bg))] data-[theme=dark]:[--poll-shadow:0_6px_0_rgb(0_0_0_/_0.32)] data-[theme=light]:[--poll-bg:var(--cg-card,#ffffff)] data-[theme=light]:[--poll-fg:var(--cg-card-fg,var(--cg-fg,#101011))] data-[theme=light]:[--poll-muted:var(--cg-muted,#57575c)] data-[theme=light]:[--poll-border:var(--cg-border,#d2d2d1)] data-[theme=light]:[--poll-ink:color-mix(in_oklab,var(--poll-accent)_50%,#000000)] data-[theme=light]:[--poll-fill:color-mix(in_oklab,var(--poll-accent)_14%,var(--poll-bg))] data-[theme=light]:[--poll-fill-mine:color-mix(in_oklab,var(--poll-accent)_24%,var(--poll-bg))] data-[theme=light]:[--poll-soft:color-mix(in_oklab,var(--poll-fg)_3%,var(--poll-bg))] data-[theme=light]:[--poll-shadow:0_6px_0_rgb(0_0_0_/_0.32)]",
  card: "relative box-border overflow-hidden isolate p-[clamp(18px,5cqi,28px)] border border-[color:var(--poll-border)] rounded-[16px] bg-[color:var(--poll-bg)] text-[color:var(--poll-fg)] [box-shadow:var(--poll-shadow)] text-left before:content-[''] before:absolute before:z-[-1] before:top-[-40%] before:right-[-30%] before:w-[80%] before:h-[90%] before:bg-[radial-gradient(closest-side,color-mix(in_oklab,var(--poll-accent)_26%,transparent),transparent)] before:pointer-events-none data-[decoration=none]:before:hidden forced-colors:before:hidden",
  top: "flex flex-wrap items-center gap-x-2.5 gap-y-2 mb-3.5",
  icon: "grid place-items-center flex-none size-8 rounded-[10px] bg-[color:var(--poll-fill)] text-[color:var(--poll-ink)]",
  eyebrow: "text-[color:var(--poll-ink)] [font:600_13px/1.3_var(--cg-font-body,Geist_Variable,Geist,ui-sans-serif,system-ui,sans-serif)] ",
  note: "ml-auto py-1 px-2.5 border border-[color:var(--poll-border)] rounded-[10px] text-[color:var(--poll-muted)] text-[13px] leading-[1.3] @max-[360px]:ml-0",
  question: "block float-none w-full mt-0 mx-0 mb-[18px] p-0 text-[color:var(--poll-fg)] [font-family:var(--cg-font-display,Geist_Variable,Geist,ui-sans-serif,system-ui,sans-serif)] text-[clamp(19px,5.2cqi,24px)] font-[650] leading-[1.25] tracking-[-0.015em] [overflow-wrap:anywhere] [text-wrap:balance]",
  form: "m-0",
  fieldset: "min-w-0 m-0 p-0 border-0",
  list: "grid gap-2 m-0 p-0 list-none",
  option: "flex items-center gap-3.5 box-border min-h-[54px] py-3 px-4 border border-[color:var(--poll-border)] rounded-[16px] bg-[color:var(--poll-soft)] cursor-pointer [-webkit-tap-highlight-color:transparent] [transition:border-color_.2s_ease,background-color_.2s_ease] hover:not-has-[:checked]:border-[color:color-mix(in_oklab,var(--poll-accent)_60%,var(--poll-border))] has-[:checked]:border-[color:var(--poll-accent)] has-[:checked]:bg-[color:var(--poll-fill)] has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-[color:var(--poll-focus)] motion-reduce:[transition:none] forced-colors:has-[:checked]:border-2 forced-colors:has-[:checked]:border-[Highlight]",
  radio: "appearance-none flex-none grid place-items-center size-[22px] m-0 border-2 border-[color:var(--poll-muted)] rounded-full bg-transparent cursor-pointer [transition:border-color_.2s_ease] checked:border-[color:var(--poll-accent)] focus-visible:outline-none after:content-[''] after:size-2.5 after:rounded-full after:bg-[color:var(--poll-accent)] after:[transform:scale(0)] after:[transition:transform_.22s_cubic-bezier(0.3,1.5,0.5,1)] checked:after:[transform:scale(1)] motion-reduce:[transition:none] motion-reduce:after:[transition:none] forced-colors:appearance-auto forced-colors:size-5 forced-colors:after:hidden",
  label: "min-w-0 text-[15px] leading-[1.4] [overflow-wrap:anywhere]",
  error: "mt-3.5 mb-0 mx-0 py-2.5 px-3.5 border border-[color:color-mix(in_oklab,var(--poll-fg)_30%,var(--poll-border))] border-l-[3px] border-l-[color:var(--poll-accent)] rounded-[10px] bg-[color:var(--poll-soft)] text-[color:var(--poll-fg)] text-[14px] leading-[1.45] [overflow-wrap:anywhere]",
  foot: "flex flex-wrap items-center justify-between gap-x-4 gap-y-2.5 mt-[18px] text-[color:var(--poll-muted)] text-[13px] leading-[1.4]",
  hint: "min-w-0 [overflow-wrap:anywhere]",
  total: "text-[color:var(--poll-fg)] font-semibold tabular-nums",
  button: "inline-flex items-center justify-center gap-2 box-border min-w-[9.5rem] min-h-[46px] ml-auto py-0 px-[22px] border-0 rounded-[10px] [font-family:inherit] text-[15px] font-[650] leading-[1.2] cursor-pointer [transition:transform_.18s_ease,background-color_.2s_ease] focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[color:var(--poll-focus)] aria-disabled:cursor-progress motion-reduce:[transition:none] forced-colors:border forced-colors:border-[ButtonText] @max-[360px]:w-full bg-[var(--poll-accent)] text-[color:var(--cg-on-accent,oklch(from_var(--poll-accent)_clamp(0,(0.64_-_l)_*_1000,1)_0_0))] border-transparent shadow-[0_4px_0_color-mix(in_oklab,var(--poll-accent),#000_48%)] hover:bg-[color-mix(in_oklab,var(--poll-accent),#fff_10%)] active:shadow-[0_1px_0_color-mix(in_oklab,var(--poll-accent),#000_48%)] active:[translate:0_3px]",
  spinner: "flex-none box-border size-4 border-2 border-current border-r-transparent rounded-full animate-spin motion-reduce:animate-none",
  results: "rounded-[16px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[color:var(--poll-focus)]",
  bar: "group relative grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 gap-y-1 box-border min-h-[54px] py-2.5 px-4 overflow-hidden isolate border border-[color:var(--poll-border)] rounded-[16px] bg-[color:var(--poll-soft)] data-[mine]:border-[color:var(--poll-accent)] forced-colors:data-[mine]:border-2 forced-colors:data-[mine]:border-[Highlight] @max-[360px]:grid-cols-[minmax(0,1fr)]",
  fill: "absolute z-[-1] inset-0 bg-[color:var(--poll-fill)] [transform:scaleX(var(--poll-p,0))] origin-left [transition:transform_.9s_cubic-bezier(0.2,0.8,0.2,1)_calc(var(--poll-i,0)*70ms)] starting:[transform:scaleX(0)] group-data-[mine]:bg-[color:var(--poll-fill-mine)] motion-reduce:[transition:none] forced-colors:[forced-color-adjust:none] forced-colors:top-auto forced-colors:h-1 forced-colors:bg-[Highlight] forced-colors:group-data-[mine]:bg-[Highlight]",
  nums: "flex flex-col items-end text-right whitespace-nowrap @max-[360px]:flex-row @max-[360px]:items-baseline @max-[360px]:gap-1.5 @max-[360px]:text-left @max-[360px]:whitespace-normal",
  pct: "text-[color:var(--poll-fg)] text-[17px] font-bold leading-[1.2] tabular-nums",
  votes: "text-[color:var(--poll-muted)] text-[13px] leading-[1.3] tabular-nums",
  mine: "inline-flex items-center justify-self-start gap-[5px] text-[color:var(--poll-ink)] text-[13px] font-[650] tracking-[0.02em] leading-[1.3]",
  empty: "m-0 py-[22px] px-4 border border-dashed border-[color:var(--poll-border)] rounded-[16px] text-[color:var(--poll-muted)] text-[14px] text-center",
  sr: "sr-only",
};

/** Sample poll: replace it with your own. */
const SAMPLE_QUESTION = 'Which layout do you reach for first on a new landing page?';
const SAMPLE_OPTIONS: PollOption[] = [
  { id: 'bento', label: 'Bento grid of features' },
  { id: 'split', label: 'Split hero with a product shot' },
  { id: 'story', label: 'Long-form story with sticky sections' },
  { id: 'headline', label: 'One big headline and nothing else' },
];
const SAMPLE_COUNTS: PollCounts = { bento: 1204, split: 862, story: 517, headline: 329 };
const MAX_OPTIONS = 10;

const safe = (n: number | undefined) => (typeof n === 'number' && Number.isFinite(n) && n > 0 ? Math.floor(n) : 0);

/**
 * Whole-number percentages that add up to exactly 100 whenever any count is
 * above 0 (largest remainder method). All zero gives all 0. Remainder ties go
 * to the larger count, then to the earlier option. Negative or non-finite
 * counts count as 0.
 */
// oxlint-disable-next-line react/only-export-components -- the percentage maths is public so it can be tested and reused
export function pollPercentages(counts: readonly number[]): number[] {
  const n = counts.map(safe);
  const total = n.reduce((a, b) => a + b, 0);
  if (total === 0) return n.map(() => 0);
  // Integer maths while the numbers stay exact; shares of very large totals fall back to floats.
  const exact = Number.isSafeInteger(total * 100);
  const out = n.map((c) => (exact ? (c * 100 - ((c * 100) % total)) / total : Math.floor((c / total) * 100)));
  const rest = n.map((c, i) => (exact ? ((c * 100) % total) / total : (c / total) * 100 - (out[i] ?? 0)));
  let left = 100 - out.reduce((a, b) => a + b, 0);
  const order = n.map((c, i) => ({ i, r: rest[i] ?? 0, c })).sort((a, b) => b.r - a.r || b.c - a.c || a.i - b.i);
  for (const o of order) {
    if (left <= 0) break;
    out[o.i] = (out[o.i] ?? 0) + 1;
    left--;
  }
  // Float rounding on huge totals could overshoot by one: take it back from the smallest remainder.
  for (let k = order.length - 1; left < 0 && k >= 0; k--) {
    const o = order[k];
    if (o && (out[o.i] ?? 0) > 0) {
      out[o.i] = (out[o.i] ?? 0) - 1;
      left++;
    }
  }
  return out;
}

const makeFormat = (locale: string, options?: Intl.NumberFormatOptions) => {
  try {
    return new Intl.NumberFormat(locale, options);
  } catch {
    return new Intl.NumberFormat('en-US', options);
  }
};

const ballot = (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M4 13h16v7H4zM7 13V5h10v8M9.5 9l2 2 3.5-4" />
  </svg>
);
const tick = (
  <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="m3.5 8.5 3 3 6-7" />
  </svg>
);

export default function PollCard({
  question,
  options,
  counts,
  onVote,
  defaultChoice,
  closed = false,
  locale = 'en-US',
  demoState = 'idle',
  eyebrow = 'Community poll',
  note,
  voteLabel = 'Vote',
  units = ['vote', 'votes'],
  errorText = 'Your vote did not go through. Check your connection and try again.',
  emptyText = 'This poll has no options yet.',
  theme = 'dark',
  accent = '#FF5A1F',
  decoration = 'none',
  id: anchor,
  className = '',
}: PollCardProps) {
  const uid = useId();
  const qid = uid + '-q';
  const sample = options === undefined;
  const list = useMemo(() => (options ?? SAMPLE_OPTIONS).slice(0, MAX_OPTIONS), [options]);
  const base = counts ?? (sample ? SAMPLE_COUNTS : {});
  const firstId = list[0]?.id ?? '';
  const startChoice = defaultChoice ?? (demoState === 'idle' ? '' : firstId);

  const [phase, setPhase] = useState<PollDemoState>(demoState);
  const [choice, setChoice] = useState(startChoice);
  const [got, setGot] = useState<PollCounts | null>(null);
  const [said, setSaid] = useState('');
  const [hint, setHint] = useState('');
  // Follow prop changes (docs controls) without an effect.
  const [prevDemo, setPrevDemo] = useState(demoState);
  if (prevDemo !== demoState) {
    setPrevDemo(demoState);
    setPhase(demoState);
    setChoice(startChoice);
    setHint('');
  }
  const countsKey = JSON.stringify(counts ?? null);
  const [prevKey, setPrevKey] = useState(countsKey);
  if (prevKey !== countsKey) {
    setPrevKey(countsKey);
    setGot(null);
  }

  const shown = got ?? base;
  const values = list.map((o) => safe(shown[o.id]));
  const pcts = pollPercentages(values);
  const total = values.reduce((a, b) => a + b, 0);
  const num = useMemo(() => makeFormat(locale), [locale]);
  const pct = useMemo(() => makeFormat(locale, { style: 'percent', maximumFractionDigits: 0 }), [locale]);
  const votesText = (n: number) => num.format(n) + ' ' + (n === 1 ? units[0] : units[1]);

  const busy = phase === 'loading';
  const showResults = closed || phase === 'voted';
  const mine = phase === 'voted' && list.some((o) => o.id === choice) ? choice : '';

  const alive = useRef(true);
  const request = useRef(0);
  const resultsRef = useRef<HTMLDivElement>(null);
  const focusResults = useRef(false);
  useEffect(() => {
    alive.current = true;
    return () => {
      alive.current = false;
    };
  }, []);
  // After a vote the form is gone: move focus to the results so it is not lost.
  useEffect(() => {
    if (phase === 'voted' && focusResults.current) {
      focusResults.current = false;
      resultsRef.current?.focus();
    }
  }, [phase]);

  const finish = (id: string, next: PollCounts) => {
    const nums = list.map((o) => safe(next[o.id]));
    const shares = pollPercentages(nums);
    const picked = list.find((o) => o.id === id);
    focusResults.current = true;
    setGot(next);
    setPhase('voted');
    setSaid('Vote counted. ' + list.map((o, i) => o.label + ' ' + pct.format((shares[i] ?? 0) / 100)).join(', ') + '.' + (picked ? ' Your vote: ' + picked.label + '.' : ''));
  };

  const vote = async () => {
    if (busy || showResults) return;
    if (!list.some((o) => o.id === choice)) {
      setHint('Choose an option first.');
      return;
    }
    setHint('');
    const id = choice;
    if (!onVote) {
      finish(id, { ...shown, [id]: safe(shown[id]) + 1 });
      return;
    }
    const ticket = ++request.current;
    setPhase('loading');
    try {
      const next = await onVote(id);
      if (alive.current && ticket === request.current) finish(id, next);
    } catch {
      if (alive.current && ticket === request.current) setPhase('error');
    }
  };

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    void vote();
  };

  const vars = { '--poll-accent-prop': accent } as CSSProperties;
  const pill = note ?? (sample ? 'Sample data' : '');

  return (
    <div id={anchor} data-mech="poll-card" className={C.root + ' ' + className} data-theme={theme} style={vars}>
      <section data-m="pane" className={C.card} aria-labelledby={qid} aria-busy={busy || undefined} data-decoration={decoration}>
        <div className={C.top}>
          <span className={C.icon}>{ballot}</span>
          {eyebrow && <span className={C.eyebrow}>{eyebrow}</span>}
          {pill && <span data-m="tag" className={C.note}>{pill}</span>}
        </div>

        {list.length === 0 ? (
          <>
            <h3 id={qid} className={C.question}>
              {question ?? SAMPLE_QUESTION}
            </h3>
            <p className={C.empty}>{emptyText}</p>
          </>
        ) : showResults ? (
          <>
            <h3 id={qid} className={C.question}>
              {question ?? SAMPLE_QUESTION}
            </h3>
            <div ref={resultsRef} className={C.results} tabIndex={-1} role="group" aria-label="Results">
              <ul className={C.list}>
                {list.map((o, i) => {
                  const share = pcts[i] ?? 0;
                  const isMine = o.id === mine;
                  return (
                    <li data-m="flap" key={o.id} className={C.bar} data-mine={isMine || undefined} style={{ '--poll-p': share / 100, '--poll-i': i } as CSSProperties}>
                      <span data-m="gauge" className={C.fill} aria-hidden="true" />
                      <span className={C.label}>{o.label}</span>
                      <span className={C.nums}>
                        <span className={C.sr}>{' — '}</span>
                        <strong className={C.pct}><MechDrum text={String(pct.format(share / 100))} /></strong>{' '}
                        <span className={C.votes}>{'(' + votesText(values[i] ?? 0) + ')'}</span>
                      </span>
                      {isMine && (
                        <span className={C.mine}>
                          <span className={C.sr}>. </span>
                          {tick}
                          Your vote
                        </span>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
            <div className={C.foot}>
              <span className={C.total}>{votesText(total)}</span>
              <span className={C.hint}>{closed ? 'Poll closed' : 'Thanks, your vote is counted'}</span>
            </div>
          </>
        ) : (
          <form className={C.form} onSubmit={onSubmit} noValidate>
            <fieldset className={C.fieldset}>
              <legend id={qid} className={C.question}>
                {question ?? SAMPLE_QUESTION}
              </legend>
              <div className={C.list}>
                {list.map((o) => (
                  <label data-m="key" key={o.id} className={C.option}>
                    <input data-m="socket"
                      className={C.radio}
                      type="radio"
                      name={uid + '-choice'}
                      value={o.id}
                      checked={choice === o.id}
                      onChange={() => {
                        if (busy) return;
                        setChoice(o.id);
                        setHint('');
                      }}
                    />
                    <span className={C.label}>{o.label}</span>
                  </label>
                ))}
              </div>
            </fieldset>
            {phase === 'error' && (
              <p className={C.error} role="alert">
                {errorText}
              </p>
            )}
            <div className={C.foot}>
              <span className={C.hint} role="status">
                {hint || (busy ? 'Sending your vote…' : 'Results show after you vote')}
              </span>
              <button data-m="main" type="submit" className={C.button} aria-disabled={busy || undefined}>
                {busy && <span className={C.spinner} aria-hidden="true" />}
                {busy ? 'Voting…' : phase === 'error' ? 'Try again' : voteLabel}
              </button>
            </div>
          </form>
        )}
        <div className={C.sr} role="status" aria-live="polite">
          {said}
        </div>
      </section>
    <style>{mech}</style></div>
  );
}
`;export{e as default};