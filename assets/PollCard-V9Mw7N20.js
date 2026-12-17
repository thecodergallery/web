var e=`import { useEffect, useId, useMemo, useRef, useState, type CSSProperties, type FormEvent } from 'react';\r
import './PollCard.css';\r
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
    <div className={'cg-poll ' + className} data-theme={theme} style={vars}>\r
      <section className="cg-poll__card" aria-labelledby={qid} aria-busy={busy || undefined} data-decoration={decoration}>\r
        <div className="cg-poll__top">\r
          <span className="cg-poll__icon">{ballot}</span>\r
          {eyebrow && <span className="cg-poll__eyebrow">{eyebrow}</span>}\r
          {pill && <span className="cg-poll__note">{pill}</span>}\r
        </div>\r
\r
        {list.length === 0 ? (\r
          <>\r
            <h3 id={qid} className="cg-poll__question">\r
              {question ?? SAMPLE_QUESTION}\r
            </h3>\r
            <p className="cg-poll__empty">{emptyText}</p>\r
          </>\r
        ) : showResults ? (\r
          <>\r
            <h3 id={qid} className="cg-poll__question">\r
              {question ?? SAMPLE_QUESTION}\r
            </h3>\r
            <div ref={resultsRef} className="cg-poll__results" tabIndex={-1} role="group" aria-label="Results">\r
              <ul className="cg-poll__bars">\r
                {list.map((o, i) => {\r
                  const share = pcts[i] ?? 0;\r
                  const isMine = o.id === mine;\r
                  return (\r
                    <li key={o.id} className="cg-poll__bar" data-mine={isMine || undefined} style={{ '--poll-p': share / 100, '--poll-i': i } as CSSProperties}>\r
                      <span className="cg-poll__fill" aria-hidden="true" />\r
                      <span className="cg-poll__label">{o.label}</span>\r
                      <span className="cg-poll__nums">\r
                        <span className="cg-poll__sr">{' — '}</span>\r
                        <strong className="cg-poll__pct">{pct.format(share / 100)}</strong>{' '}\r
                        <span className="cg-poll__votes">{'(' + votesText(values[i] ?? 0) + ')'}</span>\r
                      </span>\r
                      {isMine && (\r
                        <span className="cg-poll__mine">\r
                          <span className="cg-poll__sr">. </span>\r
                          {tick}\r
                          Your vote\r
                        </span>\r
                      )}\r
                    </li>\r
                  );\r
                })}\r
              </ul>\r
            </div>\r
            <div className="cg-poll__foot">\r
              <span className="cg-poll__total">{votesText(total)}</span>\r
              <span className="cg-poll__state">{closed ? 'Poll closed' : 'Thanks, your vote is counted'}</span>\r
            </div>\r
          </>\r
        ) : (\r
          <form className="cg-poll__form" onSubmit={onSubmit} noValidate>\r
            <fieldset className="cg-poll__fieldset">\r
              <legend id={qid} className="cg-poll__question">\r
                {question ?? SAMPLE_QUESTION}\r
              </legend>\r
              <div className="cg-poll__options">\r
                {list.map((o) => (\r
                  <label key={o.id} className="cg-poll__option">\r
                    <input\r
                      className="cg-poll__radio"\r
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
                    <span className="cg-poll__label">{o.label}</span>\r
                  </label>\r
                ))}\r
              </div>\r
            </fieldset>\r
            {phase === 'error' && (\r
              <p className="cg-poll__error" role="alert">\r
                {errorText}\r
              </p>\r
            )}\r
            <div className="cg-poll__foot">\r
              <span className="cg-poll__hint" role="status">\r
                {hint || (busy ? 'Sending your vote…' : 'Results show after you vote')}\r
              </span>\r
              <button type="submit" className="cg-poll__button" aria-disabled={busy || undefined}>\r
                {busy && <span className="cg-poll__spinner" aria-hidden="true" />}\r
                {busy ? 'Voting…' : phase === 'error' ? 'Try again' : voteLabel}\r
              </button>\r
            </div>\r
          </form>\r
        )}\r
        <div className="cg-poll__sr" role="status" aria-live="polite">\r
          {said}\r
        </div>\r
      </section>\r
    </div>\r
  );\r
}\r
`;export{e as default};