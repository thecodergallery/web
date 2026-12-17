// Keyboard / behaviour checks for PollCard. Returns plain facts.
const act = (p) => p.evaluate(() => { const a = document.activeElement; if (!a) return 'none'; const own = a.closest('label')?.textContent || a.getAttribute('aria-label') || a.textContent || ''; return a.tagName.toLowerCase() + (a.type ? ':' + a.type : '') + (a.type === 'radio' ? (a.checked ? '[x]' : '[ ]') : '') + '|' + own.trim().slice(0, 40) + '|in:' + (a.closest('[data-s]')?.getAttribute('data-s') || ''); });
const sel = (s) => `[data-s="${s}"]`;
const state = (p, s) => p.evaluate((s) => {
  const root = document.querySelector(`[data-s="${s}"]`);
  const card = root.querySelector('section');
  const rows = [...root.querySelectorAll('li')];
  const pcts = rows.map((li) => parseInt((li.textContent.match(/(\d+)\s?%/) || [])[1] ?? 'NaN', 10));
  const btn = root.querySelector('button');
  return {
    radios: root.querySelectorAll('input[type="radio"]').length,
    checked: [...root.querySelectorAll('input[type="radio"]')].findIndex((r) => r.checked),
    fieldsetLegend: root.querySelector('fieldset > legend')?.textContent.slice(0, 40) || '',
    rows: rows.map((li) => li.textContent.trim()).slice(0, 10),
    pctSum: rows.length ? pcts.reduce((a, b) => a + b, 0) : null,
    mineRows: rows.filter((li) => li.textContent.includes('Your vote')).map((li) => li.textContent.split(' — ')[0]),
    button: btn ? { text: btn.textContent.trim(), ariaDisabled: btn.getAttribute('aria-disabled'), disabled: btn.disabled } : null,
    ariaBusy: card?.getAttribute('aria-busy') || null,
    alert: root.querySelector('[role="alert"]')?.textContent || '',
    status: [...root.querySelectorAll('[role="status"]')].map((x) => x.textContent),
    name: card ? document.getElementById(card.getAttribute('aria-labelledby'))?.textContent.slice(0, 50) : '',
    fillScales: [...root.querySelectorAll('li > span[aria-hidden="true"]')].map((f) => getComputedStyle(f).transform).slice(0, 4),
  };
}, s);

export default {
  async reduced(p) {
    return p.evaluate(() => {
      const all = [...document.querySelectorAll('[data-s="dark"] *, [data-s="voted"] *, [data-s="loading"] *')];
      const moving = all.filter((e) => { const cs = getComputedStyle(e); return parseFloat(cs.transitionDuration) > 0 || (cs.animationName !== 'none' && parseFloat(cs.animationDuration) > 0); }).length;
      return { elementsStillAnimating: moving };
    });
  },
  async exercise(p) {
    const r = p.locator('[data-s="second"] input[type="radio"]');
    if (await r.count()) {
      await r.nth(2).click(); await p.waitForTimeout(80);
      await p.locator('[data-s="second"] button[type="submit"]').click(); await p.waitForTimeout(300);
    }
  },
  async keyboard(p, BASE, fl, SLUG, SHOT) {
    const out = {};
    await p.goto(`${BASE}/t/${fl}/${SLUG}`, { waitUntil: 'load' });
    await p.waitForTimeout(700);
    out.initial = await state(p, 'dark');
    // 1. Arrow keys move between the radios (and pick them); Space picks.
    await p.locator(`${sel('dark')} input[type="radio"]`).first().focus();
    out.focusFirst = await act(p);
    await p.keyboard.press('Space'); await p.waitForTimeout(100);
    out.afterSpace = await act(p);
    await p.keyboard.press('ArrowDown'); await p.waitForTimeout(100);
    out.afterDown = await act(p);
    await p.keyboard.press('ArrowDown'); await p.waitForTimeout(100);
    out.afterDown2 = await act(p);
    await p.keyboard.press('ArrowUp'); await p.waitForTimeout(100);
    out.afterUp = await act(p);
    out.checkedAfterArrows = (await state(p, 'dark')).checked;
    // 2. Tab goes to the Vote button; screenshot before voting.
    await p.keyboard.press('Tab'); out.tabToButton = await act(p);
    await p.locator(sel('dark')).scrollIntoViewIfNeeded();
    await p.screenshot({ path: `${SHOT}/${fl}-before-vote.jpg`, type: 'jpeg', quality: 70 });
    // 3. Enter on the button votes (no onVote: counted locally): results text, choice marked, polite announcement, focus kept in the card.
    await p.keyboard.press('Enter'); await p.waitForTimeout(1300);
    out.afterEnterVote = await state(p, 'dark');
    out.focusAfterVote = await act(p);
    out.focusOnResults = await p.evaluate(() => { const a = document.activeElement; return !!a && a.getAttribute('aria-label') === 'Results' && !!a.closest('[data-s="dark"]'); });
    await p.screenshot({ path: `${SHOT}/${fl}-after-vote.jpg`, type: 'jpeg', quality: 70 });
    // 4. Space on the button votes in another instance (light); Enter inside a radio submits (two).
    await p.locator(`${sel('light')} input[type="radio"]`).nth(1).focus();
    await p.keyboard.press('Space');
    await p.keyboard.press('Tab'); out.lightTab = await act(p);
    await p.keyboard.press('Space'); await p.waitForTimeout(400);
    out.lightAfterSpaceVote = await state(p, 'light');
    await p.locator(`${sel('two')} input[type="radio"]`).nth(1).focus();
    await p.keyboard.press('Space'); await p.keyboard.press('Enter'); await p.waitForTimeout(400);
    out.twoAfterEnterInRadio = await state(p, 'two');
    // 5. Vote with nothing picked shows a hint and keeps the form.
    await p.locator(`${sel('zero')} button[type="submit"]`).focus();
    await p.keyboard.press('Enter'); await p.waitForTimeout(200);
    out.zeroNoChoice = await state(p, 'zero');
    await p.locator(`${sel('zero')} input[type="radio"]`).nth(2).focus();
    await p.keyboard.press('Space'); await p.keyboard.press('Enter'); await p.waitForTimeout(400);
    out.zeroAfterVote = await state(p, 'zero');
    // 6. Demo states: loading ignores votes, error offers retry (counts locally here), closed and voted show results only.
    out.loading = await state(p, 'loading');
    await p.locator(`${sel('loading')} button`).focus(); await p.keyboard.press('Enter'); await p.waitForTimeout(200);
    out.loadingAfterEnter = await state(p, 'loading');
    out.error = await state(p, 'error');
    await p.locator(`${sel('error')} button`).focus(); await p.keyboard.press('Enter'); await p.waitForTimeout(400);
    out.errorAfterRetry = await state(p, 'error');
    out.closed = await state(p, 'closed');
    out.zeroClosed = await state(p, 'zero-closed');
    out.thirds = await state(p, 'thirds');
    out.ten = await state(p, 'ten');
    out.fiftyRadios = (await state(p, 'fifty')).radios;
    out.long = await state(p, 'long');
    out.one = await state(p, 'one');
    out.empty = await state(p, 'empty');
    out.locale = await state(p, 'locale');
    out.nodeco = await state(p, 'nodeco');
    // 7. Page-level facts
    out.duplicateIds = await p.evaluate(() => { const ids = [...document.querySelectorAll('[id]')].map((e) => e.id); return ids.filter((x, i) => ids.indexOf(x) !== i).length; });
    out.radioGroupsShared = await p.evaluate(() => { const names = [...document.querySelectorAll('#cg-test fieldset')].map((f) => f.querySelector('input')?.name).filter(Boolean); return names.length - new Set(names).size; });
    out.pageOverflowX = await p.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth);
    out.smallTargets = await p.evaluate(() => [...document.querySelectorAll('#cg-test button, #cg-test label')].filter((e) => { const r = e.getBoundingClientRect(); return r.width && (r.height < 44 || r.width < 44); }).map((e) => (e.textContent.trim() || e.tagName).slice(0, 20) + ':' + Math.round(e.getBoundingClientRect().width) + 'x' + Math.round(e.getBoundingClientRect().height)).slice(0, 8));
    out.landmarkNames = await p.evaluate(() => [...document.querySelectorAll('#cg-test section[aria-labelledby]')].map((s) => document.getElementById(s.getAttribute('aria-labelledby'))?.textContent.slice(0, 30)).slice(0, 20));
    return out;
  },
};
