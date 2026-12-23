# Zustand — Tiny Global Store

A free React lesson from CoderGallery: https://codergallery.com/learn/react/zustand-tiny-global-store

**Zustand** is a minimal state library: a hook + a setter. No providers, no actions, no boilerplate.

## Example

```jsx
import { create } from "zustand";

type Store = { count: number; inc: () => void };
export const useCounter = create<Store>((set) => ({
  count: 0,
  inc: () => set((s) => ({ count: s.count + 1 })),
}));

// Component
const count = useCounter((s) => s.count);
const inc = useCounter((s) => s.inc);
```

Output:

```
Global state with selectors — re-renders only on selected slice changes
```
