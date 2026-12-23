# React Server Components (RSC)

A free React lesson from CoderGallery: https://codergallery.com/learn/react/react-server-components-rsc

**RSC** lets components run *only on the server*: zero JS shipped for them, direct DB/API access, smaller bundles. Mark interactive components with `"use client"`.

## Example

```jsx
// app/users/page.tsx — server component (default)
import { db } from "@/lib/db";
export default async function Users() {
  const users = await db.user.findMany();
  return users.map(u => <div key={u.id}>{u.name}</div>);
}

// app/users/Filter.tsx — client component
"use client";
export function Filter() {
  const [q, setQ] = useState("");
  return <input value={q} onChange={e => setQ(e.target.value)} />;
}
```

Output:

```
Less client JS, secure server data fetching, instant first render
```
