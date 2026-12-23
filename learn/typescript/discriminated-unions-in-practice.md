# Discriminated Unions in Practice

A free TypeScript lesson from CoderGallery: https://codergallery.com/learn/typescript/discriminated-unions-in-practice

Discriminated unions model state machines and request states cleanly. Pair with **exhaustive switches** using `never`.

## Example

```ts
type Fetch<T> =
  | { status: "idle" }
  | { status: "loading" }
  | { status: "success"; data: T }
  | { status: "error"; error: string };

function render<T>(s: Fetch<T>): string {
  switch (s.status) {
    case "idle": return "Click load";
    case "loading": return "...";
    case "success": return JSON.stringify(s.data);
    case "error": return s.error;
    default: { const _x: never = s; return _x; } // exhaustive
  }
}
```

Output:

```
Adding a new state is a compile error until you handle it
```
