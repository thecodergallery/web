# Setting up Node + TS (tsx, esbuild)

A free TypeScript lesson from CoderGallery: https://codergallery.com/learn/typescript/setting-up-node-ts-tsx-esbuild

For backend TS, use **tsx** (zero-config dev runner) or **tsup**/**esbuild** for fast builds. Avoid heavy build pipelines for simple APIs.

## Example

```ts
// package.json
{
  "type": "module",
  "scripts": {
    "dev": "tsx watch src/server.ts",
    "build": "tsup src/server.ts --format esm --dts --clean",
    "start": "node dist/server.js"
  },
  "devDependencies": { "tsx": "^4", "tsup": "^8", "typescript": "^5" }
}
```

Output:

```
Fast TS dev loop and a tiny production bundle
```
