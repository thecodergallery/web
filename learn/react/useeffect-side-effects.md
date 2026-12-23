# useEffect — Side Effects

A free React lesson from CoderGallery: https://codergallery.com/learn/react/useeffect-side-effects

**useEffect** runs code *after* render — for fetching data, subscribing to events, timers, etc.

```
useEffect(() => { /* effect */ return () => { /* cleanup */ }; }, [deps]);
```

**Dependency array:**
- `[]` → run once on mount
- `[x, y]` → run when x or y changes
- omitted → run after **every** render (rarely correct)

Return a function to clean up (unsubscribe, clear timer).

## Example

```jsx
import { useState, useEffect } from "react";

function Clock() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const id = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(id); // cleanup
  }, []);

  return <p>{time.toLocaleTimeString()}</p>;
}
```

Output:

```
A live-updating clock showing the current time, ticking every second
```
