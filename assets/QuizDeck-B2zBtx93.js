var e=`import { useEffect, useId, useRef, useState, type CSSProperties } from 'react';
import './QuizDeck.css';

export interface QuizQuestion {
  question: string;
  options: string[];
  /** Index of the right option. */
  answer: number;
  /** Shown once the answer is in. */
  why?: string;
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

export interface QuizResult {
  right: number;
  total: number;
  percent: number;
  /** Picked option per question. null means time ran out. */
  picks: (number | null)[];
}

export interface QuizDeckProps {
  title?: string;
  questions?: QuizQuestion[];
  /** Show right and wrong after each question, or only at the end. */
  feedback?: 'instant' | 'end';
  /** Seconds per question. 0 means no clock. */
  seconds?: number;
  /** Percent needed to pass. 0 hides the verdict. */
  passPercent?: number;
  onComplete?: (result: QuizResult) => void;
  /** Colour theme. */
  theme?: 'dark' | 'light';
  /** Accent for what is on or selected. Text on it turns black or white by itself. */
  accent?: string;
  /** Anchor for links such as #pricing. */
  id?: string;
  className?: string;
}

const LETTERS = 'ABCDEFGHI';

// A quiz with answer keys that stay down, a lamp for every question and a score that rolls in at the end.
export default function QuizDeck({
  title = 'React warm-up',
  questions = [
    {
      question: 'Which hook keeps a value without causing a render?',
      options: ['useState', 'useRef', 'useMemo', 'useId'],
      answer: 1,
      why: 'Changing ref.current never re-renders the component.',
    },
    {
      question: 'What does a list item need so React can track it?',
      options: ['A class', 'An index', 'A stable key', 'A ref'],
      answer: 2,
      why: 'A stable key lets React match items between renders.',
    },
    {
      question: 'When does the function returned from an effect run?',
      options: [
        'Before every paint',
        'Only on errors',
        'Never on unmount',
        'Before the effect runs again, and on unmount',
      ],
      answer: 3,
      why: 'It is the clean-up step for timers, listeners and requests.',
    },
  ],
  feedback = 'instant',
  seconds = 0,
  passPercent = 60,
  onComplete,
  theme = 'dark',
  accent = '#FF5A1F',
  id: anchor,
  className = '',
}: QuizDeckProps) {
  const group = useId();
  const next = useRef<HTMLButtonElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const [at, setAt] = useState(0);
  const [pick, setPick] = useState<number | null>(null);
  const [picks, setPicks] = useState<(number | null)[]>([]);
  const [left, setLeft] = useState(seconds);
  const [started, setStarted] = useState(false);
  const total = questions.length;
  const done = total > 0 && at >= total;
  const locked = picks.length > at;
  const now = questions[at];
  const right = picks.filter((p, i) => p === questions[i]?.answer).length;
  const percent = total ? Math.round((right / total) * 100) : 0;

  const move = (list: (number | null)[]) => {
    follow.current = true;
    setAt(at + 1);
    setPick(null);
    setLeft(seconds);
    if (at + 1 < total) return;
    const score = list.filter((p, i) => p === questions[i]?.answer).length;
    onComplete?.({ right: score, total, percent: Math.round((score / total) * 100), picks: list });
  };
  const lock = (value: number | null) => {
    follow.current = true;
    const list = [...picks, value];
    setPicks(list);
    if (feedback === 'end') move(list);
  };
  const timeUp = useRef(lock);
  useEffect(() => {
    timeUp.current = lock;
  });
  // The clock starts with the first answer, so nobody loses time by arriving.
  const ticking = seconds > 0 && started && !locked && !done;
  useEffect(() => {
    if (!ticking) return;
    const id = setTimeout(() => (left <= 1 ? timeUp.current(pick) : setLeft(left - 1)), 1000);
    return () => clearTimeout(id);
  }, [ticking, left, pick]);
  // Focus follows the quiz, but only after an answer: never on arrival, and never while someone is choosing.
  const follow = useRef(false);
  useEffect(() => {
    if (!follow.current) return;
    if (locked && !done) next.current?.focus();
    else heading.current?.focus();
  }, [done, locked, at]);

  const lampState = (i: number) => {
    if (i >= picks.length) return i === at ? 'now' : undefined;
    if (feedback === 'end' && !done) return 'in';
    return picks[i] === questions[i]?.answer ? 'right' : 'wrong';
  };
  const lampText = { now: 'current', in: 'answered', right: 'right', wrong: 'wrong' };
  return (
    <section data-mech="quiz-deck" id={anchor}
      className={\`quiz-deck \${className}\`}
      data-theme={theme}
      aria-label={title}
      style={{ '--m-accent-prop': accent } as CSSProperties}
    >
      <div data-panel="" data-m="pane">
        <div data-head="">
          <h2>{title}</h2>
          {seconds > 0 && !done && (
            <span className="qd-clock" role="timer" aria-label={\`\${left} seconds left\`}>
              <MechDrum text={String(left).padStart(2, '0')} />
              <span aria-hidden="true">sec</span>
            </span>
          )}
        </div>
        <ol className="qd-lamps" aria-label="Progress">
          {questions.map((q, i) => {
            const state = lampState(i);
            return (
              <li key={q.question} data-state={state} aria-current={state === 'now' ? 'step' : undefined}>
                <span data-sr="">
                  Question {i + 1}
                  {state ? \`, \${lampText[state as keyof typeof lampText]}\` : ''}
                </span>
              </li>
            );
          })}
        </ol>
        {!total && <p>No questions yet.</p>}
        {now && !done && (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (locked) move(picks);
              else if (pick !== null) lock(pick);
            }}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !(e.target instanceof HTMLButtonElement)) {
                e.preventDefault();
                if (pick !== null || locked) e.currentTarget.requestSubmit();
                return;
              }
              const i = Number(e.key) - 1;
              if (locked || e.metaKey || e.ctrlKey || e.altKey || !(i >= 0 && i < Math.min(9, now.options.length)))
                return;
              e.preventDefault();
              setStarted(true);
              setPick(i);
            }}
          >
            <h3 ref={heading} tabIndex={-1} id={\`\${group}q\`}>
              <small>
                {at + 1} of {total}
              </small>
              {now.question}
            </h3>
            <div className="qd-options" role="radiogroup" aria-labelledby={\`\${group}q\`}>
              {now.options.slice(0, 9).map((option, i) => {
                const mark = !locked ? undefined : i === now.answer ? 'right' : i === picks[at] ? 'wrong' : 'off';
                return (
                  <label key={option} data-m="key" data-mark={mark}>
                    <input
                      type="radio"
                      name={\`\${group}\${at}\`}
                      checked={(locked ? picks[at] : pick) === i}
                      disabled={locked}
                      onChange={() => {
                        setStarted(true);
                        setPick(i);
                      }}
                    />
                    <span className="qd-letter" aria-hidden="true">
                      {LETTERS[i]}
                    </span>
                    <span>{option}</span>
                    {mark === 'right' && <small>Right answer</small>}
                    {mark === 'wrong' && <small>Your answer</small>}
                  </label>
                );
              })}
            </div>
            <div className="qd-foot">
              <div role="status">
                {locked && (
                  <p className="qd-why" data-m="well">
                    <b>{picks[at] === now.answer ? 'Correct.' : picks[at] === null ? 'Time is up.' : 'Not quite.'}</b>{' '}
                    {now.why}
                  </p>
                )}
              </div>
              <button ref={next} type="submit" data-m="key action main" disabled={!locked && pick === null}>
                {!locked && feedback === 'instant' ? 'Check' : at + 1 === total ? 'See score' : 'Next'}
              </button>
            </div>
          </form>
        )}
        {done && (
          <div className="qd-score">
            <h3 ref={heading} tabIndex={-1}>
              <small>Your score</small>
              <span className="qd-percent">
                <MechDrum text={String(percent)} />
                <span aria-hidden="true">%</span>
                <span data-sr="">percent</span>
              </span>
            </h3>
            <p>
              {right} of {total} right.{' '}
              {passPercent > 0 && <b>{percent >= passPercent ? 'You passed.' : \`You need \${passPercent}% to pass.\`}</b>}
            </p>
            <ol className="qd-review">
              {questions.map((q, i) => {
                const mine = picks[i];
                const ok = mine === q.answer;
                return (
                  <li key={q.question} data-state={ok ? 'right' : 'wrong'}>
                    <b>{q.question}</b>
                    <span>
                      {ok ? 'Right: ' : 'Right answer: '}
                      {q.options[q.answer]}
                    </span>
                    {!ok && <span>You said: {mine == null ? 'no answer' : q.options[mine]}</span>}
                  </li>
                );
              })}
            </ol>
            <button
              type="button"
              data-m="key action main"
              onClick={() => {
                setAt(0);
                setPicks([]);
                setPick(null);
                setLeft(seconds);
                setStarted(false);
              }}
            >
              Try again
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
`;export{e as default};