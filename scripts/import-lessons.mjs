// Pulls the JavaScript, React and TypeScript lessons out of the old Lovable repo
// (thecodergallery/codergallery) into src/content/learn/*.json.
// Usage: node scripts/import-lessons.mjs ../codergallery
// Videos, quizzes' server parts, completion flags and curriculum enrichment are dropped.
import { build } from 'esbuild';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { transform } from 'sucrase';

const OLD = path.resolve(process.argv[2] || '../codergallery');
const OUT = path.resolve(import.meta.dirname, '../src/content/learn');
const entry = `
export { courseModules as javascript } from '@/data/courseData';
export { reactCourseModules as react } from '@/data/reactCourseData';
export { typescriptCourseModules as typescript } from '@/data/typescriptCourseData';
`;
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'cg-lessons-'));
const outfile = path.join(tmp, 'out.mjs');
await build({
  stdin: { contents: entry, resolveDir: path.join(OLD, 'src'), loader: 'ts' },
  bundle: true, format: 'esm', platform: 'node', outfile, logLevel: 'error',
  plugins: [{
    name: 'old-repo',
    setup(b) {
      b.onResolve({ filter: /\.asset\.json$/ }, (a) => ({ path: a.path, namespace: 'stub' }));
      b.onLoad({ filter: /.*/, namespace: 'stub' }, () => ({ contents: 'export default { url: "" }', loader: 'js' }));
      b.onResolve({ filter: /^@\// }, (a) => {
        const base = path.join(OLD, 'src', a.path.slice(2));
        for (const ext of ['', '.ts', '.tsx', '/index.ts', '/index.tsx']) if (fs.existsSync(base + ext) && fs.statSync(base + ext).isFile()) return { path: base + ext };
        return { path: base + '.ts' };
      });
    },
  }],
});
const mod = await import(outfile);

const META = {
  javascript: { title: 'JavaScript', tagline: 'Logic & interactivity', description: "Build interactive web apps with the world's most popular programming language.", lang: 'js', color: '#f7df1e' },
  react: { title: 'React', tagline: 'Modern UI development', description: 'Build fast, component-based user interfaces with hooks, state, and routing.', lang: 'jsx', color: '#61DAFB' },
  typescript: { title: 'TypeScript', tagline: 'JavaScript with types', description: 'Catch bugs early and write safer JavaScript with static types and generics.', lang: 'ts', color: '#3178C6' },
};
// Lessons whose example can't run in the playground even though it compiles
// (needs props from a parent, browser storage, or is deliberately partial). Found by scripts/check-playground.
const NO_PLAYGROUND = new Set(JSON.parse(fs.readFileSync(path.join(import.meta.dirname, 'no-playground.json'), 'utf8')));

/** Decide whether a lesson example can open in the playground, and in which mode. */
function playable(courseLang, id, code) {
  const src = (code || '').trim();
  if (!src || NO_PLAYGROUND.has(id) || src.startsWith('<') || /\brequire\(/.test(src)) return null;
  if (/\b(localStorage|sessionStorage|document\.cookie|indexedDB)\b/.test(src)) return null;
  const usesDom = /\bdocument\.|\bwindow\.(?!setTimeout|setInterval)|\bnavigator\.geolocation/.test(src);
  const imports = [...src.matchAll(/^\s*import\s[^'"]*?['"]([^'"]+)['"]/gm)].map((m) => m[1]);
  if (imports.some((i) => i !== 'react')) return null;
  const hasJsx = /return\s*\(?\s*<[A-Za-z>]/.test(src) || /=>\s*\(?\s*<[A-Za-z>]/.test(src);
  let lang = courseLang === 'ts' ? 'typescript' : 'javascript';
  let out = src;
  if (hasJsx) {
    if (/async\s+function\s+[A-Z]|['"]use (server|client)['"]/.test(src)) return null; // server components
    lang = 'react';
    if (!/export\s+default/.test(src)) {
      const comps = [...src.matchAll(/^(?:export\s+)?(?:function\s+([A-Z]\w*)\s*(?:<[^>]*>)?\(([^)]*)\)|const\s+([A-Z]\w*)\s*=\s*(?:\(([^)]*)\)|(\w+))\s*=>)/gm)]
        .map((m) => ({ name: m[1] || m[3], params: (m[2] ?? m[4] ?? m[5] ?? '').trim() }));
      const pick = comps.find((c) => c.name === 'App') ?? comps.filter((c) => !c.params).at(-1);
      if (!pick) return null; // every component needs props from a parent
      out = `${src}\n\nexport default ${pick.name};\n`;
    }
    if (/\bReact\./.test(out) && !/import\s+(\*\s+as\s+)?React\b/.test(out)) out = `import * as React from 'react';\n${out}`;
  } else if (imports.length || usesDom) {
    return null;
  }
  try {
    if (lang === 'javascript' && !/^\s*(import|export)\s/m.test(out)) new Function(out);
    else {
      const transforms = ['imports'];
      if (lang !== 'javascript') transforms.unshift('typescript');
      if (lang === 'react') transforms.unshift('jsx');
      transform(out, { transforms, production: true, filePath: lang === 'react' ? 'App.tsx' : 'main.ts' });
    }
  } catch {
    return null; // pseudo-code, file trees, shell commands
  }
  return { lang, code: out };
}

const slugify = (s) => s.toLowerCase().replace(/^(module|lesson)\s*\d+\s*[:.-]\s*/i, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

fs.mkdirSync(OUT, { recursive: true });
const index = [];
for (const [course, meta] of Object.entries(META)) {
  const used = new Set();
  let skipped = 0;
  const modules = mod[course].map((m) => ({
    id: m.id,
    title: m.title.replace(/^Module\s*\d+\s*:\s*/i, ''),
    summary: m.summary || '',
    lessons: m.lessons.flatMap((l) => {
      if (!l.content || l.content.trim().length < 40) { skipped++; return []; }
      let slug = slugify(l.title) || l.id;
      if (used.has(slug)) slug = `${slug}-${l.id}`;
      used.add(slug);
      return [{
        id: l.id, slug, title: l.title, content: l.content, code: l.code || '', output: l.output || '', play: playable(meta.lang, `${course}/${l.id}`, l.code),
        quiz: (l.quiz || []).map((q) => ({ question: q.question, code: q.code, options: q.options, answer: q.answer, explanation: q.explanation })),
      }];
    }),
  })).filter((m) => m.lessons.length && !/final assessment/i.test(m.title));
  const count = modules.reduce((n, m) => n + m.lessons.length, 0);
  fs.writeFileSync(path.join(OUT, `${course}.json`), JSON.stringify({ slug: course, ...meta, modules }));
  index.push({ slug: course, ...meta, modules: modules.map((m) => ({ id: m.id, title: m.title, lessons: m.lessons.map((l) => ({ slug: l.slug, title: l.title })) })) });
  console.log(`${course}: ${modules.length} modules, ${count} lessons (skipped ${skipped} without text)`);
}
fs.writeFileSync(path.join(OUT, 'index.json'), JSON.stringify(index));
fs.rmSync(tmp, { recursive: true, force: true });
