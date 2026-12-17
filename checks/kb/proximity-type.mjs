// Keyboard / behaviour checks for ProximityType. Returns plain facts.
const sel = (s) => `[data-s="${s}"]`;
const act = (p) => p.evaluate(() => { const a = document.activeElement; return a ? a.tagName.toLowerCase() + '|' + (a.getAttribute('aria-label') || a.textContent || '').trim().slice(0, 40) : 'none'; });
// Per-letter state of one section: the swell value written by JS, the cell boxes (which must never move) and the heading box.
const snap = (p, s) => p.evaluate((s) => {
  const root = document.querySelector(`[data-s="${s}"] > div`);
  const glyphs = [...root.querySelectorAll('[aria-hidden="true"] > span > span > span > span:last-child')];
  const cells = glyphs.map((g) => g.parentElement);
  const title = root.querySelector('h1,h2,h3,h4,h5,h6,p');
  const ps = glyphs.map((g) => parseFloat(g.style.getPropertyValue('--p') || '0'));
  const hot = ps.indexOf(Math.max(...ps, 0));
  return {
    mode: root.dataset.mode || '',
    swollen: ps.filter((v) => v > 0.01).length,
    maxP: Math.max(0, ...ps),
    hotVariation: hot >= 0 && glyphs[hot] ? getComputedStyle(glyphs[hot]).fontVariationSettings : '',
    hotTransform: hot >= 0 && glyphs[hot] ? getComputedStyle(glyphs[hot]).transform : '',
    cells: cells.map((c) => { const r = c.getBoundingClientRect(); return [Math.round(r.left * 10) / 10, Math.round(r.top * 10) / 10, Math.round(r.width * 10) / 10]; }),
    titleHeight: title ? Math.round(title.getBoundingClientRect().height * 10) / 10 : 0,
    glow: root.style.getPropertyValue('--glow'),
  };
}, s);
const centre = (p, s) => p.evaluate((s) => { const h = document.querySelector(`[data-s="${s}"] [aria-hidden="true"]`); const r = h.getBoundingClientRect(); return { x: r.left + r.width * 0.35, y: r.top + r.height / 2 }; }, s);
const maxShift = (a, b) => a.cells.reduce((m, c, i) => { const d = b.cells[i]; return d ? Math.max(m, Math.abs(c[0] - d[0]), Math.abs(c[1] - d[1]), Math.abs(c[2] - d[2])) : m; }, 0);
const countRaf = async (p, ms) => {
  await p.evaluate(() => { window.__pxtRaf = 0; if (!window.__pxtRafWrapped) { const o = window.requestAnimationFrame.bind(window); window.requestAnimationFrame = (cb) => { window.__pxtRaf++; return o(cb); }; window.__pxtRafWrapped = true; } });
  await p.waitForTimeout(ms);
  return p.evaluate(() => window.__pxtRaf);
};

export default {
  async reduced(p) {
    const out = {};
    await p.mouse.move(2, 2);
    await p.waitForTimeout(300);
    out.pauseVisibility = await p.evaluate(() => { const b = document.querySelector('[data-s="idle"] button'); return b ? getComputedStyle(b).visibility : 'none'; });
    const a = await snap(p, 'idle');
    await p.waitForTimeout(500);
    const b = await snap(p, 'idle');
    out.idleWaveMoves = a.swollen > 0 || b.swollen > 0 || a.maxP !== b.maxP;
    // Pointer still swells letters (user-driven) but without scale in the fallback.
    const sf = await centre(p, 'static-font');
    await p.mouse.move(sf.x, sf.y);
    await p.waitForTimeout(120);
    const s = await snap(p, 'static-font');
    out.fallbackHoverTransform = s.hotTransform;
    out.fallbackHoverSwollen = s.swollen;
    await p.mouse.move(2, 2);
    out.elementsStillTransitioning = await p.evaluate(() => [...document.querySelectorAll('#cg-test *')].filter((e) => parseFloat(getComputedStyle(e).transitionDuration) > 0 || (getComputedStyle(e).animationName !== 'none' && parseFloat(getComputedStyle(e).animationDuration) > 0)).length);
    return out;
  },
  async exercise(p) {
    for (const s of ['dark', 'light', 'static-font', 'long', 'fifty']) {
      const c = await centre(p, s);
      await p.mouse.move(c.x - 80, c.y, { steps: 4 });
      await p.mouse.move(c.x + 120, c.y + 10, { steps: 6 });
    }
    await p.mouse.move(2, 2);
    const b = p.locator(`${sel('idle')} button`);
    await b.click();
    await p.waitForTimeout(100);
    await b.click();
    await p.waitForTimeout(200);
  },
  async keyboard(p, BASE, fl, SLUG, SHOT) {
    const out = {};
    await p.goto(`${BASE}/t/${fl}/${SLUG}`, { waitUntil: 'load' });
    await p.waitForTimeout(800);
    await p.mouse.move(2, 2);
    // 1. Screen readers get the text once; the per-letter layer is hidden.
    out.ariaDark = await p.locator(sel('dark')).ariaSnapshot();
    out.ariaH1 = await p.locator(sel('h1')).ariaSnapshot();
    out.headingTag = await p.evaluate(() => document.querySelector('[data-s="h1"] h1') ? 'h1' : 'missing');
    out.visualLayerHidden = await p.evaluate(() => [...document.querySelectorAll('#cg-test section > div > :is(h1,h2,h3,h4,h5,h6,p)')].every((h) => h.querySelector(':scope > [aria-hidden="true"]')));
    out.srTextDark = await p.evaluate(() => document.querySelector('[data-s="dark"] h2 > span:first-child')?.textContent || '');
    // 2. Variable font or fallback, as detected in this browser.
    out.modeDefaultFont = (await snap(p, 'dark')).mode;
    out.modeStaticSerif = (await snap(p, 'static-font')).mode;
    // 3. Pointer near: letters swell, nothing reflows.
    const before = await snap(p, 'dark');
    const c = await centre(p, 'dark');
    await p.mouse.move(c.x - 60, c.y, { steps: 3 });
    await p.mouse.move(c.x, c.y, { steps: 3 });
    await p.waitForTimeout(450);
    const hover = await snap(p, 'dark');
    out.hover = { swollen: hover.swollen, maxP: hover.maxP, variation: hover.hotVariation, transform: hover.hotTransform, glow: hover.glow, letters: hover.cells.length };
    out.hoverMaxCellShiftPx = maxShift(before, hover);
    out.hoverTitleHeightChange = Math.abs(before.titleHeight - hover.titleHeight);
    await p.locator(sel('dark')).screenshot({ path: `${SHOT}/${fl}-hover.jpg`, type: 'jpeg', quality: 70 });
    // Fallback font under the pointer
    const sfBefore = await snap(p, 'static-font');
    const sf = await centre(p, 'static-font');
    await p.mouse.move(sf.x, sf.y, { steps: 4 });
    await p.waitForTimeout(450);
    const sfHover = await snap(p, 'static-font');
    out.fallbackHover = { mode: sfHover.mode, swollen: sfHover.swollen, transform: sfHover.hotTransform };
    out.fallbackMaxCellShiftPx = maxShift(sfBefore, sfHover);
    await p.locator(sel('static-font')).screenshot({ path: `${SHOT}/${fl}-fallback-hover.jpg`, type: 'jpeg', quality: 70 });
    // 4. Pointer leaves: letters settle back and the loop stops.
    await p.mouse.move(2, 2);
    await p.waitForTimeout(900);
    const away = await snap(p, 'dark');
    out.afterLeave = { swollen: away.swollen, glow: away.glow };
    // 5. Keyboard: Tab reaches the idle wave's pause button, Enter pauses it.
    await p.locator(sel('idle')).scrollIntoViewIfNeeded();
    await p.evaluate(() => { document.activeElement?.blur?.(); document.querySelector('[data-s="nodeco"]').setAttribute('tabindex', '-1'); document.querySelector('[data-s="nodeco"]').focus(); });
    await p.keyboard.press('Tab');
    out.tabFromNodeco = await act(p);
    const w1 = await snap(p, 'idle');
    await p.waitForTimeout(400);
    const w2 = await snap(p, 'idle');
    out.idleWaveMoving = w1.cells.length > 0 && (w1.maxP !== w2.maxP || w1.swollen !== w2.swollen || w1.swollen > 0);
    out.idleWaveShiftPx = maxShift(w1, w2);
    await p.keyboard.press('Enter');
    out.afterPauseLabel = await p.evaluate(() => document.querySelector('[data-s="idle"] button').textContent.trim());
    await p.waitForTimeout(900);
    const w3 = await snap(p, 'idle');
    await p.waitForTimeout(400);
    const w4 = await snap(p, 'idle');
    out.pausedStill = w3.maxP === w4.maxP && w4.swollen === 0;
    out.pauseFocusRing = await p.evaluate(() => { const b = document.activeElement; const cs = getComputedStyle(b); return cs.outlineStyle + ' ' + cs.outlineWidth; });
    out.pauseSize = await p.evaluate(() => { const r = document.querySelector('[data-s="idle"] button').getBoundingClientRect(); return [Math.round(r.width), Math.round(r.height)]; });
    // With nothing moving (pointer away, wave paused) no frames are requested.
    out.rafCallsWhileIdle = await countRaf(p, 600);
    await p.keyboard.press('Space');
    out.afterResumeLabel = await p.evaluate(() => document.querySelector('[data-s="idle"] button').textContent.trim());
    // 6. Touch: a finger down near the text swells it; lifting releases it. Page keeps vertical panning.
    out.touchAction = await p.evaluate(() => getComputedStyle(document.querySelector('[data-s="light"] > div')).touchAction);
    await p.locator(sel('light')).scrollIntoViewIfNeeded();
    const t = await centre(p, 'light');
    await p.evaluate(({ x, y }) => window.dispatchEvent(new PointerEvent('pointerdown', { clientX: x, clientY: y, pointerType: 'touch', bubbles: true })), t);
    await p.waitForTimeout(400);
    out.touchSwollen = (await snap(p, 'light')).swollen;
    await p.locator(sel('light')).screenshot({ path: `${SHOT}/${fl}-light-touch.jpg`, type: 'jpeg', quality: 70 });
    await p.evaluate(({ x, y }) => window.dispatchEvent(new PointerEvent('pointerup', { clientX: x, clientY: y, pointerType: 'touch', bubbles: true })), t);
    await p.waitForTimeout(900);
    out.touchReleased = (await snap(p, 'light')).swollen === 0;
    // 7. Long text wraps by words; no horizontal overflow at 320px.
    const size = p.viewportSize();
    await p.setViewportSize({ width: 320, height: 800 });
    await p.waitForTimeout(400);
    out.overflowAt320 = await p.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    out.wordsSplitAcrossLines = await p.evaluate(() => {
      const root = document.querySelector('[data-s="long"] > div');
      const words = [...root.querySelectorAll('[aria-hidden="true"] > span > span')];
      const box = root.querySelector('[aria-hidden="true"]').getBoundingClientRect();
      return words.filter((w) => { const tops = new Set([...w.children].map((c) => Math.round(c.getBoundingClientRect().top))); return tops.size > 1 && w.getBoundingClientRect().width < box.width - 1; }).map((w) => w.textContent.slice(0, 20) + '…').slice(0, 5);
    });
    await p.locator(sel('long')).screenshot({ path: `${SHOT}/${fl}-long-320.jpg`, type: 'jpeg', quality: 70 });
    if (size) await p.setViewportSize(size);
    // 8. Edge cases and independence.
    out.emptyHasHeading = await p.evaluate(() => !!document.querySelector('[data-s="empty"] :is(h1,h2,h3,h4,h5,h6,p)'));
    out.oneLetterCount = (await snap(p, 'one')).cells.length;
    out.fiftyWords = await p.evaluate(() => document.querySelectorAll('[data-s="fifty"] [aria-hidden="true"] > span').length);
    out.secondTheme = await p.evaluate(() => document.querySelector('[data-s="second"] > div').dataset.theme);
    out.duplicateIds = await p.evaluate(() => { const ids = [...document.querySelectorAll('[id]')].map((e) => e.id); return ids.filter((x, i) => ids.indexOf(x) !== i).length; });
    return out;
  },
};
