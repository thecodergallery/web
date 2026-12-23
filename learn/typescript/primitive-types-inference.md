# Primitive Types & Inference

A free TypeScript lesson from CoderGallery: https://codergallery.com/learn/typescript/primitive-types-inference

**Primitives:** `string`, `number`, `boolean`, `null`, `undefined`, `bigint`, `symbol`.

**Inference:** TS guesses types automatically — usually you don't write them on local variables.

**Annotations:** Explicit on **function parameters**, **return types** of public APIs, and ambiguous cases.

Avoid `any` — it disables type checking. Prefer `unknown` when the type is truly unknown.

## Example

```ts
// Inferred — TS knows these
let name = "Alex";        // string
let age = 30;             // number
let active = true;        // boolean

// Annotated
let id: string = "abc-123";
let scores: number[] = [10, 20, 30];

// Functions
function greet(name: string, formal: boolean = false): string {
  return formal ? `Good day, ${name}` : `Hi, ${name}`;
}
```

Output:

```
greet("Alex") → "Hi, Alex"; greet("Alex", true) → "Good day, Alex"
```
