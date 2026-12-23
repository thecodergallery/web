# Ship It — Accessibility & Deploy

A free React lesson from CoderGallery: https://codergallery.com/learn/react/ship-it-accessibility-deploy

**Before deploying, run the checklist:**

- All interactive elements reachable by keyboard (Tab order is sensible)
- Visible focus rings
- Color contrast ≥ 4.5:1 for text
- Each input has a label (visually or aria-label)
- Lighthouse a11y ≥ 95
- No console errors

Deploy to Vercel/Netlify, then submit your URL.

## Example

```jsx
# build + preview locally
npm run build
npm run preview

# Lighthouse via CLI
npx lighthouse http://localhost:4173 --view
```

Output:

```
Live URL with Lighthouse a11y ≥ 95.
```
