# Arrays, Tuples & Objects

A free TypeScript lesson from CoderGallery: https://codergallery.com/learn/typescript/arrays-tuples-objects

**Arrays:** `number[]` or `Array<number>`.
**Tuples:** fixed-length, fixed-type — `[string, number]`.
**Objects:** describe shape inline or via type alias.

**Optional** properties use `?`. **Readonly** prevents mutation.

## Example

```ts
// Object shape
type User = {
  id: string;
  name: string;
  email?: string;            // optional
  readonly createdAt: Date;  // immutable
};

const u: User = {
  id: "1",
  name: "Sam",
  createdAt: new Date(),
};

// Tuple
const point: [number, number] = [3, 4];

// Array of users
const users: User[] = [u];
```

Output:

```
Strongly typed user object, point tuple, and user array
```
