// One server-rendered page per installed component.
import fs from 'node:fs';
const [repo, suffix] = process.argv.slice(2);
const ts = fs.existsSync('tsconfig.json');
const meta = JSON.parse(fs.readFileSync(repo + '/src/registry/meta.json')).items;
const props = JSON.parse(fs.readFileSync(repo + '/scripts/next-test-props.json'));
fs.rmSync('src/app/c', { recursive: true, force: true });
const slugs = [];
for (const m of meta) {
  if (!fs.existsSync(`src/components/${m.file}`)) continue;
  slugs.push(m.slug); fs.mkdirSync(`src/app/c/${m.slug}`, { recursive: true });
  const p = JSON.stringify(props[m.file] ?? {});
  fs.writeFileSync(`src/app/c/${m.slug}/page.${ts ? 'tsx' : 'jsx'}`, `import X from '@/components/${m.file}/${m.file}';\n${ts ? 'const p: any' : 'const p'} = ${p};\nexport default function Page() { return <main id="t"><X {...p} /></main>; }\n`);
}
fs.writeFileSync('slugs.json', JSON.stringify(slugs)); console.log('RESULT pages' + suffix + ' ' + slugs.length);
