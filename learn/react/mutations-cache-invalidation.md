# Mutations & Cache Invalidation

A free React lesson from CoderGallery: https://codergallery.com/learn/react/mutations-cache-invalidation

**Mutations** create/update/delete data. After success, invalidate or update the related query so the UI reflects fresh data.

## Example

```jsx
const qc = useQueryClient();
const createUser = useMutation({
  mutationFn: (u) => fetch("/api/users", { method: "POST", body: JSON.stringify(u) }),
  onSuccess: () => qc.invalidateQueries({ queryKey: ["users"] }),
});

createUser.mutate({ name: "Ada" });
```

Output:

```
User added → list query refetches → UI updates
```
