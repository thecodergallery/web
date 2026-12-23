# Bundlers: Vite, Webpack & the Build Pipeline

A free JavaScript lesson from CoderGallery: https://codergallery.com/learn/javascript/bundlers-vite-webpack-the-build-pipeline

**Bundlers** take your many source files and combine them into optimized bundles for the browser. They're the factory that turns raw code into a polished product! 🏭

**Why bundlers?**
- Browsers can't natively import from node_modules
- Multiple files → fewer HTTP requests
- Transform modern JS/TS → browser-compatible code
- Optimize: minify, tree-shake, code-split

**Popular bundlers:**
- 🟡 **Vite** — lightning fast, uses native ES modules in dev (what we use!)
- 📦 **Webpack** — the veteran, highly configurable
- 🔷 **Rollup** — great for libraries
- ⚡ **esbuild** — written in Go, insanely fast
- 🧊 **Turbopack** — Rust-based, by Vercel

**What a build pipeline does:**
1. **Transpile** — TypeScript/JSX → JavaScript
2. **Bundle** — combine files into chunks
3. **Tree-shake** — remove unused code
4. **Minify** — shrink code size
5. **Code-split** — lazy-load parts of the app
6. **Asset optimize** — compress images, fonts

**Vite vs Webpack:**
- Vite: instant dev server, ES modules, simpler config
- Webpack: more plugins, battle-tested, steeper learning curve

## Example

```js
// === Vite Config (vite.config.js) ===
// Vite uses native ES modules in development = FAST! ⚡

// import { defineConfig } from 'vite';
// import react from '@vitejs/plugin-react';
//
// export default defineConfig({
//   plugins: [react()],
//   build: {
//     outDir: 'dist',
//     minify: 'terser',
//     sourcemap: true,
//   },
//   server: {
//     port: 3000,
//     open: true,
//   }
// });

// === What bundlers do ===
console.log("🏭 Build Pipeline Steps:\n");

// 1. Transpile: Modern JS → Compatible JS
console.log("1️⃣ TRANSPILE");
console.log("   Input:  const x = arr?.map(a => a ** 2)");
console.log('   Output: var x = arr && arr.map(function(a) { return Math.pow(a, 2); })');

// 2. Bundle: Many files → Few files
console.log("\n2️⃣ BUNDLE");
console.log("   Input:  50 source files");
console.log("   Output: 3 optimized chunks (main, vendor, lazy)");

// 3. Tree-shake: Remove unused exports
console.log("\n3️⃣ TREE-SHAKE");
const mathUtils = {
  add: "(a, b) => a + b",
  subtract: "(a, b) => a - b",
  multiply: "(a, b) => a * b",
  divide: "(a, b) => a / b",
};
console.log("   Library exports:", Object.keys(mathUtils).join(", "));
console.log("   You import: add only");
console.log("   Bundle includes: add only! Others removed 🌳");

// 4. Minify: Shrink code
console.log("\n4️⃣ MINIFY");
const original = 'function calculateTotal(price, tax) {\n  return price + (price * tax);\n}';
const minified = 'function c(p,t){return p+p*t}';
console.log("   Before:", original.length, "chars");
console.log("   After:", minified.length, "chars");
console.log(`   Saved: ${((1 - minified.length / original.length) * 100).toFixed(0)}%`);

// 5. Code splitting
console.log("\n5️⃣ CODE-SPLIT");
console.log("   /home → loads main.js (50KB)");
console.log("   /dashboard → lazy loads dashboard.js (30KB)");
console.log("   /settings → lazy loads settings.js (20KB)");
console.log("   User only downloads what they need! 📦");

// Build output summary
console.log("\n📊 Typical build output:");
console.log("  dist/index.html        0.5 KB");
console.log("  dist/assets/main.js    45.2 KB (gzip: 14.1 KB)");
console.log("  dist/assets/vendor.js  120.8 KB (gzip: 38.5 KB)");
console.log("  dist/assets/style.css  8.3 KB (gzip: 2.1 KB)");
console.log("  ────────────────────────────────────");
console.log("  Total: 174.8 KB (gzip: 55.2 KB) ✅");
```

Output:

```
🏭 Build Pipeline Steps:

1️⃣ TRANSPILE
   Input:  const x = arr?.map(a => a ** 2)
   Output: var x = arr && arr.map(function(a) { return Math.pow(a, 2); })

2️⃣ BUNDLE
   Input:  50 source files
   Output: 3 optimized chunks (main, vendor, lazy)

3️⃣ TREE-SHAKE
   Library exports: add, subtract, multiply, divide
   You import: add only
   Bundle includes: add only! Others removed 🌳

4️⃣ MINIFY
   Before: 62 chars
   After: 29 chars
   Saved: 53%

5️⃣ CODE-SPLIT
   /home → loads main.js (50KB)
   /dashboard → lazy loads dashboard.js (30KB)
   /settings → lazy loads settings.js (20KB)
   User only downloads what they need! 📦

📊 Typical build output:
  dist/index.html        0.5 KB
  dist/assets/main.js    45.2 KB (gzip: 14.1 KB)
  dist/assets/vendor.js  120.8 KB (gzip: 38.5 KB)
  dist/assets/style.css  8.3 KB (gzip: 2.1 KB)
  ────────────────────────────────────
  Total: 174.8 KB (gzip: 55.2 KB) ✅
```
