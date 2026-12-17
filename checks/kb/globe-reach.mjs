// Keyboard / behaviour checks for GlobeReach. Returns plain facts.
// The component writes data-state (running | idle | paused | static), data-frames (every 6 frames),
// data-lon / data-lat (current view, degrees), data-active (highlighted city id) and data-dots on its root <section>.
const sel = (s) => `[data-s="${s}"]`;
const act = (p) => p.evaluate(() => { const a = document.activeElement; return a ? (a.getAttribute('role') || a.tagName.toLowerCase()) + '|' + (a.getAttribute('aria-label') || a.textContent || '').trim().slice(0, 40) + (a.getAttribute('aria-valuetext') ? '|' + a.getAttribute('aria-valuetext') : '') + (a.hasAttribute('aria-pressed') ? '|pressed=' + a.getAttribute('aria-pressed') : '') : 'none'; });
const info = (p, s) => p.evaluate((s) => {
  const r = document.querySelector(`[data-s="${s}"] section`);
  if (!r) return null;
  const st = r.querySelector('[role="slider"]');
  return {
    state: r.getAttribute('data-state'),
    frames: Number(r.getAttribute('data-frames') || 0),
    lon: Number(r.getAttribute('data-lon')),
    lat: Number(r.getAttribute('data-lat')),
    active: r.getAttribute('data-active') || '',
    dots: Number(r.getAttribute('data-dots') || 0),
    valuetext: st?.getAttribute('aria-valuetext'),
    pausePressed: r.querySelector('button[aria-label][aria-pressed]')?.getAttribute('aria-pressed') ?? null,
  };
}, s);
const lonDiff = (a, b) => ((((b - a + 180) % 360) + 360) % 360) - 180;

export default {
  async reduced(p) {
    const a = await info(p, 'dark');
    await p.waitForTimeout(700);
    const b = await info(p, 'dark');
    return {
      state: b?.state,
      framesAdvancedWhileReduced: (b?.frames ?? 0) - (a?.frames ?? 0),
      lonChangedWhileReduced: a?.lon !== b?.lon,
      pauseButtonsShown: await p.evaluate(() => [...document.querySelectorAll('#cg-test button[aria-label]')].filter((x) => getComputedStyle(x).display !== 'none').length),
    };
  },
  async exercise(p) {
    const stage = p.locator(`${sel('dark')} [role="slider"]`);
    await stage.scrollIntoViewIfNeeded();
    const box = await stage.boundingBox();
    if (box) {
      await p.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
      await p.mouse.down();
      await p.mouse.move(box.x + box.width / 2 + 120, box.y + box.height / 2 + 30, { steps: 8 });
      await p.mouse.up();
    }
    await stage.focus();
    await p.keyboard.press('ArrowRight');
    await p.keyboard.press('ArrowUp');
    await p.keyboard.press('Home');
    const city = p.locator(`${sel('dark')} ul button`).nth(3);
    if (await city.count()) { await city.hover(); await p.waitForTimeout(200); await city.click(); await city.click(); }
    const pause = p.locator(`${sel('dark')} button[aria-label]`).first();
    if (await pause.count()) { await pause.click(); await p.waitForTimeout(100); await pause.click(); }
    await p.waitForTimeout(200);
  },
  async keyboard(p, BASE, fl, SLUG, SHOT) {
    const out = {};
    await p.goto(`${BASE}/t/${fl}/${SLUG}`, { waitUntil: 'load' });
    await p.waitForTimeout(900);
    // 1. Real text list beside the globe; canvas hidden from assistive tech; slider semantics.
    out.structure = await p.evaluate(() => {
      const s = document.querySelector('[data-s="dark"] section');
      const st = s.querySelector('[role="slider"]');
      return {
        landmarkName: document.getElementById(s.getAttribute('aria-labelledby'))?.textContent.trim(),
        cityItems: s.querySelectorAll('ul')[0]?.querySelectorAll('li').length,
        routeItems: s.querySelectorAll('ul')[1]?.querySelectorAll('li').length,
        firstRouteText: s.querySelectorAll('ul')[1]?.querySelector('li')?.textContent.trim(),
        sampleNote: /sample/i.test(s.textContent),
        canvasHidden: s.querySelector('canvas')?.getAttribute('aria-hidden'),
        slider: { label: st?.getAttribute('aria-label'), tabindex: st?.getAttribute('tabindex'), valuetext: st?.getAttribute('aria-valuetext'), describedBy: document.getElementById(st?.getAttribute('aria-describedby'))?.textContent.trim() },
        touchAction: st ? getComputedStyle(st).touchAction : null,
      };
    });
    // 2. Runs by itself while on screen.
    await p.locator(sel('dark')).scrollIntoViewIfNeeded();
    const a = await info(p, 'dark'); await p.waitForTimeout(1000); const b = await info(p, 'dark');
    out.autoTurn = { state: b?.state, framesAdvanced: b.frames - a.frames, lonMoved: lonDiff(a.lon, b.lon), dots: b.dots };
    await p.locator(sel('dark')).screenshot({ path: `${SHOT}/${fl}-globe.jpg`, type: 'jpeg', quality: 70 });
    // 3. Arrow keys turn the globe when it has focus (Tab from the heading area onto it).
    await p.locator(`${sel('dark')} [role="slider"]`).focus();
    out.focusOnGlobe = await act(p);
    const k0 = await info(p, 'dark');
    await p.keyboard.press('ArrowRight'); await p.keyboard.press('ArrowRight');
    await p.waitForTimeout(700);
    const k1 = await info(p, 'dark');
    out.arrowRight = { before: k0.valuetext, after: k1.valuetext, lonMoved: lonDiff(k0.lon, k1.lon) };
    await p.keyboard.press('ArrowUp'); await p.waitForTimeout(600);
    const k2 = await info(p, 'dark');
    out.arrowUp = { latBefore: k1.lat, latAfter: k2.lat, valuetext: k2.valuetext };
    await p.waitForTimeout(800);
    const k3 = await info(p, 'dark');
    out.holdsStillWhileFocused = k3.lon === k2.lon;
    await p.keyboard.press('Shift+ArrowLeft'); await p.waitForTimeout(600);
    out.shiftArrowLeft = { lonMoved: lonDiff(k3.lon, (await info(p, 'dark')).lon) };
    await p.keyboard.press('Home'); await p.waitForTimeout(700);
    out.afterHome = (await info(p, 'dark')).valuetext;
    out.pageScrolledByArrows = await p.evaluate(() => window.scrollY);
    // 4. Hover and keyboard focus on a city highlight it and bring it round.
    const tokyo = p.locator(`${sel('dark')} ul button`, { hasText: 'Tokyo' });
    await tokyo.hover(); await p.waitForTimeout(1300);
    const h = await info(p, 'dark');
    out.hoverTokyo = { active: h.active, lon: h.lon, lat: h.lat, dataOn: await tokyo.getAttribute('data-on') };
    await p.locator(sel('dark')).screenshot({ path: `${SHOT}/${fl}-highlight.jpg`, type: 'jpeg', quality: 70 });
    await p.mouse.move(2, 2);
    const first = p.locator(`${sel('dark')} ul button`).first();
    await first.focus(); await p.keyboard.press('Tab'); await p.waitForTimeout(1200);
    const f = await info(p, 'dark');
    out.tabToSecondCity = { focus: await act(p), active: f.active, lon: f.lon };
    await p.keyboard.press('Enter'); out.pinnedAfterEnter = await act(p);
    await p.keyboard.press('Enter');
    // 5. Pause control by keyboard.
    const pause = p.locator(`${sel('dark')} button[aria-label]`).first();
    await pause.focus(); await p.keyboard.press('Enter'); await p.waitForTimeout(300);
    const q1 = await info(p, 'dark'); await p.waitForTimeout(800); const q2 = await info(p, 'dark');
    out.paused = { pressed: q2.pausePressed, state: q2.state, framesWhilePaused: q2.frames - q1.frames, lonMoved: lonDiff(q1.lon, q2.lon), focus: await act(p) };
    await p.keyboard.press('Space'); await p.waitForTimeout(3200);
    const q3 = await info(p, 'dark');
    out.resumed = { pressed: q3.pausePressed, state: q3.state, framesAdvanced: q3.frames - q2.frames };
    // 6. Mouse drag turns it (grab: drag right turns the surface right).
    const box = await p.locator(`${sel('dark')} [role="slider"]`).boundingBox();
    const d0 = await info(p, 'dark');
    await p.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
    await p.mouse.down();
    await p.mouse.move(box.x + box.width / 2 + 150, box.y + box.height / 2, { steps: 10 });
    const d1 = await info(p, 'dark');
    await p.mouse.up();
    out.drag = { lonMovedDuringDrag: lonDiff(d0.lon, d1.lon), valuetextAfter: (await info(p, 'dark')).valuetext };
    // 7. Reduced motion switched live: still globe, no loop, pause hidden, keys still turn it at once.
    await p.emulateMedia({ reducedMotion: 'reduce' }); await p.waitForTimeout(600);
    const r1 = await info(p, 'dark'); await p.waitForTimeout(700); const r2 = await info(p, 'dark');
    await p.locator(`${sel('dark')} [role="slider"]`).focus();
    await p.keyboard.press('ArrowLeft'); await p.waitForTimeout(150);
    const r3 = await info(p, 'dark');
    out.reducedLive = { state: r2.state, framesWhileReduced: r2.frames - r1.frames, lonStill: r1.lon === r2.lon, keyTurnsAtOnce: lonDiff(r2.lon, r3.lon), pauseDisplay: await pause.evaluate((e) => getComputedStyle(e).display) };
    await p.locator(sel('dark')).screenshot({ path: `${SHOT}/${fl}-reduced.jpg`, type: 'jpeg', quality: 70 });
    await p.emulateMedia({ reducedMotion: 'no-preference' }); await p.waitForTimeout(400);
    // 8. Off screen: the loop stops.
    await p.locator(sel('second')).scrollIntoViewIfNeeded(); await p.waitForTimeout(600);
    const o1 = await info(p, 'dark'); await p.waitForTimeout(500); const o2 = await info(p, 'dark');
    out.offscreen = { state: o2.state, framesAdvanced: o2.frames - o1.frames, second: (await info(p, 'second'))?.state };
    // 9. Edge cases.
    out.cases = await p.evaluate(() => {
      const q = (s) => document.querySelector(`[data-s="${s}"] section`);
      const lists = (s) => [...q(s).querySelectorAll('ul')].map((u) => u.querySelectorAll('li').length);
      return {
        empty: { lists: lists('empty'), text: q('empty').textContent.includes('No cities yet') },
        one: { lists: lists('one'), pauseButton: !!q('one').querySelector('button[aria-label]') },
        fifty: { lists: lists('fifty'), cityListScrolls: (() => { const u = q('fifty').querySelector('ul'); return u.scrollHeight > u.clientHeight; })() },
        long: { lists: lists('long') },
        pausedStart: q('paused').getAttribute('data-state'),
      };
    });
    const size = p.viewportSize();
    await p.setViewportSize({ width: 390, height: 844 }); await p.waitForTimeout(500);
    await p.locator(sel('dark')).scrollIntoViewIfNeeded(); await p.waitForTimeout(300);
    out.overflowAt390 = await p.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    await p.locator(sel('dark')).screenshot({ path: `${SHOT}/${fl}-390.jpg`, type: 'jpeg', quality: 70 });
    await p.setViewportSize({ width: 320, height: 700 }); await p.waitForTimeout(300);
    out.overflowAt320 = await p.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    if (size) await p.setViewportSize(size);
    await p.waitForTimeout(300);
    out.duplicateIds = await p.evaluate(() => { const ids = [...document.querySelectorAll('[id]')].map((e) => e.id); return ids.filter((x, i) => ids.indexOf(x) !== i).length; });
    out.smallTargets = await p.evaluate(() => [...document.querySelectorAll('#cg-test button')].filter((e) => { const r = e.getBoundingClientRect(); return r.width && (r.height < 44 || r.width < 44); }).map((e) => (e.textContent || e.getAttribute('aria-label')).trim().slice(0, 16) + ':' + Math.round(e.getBoundingClientRect().width) + 'x' + Math.round(e.getBoundingClientRect().height)).slice(0, 8));
    return out;
  },
};
