# State with useState

A free React lesson from CoderGallery: https://codergallery.com/learn/react/state-with-usestate

**State** is data a component owns and can change over time. The `useState` hook returns a value and a setter.

```
const [count, setCount] = useState(0);
```

**Key rules:**
- Calling the setter triggers a **re-render**
- State updates are **asynchronous** — use the functional form when the next state depends on the previous
- Never mutate state directly — always pass a new value

State is what makes React **interactive**.

## Example

```jsx
import { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <p>You clicked {count} times</p>
      <button onClick={() => setCount(c => c + 1)}>+1</button>
      <button onClick={() => setCount(0)}>Reset</button>
    </div>
  );
}
```

Output:

```
A counter that increments on click and resets to 0
```
