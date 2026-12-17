// Keyboard / behaviour checks for CareersBoard. Returns plain facts.
const sel = (s) => `[data-s="${s}"]`;
const act = (p) => p.evaluate(() => { const a = document.activeElement; return a ? a.tagName.toLowerCase() + '|' + (a.getAttribute('aria-pressed') ?? (a.type === 'checkbox' ? String(a.checked) : '')) + '|' + (a.getAttribute('aria-label') || a.textContent || a.value || '').replace(/\s+/g, ' ').trim().slice(0, 40) : 'none'; });
const state = (p, s) => p.evaluate((s) => {
  const root = document.querySelector(`[data-s="${s}"] section`);
  if (!root) return null;
  const roles = [...root.querySelectorAll('details')];
  return {
    roles: roles.length,
    titles: roles.slice(0, 4).map((d) => d.querySelector('summary > span > span')?.textContent),
    teams: [...root.querySelectorAll('h3')].map((h) => h.textContent),
    marks: [...root.querySelectorAll('mark')].map((m) => m.textContent).slice(0, 6),
    open: roles.filter((d) => d.open).length,
    count: [...root.querySelectorAll('p')].find((x) => /^Showing/.test(x.textContent))?.textContent || null,
    live: root.querySelector('[role="status"]')?.textContent.trim() || '',
    pressed: [...root.querySelectorAll('button[aria-pressed="true"]')].map((b) => b.textContent.replace(/\s+/g, ' ').trim()),
    remote: root.querySelector('input[type="checkbox"]')?.checked ?? null,
    empty: [...root.querySelectorAll('p')].find((x) => /^No (roles|open)/.test(x.textContent))?.textContent || null,
  };
}, s);

export default {
  async reduced(p) {
    const sum = p.locator('[data-s="dark"] summary').first();
    await sum.focus();
    await p.keyboard.press('Enter');
    await p.locator('[data-s="dark"] input[type="search"]').fill('eng');
    await p.waitForTimeout(50);
    const r = await p.evaluate(() => {
      const moving = [...document.querySelectorAll('[data-s="dark"] *')].filter((e) => { const cs = getComputedStyle(e); return cs.transitionDuration.split(',').some((d) => parseFloat(d) > 0) || (cs.animationName !== 'none' && parseFloat(cs.animationDuration) > 0); }).length;
      return { elementsStillAnimating: moving };
    });
    await p.locator('[data-s="dark"] input[type="search"]').fill('');
    await sum.focus();
    await p.keyboard.press('Enter');
    return r;
  },
  async exercise(p) {
    const input = p.locator('[data-s="dark"] input[type="search"]');
    await input.focus();
    for (const ch of 'design') { await p.keyboard.type(ch); await p.waitForTimeout(40); }
    await p.waitForTimeout(700);
    await input.fill('');
    const chips = p.locator('[data-s="dark"] [role="group"] button');
    const n = Math.min(3, await chips.count());
    for (let i = 0; i < n; i++) { await chips.nth(i).click(); await p.waitForTimeout(60); await chips.nth(i).click(); }
    // The real box is visually hidden behind its drawn switch, so press the visible label, as a mouse user would.
    const lab = p.locator('[data-s="dark"] label:has(input[type="checkbox"])');
    await lab.click(); await p.waitForTimeout(80);
    globalThis.__cbOn = await p.locator('[data-s="dark"] input[type="checkbox"]').isChecked();
    await lab.click(); await p.waitForTimeout(80);
    globalThis.__cbOff = await p.locator('[data-s="dark"] input[type="checkbox"]').isChecked();
    const sums = p.locator('[data-s="dark"] summary');
    const k = Math.min(3, await sums.count());
    for (let i = 0; i < k; i++) { await sums.nth(i).click(); await p.waitForTimeout(120); await sums.nth(i).click(); }
    await p.waitForTimeout(800);
  },
  async keyboard(p, BASE, fl, SLUG, SHOT) {
    const out = {};
    await p.goto(`${BASE}/t/${fl}/${SLUG}`, { waitUntil: 'load' });
    await p.waitForTimeout(500);
    // 0. Server HTML: roles, native details/summary, apply links present
    const html = await (await p.request.get(`${BASE}/t/${fl}/${SLUG}`)).text();
    out.ssrDetails = (html.match(/<details/g) || []).length;
    out.ssrApplyLinks = (html.match(/href="#apply-/g) || []).length;
    out.ssrSampleLabel = html.includes('Sample data');
    out.initial = await state(p, 'dark');
    // 1. Search with real typing: filters title/team, highlights, count announced after a pause
    const input = p.locator(`${sel('dark')} input[type="search"]`);
    out.searchLabel = await input.evaluate((el) => el.labels?.[0]?.textContent || null);
    await input.focus();
    await p.keyboard.type('design', { delay: 40 });
    out.typedImmediate = await state(p, 'dark');
    await p.waitForTimeout(900);
    out.typedSettled = await state(p, 'dark');
    await p.locator(sel('dark')).screenshot({ path: `${SHOT}/${fl}-search.jpg`, type: 'jpeg', quality: 70 });
    await input.fill('');
    await p.keyboard.type('eng', { delay: 30 });
    await p.waitForTimeout(900);
    out.searchEng = await state(p, 'dark');
    // 2. No results: empty state, clear button restores everything
    await input.fill('');
    await p.keyboard.type('zzzz', { delay: 20 });
    await p.waitForTimeout(900);
    out.noResults = await state(p, 'dark');
    const clear = p.locator(`${sel('dark')} button`, { hasText: 'Clear search and filters' });
    out.clearButton = await clear.count();
    await clear.focus(); await p.keyboard.press('Enter');
    await p.waitForTimeout(900);
    out.afterClear = await state(p, 'dark');
    out.inputAfterClear = await input.inputValue();
    // 3. Chips by keyboard: aria-pressed toggles, filters combine (team AND location), remote switch by Space
    const chips = p.locator(`${sel('dark')} [role="group"] button`);
    out.chipLabels = await chips.evaluateAll((b) => b.map((x) => x.textContent.replace(/\s+/g, ' ').trim()));
    out.chipSizes = await chips.evaluateAll((b) => [...new Set(b.map((x) => Math.round(x.getBoundingClientRect().height)))]);
    await chips.nth(0).focus(); await p.keyboard.press('Enter');
    out.teamEngineering = await state(p, 'dark');
    const lisbon = p.locator(`${sel('dark')} [role="group"] button`, { hasText: 'Lisbon' });
    await lisbon.focus(); await p.keyboard.press('Space');
    out.engineeringLisbon = await state(p, 'dark');
    await chips.nth(0).focus(); await p.keyboard.press('Enter');
    await lisbon.focus(); await p.keyboard.press('Space');
    const remote = p.locator(`${sel('dark')} input[type="checkbox"]`);
    await remote.focus(); out.remoteFocus = await act(p);
    out.remoteRing = await p.evaluate(() => { const t = document.querySelector('[data-s="dark"] input[type="checkbox"]')?.nextElementSibling; return t ? getComputedStyle(t).outlineStyle + ' ' + getComputedStyle(t).outlineWidth : null; });
    await p.keyboard.press('Space');
    await p.waitForTimeout(900);
    out.remoteOnly = await state(p, 'dark');
    out.remoteTargetHeight = await p.evaluate(() => Math.round(document.querySelector('[data-s="dark"] input[type="checkbox"]').closest('label').getBoundingClientRect().height));
    await p.keyboard.press('Space');
    // 4. Role details: summary opens with Enter, apply link reachable with Tab
    const sum = p.locator(`${sel('dark')} summary`).first();
    await sum.focus(); out.summaryFocus = await act(p);
    await p.keyboard.press('Enter'); await p.waitForTimeout(400);
    out.afterEnter = (await state(p, 'dark')).open;
    await p.keyboard.press('Tab'); out.tabIntoDetails = await act(p);
    out.applyHref = await p.evaluate(() => document.activeElement?.getAttribute('href'));
    await p.locator(sel('dark')).screenshot({ path: `${SHOT}/${fl}-open.jpg`, type: 'jpeg', quality: 70 });
    await sum.focus(); await p.keyboard.press('Space'); await p.waitForTimeout(400);
    out.afterSpace = (await state(p, 'dark')).open;
    out.closedApplyHidden = await p.evaluate(() => { const a = document.querySelector('[data-s="dark"] details:not([open]) a'); return a ? a.checkVisibility() : null; });
    // 5. Instances are independent
    out.dark2 = await state(p, 'dark2');
    out.dark2MinHeight = await p.evaluate(() => getComputedStyle(document.querySelector('[data-s="dark2"] section')).minHeight);
    // 6. Edge cases
    out.empty = await state(p, 'empty');
    out.emptyLink = await p.evaluate(() => document.querySelector('[data-s="empty"] a')?.getAttribute('href') || null);
    out.one = await state(p, 'one');
    out.oneFilters = await p.locator(`${sel('one')} [role="group"]`).count();
    out.fifty = await state(p, 'fifty');
    out.long = await state(p, 'long');
    out.longNoLink = await p.evaluate(() => [...document.querySelectorAll('[data-s="long"] details')].map((d) => !!d.querySelector('a')));
    out.duplicateIds = await p.evaluate(() => { const ids = [...document.querySelectorAll('[id]')].map((e) => e.id); return ids.filter((x, i) => ids.indexOf(x) !== i).length; });
    out.landmarkNames = await p.evaluate(() => [...document.querySelectorAll('#cg-test section[aria-labelledby]')].map((s) => document.getElementById(s.getAttribute('aria-labelledby'))?.textContent.slice(0, 30)));
    // 7. Narrow: no overflow, open a long role at 320
    const size = p.viewportSize();
    for (const w of [320, 390, 768]) {
      await p.setViewportSize({ width: w, height: 900 }); await p.waitForTimeout(250);
      out['overflowAt' + w] = await p.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    }
    await p.setViewportSize({ width: 320, height: 900 }); await p.waitForTimeout(200);
    await p.locator(`${sel('long')} summary`).first().click(); await p.waitForTimeout(400);
    out.overflowAt320Open = await p.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    await p.locator(`${sel('long')} summary`).first().scrollIntoViewIfNeeded();
    await p.screenshot({ path: `${SHOT}/${fl}-long-320.jpg`, type: 'jpeg', quality: 70 });
    if (size) await p.setViewportSize(size);
    return out;
  },
};
