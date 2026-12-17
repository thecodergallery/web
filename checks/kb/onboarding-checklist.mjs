// Keyboard / behaviour checks for OnboardingChecklist. Returns plain facts.
const act = (p) => p.evaluate(() => { const a = document.activeElement; if (!a) return 'none'; const lab = a.getAttribute('aria-labelledby'); const name = lab ? document.getElementById(lab)?.textContent : a.getAttribute('aria-label') || a.textContent; return a.tagName.toLowerCase() + (a.type ? ':' + a.type : '') + '|' + (name || '').trim().slice(0, 40); });
const sel = (s) => `[data-s="${s}"]`;
const state = (p, s) => p.evaluate((s) => {
  const root = document.querySelector(`[data-s="${s}"]`);
  const card = root.querySelector('section');
  const dismiss = [...root.querySelectorAll('button')].find((b) => b.textContent.trim() === 'Dismiss');
  return {
    checked: [...root.querySelectorAll('input[type="checkbox"]')].map((c) => c.checked),
    expanded: [...root.querySelectorAll('button[aria-expanded]')].map((b) => b.getAttribute('aria-expanded')),
    panelsShown: [...root.querySelectorAll('[id$="-p"]')].filter((x) => !x.hidden).length,
    progressText: [...root.querySelectorAll('p')].map((x) => x.textContent).find((t) => / of \d+ steps done/.test(t)) || '',
    live: root.querySelector('[role="status"]')?.textContent || '',
    complete: card?.hasAttribute('data-complete') || false,
    cardHidden: card ? card.hidden : null,
    dismissVisible: dismiss ? getComputedStyle(dismiss).visibility === 'visible' && !dismiss.disabled : false,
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
    const boxes = p.locator('[data-s="dark"] input[type="checkbox"]');
    await boxes.nth(1).click(); await p.waitForTimeout(80);
    await boxes.nth(1).click(); await p.waitForTimeout(80);
    await p.locator('[data-s="dark"] button[aria-expanded]').nth(2).click(); await p.waitForTimeout(120);
    await p.locator('[data-s="dark"] button[aria-expanded]').nth(2).click(); await p.waitForTimeout(120);
  },
  async keyboard(p, BASE, fl, SLUG, SHOT) {
    const out = {};
    await p.goto(`${BASE}/t/${fl}/${SLUG}`, { waitUntil: 'load' });
    await p.waitForTimeout(700);
    out.initial = await state(p, 'dark');
    // 1. Tab order: first focusable in the card is the first checkbox; Space toggles it.
    await p.locator(`${sel('dark')} input[type="checkbox"]`).first().focus();
    out.focusFirst = await act(p);
    await p.keyboard.press('Space'); await p.waitForTimeout(150);
    out.afterSpaceUncheck = await state(p, 'dark');
    await p.keyboard.press('Space'); await p.waitForTimeout(150);
    out.afterSpaceCheck = await state(p, 'dark');
    // 2. Tab to the step's expand button, Enter toggles aria-expanded.
    await p.keyboard.press('Tab'); out.tabToToggle = await act(p);
    await p.keyboard.press('Enter'); await p.waitForTimeout(150);
    out.afterEnterToggle = await state(p, 'dark');
    await p.keyboard.press('Enter'); await p.waitForTimeout(150);
    out.afterEnterAgain = await state(p, 'dark');
    // 3. Open step 2 and use its action button: marks it done and opens the next one.
    await p.locator(`${sel('dark')} button[aria-expanded]`).nth(1).focus();
    await p.keyboard.press('Enter'); await p.waitForTimeout(150);
    await p.keyboard.press('Tab'); out.tabToAction = await act(p);
    await p.keyboard.press('Enter'); await p.waitForTimeout(200);
    out.afterAction = await state(p, 'dark');
    await p.screenshot({ path: `${SHOT}/${fl}-progress.jpg`, type: 'jpeg', quality: 70 });
    // 4. Finish the last step in "almost": completion, dismiss appears, dismiss hides the card.
    out.almostBefore = await state(p, 'almost');
    await p.locator(`${sel('almost')} input[type="checkbox"]`).nth(2).focus();
    await p.keyboard.press('Space'); await p.waitForTimeout(900);
    out.almostAfter = await state(p, 'almost');
    await p.locator(sel('almost')).scrollIntoViewIfNeeded();
    await p.screenshot({ path: `${SHOT}/${fl}-complete.jpg`, type: 'jpeg', quality: 70 });
    const dismiss = p.locator(`${sel('almost')} button`, { hasText: 'Dismiss' });
    await dismiss.focus(); out.dismissFocus = await act(p);
    out.dismissName = await dismiss.getAttribute('aria-label');
    await p.keyboard.press('Enter'); await p.waitForTimeout(700);
    out.afterDismiss = await state(p, 'almost');
    out.focusAfterDismiss = await p.evaluate(() => { const a = document.activeElement; return !!a && !!a.closest('[data-s="almost"]') && a.textContent.trim(); });
    // 5. Already-complete card shows dismiss at once; "always" shows it with steps open.
    out.doneCard = await state(p, 'done');
    out.alwaysCard = await state(p, 'always');
    out.empty = await state(p, 'empty');
    out.fiftyCount = await p.evaluate(() => document.querySelectorAll('[data-s="fifty"] input[type="checkbox"]').length);
    out.fiftyRingPaths = await p.evaluate(() => document.querySelectorAll('[data-s="fifty"] svg path').length);
    // 6. Page-level facts
    out.duplicateIds = await p.evaluate(() => { const ids = [...document.querySelectorAll('[id]')].map((e) => e.id); return ids.filter((x, i) => ids.indexOf(x) !== i).length; });
    out.pageOverflowX = await p.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth);
    out.smallTargets = await p.evaluate(() => [...document.querySelectorAll('#cg-test button, #cg-test a, #cg-test label')].filter((e) => { const r = e.getBoundingClientRect(); return r.width && (r.height < 44 || r.width < 44); }).map((e) => (e.textContent.trim() || e.tagName).slice(0, 20) + ':' + Math.round(e.getBoundingClientRect().width) + 'x' + Math.round(e.getBoundingClientRect().height)).slice(0, 8));
    out.landmarkNames = await p.evaluate(() => [...document.querySelectorAll('#cg-test section[aria-labelledby]')].map((s) => document.getElementById(s.getAttribute('aria-labelledby'))?.textContent).slice(0, 12));
    return out;
  },
};
