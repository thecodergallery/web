# Typing async/await & Promises

A free TypeScript lesson from CoderGallery: https://codergallery.com/learn/typescript/typing-async-await-promises

`async` functions return `Promise<T>`. The return type is inferred from `return` statements.

Use `Awaited<T>` to unwrap nested promises.

## Example

```ts
async function getUser(id: string): Promise<{ id: string; name: string }> {
  const res = await fetch(`/api/users/${id}`);
  if (!res.ok) throw new Error("Not found");
  return res.json();
}

type Unwrapped = Awaited<ReturnType<typeof getUser>>; // { id; name }
```

Output:

```
Promise types flow through async/await automatically
```
