// Keyboard / behaviour checks for StatusBoard. Returns plain facts.
const sel = (s) => `[data-s="${s}"]`;
const strips = (s) => `${sel(s)} [role="slider"]`;
const act = (p) => p.evaluate(() => { const a = document.activeElement; return a ? (a.getAttribute('role') || a.tagName.toLowerCase()) + '|' + (a.getAttribute('aria-label') || a.textContent || '').trim().slice(0, 40) : 'none'; });
// Facts about one strip: slider values and the visible detail panel next to it.
const strip = (p, s, i = 0) => p.evaluate(({ s, i }) => {
  const el = document.querySelectorAll(`[data-s="${s}"] [role="slider"]`)[i];
  if (!el) return null;
  const tip = el.nextElementSibling;
  const r = tip ? tip.getBoundingClientRect() : null;
  return {
    now: el.getAttribute('aria-valuenow'),
    max: el.getAttribute('aria-valuemax'),
    text: el.getAttribute('aria-valuetext'),
    active: [...el.children].findIndex((b) => b.hasAttribute('data-active')),
    tip: tip ? { text: tip.textContent.replace(/\s+/g, ' ').trim(), icon: !!tip.querySelector('svg'), visible: !!r && r.width > 0 && r.height > 0 } : null,
  };
}, { s, i });
const tipBox = (p, s, i = 0) => p.evaluate(({ s, i }) => {
  const el = document.querySelectorAll(`[data-s="${s}"] [role="slider"]`)[i];
  const tip = el?.nextElementSibling;
  if (!tip) return null;
  const t = tip.getBoundingClientRect();
  const w = el.parentElement.getBoundingClientRect();
  return { insideRow: t.left >= w.left - 1 && t.right <= w.right + 1, aboveStrip: t.bottom <= el.getBoundingClientRect().top + 1 };
}, { s, i });

export default {
  async reduced(p) {
    await p.locator(strips('dark')).first().focus();
    await p.keyboard.press('ArrowLeft');
    return p.evaluate(() => {
      const moving = [...document.querySelectorAll('[data-s="dark"] *')].filter((e) => { const cs = getComputedStyle(e); return parseFloat(cs.transitionDuration) > 0 || (cs.animationName !== 'none' && parseFloat(cs.animationDuration) > 0); }).length;
      return { elementsStillAnimating: moving };
    });
  },
  async exercise(p) {
    const s = p.locator('[data-s="dark"] [role="slider"]');
    const n = Math.min(3, await s.count());
    for (let i = 0; i < n; i++) {
      await s.nth(i).focus();
      for (const k of ['ArrowLeft', 'ArrowLeft', 'Home', 'End', 'PageDown', 'Escape']) { await p.keyboard.press(k); await p.waitForTimeout(30); }
    }
    const box = await s.first().boundingBox();
    if (box) { await p.mouse.move(box.x + 4, box.y + box.height / 2); await p.mouse.move(box.x + box.width - 4, box.y + box.height / 2, { steps: 10 }); await p.mouse.move(box.x, box.y - 200); }
    await p.waitForTimeout(200);
  },
  async keyboard(p, BASE, fl, SLUG, SHOT) {
    const out = {};
    await p.goto(`${BASE}/t/${fl}/${SLUG}`, { waitUntil: 'load' });
    await p.waitForTimeout(400);
    // 0. Server HTML: dates from props, <time datetime>, statuses as text
    const html = await (await p.request.get(`${BASE}/t/${fl}/${SLUG}`)).text();
    out.ssrTimeTags = (html.match(/<time [^>]*datetime=/gi) || []).length;
    out.ssrHasBanner = html.includes('Some systems are degraded');
    out.ssrDataUpTo = /Data up to[^]*?Dec 16, 2026/.test(html);
    // 1. Status = icon + text everywhere
    out.statusShowing = await p.evaluate(() => {
      const root = document.querySelector('[data-s="dark"] section');
      const pills = [...root.querySelectorAll('[data-status]')].filter((e) => e.tagName === 'SPAN' && e.parentElement?.getAttribute('role') !== 'slider' && e.textContent.trim());
      const banner = root.querySelector('div[data-status]');
      const legend = [...root.querySelectorAll('ul[aria-label="Legend"] li')];
      return {
        pills: pills.length,
        pillsWithIconAndText: pills.filter((e) => e.querySelector('svg') && e.textContent.trim().length > 2).length,
        banner: banner ? { icon: !!banner.querySelector('svg'), text: banner.textContent.replace(/\s+/g, ' ').trim().slice(0, 80) } : null,
        legend: legend.map((li) => (li.querySelector('svg') ? '+icon ' : '') + li.textContent.trim()),
        barHeights: [...new Set([...root.querySelectorAll('[role="slider"] > span')].map((b) => b.dataset.status + ':' + Math.round(b.getBoundingClientRect().height)))],
      };
    });
    // 2. One tab stop per service row
    out.rows = await p.locator(strips('dark')).count();
    await p.locator(strips('dark')).first().focus();
    const tabs = [await act(p)];
    for (let i = 0; i < 3; i++) { await p.keyboard.press('Tab'); tabs.push(await act(p)); }
    out.tabSequence = tabs;
    await p.keyboard.press('Shift+Tab'); await p.keyboard.press('Shift+Tab'); await p.keyboard.press('Shift+Tab');
    // 3. Arrow keys move between days, detail panel follows
    out.onFocus = await strip(p, 'dark', 0);
    await p.keyboard.press('ArrowLeft');
    out.afterLeft = await strip(p, 'dark', 0);
    for (let i = 0; i < 13; i++) await p.keyboard.press('ArrowLeft');
    out.fourteenBack = await strip(p, 'dark', 0); // Dec 2: partial outage in the sample
    out.tipPlacement = await tipBox(p, 'dark', 0);
    await p.locator(sel('dark')).screenshot({ path: `${SHOT}/${fl}-detail.jpg`, type: 'jpeg', quality: 70 });
    await p.keyboard.press('Home'); out.home = await strip(p, 'dark', 0);
    await p.keyboard.press('ArrowLeft'); out.clampLow = (await strip(p, 'dark', 0)).now;
    await p.keyboard.press('PageUp'); out.pageUp = (await strip(p, 'dark', 0)).now;
    await p.keyboard.press('End'); await p.keyboard.press('ArrowRight'); out.clampHigh = (await strip(p, 'dark', 0)).now;
    await p.keyboard.press('Escape'); out.afterEscape = await strip(p, 'dark', 0);
    await p.keyboard.press('ArrowLeft'); out.afterEscapeArrow = await strip(p, 'dark', 0);
    await p.keyboard.press('Tab'); out.firstRowAfterBlur = await strip(p, 'dark', 0);
    out.secondRowFocused = await strip(p, 'dark', 1);
    // 4. Hover shows details, leaving hides them
    await p.locator(sel('light')).scrollIntoViewIfNeeded();
    const box = await p.locator(strips('light')).first().boundingBox();
    await p.mouse.move(box.x + box.width * 0.5, box.y + box.height / 2);
    out.hoverMid = await strip(p, 'light', 0);
    await p.mouse.move(box.x + box.width - 2, box.y + box.height / 2, { steps: 4 });
    out.hoverEnd = await strip(p, 'light', 0);
    await p.mouse.move(box.x + box.width / 2, box.y - 160);
    out.afterLeave = await strip(p, 'light', 0);
    // 5. Touch tap (pointerType touch) opens the detail panel and focuses the row
    out.touch = await p.evaluate(() => {
      const el = document.querySelector('[data-s="nodeco"] [role="slider"]');
      el.scrollIntoView({ block: 'center' });
      const r = el.getBoundingClientRect();
      const o = { bubbles: true, pointerType: 'touch', isPrimary: true, pointerId: 7, clientX: r.left + r.width * 0.25, clientY: r.top + r.height / 2 };
      el.dispatchEvent(new PointerEvent('pointerdown', { ...o, buttons: 1 }));
      el.dispatchEvent(new PointerEvent('pointerup', { ...o, buttons: 0 }));
      return { focused: document.activeElement === el };
    });
    await p.waitForTimeout(80);
    out.touchDetail = await strip(p, 'nodeco', 0);
    out.touchActionStrip = await p.evaluate(() => getComputedStyle(document.querySelector('[data-s="dark"] [role="slider"]')).touchAction);
    // 6. Edge cases
    out.seven = await p.evaluate(() => ({ bars: document.querySelector('[data-s="seven"] [role="slider"]')?.children.length, max: document.querySelector('[data-s="seven"] [role="slider"]')?.getAttribute('aria-valuemax') }));
    out.oneService = await p.locator(strips('one')).count();
    out.fiftyServices = await p.locator(strips('fifty')).count();
    out.fiftyFocusable = await p.evaluate(() => document.querySelectorAll('[data-s="fifty"] [tabindex="0"]').length);
    out.empty = await p.evaluate(() => document.querySelector('[data-s="empty"] section').textContent.replace(/\s+/g, ' ').trim().slice(0, 160));
    out.longIncidentTime = await p.evaluate(() => [...document.querySelectorAll('[data-s="long"] time')].map((t) => t.getAttribute('datetime') + ' => ' + t.textContent));
    out.timeTagsHaveDatetime = await p.evaluate(() => [...document.querySelectorAll('#cg-test time')].every((t) => t.getAttribute('datetime')));
    out.duplicateIds = await p.evaluate(() => { const ids = [...document.querySelectorAll('[id]')].map((e) => e.id); return ids.filter((x, i) => ids.indexOf(x) !== i).length; });
    out.stripHeights = await p.evaluate(() => [...new Set([...document.querySelectorAll('#cg-test [role="slider"]')].map((e) => Math.round(e.getBoundingClientRect().height)))]);
    // 7. Narrow: 30 days drawn, keys stay in the drawn range, no overflow
    const size = p.viewportSize();
    for (const w of [320, 390, 768]) {
      await p.setViewportSize({ width: w, height: 900 }); await p.waitForTimeout(300);
      out['overflowAt' + w] = await p.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
      out['barsDrawnAt' + w] = await p.evaluate(() => [...document.querySelectorAll('[data-s="dark"] [role="slider"]')[0].children].filter((b) => b.getClientRects().length).length);
    }
    await p.setViewportSize({ width: 320, height: 900 }); await p.waitForTimeout(200);
    await p.locator(strips('long')).first().focus();
    await p.keyboard.press('Home');
    out.homeAt320 = await strip(p, 'long', 0);
    out.tipPlacementAt320 = await tipBox(p, 'long', 0);
    await p.locator(sel('long')).screenshot({ path: `${SHOT}/${fl}-long-320.jpg`, type: 'jpeg', quality: 70 });
    if (size) await p.setViewportSize(size);
    return out;
  },
};
