# Performance: keys, memo, lazy

A free React lesson from CoderGallery: https://codergallery.com/learn/react/performance-keys-memo-lazy

**Common wins:**
- Stable, unique `key` props prevent unnecessary re-renders
- `React.memo(Component)` skips renders when props are shallow-equal
- `useCallback` / `useMemo` keep referential equality for memoized children
- `React.lazy` + `<Suspense>` code-split routes

**Measure first** with React DevTools Profiler before optimizing.

## Example

```jsx
import { lazy, Suspense, memo, useCallback, useState } from "react";

const Heavy = lazy(() => import("./Heavy"));

const Row = memo(function Row({ item, onClick }) {
  return <li onClick={onClick}>{item}</li>;
});

function List({ items }) {
  const [selected, setSelected] = useState(null);
  const handleClick = useCallback((id) => setSelected(id), []);
  return (
    <>
      <ul>{items.map(i => <Row key={i.id} item={i.label} onClick={() => handleClick(i.id)} />)}</ul>
      <Suspense fallback={<p>Loading…</p>}><Heavy /></Suspense>
    </>
  );
}
```

Output:

```
A list and a lazily-loaded heavy component, with memoized rows
```
