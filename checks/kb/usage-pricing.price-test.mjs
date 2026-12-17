// node usage-pricing.price-test.mjs
// Tests the pure price maths of UsagePricing. Bundles the generated JS file with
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
const src = path.join(WEB, 'src/registry/components/UsagePricing.jsx');
const out = path.join(fs.mkdtempSync(path.join(os.tmpdir(), 'upr-')), 'priceFor.mjs');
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

const starter = { id: 'starter', name: 'Starter', base: 0, included: { seats: 1, calls: 10_000 }, rates: { calls: { per: 1000, price: 1 } }, limits: { seats: 1, calls: 250_000 } };
const team = { id: 'team', name: 'Team', base: 29, included: { seats: 3, calls: 100_000 }, rates: { seats: { price: 10 }, calls: { per: 1000, tiers: [{ upTo: 400_000, price: 0.6 }, { price: 0.4 }] } }, limits: { seats: 25 } };
const scale = { id: 'scale', name: 'Scale', base: 199, included: { seats: 10, calls: 1_000_000 }, rates: { seats: { price: 8 }, calls: { per: 1000, tiers: [{ upTo: 4_000_000, price: 0.3 }, { price: 0.2 }] } } };
const ent = { id: 'ent', name: 'Enterprise', base: 0, custom: true };
const PLANS = [starter, team, scale, ent];
const q = (r, id) => r.quotes.find((x) => x.id === id);
const totals = (r) => Object.fromEntries(r.quotes.map((x) => [x.id, x.total]));
let n = 0;
const check = (name, fn) => { fn(); n++; console.log('ok', n, name); };

check('zero usage: base prices, cheapest plan recommended', () => {
  const r = priceFor({ seats: 0, calls: 0 }, PLANS);
  assert.deepEqual(totals(r), { starter: 0, team: 29, scale: 199, ent: null });
  assert.equal(r.recommended, 'starter');
  assert.ok(q(r, 'team').lines.every((l) => l.amount === 0 && l.billable === 0));
});

check('empty usage object and empty plan list', () => {
  assert.equal(priceFor({}, PLANS).recommended, 'starter');
  assert.deepEqual(priceFor({ seats: 5 }, []), { quotes: [], recommended: null });
});

check('negative and NaN usage count as zero', () => {
  assert.deepEqual(totals(priceFor({ seats: -4, calls: Number.NaN }, PLANS)), totals(priceFor({}, PLANS)));
});

check('overage on a flat rate', () => {
  const r = priceFor({ seats: 1, calls: 60_000 }, PLANS);
  assert.equal(q(r, 'starter').total, 50);
  assert.equal(q(r, 'team').total, 29);
  assert.equal(r.recommended, 'team');
});

check('recommended plan switch point (tie keeps the earlier plan)', () => {
  assert.equal(priceFor({ seats: 1, calls: 38_990 }, PLANS).recommended, 'starter');
  const tie = priceFor({ seats: 1, calls: 39_000 }, PLANS);
  assert.equal(q(tie, 'starter').total, 29);
  assert.equal(tie.recommended, 'starter');
  assert.equal(priceFor({ seats: 1, calls: 39_001 }, PLANS).recommended, 'starter', 'a tenth of a cent rounds away');
  assert.equal(priceFor({ seats: 1, calls: 39_010 }, PLANS).recommended, 'team');
});

check('graduated tiers', () => {
  const r = priceFor({ seats: 3, calls: 600_000 }, PLANS);
  // 400K at 0.60/1K = 240, then 100K at 0.40/1K = 40, plus 29 base
  assert.equal(q(r, 'team').total, 309);
  assert.deepEqual(q(r, 'team').lines.find((l) => l.meter === 'calls'), { meter: 'calls', used: 600_000, included: 100_000, billable: 500_000, amount: 280 });
  assert.equal(r.recommended, 'scale');
});

check('bounded tiers that run out keep the last price', () => {
  const p = [{ id: 'x', name: 'X', base: 0, rates: { u: { tiers: [{ upTo: 100, price: 1 }, { upTo: 200, price: 0.5 }] } } }];
  assert.equal(priceFor({ u: 300 }, p).quotes[0].total, 200);
});

check('usage limits exclude a plan', () => {
  const r = priceFor({ seats: 30, calls: 0 }, PLANS);
  assert.equal(q(r, 'team').fits, false);
  assert.deepEqual(q(r, 'team').over, ['seats']);
  assert.deepEqual(q(r, 'starter').over, ['seats']);
  assert.equal(q(r, 'scale').total, 199 + 20 * 8);
  assert.equal(r.recommended, 'scale');
});

check('spend cap (maxPrice)', () => {
  const capped = { id: 'capped', name: 'Capped', base: 10, rates: { calls: { per: 1000, price: 2 } }, maxPrice: 50 };
  const r = priceFor({ calls: 100_000 }, [capped]);
  assert.equal(r.quotes[0].subtotal, 210);
  assert.equal(r.quotes[0].total, 50);
  assert.equal(r.quotes[0].capped, true);
  const under = priceFor({ calls: 10_000 }, [capped]);
  assert.equal(under.quotes[0].total, 30);
  assert.equal(under.quotes[0].capped, false);
});

check('custom plan only when no priced plan fits', () => {
  assert.equal(priceFor({ seats: 5 }, [starter, ent]).recommended, 'ent');
  assert.equal(priceFor({ seats: 1 }, [starter, ent]).recommended, 'starter');
  assert.equal(priceFor({ seats: 5 }, [starter]).recommended, null);
});

check('money is summed in cents', () => {
  const p = [{ id: 'c', name: 'C', base: 0.1, rates: { u: { per: 1000, price: 1 }, v: { price: 0.2 } } }];
  const r = priceFor({ u: 1234, v: 1 }, p);
  assert.equal(r.quotes[0].total, 1.53); // 0.10 + 1.23 + 0.20, no float drift
});

check('deterministic and does not mutate its input', () => {
  const usage = { seats: 12, calls: 2_000_000 };
  const before = JSON.stringify([usage, PLANS]);
  assert.deepEqual(priceFor(usage, PLANS), priceFor(usage, PLANS));
  assert.equal(JSON.stringify([usage, PLANS]), before);
});

fs.rmSync(path.dirname(out), { recursive: true, force: true });
console.log(`all ${n} price tests passed`);
