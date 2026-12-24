// Writes public/r/<slug>.json (shadcn registry-item format) and public/r/registry.json
// from the component files, so `npx shadcn add https://codergallery.com/r/<slug>.json` works.
// Runs before `vite build`; public/r is generated, not committed.
import fs from 'node:fs';
import path from 'node:path';
import { applyStyle } from '../src/ui-styles/apply.js';

const ROOT = path.resolve(import.meta.dirname, '..');
const SRC = path.join(ROOT, 'src/registry/components');
const OUT = path.join(ROOT, 'public/r');
const SITE = 'https://codergallery.com';
const published = new Set(JSON.parse(fs.readFileSync(path.join(ROOT, 'src/registry/published.json'), 'utf8')));
const meta = JSON.parse(fs.readFileSync(path.join(ROOT, 'src/registry/meta.json'), 'utf8'));

fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(OUT, { recursive: true });

const FLAVORS = [
  { suffix: '', label: 'JavaScript + CSS', files: (m) => [[SRC, `${m.file}.jsx`], [SRC, `${m.file}.css`]] },
  { suffix: '-ts', label: 'TypeScript + CSS', files: (m) => [[path.join(ROOT, 'flavors/ts-css'), `${m.file}.tsx`], [SRC, `${m.file}.css`]] },
  { suffix: '-tw', label: 'JavaScript + Tailwind CSS', files: (m) => [[path.join(ROOT, 'flavors/js-tw'), `${m.file}.jsx`]] },
  { suffix: '-ts-tw', label: 'TypeScript + Tailwind CSS', files: (m) => [[path.join(ROOT, 'flavors/ts-tw'), `${m.file}.tsx`]] },
];

// Other looks (src/ui-styles/<look>/): one more set of install files for every component that has been made in it.
const LOOKS = [{ suffix: '', label: '' }];
for (const look of ['glass', 'soft']) {
  const dir = path.join(ROOT, 'src/ui-styles', look);
  LOOKS.push({
    suffix: `-${look}`,
    label: look[0].toUpperCase() + look.slice(1),
    skin: fs.readFileSync(path.join(dir, 'parts.css'), 'utf8'),
    own: (file) => (fs.existsSync(path.join(dir, `${file}.css`)) ? fs.readFileSync(path.join(dir, `${file}.css`), 'utf8') : null),
  });
}

// A page template imports its sections as './Name'. Installed, each component has its own folder,
// so the template points one folder up and lists the sections as registry dependencies.
const SECTION_IMPORT = /from '\.\/([A-Z]\w*)'/g;
// Every component uses hooks or the DOM, so Next.js (App Router) needs 'use client'. Vite and other setups ignore the
// directive. The site's copy-code adds it the same way (filesFor in src/registry).
const withUseClient = (code) => (/^['"]use client['"]/.test(code) ? code : `'use client';\n\n${code}`);
const slugOf = Object.fromEntries(meta.items.map((m) => [m.file, m.slug]));

const items = meta.items.flatMap((m) =>
  LOOKS.filter((look) => !look.own || look.own(m.file) !== null).flatMap((look) => FLAVORS.map((flavor) => {
    const sections = new Set();
    // A Tailwind flavour can still import its own stylesheet (the SaaS template does): ship it too.
    const listed = flavor.files(m).filter(([dir, name]) => !name.endsWith('.css') || fs.existsSync(path.join(dir, name)));
    const main = fs.readFileSync(path.join(...listed[0]), 'utf8');
    for (const [, css] of main.matchAll(/^import '\.\/([\w-]+\.css)';/gm)) {
      if (listed.some(([, name]) => name === css)) continue;
      if (!fs.existsSync(path.join(SRC, css))) throw new Error(`${listed[0][1]} imports ./${css}, which does not exist`);
      listed.push([SRC, css]);
    }
    const files = listed.map(([dir, name]) => {
      let text = fs.readFileSync(path.join(dir, name), 'utf8');
      if (look.own) text = applyStyle(text, main, m.slug, look.skin, look.own(m.file));
      const content = text.replace(SECTION_IMPORT, (_, file) => {
        if (!slugOf[file]) throw new Error(`${name} imports ./${file}, which is not in meta.json`);
        sections.add(slugOf[file]);
        return `from '../${file}/${file}'`;
      });
      const foreign = [...content.matchAll(/^\s*import\s[^'"]*?['"]([^'"]+)['"]/gm)].map((x) => x[1]).filter((d) => !d.startsWith('.') && d !== 'react');
      if (foreign.length) throw new Error(`${name} imports ${foreign.join(', ')}: add them to "dependencies"`);
      // The path ends in components/<Name>/<file>, so shadcn puts the files in <your components dir>/<Name>/ and a './Name.css' import keeps working.
      const target = `@components/${m.file}/${name}`;
      const filePath = `registry/components/${m.file}/${name}`;
      // shadcn runs every registry:component file through its JS/TS transformer, which crashes on CSS in a
      // JavaScript project ("Unexpected token (1:0)"). registry:file is copied as-is; the @components/ target
      // puts it next to the component in whatever folder the project's components alias points at.
      if (name.endsWith('.css')) return { path: filePath, type: 'registry:file', target, content };
      return { path: filePath, type: 'registry:component', target, content: withUseClient(content) };
    });
    for (const f of files) {
      for (const [, local] of f.content.matchAll(/^import '\.\/([^']+)';/gm)) {
        if (!files.some((x) => x.target === path.posix.join(path.posix.dirname(f.target), local))) throw new Error(`${m.slug}${flavor.suffix}: ${f.path} imports ./${local}, which the item does not ship`);
      }
    }
    return {
      $schema: 'https://ui.shadcn.com/schema/registry-item.json',
      name: `${m.slug}${look.suffix}${flavor.suffix}`,
      type: 'registry:component',
      title: look.label || flavor.suffix ? `${m.name} (${[look.label, flavor.label].filter(Boolean).join(', ')})` : m.name,
      description: m.tagline,
      author: 'CoderGallery <https://codergallery.com>',
      homepage: `${SITE}/components/${m.slug}`,
      categories: [m.category.toLowerCase().replace(/[^a-z0-9]+/g, '-')],
      dependencies: [],
      ...(sections.size ? { registryDependencies: [...sections].map((slug) => `${SITE}/r/${slug}${look.suffix}${flavor.suffix}.json`) } : {}),
      files,
    };
  })),
);

for (const item of items) fs.writeFileSync(path.join(OUT, `${item.name}.json`), JSON.stringify(item, null, 2) + '\n');
fs.writeFileSync(
  path.join(OUT, 'registry.json'),
  JSON.stringify(
    {
      $schema: 'https://ui.shadcn.com/schema/registry.json',
      name: 'codergallery',
      homepage: SITE,
      items: items.filter(({ homepage }) => published.has(homepage.split("/").pop())).map(({ $schema: _s, files, ...rest }) => ({ ...rest, files: files.map(({ content: _c, ...f }) => f) })),
    },
    null,
    2,
  ) + '\n',
);
console.log(`registry: ${items.length} items -> public/r`);
