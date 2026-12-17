var e=`import { useEffect, useId, useMemo, useRef, useState, type CSSProperties, type FormEvent } from 'react';\r
\r
export interface PollOption {\r
  /** Unique within the poll. Also the key in counts. */\r
  id: string;\r
  label: string;\r
}\r
\r
/** Votes per option id. */\r
export type PollCounts = Record<string, number>;\r
\r
export type PollDemoState = 'idle' | 'loading' | 'error' | 'voted';\r
\r
/**\r
 * PollCard — a one-question poll. Pick an option (native radios in a\r
 * fieldset), press Vote, and each row turns into a bar that grows to its\r
 * share, with the percentage and vote count written out and your choice\r
 * marked "Your vote". Zero dependencies besides React.\r
 */\r
export interface PollCardProps {\r
  /** The question. Also names the card. */\r
  question?: string;\r
  /** 2 to 10 options; only the first 10 are used. Defaults to a sample poll. */\r
  options?: PollOption[];\r
  /** Votes so far, per option id. Missing ids count as 0. */\r
  counts?: PollCounts;\r
  /** Send the vote and resolve with the new counts. Without it the vote is added locally. */\r
  onVote?: (optionId: string) => Promise<PollCounts>;\r
  /** Option picked at the start (and the marked vote with demoState="voted"). */\r
  defaultChoice?: string;\r
  /** Show results only, with no voting. */\r
  closed?: boolean;\r
  /** Locale for numbers, fixed so server and client print the same text. */\r
  locale?: string;\r
  /** Start in a given state, for demos and docs. */\r
  demoState?: PollDemoState;\r
  /** Small label above the question. */\r
  eyebrow?: string;\r
  /** Pill next to the eyebrow. Defaults to "Sample data" with the sample poll. */\r
  note?: string;\r
  voteLabel?: string;\r
  /** Singular and plural word for votes. */\r
  units?: [string, string];\r
  /** Shown when onVote fails. */\r
  errorText?: string;\r
  /** Shown when there are no options. */\r
  emptyText?: string;\r
  theme?: 'dark' | 'light';\r
  accent?: string;\r
  decoration?: 'default' | 'none';\r
  className?: string;\r
}\r
\r
/** Every class is written out in full so Tailwind finds it. */\r
const C = {\r
  root: "[--poll-accent:var(--cg-accent,var(--poll-accent-prop,#9b4dca))] [--poll-focus:var(--cg-focus,var(--poll-accent))] [--poll-on-accent:var(--cg-accent-text,#ffffff)] box-border w-[min(560px,100%)] @container [font-family:var(--cg-font-body,ui-sans-serif,system-ui,sans-serif)] data-[theme=dark]:[--poll-bg:var(--cg-card,#141218)] data-[theme=dark]:[--poll-fg:var(--cg-card-fg,var(--cg-fg,#f3f1ec))] data-[theme=dark]:[--poll-muted:var(--cg-muted,#a39fab)] data-[theme=dark]:[--poll-border:var(--cg-border,#2b2733)] data-[theme=dark]:[--poll-ink:color-mix(in_oklab,var(--poll-accent)_65%,#ffffff)] data-[theme=dark]:[--poll-fill:color-mix(in_oklab,var(--poll-accent)_24%,var(--poll-bg))] data-[theme=dark]:[--poll-fill-mine:color-mix(in_oklab,var(--poll-accent)_34%,var(--poll-bg))] data-[theme=dark]:[--poll-soft:color-mix(in_oklab,var(--poll-fg)_4%,var(--poll-bg))] data-[theme=dark]:[--poll-shadow:0_30px_70px_-36px_rgb(0_0_0/0.8)] data-[theme=light]:[--poll-bg:var(--cg-card,#ffffff)] data-[theme=light]:[--poll-fg:var(--cg-card-fg,var(--cg-fg,#17171a))] data-[theme=light]:[--poll-muted:var(--cg-muted,#5a5761)] data-[theme=light]:[--poll-border:var(--cg-border,#e4dfe9)] data-[theme=light]:[--poll-ink:color-mix(in_oklab,var(--poll-accent)_80%,#000000)] data-[theme=light]:[--poll-fill:color-mix(in_oklab,var(--poll-accent)_14%,var(--poll-bg))] data-[theme=light]:[--poll-fill-mine:color-mix(in_oklab,var(--poll-accent)_24%,var(--poll-bg))] data-[theme=light]:[--poll-soft:color-mix(in_oklab,var(--poll-fg)_3%,var(--poll-bg))] data-[theme=light]:[--poll-shadow:0_30px_70px_-40px_rgb(50_30_70/0.35)]",\r
  card: "relative box-border overflow-hidden isolate p-[clamp(18px,5cqi,28px)] border border-[color:var(--poll-border)] rounded-[22px] bg-[color:var(--poll-bg)] text-[color:var(--poll-fg)] [box-shadow:var(--poll-shadow)] text-left before:content-[''] before:absolute before:z-[-1] before:top-[-40%] before:right-[-30%] before:w-[80%] before:h-[90%] before:bg-[radial-gradient(closest-side,color-mix(in_oklab,var(--poll-accent)_26%,transparent),transparent)] before:pointer-events-none data-[decoration=none]:before:hidden forced-colors:before:hidden",\r
  top: "flex flex-wrap items-center gap-x-2.5 gap-y-2 mb-3.5",\r
  icon: "grid place-items-center flex-none size-8 rounded-[10px] bg-[color:var(--poll-fill)] text-[color:var(--poll-ink)]",\r
  eyebrow: "text-[color:var(--poll-ink)] [font:600_12px/1.3_var(--cg-font-mono,ui-monospace,SFMono-Regular,Menlo,monospace)] tracking-[0.12em] uppercase",\r
  note: "ml-auto py-1 px-2.5 border border-[color:var(--poll-border)] rounded-full text-[color:var(--poll-muted)] text-[12px] leading-[1.3] @max-[360px]:ml-0",\r
  question: "block float-none w-full mt-0 mx-0 mb-[18px] p-0 text-[color:var(--poll-fg)] [font-family:var(--cg-font-display,inherit)] text-[clamp(19px,5.2cqi,24px)] font-[650] leading-[1.25] tracking-[-0.015em] [overflow-wrap:anywhere] [text-wrap:balance]",\r
  form: "m-0",\r
  fieldset: "min-w-0 m-0 p-0 border-0",\r
  list: "grid gap-2 m-0 p-0 list-none",\r
  option: "flex items-center gap-3.5 box-border min-h-[54px] py-3 px-4 border border-[color:var(--poll-border)] rounded-[14px] bg-[color:var(--poll-soft)] cursor-pointer [-webkit-tap-highlight-color:transparent] [transition:border-color_.2s_ease,background-color_.2s_ease] hover:not-has-[:checked]:border-[color:color-mix(in_oklab,var(--poll-accent)_60%,var(--poll-border))] has-[:checked]:border-[color:var(--poll-accent)] has-[:checked]:bg-[color:var(--poll-fill)] has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-[color:var(--poll-focus)] motion-reduce:[transition:none] forced-colors:has-[:checked]:border-2 forced-colors:has-[:checked]:border-[Highlight]",\r
  radio: "appearance-none flex-none grid place-items-center size-[22px] m-0 border-2 border-[color:var(--poll-muted)] rounded-full bg-transparent cursor-pointer [transition:border-color_.2s_ease] checked:border-[color:var(--poll-accent)] focus-visible:outline-none after:content-[''] after:size-2.5 after:rounded-full after:bg-[color:var(--poll-accent)] after:[transform:scale(0)] after:[transition:transform_.22s_cubic-bezier(.3,1.4,.5,1)] checked:after:[transform:scale(1)] motion-reduce:[transition:none] motion-reduce:after:[transition:none] forced-colors:appearance-auto forced-colors:size-5 forced-colors:after:hidden",\r
  label: "min-w-0 text-[15px] leading-[1.4] [overflow-wrap:anywhere]",\r
  error: "mt-3.5 mb-0 mx-0 py-2.5 px-3.5 border border-[color:color-mix(in_oklab,var(--poll-fg)_30%,var(--poll-border))] border-l-[3px] border-l-[color:var(--poll-accent)] rounded-[10px] bg-[color:var(--poll-soft)] text-[color:var(--poll-fg)] text-[14px] leading-[1.45] [overflow-wrap:anywhere]",\r
  foot: "flex flex-wrap items-center justify-between gap-x-4 gap-y-2.5 mt-[18px] text-[color:var(--poll-muted)] text-[13px] leading-[1.4]",\r
  hint: "min-w-0 [overflow-wrap:anywhere]",\r
  total: "text-[color:var(--poll-fg)] font-semibold tabular-nums",\r
  button: "inline-flex items-center justify-center gap-2 box-border min-w-[9.5rem] min-h-[46px] ml-auto py-0 px-[22px] border-0 rounded-full bg-[color:var(--poll-accent)] text-[color:var(--poll-on-accent)] [font-family:inherit] text-[15px] font-[650] leading-[1.2] cursor-pointer [transition:transform_.18s_ease,background-color_.2s_ease] hover:bg-[color:color-mix(in_oklab,var(--poll-accent)_86%,#000000)] active:not-aria-disabled:[transform:scale(.97)] focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[color:var(--poll-focus)] aria-disabled:cursor-progress motion-reduce:[transition:none] forced-colors:border forced-colors:border-[ButtonText] @max-[360px]:w-full",\r
  spinner: "flex-none box-border size-4 border-2 border-current border-r-transparent rounded-full animate-spin motion-reduce:animate-none",\r
  results: "rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[color:var(--poll-focus)]",\r
  bar: "group relative grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 gap-y-1 box-border min-h-[54px] py-2.5 px-4 overflow-hidden isolate border border-[color:var(--poll-border)] rounded-[14px] bg-[color:var(--poll-soft)] data-[mine]:border-[color:var(--poll-accent)] forced-colors:data-[mine]:border-2 forced-colors:data-[mine]:border-[Highlight] @max-[360px]:grid-cols-[minmax(0,1fr)]",\r
  fill: "absolute z-[-1] inset-0 bg-[color:var(--poll-fill)] [transform:scaleX(var(--poll-p,0))] origin-left [transition:transform_.9s_cubic-bezier(.2,.8,.2,1)_calc(var(--poll-i,0)*70ms)] starting:[transform:scaleX(0)] group-data-[mine]:bg-[color:var(--poll-fill-mine)] motion-reduce:[transition:none] forced-colors:[forced-color-adjust:none] forced-colors:top-auto forced-colors:h-1 forced-colors:bg-[Highlight] forced-colors:group-data-[mine]:bg-[Highlight]",\r
  nums: "flex flex-col items-end text-right whitespace-nowrap @max-[360px]:flex-row @max-[360px]:items-baseline @max-[360px]:gap-1.5 @max-[360px]:text-left @max-[360px]:whitespace-normal",\r
  pct: "text-[color:var(--poll-fg)] text-[17px] font-bold leading-[1.2] tabular-nums",\r
  votes: "text-[color:var(--poll-muted)] text-[12px] leading-[1.3] tabular-nums",\r
  mine: "inline-flex items-center justify-self-start gap-[5px] text-[color:var(--poll-ink)] text-[12px] font-[650] tracking-[0.02em] leading-[1.3]",\r
  empty: "m-0 py-[22px] px-4 border border-dashed border-[color:var(--poll-border)] rounded-[14px] text-[color:var(--poll-muted)] text-[14px] text-center",\r
  sr: "sr-only",\r
};\r
\r
/** Sample poll: replace it with your own. */\r
const SAMPLE_QUESTION = 'Which layout do you reach for first on a new landing page?';\r
const SAMPLE_OPTIONS: PollOption[] = [\r
  { id: 'bento', label: 'Bento grid of features' },\r
  { id: 'split', label: 'Split hero with a product shot' },\r
  { id: 'story', label: 'Long-form story with sticky sections' },\r
  { id: 'headline', label: 'One big headline and nothing else' },\r
];\r
const SAMPLE_COUNTS: PollCounts = { bento: 1204, split: 862, story: 517, headline: 329 };\r
const MAX_OPTIONS = 10;\r
\r
const safe = (n: number | undefined) => (typeof n === 'number' && Number.isFinite(n) && n > 0 ? Math.floor(n) : 0);\r
\r
/**\r
 * Whole-number percentages that add up to exactly 100 whenever any count is\r
 * above 0 (largest remainder method). All zero gives all 0. Remainder ties go\r
 * to the larger count, then to the earlier option. Negative or non-finite\r
 * counts count as 0.\r
 */\r
// oxlint-disable-next-line react/only-export-components -- the percentage maths is public so it can be tested and reused\r
export function pollPercentages(counts: readonly number[]): number[] {\r
  const n = counts.map(safe);\r
  const total = n.reduce((a, b) => a + b, 0);\r
  if (total === 0) return n.map(() => 0);\r
  // Integer maths while the numbers stay exact; shares of very large totals fall back to floats.\r
  const exact = Number.isSafeInteger(total * 100);\r
  const out = n.map((c) => (exact ? (c * 100 - ((c * 100) % total)) / total : Math.floor((c / total) * 100)));\r
  const rest = n.map((c, i) => (exact ? ((c * 100) % total) / total : (c / total) * 100 - (out[i] ?? 0)));\r
  let left = 100 - out.reduce((a, b) => a + b, 0);\r
  const order = n.map((c, i) => ({ i, r: rest[i] ?? 0, c })).sort((a, b) => b.r - a.r || b.c - a.c || a.i - b.i);\r
  for (const o of order) {\r
    if (left <= 0) break;\r
    out[o.i] = (out[o.i] ?? 0) + 1;\r
    left--;\r
  }\r
  // Float rounding on huge totals could overshoot by one: take it back from the smallest remainder.\r
  for (let k = order.length - 1; left < 0 && k >= 0; k--) {\r
    const o = order[k];\r
    if (o && (out[o.i] ?? 0) > 0) {\r
      out[o.i] = (out[o.i] ?? 0) - 1;\r
      left++;\r
    }\r
  }\r
  return out;\r
}\r
\r
const makeFormat = (locale: string, options?: Intl.NumberFormatOptions) => {\r
  try {\r
    return new Intl.NumberFormat(locale, options);\r
  } catch {\r
    return new Intl.NumberFormat('en-US', options);\r
  }\r
};\r
\r
const ballot = (\r
  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">\r
    <path d="M4 13h16v7H4zM7 13V5h10v8M9.5 9l2 2 3.5-4" />\r
  </svg>\r
);\r
const tick = (\r
  <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">\r
    <path d="m3.5 8.5 3 3 6-7" />\r
  </svg>\r
);\r
\r
export default function PollCard({\r
  question,\r
  options,\r
  counts,\r
  onVote,\r
  defaultChoice,\r
  closed = false,\r
  locale = 'en-US',\r
  demoState = 'idle',\r
  eyebrow = 'Community poll',\r
  note,\r
  voteLabel = 'Vote',\r
  units = ['vote', 'votes'],\r
  errorText = 'Your vote did not go through. Check your connection and try again.',\r
  emptyText = 'This poll has no options yet.',\r
  theme = 'dark',\r
  accent = '#9B4DCA',\r
  decoration = 'default',\r
  className = '',\r
}: PollCardProps) {\r
  const uid = useId();\r
  const qid = uid + '-q';\r
  const sample = options === undefined;\r
  const list = useMemo(() => (options ?? SAMPLE_OPTIONS).slice(0, MAX_OPTIONS), [options]);\r
  const base = counts ?? (sample ? SAMPLE_COUNTS : {});\r
  const firstId = list[0]?.id ?? '';\r
  const startChoice = defaultChoice ?? (demoState === 'idle' ? '' : firstId);\r
\r
  const [phase, setPhase] = useState<PollDemoState>(demoState);\r
  const [choice, setChoice] = useState(startChoice);\r
  const [got, setGot] = useState<PollCounts | null>(null);\r
  const [said, setSaid] = useState('');\r
  const [hint, setHint] = useState('');\r
  // Follow prop changes (docs controls) without an effect.\r
  const [prevDemo, setPrevDemo] = useState(demoState);\r
  if (prevDemo !== demoState) {\r
    setPrevDemo(demoState);\r
    setPhase(demoState);\r
    setChoice(startChoice);\r
    setHint('');\r
  }\r
  const countsKey = JSON.stringify(counts ?? null);\r
  const [prevKey, setPrevKey] = useState(countsKey);\r
  if (prevKey !== countsKey) {\r
    setPrevKey(countsKey);\r
    setGot(null);\r
  }\r
\r
  const shown = got ?? base;\r
  const values = list.map((o) => safe(shown[o.id]));\r
  const pcts = pollPercentages(values);\r
  const total = values.reduce((a, b) => a + b, 0);\r
  const num = useMemo(() => makeFormat(locale), [locale]);\r
  const pct = useMemo(() => makeFormat(locale, { style: 'percent', maximumFractionDigits: 0 }), [locale]);\r
  const votesText = (n: number) => num.format(n) + ' ' + (n === 1 ? units[0] : units[1]);\r
\r
  const busy = phase === 'loading';\r
  const showResults = closed || phase === 'voted';\r
  const mine = phase === 'voted' && list.some((o) => o.id === choice) ? choice : '';\r
\r
  const alive = useRef(true);\r
  const request = useRef(0);\r
  const resultsRef = useRef<HTMLDivElement>(null);\r
  const focusResults = useRef(false);\r
  useEffect(() => {\r
    alive.current = true;\r
    return () => {\r
      alive.current = false;\r
    };\r
  }, []);\r
  // After a vote the form is gone: move focus to the results so it is not lost.\r
  useEffect(() => {\r
    if (phase === 'voted' && focusResults.current) {\r
      focusResults.current = false;\r
      resultsRef.current?.focus();\r
    }\r
  }, [phase]);\r
\r
  const finish = (id: string, next: PollCounts) => {\r
    const nums = list.map((o) => safe(next[o.id]));\r
    const shares = pollPercentages(nums);\r
    const picked = list.find((o) => o.id === id);\r
    focusResults.current = true;\r
    setGot(next);\r
    setPhase('voted');\r
    setSaid('Vote counted. ' + list.map((o, i) => o.label + ' ' + pct.format((shares[i] ?? 0) / 100)).join(', ') + '.' + (picked ? ' Your vote: ' + picked.label + '.' : ''));\r
  };\r
\r
  const vote = async () => {\r
    if (busy || showResults) return;\r
    if (!list.some((o) => o.id === choice)) {\r
      setHint('Choose an option first.');\r
      return;\r
    }\r
    setHint('');\r
    const id = choice;\r
    if (!onVote) {\r
      finish(id, { ...shown, [id]: safe(shown[id]) + 1 });\r
      return;\r
    }\r
    const ticket = ++request.current;\r
    setPhase('loading');\r
    try {\r
      const next = await onVote(id);\r
      if (alive.current && ticket === request.current) finish(id, next);\r
    } catch {\r
      if (alive.current && ticket === request.current) setPhase('error');\r
    }\r
  };\r
\r
  const onSubmit = (e: FormEvent<HTMLFormElement>) => {\r
    e.preventDefault();\r
    void vote();\r
  };\r
\r
  const vars = { '--poll-accent-prop': accent } as CSSProperties;\r
  const pill = note ?? (sample ? 'Sample data' : '');\r
\r
  return (\r
    <div className={C.root + ' ' + className} data-theme={theme} style={vars}>\r
      <section className={C.card} aria-labelledby={qid} aria-busy={busy || undefined} data-decoration={decoration}>\r
        <div className={C.top}>\r
          <span className={C.icon}>{ballot}</span>\r
          {eyebrow && <span className={C.eyebrow}>{eyebrow}</span>}\r
          {pill && <span className={C.note}>{pill}</span>}\r
        </div>\r
\r
        {list.length === 0 ? (\r
          <>\r
            <h3 id={qid} className={C.question}>\r
              {question ?? SAMPLE_QUESTION}\r
            </h3>\r
            <p className={C.empty}>{emptyText}</p>\r
          </>\r
        ) : showResults ? (\r
          <>\r
            <h3 id={qid} className={C.question}>\r
              {question ?? SAMPLE_QUESTION}\r
            </h3>\r
            <div ref={resultsRef} className={C.results} tabIndex={-1} role="group" aria-label="Results">\r
              <ul className={C.list}>\r
                {list.map((o, i) => {\r
                  const share = pcts[i] ?? 0;\r
                  const isMine = o.id === mine;\r
                  return (\r
                    <li key={o.id} className={C.bar} data-mine={isMine || undefined} style={{ '--poll-p': share / 100, '--poll-i': i } as CSSProperties}>\r
                      <span className={C.fill} aria-hidden="true" />\r
                      <span className={C.label}>{o.label}</span>\r
                      <span className={C.nums}>\r
                        <span className={C.sr}>{' — '}</span>\r
                        <strong className={C.pct}>{pct.format(share / 100)}</strong>{' '}\r
                        <span className={C.votes}>{'(' + votesText(values[i] ?? 0) + ')'}</span>\r
                      </span>\r
                      {isMine && (\r
                        <span className={C.mine}>\r
                          <span className={C.sr}>. </span>\r
                          {tick}\r
                          Your vote\r
                        </span>\r
                      )}\r
                    </li>\r
                  );\r
                })}\r
              </ul>\r
            </div>\r
            <div className={C.foot}>\r
              <span className={C.total}>{votesText(total)}</span>\r
              <span className={C.hint}>{closed ? 'Poll closed' : 'Thanks, your vote is counted'}</span>\r
            </div>\r
          </>\r
        ) : (\r
          <form className={C.form} onSubmit={onSubmit} noValidate>\r
            <fieldset className={C.fieldset}>\r
              <legend id={qid} className={C.question}>\r
                {question ?? SAMPLE_QUESTION}\r
              </legend>\r
              <div className={C.list}>\r
                {list.map((o) => (\r
                  <label key={o.id} className={C.option}>\r
                    <input\r
                      className={C.radio}\r
                      type="radio"\r
                      name={uid + '-choice'}\r
                      value={o.id}\r
                      checked={choice === o.id}\r
                      onChange={() => {\r
                        if (busy) return;\r
                        setChoice(o.id);\r
                        setHint('');\r
                      }}\r
                    />\r
                    <span className={C.label}>{o.label}</span>\r
                  </label>\r
                ))}\r
              </div>\r
            </fieldset>\r
            {phase === 'error' && (\r
              <p className={C.error} role="alert">\r
                {errorText}\r
              </p>\r
            )}\r
            <div className={C.foot}>\r
              <span className={C.hint} role="status">\r
                {hint || (busy ? 'Sending your vote…' : 'Results show after you vote')}\r
              </span>\r
              <button type="submit" className={C.button} aria-disabled={busy || undefined}>\r
                {busy && <span className={C.spinner} aria-hidden="true" />}\r
                {busy ? 'Voting…' : phase === 'error' ? 'Try again' : voteLabel}\r
              </button>\r
            </div>\r
          </form>\r
        )}\r
        <div className={C.sr} role="status" aria-live="polite">\r
          {said}\r
        </div>\r
      </section>\r
    </div>\r
  );\r
}\r
`;export{e as default};