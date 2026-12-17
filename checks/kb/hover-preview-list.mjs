// Keyboard / pointer / touch checks for HoverPreviewList. Returns plain facts.
const sel = (s) => `[data-s="${s}"]`;
const rowsSel = (s) => `[data-s="${s}"] ul > li > :is(a,button)`;
const act = (p) => p.evaluate(() => { const a = document.activeElement; return a ? a.tagName.toLowerCase() + '|' + (a.textContent || '').trim().slice(0, 40) : 'none'; });
// The floating preview of one section: shown?, its box in the viewport, the image it shows.
const prev = (p, s) => p.evaluate((s) => {
  const el = document.querySelector(`[data-s="${s}"] > section > div[aria-hidden="true"]`);
  if (!el) return null;
  const r = el.getBoundingClientRect();
  const cs = getComputedStyle(el);
  const img = el.querySelector('img');
  return {
    show: el.hasAttribute('data-show'),
    display: cs.display,
    opacity: cs.opacity,
    visibility: cs.visibility,
    box: [Math.round(r.left), Math.round(r.top), Math.round(r.right), Math.round(r.bottom)],
    inViewport: r.left >= 0 && r.top >= 0 && r.right <= document.documentElement.clientWidth + 0.5 && r.bottom <= document.documentElement.clientHeight + 0.5,
    img: img ? img.getAttribute('src').slice(-40) : '',
    chip: el.textContent.trim().slice(0, 40),
  };
}, s);
const rowBox = (p, s, i) => p.evaluate(({ s, i }) => { const r = document.querySelectorAll(`[data-s="${s}"] ul > li > :is(a,button)`)[i].getBoundingClientRect(); return { left: r.left, top: r.top, right: r.right, bottom: r.bottom, cx: r.left + r.width / 2, cy: r.top + r.height / 2 }; }, { s, i });
const countRaf = async (p, ms) => {
  await p.evaluate(() => { window.__hplRaf = 0; if (!window.__hplWrapped) { const o = window.requestAnimationFrame.bind(window); window.requestAnimationFrame = (cb) => { window.__hplRaf++; return o(cb); }; window.__hplWrapped = true; } });
  await p.waitForTimeout(ms);
  return p.evaluate(() => window.__hplRaf);
};

export default {
  async reduced(p) {
    const out = {};
    await p.locator(sel('dark')).scrollIntoViewIfNeeded();
    const r = await rowBox(p, 'dark', 1);
    await p.mouse.move(r.left + 40, r.cy);
    await p.mouse.move(r.left + 300, r.cy);
    await p.waitForTimeout(30);
    const a = await prev(p, 'dark');
    await p.waitForTimeout(500);
    const b = await prev(p, 'dark');
    out.noLag = { right30ms: a.box, after500ms: b.box };
    out.cardTransform = await p.evaluate(() => getComputedStyle(document.querySelector('[data-s="dark"] > section > div[aria-hidden="true"] > div')).transform);
    out.titleShift = await p.evaluate(() => getComputedStyle(document.querySelectorAll('[data-s="dark"] ul > li > a')[1].querySelector('[data-title]')).transform);
    await p.mouse.move(2, 2);
    out.elementsStillTransitioning = await p.evaluate(() => [...document.querySelectorAll('#cg-test *')].filter((e) => parseFloat(getComputedStyle(e).transitionDuration) > 0 || (getComputedStyle(e).animationName !== 'none' && parseFloat(getComputedStyle(e).animationDuration) > 0)).map((e) => e.className.toString().slice(0, 30)).slice(0, 6));
    return out;
  },
  async exercise(p) {
    for (const s of ['dark', 'light', 'long', 'fifty']) {
      await p.locator(sel(s)).scrollIntoViewIfNeeded();
      const n = Math.min(4, await p.locator(rowsSel(s)).count());
      for (let i = 0; i < n; i++) { const r = await rowBox(p, s, i); await p.mouse.move(r.left + 60 + i * 80, r.cy, { steps: 4 }); }
    }
    await p.mouse.move(2, 2);
    await p.locator(rowsSel('dark')).first().focus();
    for (let i = 0; i < 4; i++) { await p.keyboard.press('Tab'); await p.waitForTimeout(60); }
    await p.keyboard.press('Escape');
    await p.waitForTimeout(250);
  },
  async keyboard(p, BASE, fl, SLUG, SHOT) {
    const out = {};
    await p.goto(`${BASE}/t/${fl}/${SLUG}`, { waitUntil: 'load' });
    await p.waitForTimeout(800);
    await p.mouse.move(2, 2);
    const vp = p.viewportSize() || { width: 1280, height: 800 };
    // 1. Structure: links in a list, buttons without href, preview hidden from screen readers.
    out.ariaDark = await p.locator(sel('dark')).ariaSnapshot();
    out.structure = await p.evaluate(() => ({
      darkRows: [...document.querySelectorAll('[data-s="dark"] ul > li > *')].map((e) => e.tagName.toLowerCase()).join(','),
      buttonsRows: [...document.querySelectorAll('[data-s="buttons"] ul > li > *')].map((e) => e.tagName.toLowerCase() + ':' + (e.getAttribute('type') || '')).join(','),
      previewAriaHidden: document.querySelector('[data-s="dark"] > section > div:last-child').getAttribute('aria-hidden'),
      oneRows: document.querySelectorAll('[data-s="one"] ul > li').length,
      fiftyRows: document.querySelectorAll('[data-s="fifty"] ul > li').length,
      emptyText: document.querySelector('[data-s="empty"]').textContent.trim(),
    }));
    out.hiddenAtStart = await prev(p, 'dark');
    // 2. Hover: preview appears by the cursor, trails it, and flips at the right edge but stays in the viewport.
    await p.locator(sel('dark')).scrollIntoViewIfNeeded();
    const r0 = await rowBox(p, 'dark', 0);
    await p.mouse.move(r0.left + 80, r0.cy, { steps: 2 });
    await p.waitForTimeout(400);
    out.hoverLeft = { mouse: [Math.round(r0.left + 80), Math.round(r0.cy)], ...(await prev(p, 'dark')) };
    const r1 = await rowBox(p, 'dark', 1);
    await p.mouse.move(r1.left + 380, r1.cy, { steps: 1 });
    await p.waitForTimeout(32);
    const lagging = await prev(p, 'dark');
    await p.waitForTimeout(700);
    const caught = await prev(p, 'dark');
    out.followLag = { mouse: [Math.round(r1.left + 380), Math.round(r1.cy)], after32ms: lagging.box, after700ms: caught.box, img: caught.img };
    out.rafWhileStill = await countRaf(p, 400);
    const rx = vp.width - 24;
    await p.mouse.move(rx, r1.cy, { steps: 6 });
    await p.waitForTimeout(700);
    const right = await prev(p, 'dark');
    out.hoverRightEdge = { mouse: [rx, Math.round(r1.cy)], ...right, flippedLeftOfCursor: right.box[2] <= rx };
    await p.screenshot({ path: `${SHOT}/${fl}-hover-right.jpg`, type: 'jpeg', quality: 70 });
    // Bottom edge: put a row near the bottom of the viewport.
    await p.evaluate(() => { const rows = document.querySelectorAll('[data-s="fifty"] ul > li > a'); const r = rows[10].getBoundingClientRect(); window.scrollBy(0, r.bottom - window.innerHeight + 6); });
    await p.waitForTimeout(200);
    const rb = await rowBox(p, 'fifty', 10);
    await p.mouse.move(rb.left + 120, rb.cy - 4, { steps: 3 });
    await p.waitForTimeout(700);
    const bottom = await prev(p, 'fifty');
    out.hoverBottomEdge = { mouse: [Math.round(rb.left + 120), Math.round(rb.cy - 4)], ...bottom, flippedAboveCursor: bottom.box[3] <= rb.cy };
    // Scroll under a still cursor: the preview follows the row now under it.
    await p.mouse.wheel(0, 120);
    await p.waitForTimeout(500);
    out.afterWheel = await prev(p, 'fifty');
    await p.mouse.move(2, 2);
    await p.waitForTimeout(400);
    out.afterLeave = await prev(p, 'fifty');
    // 3. Keyboard: Tab to a row shows the preview next to that row (not at the old mouse spot).
    await p.locator(sel('light')).scrollIntoViewIfNeeded();
    await p.evaluate(() => { const s = document.querySelector('[data-s="light"]'); s.setAttribute('tabindex', '-1'); s.focus(); });
    await p.keyboard.press('Tab');
    out.tab1 = await act(p);
    await p.waitForTimeout(400);
    const f1 = await prev(p, 'light');
    const fr1 = await rowBox(p, 'light', 0);
    out.focusRow1 = { row: [Math.round(fr1.left), Math.round(fr1.top), Math.round(fr1.right), Math.round(fr1.bottom)], ...f1, nearRow: f1.box[1] < fr1.bottom + 40 && f1.box[3] > fr1.top - 40, farFromOldMouse: f1.box[0] > 40 || f1.box[1] > 40 };
    out.focusRing = await p.evaluate(() => { const cs = getComputedStyle(document.activeElement); return cs.outlineStyle + ' ' + cs.outlineWidth + ' ' + cs.outlineColor; });
    await p.screenshot({ path: `${SHOT}/${fl}-focus.jpg`, type: 'jpeg', quality: 70 });
    await p.keyboard.press('Tab');
    await p.waitForTimeout(500);
    const f2 = await prev(p, 'light');
    const fr2 = await rowBox(p, 'light', 1);
    out.focusRow2 = { focus: await act(p), row: [Math.round(fr2.top), Math.round(fr2.bottom)], ...f2, nearRow: f2.box[1] < fr2.bottom + 40 && f2.box[3] > fr2.top - 40, imageChanged: f2.img !== f1.img };
    await p.keyboard.press('Escape');
    await p.waitForTimeout(300);
    out.afterEscape = (await prev(p, 'light')).show;
    await p.keyboard.press('Shift+Tab');
    await p.waitForTimeout(300);
    out.backAfterEscape = (await prev(p, 'light')).show;
    // Tab out of the list hides it
    const n = await p.locator(rowsSel('light')).count();
    for (let i = 0; i <= n; i++) await p.keyboard.press('Tab');
    await p.waitForTimeout(300);
    out.afterTabOut = { focus: await act(p), show: (await prev(p, 'light')).show };
    // Mouse click on a row does not jump the preview to the keyboard spot (focus-visible only)
    out.buttonsNoImage = await (async () => { const b = await rowBox(p, 'buttons', 0); await p.locator(sel('buttons')).scrollIntoViewIfNeeded(); const b2 = await rowBox(p, 'buttons', 0); await p.mouse.move(b2.left + 100, b2.cy); await p.waitForTimeout(400); return { ...(await prev(p, 'buttons')), rowTop: Math.round(b.top) }; })();
    await p.mouse.move(2, 2);
    // 4. 320px: no horizontal overflow (long titles wrap), preview narrower than the screen.
    await p.setViewportSize({ width: 320, height: 760 });
    await p.waitForTimeout(300);
    out.overflowAt320 = await p.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    out.longTitleFits = await p.evaluate(() => [...document.querySelectorAll('[data-s="long"] [data-title]')].every((t) => t.scrollWidth <= t.clientWidth + 1));
    await p.locator(sel('long')).screenshot({ path: `${SHOT}/${fl}-long-320.jpg`, type: 'jpeg', quality: 70 });
    await p.setViewportSize(vp);
    out.duplicateIds = await p.evaluate(() => { const ids = [...document.querySelectorAll('[id]')].map((e) => e.id); return ids.filter((x, i) => ids.indexOf(x) !== i).length; });
    // 5. Touch device: images inline in rows, no floating preview.
    try {
      const ctx = await p.context().browser().newContext({ hasTouch: true, isMobile: true, viewport: { width: 390, height: 760 } });
      const t = await ctx.newPage();
      await t.goto(`${BASE}/t/${fl}/${SLUG}`, { waitUntil: 'load' });
      await t.waitForTimeout(800);
      out.touch = await t.evaluate(() => ({
        coarse: matchMedia('(hover: none), (pointer: coarse)').matches,
        inlineThumbsVisible: [...document.querySelectorAll('[data-s="dark"] ul > li > a > span[aria-hidden="true"]:has(img)')].filter((e) => getComputedStyle(e).display !== 'none').length,
        floatingDisplay: getComputedStyle(document.querySelector('[data-s="dark"] > section > div[aria-hidden="true"]')).display,
        overflow: document.documentElement.scrollWidth - window.innerWidth,
      }));
      const tr = await rowBox(t, 'dark', 2);
      await t.touchscreen.tap(tr.left + 60, tr.cy);
      await t.waitForTimeout(300);
      out.touchAfterTap = (await prev(t, 'dark')).show;
      await t.locator(sel('dark')).screenshot({ path: `${SHOT}/${fl}-touch.jpg`, type: 'jpeg', quality: 70 });
      await ctx.close();
    } catch (e) {
      out.touchError = String(e).slice(0, 160);
    }
    return out;
  },
};
