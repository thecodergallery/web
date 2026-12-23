# Generics in Depth

A free TypeScript lesson from CoderGallery: https://codergallery.com/learn/typescript/generics-in-depth

Generics let code work with **any type** while preserving type information.

**Constraints** (`T extends U`) restrict what `T` can be.
**Defaults** give a fallback type.

Generics power libraries like React (`useState<T>`), arrays (`Array<T>`), promises (`Promise<T>`).

## Example

```ts
function pluck<T, K extends keyof T>(obj: T, keys: K[]): T[K][] {
  return keys.map(k => obj[k]);
}

const user = { id: 1, name: "Sam", age: 30 };
const vals = pluck(user, ["name", "age"]); // (string | number)[]

class Box<T = string> {
  constructor(public value: T) {}
}

const b1 = new Box("hi");      // Box<string>
const b2 = new Box<number>(42); // Box<number>
```

Output:

```
pluck returns the typed values for the given keys
```
