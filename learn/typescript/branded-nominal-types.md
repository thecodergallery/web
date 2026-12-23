# Branded / Nominal Types

A free TypeScript lesson from CoderGallery: https://codergallery.com/learn/typescript/branded-nominal-types

TypeScript is structural — `UserId` and `OrderId` are interchangeable if both are `string`. **Brands** add a phantom property to make them nominally distinct.

## Example

```ts
type Brand<T, B> = T & { readonly __brand: B };
type UserId = Brand<string, "UserId">;
type OrderId = Brand<string, "OrderId">;

const userId = "u_1" as UserId;
function getUser(id: UserId) { /*...*/ }
getUser(userId);              // ✅
// getUser("u_1");            // ❌
// getUser("o_1" as OrderId); // ❌
```

Output:

```
Mixing IDs of different entities is now a compile error
```
