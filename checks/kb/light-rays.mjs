// Keyboard / behaviour checks for LightRays. Returns plain facts.
// The component writes data-state (running | paused | idle | static), data-frames
// (every 10 frames) and data-count (dust motes) on its root.
const sel = (s) => `[data-s="${s}"]`;
const act = (p) => p.evaluate(() => { const a = document.activeElement; return a ? a.tagName.toLowerCase() + '|' + (a.getAttribute('aria-label') || a.textContent || '').trim().slice(0, 40) + '|pressed=' + a.getAttribute('aria-pressed') : 'none'; });
const info = (p, s) => p.evaluate((s) => {
  const r = document.querySelector(`[data-s="${s}"] > div`);
  if (!r) return null;
  const b = r.getBoundingClientRect();
  const count = Number(r.getAttribute('data-count') || 0);
  const layers = [...(r.querySelector(':scope > div[aria-hidden="true"]')?.children || [])];
  return {
    state: r.getAttribute('data-state'),
    frames: Number(r.getAttribute('data-frames') || 0),
    count,
    size: Math.round(b.width) + 'x' + Math.round(b.height),
    perTenK: b.width * b.height ? Math.round((count / ((b.width * b.height) / 10000)) * 100) / 100 : null,
    layersShown: layers.filter((l) => getComputedStyle(l).display !== 'none').length,
    transforms: layers.map((l) => l.style.transform || 'none'),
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
      layersWithTransform: await p.evaluate(() => [...document.querySelectorAll('#cg-test [data-s] > div > div[aria-hidden="true"] > div')].filter((l) => l.style.transform).length),
      pauseButtonsShown: await p.evaluate(() => [...document.querySelectorAll('#cg-test button')].filter((b) => getComputedStyle(b).display !== 'none').length),
    };
  },
  async exercise(p) {
    const b = p.locator(`${sel('dark')} button`);
    await b.click(); await p.waitForTimeout(150); await b.click(); await p.waitForTimeout(150);
    await p.locator(sel('heading')).scrollIntoViewIfNeeded(); await p.waitForTimeout(300);
  },
  async keyboard(p, BASE, fl, SLUG, SHOT) {
    const out = {};
    await p.goto(`${BASE}/t/${fl}/${SLUG}`, { waitUntil: 'load' });
    await p.waitForTimeout(900);
    // 1. Decorative layers are hidden from assistive tech, content is real text
    out.decorative = await p.evaluate(() => {
      const r = document.querySelector('[data-s="dark"] > div');
      return [...r.children].filter((c) => !c.matches('button')).map((c) => c.tagName.toLowerCase() + ':' + (c.getAttribute('aria-hidden') || '-'));
    });
    out.headingText = await p.evaluate(() => document.querySelector('[data-s="dark"] h2')?.textContent);
    out.usesBlurFilter = await p.evaluate(() => [...document.querySelectorAll('#cg-test *')].some((e) => /blur\(/.test(getComputedStyle(e).filter + getComputedStyle(e).backdropFilter)));
    out.usesWebGL = await p.evaluate(() => [...document.querySelectorAll('#cg-test canvas')].some((c) => { try { return !c.getContext('2d'); } catch { return true; } }));
    // 2. Runs by itself on screen: frames advance and the layers sway
    await p.locator(sel('dark')).scrollIntoViewIfNeeded();
    const a = await info(p, 'dark'); await p.waitForTimeout(800); const b = await info(p, 'dark');
    out.running = { state: b?.state, framesAdvanced: (b?.frames ?? 0) - (a?.frames ?? 0), layersMoved: JSON.stringify(a?.transforms) !== JSON.stringify(b?.transforms), layersShown: b?.layersShown };
    await shotOf(p, sel('dark'), { path: `${SHOT}/${fl}-running.jpg`, type: 'jpeg', quality: 70 });
    // 3. Pause with the keyboard: aria-pressed flips; frames, transforms and pixels freeze
    const btn = p.locator(`${sel('dark')} button`);
    await btn.focus(); out.focusOnButton = await act(p);
    await p.keyboard.press('Enter'); await p.waitForTimeout(150);
    const p1 = await info(p, 'dark');
    const shot1 = await shotOf(p, sel('dark'));
    await p.waitForTimeout(800);
    const p2 = await info(p, 'dark');
    const shot2 = await shotOf(p, sel('dark'));
    out.paused = { pressed: p2?.pressed, state: p2?.state, framesWhilePaused: (p2?.frames ?? 0) - (p1?.frames ?? 0), transformsFrozen: JSON.stringify(p1?.transforms) === JSON.stringify(p2?.transforms), pixelsIdentical: shot1 && shot2 ? shot1.equals(shot2) : 'not taken', shotErrors };
    await p.keyboard.press('Space'); await p.waitForTimeout(700);
    const p3 = await info(p, 'dark');
    out.resumed = { pressed: p3?.pressed, state: p3?.state, framesAdvanced: (p3?.frames ?? 0) - (p2?.frames ?? 0) };
    // 4. Reduced motion, switched live: rays still (no transform), loop stopped, button hidden; back again
    await p.emulateMedia({ reducedMotion: 'reduce' }); await p.waitForTimeout(500);
    const r1 = await info(p, 'dark'); await p.waitForTimeout(600); const r2 = await info(p, 'dark');
    out.reducedLive = { state: r2?.state, framesWhileReduced: (r2?.frames ?? 0) - (r1?.frames ?? 0), transforms: r2?.transforms, buttonDisplay: await btn.evaluate((e) => getComputedStyle(e).display), raysVisible: (r2?.layersShown ?? 0) > 0 };
    await shotOf(p, sel('dark'), { path: `${SHOT}/${fl}-reduced.jpg`, type: 'jpeg', quality: 70 });
    await p.emulateMedia({ reducedMotion: 'no-preference' }); await p.waitForTimeout(700);
    out.afterReducedOff = await info(p, 'dark');
    // 5. Motes follow the area; narrow sections drop the third ray layer
    out.countVsArea = { dark: await info(p, 'dark'), small: await info(p, 'small'), empty: await info(p, 'empty') };
    out.rays = await p.evaluate(() => ['dark', 'one', 'heading', 'fifty'].map((s) => s + ':' + document.querySelectorAll(`[data-s="${s}"] > div > div[aria-hidden="true"] > div`).length + ' layers'));
    // 6. Resize and overflow
    const size = p.viewportSize();
    await p.setViewportSize({ width: 390, height: 844 }); await p.waitForTimeout(600);
    await p.locator(sel('dark')).scrollIntoViewIfNeeded(); await p.waitForTimeout(400);
    out.at390 = { dark: await info(p, 'dark'), overflow: await p.evaluate(() => document.documentElement.scrollWidth - window.innerWidth) };
    await shotOf(p, sel('dark'), { path: `${SHOT}/${fl}-390.jpg`, type: 'jpeg', quality: 70 });
    await p.setViewportSize({ width: 320, height: 700 }); await p.waitForTimeout(300);
    out.overflowAt320 = await p.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    if (size) await p.setViewportSize(size);
    await p.waitForTimeout(400);
    await shotOf(p, sel('heading'), { path: `${SHOT}/${fl}-heading.jpg`, type: 'jpeg', quality: 70 });
    // 7. Off screen: the loop stops
    await p.locator(sel('second')).scrollIntoViewIfNeeded(); await p.waitForTimeout(500);
    const o1 = await info(p, 'dark'); await p.waitForTimeout(500); const o2 = await info(p, 'dark');
    out.offscreen = { state: o2?.state, framesAdvanced: (o2?.frames ?? 0) - (o1?.frames ?? 0), second: (await info(p, 'second'))?.state };
    // 8. Other cases
    out.still = await info(p, 'still');
    out.startPaused = await info(p, 'paused');
    out.emptyHasNoText = await p.evaluate(() => document.querySelector('[data-s="empty"] > div').textContent.trim() === '');
    out.grainFilterIds = await p.evaluate(() => [...document.querySelectorAll('#cg-test filter')].map((f) => f.id).length + ' filters, ' + new Set([...document.querySelectorAll('#cg-test filter')].map((f) => f.id)).size + ' unique');
    out.duplicateIds = await p.evaluate(() => { const ids = [...document.querySelectorAll('[id]')].map((e) => e.id); return ids.filter((x, i) => ids.indexOf(x) !== i).length; });
    out.smallTargets = await p.evaluate(() => [...document.querySelectorAll('#cg-test button')].filter((e) => { const r = e.getBoundingClientRect(); return r.width && (r.height < 44 || r.width < 44); }).map((e) => Math.round(e.getBoundingClientRect().width) + 'x' + Math.round(e.getBoundingClientRect().height)));
    return out;
  },
};
