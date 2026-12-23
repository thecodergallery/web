# Model Tasks with Unions & Literal Types

A free TypeScript lesson from CoderGallery: https://codergallery.com/learn/typescript/model-tasks-with-unions-literal-types

Start the Task Manager by **modelling the data**, before any UI.

**Literal types** restrict a field to a fixed set of values: a priority is `"low" | "medium" | "high"`, never any string.

**Discriminated unions** describe states that carry different data. An open task has no completion date; a done task always has one. A shared `status` field tells TypeScript which shape you have, so it can't be wrong.

**Rule of thumb:** if two fields only make sense together, put them in the same branch of a union instead of making both optional.

## Example

```ts
type Priority = "low" | "medium" | "high";

type OpenTask = { id: string; title: string; priority: Priority; status: "open" };
type DoneTask = { id: string; title: string; priority: Priority; status: "done"; completedAt: string };

export type Task = OpenTask | DoneTask;

export function label(task: Task): string {
  switch (task.status) {
    case "open": return `${task.title} (${task.priority})`;
    case "done": return `${task.title} — done ${task.completedAt}`;
  }
}
```

Output:

```
label({ id: "1", title: "Write docs", priority: "high", status: "open" }) → "Write docs (high)"
```
