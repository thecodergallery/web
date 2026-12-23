# tsconfig & Strictness

A free TypeScript lesson from CoderGallery: https://codergallery.com/learn/typescript/tsconfig-strictness

Your **`tsconfig.json`** controls how strict TypeScript is. Always enable `strict: true`.

**Notable flags:**
- `strict` — turns on all strict checks (recommended)
- `noUncheckedIndexedAccess` — `arr[0]` becomes `T | undefined`
- `exactOptionalPropertyTypes` — distinguishes missing vs explicit-undefined
- `noImplicitAny` — bans untyped params

Stricter = fewer runtime bugs.

## Example

```ts
// tsconfig.json (recommended baseline)
{
  "compilerOptions": {
    "target": "ES2022",
    "module": "ESNext",
    "moduleResolution": "Bundler",
    "strict": true,
    "noUncheckedIndexedAccess": true,
    "noFallthroughCasesInSwitch": true,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "jsx": "react-jsx"
  }
}
```

Output:

```
Strict TS configuration that catches the most common bugs
```
