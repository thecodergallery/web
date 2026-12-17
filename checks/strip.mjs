// node strip.mjs <in.tsx> <out.jsx> : same type stripping as scripts/gen-flavors.mjs
import fs from 'node:fs';
import { createRequire } from 'node:module';
const require = createRequire('/home/claude/web/package.json');
const { transform } = require('sucrase');
const prettier = require('prettier');
const [,, IN, OUT] = process.argv;
const src = fs.readFileSync(IN, 'utf8').replace(/\r\n/g, '\n');
const noTypes = src.replace(/^(?:\/\*\*[^\n]*\*\/\n)?(?:export )?(?:interface|type) \w+[^=\n]*?(?:\{[^]*?^\}|=[^;]*;)\n/gm, '');
let js = transform(noTypes, { transforms: ['typescript', 'jsx'], jsxRuntime: 'preserve', disableESTransforms: true, filePath: IN }).code;
js = js.replace(/^import \{\s*\} from 'react';\n/m, '');
// Props are optional: say so for TypeScript projects that import the JS version.
js = js.replace(/^export default function/m, '/** @param {Record<string, any>} props */\nexport default function');
js = await prettier.format(js, { parser: 'babel', singleQuote: true, printWidth: 120 });
fs.writeFileSync(OUT, js);
console.log('wrote', OUT);
