# Working with Databases (Prisma)

A free TypeScript lesson from CoderGallery: https://codergallery.com/learn/typescript/working-with-databases-prisma

**Prisma** generates a type-safe ORM client from your schema. Auto-completion for every column and relation.

## Example

```ts
// schema.prisma
model User {
  id    String @id @default(cuid())
  email String @unique
  posts Post[]
}

// app.ts
const user = await prisma.user.findUnique({
  where: { email: "ada@example.com" },
  include: { posts: true },
});
// user is typed including the posts relation
```

Output:

```
Schema-driven types — refactors are caught at compile time
```
