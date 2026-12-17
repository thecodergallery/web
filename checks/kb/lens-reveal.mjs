// Keyboard / pointer / touch checks for LensReveal. Returns plain facts.
const sel = (s) => `[data-s="${s}"]`;
const stageSel = (s) => `[data-s="${s}"] [role="group"][tabindex="0"]`;
const act = (p) => p.evaluate(() => { const a = document.activeElement; return a ? (a.getAttribute('role') || a.tagName.toLowerCase()) + '|' + (a.getAttribute('aria-label') || a.textContent || '').trim().slice(0, 50) : 'none'; });
// Lens position (CSS variables on the stage), size, and where the rim really is relative to the stage (in %).
const lens = (p, s) => p.evaluate((s) => {
  const st = document.querySelector(`[data-s="${s}"] [role="group"][tabindex="0"]`);
  if (!st) return null;
  const rim = st.querySelector('[aria-hidden="true"] > span');
  const r = st.getBoundingClientRect();
  const q = rim.getBoundingClientRect();
  const cs = getComputedStyle(st);
  return {
    x: parseFloat(st.style.getPropertyValue('--lr-x')),
    y: parseFloat(st.style.getPropertyValue('--lr-y')),
    d: st.style.getPropertyValue('--lr-d'),
    rimX: Math.round(((q.left + q.width / 2 - r.left) / r.width) * 1000) / 10,
    rimY: Math.round(((q.top + q.height / 2 - r.top) / r.height) * 1000) / 10,
    rimSize: Math.round(q.width),
    clip: getComputedStyle(st.children[1]).clipPath,
    dragging: st.hasAttribute('data-dragging'),
    stageHeight: Math.round(r.height),
    touchAction: cs.touchAction,
    rimTouchAction: getComputedStyle(rim).touchAction,
  };
}, s);
const point = (p, s, fx, fy) => p.evaluate(({ s, fx, fy }) => { const r = document.querySelector(`[data-s="${s}"] [role="group"][tabindex="0"]`).getBoundingClientRect(); return { x: r.left + r.width * fx, y: r.top + r.height * fy }; }, { s, fx, fy });
const countRaf = async (p, ms) => {
  await p.evaluate(() => { window.__lrRaf = 0; if (!window.__lrWrapped) { const o = window.requestAnimationFrame.bind(window); window.requestAnimationFrame = (cb) => { window.__lrRaf++; return o(cb); }; window.__lrWrapped = true; } });
  await p.waitForTimeout(ms);
  return p.evaluate(() => window.__lrRaf);
};

export default {
  async reduced(p) {
    const out = {};
    const st = p.locator(stageSel('dark'));
    await st.scrollIntoViewIfNeeded();
    await st.focus();
    const a = await lens(p, 'dark');
    await p.keyboard.press('ArrowRight');
    const b = await lens(p, 'dark');
    out.arrowMovesInstantly = { before: a.x, rightAfterPress: b.x };
    const pt = await point(p, 'dark', 0.2, 0.3);
    await p.mouse.move(pt.x, pt.y);
    await p.waitForTimeout(30);
    const c = await lens(p, 'dark');
    out.mouseFollowsWithoutLag = { x: c.x, y: c.y };
    out.elementsStillTransitioning = await p.evaluate(() => [...document.querySelectorAll('#cg-test *')].filter((e) => parseFloat(getComputedStyle(e).transitionDuration) > 0 || (getComputedStyle(e).animationName !== 'none' && parseFloat(getComputedStyle(e).animationDuration) > 0)).length);
    return out;
  },
  async exercise(p) {
    for (const s of ['dark', 'light', 'custom', 'nosize']) {
      const a = await point(p, s, 0.2, 0.3);
      const b = await point(p, s, 0.8, 0.7);
      await p.mouse.move(a.x, a.y, { steps: 4 });
      await p.mouse.move(b.x, b.y, { steps: 8 });
    }
    await p.locator(stageSel('dark')).focus();
    for (const k of ['ArrowLeft', 'ArrowUp', 'Shift+ArrowRight', '+', '-', 'Home']) { await p.keyboard.press(k); await p.waitForTimeout(60); }
    await p.waitForTimeout(300);
  },
  async keyboard(p, BASE, fl, SLUG, SHOT) {
    const out = {};
    await p.goto(`${BASE}/t/${fl}/${SLUG}`, { waitUntil: 'load' });
    await p.waitForTimeout(800);
    await p.mouse.move(2, 2);
    // 1. Semantics: a focusable group with a name, a description, and both pictures' alt text.
    out.stage = await p.evaluate(() => {
      const st = document.querySelector('[data-s="dark"] [role="group"][tabindex="0"]');
      const desc = document.getElementById(st.getAttribute('aria-describedby'));
      return { label: st.getAttribute('aria-label'), description: desc?.textContent?.slice(0, 80) || '', alts: [...st.querySelectorAll('img')].map((i) => i.alt) };
    });
    out.ariaDark = await p.locator(sel('dark')).ariaSnapshot();
    out.customAlts = await p.evaluate(() => [...document.querySelectorAll('[data-s="custom"] img')].map((i) => i.alt));
    out.initial = await lens(p, 'dark');
    // 2. Keyboard: arrows move the lens (CSS variables), Shift moves faster, Home centres, +/- resize. Page does not scroll.
    await p.locator(sel('nodeco')).scrollIntoViewIfNeeded();
    await p.evaluate(() => { const s = document.querySelector('[data-s="light"]'); s.setAttribute('tabindex', '-1'); s.focus(); });
    await p.keyboard.press('Tab');
    out.tabFromLightSection = await act(p);
    await p.locator(stageSel('dark')).scrollIntoViewIfNeeded();
    await p.locator(stageSel('dark')).focus();
    out.focused = await act(p);
    const y0 = await p.evaluate(() => window.scrollY);
    const k0 = await lens(p, 'dark');
    await p.keyboard.press('ArrowRight'); await p.keyboard.press('ArrowRight'); await p.keyboard.press('ArrowRight');
    await p.waitForTimeout(500);
    const k1 = await lens(p, 'dark');
    out.arrowRight3 = { from: k0.x, to: k1.x, rimX: k1.rimX };
    await p.keyboard.press('Shift+ArrowDown');
    await p.waitForTimeout(500);
    const k2 = await lens(p, 'dark');
    out.shiftDown = { from: k1.y, to: k2.y, rimY: k2.rimY };
    await p.keyboard.press('ArrowUp'); await p.keyboard.press('ArrowLeft');
    await p.waitForTimeout(500);
    out.upLeft = await lens(p, 'dark');
    out.pageScrolledByArrows = (await p.evaluate(() => window.scrollY)) - y0;
    out.focusRing = await p.evaluate(() => { const cs = getComputedStyle(document.activeElement); return cs.outlineStyle + ' ' + cs.outlineWidth + ' ' + cs.outlineColor; });
    out.liveText = await p.evaluate(() => document.querySelector('[data-s="dark"] [role="status"]').textContent);
    await p.locator(sel('dark')).screenshot({ path: `${SHOT}/${fl}-focused.jpg`, type: 'jpeg', quality: 70 });
    await p.keyboard.press('Home');
    await p.waitForTimeout(600);
    const h = await lens(p, 'dark');
    out.home = { x: h.x, y: h.y };
    const hBefore = h.stageHeight;
    await p.keyboard.press('+'); await p.keyboard.press('+');
    await p.waitForTimeout(100);
    out.plusTwice = { d: (await lens(p, 'dark')).d, rimSize: (await lens(p, 'dark')).rimSize, stageHeightChange: (await lens(p, 'dark')).stageHeight - hBefore };
    await p.keyboard.press('-');
    await p.waitForTimeout(100);
    out.minusOnce = (await lens(p, 'dark')).d;
    // Size buttons: 44px targets, aria-disabled at the limit, focus stays on the button.
    const plus = p.locator(`${sel('dark')} button[aria-label="Larger lens"]`);
    for (let i = 0; i < 8; i++) { await plus.focus(); await p.keyboard.press('Enter'); }
    out.atMax = await p.evaluate(() => { const b = document.querySelector('[data-s="dark"] button[aria-label="Larger lens"]'); const r = b.getBoundingClientRect(); return { d: document.querySelector('[data-s="dark"] [role="group"][tabindex="0"]').style.getPropertyValue('--lr-d'), ariaDisabled: b.getAttribute('aria-disabled'), focusStill: document.activeElement === b, size: [Math.round(r.width), Math.round(r.height)] }; });
    // 3. Mouse: the lens follows the pointer with a short ease and then stops.
    const m = await point(p, 'dark', 0.25, 0.3);
    await p.mouse.move(m.x, m.y, { steps: 3 });
    await p.waitForTimeout(40);
    const early = await lens(p, 'dark');
    await p.waitForTimeout(700);
    const settled = await lens(p, 'dark');
    out.mouseFollow = { early: [early.x, early.y], settled: [settled.x, settled.y], rim: [settled.rimX, settled.rimY], clip: settled.clip };
    out.rafWhileStill = await countRaf(p, 500);
    await p.locator(sel('dark')).screenshot({ path: `${SHOT}/${fl}-mouse.jpg`, type: 'jpeg', quality: 70 });
    // Custom images, magnification 2, square
    const c = await point(p, 'custom', 0.5, 0.4);
    await p.mouse.move(c.x, c.y, { steps: 3 });
    await p.waitForTimeout(600);
    out.customZoom = await p.evaluate(() => getComputedStyle(document.querySelector('[data-s="custom"] [role="group"] > div:nth-child(2) > div')).transform);
    await p.locator(sel('custom')).screenshot({ path: `${SHOT}/${fl}-custom.jpg`, type: 'jpeg', quality: 70 });
    await p.mouse.move(2, 2);
    // 4. 320px: no horizontal overflow; lens capped to the picture.
    const size = p.viewportSize();
    await p.setViewportSize({ width: 320, height: 800 });
    await p.waitForTimeout(300);
    out.overflowAt320 = await p.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    out.narrowLens = await lens(p, 'narrow');
    if (size) await p.setViewportSize(size);
    // 5. Edge cases and independence.
    out.nosizeHasButtons = await p.evaluate(() => document.querySelectorAll('[data-s="nosize"] button').length);
    out.secondStart = await lens(p, 'second');
    out.duplicateIds = await p.evaluate(() => { const ids = [...document.querySelectorAll('[id]')].map((e) => e.id); return ids.filter((x, i) => ids.indexOf(x) !== i).length; });
    // 6. Touch (real touch input through CDP in a touch context): drag on the lens moves it and does not scroll;
    //    a vertical swipe outside the lens scrolls the page; a tap outside moves the lens there.
    try {
      const ctx = await p.context().browser().newContext({ hasTouch: true, isMobile: true, viewport: { width: 390, height: 760 } });
      const t = await ctx.newPage();
      await t.goto(`${BASE}/t/${fl}/${SLUG}`, { waitUntil: 'load' });
      await t.waitForTimeout(800);
      const cdp = await ctx.newCDPSession(t);
      const touch = async (type, x, y) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x: Math.round(x), y: Math.round(y) }] });
      await t.evaluate(() => document.querySelector('[data-s="light"]').scrollIntoView({ block: 'center' }));
      await t.waitForTimeout(300);
      out.touchAction = { stage: (await lens(t, 'light')).touchAction, rim: (await lens(t, 'light')).rimTouchAction };
      // drag starting on the lens centre
      const L0 = await lens(t, 'light');
      const lc = await point(t, 'light', L0.x / 100, L0.y / 100);
      const sy0 = await t.evaluate(() => window.scrollY);
      await touch('touchStart', lc.x, lc.y);
      for (let i = 1; i <= 8; i++) { await touch('touchMove', lc.x - i * 10, lc.y + i * 6); await t.waitForTimeout(16); }
      const mid = await lens(t, 'light');
      await touch('touchEnd', 0, 0);
      await t.waitForTimeout(200);
      const L1 = await lens(t, 'light');
      out.touchDragOnLens = { from: [L0.x, L0.y], to: [L1.x, L1.y], draggingDuring: mid.dragging, draggingAfter: L1.dragging, pageScrolled: (await t.evaluate(() => window.scrollY)) - sy0 };
      // vertical swipe starting far from the lens
      const far = await point(t, 'light', L1.x > 50 ? 0.08 : 0.92, L1.y > 50 ? 0.12 : 0.88);
      const sy1 = await t.evaluate(() => window.scrollY);
      await touch('touchStart', far.x, far.y);
      for (let i = 1; i <= 10; i++) { await touch('touchMove', far.x, far.y - i * 18); await t.waitForTimeout(16); }
      await touch('touchEnd', 0, 0);
      await t.waitForTimeout(500);
      const L2 = await lens(t, 'light');
      out.touchSwipeOutside = { pageScrolled: (await t.evaluate(() => window.scrollY)) - sy1, lensMoved: Math.abs(L2.x - L1.x) + Math.abs(L2.y - L1.y) > 0.5 };
      // tap outside the lens
      await t.evaluate(() => document.querySelector('[data-s="light"]').scrollIntoView({ block: 'center' }));
      await t.waitForTimeout(300);
      const tp = await point(t, 'light', 0.15, 0.2);
      await t.touchscreen.tap(tp.x, tp.y);
      await t.waitForTimeout(700);
      const L3 = await lens(t, 'light');
      out.touchTapOutside = { to: [L3.x, L3.y] };
      await t.locator(sel('light')).screenshot({ path: `${SHOT}/${fl}-touch.jpg`, type: 'jpeg', quality: 70 });
      await ctx.close();
    } catch (e) {
      out.touchError = String(e).slice(0, 160);
    }
    return out;
  },
};
