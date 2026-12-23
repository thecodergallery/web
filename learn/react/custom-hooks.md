# Custom Hooks

A free React lesson from CoderGallery: https://codergallery.com/learn/react/custom-hooks

**Custom hooks** are JS functions that start with `use` and call other hooks. They let you extract and reuse stateful logic across components.

If two components share logic, extract it into a hook — much cleaner than duplicating effects.

## Example

```jsx
import { useState, useEffect } from "react";

function useLocalStorage(key, initial) {
  const [value, setValue] = useState(() => {
    const stored = localStorage.getItem(key);
    return stored ? JSON.parse(stored) : initial;
  });

  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value));
  }, [key, value]);

  return [value, setValue];
}

// Usage
function Settings() {
  const [theme, setTheme] = useLocalStorage("theme", "dark");
  return <button onClick={() => setTheme(theme === "dark" ? "light" : "dark")}>{theme}</button>;
}
```

Output:

```
A theme toggle that persists across page reloads
```
