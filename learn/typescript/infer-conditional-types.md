# infer & Conditional Types

A free TypeScript lesson from CoderGallery: https://codergallery.com/learn/typescript/infer-conditional-types

`infer` extracts a type inside a conditional. Powers many utility types (e.g. `ReturnType`).

## Example

```ts
type MyReturn<T> = T extends (...a: any[]) => infer R ? R : never;

function greet() { return "hi"; }
type G = MyReturn<typeof greet>; // string

type UnboxArr<T> = T extends (infer U)[] ? U : T;
type Item = UnboxArr<number[]>; // number
```

Output:

```
Type-level pattern matching for libraries and utilities
```
