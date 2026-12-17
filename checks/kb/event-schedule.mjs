// Keyboard / behaviour checks for EventSchedule. Returns plain facts.
const sel = (s) => `[data-s="${s}"]`;
const act = (p) => p.evaluate(() => { const a = document.activeElement; return a ? (a.getAttribute('role') || a.tagName.toLowerCase()) + '|' + (a.getAttribute('aria-pressed') ?? a.getAttribute('aria-selected') ?? '') + '|' + (a.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 40) : 'none'; });
// Facts about one instance: tabs, visible panel, sessions shown, stars, live region.
const state = (p, s) => p.evaluate((s) => {
  const root = document.querySelector(`[data-s="${s}"] section`);
  if (!root) return null;
  const tabs = [...root.querySelectorAll('[role="tab"]')];
  const on = tabs.find((t) => t.getAttribute('aria-selected') === 'true');
  const panel = on ? document.getElementById(on.getAttribute('aria-controls')) : null;
  const shownPanels = [...root.querySelectorAll('[role="tabpanel"]')].filter((x) => !x.hidden);
  const sessions = panel ? [...panel.querySelectorAll('li[data-tone]')] : [];
  return {
    selected: on ? on.textContent.replace(/\s+/g, ' ').trim() : null,
    tabindex0: tabs.filter((t) => t.tabIndex === 0).length,
    panelMatches: !!panel && shownPanels.length === 1 && shownPanels[0] === panel,
    sessions: sessions.length,
    breaks: panel ? [...panel.querySelectorAll('li')].filter((li) => li.children.length === 3 && li.firstElementChild?.getAttribute('aria-hidden') === 'true').length : 0,
    tracksShown: [...new Set(sessions.map((li) => li.querySelector('p')?.querySelector('span')?.textContent.trim() || '(none)'))],
    starred: sessions.filter((li) => li.hasAttribute('data-starred')).length,
    pressedSaves: panel ? panel.querySelectorAll('button[aria-pressed="true"]').length : 0,
    mineCount: [...root.querySelectorAll('button[aria-pressed]')].find((b) => b.textContent.includes('My schedule'))?.textContent.replace(/\s+/g, ' ').trim(),
    live: root.querySelector('[role="status"]')?.textContent.trim() || '',
    nowLine: panel ? panel.textContent.match(/Now\s*\d{1,2}:\d{2}/)?.[0] || null : null,
    onNow: panel ? [...panel.querySelectorAll('li[data-live]')].map((li) => li.querySelector('h4')?.textContent.slice(0, 30)) : [],
    clashes: panel ? [...panel.querySelectorAll('li[data-tone]')].map((li) => [...li.querySelectorAll('p')].find((x) => x.textContent.startsWith('Overlaps'))?.textContent).filter(Boolean) : [],
    emptyText: panel ? (panel.querySelector(':scope > div > p')?.textContent || '') : root.textContent.replace(/\s+/g, ' ').trim().slice(0, 120),
  };
}, s);

export default {
  async reduced(p) {
    const save = p.locator(`${sel('dark')} [role="tabpanel"]:not([hidden]) button[aria-pressed]`).first();
    await save.focus();
    await p.keyboard.press('Space');
    await p.waitForTimeout(50);
    const r = await p.evaluate(() => {
      const moving = [...document.querySelectorAll('[data-s="dark"] *')].filter((e) => { const cs = getComputedStyle(e); return cs.transitionDuration.split(',').some((d) => parseFloat(d) > 0) || (cs.animationName !== 'none' && parseFloat(cs.animationDuration) > 0); }).length;
      const tab = document.querySelector('[data-s="dark"] [role="tab"][aria-selected="true"] > span');
      return { elementsStillAnimating: moving, selectedTicketTransform: tab ? getComputedStyle(tab).transform : null };
    });
    await p.keyboard.press('Space');
    return r;
  },
  async exercise(p) {
    const tabs = p.locator('[data-s="dark"] [role="tab"]');
    await tabs.first().focus();
    for (const k of ['ArrowRight', 'ArrowRight', 'End', 'Home', 'ArrowLeft', 'Home']) { await p.keyboard.press(k); await p.waitForTimeout(60); }
    const saves = p.locator('[data-s="dark"] [role="tabpanel"]:not([hidden]) button[aria-pressed]');
    const n = Math.min(3, await saves.count());
    for (let i = 0; i < n; i++) { await saves.nth(i).click(); await p.waitForTimeout(120); }
    const chips = p.locator('[data-s="dark"] [role="group"] button');
    if (await chips.count() > 1) { await chips.nth(1).click(); await p.waitForTimeout(80); await chips.nth(0).click(); }
    const mine = p.locator('[data-s="dark"] button[aria-pressed]', { hasText: 'My schedule' });
    await mine.click(); await p.waitForTimeout(80); await mine.click();
    for (let i = 0; i < n; i++) { await saves.nth(i).click(); await p.waitForTimeout(60); }
    await p.waitForTimeout(700);
  },
  async keyboard(p, BASE, fl, SLUG, SHOT) {
    const out = {};
    await p.goto(`${BASE}/t/${fl}/${SLUG}`, { waitUntil: 'load' });
    await p.waitForTimeout(500);
    // 0. Server HTML: fixed times and days, <time datetime>, no "now" line without a now prop
    const html = await (await p.request.get(`${BASE}/t/${fl}/${SLUG}`)).text();
    out.ssrTimeTags = (html.match(/<time [^>]*datetime=/gi) || []).length;
    out.ssrHasKeynoteTime = html.includes('09:15–10:00');
    out.ssrVancouverTimes = /09:00 AM–10:30 AM|9:00 AM–10:30 AM/.test(html);
    out.ssrNowCount = (html.match(/>Now</g) || []).length;
    out.initial = await state(p, 'dark');
    // 1. Tabs: roving tabindex, arrows wrap, Home/End, focus follows
    await p.locator(`${sel('dark')} [role="tab"]`).first().focus();
    await p.keyboard.press('ArrowRight'); out.afterRight = await state(p, 'dark'); out.focusAfterRight = await act(p);
    await p.keyboard.press('End'); out.afterEnd = (await state(p, 'dark')).selected;
    await p.keyboard.press('ArrowRight'); out.wrapToFirst = (await state(p, 'dark')).selected;
    await p.keyboard.press('ArrowLeft'); out.wrapToLast = (await state(p, 'dark')).selected;
    await p.keyboard.press('Home'); out.home = await state(p, 'dark');
    await p.keyboard.press('Tab'); out.tabFromTablist = await act(p);
    // 2. Track filter with keyboard: chips are toggle buttons
    const chips = p.locator(`${sel('dark')} [role="group"] button`);
    out.chipLabels = await chips.allTextContents();
    await chips.nth(3).focus(); await p.keyboard.press('Enter'); await p.waitForTimeout(60);
    out.filterDesign = await state(p, 'dark');
    out.chipPressed = await chips.evaluateAll((b) => b.map((x) => x.getAttribute('aria-pressed')));
    await chips.nth(0).focus(); await p.keyboard.press('Space'); await p.waitForTimeout(60);
    out.filterCleared = (await state(p, 'dark')).sessions;
    // 3. Star sessions with the keyboard: aria-pressed, count, announcement
    const saves = p.locator(`${sel('dark')} [role="tabpanel"]:not([hidden]) button[aria-pressed]`);
    out.saveNames = await saves.evaluateAll((b) => b.slice(0, 2).map((x) => x.textContent.replace(/\s+/g, ' ').trim()));
    out.saveSizes = await saves.evaluateAll((b) => [...new Set(b.map((x) => { const r = x.getBoundingClientRect(); return Math.round(r.width) + 'x' + Math.round(r.height); }))]);
    await saves.nth(0).focus(); await p.keyboard.press('Space');
    await saves.nth(4).focus(); await p.keyboard.press('Enter');
    await p.waitForTimeout(800);
    out.afterStar = await state(p, 'dark');
    out.secondInstanceUntouched = (await state(p, 'dark2')).mineCount;
    await p.locator(sel('dark')).screenshot({ path: `${SHOT}/${fl}-starred.jpg`, type: 'jpeg', quality: 70 });
    // 4. My schedule shows only starred; other day shows the empty note
    const mine = p.locator(`${sel('dark')} button[aria-pressed]`, { hasText: 'My schedule' });
    await mine.focus(); await p.keyboard.press('Enter'); await p.waitForTimeout(60);
    out.mineOn = await state(p, 'dark');
    await p.locator(`${sel('dark')} [role="tab"]`).nth(2).click(); await p.waitForTimeout(60);
    out.mineOtherDay = await state(p, 'dark');
    out.showAllButton = await p.locator(`${sel('dark')} [role="tabpanel"]:not([hidden]) button`, { hasText: 'Show all sessions' }).count();
    await p.locator(`${sel('dark')} [role="tabpanel"]:not([hidden]) button`, { hasText: 'Show all sessions' }).click();
    out.afterShowAll = await state(p, 'dark');
    // 5. Unstar again with a click
    await p.locator(`${sel('dark')} [role="tab"]`).first().click();
    await saves.nth(0).click(); await saves.nth(4).click(); await p.waitForTimeout(100);
    out.unstarred = (await state(p, 'dark')).mineCount;
    // 6. Now marker and clashes come only from props (light case)
    out.light = await state(p, 'light');
    out.nowLinePosition = await p.evaluate(() => {
      const panel = document.querySelector('[data-s="light"] [role="tabpanel"]:not([hidden])');
      const now = [...panel.querySelectorAll('p')].find((x) => /^Now/.test(x.textContent.trim()));
      if (!now) return null;
      const all = [...panel.querySelectorAll('time')].map((t) => t.getAttribute('datetime'));
      const li = now.closest('li');
      return { slotTimeAfter: li?.querySelector('div time')?.getAttribute('datetime') || 'end', times: all.length };
    });
    await p.locator(sel('light')).scrollIntoViewIfNeeded();
    await p.screenshot({ path: `${SHOT}/${fl}-light-now.jpg`, type: 'jpeg', quality: 70 });
    out.nodecoDefaultDay = (await state(p, 'nodeco')).selected;
    out.dark2DefaultDay = (await state(p, 'dark2')).selected;
    out.dark2MinHeight = await p.evaluate(() => getComputedStyle(document.querySelector('[data-s="dark2"] section')).minHeight);
    // 7. Edge cases
    out.empty = (await state(p, 'empty')).emptyText;
    out.emptyTabs = await p.locator(`${sel('empty')} [role="tab"]`).count();
    out.one = await state(p, 'one');
    out.fifty = await p.evaluate(() => { const r = document.querySelector('[data-s="fifty"] section'); return { tabs: r.querySelectorAll('[role="tab"]').length, firstDaySessions: r.querySelectorAll('[role="tabpanel"]:not([hidden]) li[data-tone]').length }; });
    out.long = await state(p, 'long');
    out.duplicateIds = await p.evaluate(() => { const ids = [...document.querySelectorAll('[id]')].map((e) => e.id); return ids.filter((x, i) => ids.indexOf(x) !== i).length; });
    out.landmarkNames = await p.evaluate(() => [...document.querySelectorAll('#cg-test section[aria-labelledby]')].map((s) => document.getElementById(s.getAttribute('aria-labelledby'))?.textContent.slice(0, 30)));
    out.focusRing = await p.evaluate(() => { const b = document.querySelector('[data-s="dark"] [role="group"] button'); b.focus({ focusVisible: true }); const cs = getComputedStyle(b); return cs.outlineStyle + ' ' + cs.outlineWidth; });
    // 8. Narrow: no overflow, ticket and time stack
    const size = p.viewportSize();
    for (const w of [320, 390, 768]) {
      await p.setViewportSize({ width: w, height: 900 }); await p.waitForTimeout(250);
      out['overflowAt' + w] = await p.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    }
    await p.setViewportSize({ width: 320, height: 900 }); await p.waitForTimeout(200);
    out.saveSizeAt320 = await p.evaluate(() => { const b = document.querySelector('[data-s="long"] button[aria-pressed]'); const r = b.getBoundingClientRect(); return Math.round(r.width) + 'x' + Math.round(r.height); });
    await p.locator(sel('long')).scrollIntoViewIfNeeded();
    await p.screenshot({ path: `${SHOT}/${fl}-long-320.jpg`, type: 'jpeg', quality: 70 });
    if (size) await p.setViewportSize(size);
    return out;
  },
};
