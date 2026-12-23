# Migrating JS → TS

A free TypeScript lesson from CoderGallery: https://codergallery.com/learn/typescript/migrating-js-ts

**Pragmatic migration plan:**
1. Add `tsconfig.json` with `allowJs: true` and `strict: false`
2. Rename a file from `.js` → `.ts` / `.tsx`
3. Fix the most painful errors; use `// @ts-expect-error` sparingly
4. Tighten `tsconfig` over time

**Avoid the trap:** don't sprinkle `any` to silence errors — use `unknown` and narrow.

**Interview talking points:**
- *Why did you choose TS?* → safety, autocomplete, refactor confidence
- *What did strict mode catch?* → real bugs you can describe
- *Trade-offs?* → build time, learning curve, occasional library type gaps

## Example

```ts
// Before (JS)
function format(user) {
  return user.name.toUpperCase();
}

// After (TS) — with proper types
type User = { id: string; name: string };

function format(user: User): string {
  return user.name.toUpperCase();
}
```

Output:

```
format is now type-safe — passing the wrong shape is a compile error
```
