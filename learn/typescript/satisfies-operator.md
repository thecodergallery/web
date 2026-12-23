# satisfies Operator

A free TypeScript lesson from CoderGallery: https://codergallery.com/learn/typescript/satisfies-operator

`satisfies` checks a value against a type **without widening or narrowing** — you keep the most precise inferred type.

Great for config objects where you want both validation *and* literal precision.

## Example

```ts
type Color = "red" | "green" | "blue";
const palette = {
  primary: "red",
  secondary: "blue",
} satisfies Record<string, Color>;

// palette.primary is typed as "red", not just Color
palette.primary.toUpperCase(); // ✅
```

Output:

```
Validate shape AND keep the literal types — best of both worlds
```
