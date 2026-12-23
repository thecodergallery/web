# Interfaces vs Type Aliases

A free TypeScript lesson from CoderGallery: https://codergallery.com/learn/typescript/interfaces-vs-type-aliases

Both describe shapes. Differences:

- **interface** — extendable via `extends`, supports declaration merging. Best for **public object shapes / class contracts**.
- **type** — can express unions, intersections, mapped/conditional types. More powerful overall.

**Rule of thumb:** use `type` by default; use `interface` when you specifically need extension or merging.

## Example

```ts
interface Animal { name: string; }
interface Dog extends Animal { breed: string; }

const d: Dog = { name: "Rex", breed: "Lab" };

type Result<T> =
  | { ok: true; value: T }
  | { ok: false; error: string };

function unwrap<T>(r: Result<T>): T {
  if (!r.ok) throw new Error(r.error);
  return r.value;
}
```

Output:

```
Dog satisfies Animal; Result is a discriminated union you can narrow
```
