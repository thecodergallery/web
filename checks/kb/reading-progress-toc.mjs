// Keyboard / behaviour checks for ReadingProgressToc. Returns plain facts.
// The component writes --rpt-p (0..1) on its root, the percentage into the meter text,
// aria-current="location" on the active contents link and aria-expanded on the narrow toggle.
const sel = (s) => `[data-s="${s}"]`;
const state = (p, s) => p.evaluate((s) => {
  const sec = document.querySelector(`[data-s="${s}"]`);
  const root = sec?.querySelector('[data-theme]');
  if (!root) return null;
  const nav = root.querySelector('nav');
  const cur = root.querySelector('nav a[aria-current="location"]');
  const toggle = nav?.querySelector('button');
  const panel = toggle ? document.getElementById(toggle.getAttribute('aria-controls')) : null;
  return {
    links: root.querySelectorAll('nav a').length,
    current: cur ? cur.textContent.trim().slice(0, 40) : null,
    currentCount: root.querySelectorAll('[aria-current]').length,
    p: Number(getComputedStyle(root).getPropertyValue('--rpt-p') || 0),
    pct: [...root.querySelectorAll('nav span')].find((e) => /^\d+%$/.test(e.textContent.trim()))?.textContent ?? null,
    navTop: nav ? Math.round(nav.getBoundingClientRect().top) : null,
    navPosition: nav ? getComputedStyle(nav).position : null,
    toggleShown: toggle ? getComputedStyle(toggle).display !== 'none' : null,
    expanded: toggle ? toggle.getAttribute('aria-expanded') : null,
    panelShown: panel ? getComputedStyle(panel).display !== 'none' : null,
  };
}, s);
const act = (p) => p.evaluate(() => { const a = document.activeElement; return a ? a.tagName.toLowerCase() + '|' + (a.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 40) : 'none'; });
// Scroll the window so the i-th section of an instance sits `at` px from the top of the viewport.
const scrollToSection = (p, s, i, at = 60) => p.evaluate(({ s, i, at }) => {
  const el = document.querySelectorAll(`[data-s="${s}"] article section`)[i];
  if (el) window.scrollTo({ top: window.scrollY + el.getBoundingClientRect().top - at, behavior: 'instant' });
}, { s, i, at });

export default {
  async reduced(p) {
    return p.evaluate(() => {
      const all = [...document.querySelectorAll('[data-s="dark"] *')];
      const moving = all.filter((e) => { const cs = getComputedStyle(e); return parseFloat(cs.transitionDuration) > 0 || (cs.animationName !== 'none' && parseFloat(cs.animationDuration) > 0); }).length;
      return { elementsStillAnimating: moving };
    });
  },
  async exercise(p) {
    await scrollToSection(p, 'dark', 2); await p.waitForTimeout(200);
    await scrollToSection(p, 'dark', 5); await p.waitForTimeout(200);
    const link = p.locator(`${sel('dark')} nav a`).nth(1);
    if (await link.count()) { await link.focus(); await p.keyboard.press('Enter'); await p.waitForTimeout(200); }
    await p.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' })); await p.waitForTimeout(150);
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
    out.start = await state(p, 'dark');
    // 1. Links are real anchors that point at a section of the same instance; ids are unique on the page.
    out.anchors = await p.evaluate(() => {
      const root = document.querySelector('[data-s="dark"] [data-theme]');
      return [...root.querySelectorAll('nav a')].map((a) => { const h = a.getAttribute('href'); const t = h && h.startsWith('#') ? document.getElementById(decodeURIComponent(h.slice(1))) : null; return { href: h, targetInSameInstance: !!t && root.contains(t) && t.tagName === 'SECTION' }; });
    });
    out.duplicateIds = await p.evaluate(() => { const ids = [...document.querySelectorAll('[id]')].map((e) => e.id); return ids.filter((x, i) => ids.indexOf(x) !== i).length; });
    out.secondInstanceHrefsDiffer = await p.evaluate(() => document.querySelector('[data-s="dark"] nav a')?.getAttribute('href') !== document.querySelector('[data-s="second"] nav a')?.getAttribute('href'));
    // 2. Keyboard: Tab to the third link, Enter jumps there; the hash changes and that link becomes current.
    await p.locator(`${sel('dark')} nav a`).nth(1).focus();
    await p.keyboard.press('Tab');
    out.focusAfterTab = await act(p);
    const y0 = await p.evaluate(() => window.scrollY);
    await p.keyboard.press('Enter'); await p.waitForTimeout(600);
    out.afterEnter = { scrolled: (await p.evaluate(() => window.scrollY)) - y0, hash: await p.evaluate(() => location.hash), ...(await state(p, 'dark')) };
    out.afterEnterTargetTop = await p.evaluate(() => { const t = document.getElementById(decodeURIComponent(location.hash.slice(1))); return t ? Math.round(t.getBoundingClientRect().top) : null; });
    // 3. Scrolling: scrollspy follows, progress grows, contents stay stuck at stickyTop (16px).
    await scrollToSection(p, 'dark', 4); await p.waitForTimeout(500);
    out.atSection5 = await state(p, 'dark');
    await p.screenshot({ path: `${SHOT}/${fl}-scrolled.jpg`, type: 'jpeg', quality: 70 });
    await scrollToSection(p, 'dark', 1, 300); await p.waitForTimeout(500);
    out.backUpToSection2 = await state(p, 'dark');
    // End of the article: progress 1, last section current.
    await p.evaluate(() => { const a = document.querySelector('[data-s="dark"] article'); window.scrollTo({ top: window.scrollY + a.getBoundingClientRect().bottom - window.innerHeight, behavior: 'instant' }); });
    await p.waitForTimeout(500);
    out.atEnd = await state(p, 'dark');
    // 4. The wheel scrolls the page (nothing intercepts it).
    const yw = await p.evaluate(() => window.scrollY);
    await p.mouse.move(600, 400); await p.mouse.wheel(0, -400); await p.waitForTimeout(300);
    out.wheelScrollsPage = (await p.evaluate(() => window.scrollY)) - yw;
    // 5. Sticky inside wrapper divs (stickyTop 24) and inside a scrolling box.
    await scrollToSection(p, 'wrapper', 3); await p.waitForTimeout(500);
    out.wrapper = await state(p, 'wrapper');
    await p.locator(sel('box')).scrollIntoViewIfNeeded(); await p.waitForTimeout(200);
    await p.evaluate(() => { const box = document.querySelector('[data-s="box"] > div'); const sec = box.querySelectorAll('article section')[3]; box.scrollTop += sec.getBoundingClientRect().top - box.getBoundingClientRect().top - 40; });
    await p.waitForTimeout(500);
    out.box = { ...(await state(p, 'box')), navTopInBox: await p.evaluate(() => { const box = document.querySelector('[data-s="box"] > div'); return Math.round(box.querySelector('nav').getBoundingClientRect().top - box.getBoundingClientRect().top); }) };
    await p.locator(sel('box')).screenshot({ path: `${SHOT}/${fl}-box.jpg`, type: 'jpeg', quality: 70 });
    // 6. Narrow container: a disclosure button with aria-expanded; Escape closes and returns focus; choosing a link closes it.
    await scrollToSection(p, 'narrow', 1); await p.waitForTimeout(400);
    out.narrowClosed = await state(p, 'narrow');
    const tg = p.locator(`${sel('narrow')} nav button`);
    await tg.focus(); await p.keyboard.press('Enter'); await p.waitForTimeout(250);
    out.narrowOpen = await state(p, 'narrow');
    await p.screenshot({ path: `${SHOT}/${fl}-narrow-open.jpg`, type: 'jpeg', quality: 70 });
    await p.keyboard.press('Tab'); out.narrowTabTo = await act(p);
    await p.keyboard.press('Escape'); await p.waitForTimeout(200);
    out.narrowAfterEsc = { ...(await state(p, 'narrow')), focus: await act(p) };
    await p.keyboard.press('Enter'); await p.waitForTimeout(200);
    await p.locator(`${sel('narrow')} nav a`).nth(4).click(); await p.waitForTimeout(600);
    out.narrowAfterLinkClick = { ...(await state(p, 'narrow')), hash: await p.evaluate(() => location.hash), targetTop: await p.evaluate(() => { const t = document.getElementById(decodeURIComponent(location.hash.slice(1))); return t ? Math.round(t.getBoundingClientRect().top) : null; }) };
    // 7. Edge cases.
    out.cases = await p.evaluate(() => {
      const q = (s) => document.querySelector(`[data-s="${s}"] [data-theme]`);
      return {
        empty: { nav: !!q('empty').querySelector('nav'), text: q('empty').textContent.includes('Nothing to read here yet') },
        one: { links: q('one').querySelectorAll('nav a').length },
        long: { hrefs: [...q('long').querySelectorAll('nav a')].map((a) => a.getAttribute('href').split('-').slice(1).join('-').slice(0, 40)) },
        fifty: { links: q('fifty').querySelectorAll('nav a').length, listScrolls: (() => { const l = q('fifty').querySelector('nav ol'); return l.scrollHeight > l.clientHeight; })() },
      };
    });
    await scrollToSection(p, 'fifty', 39); await p.waitForTimeout(700);
    out.fiftyAt40 = { ...(await state(p, 'fifty')), activeVisibleInList: await p.evaluate(() => { const l = document.querySelector('[data-s="fifty"] nav ol'); const a = l.querySelector('[aria-current]'); if (!a) return null; const r = a.getBoundingClientRect(); const lr = l.getBoundingClientRect(); return r.top >= lr.top - 1 && r.bottom <= lr.bottom + 1; }) };
    await p.screenshot({ path: `${SHOT}/${fl}-fifty.jpg`, type: 'jpeg', quality: 70 });
    // 8. Reduced motion switched live.
    await p.emulateMedia({ reducedMotion: 'reduce' }); await p.waitForTimeout(200);
    out.reducedTransitions = await p.evaluate(() => [...document.querySelectorAll('[data-s="dark"] nav a, [data-s="dark"] nav li')].filter((e) => parseFloat(getComputedStyle(e).transitionDuration) > 0 || parseFloat(getComputedStyle(e, '::before').transitionDuration) > 0).length);
    await p.emulateMedia({ reducedMotion: 'no-preference' });
    // 9. Narrow screens: no overflow; toggle shown at 390.
    const size = p.viewportSize();
    for (const [w, h] of [[390, 844], [320, 700], [768, 900]]) {
      await p.setViewportSize({ width: w, height: h }); await p.waitForTimeout(350);
      out['at' + w] = { overflow: await p.evaluate(() => document.documentElement.scrollWidth - window.innerWidth), toggleShown: (await state(p, 'dark')).toggleShown };
    }
    if (size) await p.setViewportSize(size);
    await p.waitForTimeout(300);
    out.smallTargets = await p.evaluate(() => [...document.querySelectorAll('#cg-test a, #cg-test button')].filter((e) => { const r = e.getBoundingClientRect(); return r.width && r.height < 44; }).map((e) => e.textContent.trim().slice(0, 16) + ':' + Math.round(e.getBoundingClientRect().height)).slice(0, 8));
    out.clsTotal = await p.evaluate(() => Math.round(window.__cls * 1000) / 1000);
    return out;
  },
};
