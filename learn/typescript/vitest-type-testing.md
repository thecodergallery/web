# Vitest + Type Testing

A free TypeScript lesson from CoderGallery: https://codergallery.com/learn/typescript/vitest-type-testing

Test runtime *and* types. Vitest supports type-level tests via `expectTypeOf` (from `expect-type`).

## Example

```ts
import { expectTypeOf, test } from "vitest";
import { add } from "./add";

test("add types", () => {
  expectTypeOf(add).parameter(0).toEqualTypeOf<number>();
  expectTypeOf(add(1, 2)).toBeNumber();
});
```

Output:

```
Type contracts are exercised by your test suite
```
