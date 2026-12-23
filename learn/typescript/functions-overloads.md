# Functions & Overloads

A free TypeScript lesson from CoderGallery: https://codergallery.com/learn/typescript/functions-overloads

Annotate **parameters** and **return types** for clarity. Use `void` when nothing is returned, `never` for functions that always throw.

**Optional** params with `?`, **defaults** with `=`, **rest** with `...args: T[]`.

**Function types** can be aliased and reused.

## Example

```ts
type Mapper<T, U> = (item: T) => U;

function map<T, U>(arr: T[], fn: Mapper<T, U>): U[] {
  const out: U[] = [];
  for (const item of arr) out.push(fn(item));
  return out;
}

const lengths = map(["a", "bb", "ccc"], s => s.length); // number[]

function fail(msg: string): never { throw new Error(msg); }
```

Output:

```
lengths === [1, 2, 3]; fail throws
```
