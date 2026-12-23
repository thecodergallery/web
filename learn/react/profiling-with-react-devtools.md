# Profiling with React DevTools

A free React lesson from CoderGallery: https://codergallery.com/learn/react/profiling-with-react-devtools

The **Profiler** tab records renders and shows what re-rendered and why. Always measure before optimizing — most "slowness" is a single offending component.

## Example

```jsx
// Steps:
// 1) Install React DevTools extension
// 2) Open Profiler tab → Record → interact → Stop
// 3) Look at flamegraph; click components for "Why did this render?"
```

Output:

```
Pinpoint the actual slow render before changing code
```
