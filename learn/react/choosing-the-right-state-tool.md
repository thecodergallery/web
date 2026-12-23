# Choosing the Right State Tool

A free React lesson from CoderGallery: https://codergallery.com/learn/react/choosing-the-right-state-tool

Not every app needs Redux. Pick by **scope**:

- **Local UI state** → `useState`/`useReducer`
- **Shared across a few components** → lift state up or Context
- **Server data (cached, refetched)** → React Query / SWR
- **Complex global client state** → Zustand / Redux Toolkit / Jotai

Keep server state separate from UI state — that's the #1 architecture win.

## Example

```jsx
// Bad: storing fetched data in Redux + manual refetch logic
// Good: server state in React Query, UI state in Zustand

const { data } = useQuery({ queryKey: ["users"], queryFn: fetchUsers });
const sidebarOpen = useUiStore((s) => s.sidebarOpen);
```

Output:

```
Cleaner code, fewer bugs, less boilerplate
```
