import type { Lang } from './run';

export const TEMPLATES: Record<Lang, string> = {
  javascript: `// Press Run (or Ctrl/Cmd + Enter). console.log output shows on the right.
function greet(name) {
  return \`Hello, \${name}!\`;
}

console.log(greet('CoderGallery'));
console.log([1, 2, 3].map((n) => n * 2));
`,
  typescript: `type Task = { title: string; done: boolean };

const tasks: Task[] = [
  { title: 'Learn TypeScript', done: false },
  { title: 'Ship a side project', done: true },
];

function pending(items: Task[]): string[] {
  return items.filter((t) => !t.done).map((t) => t.title);
}

console.log(pending(tasks));
`,
  react: `import { useState } from 'react';

export default function App() {
  const [count, setCount] = useState(0);
  return (
    <main>
      <h1>Count: {count}</h1>
      <button onClick={() => setCount((c) => c + 1)}>Add one</button>
    </main>
  );
}
`,
};
