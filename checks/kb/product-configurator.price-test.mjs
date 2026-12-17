// node product-configurator.price-test.mjs
// Tests the pure price maths of ProductConfigurator. Bundles the generated JS file with
// esbuild (CSS import emptied, React bundled in) and imports priceFor from it.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { createRequire } from 'node:module';

const WEB = '/home/claude/web';
const require = createRequire(WEB + '/package.json');
const esbuild = require('esbuild');
const src = path.join(WEB, 'src/registry/components/ProductConfigurator.jsx');
const out = path.join(fs.mkdtempSync(path.join(os.tmpdir(), 'pcf-')), 'priceFor.mjs');
await esbuild.build({
  stdin: { contents: `export { priceFor } from ${JSON.stringify(src)};`, resolveDir: WEB, loader: 'js' },
  bundle: true,
  format: 'esm',
  platform: 'node',
  jsx: 'automatic',
  loader: { '.css': 'empty', '.jsx': 'jsx' },
  outfile: out,
  logLevel: 'error',
});
const { priceFor } = await import(pathToFileURL(out).href);

const shade = { id: 'shade', label: 'Shade', options: [{ id: 'clay', name: 'Clay' }, { id: 'ink', name: 'Ink', price: 10 }, { id: 'saffron', name: 'Saffron', price: 10, soldOut: true }] };
const material = { id: 'material', label: 'Material', options: [{ id: 'oak', name: 'Oak' }, { id: 'walnut', name: 'Walnut', price: 40 }, { id: 'brass', name: 'Brass', price: 65 }] };
const size = { id: 'size', label: 'Size', options: [{ id: 's', name: 'Small', price: -30 }, { id: 'm', name: 'Medium' }, { id: 'l', name: 'Large', price: 70 }] };
const GROUPS = [shade, material, size];
let n = 0;
const check = (name, fn) => { fn(); n++; console.log('ok', n, name); };

check('base only: every option included', () => {
  const r = priceFor({ shade: 'clay', material: 'oak', size: 'm' }, GROUPS, 189);
  assert.equal(r.total, 189);
  assert.equal(r.base, 189);
  assert.equal(r.complete, true);
  assert.deepEqual(r.lines.map((l) => [l.group, l.option, l.amount]), [['shade', 'clay', 0], ['material', 'oak', 0], ['size', 'm', 0]]);
  assert.deepEqual([r.missing, r.unavailable], [[], []]);
});

check('price changes add up, including a negative one', () => {
  assert.equal(priceFor({ shade: 'ink', material: 'walnut', size: 'l' }, GROUPS, 189).total, 189 + 10 + 40 + 70);
  assert.equal(priceFor({ shade: 'clay', material: 'brass', size: 's' }, GROUPS, 189).total, 189 + 65 - 30);
});

check('base defaults to 0 and the total never goes below 0', () => {
  assert.equal(priceFor({ size: 's' }, [size]).total, 0);
  assert.equal(priceFor({ size: 's' }, [size], 20).total, 0);
  assert.equal(priceFor({ size: 's' }, [size], -50).base, 0);
});

check('missing or unknown choice: listed, not priced, not complete', () => {
  const r = priceFor({ shade: 'ink', material: 'nope' }, GROUPS, 100);
  assert.deepEqual(r.missing, ['material', 'size']);
  assert.equal(r.total, 110);
  assert.equal(r.complete, false);
});

check('sold-out choice: priced but unavailable, not complete', () => {
  const r = priceFor({ shade: 'saffron', material: 'oak', size: 'm' }, GROUPS, 100);
  assert.deepEqual(r.unavailable, ['shade']);
  assert.equal(r.total, 110);
  assert.equal(r.complete, false);
});

check('groups without options are ignored; no groups at all', () => {
  const empty = { id: 'engraving', label: 'Engraving', options: [] };
  const r = priceFor({ size: 'l' }, [empty, size], 10);
  assert.deepEqual(r.missing, []);
  assert.equal(r.total, 80);
  assert.equal(r.complete, true);
  assert.deepEqual(priceFor({}, [], 49), { base: 49, lines: [], total: 49, complete: true, missing: [], unavailable: [] });
});

check('money is summed in cents', () => {
  const g = [{ id: 'a', label: 'A', options: [{ id: 'x', name: 'X', price: 0.1 }] }, { id: 'b', label: 'B', options: [{ id: 'y', name: 'Y', price: 0.2 }] }];
  assert.equal(priceFor({ a: 'x', b: 'y' }, g, 0.1).total, 0.4); // 0.1 + 0.1 + 0.2 without float drift
  assert.equal(priceFor({ a: 'x' }, [{ id: 'a', label: 'A', options: [{ id: 'x', name: 'X', price: 19.999 }] }], 0).total, 20);
});

check('NaN and Infinity prices count as zero', () => {
  const g = [{ id: 'a', label: 'A', options: [{ id: 'x', name: 'X', price: Number.NaN }, { id: 'y', name: 'Y', price: Infinity }] }];
  assert.equal(priceFor({ a: 'x' }, g, 5).total, 5);
  assert.equal(priceFor({ a: 'y' }, g, Number.NaN).total, 0);
});

check('inherited keys on the selection are not choices', () => {
  const sel = Object.create({ shade: 'ink' });
  assert.deepEqual(priceFor(sel, [shade], 0).missing, ['shade']);
});

check('50 groups', () => {
  const many = Array.from({ length: 50 }, (_, i) => ({ id: 'g' + i, label: 'G' + i, options: [{ id: 'o', name: 'O', price: 1.25 }] }));
  const sel = Object.fromEntries(many.map((g) => [g.id, 'o']));
  assert.equal(priceFor(sel, many, 0).total, 62.5);
});

check('deterministic and does not mutate its input', () => {
  const sel = { shade: 'ink', material: 'brass', size: 'l' };
  const before = JSON.stringify([sel, GROUPS]);
  assert.deepEqual(priceFor(sel, GROUPS, 189), priceFor(sel, GROUPS, 189));
  assert.equal(JSON.stringify([sel, GROUPS]), before);
});

fs.rmSync(path.dirname(out), { recursive: true, force: true });
console.log(`all ${n} price tests passed`);
