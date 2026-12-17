// Keyboard / behaviour checks for FlowField. Returns plain facts.
// The component writes data-state (running | paused | idle | static), data-frames
// (every 10 frames) and data-count (particles) on its root.
const sel = (s) => `[data-s="${s}"]`;
const act = (p) => p.evaluate(() => { const a = document.activeElement; return a ? a.tagName.toLowerCase() + '|' + (a.getAttribute('aria-label') || a.textContent || '').trim().slice(0, 40) + '|pressed=' + a.getAttribute('aria-pressed') : 'none'; });
const info = (p, s) => p.evaluate((s) => {
  const r = document.querySelector(`[data-s="${s}"] > div`);
  if (!r) return null;
  const b = r.getBoundingClientRect();
  const count = Number(r.getAttribute('data-count') || 0);
  return {
    state: r.getAttribute('data-state'),
    frames: Number(r.getAttribute('data-frames') || 0),
    count,
    size: Math.round(b.width) + 'x' + Math.round(b.height),
    perTenK: b.width * b.height ? Math.round((count / ((b.width * b.height) / 10000)) * 100) / 100 : null,
    pressed: r.querySelector('button')?.getAttribute('aria-pressed'),
  };
}, s);
const all = (p) => p.evaluate(() => [...document.querySelectorAll('[data-s] > div')].map((r) => r.closest('[data-s]').dataset.s + ':' + r.getAttribute('data-state') + ':' + (r.getAttribute('data-frames') || 0)));

const shotOf = async (p, s, o = {}) => { try { const el = p.locator(s); await el.evaluate((e) => e.scrollIntoView({ block: 'center' })); const b = await el.boundingBox(); return await p.screenshot({ ...o, clip: { x: b.x, y: b.y, width: b.width, height: Math.min(b.height, 2000) }, animations: 'allow', timeout: 45000 }); } catch (e) { shotErrors.push(String(e.message || e).split('\n')[0]); return null; } };
const shotErrors = [];
export default {
  async reduced(p) {
    const a = await all(p);
    await p.waitForTimeout(600);
    const b = await all(p);
    return {
      states: b.map((x) => x.split(':').slice(0, 2).join(':')),
      framesAdvancedWhileReduced: b.filter((x, i) => x !== a[i]).map((x) => x.split(':')[0]),
      pauseButtonsShown: await p.evaluate(() => [...document.querySelectorAll('#cg-test button')].filter((b) => getComputedStyle(b).display !== 'none').length),
    };
  },
  async exercise(p) {
    const box = await p.locator(sel('dark')).boundingBox();
    if (box) for (let i = 0; i <= 8; i++) await p.mouse.move(box.x + (box.width * i) / 8, box.y + box.height / 2, { steps: 3 });
    const b = p.locator(`${sel('dark')} button`);
    await b.click(); await p.waitForTimeout(150); await b.click(); await p.waitForTimeout(150);
  },
  async keyboard(p, BASE, fl, SLUG, SHOT) {
    const out = {};
    await p.goto(`${BASE}/t/${fl}/${SLUG}`, { waitUntil: 'load' });
    await p.waitForTimeout(900);
    // 1. Canvas is decorative, content is real text
    out.canvases = await p.evaluate(() => { const c = [...document.querySelectorAll('#cg-test canvas')]; return { total: c.length, ariaHidden: c.filter((x) => x.getAttribute('aria-hidden') === 'true').length }; });
    out.headingText = await p.evaluate(() => document.querySelector('[data-s="dark"] h2')?.textContent);
    // 2. Runs by itself on screen
    await p.locator(sel('dark')).scrollIntoViewIfNeeded();
    const a = await info(p, 'dark'); await p.waitForTimeout(700); const b = await info(p, 'dark');
    out.running = { state: b?.state, framesAdvanced: (b?.frames ?? 0) - (a?.frames ?? 0) };
    await shotOf(p, sel('dark'), { path: `${SHOT}/${fl}-running.jpg`, type: 'jpeg', quality: 70 });
    // 3. Pause with the keyboard: aria-pressed flips and motion stops (frames + pixels)
    const btn = p.locator(`${sel('dark')} button`);
    await btn.focus(); out.focusOnButton = await act(p);
    await p.keyboard.press('Enter'); await p.waitForTimeout(150);
    const p1 = await info(p, 'dark');
    const shot1 = await shotOf(p, sel('dark'));
    await p.waitForTimeout(700);
    const p2 = await info(p, 'dark');
    const shot2 = await shotOf(p, sel('dark'));
    out.paused = { pressed: p2?.pressed, state: p2?.state, framesWhilePaused: (p2?.frames ?? 0) - (p1?.frames ?? 0), pixelsIdentical: shot1 && shot2 ? shot1.equals(shot2) : 'not taken', shotErrors, focus: await act(p) };
    await shotOf(p, sel('dark'), { path: `${SHOT}/${fl}-paused.jpg`, type: 'jpeg', quality: 70 });
    await p.keyboard.press('Space'); await p.waitForTimeout(700);
    const p3 = await info(p, 'dark');
    out.resumed = { pressed: p3?.pressed, state: p3?.state, framesAdvanced: (p3?.frames ?? 0) - (p2?.frames ?? 0) };
    // 4. Reduced motion, switched live: still frame, no loop, pause button hidden; back again
    await p.emulateMedia({ reducedMotion: 'reduce' }); await p.waitForTimeout(500);
    const r1 = await info(p, 'dark'); await p.waitForTimeout(600); const r2 = await info(p, 'dark');
    out.reducedLive = {
      state: r2?.state,
      framesWhileReduced: (r2?.frames ?? 0) - (r1?.frames ?? 0),
      buttonDisplay: await btn.evaluate((e) => getComputedStyle(e).display),
      canvasHasPixels: await p.evaluate(() => { const c = document.querySelector('[data-s="dark"] canvas'); const d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data; let n = 0; for (let i = 3; i < d.length; i += 4 * 97) if (d[i] > 8) n++; return n; }),
    };
    await shotOf(p, sel('dark'), { path: `${SHOT}/${fl}-reduced.jpg`, type: 'jpeg', quality: 70 });
    await p.emulateMedia({ reducedMotion: 'no-preference' }); await p.waitForTimeout(700);
    out.afterReducedOff = await info(p, 'dark');
    // 5. Particle count follows the area (per 10,000 px²; defaults 16, tall uses 24)
    out.countVsArea = { dark: await info(p, 'dark'), small: await info(p, 'small'), tall: await info(p, 'tall') };
    // 6. Resize: count recalculates, keeps running, no horizontal overflow
    const size = p.viewportSize();
    await p.setViewportSize({ width: 390, height: 844 }); await p.waitForTimeout(600);
    await p.locator(sel('dark')).scrollIntoViewIfNeeded(); await p.waitForTimeout(400);
    out.at390 = { dark: await info(p, 'dark'), overflow: await p.evaluate(() => document.documentElement.scrollWidth - window.innerWidth) };
    await shotOf(p, sel('dark'), { path: `${SHOT}/${fl}-390.jpg`, type: 'jpeg', quality: 70 });
    await p.setViewportSize({ width: 320, height: 700 }); await p.waitForTimeout(300);
    out.overflowAt320 = await p.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    if (size) await p.setViewportSize(size);
    await p.waitForTimeout(400);
    // 7. Off screen: the loop stops
    await p.locator(sel('second')).scrollIntoViewIfNeeded(); await p.waitForTimeout(500);
    const o1 = await info(p, 'dark'); await p.waitForTimeout(500); const o2 = await info(p, 'dark');
    out.offscreen = { state: o2?.state, framesAdvanced: (o2?.frames ?? 0) - (o1?.frames ?? 0), second: (await info(p, 'second'))?.state };
    // 8. Other cases
    out.still = await info(p, 'still');
    out.startPaused = await info(p, 'paused');
    out.emptyHasNoText = await p.evaluate(() => document.querySelector('[data-s="empty"] > div').textContent.trim() === '');
    out.duplicateIds = await p.evaluate(() => { const ids = [...document.querySelectorAll('[id]')].map((e) => e.id); return ids.filter((x, i) => ids.indexOf(x) !== i).length; });
    out.smallTargets = await p.evaluate(() => [...document.querySelectorAll('#cg-test button')].filter((e) => { const r = e.getBoundingClientRect(); return r.width && (r.height < 44 || r.width < 44); }).map((e) => Math.round(e.getBoundingClientRect().width) + 'x' + Math.round(e.getBoundingClientRect().height)));
    out.tabStops = await p.evaluate(() => [...document.querySelectorAll('#cg-test button, #cg-test a, #cg-test [tabindex]')].length);
    return out;
  },
};
