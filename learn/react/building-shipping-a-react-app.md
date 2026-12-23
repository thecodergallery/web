# Building & Shipping a React App

A free React lesson from CoderGallery: https://codergallery.com/learn/react/building-shipping-a-react-app

**Project structure (Vite-style):**

```
src/
├── components/   reusable UI
├── pages/        route components
├── hooks/        custom hooks
├── lib/          utilities
└── App.tsx       routes
```

**Workflow:**
1. `npm create vite@latest`
2. Build features as small components
3. `npm run build` → static files in `dist/`
4. Deploy to Vercel, Netlify, or Cloudflare Pages

**Interview talking points** for your portfolio project:
- Why React? (component model, ecosystem)
- How you handled state (local vs context vs library)
- How you fetched data (loading/error states, caching)
- Performance trade-offs you considered

## Example

```jsx
// vite.config.ts (default)
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
});

// package.json scripts
// "dev": "vite"
// "build": "vite build"
// "preview": "vite preview"
```

Output:

```
npm run build → optimized static bundle ready to deploy
```
