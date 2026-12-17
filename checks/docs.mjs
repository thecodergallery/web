// node docs.mjs <slug> <shotdir>
import chromium from '@sparticuz/chromium';
import { chromium as pw } from 'playwright-core';
const [,, SLUG, SHOT] = process.argv;
const b = await pw.launch({ executablePath: await chromium.executablePath(), args: chromium.args });
const out = {};
for (const js of [false, true]) {
  const ctx = await b.newContext({ viewport: { width: 1440, height: 1000 }, javaScriptEnabled: js });
  const p = await ctx.newPage(); const errs = [];
  p.on('console', m => { if (['error', 'warning'].includes(m.type())) errs.push(m.text().slice(0, 200)); }); p.on('pageerror', e => errs.push(e.message));
  const r = await p.goto(`http://localhost:4173/components/${SLUG}`, { waitUntil: 'load' }); await p.waitForTimeout(1200);
  out[js ? 'js' : 'nojs'] = { status: r.status(), h1: await p.locator('h1').first().textContent(), errs: errs.filter(e => !e.includes('ERR_TUNNEL') && !e.includes('403')), hasInstall: (await p.content()).includes(`${SLUG}`) };
  await p.screenshot({ path: `${SHOT}/docs-page${js ? '' : '-no-js'}.jpg`, type: 'jpeg', quality: 70 });
  await ctx.close();
}
console.log(JSON.stringify(out));
await b.close();
