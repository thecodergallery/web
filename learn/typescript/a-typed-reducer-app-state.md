# A Typed Reducer & App State

A free TypeScript lesson from CoderGallery: https://codergallery.com/learn/typescript/a-typed-reducer-app-state

Drive every change to the task list through **one typed reducer**.

Describe each change as a member of an **action union**: add, toggle, rename, remove. Each action carries exactly the data it needs.

In the reducer, `switch` on `action.type`. Inside each case TypeScript narrows the action, so `action.title` only exists where it should.

Finish with an **exhaustive check**: assign the action to `never` in the default branch. If someone adds a new action and forgets to handle it, the build fails.

## Example

```ts
import type { Task } from "./task";

type Action =
  | { type: "add"; title: string }
  | { type: "toggle"; id: string }
  | { type: "remove"; id: string };

export function tasksReducer(tasks: Task[], action: Action): Task[] {
  switch (action.type) {
    case "add":
      return [...tasks, { id: crypto.randomUUID(), title: action.title, priority: "medium", status: "open" }];
    case "toggle":
      return tasks.map((t) => t.id !== action.id ? t
        : t.status === "open" ? { ...t, status: "done", completedAt: new Date().toISOString() }
        : { id: t.id, title: t.title, priority: t.priority, status: "open" });
    case "remove":
      return tasks.filter((t) => t.id !== action.id);
    default: {
      const unhandled: never = action;
      return unhandled;
    }
  }
}
```

Output:

```
useReducer(tasksReducer, []) → [tasks, dispatch], where dispatch only accepts valid actions.
```
