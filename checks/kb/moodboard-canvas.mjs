// Keyboard / behaviour checks for MoodboardCanvas. Returns plain facts.
// The board view (the focusable element with aria-roledescription="board") holds a <ul> whose
// inline transform is translate3d(x, y, 0) scale(z); the mini-map's last <rect> gets x/y/width/height.
const sel = (s) => `[data-s="${s}"]`;
const vpSel = (s) => `${sel(s)} [aria-roledescription="board"]`;
const parse = (t) => { const m = /translate3d\(([-\d.]+)px,\s*([-\d.]+)px,\s*0(?:px)?\)\s*scale\(([-\d.]+)\)/.exec(t || ''); return m ? { x: +m[1], y: +m[2], z: +m[3] } : null; };
const view = async (p, s) => {
  const r = await p.evaluate((s) => {
    const vp = document.querySelector(`[data-s="${s}"] [aria-roledescription="board"]`);
    if (!vp) return null;
    const ul = vp.querySelector('ul');
    const rects = vp.closest('section').querySelectorAll('svg[aria-hidden="true"] rect');
    const mini = rects[rects.length - 1];
    const btns = [...vp.closest('section').querySelectorAll('header button')];
    return {
      transform: ul.style.transform,
      zoomText: btns[1]?.nextElementSibling?.textContent ?? null,
      ready: vp.hasAttribute('data-ready'),
      touchAction: getComputedStyle(vp).touchAction,
      overflow: getComputedStyle(vp).overflow,
      mini: mini ? ['x', 'y', 'width', 'height'].map((a) => Math.round(Number(mini.getAttribute(a)))) : null,
      cards: ul.children.length,
      movePressed: btns[0]?.getAttribute('aria-pressed') ?? null,
      zoomOutDisabled: btns[1]?.getAttribute('aria-disabled') ?? null,
      zoomInDisabled: btns[2]?.getAttribute('aria-disabled') ?? null,
      live: vp.closest('section').querySelector('[role="status"]')?.textContent ?? null,
    };
  }, s);
  return r ? { ...r, v: parse(r.transform) } : null;
};
const act = (p) => p.evaluate(() => { const a = document.activeElement; return a ? a.tagName.toLowerCase() + '|' + (a.getAttribute('aria-roledescription') || a.getAttribute('aria-label') || a.textContent.trim().slice(0, 30)) : 'none'; });
// Synthetic touch pointer drag (Playwright has no touch drag): returns the view before and after.
const touchDrag = (p, s, dx, dy) => p.evaluate(({ s, dx, dy }) => {
  const vp = document.querySelector(`[data-s="${s}"] [aria-roledescription="board"]`);
  const r = vp.getBoundingClientRect();
  const x = r.left + r.width / 2; const y = r.top + r.height / 2;
  const o = (type, cx, cy) => new PointerEvent(type, { pointerId: 77, pointerType: 'touch', isPrimary: true, bubbles: true, cancelable: true, clientX: cx, clientY: cy, button: 0, buttons: type === 'pointerup' ? 0 : 1 });
  const before = vp.querySelector('ul').style.transform;
  vp.dispatchEvent(o('pointerdown', x, y));
  for (let i = 1; i <= 5; i++) vp.dispatchEvent(o('pointermove', x + (dx * i) / 5, y + (dy * i) / 5));
  vp.dispatchEvent(o('pointerup', x + dx, y + dy));
  return new Promise((res) => requestAnimationFrame(() => requestAnimationFrame(() => res({ before, after: vp.querySelector('ul').style.transform }))));
}, { s, dx, dy });

export default {
  async reduced(p) {
    const vp = p.locator(vpSel('dark'));
    await vp.focus(); await p.keyboard.press('ArrowRight'); await p.waitForTimeout(60);
    return p.evaluate(() => {
      const ul = document.querySelector('[data-s="dark"] [aria-roledescription="board"] ul');
      const all = [...document.querySelectorAll('[data-s="dark"] *')];
      const moving = all.filter((e) => { const cs = getComputedStyle(e); return parseFloat(cs.transitionDuration) > 0 || (cs.animationName !== 'none' && parseFloat(cs.animationDuration) > 0); }).length;
      return { worldTransitionDuringGlide: getComputedStyle(ul).transitionDuration, elementsStillAnimating: moving };
    });
  },
  async exercise(p) {
    const vp = p.locator(vpSel('dark'));
    const b = await vp.boundingBox();
    if (b) { await p.mouse.move(b.x + b.width / 2, b.y + b.height / 2); await p.mouse.down(); await p.mouse.move(b.x + b.width / 2 - 140, b.y + b.height / 2 - 60, { steps: 8 }); await p.mouse.up(); }
    await vp.focus(); await p.keyboard.press('+'); await p.keyboard.press('ArrowDown'); await p.keyboard.press('-'); await p.keyboard.press('0');
    await p.waitForTimeout(400);
  },
  async keyboard(p, BASE, fl, SLUG, SHOT) {
    const out = {};
    await p.addInitScript(() => {
      window.__cls = 0;
      try { new PerformanceObserver((l) => { for (const e of l.getEntries()) if (!e.hadRecentInput) window.__cls += e.value; }).observe({ type: 'layout-shift', buffered: true }); } catch { /* not supported */ }
    });
    await p.goto(`${BASE}/t/${fl}/${SLUG}`, { waitUntil: 'load' });
    await p.waitForTimeout(800);
    out.viewport = p.viewportSize();
    out.clsAfterLoad = await p.evaluate(() => Math.round(window.__cls * 1000) / 1000);
    out.start = await view(p, 'dark');
    await p.locator(sel('dark')).screenshot({ path: `${SHOT}/${fl}-start.jpg`, type: 'jpeg', quality: 70 });
    // 1. The wheel is never taken: the page scrolls over the board, Ctrl+wheel is not cancelled, the view does not change.
    await p.locator(vpSel('dark')).scrollIntoViewIfNeeded();
    const bb = await p.locator(vpSel('dark')).boundingBox();
    const y0 = await p.evaluate(() => window.scrollY);
    await p.mouse.move(bb.x + bb.width / 2, bb.y + bb.height / 2); await p.mouse.wheel(0, 300); await p.waitForTimeout(300);
    out.wheel = { pageScrolled: (await p.evaluate(() => window.scrollY)) - y0, viewUnchanged: (await view(p, 'dark')).transform === out.start.transform };
    out.ctrlWheelDefaultPrevented = await p.evaluate(() => { const vp = document.querySelector('[data-s="dark"] [aria-roledescription="board"]'); const ev = new WheelEvent('wheel', { deltaY: -120, ctrlKey: true, bubbles: true, cancelable: true }); vp.dispatchEvent(ev); return ev.defaultPrevented; });
    out.viewAfterCtrlWheel = (await view(p, 'dark')).transform === out.start.transform;
    await p.evaluate(() => window.scrollBy(0, -300)); await p.waitForTimeout(200);
    // 2. Mouse drag pans; pointer capture is released afterwards.
    const b = await p.locator(vpSel('dark')).boundingBox();
    const cx = b.x + b.width / 2; const cy = b.y + b.height / 2;
    const before = (await view(p, 'dark')).v;
    await p.mouse.move(cx, cy); await p.mouse.down(); await p.mouse.move(cx - 120, cy - 60, { steps: 10 });
    out.dragging = await p.evaluate(() => document.querySelector('[data-s="dark"] [aria-roledescription="board"]').hasAttribute('data-dragging'));
    await p.mouse.up(); await p.waitForTimeout(150);
    const afterDrag = await view(p, 'dark');
    out.mouseDrag = { dx: Math.round(afterDrag.v.x - before.x), dy: Math.round(afterDrag.v.y - before.y), zoomSame: afterDrag.v.z === before.z, focus: await act(p), mini: afterDrag.mini, miniBefore: out.start.mini };
    out.draggingAfterUp = await p.evaluate(() => document.querySelector('[data-s="dark"] [aria-roledescription="board"]').hasAttribute('data-dragging'));
    // 3. Keyboard on the focused board: arrows pan, + / - zoom, 0 resets; zoom is announced.
    await p.locator(vpSel('dark')).focus();
    const k0 = (await view(p, 'dark')).v;
    await p.keyboard.press('ArrowRight'); await p.keyboard.press('ArrowDown'); await p.waitForTimeout(400);
    const k1 = (await view(p, 'dark')).v;
    out.arrows = { dx: Math.round(k1.x - k0.x), dy: Math.round(k1.y - k0.y) };
    const pageY = await p.evaluate(() => window.scrollY);
    await p.keyboard.press('+'); await p.waitForTimeout(400);
    const k2 = await view(p, 'dark');
    out.plus = { z: k2.v.z, zoomText: k2.zoomText, live: k2.live, pageDidNotScroll: (await p.evaluate(() => window.scrollY)) === pageY };
    await p.screenshot({ path: `${SHOT}/${fl}-zoomed.jpg`, type: 'jpeg', quality: 70 });
    await p.keyboard.press('-'); await p.keyboard.press('-'); await p.waitForTimeout(400);
    out.minus = (await view(p, 'dark')).zoomText;
    await p.keyboard.press('0'); await p.waitForTimeout(400);
    const k3 = await view(p, 'dark');
    out.reset = { sameAsStart: k3.transform === out.start.transform, live: k3.live };
    // Ctrl/Cmd with + is left to the browser.
    out.ctrlPlusNotTaken = await p.evaluate(() => { const vp = document.querySelector('[data-s="dark"] [aria-roledescription="board"]'); const ev = new KeyboardEvent('keydown', { key: '+', ctrlKey: true, bubbles: true, cancelable: true }); vp.dispatchEvent(ev); return !ev.defaultPrevented; });
    // 4. Buttons: zoom in up to the limit, then the button reports aria-disabled and stays put; Reset view.
    const zin = p.locator(`${sel('dark')} button[aria-label="Zoom in"]`);
    for (let i = 0; i < 12; i++) { if ((await zin.getAttribute("aria-disabled")) === "true") break; await zin.click(); }
    await p.waitForTimeout(400);
    const zmax = await view(p, 'dark');
    out.zoomMax = { zoomText: zmax.zoomText, zoomInDisabled: zmax.zoomInDisabled, focusStillOnButton: await act(p) };
    await zin.focus(); await p.keyboard.press('Enter'); await p.waitForTimeout(100);
    out.zoomMaxAfterExtraPress = (await view(p, 'dark')).zoomText;
    await p.locator(`${sel('dark')} header button`, { hasText: 'Reset view' }).click(); await p.waitForTimeout(400);
    out.resetButton = (await view(p, 'dark')).transform === out.start.transform;
    // 5. Touch: one finger does nothing until Move board is pressed (page scrolls instead); then it pans.
    out.touchOff = { ...(await touchDrag(p, 'dark', -100, -40)), touchAction: (await view(p, 'dark')).touchAction };
    out.touchOff.moved = out.touchOff.before !== out.touchOff.after;
    const mv = p.locator(`${sel('dark')} header button`, { hasText: 'Move board' });
    await mv.focus(); await p.keyboard.press('Space'); await p.waitForTimeout(150);
    const on = await view(p, 'dark');
    out.touchOn = { ...(await touchDrag(p, 'dark', -100, -40)), pressed: on.movePressed, touchAction: on.touchAction };
    out.touchOn.moved = out.touchOn.before !== out.touchOn.after;
    await p.locator(sel('dark')).screenshot({ path: `${SHOT}/${fl}-move-on.jpg`, type: 'jpeg', quality: 70 });
    await mv.click(); await p.waitForTimeout(100);
    out.moveOffAgain = (await view(p, 'dark')).movePressed;
    // 6. Two instances are independent.
    out.secondUntouched = await p.evaluate(() => document.querySelector('[data-s="second"] [aria-roledescription="board"] ul').style.transform);
    // 7. Edge cases.
    out.cases = { empty: { ...(await view(p, 'empty')), text: await p.evaluate(() => document.querySelector('[data-s="empty"]').textContent.includes('This board is empty')) }, one: await view(p, 'one'), long: await view(p, 'long'), fifty: await view(p, 'fifty'), light: await view(p, 'light'), narrow: await view(p, 'narrow') };
    await p.locator(sel('fifty')).screenshot({ path: `${SHOT}/${fl}-fifty.jpg`, type: 'jpeg', quality: 70 });
    // 8. Narrow screens: no overflow.
    const size = p.viewportSize();
    for (const [w, h] of [[390, 844], [320, 700], [768, 900]]) {
      await p.setViewportSize({ width: w, height: h }); await p.waitForTimeout(350);
      out['overflowAt' + w] = await p.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    }
    if (size) await p.setViewportSize(size);
    await p.waitForTimeout(300);
    out.duplicateIds = await p.evaluate(() => { const ids = [...document.querySelectorAll('[id]')].map((e) => e.id); return ids.filter((x, i) => ids.indexOf(x) !== i).length; });
    out.smallTargets = await p.evaluate(() => [...document.querySelectorAll('#cg-test button')].filter((e) => { const r = e.getBoundingClientRect(); return r.width && (r.height < 44 || r.width < 44); }).map((e) => (e.getAttribute('aria-label') || e.textContent.trim()).slice(0, 16) + ':' + Math.round(e.getBoundingClientRect().width) + 'x' + Math.round(e.getBoundingClientRect().height)).slice(0, 8));
    out.clsTotal = await p.evaluate(() => Math.round(window.__cls * 1000) / 1000);
    return out;
  },
};
