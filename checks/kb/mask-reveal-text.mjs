// Keyboard / behaviour checks for MaskRevealText. Returns plain facts.
const sel = (s) => `[data-s="${s}"]`;
const act = (p) => p.evaluate(() => { const a = document.activeElement; return a ? a.tagName.toLowerCase() + '|' + (a.getAttribute('aria-label') || a.textContent || '').trim().slice(0, 40) : 'none'; });
const state = (p, s) => p.evaluate((s) => {
  const root = document.querySelector(`[data-s="${s}"] > div`);
  const text = root.querySelector('span');
  const cs = text ? getComputedStyle(text) : null;
  const r = root.getBoundingClientRect();
  return {
    js: root.hasAttribute('data-js'),
    state: root.dataset.state || '',
    pos: root.style.getPropertyValue('--mrt-pos'),
    fill: cs ? cs.webkitTextFillColor : '',
    clip: cs ? cs.backgroundClip || cs.webkitBackgroundClip : '',
    image: cs ? (cs.backgroundImage === 'none' ? 'none' : 'gradient') : '',
    height: Math.round(r.height * 10) / 10,
    width: Math.round(r.width * 10) / 10,
  };
}, s);
// Lowest contrast of every colour the gradient uses (stops, band, resting tone) against the section background, glow included.
const contrast = (p, s) => p.evaluate((s) => {
  const root = document.querySelector(`[data-s="${s}"] > div`);
  const cv = document.createElement('canvas');
  cv.width = cv.height = 1;
  const ctx = cv.getContext('2d', { willReadFrequently: true });
  const probe = document.createElement('span');
  root.appendChild(probe);
  const rgb = (css) => { probe.style.color = css; const c = getComputedStyle(probe).color; ctx.clearRect(0, 0, 1, 1); ctx.fillStyle = c; ctx.fillRect(0, 0, 1, 1); return [...ctx.getImageData(0, 0, 1, 1).data]; };
  const lum = ([r, g, b]) => [r, g, b].map((v) => { v /= 255; return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }).reduce((a, v, i) => a + v * [0.2126, 0.7152, 0.0722][i], 0);
  const ratio = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
  const bg = rgb('var(--mrt-bg)');
  const glow = rgb('var(--mrt-glow)');
  const a = glow[3] / 255;
  const glowed = [0, 1, 2].map((i) => Math.round(glow[i] * a + bg[i] * (1 - a)));
  const out = {};
  for (const name of ['c1', 'c2', 'c3', 'band', 'dim', 'fg']) {
    const c = rgb(`var(--mrt-${name})`);
    out[name] = Math.round(Math.min(ratio(c, bg), ratio(c, glowed)) * 100) / 100;
  }
  probe.remove();
  return out;
}, s);

export default {
  async reduced(p) {
    await p.waitForTimeout(300);
    const dark = await state(p, 'dark');
    const loop1 = await state(p, 'loop');
    await p.waitForTimeout(500);
    const loop2 = await state(p, 'loop');
    return {
      darkPos: dark.pos,
      darkState: dark.state,
      loopPos: loop2.pos,
      loopMoves: loop1.pos !== loop2.pos,
      pauseVisibility: await p.evaluate(() => getComputedStyle(document.querySelector('[data-s="loop"] button')).visibility),
      laterPosBeforeScroll: (await state(p, 'later')).pos,
    };
  },
  async exercise(p) {
    await p.locator(sel('loop')).scrollIntoViewIfNeeded();
    const b = p.locator(`${sel('loop')} button`);
    await b.click();
    await p.waitForTimeout(150);
    await b.click();
    await p.locator(sel('later')).scrollIntoViewIfNeeded();
    await p.waitForTimeout(400);
    await p.evaluate(() => window.scrollTo(0, 0));
    await p.waitForTimeout(200);
  },
  async keyboard(p, BASE, fl, SLUG, SHOT) {
    const out = {};
    await p.goto(`${BASE}/t/${fl}/${SLUG}`, { waitUntil: 'load' });
    await p.waitForTimeout(150);
    // 1. Early: gradient on, resting tone, reveal not finished; size noted for the shift check.
    const early = await state(p, 'dark');
    out.early = { js: early.js, pos: early.pos, state: early.state };
    out.laterBeforeScroll = await state(p, 'later');
    await p.waitForTimeout(2400);
    const done = await state(p, 'dark');
    out.darkDone = { state: done.state, pos: done.pos, fill: done.fill, clip: done.clip, image: done.image };
    out.layoutShiftPx = Math.max(Math.abs(done.height - early.height), Math.abs(done.width - early.width));
    await p.locator(sel('dark')).screenshot({ path: `${SHOT}/${fl}-revealed.jpg`, type: 'jpeg', quality: 70 });
    // 2. One string for screen readers, real selectable text.
    out.ariaDark = await p.locator(sel('dark')).ariaSnapshot();
    out.ariaH1 = await p.locator(sel('h1')).ariaSnapshot();
    out.selection = await p.evaluate(() => {
      const span = document.querySelector('[data-s="dark"] h2 > span');
      const range = document.createRange();
      range.selectNodeContents(span);
      const s = window.getSelection();
      s.removeAllRanges();
      s.addRange(range);
      const got = s.toString();
      s.removeAllRanges();
      return { equalsText: got === span.textContent, userSelect: getComputedStyle(span).userSelect, childElements: span.children.length };
    });
    // 3. Readable colours in both themes (every gradient colour vs background and glow).
    out.contrastDark = await contrast(p, 'dark');
    out.contrastLight = await contrast(p, 'light');
    // 4. Solid colour fallbacks: before JS (no data-js) and forced colours.
    out.withoutJs = await p.evaluate(() => {
      const root = document.querySelector('[data-s="nodeco"] > div');
      root.removeAttribute('data-js');
      const cs = getComputedStyle(root.querySelector('span'));
      const r = { fill: cs.webkitTextFillColor, color: cs.color, image: cs.backgroundImage };
      root.setAttribute('data-js', '');
      return r;
    });
    await p.emulateMedia({ forcedColors: 'active' });
    out.forcedColors = await p.evaluate(() => { const cs = getComputedStyle(document.querySelector('[data-s="dark"] h2 > span')); return { fill: cs.webkitTextFillColor, color: cs.color, image: cs.backgroundImage }; });
    await p.emulateMedia({ forcedColors: 'none' });
    // 5. Loop: Tab reaches the pause button; Enter pauses (position frozen), Space resumes.
    await p.locator(sel('loop')).scrollIntoViewIfNeeded();
    await p.waitForTimeout(500);
    const l1 = (await state(p, 'loop')).pos;
    await p.waitForTimeout(250);
    const l2 = (await state(p, 'loop')).pos;
    out.loopMoving = l1 !== l2;
    await p.locator(sel('loop')).screenshot({ path: `${SHOT}/${fl}-loop-mid.jpg`, type: 'jpeg', quality: 70 });
    await p.evaluate(() => { const s = document.querySelector('[data-s="nodeco"]'); s.setAttribute('tabindex', '-1'); s.focus(); });
    await p.keyboard.press('Tab');
    out.tabFromNodeco = await act(p);
    await p.keyboard.press('Enter');
    out.afterPauseLabel = await p.evaluate(() => document.querySelector('[data-s="loop"] button').textContent.trim());
    const pz1 = (await state(p, 'loop')).pos;
    await p.waitForTimeout(500);
    const pz2 = (await state(p, 'loop')).pos;
    out.pausedFrozen = pz1 === pz2;
    out.pauseFocusRing = await p.evaluate(() => { const cs = getComputedStyle(document.activeElement); return cs.outlineStyle + ' ' + cs.outlineWidth; });
    out.pauseSize = await p.evaluate(() => { const r = document.querySelector('[data-s="loop"] button').getBoundingClientRect(); return [Math.round(r.width), Math.round(r.height)]; });
    await p.keyboard.press('Space');
    out.afterResumeLabel = await p.evaluate(() => document.querySelector('[data-s="loop"] button').textContent.trim());
    await p.waitForTimeout(300);
    out.resumedMoving = (await state(p, 'loop')).pos !== pz2;
    out.onceHasNoButton = await p.evaluate(() => !document.querySelector('[data-s="dark"] button'));
    // 6. Reduced motion reacts live: loop jumps to the final state and its button hides; then resumes.
    await p.emulateMedia({ reducedMotion: 'reduce' });
    await p.waitForTimeout(250);
    const r1 = await state(p, 'loop');
    await p.waitForTimeout(400);
    const r2 = await state(p, 'loop');
    out.liveReduced = { pos: r2.pos, frozen: r1.pos === r2.pos, pauseVisibility: await p.evaluate(() => getComputedStyle(document.querySelector('[data-s="loop"] button')).visibility) };
    await p.emulateMedia({ reducedMotion: 'no-preference' });
    await p.waitForTimeout(400);
    out.resumesAfterReducedOff = (await state(p, 'loop')).pos !== r2.pos;
    // 7. Starts only when on screen.
    out.laterBeforeScrollPos = out.laterBeforeScroll.pos;
    await p.locator(sel('later')).scrollIntoViewIfNeeded();
    await p.waitForTimeout(1300);
    const later = await state(p, 'later');
    out.laterAfterScroll = { pos: later.pos, state: later.state };
    // 8. 320px: no horizontal overflow, long word wraps.
    const size = p.viewportSize();
    await p.setViewportSize({ width: 320, height: 800 });
    await p.waitForTimeout(300);
    out.overflowAt320 = await p.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    await p.locator(sel('long')).scrollIntoViewIfNeeded();
    await p.locator(sel('long')).screenshot({ path: `${SHOT}/${fl}-long-320.jpg`, type: 'jpeg', quality: 70 });
    if (size) await p.setViewportSize(size);
    // 9. Edge cases and independence.
    out.emptyHasHeading = await p.evaluate(() => !!document.querySelector('[data-s="empty"] :is(h1,h2,h3,h4,h5,h6,p)'));
    out.oneText = await p.evaluate(() => document.querySelector('[data-s="one"] h2')?.textContent || '');
    out.secondTheme = await p.evaluate(() => document.querySelector('[data-s="second"] > div').dataset.theme);
    out.duplicateIds = await p.evaluate(() => { const ids = [...document.querySelectorAll('[id]')].map((e) => e.id); return ids.filter((x, i) => ids.indexOf(x) !== i).length; });
    return out;
  },
};
