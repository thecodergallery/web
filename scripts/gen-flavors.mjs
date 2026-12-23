// Generates flavors/js-tw/*.jsx (JavaScript + Tailwind) from flavors/ts-tw/*.tsx by stripping the types.
// The other flavors are written by hand: src/registry/components (JS + CSS), flavors/ts-css (TS + CSS), flavors/ts-tw (TS + Tailwind).
import fs from 'node:fs';
import path from 'node:path';
import { transform } from 'sucrase';
import * as prettier from 'prettier';

const ROOT = path.resolve(import.meta.dirname, '..');
const SRC = path.join(ROOT, 'flavors/ts-tw');
const OUT = path.join(ROOT, 'flavors/js-tw');
fs.mkdirSync(OUT, { recursive: true });

let n = 0;
for (const f of fs.readdirSync(SRC).filter((f) => f.endsWith('.tsx'))) {
  const src = fs.readFileSync(path.join(SRC, f), 'utf8').replace(/\r\n/g, '\n');
  // Drop exported interfaces/types (with their doc comments) first, so no orphan comments remain.
  const noTypes = src.replace(/^(?:\/\*\*[^\n]*\*\/\n)?(?:export )?(?:interface|type) \w+[^=\n]*?(?:\{[^]*?^\}|=[^;]*;)\n/gm, '');
  let js = transform(noTypes, { transforms: ['typescript', 'jsx'], jsxRuntime: 'preserve', disableESTransforms: true, filePath: f }).code;
  js = js.replace(/^import \{\s*\} from 'react';\n/m, '');
  // Props are optional: say so for TypeScript projects that import the JS version.
  js = js.replace(/^export default function/m, '/** @param {Record<string, any>} props */\nexport default function');
  js = await prettier.format(js, { parser: 'babel', singleQuote: true, printWidth: 120 });
  fs.writeFileSync(path.join(OUT, f.replace(/\.tsx$/, '.jsx')), js);
  n++;
}
console.log(`flavors: ${n} JS + Tailwind files -> flavors/js-tw`);
