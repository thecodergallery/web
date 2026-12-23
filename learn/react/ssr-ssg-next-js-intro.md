# SSR, SSG & Next.js Intro

A free React lesson from CoderGallery: https://codergallery.com/learn/react/ssr-ssg-next-js-intro

Plain React = Single-Page App (SPA). For SEO, faster first paint, or per-route data, you want **SSR** (server-rendered) or **SSG** (pre-built at build time).

**Next.js** is the leading React framework: file-based routing, RSC, image/font optimization, API routes.

## Example

```jsx
// app/page.tsx (Next.js App Router)
export default async function Home() {
  const posts = await fetch("https://api.example.com/posts").then(r => r.json());
  return <ul>{posts.map(p => <li key={p.id}>{p.title}</li>)}</ul>;
}
```

Output:

```
HTML rendered on server with data already populated
```
