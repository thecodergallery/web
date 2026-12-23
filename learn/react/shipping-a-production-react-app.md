# Shipping a Production React App

A free React lesson from CoderGallery: https://codergallery.com/learn/react/shipping-a-production-react-app

**Pre-launch checklist:**

- ✅ Type-check + lint clean (`tsc --noEmit`, `eslint .`)
- ✅ Tests passing in CI
- ✅ Lighthouse: perf, a11y, SEO ≥ 90
- ✅ Error tracking (Sentry) + analytics
- ✅ Env vars set per environment
- ✅ Bundle analyzed; lazy-load heavy routes
- ✅ HTTPS, security headers, CSP
- ✅ `robots.txt`, sitemap, meta tags

Great React engineers ship — not just code.

## Example

```jsx
# CI snippet (GitHub Actions)
- run: npm ci
- run: npm run lint
- run: npm run test -- --run
- run: npm run build
- run: npx lhci autorun  # Lighthouse CI
```

Output:

```
Confident deploys, real user metrics, fewer surprises
```
