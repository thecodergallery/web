// node gates.mjs <base> <slug> <shotdir> <out.json>
import chromium from '@sparticuz/chromium';
import { chromium as pw } from 'playwright-core';
import fs from 'node:fs';

async function genericExercise(p) {
  const secs = await p.locator('#cg-test section').all();
  for (const sec of secs) {
    await sec.scrollIntoViewIfNeeded().catch(() => {});
    const b = await sec.boundingBox().catch(() => null);
    if (b) {
      await p.mouse.move(b.x + 10, b.y + Math.min(b.height / 2, 300));
      await p.mouse.move(b.x + b.width - 10, b.y + Math.min(b.height / 2, 300), { steps: 8 });
      await p.mouse.down(); await p.mouse.move(b.x + b.width / 2, b.y + Math.min(b.height / 3, 200), { steps: 4 }); await p.mouse.up();
    }
    const f = sec.locator('button, input, [tabindex="0"], [role="slider"]').first();
    if (await f.count()) { await f.focus().catch(() => {}); for (const k of ['ArrowRight', 'ArrowDown', 'Tab', 'Escape']) { await p.keyboard.press(k).catch(() => {}); await p.waitForTimeout(40); } }
  }
  await p.waitForTimeout(400);
}
async function runExercise(p, kb, F) {
  p.setDefaultTimeout(4000);
  await p.evaluate(() => { if (!window.__navGuard) { window.__navGuard = 1; document.addEventListener('click', (e) => { if (e.target instanceof Element && e.target.closest('a[href]')) e.preventDefault(); }, true); } });
  try { if (kb?.exercise) await kb.exercise(p); } catch (e) { F.exerciseError = e.message.split('\n')[0].slice(0, 160); }
  try { await genericExercise(p); F.genericExercise = true; } catch (e) { F.genericError = e.message.slice(0, 160); }
  p.setDefaultTimeout(30000);
}
const [,, BASE, SLUG, SHOT, OUT] = process.argv;
const FL = ['js-css', 'ts-css', 'js-tw', 'ts-tw'];
const WIDTHS = [320, 390, 640, 768, 1440];
fs.mkdirSync(SHOT, { recursive: true });
const axeSrc = fs.readFileSync(new URL('./node_modules/axe-core/axe.min.js', import.meta.url), 'utf8');
let kb = null; try { kb = (await import(`/home/claude/tools/kb/${SLUG}.mjs`)).default; } catch (e) { if (!String(e).includes('Cannot find')) throw e; }
const b = await pw.launch({ executablePath: await chromium.executablePath(), args: [...chromium.args, '--disable-accelerated-2d-canvas', '--disable-gpu'], headless: true });
const R = { slug: SLUG, flavours: {} };
const LEAK = () => {
  const w = window; w.__cg = { l: 0, raf: 0, iv: new Set(), ro: 0, io: 0, mo: 0 };
  for (const t of [EventTarget.prototype]) {
    const a = t.addEventListener, r = t.removeEventListener; const keys = new WeakMap();
    t.addEventListener = function (ty, fn, o) { if ((this === w || this === document) && fn) { let s = keys.get(this) || new Set(); keys.set(this, s); const k = ty + '|' + !!(o === true || o?.capture); const id = fn; if (!s.has(k + id)) { s.add(k + id); } w.__cg.l++; } return a.call(this, ty, fn, o); };
    t.removeEventListener = function (ty, fn, o) { if ((this === w || this === document) && fn) w.__cg.l--; return r.call(this, ty, fn, o); };
  }
  const raf = w.requestAnimationFrame; w.requestAnimationFrame = (f) => { w.__cg.raf++; return raf.call(w, f); };
  const si = w.setInterval, ci = w.clearInterval; w.setInterval = (...a) => { const id = si.apply(w, a); w.__cg.iv.add(id); return id; }; w.clearInterval = (id) => { w.__cg.iv.delete(id); return ci.call(w, id); };
  for (const [n, k] of [['ResizeObserver', 'ro'], ['IntersectionObserver', 'io'], ['MutationObserver', 'mo']]) {
    const O = w[n]; if (!O) continue;
    w[n] = class extends O { constructor(c, o) { super(c, o); this.__on = false; } observe(...a) { if (!this.__on && !String(new Error().stack).includes('InjectedScript')) { this.__on = true; w.__cg[k]++; } return super.observe(...a); } disconnect() { if (this.__on) { this.__on = false; w.__cg[k]--; } return super.disconnect(); } };
  }
};
for (const fl of FL) {
  const F = R.flavours[fl] = { errors: [], overflow: {}, axe: null, leak: null, reducedMotion: null, forcedColors: null, kb: null, shots: [] };
  const watch = (p) => { p.on('console', m => { if (['error', 'warning'].includes(m.type())) F.errors.push(m.type() + ': ' + m.text().slice(0, 300)); }); p.on('pageerror', e => F.errors.push('pageerror: ' + e.message.slice(0, 300))); };
  for (const w of WIDTHS) {
    const ctx = await b.newContext({ viewport: { width: w, height: 900 }, hasTouch: w < 768, isMobile: w < 768 && w !== 640 });
    for (const r of [`/m/${fl}/${SLUG}`, `/t/${fl}/${SLUG}`]) {
      const p = await ctx.newPage(); watch(p);
      await p.goto(BASE + r, { waitUntil: 'load' }); await p.waitForTimeout(900);
      F.overflow[r + '@' + w] = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth);
      if (r.startsWith('/t') && (fl.endsWith('css') ? fl === 'ts-css' : fl === 'ts-tw') && w !== 640) {
        const f = `${SHOT}/${fl}-${w}.jpg`; try { await p.screenshot({ path: f, fullPage: true, type: 'jpeg', quality: 70 }); F.shots.push(f); } catch (e) { (F.shotErrors ||= []).push(f.split('/').pop() + ': ' + e.message.split('\n')[0]); }
      }
      await p.close();
    }
    await ctx.close();
  }
  // axe, reduced motion, forced colors at 1440
  {
    const ctx = await b.newContext({ viewport: { width: 1440, height: 900 } }); const p = await ctx.newPage(); watch(p);
    await p.goto(`${BASE}/t/${fl}/${SLUG}`, { waitUntil: 'load' }); await p.waitForTimeout(900);
    await p.addScriptTag({ content: axeSrc });
    F.axe = await p.evaluate(async () => { const r = await window.axe.run(document); return { violations: r.violations.map(v => ({ id: v.id, impact: v.impact, n: v.nodes.length, help: v.help, t: v.nodes.slice(0, 3).map(n => n.target.join(' ') + ' :: ' + (n.failureSummary || '').slice(0, 200)) })), incomplete: r.incomplete.map(v => ({ id: v.id, n: v.nodes.length })) }; });
    await p.emulateMedia({ reducedMotion: 'reduce' }); await p.waitForTimeout(400);
    F.reducedMotion = { errorsAfter: F.errors.length };
    if (kb?.reduced) F.reducedMotion.check = await kb.reduced(p);
    await p.emulateMedia({ reducedMotion: 'no-preference', forcedColors: 'active' }); await p.waitForTimeout(300);
    if (fl === 'ts-css' || fl === 'ts-tw') { const f = `${SHOT}/${fl}-forced-colors.jpg`; try { await p.screenshot({ path: f, fullPage: true, type: 'jpeg', quality: 60 }); F.shots.push(f); } catch (e) { (F.shotErrors ||= []).push(f.split('/').pop() + ': ' + e.message.split('\n')[0]); } }
    F.forcedColors = 'screenshot taken';
    await ctx.close();
  }
  // keyboard and component checks
  if (kb?.keyboard) { const ctx = await b.newContext({ viewport: { width: 1440, height: 900 } }); const p = await ctx.newPage(); watch(p); try { F.kb = await kb.keyboard(p, BASE, fl, SLUG, SHOT); } catch (e) { F.kb = { error: e.message.slice(0, 400) }; } await ctx.close(); }
  // unmount leak test
  {
    const ctx = await b.newContext({ viewport: { width: 1024, height: 800 } }); await ctx.addInitScript(LEAK); const p = await ctx.newPage(); watch(p);
    await p.goto(`${BASE}/u/${fl}/${SLUG}`, { waitUntil: 'load' }); await p.waitForTimeout(800);
    await runExercise(p, kb, F);
    const snap = () => p.evaluate(() => ({ l: __cg.l, iv: __cg.iv.size, ro: __cg.ro, io: __cg.io, mo: __cg.mo }));
    const mounted = await snap();
    await p.click('#cg-toggle'); await p.waitForTimeout(500); const u1 = await snap();
    for (let i = 0; i < 3; i++) { await p.click('#cg-toggle'); await p.waitForTimeout(300); await runExercise(p, kb, F); await p.click('#cg-toggle'); await p.waitForTimeout(300); }
    const u4 = await snap();
    const r0 = await p.evaluate(() => __cg.raf); await p.waitForTimeout(1000); const r1 = await p.evaluate(() => __cg.raf);
    F.leak = { mounted, afterUnmount1: u1, afterUnmount4: u4, rafCallsIn1sAfterUnmount: r1 - r0, ok: JSON.stringify(u1) === JSON.stringify(u4) && u4.iv === 0 && u4.ro === 0 && u4.io === 0 && u4.mo === 0 && r1 - r0 === 0 };
    await ctx.close();
  }
}
await b.close();
fs.writeFileSync(OUT, JSON.stringify(R, null, 1));
for (const [fl, F] of Object.entries(R.flavours)) {
  const of = Object.entries(F.overflow).filter(([, v]) => v > 0);
  console.log(`${fl}: errors ${F.errors.length}, overflow ${of.length ? JSON.stringify(of) : 'none'}, axe ${F.axe.violations.map(v => v.id + '(' + v.n + ')').join(',') || 'none'}, leak ${F.leak.ok ? 'ok' : JSON.stringify(F.leak)}, kb ${JSON.stringify(F.kb)?.slice(0, 600)}, rm ${JSON.stringify(F.reducedMotion)}`);
  if (F.errors.length) console.log('  ', [...new Set(F.errors)].slice(0, 5).join('\n   '));
}
