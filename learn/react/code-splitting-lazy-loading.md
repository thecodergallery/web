# Code Splitting & Lazy Loading

A free React lesson from CoderGallery: https://codergallery.com/learn/react/code-splitting-lazy-loading

Ship less JS upfront with route- and component-level splitting using `React.lazy` + `Suspense`.

Vite auto-creates separate chunks for dynamic imports.

## Example

```jsx
const Settings = lazy(() => import("./pages/Settings"));

<Routes>
  <Route path="/settings" element={
    <Suspense fallback={<Spinner />}><Settings /></Suspense>
  } />
</Routes>
```

Output:

```
Initial bundle shrinks; settings code loads only when visited
```
