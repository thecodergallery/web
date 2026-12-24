var e=`import { useEffect, useId, useMemo, useRef, useState, type CSSProperties, type FormEvent } from 'react';
import './PollCard.css';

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
    <div id={anchor} data-mech="poll-card" className={'cg-poll ' + className} data-theme={theme} style={vars}>
      <section data-m="pane" className="cg-poll__card" aria-labelledby={qid} aria-busy={busy || undefined} data-decoration={decoration}>
        <div className="cg-poll__top">
          <span className="cg-poll__icon">{ballot}</span>
          {eyebrow && <span className="cg-poll__eyebrow">{eyebrow}</span>}
          {pill && <span data-m="tag" className="cg-poll__note">{pill}</span>}
        </div>

        {list.length === 0 ? (
          <>
            <h3 id={qid} className="cg-poll__question">
              {question ?? SAMPLE_QUESTION}
            </h3>
            <p className="cg-poll__empty">{emptyText}</p>
          </>
        ) : showResults ? (
          <>
            <h3 id={qid} className="cg-poll__question">
              {question ?? SAMPLE_QUESTION}
            </h3>
            <div ref={resultsRef} className="cg-poll__results" tabIndex={-1} role="group" aria-label="Results">
              <ul className="cg-poll__bars">
                {list.map((o, i) => {
                  const share = pcts[i] ?? 0;
                  const isMine = o.id === mine;
                  return (
                    <li data-m="flap" key={o.id} className="cg-poll__bar" data-mine={isMine || undefined} style={{ '--poll-p': share / 100, '--poll-i': i } as CSSProperties}>
                      <span data-m="gauge" className="cg-poll__fill" aria-hidden="true" />
                      <span className="cg-poll__label">{o.label}</span>
                      <span className="cg-poll__nums">
                        <span className="cg-poll__sr">{' — '}</span>
                        <strong className="cg-poll__pct"><MechDrum text={String(pct.format(share / 100))} /></strong>{' '}
                        <span className="cg-poll__votes">{'(' + votesText(values[i] ?? 0) + ')'}</span>
                      </span>
                      {isMine && (
                        <span className="cg-poll__mine">
                          <span className="cg-poll__sr">. </span>
                          {tick}
                          Your vote
                        </span>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
            <div className="cg-poll__foot">
              <span className="cg-poll__total">{votesText(total)}</span>
              <span className="cg-poll__state">{closed ? 'Poll closed' : 'Thanks, your vote is counted'}</span>
            </div>
          </>
        ) : (
          <form className="cg-poll__form" onSubmit={onSubmit} noValidate>
            <fieldset className="cg-poll__fieldset">
              <legend id={qid} className="cg-poll__question">
                {question ?? SAMPLE_QUESTION}
              </legend>
              <div className="cg-poll__options">
                {list.map((o) => (
                  <label data-m="key" key={o.id} className="cg-poll__option">
                    <input data-m="socket"
                      className="cg-poll__radio"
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
                    <span className="cg-poll__label">{o.label}</span>
                  </label>
                ))}
              </div>
            </fieldset>
            {phase === 'error' && (
              <p className="cg-poll__error" role="alert">
                {errorText}
              </p>
            )}
            <div className="cg-poll__foot">
              <span className="cg-poll__hint" role="status">
                {hint || (busy ? 'Sending your vote…' : 'Results show after you vote')}
              </span>
              <button data-m="main" type="submit" className="cg-poll__button" aria-disabled={busy || undefined}>
                {busy && <span className="cg-poll__spinner" aria-hidden="true" />}
                {busy ? 'Voting…' : phase === 'error' ? 'Try again' : voteLabel}
              </button>
            </div>
          </form>
        )}
        <div className="cg-poll__sr" role="status" aria-live="polite">
          {said}
        </div>
      </section>
    </div>
  );
}
`;export{e as default};