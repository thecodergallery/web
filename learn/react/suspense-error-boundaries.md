# Suspense & Error Boundaries

A free React lesson from CoderGallery: https://codergallery.com/learn/react/suspense-error-boundaries

**Suspense** lets components "wait" for something (lazy code, data) and render a fallback while waiting.

**Error Boundaries** catch render errors in a subtree and show a fallback UI — they're the React equivalent of try/catch around rendering.

## Example

```jsx
<ErrorBoundary fallback={<p>Something broke.</p>}>
  <Suspense fallback={<Spinner />}>
    <LazyDashboard />
  </Suspense>
</ErrorBoundary>

// Lazy-loaded chunk
const LazyDashboard = lazy(() => import("./Dashboard"));
```

Output:

```
Spinner shows while chunk loads; errors degrade gracefully
```
