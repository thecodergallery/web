// node code-diff.diff-test.mjs
// Tests the pure line diff of CodeDiff. Bundles the generated JS file with
// esbuild (CSS import emptied, React bundled in) and imports diffLines from it.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { createRequire } from 'node:module';

const WEB = '/home/claude/web';
const require = createRequire(WEB + '/package.json');
const esbuild = require('esbuild');
const src = path.join(WEB, 'src/registry/components/CodeDiff.jsx');
const out = path.join(fs.mkdtempSync(path.join(os.tmpdir(), 'cdiff-')), 'diffLines.mjs');
await esbuild.build({
  stdin: { contents: `export { diffLines } from ${JSON.stringify(src)};`, resolveDir: WEB, loader: 'js' },
  bundle: true,
  format: 'esm',
  platform: 'node',
  jsx: 'automatic',
  loader: { '.css': 'empty', '.jsx': 'jsx' },
  outfile: out,
  logLevel: 'error',
});
const { diffLines } = await import(pathToFileURL(out).href);

const L = (...xs) => xs.join('\n');
const signs = (d) => d.map((l) => ({ same: ' ', add: '+', del: '-' })[l.kind] + l.text);
const count = (d, k) => d.filter((l) => l.kind === k).length;
/** Rebuilds both sides from the diff and checks numbering, so every diff is a valid edit script. */
function valid(before, after, d) {
  const lines = (s) => (s === '' ? [] : s.replace(/\r\n?/g, '\n').replace(/\n$/, '').split('\n'));
  const a = lines(before);
  const b = lines(after);
  assert.deepEqual(d.filter((l) => l.kind !== 'add').map((l) => l.text), a, 'old side rebuilds');
  assert.deepEqual(d.filter((l) => l.kind !== 'del').map((l) => l.text), b, 'new side rebuilds');
  assert.deepEqual(d.filter((l) => l.kind !== 'add').map((l) => l.oldNo), a.map((_, i) => i + 1), 'old numbers');
  assert.deepEqual(d.filter((l) => l.kind !== 'del').map((l) => l.newNo), b.map((_, i) => i + 1), 'new numbers');
  assert.ok(d.every((l) => (l.kind === 'add' ? l.oldNo === null : l.kind === 'del' ? l.newNo === null : true)), 'null numbers on the missing side');
}
/** Edits in the diff = removed + added; LCS = same lines. */
function lcsLength(a, b) {
  const dp = Array.from({ length: a.length + 1 }, () => new Array(b.length + 1).fill(0));
  for (let i = a.length - 1; i >= 0; i--) for (let j = b.length - 1; j >= 0; j--) dp[i][j] = a[i] === b[j] ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1]);
  return dp[0][0];
}
let n = 0;
const check = (name, fn) => {
  fn();
  n++;
  console.log('ok', n, name);
};

check('both empty', () => {
  assert.deepEqual(diffLines('', ''), []);
});

check('identical input: all same', () => {
  const t = L('a', 'b', 'c');
  const d = diffLines(t, t);
  assert.deepEqual(signs(d), [' a', ' b', ' c']);
  valid(t, t, d);
});

check('all added (empty before)', () => {
  const d = diffLines('', L('x', 'y'));
  assert.deepEqual(signs(d), ['+x', '+y']);
  valid('', L('x', 'y'), d);
});

check('all removed (empty after)', () => {
  const d = diffLines(L('x', 'y'), '');
  assert.deepEqual(signs(d), ['-x', '-y']);
  valid(L('x', 'y'), '', d);
});

check('insert in the middle', () => {
  const a = L('a', 'b', 'c', 'd');
  const b = L('a', 'b', 'NEW', 'c', 'd');
  const d = diffLines(a, b);
  assert.deepEqual(signs(d), [' a', ' b', '+NEW', ' c', ' d']);
  assert.equal(d[2].newNo, 3);
  valid(a, b, d);
});

check('change at both ends: removed before added', () => {
  const a = L('first', 'mid1', 'mid2', 'last');
  const b = L('FIRST', 'mid1', 'mid2', 'LAST');
  const d = diffLines(a, b);
  assert.deepEqual(signs(d), ['-first', '+FIRST', ' mid1', ' mid2', '-last', '+LAST']);
  valid(a, b, d);
});

check('repeated lines stay minimal', () => {
  const a = L('x', 'x', 'y', 'x', 'x');
  const b = L('x', 'y', 'x', 'x', 'x', 'y');
  const d = diffLines(a, b);
  valid(a, b, d);
  assert.equal(count(d, 'same'), lcsLength(a.split('\n'), b.split('\n')));
});

check('random edits are minimal (matches LCS) over 200 runs', () => {
  let seed = 7;
  const rnd = () => ((seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648);
  for (let r = 0; r < 200; r++) {
    const a = Array.from({ length: Math.floor(rnd() * 30) }, () => 'l' + Math.floor(rnd() * 6));
    const b = Array.from({ length: Math.floor(rnd() * 30) }, () => 'l' + Math.floor(rnd() * 6));
    const d = diffLines(a.join('\n'), b.join('\n'));
    valid(a.join('\n'), b.join('\n'), d);
    assert.equal(count(d, 'same'), lcsLength(a, b), 'minimal on run ' + r);
  }
});

check('CRLF and a trailing newline are ignored', () => {
  const d = diffLines('a\r\nb\r\n', 'a\nb');
  assert.deepEqual(signs(d), [' a', ' b']);
});

check('whitespace-only change is a change', () => {
  const d = diffLines(L('if (x) {', '  go();', '}'), L('if (x) {', '    go();', '}'));
  assert.deepEqual(signs(d), [' if (x) {', '-  go();', '+    go();', ' }']);
});

check('empty lines are lines', () => {
  const a = L('a', '', 'b');
  const b = L('a', 'b', '');
  const d = diffLines(a, b);
  valid(a, b, d);
  assert.equal(count(d, 'same'), 2);
});

check('pure: same input gives the same output, inputs untouched', () => {
  const a = L('a', 'b', 'c');
  const b = L('a', 'c', 'd');
  assert.deepEqual(diffLines(a, b), diffLines(a, b));
  assert.equal(a, 'a\nb\nc');
});

check('500 lines with scattered edits finishes fast', () => {
  const a = Array.from({ length: 500 }, (_, i) => 'line ' + i + ' value = ' + (i * 7) % 13);
  const b = a.map((l, i) => (i % 37 === 0 ? l + ' // edited' : l)).filter((_, i) => i % 53 !== 0);
  b.splice(250, 0, 'inserted A', 'inserted B');
  const t0 = performance.now();
  const d = diffLines(a.join('\n'), b.join('\n'));
  const ms = performance.now() - t0;
  valid(a.join('\n'), b.join('\n'), d);
  assert.equal(count(d, 'same'), lcsLength(a, b));
  assert.ok(ms < 100, '500 lines took ' + ms.toFixed(1) + ' ms');
  console.log('   500 lines:', ms.toFixed(1), 'ms,', count(d, 'add'), 'added,', count(d, 'del'), 'removed');
});

check('2000 lines: few edits, and a full rewrite past the edit cap, both fast and valid', () => {
  const a = Array.from({ length: 2000 }, (_, i) => 'const v' + i + ' = ' + i + ';');
  const b = a.map((l, i) => (i % 100 === 0 ? l.replace(';', ' + 1;') : l));
  let t0 = performance.now();
  let d = diffLines(a.join('\n'), b.join('\n'));
  let ms = performance.now() - t0;
  valid(a.join('\n'), b.join('\n'), d);
  assert.equal(count(d, 'add'), 20);
  assert.ok(ms < 200, 'few edits took ' + ms.toFixed(1) + ' ms');
  console.log('   2000 lines, 20 edits:', ms.toFixed(1), 'ms');
  const c = Array.from({ length: 2000 }, (_, i) => 'let w' + i + ' = ' + -i + ';');
  t0 = performance.now();
  d = diffLines(a.join('\n'), c.join('\n'));
  ms = performance.now() - t0;
  valid(a.join('\n'), c.join('\n'), d);
  assert.equal(count(d, 'del'), 2000);
  assert.equal(count(d, 'add'), 2000);
  assert.ok(ms < 500, 'rewrite took ' + ms.toFixed(1) + ' ms');
  console.log('   2000 lines, full rewrite:', ms.toFixed(1), 'ms');
});

console.log(n + ' checks passed');
