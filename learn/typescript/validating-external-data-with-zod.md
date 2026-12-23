# Validating External Data with Zod

A free TypeScript lesson from CoderGallery: https://codergallery.com/learn/typescript/validating-external-data-with-zod

Types disappear at runtime. Network responses, user input, and `localStorage` data need **runtime validation**. **Zod** lets you define a schema and infer the TS type from it — single source of truth.

## Example

```ts
import { z } from "zod";

const UserSchema = z.object({
  id: z.string(),
  name: z.string().min(1),
  email: z.string().email(),
  age: z.number().int().min(0).optional(),
});

type User = z.infer<typeof UserSchema>;

async function loadUser(): Promise<User> {
  const res = await fetch("/api/user").then(r => r.json());
  return UserSchema.parse(res); // throws if invalid
}
```

Output:

```
Runtime-validated data with a matching compile-time type
```
