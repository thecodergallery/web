import { useState } from 'react';
import { CircleAlert, CircleCheck, Heart } from 'lucide-react';

/* One small thing to play with per course, showing what the language feels like. */

const OPS = [
  ['.sort()', '[1, 2, 3]'],
  ['.reverse()', '[2, 1, 3]'],
  ['.map(n => n * 2)', '[6, 2, 4]'],
];
function JavaScriptDemo() {
  const [op, setOp] = useState(0);
  return (
    <div className="cd">
      <pre><b>[3, 1, 2]</b><i key={op} className="cd-pop">{OPS[op][0]}</i>{'\n'}<span className="cd-out">{'→ '}{OPS[op][1]}</span></pre>
      <div className="cd-row" role="group" aria-label="Array method">
        {OPS.map(([name], i) => <button key={name} type="button" aria-pressed={i === op} onClick={() => setOp(i)}>{name}</button>)}
      </div>
    </div>
  );
}

function ReactDemo() {
  const [likes, setLikes] = useState(2);
  return (
    <div className="cd">
      <pre>const [likes, setLikes] = useState(<b key={likes} className="cd-pop">{likes}</b>);</pre>
      <div className="cd-row">
        <button type="button" className="cd-like" onClick={() => setLikes(likes + 1)}>
          <Heart key={likes} size={20} fill="currentColor" className="cd-pop" /> {likes} likes
        </button>
      </div>
    </div>
  );
}

function TypeScriptDemo() {
  const [bad, setBad] = useState(true);
  return (
    <div className="cd">
      <pre>let score: <b>number</b> = <u data-bad={bad || undefined}>{bad ? '"5"' : '5'}</u>;</pre>
      <p className="cd-note" data-bad={bad || undefined} role="status">
        {bad ? <CircleAlert size={17} /> : <CircleCheck size={17} />}
        {bad ? "Type 'string' is not assignable to type 'number'." : 'No problems found.'}
      </p>
      <div className="cd-row"><button type="button" onClick={() => setBad(!bad)}>{bad ? 'Fix it' : 'Break it again'}</button></div>
    </div>
  );
}

const demos: Record<string, () => React.JSX.Element> = { javascript: JavaScriptDemo, react: ReactDemo, typescript: TypeScriptDemo };
export function CourseDemo({ slug }: { slug: string }) {
  const Demo = demos[slug];
  return Demo ? <Demo /> : null;
}
