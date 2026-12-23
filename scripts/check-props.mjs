// node scripts/check-props.mjs
// The props table (docs site and MCP server) must match the code people install. In all four flavours this checks
// that every documented prop exists and that a documented literal default is the real default.
import fs from 'node:fs';
import path from 'node:path';
import { createServer, parseSync } from 'vite';

const ROOT = path.resolve(import.meta.dirname, '..');
const FLAVORS = [
  ['js-css', (f) => `src/registry/components/${f}.jsx`],
  ['ts-css', (f) => `flavors/ts-css/${f}.tsx`],
  ['ts-tw', (f) => `flavors/ts-tw/${f}.tsx`],
  ['js-tw', (f) => `flavors/js-tw/${f}.jsx`],
];

/** Props of the default export: name -> literal default (undefined when it is not a plain literal). Null when they are not destructured. */
function propsOf(file) {
  const { program } = parseSync(file, fs.readFileSync(path.join(ROOT, file), 'utf8'));
  const named = new Map();
  let main;
  for (const node of program.body) {
    const d = node.declaration ?? node;
    if (d?.type === 'FunctionDeclaration' && d.id) named.set(d.id.name, d);
    if (node.type === 'ExportDefaultDeclaration') main = node.declaration;
  }
  if (main?.type === 'Identifier') main = named.get(main.name);
  const arg = main?.params?.[0];
  if (arg?.type !== 'ObjectPattern') return null;
  const props = new Map();
  let rest = false;
  for (const p of arg.properties) {
    if (p.type === 'RestElement') {
      rest = true;
      continue;
    }
    const value = p.value.type === 'AssignmentPattern' ? p.value.right : null;
    props.set(p.key.name ?? p.key.value, value?.type === 'Literal' ? value.value : value ? undefined : null);
  }
  return { props, rest };
}

const VAGUE = new Set(['demo', 'none', 'undefined', 'auto', 'sample', 'required']);
const literal = (text) => {
  if (/…|</.test(text)) return undefined; // shortened on purpose
  if (/^'[^']*'$/.test(text)) return text.slice(1, -1);
  if (/^(true|false)$/.test(text)) return text === 'true';
  if (/^-?\d+(\.\d+)?$/.test(text)) return Number(text);
  if (/^(#\w+|[a-z][\w-]*)$/i.test(text) && !VAGUE.has(text)) return text; // a default written without quotes
  return undefined;
};

const squash = (v) => (typeof v === 'string' ? v.replace(/\s/g, '') : v);

const server = await createServer({ server: { middlewareMode: true, hmr: false, watch: null }, appType: 'custom', optimizeDeps: { noDiscovery: true }, logLevel: 'error' });
const problems = [];
let checked = 0;
try {
  const { allComponents } = await server.ssrLoadModule('/src/registry/index.tsx');
  for (const item of allComponents) {
    const first = new Map();
    for (const [flavor, file] of FLAVORS) {
      const real = propsOf(file(item.file));
      if (!real) continue;
      checked++;
      // The flavours are the same component, so their defaults must agree.
      for (const [name, value] of real.props) {
        if (value === undefined || value === null) continue;
        if (!first.has(name)) first.set(name, [flavor, value]);
        else if (first.get(name)[1] !== value) problems.push(`${item.slug} (${flavor}): "${name}" defaults to ${JSON.stringify(value)}, but ${first.get(name)[0]} uses ${JSON.stringify(first.get(name)[1])}`);
      }
      for (const [name, , documented] of item.props) {
        // Rows such as "CSS variables" or "images[].focus" describe something other than a top-level prop.
        if (!/^[a-z]\w*$/.test(name)) continue;
        if (!real.props.has(name)) {
          if (!real.rest) problems.push(`${item.slug} (${flavor}): documents "${name}", which does not exist`);
          continue;
        }
        const actual = real.props.get(name);
        const said = literal(documented);
        if (said !== undefined && actual != null && squash(actual) !== squash(said)) problems.push(`${item.slug} (${flavor}): "${name}" is documented as ${documented}, the code uses ${JSON.stringify(actual)}`);
      }
    }
  }
} finally {
  await server.close();
}
if (problems.length) {
  console.error(problems.join('\n'));
  console.error(`\n${problems.length} mismatches between the props tables and the code.`);
  process.exit(1);
}
console.log(`props: ${checked} files match their props tables`);
