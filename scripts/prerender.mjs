// Pre-renders every public route to static HTML (title, description, canonical, content),
// and writes sitemap.xml, robots.txt and 404.html. Runs after `vite build` and the SSR build.
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const ROOT = path.resolve(import.meta.dirname, '..');
const DIST = path.join(ROOT, 'dist');
const SITE = 'https://codergallery.com';
const { render, routes, catalog, structuredData, textFiles } = await import(pathToFileURL(path.join(ROOT, 'dist-ssr/entry-server.js')).href);
const template = fs.readFileSync(path.join(DIST, 'index.html'), 'utf8');

const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const texts = await textFiles();

function page(html, head, route) {
  const url = SITE + (head.path === '/' ? '/' : head.path);
  const ld = route ? structuredData(route, head) : null;
  const tags = [
    `<title>${esc(head.title)}</title>`,
    `<meta name="description" content="${esc(head.description)}" />`,
    head.noindex ? '<meta name="robots" content="noindex" />' : `<link rel="canonical" href="${url}" />`,
    `<meta property="og:type" content="${route === '/founder' ? 'profile' : 'website'}" />`,
    `<meta property="og:site_name" content="CoderGallery" />`,
    `<meta property="og:title" content="${esc(head.title)}" />`,
    `<meta property="og:description" content="${esc(head.description)}" />`,
    head.noindex ? '' : `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${SITE}/codergallery-social.png" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="CoderGallery React components" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:image" content="${SITE}/codergallery-social.png" />`,
    route && texts[`${route.slice(1)}.md`] ? `<link rel="alternate" type="text/markdown" href="${url}.md" />` : '',
    ld ? `<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, '\\u003c')}</script>` : '',
  ].filter(Boolean).join('\n    ');
  return template
    .replace(/<title>[\s\S]*?<\/title>\s*/, '')
    .replace(/<meta name="description"[^>]*>\s*/, '')
    .replace('</head>', () => `  ${tags}\n  </head>`)
    .replace('<div id="root"></div>', () => `<div id="root" data-path="${route ?? ''}">${html}</div>`);
}

// /learn -> dist/learn.html (served without a trailing slash by .htaccess); / -> dist/index.html
const fileFor = (route) => (route === '/' ? 'index.html' : `${route.slice(1)}.html`);

const list = routes();
const indexed = [];
let failures = 0;
for (const route of list) {
  try {
    const { html, head } = await render(route);
    if (!head) throw new Error('page did not call useSeo');
    if (head.path !== route) throw new Error(`canonical ${head.path} != route ${route}`);
    if (!head.noindex) indexed.push(route);
    const out = path.join(DIST, fileFor(route));
    fs.mkdirSync(path.dirname(out), { recursive: true });
    fs.writeFileSync(out, page(html, head, route));
  } catch (e) {
    failures++;
    console.error(`prerender failed: ${route}\n  ${e.stack || e}`);
  }
}

// Component catalog for the CoderGallery MCP server (mcp/): names, props and usage of every component.
fs.mkdirSync(path.join(DIST, 'r'), { recursive: true });
fs.writeFileSync(path.join(DIST, 'r/catalog.json'), JSON.stringify(await catalog()));

// llms.txt, llms-full.txt and Markdown copies for AI tools (src/lib/llmsText.ts)
for (const [name, text] of Object.entries(texts)) {
  fs.mkdirSync(path.dirname(path.join(DIST, name)), { recursive: true });
  fs.writeFileSync(path.join(DIST, name), text);
}

// 404 page: rendered app shell for a path that doesn't exist, not hydrated (no data-path).
{
  const { html, head } = await render('/__not-found__');
  fs.writeFileSync(path.join(DIST, '404.html'), page(html, head, null).replace(' data-path=""', ''));
}

// Redirects from the old Lovable site (codergallery.com before the move) into .htaccess
{
  const lessons = JSON.parse(fs.readFileSync(path.join(ROOT, 'src/content/learn/index.json'), 'utf8'));
  const lines = [];
  for (const c of lessons) {
    const full = JSON.parse(fs.readFileSync(path.join(ROOT, `src/content/learn/${c.slug}.json`), 'utf8'));
    for (const m of full.modules)
      for (const l of m.lessons) {
        const to = `/learn/${c.slug}/${l.slug}`;
        lines.push(`RewriteRule ^lessons/${c.slug}/${l.id}/?$ ${to} [R=301,L]`);
        lines.push(`RewriteCond %{QUERY_STRING} (^|&)lesson=${l.id}(&|$)`, `RewriteRule ^course/${c.slug}/?$ ${to}? [R=301,L]`);
      }
  }
  const first = (c) => `/learn/${c}/${lessons.find((x) => x.slug === c).modules[0].lessons[0].slug}`;
  lines.push(
    // course pages, overviews, leftovers such as the final assessments
    'RewriteRule ^(?:course|courses|lessons)/(javascript|react|typescript)(?:/.*)?$ /learn/$1? [R=301,L]',
    'RewriteRule ^(javascript|react|typescript)/?$ /learn/$1 [R=301,L]',
    'RewriteRule ^typescript/(?:syllabus|final-assessment)/?$ /learn/typescript [R=301,L]',
    'RewriteRule ^(?:course|courses|catalog|learning-paths|resources|interview-prep|mock-interview|coding-challenges)(?:/.*)?$ /learn? [R=301,L]',
    'RewriteRule ^java/?$ /learn [R=301,L]',
    // Instagram short links (/go/<keyword>); the query string (utm_*) is kept
    `RewriteRule ^go/javascript/?$ ${first('javascript')} [R=301,L]`,
    `RewriteRule ^go/react/?$ ${first('react')} [R=301,L]`,
    `RewriteRule ^go/typescript/?$ ${first('typescript')} [R=301,L]`,
    'RewriteRule ^go/useeffect/?$ /learn/react/useeffect-side-effects [R=301,L]',
    'RewriteRule ^go(?:/.*)?$ /links [R=301,L]',
    // accounts, certificates and products are gone
    'RewriteRule ^(?:login|signup|forgot-password|reset-password|dashboard|profile|certificate|final-test|admin|verify|credential|u|products|revine|privacy)(?:/.*)?$ /? [R=302,L]',
  );
  const ht = path.join(DIST, '.htaccess');
  fs.writeFileSync(ht, fs.readFileSync(ht, 'utf8').replace('  # @legacy-redirects', lines.map((l) => '  ' + l).join('\n')));
  console.log(`legacy redirects: ${lines.length} lines`);
}

// No <lastmod>: the build doesn't know when a page last changed, and a date that is always today is ignored.
fs.writeFileSync(
  path.join(DIST, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${indexed
    .map((r) => `  <url><loc>${SITE}${r === '/' ? '/' : r}</loc></url>`)
    .join('\n')}\n</urlset>\n`,
);
fs.writeFileSync(
  path.join(DIST, 'robots.txt'),
  `User-agent: *\nAllow: /\nDisallow: /sandbox/\n\nSitemap: ${SITE}/sitemap.xml\nSitemap: ${SITE}/blog/wp-sitemap.xml\n`,
);
fs.rmSync(path.join(ROOT, "dist-ssr"), { recursive: true, force: true });
console.log(`prerendered ${list.length - failures}/${list.length} routes + 404, sitemap.xml, robots.txt`);
if (failures) process.exit(1);
