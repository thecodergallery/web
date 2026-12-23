# Mapped & Conditional Types

A free TypeScript lesson from CoderGallery: https://codergallery.com/learn/typescript/mapped-conditional-types

**Mapped types** transform each property: `{ [K in keyof T]: ... }`.
**Conditional types** branch on a type relation: `T extends U ? X : Y`.

These power most utility types under the hood.

## Example

```ts
// Mapped — make all properties nullable
type Nullable<T> = { [K in keyof T]: T[K] | null };

// Conditional — extract array element type
type ElementOf<T> = T extends (infer E)[] ? E : never;

type N = Nullable<{ a: number; b: string }>; // { a: number | null; b: string | null }
type E = ElementOf<string[]>;                 // string
```

Output:

```
Type transformations evaluated entirely at compile time
```
