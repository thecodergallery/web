# Template Literal Types

A free TypeScript lesson from CoderGallery: https://codergallery.com/learn/typescript/template-literal-types

Compose string types with template literal syntax — great for event names, CSS units, route params.

## Example

```ts
type EventName<T extends string> = `on${Capitalize<T>}`;
type Click = EventName<"click">;   // "onClick"

type Route = `/users/${string}` | "/" | "/about";
const go = (r: Route) => navigate(r);
go("/users/42"); // ✅
// go("hello");   // ❌
```

Output:

```
String literals get full type safety + autocomplete
```
