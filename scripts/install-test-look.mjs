// Opens the built app and reads how the installed components really look.
import { chromium } from 'playwright-core';
const b = await chromium.launch({ channel: 'chrome' });
const p = await b.newPage({ viewport: { width: 1200, height: 900 } });
const errors = [];
p.on('pageerror', (e) => errors.push(e.message));
p.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
await p.goto('http://localhost:4199');
await p.waitForTimeout(2500);
const look = await p.evaluate(() => [...document.querySelectorAll('main > *')].map((r) => {
  const pane = r.matches('[data-m~=pane]') ? r : r.querySelector('[data-m~=pane]');
  const s = pane && getComputedStyle(pane);
  return { is: r.dataset.mech || r.querySelector('[data-mech]')?.dataset.mech, height: Math.round(r.getBoundingClientRect().height), radius: s?.borderRadius, shadow: s?.boxShadow.slice(0, 90), blur: s?.backdropFilter };
}));
for (const l of look) console.log('RESULT look ' + JSON.stringify(l));
console.log('RESULT browser errors ' + JSON.stringify(errors));
await b.close();
if (errors.length) process.exit(1);
