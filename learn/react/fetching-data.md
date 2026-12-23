# Fetching Data

A free React lesson from CoderGallery: https://codergallery.com/learn/react/fetching-data

Real apps load data from an API. Combine `useState` + `useEffect` + `fetch`.

**Always handle:**
- ⏳ loading state
- ❌ error state
- 🚫 stale responses (use cleanup or AbortController)

For production apps, libraries like **TanStack Query** or **SWR** handle caching, retries, and deduplication for you.

## Example

```jsx
import { useState, useEffect } from "react";

function User({ id }) {
  const [user, setUser] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;
    fetch(`/api/users/${id}`)
      .then(r => r.json())
      .then(data => { if (!cancelled) setUser(data); })
      .catch(err => { if (!cancelled) setError(err.message); });
    return () => { cancelled = true; };
  }, [id]);

  if (error) return <p>Error: {error}</p>;
  if (!user) return <p>Loading…</p>;
  return <h2>{user.name}</h2>;
}
```

Output:

```
Shows "Loading…", then the user's name, or an error message
```
