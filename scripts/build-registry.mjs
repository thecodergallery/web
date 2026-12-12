// Writes public/r/<slug>.json (shadcn registry-item format) and public/r/registry.json
// from the component files, so `npx shadcn add https://codergallery.com/r/<slug>.json` works.
// Runs before `vite build`; public/r is generated, not committed.
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '..');
const SRC = path.join(ROOT, 'src/registry/components');
const OUT = path.join(ROOT, 'public/r');
const SITE = 'https://codergallery.com';
const meta = JSON.parse(fs.readFileSync(path.join(ROOT, 'src/registry/meta.json'), 'utf8'));

fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(OUT, { recursive: true });

const items = meta.items.map((m) => {
  const files = [`${m.file}.jsx`, `${m.file}.css`].map((name) => {
    const content = fs.readFileSync(path.join(SRC, name), 'utf8');
    const foreign = [...content.matchAll(/^\s*import\s[^'"]*?['"]([^'"]+)['"]/gm)].map((x) => x[1]).filter((d) => !d.startsWith('.') && d !== 'react');
    if (foreign.length) throw new Error(`${name} imports ${foreign.join(', ')}: add them to "dependencies"`);
    // The path ends in components/<Name>/<file>, so shadcn puts both files in <your components dir>/<Name>/ and the component's './Name.css' import keeps working.
    return { path: `registry/components/${m.file}/${name}`, type: 'registry:component', content };
  });
  return {
    $schema: 'https://ui.shadcn.com/schema/registry-item.json',
    name: m.slug,
    type: 'registry:component',
    title: m.name,
    description: m.tagline,
    author: 'CoderGallery <https://codergallery.com>',
    homepage: `${SITE}/components/${m.slug}`,
    categories: [m.category.toLowerCase().replace(/[^a-z0-9]+/g, '-')],
    dependencies: [],
    files,
  };
});

for (const item of items) fs.writeFileSync(path.join(OUT, `${item.name}.json`), JSON.stringify(item, null, 2) + '\n');
fs.writeFileSync(
  path.join(OUT, 'registry.json'),
  JSON.stringify(
    {
      $schema: 'https://ui.shadcn.com/schema/registry.json',
      name: 'codergallery',
      homepage: SITE,
      items: items.map(({ $schema: _s, files, ...rest }) => ({ ...rest, files: files.map(({ content: _c, ...f }) => f) })),
    },
    null,
    2,
  ) + '\n',
);
console.log(`registry: ${items.length} items -> public/r`);
