# Enums & const assertions

A free TypeScript lesson from CoderGallery: https://codergallery.com/learn/typescript/enums-const-assertions

**Enums** group related constants. `const enum` inlines them at compile time. Modern TS code often **prefers union literals** or `as const` objects for safety and tree-shaking.

**`as const`** — narrows an object/array to readonly literal types.

## Example

```ts
// Classic enum
enum Role { Admin = "admin", User = "user", Guest = "guest" }

// Modern alternative
const ROLES = ["admin", "user", "guest"] as const;
type Role2 = typeof ROLES[number]; // "admin" | "user" | "guest"

// Const object
const HTTP = { OK: 200, NOT_FOUND: 404 } as const;
type HttpCode = typeof HTTP[keyof typeof HTTP]; // 200 | 404
```

Output:

```
Role2 and HttpCode are precise literal unions, no enum required
```
