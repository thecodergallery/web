# useRef & useMemo

A free React lesson from CoderGallery: https://codergallery.com/learn/react/useref-usememo

**useRef** — a mutable container that survives renders without triggering re-renders. Used for DOM access and storing values like timer IDs.

**useMemo** — memoizes an expensive computation; re-runs only when deps change.

**useCallback** — same idea for functions.

Use memoization sparingly — premature optimization adds complexity.

## Example

```jsx
import { useRef, useMemo, useState } from "react";

function Search({ items }) {
  const inputRef = useRef(null);
  const [q, setQ] = useState("");

  const filtered = useMemo(
    () => items.filter(i => i.toLowerCase().includes(q.toLowerCase())),
    [items, q]
  );

  return (
    <div>
      <input ref={inputRef} value={q} onChange={e => setQ(e.target.value)} />
      <button onClick={() => inputRef.current?.focus()}>Focus</button>
      <ul>{filtered.map(i => <li key={i}>{i}</li>)}</ul>
    </div>
  );
}
```

Output:

```
A search input filtering a list; the Focus button focuses the input via ref
```
