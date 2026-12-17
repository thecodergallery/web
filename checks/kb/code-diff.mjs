// Keyboard / behaviour checks for CodeDiff. Returns plain facts.
const act = (p) => p.evaluate(() => { const a = document.activeElement; return a ? a.tagName.toLowerCase() + (a.getAttribute('role') ? '[' + a.getAttribute('role') + ']' : '') + '|' + (a.getAttribute('aria-label') || a.textContent || '').trim().slice(0, 40) : 'none'; });
const sel = (s) => `[data-s="${s}"]`;
const state = (p, s) => p.evaluate((s) => {
  const root = document.querySelector(`[data-s="${s}"]`);
  const shown = (e) => !!e && e.getClientRects().length > 0;
  const panes = [...root.querySelectorAll('[data-pane]')].filter(shown);
  return {
    pressed: [...root.querySelectorAll('[role="group"] button')].map((b) => b.textContent.trim() + '=' + b.getAttribute('aria-pressed')),
    visiblePanes: panes.map((x) => x.getAttribute('aria-label')),
    visibleLines: panes[0] ? panes[0].querySelectorAll('[data-kind]').length : 0,
    gapButtons: panes[0] ? [...panes[0].querySelectorAll('button')].map((b) => b.textContent.trim()) : [],
    srAdded: panes[0] ? [...panes[0].querySelectorAll('[data-kind="add"]')].filter((l) => l.textContent.includes('Added: ')).length : 0,
    srRemoved: panes[0] ? [...panes[0].querySelectorAll('[data-kind="del"]')].filter((l) => l.textContent.includes('Removed: ')).length : 0,
    signs: panes[0] ? [...new Set([...panes[0].querySelectorAll('[data-kind="add"],[data-kind="del"]')].map((l) => l.getAttribute('data-kind') + ':' + (l.querySelector('[aria-hidden="true"]')?.textContent.trim().slice(-1) || '')))] : [],
    stats: [...root.querySelectorAll('span')].map((x) => x.textContent).find((t) => / added, \d+ removed$/.test(t)) || '',
    notes: [...root.querySelectorAll('p')].filter(shown).map((x) => x.textContent.slice(0, 60)),
    live: root.querySelector('[role="status"]')?.textContent || '',
    copyLabel: [...root.querySelectorAll('button')].find((b) => /Cop/.test(b.textContent))?.textContent.trim() || '',
    rootWidth: Math.round(root.getBoundingClientRect().width),
  };
}, s);

export default {
  async reduced(p) {
    return p.evaluate(() => {
      const all = [...document.querySelectorAll('[data-s="dark"] *')];
      const moving = all.filter((e) => { const cs = getComputedStyle(e); return parseFloat(cs.transitionDuration) > 0 || (cs.animationName !== 'none' && parseFloat(cs.animationDuration) > 0); }).length;
      return { elementsStillAnimating: moving };
    });
  },
  async exercise(p) {
    await p.locator('[data-s="dark"] [role="group"] button').nth(1).click(); await p.waitForTimeout(120);
    await p.locator('[data-s="dark"] [role="group"] button').nth(0).click(); await p.waitForTimeout(120);
    const gap = p.locator('[data-s="big"] [data-pane] button').first();
    if (await gap.count()) { await gap.click(); await p.waitForTimeout(150); }
  },
  async keyboard(p, BASE, fl, SLUG, SHOT) {
    const out = {};
    const t0 = Date.now();
    await p.goto(`${BASE}/t/${fl}/${SLUG}`, { waitUntil: 'load' });
    out.loadMs = Date.now() - t0;
    await p.waitForTimeout(700);
    out.initial = await state(p, 'dark');
    // 1. Tab order in the header: Unified, Split, Copy, then the code pane.
    await p.locator(`${sel('dark')} [role="group"] button`).first().focus();
    out.focus0 = await act(p);
    await p.keyboard.press('Tab'); out.focus1 = await act(p);
    await p.keyboard.press('Enter'); await p.waitForTimeout(200);
    out.afterSplit = await state(p, 'dark');
    await p.screenshot({ path: `${SHOT}/${fl}-split.jpg`, type: 'jpeg', quality: 70 });
    await p.keyboard.press('Tab'); out.focus2 = await act(p);
    await p.keyboard.press('Tab'); out.focus3 = await act(p);
    await p.locator(`${sel('dark')} [role="group"] button`).first().focus();
    await p.keyboard.press('Space'); await p.waitForTimeout(150);
    out.backToUnified = (await state(p, 'dark')).pressed;
    // 2. Narrow container with split chosen falls back to unified.
    out.narrow = await state(p, 'narrow');
    // 3. Expand a folded run with the keyboard: focus moves to the pane, polite message.
    out.bigBefore = await state(p, 'big');
    const gap = p.locator(`${sel('big')} [data-pane] button`).first();
    await gap.focus(); out.gapFocus = await act(p);
    await p.keyboard.press('Enter'); await p.waitForTimeout(250);
    out.bigAfter = await state(p, 'big');
    out.focusAfterExpand = await act(p);
    out.rewrite = await state(p, 'rewrite');
    // 4. Copy new version: clipboard or the fallback box.
    await p.locator(`${sel('dark')} button`, { hasText: 'Copy new version' }).focus();
    await p.keyboard.press('Enter'); await p.waitForTimeout(300);
    out.afterCopy = await state(p, 'dark');
    out.fallbackBox = await p.evaluate(() => { const t = document.querySelector('[data-s="dark"] textarea'); return t ? { focused: document.activeElement === t, selected: t.selectionEnd - t.selectionStart, length: t.value.length } : null; });
    await p.waitForTimeout(2300);
    out.copyLabelLater = (await state(p, 'dark')).copyLabel;
    // 5. Edge cases and layout
    out.empty = await state(p, 'empty');
    out.identical = await state(p, 'identical');
    out.added = await state(p, 'added');
    out.removed = await state(p, 'removed');
    out.long = await p.evaluate(() => [...document.querySelectorAll('[data-s="long"] [data-pane]')].filter((x) => x.getClientRects().length).map((x) => ({ scrolls: x.scrollWidth > x.clientWidth, width: Math.round(x.clientWidth) })));
    await p.locator(sel('long')).scrollIntoViewIfNeeded();
    await p.screenshot({ path: `${SHOT}/${fl}-long.jpg`, type: 'jpeg', quality: 70 });
    out.pageOverflowX = await p.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth);
    out.duplicateIds = await p.evaluate(() => { const ids = [...document.querySelectorAll('[id]')].map((e) => e.id); return ids.filter((x, i) => ids.indexOf(x) !== i).length; });
    out.smallTargets = await p.evaluate(() => [...document.querySelectorAll('#cg-test button')].filter((e) => { const r = e.getBoundingClientRect(); return r.width && (r.height < 44 || r.width < 44); }).map((e) => e.textContent.trim().slice(0, 20) + ':' + Math.round(e.getBoundingClientRect().height)).slice(0, 8));
    return out;
  },
};
