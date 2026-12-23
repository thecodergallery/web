# npm: The Package Manager

A free JavaScript lesson from CoderGallery: https://codergallery.com/learn/javascript/npm-the-package-manager

**npm** (Node Package Manager) is the world's largest software registry. It's how you install libraries, share code, and manage project dependencies. 📦

**Key concepts:**
- **package.json** — your project's manifest (name, version, dependencies)
- **node_modules/** — where installed packages live (DON'T commit this!)
- **package-lock.json** — exact versions for reproducible builds

**Essential commands:**
- `npm init` — create a new project
- `npm install <package>` — add a dependency
- `npm install -D <package>` — add a dev dependency
- `npm run <script>` — run a script from package.json
- `npm update` — update packages
- `npx <command>` — run a package without installing

**dependencies vs devDependencies:**
- **dependencies** — needed in production (React, Axios)
- **devDependencies** — only for development (ESLint, Vitest, TypeScript)

**Alternatives:** Yarn, pnpm, Bun — all work with the npm registry but offer different features.

## Example

```js
// package.json — the heart of every JS project
const packageJson = {
  "name": "my-awesome-app",
  "version": "1.0.0",
  "description": "Built with CoderGallery knowledge! 🚀",
  "main": "index.js",
  "scripts": {
    "start": "node index.js",
    "dev": "vite",                    // Start dev server
    "build": "vite build",            // Production build
    "test": "vitest",                 // Run tests
    "lint": "eslint src/",            // Check code quality
    "preview": "vite preview"         // Preview production build
  },
  "dependencies": {
    "react": "^18.2.0",              // ^ = compatible updates
    "react-dom": "^18.2.0",
    "axios": "^1.6.0"
  },
  "devDependencies": {
    "vite": "^5.0.0",
    "vitest": "^1.0.0",
    "eslint": "^8.0.0",
    "typescript": "^5.0.0"
  }
};

console.log("📦 Project:", packageJson.name);
console.log("📋 Scripts available:");
Object.entries(packageJson.scripts).forEach(([name, cmd]) => {
  console.log(`  npm run ${name} → ${cmd}`);
});

// Semantic versioning: MAJOR.MINOR.PATCH
// ^1.2.3 → allows 1.x.x (minor + patch updates)
// ~1.2.3 → allows 1.2.x (patch updates only)
// 1.2.3  → exact version (no updates)

console.log("\n🔢 Version ranges:");
console.log("  ^1.2.3 = >=1.2.3, <2.0.0 (safe updates)");
console.log("  ~1.2.3 = >=1.2.3, <1.3.0 (patch only)");
console.log("  1.2.3  = exactly 1.2.3 (locked)");

// Common npm commands
console.log("\n🛠️ Essential commands:");
console.log("  npm init -y              Create project");
console.log("  npm install react        Add dependency");
console.log("  npm install -D vitest    Add dev dependency");
console.log("  npm run dev              Run dev script");
console.log("  npx create-vite my-app   Run without installing");
console.log("  npm audit                Check for vulnerabilities");
```

Output:

```
📦 Project: my-awesome-app
📋 Scripts available:
  npm run start → node index.js
  npm run dev → vite
  npm run build → vite build
  npm run test → vitest
  npm run lint → eslint src/
  npm run preview → vite preview

🔢 Version ranges:
  ^1.2.3 = >=1.2.3, <2.0.0 (safe updates)
  ~1.2.3 = >=1.2.3, <1.3.0 (patch only)
  1.2.3  = exactly 1.2.3 (locked)

🛠️ Essential commands:
  npm init -y              Create project
  npm install react        Add dependency
  npm install -D vitest    Add dev dependency
  npm run dev              Run dev script
  npx create-vite my-app   Run without installing
  npm audit                Check for vulnerabilities
```
