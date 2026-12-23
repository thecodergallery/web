# Generic Constraints

A free TypeScript lesson from CoderGallery: https://codergallery.com/learn/typescript/generic-constraints

Use `extends` to *constrain* a generic — guarantee the type has certain shape while keeping it specific.

## Example

```ts
function pluck<T, K extends keyof T>(obj: T, keys: K[]): T[K][] {
  return keys.map(k => obj[k]);
}

const user = { id: 1, name: "Ada", age: 36 };
const values = pluck(user, ["id", "name"]); // (number | string)[]
```

Output:

```
Type-safe property picking — wrong key names error at compile time
```
