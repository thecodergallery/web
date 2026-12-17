// Keyboard / behaviour checks for HorizontalShowcase. Returns plain facts.
// The component writes data-mode (reel | stack) on its root <section>, --hs-p (0..1) on the root
// and --hs-run (px of sideways travel) on the track. Layout itself is decided in CSS.
const sel = (s) => `[data-s="${s}"]`;
const info = (p, s) => p.evaluate((s) => {
  const r = document.querySelector(`[data-s="${s}"] section`);
  if (!r) return null;
  const ul = r.querySelector('ul');
  const pin = ul?.parentElement;
  const track = pin?.parentElement;
  const t = track?.getBoundingClientRect();
  return {
    mode: r.getAttribute('data-mode'),
    p: Number(getComputedStyle(r).getPropertyValue('--hs-p') || 0),
    run: track ? getComputedStyle(track).getPropertyValue('--hs-run').trim() : null,
    pinPosition: pin ? getComputedStyle(pin).position : null,
    pinTop: pin ? Math.round(pin.getBoundingClientRect().top) : null,
    trackTop: t ? Math.round(t.top) : null,
    trackH: track ? Math.round(track.offsetHeight) : null,
    pinH: pin ? Math.round(pin.offsetHeight) : null,
    reelW: ul ? Math.round(ul.scrollWidth) : null,
    pinW: pin ? Math.round(pin.clientWidth) : null,
    transform: ul ? getComputedStyle(ul).transform : null,
    count: r.querySelector('header div[aria-hidden="true"] span')?.textContent ?? null,
    cards: ul ? ul.children.length : 0,
  };
}, s);
// Scroll the window so the dark track has travelled fraction f of its run.
const scrollTo = (p, s, f) => p.evaluate(({ s, f }) => {
  const track = document.querySelector(`[data-s="${s}"] section ul`)?.parentElement?.parentElement;
  if (!track) return;
  const run = track.offsetHeight - track.firstElementChild.offsetHeight;
  window.scrollTo({ top: window.scrollY + track.getBoundingClientRect().top + run * f, behavior: 'instant' });
}, { s, f });

export default {
  async reduced(p) {
    return p.evaluate(() => {
      const r = document.querySelector('[data-s="dark"] section');
      const ul = r.querySelector('ul');
      return { mode: r.getAttribute('data-mode'), pinPosition: getComputedStyle(ul.parentElement).position, transform: getComputedStyle(ul).transform, trackHeightMinusPin: ul.parentElement.parentElement.offsetHeight - ul.parentElement.offsetHeight, progressShown: getComputedStyle(r.querySelector('header div[aria-hidden="true"]')).display !== 'none' };
    });
  },
  async exercise(p) {
    await scrollTo(p, 'dark', 0.3); await p.waitForTimeout(150);
    await scrollTo(p, 'dark', 0.8); await p.waitForTimeout(150);
    const card = p.locator(`${sel('dark')} ul a`).nth(4);
    if (await card.count()) { await card.focus(); await p.waitForTimeout(150); await card.hover(); }
    await scrollTo(p, 'dark', 0); await p.waitForTimeout(150);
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
    // 1. Reel mode on a wide screen; the outer height is pinned view + sideways run (no extra gap).
    const a = await info(p, 'dark');
    out.start = a;
    out.heightMatchesRun = a ? a.trackH - a.pinH === a.reelW - a.pinW : null;
    // 2. Vertical scroll drives the reel; the view stays pinned.
    await scrollTo(p, 'dark', 0.5); await p.waitForTimeout(250);
    const m = await info(p, 'dark');
    out.half = { p: m.p, pinTop: m.pinTop, transform: m.transform, count: m.count };
    await p.screenshot({ path: `${SHOT}/${fl}-reel-half.jpg`, type: 'jpeg', quality: 70 });
    await scrollTo(p, 'dark', 1); await p.waitForTimeout(250);
    const e = await info(p, 'dark');
    out.end = { p: e.p, pinTop: e.pinTop, count: e.count };
    // 3. The wheel scrolls the page normally.
    const y0 = await p.evaluate(() => window.scrollY);
    await p.mouse.move(400, 400); await p.mouse.wheel(0, -300); await p.waitForTimeout(300);
    out.wheelScrollsPage = (await p.evaluate(() => window.scrollY)) - y0;
    // 4. Tab through the cards from the top: each focused card ends up visible.
    await scrollTo(p, 'dark', 0); await p.evaluate(() => window.scrollBy(0, -400)); await p.waitForTimeout(200);
    await p.locator(`${sel('dark')} header a`).focus();
    const tabs = [];
    for (let i = 0; i < 6; i++) {
      await p.keyboard.press('Tab'); await p.waitForTimeout(200);
      tabs.push(await p.evaluate(() => {
        const el = document.activeElement; const r = el.getBoundingClientRect();
        const s = el.closest('[data-s]')?.dataset.s;
        return { s, text: el.textContent.trim().replace(/\s+/g, ' ').slice(0, 24), visible: r.left >= -1 && r.right <= window.innerWidth + 1 && r.top >= -1 && r.bottom <= window.innerHeight + 1, left: Math.round(r.left), top: Math.round(r.top), p: Number(getComputedStyle(document.querySelector('[data-s="dark"] section')).getPropertyValue('--hs-p') || 0) };
      }));
    }
    out.tabThroughCards = tabs;
    await p.screenshot({ path: `${SHOT}/${fl}-tab-last.jpg`, type: 'jpeg', quality: 70 });
    await p.keyboard.press('Shift+Tab'); await p.waitForTimeout(200);
    out.shiftTabBack = await p.evaluate(() => { const r = document.activeElement.getBoundingClientRect(); return { text: document.activeElement.textContent.trim().slice(0, 24), visible: r.left >= -1 && r.right <= window.innerWidth + 1 }; });
    // 5. Reduced motion switched live: stacked list, no sticky, no transform, no tall gap.
    await p.emulateMedia({ reducedMotion: 'reduce' }); await p.waitForTimeout(400);
    const r = await info(p, 'dark');
    out.reducedLive = { mode: r.mode, pinPosition: r.pinPosition, transform: r.transform, gap: r.trackH - r.pinH, p: r.p };
    await p.locator(sel('dark')).screenshot({ path: `${SHOT}/${fl}-reduced.jpg`, type: 'jpeg', quality: 70 });
    await p.emulateMedia({ reducedMotion: 'no-preference' }); await p.waitForTimeout(400);
    out.backToReel = (await info(p, 'dark')).mode;
    // 6. Inside a scrolling box: found by itself, pins inside the box, progress follows the box scroll.
    await p.locator(sel('box')).scrollIntoViewIfNeeded(); await p.waitForTimeout(200);
    const bx = await p.evaluate(() => {
      const box = document.querySelector('[data-s="box"] > div');
      const track = box.querySelector('section ul').parentElement.parentElement;
      const run = track.offsetHeight - track.firstElementChild.offsetHeight;
      box.scrollTop += track.getBoundingClientRect().top - box.getBoundingClientRect().top + run / 2;
      return { run, boxH: box.clientHeight, pinH: track.firstElementChild.offsetHeight };
    });
    await p.waitForTimeout(250);
    out.inBox = { ...bx, ...(await p.evaluate(() => { const b = document.querySelector('[data-s="box"] > div'); const r = b.querySelector('section'); const pin = r.querySelector('ul').parentElement; return { p: Number(getComputedStyle(r).getPropertyValue('--hs-p') || 0), pinTopInBox: Math.round(pin.getBoundingClientRect().top - b.getBoundingClientRect().top), mode: r.getAttribute('data-mode') }; })) };
    await p.locator(sel('box')).screenshot({ path: `${SHOT}/${fl}-box.jpg`, type: 'jpeg', quality: 70 });
    // 7. Edge cases.
    out.cases = { empty: await p.evaluate(() => { const r = document.querySelector('[data-s="empty"] section'); return { hasList: !!r.querySelector('ul'), text: r.textContent.includes('No projects yet'), height: Math.round(r.offsetHeight) }; }), one: await info(p, 'one'), fifty: await info(p, 'fifty'), long: await info(p, 'long'), light: await info(p, 'light') };
    out.lightImages = await p.evaluate(() => [...document.querySelectorAll('[data-s="light"] img')].map((i) => i.getAttribute('alt')));
    out.lightNonLinkCard = await p.evaluate(() => [...document.querySelectorAll('[data-s="light"] li')].map((l) => !!l.querySelector('a')));
    // 8. Narrow screens: stacked, no overflow.
    const size = p.viewportSize();
    await p.setViewportSize({ width: 390, height: 844 }); await p.waitForTimeout(500);
    const n = await info(p, 'dark');
    out.at390 = { mode: n.mode, pinPosition: n.pinPosition, transform: n.transform, gap: n.trackH - n.pinH, overflow: await p.evaluate(() => document.documentElement.scrollWidth - window.innerWidth) };
    await p.locator(sel('dark')).screenshot({ path: `${SHOT}/${fl}-390.jpg`, type: 'jpeg', quality: 70 });
    await p.setViewportSize({ width: 320, height: 700 }); await p.waitForTimeout(300);
    out.overflowAt320 = await p.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    await p.setViewportSize({ width: 768, height: 900 }); await p.waitForTimeout(300);
    out.at768 = { mode: (await info(p, 'dark')).mode, overflow: await p.evaluate(() => document.documentElement.scrollWidth - window.innerWidth) };
    if (size) await p.setViewportSize(size);
    await p.waitForTimeout(300);
    out.duplicateIds = await p.evaluate(() => { const ids = [...document.querySelectorAll('[id]')].map((e) => e.id); return ids.filter((x, i) => ids.indexOf(x) !== i).length; });
    out.smallTargets = await p.evaluate(() => [...document.querySelectorAll('#cg-test a, #cg-test button')].filter((e) => { const r = e.getBoundingClientRect(); return r.width && (r.height < 44 || r.width < 44); }).map((e) => e.textContent.trim().slice(0, 16) + ':' + Math.round(e.getBoundingClientRect().width) + 'x' + Math.round(e.getBoundingClientRect().height)).slice(0, 8));
    out.clsTotal = await p.evaluate(() => Math.round(window.__cls * 1000) / 1000);
    return out;
  },
};
