# Union & Literal Types

A free TypeScript lesson from CoderGallery: https://codergallery.com/learn/typescript/union-literal-types

**Union (`|`)** — value is one of several types.
**Literal types** — narrow a string/number to specific values.

Combine for ergonomic enums-without-enum:

```
type Status = "idle" | "loading" | "success" | "error";
```

Narrow unions inside code with `typeof`, `in`, `instanceof`, or equality checks. TS understands these (**type narrowing**).

## Example

```ts
type Status = "idle" | "loading" | "success" | "error";

function render(s: Status) {
  switch (s) {
    case "idle":    return "Click to start";
    case "loading": return "Working…";
    case "success": return "Done!";
    case "error":   return "Try again";
  }
}

// Type narrowing
function len(x: string | number): number {
  if (typeof x === "string") return x.length; // x is string here
  return x.toString().length;                  // x is number here
}
```

Output:

```
Status switch returns the right label; len handles both types safely
```
