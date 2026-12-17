// Usage: node gen-matrix.mjs <registry dir (dist/r)> <next app dir> [slug,slug...]
import fs from 'node:fs'; import path from 'node:path';
const [,, REG, APP, only] = process.argv;
const FL = { 'js-css': '', 'ts-css': '-ts', 'js-tw': '-tw', 'ts-tw': '-ts-tw' };
const reg = JSON.parse(fs.readFileSync(path.join(REG, 'registry.json'), 'utf8'));
let slugs = [...new Set(reg.items.map(i => i.name.replace(/(-ts-tw|-ts|-tw)$/, '')))];
if (only) slugs = only.split(',');
fs.rmSync(path.join(APP, 'components'), { recursive: true, force: true });
fs.rmSync(path.join(APP, 'app/m'), { recursive: true, force: true });
const routes = [];
const install = (fl, name, seen = new Set()) => {
  if (seen.has(name)) return; seen.add(name);
  const item = JSON.parse(fs.readFileSync(path.join(REG, name + '.json'), 'utf8'));
  for (const f of item.files) {
    const out = path.join(APP, 'components', fl, f.target.replace('@components/', ''));
    fs.mkdirSync(path.dirname(out), { recursive: true }); fs.writeFileSync(out, f.content);
  }
  for (const d of item.registryDependencies || []) install(fl, d.split('/').pop().replace('.json', ''), seen);
  return item;
};
for (const slug of slugs) for (const [fl, suf] of Object.entries(FL)) {
  const item = install(fl, slug + suf);
  const main = item.files.find(f => f.type === 'registry:component');
  const rel = main.target.replace('@components/', '').replace(/\.(t|j)sx$/, '');
  const dir = path.join(APP, 'app/m', fl, slug); fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, fl.startsWith('js') ? 'page.jsx' : 'page.tsx'), `import C from '@/components/${fl}/${rel}';\nexport default function Page() { return <main id="cg-test"><C /></main>; }\n`);
  routes.push(`/m/${fl}/${slug}`);
}
fs.writeFileSync(path.join(APP, 'routes.json'), JSON.stringify(routes));
console.log(slugs.length, 'components,', routes.length, 'routes');
