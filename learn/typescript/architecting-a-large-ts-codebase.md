# Architecting a Large TS Codebase

A free TypeScript lesson from CoderGallery: https://codergallery.com/learn/typescript/architecting-a-large-ts-codebase

**Tips that scale:**

- Co-locate by feature, not by type (`/features/billing/*`)
- Use **path aliases** (`@/lib/...`) over deep relative imports
- Strict `tsconfig`: `noUncheckedIndexedAccess`, `exactOptionalPropertyTypes`
- Keep public package surface small; `export *` makes refactors painful
- Prefer **interfaces for objects**, **types for unions**
- Adopt a **monorepo** (pnpm workspaces / Turborepo) when sharing code

## Example

```ts
// tsconfig.json (strict baseline)
{
  "compilerOptions": {
    "strict": true,
    "noUncheckedIndexedAccess": true,
    "exactOptionalPropertyTypes": true,
    "moduleResolution": "Bundler",
    "paths": { "@/*": ["./src/*"] }
  }
}
```

Output:

```
Codebase that stays maintainable as it grows
```
