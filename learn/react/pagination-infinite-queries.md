# Pagination & Infinite Queries

A free React lesson from CoderGallery: https://codergallery.com/learn/react/pagination-infinite-queries

`useInfiniteQuery` powers infinite-scroll lists. You give it a function that returns the next page param.

## Example

```jsx
const { data, fetchNextPage, hasNextPage } = useInfiniteQuery({
  queryKey: ["posts"],
  queryFn: ({ pageParam = 1 }) => fetch(`/api/posts?page=${pageParam}`).then(r=>r.json()),
  getNextPageParam: (last) => last.nextPage ?? undefined,
  initialPageParam: 1,
});
```

Output:

```
data.pages is an array; call fetchNextPage() to append more
```
