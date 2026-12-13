import { useState } from 'react';
import { Check, RotateCcw, X } from 'lucide-react';
import type { QuizQuestion } from '@/lib/learn';
import { CodeView } from './CodeView';

/** Self-check quiz. Nothing is sent anywhere; answers are only shown on this page. */
export function Quiz({ questions, ts }: { questions: QuizQuestion[]; ts: boolean }) {
  const [picked, setPicked] = useState<Record<number, number>>({});
  if (!questions.length) return null;
  const answered = Object.keys(picked).length;
  const right = questions.filter((q, i) => picked[i] === q.answer).length;

  return (
    <section className="panel-h mt-14 p-6 sm:p-8" aria-labelledby="quiz-title">
      <div className="flex items-center justify-between gap-3">
        <h2 id="quiz-title" className="text-2xl font-medium tracking-tight">Quick <span className="serif-num">check.</span></h2>
        {answered > 0 && (
          <button onClick={() => setPicked({})} className="inline-flex items-center gap-1.5 text-sm text-fg-2 hover:text-foreground">
            <RotateCcw size={14} /> Reset
          </button>
        )}
      </div>
      <p className="meta mt-2">
        {answered === questions.length ? `You got ${right} of ${questions.length}.` : `${questions.length} questions. Pick an answer to see why.`}
      </p>
      <ol className="mt-6 space-y-8">
        {questions.map((q, qi) => {
          const choice = picked[qi];
          const shown = choice !== undefined;
          return (
            <li key={qi}>
              <p className="font-medium">
                <span className="serif-num mr-2 text-lg">{qi + 1}.</span>
                {q.question}
              </p>
              {q.code && (
                <div className="mt-3">
                  <CodeView code={q.code} ts={ts} />
                </div>
              )}
              <div className="mt-3 grid gap-2 sm:grid-cols-2">
                {q.options.map((o, oi) => {
                  const isRight = oi === q.answer;
                  const state = !shown ? '' : isRight ? '!border-[hsl(var(--success))] bg-[hsl(var(--success)/.12)]' : oi === choice ? '!border-[hsl(var(--danger))] bg-[hsl(var(--danger)/.1)]' : 'opacity-55';
                  return (
                    <button
                      key={oi}
                      disabled={shown}
                      onClick={() => setPicked((p) => ({ ...p, [qi]: oi }))}
                      className={`flex items-center justify-between gap-2 rounded-md border border-line-strong px-4 py-3 text-left text-[15px] transition enabled:hover:border-[color:var(--h-ink)] ${state}`}
                    >
                      <span>{o}</span>
                      {shown && isRight && <Check size={16} className="text-success" />}
                      {shown && !isRight && oi === choice && <X size={16} className="text-[hsl(var(--danger))]" />}
                    </button>
                  );
                })}
              </div>
              {shown && <p className="muted mt-3 rounded-md bg-[color:var(--h-sunk)] px-4 py-3 text-sm">{q.explanation}</p>}
            </li>
          );
        })}
      </ol>
    </section>
  );
}
