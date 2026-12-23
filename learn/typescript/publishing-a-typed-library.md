# Publishing a Typed Library

A free TypeScript lesson from CoderGallery: https://codergallery.com/learn/typescript/publishing-a-typed-library

Ship both **JS** and **.d.ts** files. Use `tsup` for builds, set proper `exports` map, and verify with `@arethetypeswrong/cli`.

## Example

```ts
// package.json
{
  "name": "my-lib",
  "type": "module",
  "main": "./dist/index.cjs",
  "module": "./dist/index.js",
  "types": "./dist/index.d.ts",
  "exports": {
    ".": {
      "types": "./dist/index.d.ts",
      "import": "./dist/index.js",
      "require": "./dist/index.cjs"
    }
  },
  "files": ["dist"]
}
```

Output:

```
Library works in both ESM and CJS consumers, with proper types
```
