# Utility Types

A free TypeScript lesson from CoderGallery: https://codergallery.com/learn/typescript/utility-types

TS ships with built-in helpers that transform types:

- `Partial<T>` — all props optional
- `Required<T>` — all props required
- `Readonly<T>` — frozen
- `Pick<T, K>` — keep only K
- `Omit<T, K>` — drop K
- `Record<K, V>` — object with K → V
- `ReturnType<F>` / `Parameters<F>` — extract from a function

## Example

```ts
type User = { id: string; name: string; email: string; admin: boolean };

type UserUpdate = Partial<User>;          // all optional
type PublicUser = Omit<User, "email">;    // no email
type UserId    = Pick<User, "id">;        // { id: string }
type UsersById = Record<string, User>;    // { [id]: User }

function getUser(): User { return { id: "1", name: "X", email: "", admin: false }; }
type R = ReturnType<typeof getUser>; // User
```

Output:

```
All derived types stay in sync if User changes
```
