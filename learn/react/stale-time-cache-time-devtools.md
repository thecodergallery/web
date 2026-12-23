# Stale Time, Cache Time & Devtools

A free React lesson from CoderGallery: https://codergallery.com/learn/react/stale-time-cache-time-devtools

**staleTime** — how long data is considered fresh (no refetch). Default 0.
**gcTime** (formerly cacheTime) — how long unused data stays in memory. Default 5 min.

Install **@tanstack/react-query-devtools** for an inspector panel.

## Example

```jsx
useQuery({
  queryKey: ["profile"],
  queryFn: getProfile,
  staleTime: 60_000,   // 1 min — no refetch within window
  gcTime: 5 * 60_000,  // 5 min in memory after unmount
});
```

Output:

```
Tuned cache behavior for snappier UX & fewer requests
```
