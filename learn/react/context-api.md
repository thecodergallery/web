# Context API

A free React lesson from CoderGallery: https://codergallery.com/learn/react/context-api

**Context** lets you pass data through the tree without prop-drilling — great for theme, auth user, locale.

**Steps:**
1. `createContext(default)`
2. Wrap subtree in `<MyContext.Provider value={...}>`
3. Read with `useContext(MyContext)`

**Caution:** every consumer re-renders when the value changes. For complex global state, use **Zustand**, **Redux Toolkit**, or **Jotai**.

## Example

```jsx
import { createContext, useContext, useState } from "react";

const ThemeContext = createContext("light");

function App() {
  const [theme, setTheme] = useState("dark");
  return (
    <ThemeContext.Provider value={theme}>
      <Toolbar />
    </ThemeContext.Provider>
  );
}

function Toolbar() { return <ThemedButton />; }

function ThemedButton() {
  const theme = useContext(ThemeContext);
  return <button className={theme}>Click</button>;
}
```

Output:

```
A button styled by the theme value, no props passed through Toolbar
```
