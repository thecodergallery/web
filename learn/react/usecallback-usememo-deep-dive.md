# useCallback & useMemo (deep dive)

A free React lesson from CoderGallery: https://codergallery.com/learn/react/usecallback-usememo-deep-dive

**useMemo** caches a *value*. **useCallback** caches a *function*. Both depend on a deps array.

**Don't memoize everything** — it has its own cost. Reach for it when:
- You pass callbacks/objects into memoized children (`React.memo`)
- You compute something genuinely expensive
- You're in a tight render loop

## Example

```jsx
// Expensive calc — only re-run if items change
const total = useMemo(
  () => items.reduce((s, i) => s + i.price, 0),
  [items]
);

// Stable function reference for a memoized child
const handleSelect = useCallback((id: string) => {
  setSelected(id);
}, []);
```

Output:

```
Memoization stabilizes references to avoid wasted re-renders
```
