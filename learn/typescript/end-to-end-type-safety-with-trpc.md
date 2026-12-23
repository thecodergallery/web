# End-to-End Type Safety with tRPC

A free TypeScript lesson from CoderGallery: https://codergallery.com/learn/typescript/end-to-end-type-safety-with-trpc

**tRPC** lets you call your backend like a typed function — no codegen, no schema files. Your client gets exact server types.

## Example

```ts
// server
export const appRouter = t.router({
  getUser: t.procedure.input(z.object({ id: z.string() })).query(({ input }) => {
    return db.user.find(input.id);
  }),
});
export type AppRouter = typeof appRouter;

// client (React)
const { data } = trpc.getUser.useQuery({ id: "1" }); // fully typed!
```

Output:

```
Rename a server field → instant compile error in the frontend
```
