// node poll-card.percent-test.mjs
// Tests the pure percentage maths of PollCard. Bundles the generated JS file with
// esbuild (CSS import emptied, React bundled in) and imports pollPercentages from it.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { createRequire } from 'node:module';

const WEB = '/home/claude/web';
const require = createRequire(WEB + '/package.json');
const esbuild = require('esbuild');
const src = path.join(WEB, 'src/registry/components/PollCard.jsx');
const out = path.join(fs.mkdtempSync(path.join(os.tmpdir(), 'poll-')), 'pollPercentages.mjs');
await esbuild.build({
  stdin: { contents: `export { pollPercentages } from ${JSON.stringify(src)};`, resolveDir: WEB, loader: 'js' },
  bundle: true,
  format: 'esm',
  platform: 'node',
  jsx: 'automatic',
  loader: { '.css': 'empty', '.jsx': 'jsx' },
  outfile: out,
  logLevel: 'error',
});
const { pollPercentages: p } = await import(pathToFileURL(out).href);

let n = 0;
const sum = (a) => a.reduce((x, y) => x + y, 0);
const check = (name, fn) => { fn(); n++; console.log('ok', n, name); };
const hundred = (counts) => { const r = p(counts); assert.equal(sum(r), 100, 'sum for ' + JSON.stringify(counts)); assert.ok(r.every((v) => Number.isInteger(v) && v >= 0 && v <= 100)); return r; };

check('all zero gives all 0 (sum 0, no division by zero)', () => {
  assert.deepEqual(p([0, 0, 0, 0]), [0, 0, 0, 0]);
  assert.deepEqual(p([0, 0]), [0, 0]);
});
check('empty list gives empty list', () => assert.deepEqual(p([]), []));
check('one option with votes is 100, with none is 0', () => {
  assert.deepEqual(hundred([7]), [100]);
  assert.deepEqual(p([0]), [0]);
});
check('even split and exact shares', () => {
  assert.deepEqual(hundred([1, 1]), [50, 50]);
  assert.deepEqual(hundred([1, 3]), [25, 75]);
  assert.deepEqual(hundred([5, 0, 5]), [50, 0, 50]);
});
check('1/3 splits: remainder goes to the first of the tied', () => {
  assert.deepEqual(hundred([1, 1, 1]), [34, 33, 33]);
  assert.deepEqual(hundred([2, 2, 2]), [34, 33, 33]);
  assert.deepEqual(hundred([1, 2]), [33, 67]);
});
check('ties in remainder go to the larger count first', () => {
  // 1/6 = 16.67, 5/6 = 83.33 -> 17 + 83
  assert.deepEqual(hundred([1, 5]), [17, 83]);
  // 3 x 1/7 and 4/7: remainders .29/.29/.29 and .14 -> sums to 100
  assert.deepEqual(hundred([1, 1, 1, 4]), [15, 14, 14, 57]);
});
check('largest remainder beats plain rounding (which would sum to 101 or 99)', () => {
  // plain rounding: 33.5->34, 33.5->34, 33->33 = 101
  assert.deepEqual(hundred([335, 335, 330]), [34, 33, 33]);
  // plain rounding: 12.5*8 -> 13*8 = 104
  assert.deepEqual(hundred([1, 1, 1, 1, 1, 1, 1, 1]), [13, 13, 13, 13, 12, 12, 12, 12]);
});
check('large numbers stay exact', () => {
  assert.deepEqual(hundred([1204, 862, 517, 329]), [41, 30, 18, 11]);
  assert.deepEqual(hundred([12_345_678, 87_654_321]), [12, 88]);
  hundred([4_000_000_000_000, 3_000_000_000_000, 3_000_000_000_001]);
  hundred([Number.MAX_SAFE_INTEGER, Number.MAX_SAFE_INTEGER, 1]);
});
check('10 options, uneven, always 100', () => {
  const r = hundred([97, 3, 1, 1, 1, 1, 1, 1, 1, 1]);
  assert.equal(r.length, 10);
  assert.equal(r[0], 90);
  hundred([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
  hundred([1, 1, 1, 1, 1, 1, 1, 1, 1, 1]);
  assert.deepEqual(p([1, 1, 1, 1, 1, 1, 1, 1, 1, 1]), [10, 10, 10, 10, 10, 10, 10, 10, 10, 10]);
});
check('tiny share next to a huge one can be 0 but the total stays 100', () => {
  assert.deepEqual(hundred([1, 999]), [0, 100]);
  assert.deepEqual(hundred([1, 149]), [1, 99]);
  assert.deepEqual(hundred([1, 199]), [0, 100]); // .5 vs .5: the larger count wins the tie
});
check('bad input counts as 0 (negative, NaN, Infinity, fractions floored)', () => {
  assert.deepEqual(hundred([-5, 10]), [0, 100]);
  assert.deepEqual(hundred([Number.NaN, 1, 1]), [0, 50, 50]);
  assert.deepEqual(hundred([Infinity, 3]), [0, 100]);
  assert.deepEqual(hundred([1.9, 1.2]), [50, 50]);
  assert.deepEqual(p([-1, Number.NaN]), [0, 0]);
});
check('random fuzz: 2000 lists of 2-10 counts always sum to 100 and stay within 1 of the exact share', () => {
  let seed = 7;
  const rnd = () => ((seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648);
  for (let t = 0; t < 2000; t++) {
    const len = 2 + Math.floor(rnd() * 9);
    const c = Array.from({ length: len }, () => (rnd() < 0.2 ? 0 : Math.floor(rnd() ** 3 * 100000)));
    const total = sum(c);
    const r = p(c);
    if (total === 0) { assert.ok(r.every((v) => v === 0)); continue; }
    assert.equal(sum(r), 100);
    r.forEach((v, i) => assert.ok(Math.abs(v - (c[i] * 100) / total) < 1, 'within 1: ' + JSON.stringify(c)));
  }
});
check('input array is not changed', () => {
  const c = [3, 1, 2];
  p(c);
  assert.deepEqual(c, [3, 1, 2]);
});
console.log(n + ' cases passed');
