// node scripts/sync-component.mjs OdometerPricing odometer-pricing [--check] [--embed]
// Mechanical components are written once: flavors/ts-css/<File>.tsx and src/registry/components/<File>.css.
// This derives the JS + CSS and TS + Tailwind files, so the flavours cannot drift apart.
// --embed is for older components whose CSS is not nested under one root class (booking-widget, horizontal-showcase):
// the stylesheet goes into the Tailwind file unchanged.
// Run scripts/gen-flavors.mjs afterwards for JS + Tailwind (npm run build does it too).
import fs from 'node:fs';
import path from 'node:path';
import { transform } from 'sucrase';
import * as prettier from 'prettier';

const ROOT = path.resolve(import.meta.dirname, '..');
const [file, slug, ...flags] = process.argv.slice(2);
const check = flags.includes('--check');
const embed = flags.includes('--embed');
if (!file || !slug) throw new Error('Usage: node scripts/sync-component.mjs <File> <slug> [--check] [--embed]');
const read = (p) => fs.readFileSync(path.join(ROOT, p), 'utf8').replace(/\r\n/g, '\n');
const swap = (text, from, to) => {
  if (text.split(from).length !== 2) throw new Error(`Expected exactly one: ${from}`);
  return text.replace(from, () => to);
};
const put = (p, text) => {
  if (check) {
    if (read(p) !== text) throw new Error(`${p} is out of date. Run scripts/sync-component.mjs ${file} ${slug}`);
  } else fs.writeFileSync(path.join(ROOT, p), text);
  console.log(check ? 'ok' : 'wrote', p);
};

const tsx = read(`flavors/ts-css/${file}.tsx`);
const css = read(`src/registry/components/${file}.css`).trim();
if (/[`\\]|\$\{/.test(css)) throw new Error('The CSS may not contain backticks, backslashes or ${');

const noTypes = tsx.replace(/^(?:\/\*\*[^\n]*\*\/\n)?(?:export )?(?:interface|type) \w+[^=\n]*?(?:\{[^]*?^\}|=[^;]*;)\n/gm, '');
let js = transform(noTypes, { transforms: ['typescript', 'jsx'], jsxRuntime: 'preserve', disableESTransforms: true }).code;
js = js.replace(/^import \{\s*\} from 'react';\n/m, '');
// Props are optional: say so for TypeScript projects that import the JS version.
js = js.replace(/^export default function/m, '/** @param {Record<string, any>} props */\nexport default function');
put(`src/registry/components/${file}.jsx`, await prettier.format(js, { parser: 'babel', singleQuote: true, printWidth: 120 }));

let tw = swap(tsx, `import './${file}.css';\n`, `\n// Scoped styles, container queries and motion.\nconst styles = \`${embed ? css : swap(css, `\n.${slug} {`, `\n.${slug}-tw {`)}\`;\n`);
const root = `className={\`${slug} \${className}\`}`;
if (!embed) tw = swap(tw, root, root.replace(slug, `${slug}-tw`));
// The main component is the default export; helpers above it have their own elements.
const from = tw.indexOf('export default function');
const at = tw.indexOf('\n    >\n', embed ? tw.indexOf('data-mech=', from) : tw.indexOf(`${slug}-tw \${className}`));
if (at < 0) throw new Error('Could not find the end of the root element');
tw = tw.slice(0, at + 7) + '      <style>{styles}</style>\n' + tw.slice(at + 7);
put(`flavors/ts-tw/${file}.tsx`, tw);
