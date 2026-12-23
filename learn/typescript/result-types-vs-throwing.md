# Result Types vs Throwing

A free TypeScript lesson from CoderGallery: https://codergallery.com/learn/typescript/result-types-vs-throwing

Throwing makes errors *invisible* in types. A **Result type** (`{ ok: true; data } | { ok: false; error }`) makes failures explicit and forces handling.

## Example

```ts
type Result<T, E = Error> =
  | { ok: true; data: T }
  | { ok: false; error: E };

async function safeFetch(url: string): Promise<Result<unknown>> {
  try {
    const res = await fetch(url);
    if (!res.ok) return { ok: false, error: new Error(res.statusText) };
    return { ok: true, data: await res.json() };
  } catch (e) {
    return { ok: false, error: e as Error };
  }
}
```

Output:

```
Callers MUST check r.ok before accessing data
```
