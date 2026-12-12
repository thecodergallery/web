// Pre-renders every public route to static HTML (title, description, canonical, content),
// and writes sitemap.xml, robots.txt and 404.html. Runs after `vite build` and the SSR build.
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const ROOT = path.resolve(import.meta.dirname, '..');
const DIST = path.join(ROOT, 'dist');
const SITE = 'https://codergallery.com';
const { render, routes } = await import(pathToFileURL(path.join(ROOT, 'dist-ssr/entry-server.js')).href);
const template = fs.readFileSync(path.join(DIST, 'index.html'), 'utf8');

const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

function page(html, head, route) {
  const url = SITE + (head.path === '/' ? '/' : head.path);
  const tags = [
    `<title>${esc(head.title)}</title>`,
    `<meta name="description" content="${esc(head.description)}" />`,
    head.noindex ? '<meta name="robots" content="noindex" />' : `<link rel="canonical" href="${url}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="CoderGallery" />`,
    `<meta property="og:title" content="${esc(head.title)}" />`,
    `<meta property="og:description" content="${esc(head.description)}" />`,
    head.noindex ? '' : `<meta property="og:url" content="${url}" />`,
    `<meta name="twitter:card" content="summary" />`,
  ].filter(Boolean).join('\n    ');
  return template
    .replace(/<title>[\s\S]*?<\/title>\s*/, '')
    .replace(/<meta name="description"[^>]*>\s*/, '')
    .replace('</head>', `  ${tags}\n  </head>`)
    .replace('<div id="root"></div>', `<div id="root" data-path="${route ?? ''}">${html}</div>`);
}

// /learn -> dist/learn.html (served without a trailing slash by .htaccess); / -> dist/index.html
const fileFor = (route) => (route === '/' ? 'index.html' : `${route.slice(1)}.html`);

const list = routes();
let failures = 0;
for (const route of list) {
  try {
    const { html, head } = await render(route);
    if (!head) throw new Error('page did not call useSeo');
    if (head.path !== route) throw new Error(`canonical ${head.path} != route ${route}`);
    const out = path.join(DIST, fileFor(route));
    fs.mkdirSync(path.dirname(out), { recursive: true });
    fs.writeFileSync(out, page(html, head, route));
  } catch (e) {
    failures++;
    console.error(`prerender failed: ${route}\n  ${e.stack || e}`);
  }
}

// 404 page: rendered app shell for a path that doesn't exist, not hydrated (no data-path).
{
  const { html, head } = await render('/__not-found__');
  fs.writeFileSync(path.join(DIST, '404.html'), page(html, head, null).replace(' data-path=""', ''));
}

const today = new Date().toISOString().slice(0, 10);
fs.writeFileSync(
  path.join(DIST, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${list
    .map((r) => `  <url><loc>${SITE}${r === '/' ? '/' : r}</loc><lastmod>${today}</lastmod></url>`)
    .join('\n')}\n</urlset>\n`,
);
fs.writeFileSync(
  path.join(DIST, 'robots.txt'),
  `User-agent: *\nAllow: /\nDisallow: /sandbox/\n\nSitemap: ${SITE}/sitemap.xml\nSitemap: ${SITE}/blog/wp-sitemap.xml\n`,
);
fs.rmSync(path.join(ROOT, "dist-ssr"), { recursive: true, force: true });
console.log(`prerendered ${list.length - failures}/${list.length} routes + 404, sitemap.xml, robots.txt`);
if (failures) process.exit(1);
