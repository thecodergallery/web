# Why React Query?

A free React lesson from CoderGallery: https://codergallery.com/learn/react/why-react-query

Manually managing `loading`, `error`, `data`, retries, caching, and refetching is hard. **React Query (TanStack Query)** solves it as a *server-state* library.

**Benefits:** automatic caching, background refetch, request dedupe, devtools, optimistic updates.

## Example

```jsx
import { useQuery } from "@tanstack/react-query";

const { data, isLoading, error } = useQuery({
  queryKey: ["users"],
  queryFn: () => fetch("/api/users").then(r => r.json()),
});
```

Output:

```
data populates after fetch; cached for instant next view
```
