# Virtualization for Long Lists

A free React lesson from CoderGallery: https://codergallery.com/learn/react/virtualization-for-long-lists

Rendering 10,000 rows kills performance. **Virtualization** (TanStack Virtual, react-window) only renders the visible window of items.

## Example

```jsx
import { useVirtualizer } from "@tanstack/react-virtual";

const rowVirt = useVirtualizer({
  count: items.length,
  getScrollElement: () => parentRef.current,
  estimateSize: () => 40,
});

rowVirt.getVirtualItems().map((v) => (
  <div key={v.key} style={{ position: "absolute", top: v.start, height: v.size }}>
    {items[v.index].name}
  </div>
));
```

Output:

```
Smooth scrolling through 100k rows
```
