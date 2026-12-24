// Opens every page of the built Next.js app and collects browser errors.
import { chromium } from 'playwright-core';
import fs from 'node:fs';
const [suffix, shots] = process.argv.slice(2);
const slugs = JSON.parse(fs.readFileSync('slugs.json')); const b = await chromium.launch({ channel: 'chrome' }); let bad = 0;
fs.mkdirSync(shots, { recursive: true });
const one = async (s) => {
  const p = await b.newPage({ viewport: { width: 1200, height: 800 } }); const e = [];
  p.on('pageerror', (x) => e.push('page: ' + x.message.slice(0, 200))); p.on('console', (m) => m.type() === 'error' && !/Failed to load resource/.test(m.text()) && e.push('console: ' + m.text().slice(0, 200)));
  try {
    const html = await (await fetch('http://localhost:4300/c/' + s)).text();
    const r = await p.goto('http://localhost:4300/c/' + s, { waitUntil: 'load', timeout: 45000 }); await p.waitForTimeout(1500);
    const i = await p.evaluate(() => { const t = document.querySelector('#t'); return { h: t ? Math.round(t.getBoundingClientRect().height) : -1, over: document.documentElement.scrollWidth - innerWidth, n: t ? t.querySelectorAll('*').length : 0 }; });
    if (r.status() !== 200) e.push('status ' + r.status()); if (i.over > 0) e.push('overflow ' + i.over); if (i.n === 0) e.push('empty'); if (!/id="t"><./.test(html)) e.push('no server html');
    await p.screenshot({ path: `${shots}/${s}${suffix}.jpg`, type: 'jpeg', quality: 55 });
  } catch (x) { e.push('FAIL ' + x.message.slice(0, 160)); }
  if (e.length) { bad++; console.log('RESULT bad' + suffix + ' ' + s + ' ' + JSON.stringify([...new Set(e)])); }
  await p.close();
};
const q = [...slugs]; await Promise.all([1, 2, 3].map(async () => { while (q.length) await one(q.shift()); }));
console.log(`RESULT opened${suffix} ${slugs.length}, with problems ${bad}`); await b.close();
