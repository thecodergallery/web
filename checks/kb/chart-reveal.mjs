// Keyboard / behaviour checks for ChartReveal. Returns plain facts.
const sel = (s) => `[data-s="${s}"]`;
const slider = (s) => `${sel(s)} [role="slider"]`;
const act = (p) => p.evaluate(() => { const a = document.activeElement; return a ? (a.getAttribute('role') || a.tagName.toLowerCase()) + '|' + (a.getAttribute('aria-label') || '').slice(0, 50) : 'none'; });
const sl = (p, s) => p.evaluate((s) => {
  const e = document.querySelector(`[data-s="${s}"] [role="slider"]`);
  if (!e) return null;
  const tip = e.querySelector('[aria-hidden="true"]:not(svg)');
  return { now: e.getAttribute('aria-valuenow'), max: e.getAttribute('aria-valuemax'), text: e.getAttribute('aria-valuetext'), scrub: e.hasAttribute('data-scrub'), tip: tip ? tip.textContent.trim() : '' };
}, s);
const live = (p, s) => p.evaluate((s) => document.querySelector(`[data-s="${s}"] [role="status"]`)?.textContent || '', s);
const anim = (p, s) => p.evaluate((s) => {
  const root = document.querySelector(`[data-s="${s}"] figure`);
  const wipe = root?.querySelector('clipPath rect');
  const bar = root?.querySelector('svg rect[data-k]');
  return { attr: root?.getAttribute('data-anim') ?? null, wipe: wipe ? getComputedStyle(wipe).transform : null, bar: bar ? getComputedStyle(bar).transform : null };
}, s);

export default {
  async reduced(p) {
    return p.evaluate(() => {
      const roots = [...document.querySelectorAll('#cg-test figure')];
      const all = [...document.querySelectorAll('[data-s="dark"] *')];
      const moving = all.filter((e) => { const cs = getComputedStyle(e); return parseFloat(cs.transitionDuration) > 0 || (cs.animationName !== 'none' && parseFloat(cs.animationDuration) > 0); }).length;
      const hidden = roots.filter((r) => { const w = r.querySelector('clipPath rect'); return w && getComputedStyle(w).transform !== 'none' && !/matrix\(1, 0, 0, 1/.test(getComputedStyle(w).transform); }).length;
      return { elementsStillAnimating: moving, chartsArmed: roots.filter((r) => r.hasAttribute('data-anim')).length, chartsHidden: hidden };
    });
  },
  async exercise(p) {
    await p.locator(slider('dark')).focus();
    for (const k of ['Home', 'ArrowRight', 'PageUp', 'End', 'ArrowLeft']) { await p.keyboard.press(k); await p.waitForTimeout(60); }
    const box = await p.locator(slider('bars')).boundingBox();
    if (box) { await p.mouse.move(box.x + box.width * 0.2, box.y + box.height / 2); await p.mouse.move(box.x + box.width * 0.8, box.y + box.height / 2, { steps: 6 }); }
    await p.waitForTimeout(400);
  },
  async keyboard(p, BASE, fl, SLUG, SHOT) {
    const out = {};
    await p.goto(`${BASE}/t/${fl}/${SLUG}`, { waitUntil: 'load' });
    await p.waitForTimeout(400);
    // 0. Server output: finished chart in the HTML, SVG hidden from AT, data table present
    const html = await (await p.request.get(`${BASE}/t/${fl}/${SLUG}`)).text();
    out.ssrHasPaths = (html.match(/<path/g) || []).length;
    out.ssrHasTable = /<table/.test(html) && /<caption>/.test(html);
    out.ssrArmed = /data-anim=/.test(html);
    out.svgAriaHidden = await p.evaluate(() => [...document.querySelectorAll('[data-s="dark"] figure svg')].every((s) => s.getAttribute('aria-hidden') === 'true'));
    out.table = await p.evaluate(() => {
      const t = document.querySelector('[data-s="dark"] table');
      const r = t.getBoundingClientRect();
      return { caption: t.caption?.textContent, colHeaders: [...t.querySelectorAll('th[scope="col"]')].map((x) => x.textContent), rowHeaders: t.querySelectorAll('th[scope="row"]').length, firstRow: [...t.querySelectorAll('tbody tr:first-child > *')].map((x) => x.textContent), visuallyHidden: r.width <= 1 && r.height <= 1 };
    });
    out.legend = await p.evaluate(() => [...document.querySelectorAll('[data-s="dark"] ul[aria-label="Legend"] li')].map((li) => li.textContent.trim() + (li.querySelector('line[stroke-dasharray]') ? ' (dashed)' : '') + (li.querySelector('svg rect, svg path, svg circle') ? ' +marker' : '')));
    out.sampleNote = await p.evaluate(() => document.querySelector('[data-s="dark"] figcaption')?.textContent);
    // 1. Draw-in: chart in view plays, chart below the fold stays armed until scrolled to
    await p.waitForTimeout(1800);
    out.animInView = await anim(p, 'dark');
    out.animBelowBefore = await anim(p, 'second');
    await p.locator(sel('second')).scrollIntoViewIfNeeded();
    await p.waitForTimeout(150);
    out.animBelowStarted = await anim(p, 'second');
    await p.waitForTimeout(1500);
    out.animBelowDone = await anim(p, 'second');
    await p.evaluate(() => window.scrollTo(0, 0));
    await p.waitForTimeout(200);
    // 2. Keyboard scrubbing
    out.initial = await sl(p, 'dark');
    await p.locator(slider('dark')).focus();
    out.focus = await act(p);
    await p.keyboard.press('Home'); out.home = await sl(p, 'dark');
    await p.keyboard.press('ArrowRight'); await p.keyboard.press('ArrowRight'); out.right2 = await sl(p, 'dark');
    await p.keyboard.press('ArrowLeft'); out.left = await sl(p, 'dark');
    out.liveImmediately = await live(p, 'dark');
    await p.waitForTimeout(500);
    out.liveAfterPause = await live(p, 'dark');
    out.liveAttrs = await p.evaluate(() => { const s = document.querySelector('[data-s="dark"] [role="status"]'); return s.getAttribute('aria-live') + '/' + s.getAttribute('aria-atomic'); });
    await p.keyboard.press('End'); out.end = await sl(p, 'dark');
    await p.locator(sel('dark')).screenshot({ path: `${SHOT}/${fl}-scrub.jpg`, type: 'jpeg', quality: 70 });
    await p.locator(slider('fifty')).focus();
    await p.keyboard.press('Home'); await p.keyboard.press('PageUp'); out.fiftyPageUp = (await sl(p, 'fifty')).now;
    await p.keyboard.press('PageUp'); await p.keyboard.press('PageDown'); await p.keyboard.press('PageDown'); out.fiftyPageDownBack = (await sl(p, 'fifty')).now;
    await p.keyboard.press('PageDown'); out.fiftyClampLow = (await sl(p, 'fifty')).now;
    await p.keyboard.press('End'); await p.keyboard.press('ArrowRight'); out.fiftyClampHigh = (await sl(p, 'fifty')).now;
    await p.keyboard.press('Tab'); out.afterTab = await act(p);
    out.cursorHiddenOnBlur = !(await sl(p, 'fifty')).scrub;
    // 3. Pointer: hover scrubs, leaving hides the cursor
    const box = await p.locator(slider('light')).boundingBox();
    await p.mouse.move(box.x + box.width * 0.02, box.y + box.height / 2);
    out.hoverStart = await sl(p, 'light');
    await p.mouse.move(box.x + box.width * 0.5, box.y + box.height / 2, { steps: 5 });
    out.hoverMid = await sl(p, 'light');
    await p.mouse.move(box.x + box.width * 0.99, box.y + box.height / 2, { steps: 5 });
    out.hoverEnd = (await sl(p, 'light')).now;
    await p.locator(sel('light')).screenshot({ path: `${SHOT}/${fl}-hover.jpg`, type: 'jpeg', quality: 70 });
    await p.mouse.move(box.x + box.width / 2, box.y - 120);
    out.hiddenAfterLeave = !(await sl(p, 'light')).scrub;
    out.touchAction = await p.evaluate(() => getComputedStyle(document.querySelector('[data-s="dark"] [role="slider"]')).touchAction);
    // 4. Bars and edge cases
    out.bars = await p.evaluate(() => { const r = document.querySelectorAll('[data-s="bars"] svg rect[data-k]'); return { bars: r.length, negatives: document.querySelectorAll('[data-s="bars"] svg rect[data-neg]').length, hatched: [...r].filter((x) => (x.style.fill || '').includes('url(')).length }; });
    out.onePoint = await sl(p, 'one');
    out.oneMarkers = await p.evaluate(() => document.querySelectorAll('[data-s="one"] svg circle').length);
    out.empty = await p.evaluate(() => ({ text: document.querySelector('[data-s="empty"] figure').textContent.includes('No data to show'), slider: !!document.querySelector('[data-s="empty"] [role="slider"]'), table: !!document.querySelector('[data-s="empty"] table') }));
    out.fiftyXLabels = await p.evaluate(() => document.querySelectorAll('[data-s="fifty"] span[style*="max-width"]').length);
    // 5. Responsive: no page overflow at 320, nothing in the chart wider than its card
    const size = p.viewportSize();
    for (const w of [320, 390]) {
      await p.setViewportSize({ width: w, height: 800 }); await p.waitForTimeout(350);
      out['overflowAt' + w] = await p.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    }
    out.svgMatchesWidthAt390 = await p.evaluate(() => { const s = document.querySelector('[data-s="long"] svg'); return s.getAttribute('viewBox') + ' vs ' + Math.round(s.getBoundingClientRect().width); });
    await p.locator(sel('long')).screenshot({ path: `${SHOT}/${fl}-long-390.jpg`, type: 'jpeg', quality: 70 });
    if (size) await p.setViewportSize(size);
    out.duplicateIds = await p.evaluate(() => { const ids = [...document.querySelectorAll('[id]')].map((e) => e.id); return ids.filter((x, i) => ids.indexOf(x) !== i).length; });
    return out;
  },
};
