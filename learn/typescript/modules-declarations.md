# Modules & Declarations

A free TypeScript lesson from CoderGallery: https://codergallery.com/learn/typescript/modules-declarations

Each TS file is a **module** if it has `import`/`export`. Use **named exports** for predictable refactoring.

**Path aliases** (in `tsconfig.json`) keep imports clean:

```json
{ "compilerOptions": { "paths": { "@/*": ["src/*"] } } }
```

**.d.ts** files declare types for non-TS code (e.g. legacy JS libs).

## Example

```ts
// src/lib/math.ts
export function add(a: number, b: number) { return a + b; }
export type Point = { x: number; y: number };

// src/main.ts
import { add, type Point } from "@/lib/math";

const p: Point = { x: 1, y: 2 };
console.log(add(p.x, p.y)); // 3
```

Output:

```
Clean imports via the @/ alias; type-only import keeps bundle small
```
