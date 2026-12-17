// Keyboard / behaviour checks for UsagePricing. Returns plain facts.
const sel = (s) => `[data-s="${s}"]`;
const ranges = (s) => `${sel(s)} input[type="range"]`;
const act = (p) => p.evaluate(() => { const a = document.activeElement; return a ? a.tagName.toLowerCase() + (a.type ? '[' + a.type + ']' : '') + '|' + (a.labels?.[0]?.textContent || a.textContent || '').trim().slice(0, 40) : 'none'; });
const state = (p, s) => p.evaluate((s) => {
  const root = document.querySelector(`[data-s="${s}"] section`);
  if (!root) return null;
  const q = (c) => root.querySelector(c);
  const num = [...root.querySelectorAll('p')].find((x) => /monthly estimate/i.test(x.textContent || ''))?.nextElementSibling;
  return {
    sliders: [...root.querySelectorAll('input[type="range"]')].map((i) => ({ label: i.labels?.[0]?.textContent?.trim() ?? null, value: i.value, valuetext: i.getAttribute('aria-valuetext'), output: root.querySelector(`output[for="${CSS.escape(i.id)}"]`)?.textContent ?? null })),
    figure: num ? num.textContent.replace(/\s+/g, ' ').trim() : null,
    recommended: [...root.querySelectorAll('li')].filter((li) => /Best fit/.test(li.textContent || '')).map((li) => li.textContent.replace(/\s+/g, ' ').trim().slice(0, 60)),
    plans: [...root.querySelectorAll('ul li')].map((li) => li.textContent.replace(/\s+/g, ' ').trim().slice(0, 70)),
    live: q('[role="status"]')?.textContent ?? '',
    cta: [...root.querySelectorAll('a, button')].map((b) => b.textContent.trim()).find(Boolean) ?? null,
  };
}, s);
const anims = (p, s) => p.evaluate((s) => [...document.querySelectorAll(`[data-s="${s}"] section span`)].reduce((n, e) => n + e.getAnimations().length, 0), s);

export default {
  async reduced(p) {
    await p.locator(ranges('dark')).first().focus();
    await p.keyboard.press('ArrowRight');
    await p.waitForTimeout(30);
    const running = await anims(p, 'dark');
    const moving = await p.evaluate(() => [...document.querySelectorAll('[data-s="dark"] *')].filter((e) => { const cs = getComputedStyle(e); return parseFloat(cs.transitionDuration) > 0 || (cs.animationName !== 'none' && parseFloat(cs.animationDuration) > 0); }).length);
    await p.keyboard.press('ArrowLeft');
    return { figureAnimationsAfterChange: running, elementsStillAnimating: moving };
  },
  async exercise(p) {
    const r = p.locator('[data-s="dark"] input[type="range"]');
    const count = await r.count();
    for (let i = 0; i < count; i++) {
      await r.nth(i).focus();
      for (const k of ['ArrowRight', 'ArrowRight', 'End', 'Home', 'PageUp']) { await p.keyboard.press(k); await p.waitForTimeout(40); }
    }
    const box = await r.first().boundingBox();
    if (box) { await p.mouse.move(box.x + 10, box.y + box.height / 2); await p.mouse.down(); await p.mouse.move(box.x + box.width * 0.7, box.y + box.height / 2, { steps: 8 }); await p.mouse.up(); }
    await p.waitForTimeout(900);
  },
  async keyboard(p, BASE, fl, SLUG, SHOT) {
    const out = {};
    await p.goto(`${BASE}/t/${fl}/${SLUG}`, { waitUntil: 'load' });
    await p.waitForTimeout(400);
    // 0. Server HTML: native ranges, figure and plan list already rendered, same text after hydration
    const html = await (await p.request.get(`${BASE}/t/${fl}/${SLUG}`)).text();
    out.ssrRanges = (html.match(/type="range"/g) || []).length;
    out.ssrHasDollar49 = html.includes('>49<');
    out.initial = await state(p, 'dark');
    out.rangesHaveLabels = await p.evaluate(() => [...document.querySelectorAll('#cg-test input[type="range"]')].every((i) => i.labels && i.labels.length === 1 && i.labels[0].textContent.trim().length > 0));
    out.outputsLinked = await p.evaluate(() => [...document.querySelectorAll('#cg-test output')].every((o) => o.htmlFor.length > 0 && o.getAttribute('aria-live') === 'off'));
    // 1. Tab order: first focus lands on the first slider, then each slider, then the plan button
    await p.locator(sel('dark')).evaluate((s) => s.querySelector('h2')?.setAttribute('tabindex', '-1'));
    await p.locator(`${sel('dark')} h2`).focus();
    const order = [];
    for (let i = 0; i < 5; i++) { await p.keyboard.press('Tab'); order.push(await act(p)); }
    out.tabOrder = order;
    // 2. Arrow keys on the seats slider move the value, output, valuetext, price and plan
    await p.locator(ranges('dark')).first().focus();
    await p.keyboard.press('ArrowRight'); await p.keyboard.press('ArrowRight');
    await p.waitForTimeout(60);
    out.figureAnimationsRunning = await anims(p, 'dark');
    out.after2Right = await state(p, 'dark');
    out.liveImmediately = out.after2Right.live;
    await p.waitForTimeout(900);
    out.liveAfterPause = (await state(p, 'dark')).live;
    out.liveAttrs = await p.evaluate(() => { const s = document.querySelector('[data-s="dark"] [role="status"]'); return s.getAttribute('aria-live') + '/' + s.getAttribute('aria-atomic'); });
    // 3. Switch point: more seats than Team allows -> Scale recommended; Home -> back
    await p.keyboard.press('End');
    await p.waitForTimeout(500);
    out.atMaxSeats = await state(p, 'dark');
    await p.locator(sel('dark')).screenshot({ path: `${SHOT}/${fl}-max-seats.jpg`, type: 'jpeg', quality: 70 });
    await p.keyboard.press('Home');
    out.atMinSeats = (await state(p, 'dark')).sliders[0];
    // 4. Stops slider: one key = one stop
    const calls = p.locator(ranges('dark')).nth(1);
    await calls.focus();
    await p.keyboard.press('ArrowRight');
    out.callsOneStep = (await state(p, 'dark')).sliders[1];
    await p.keyboard.press('End');
    out.callsEnd = await state(p, 'dark');
    // 5. Pointer drag on a light-theme slider
    const box = await p.locator(ranges('light')).first().boundingBox();
    await p.mouse.move(box.x + 8, box.y + box.height / 2); await p.mouse.down();
    await p.mouse.move(box.x + box.width * 0.6, box.y + box.height / 2, { steps: 6 }); await p.mouse.up();
    out.lightAfterDrag = (await state(p, 'light')).sliders[0];
    out.touchAction = await p.evaluate(() => getComputedStyle(document.querySelector('[data-s="dark"] input[type="range"]')).touchAction);
    // 6. Edge cases and second instance independence
    out.one = await state(p, 'one');
    out.four = await state(p, 'four');
    out.custom = await state(p, 'custom');
    out.nofit = await state(p, 'nofit');
    out.empty = await state(p, 'empty');
    out.dark2Untouched = (await state(p, 'dark2')).sliders.map((s) => s.value);
    // 7. Sizes, ids, overflow
    out.smallTargets = await p.evaluate(() => [...document.querySelectorAll('#cg-test input, #cg-test a, #cg-test button')].filter((e) => { const r = e.getBoundingClientRect(); return r.width && r.height < 44; }).map((e) => (e.textContent || e.id).trim().slice(0, 20) + ':' + Math.round(e.getBoundingClientRect().height)).slice(0, 8));
    out.duplicateIds = await p.evaluate(() => { const ids = [...document.querySelectorAll('[id]')].map((e) => e.id); return ids.filter((x, i) => ids.indexOf(x) !== i).length; });
    const size = p.viewportSize();
    for (const w of [320, 390, 768]) {
      await p.setViewportSize({ width: w, height: 900 }); await p.waitForTimeout(300);
      out['overflowAt' + w] = await p.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    }
    await p.setViewportSize({ width: 390, height: 900 }); await p.waitForTimeout(200);
    await p.locator(sel('four')).screenshot({ path: `${SHOT}/${fl}-four-390.jpg`, type: 'jpeg', quality: 70 });
    if (size) await p.setViewportSize(size);
    return out;
  },
};
