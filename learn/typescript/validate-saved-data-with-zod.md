# Validate Saved Data with Zod

A free TypeScript lesson from CoderGallery: https://codergallery.com/learn/typescript/validate-saved-data-with-zod

Data from **localStorage** is `unknown` — an older version of the app, a browser extension or a user could have changed it. Types don't exist at runtime, so **validate before you trust it**.

Describe a task with a **Zod schema**, then use `safeParse`. On success you get correctly typed tasks; on failure, fall back to an empty list instead of crashing.

Use `z.infer` so the schema is the single source of truth for the `Task` type.

**Checkpoint:** reload the app with valid and broken data in localStorage. Valid tasks load; broken data never reaches your reducer.

## Example

```ts
import { z } from "zod";

const Base = z.object({ id: z.string(), title: z.string().min(1), priority: z.enum(["low", "medium", "high"]) });
const TaskSchema = z.discriminatedUnion("status", [
  Base.extend({ status: z.literal("open") }),
  Base.extend({ status: z.literal("done"), completedAt: z.string() }),
]);
export type Task = z.infer<typeof TaskSchema>;

export function loadTasks(): Task[] {
  const raw = localStorage.getItem("tasks");
  const parsed = z.array(TaskSchema).safeParse(raw ? JSON.parse(raw) : []);
  return parsed.success ? parsed.data : [];
}
```

Output:

```
Valid saved data → typed Task[]; broken data → [] instead of a crash.
```
