# Type Guards & Narrowing

A free TypeScript lesson from CoderGallery: https://codergallery.com/learn/typescript/type-guards-narrowing

**Type guards** are runtime checks TS understands:
- `typeof x === "string"`
- `x instanceof Error`
- `"key" in obj`

**User-defined type guards** use the predicate `x is T`:

```
function isCat(a: Animal): a is Cat { return "meow" in a; }
```

**Discriminated unions** are the cleanest way to model many states.

## Example

```ts
type Cat = { kind: "cat"; meow: () => void };
type Dog = { kind: "dog"; bark: () => void };
type Pet = Cat | Dog;

function speak(p: Pet) {
  // Discriminant narrows automatically
  if (p.kind === "cat") p.meow();
  else p.bark();
}

function isError(x: unknown): x is Error {
  return x instanceof Error;
}
```

Output:

```
speak calls the right method; isError narrows unknown safely
```
