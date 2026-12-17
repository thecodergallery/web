// Keyboard / behaviour checks for ProductTour. Returns plain facts.
const act = (p) => p.evaluate(() => {
  const a = document.activeElement;
  if (!a || a === document.body) return 'body';
  const s = a.closest('[data-s]')?.getAttribute('data-s') || '-';
  return s + '|' + (a.getAttribute('role') || a.tagName.toLowerCase()) + '|' + (a.getAttribute('role') === 'dialog' ? 'popover' : (a.textContent || '').trim().slice(0, 30));
});
const sel = (s) => `[data-s="${s}"]`;
const state = (p, s) => p.evaluate((s) => {
  const root = document.querySelector(`[data-s="${s}"]`);
  const tour = root.querySelector('section');
  const pop = root.querySelector('[role="dialog"]');
  const spot = [...root.querySelectorAll('[aria-hidden="true"] > div')].find((d) => d.style.transform) || null;
  const rr = tour.getBoundingClientRect();
  const pr = pop && !pop.hidden ? pop.getBoundingClientRect() : null;
  const sr = spot ? spot.getBoundingClientRect() : null;
  const label = pop?.getAttribute('aria-labelledby');
  return {
    active: tour.hasAttribute('data-active'),
    popHidden: pop ? pop.hidden : null,
    popRole: pop?.getAttribute('role') || null,
    ariaModal: pop?.getAttribute('aria-modal') ?? null,
    popName: label ? (document.getElementById(label)?.textContent || '').trim() : '',
    counter: pop ? (pop.querySelector('span')?.textContent || '').trim() : '',
    side: pop?.dataset.side || '',
    buttons: pop ? [...pop.querySelectorAll('button')].map((b) => b.textContent.trim() + (b.getAttribute('aria-disabled') === 'true' ? '(aria-disabled)' : '')) : [],
    popInsideTour: pr ? pr.left >= rr.left - 0.5 && pr.right <= rr.right + 0.5 && pr.top >= rr.top - 0.5 && pr.bottom <= rr.bottom + 0.5 : null,
    popWidth: pr ? Math.round(pr.width) : null,
    spot: sr ? { x: Math.round(sr.left - rr.left), y: Math.round(sr.top - rr.top), w: Math.round(sr.width), h: Math.round(sr.height), opacity: getComputedStyle(spot).opacity, transition: getComputedStyle(spot).transitionDuration } : null,
    live: tour.querySelector('[role="status"]')?.textContent || '',
    height: Math.round(rr.height),
  };
}, s);
// Distance between the spotlight and its target (both measured in the page), in px.
const spotFit = (p, s, key) => p.evaluate(({ s, key }) => {
  const root = document.querySelector(`[data-s="${s}"]`);
  const t = root.querySelector(`[data-tour="${key}"]`);
  const spot = [...root.querySelectorAll('[aria-hidden="true"] > div')].find((d) => d.style.transform);
  if (!t || !spot) return null;
  const a = t.getBoundingClientRect();
  const b = spot.getBoundingClientRect();
  return Math.round(Math.max(Math.abs(a.left - 6 - b.left), Math.abs(a.top - 6 - b.top), Math.abs(a.right + 6 - b.right), Math.abs(a.bottom + 6 - b.bottom)));
}, { s, key });

export default {
  async reduced(p) {
    const start = p.locator('[data-s="dark"] button', { hasText: 'Start tour' });
    if (await start.count()) { await start.click(); await p.waitForTimeout(150); }
    const out = await p.evaluate(() => {
      const all = [...document.querySelectorAll('[data-s="dark"] *')];
      const moving = all.filter((e) => { const cs = getComputedStyle(e); return parseFloat(cs.transitionDuration) > 0 || (cs.animationName !== 'none' && parseFloat(cs.animationDuration) > 0); }).length;
      return { elementsStillAnimating: moving };
    });
    await p.keyboard.press('Escape');
    return out;
  },
  async exercise(p) {
    const start = p.locator('[data-s="dark"] button', { hasText: 'Start tour' });
    await start.click(); await p.waitForTimeout(200);
    await p.keyboard.press('ArrowRight'); await p.waitForTimeout(200);
    await p.keyboard.press('ArrowRight'); await p.waitForTimeout(200);
    await p.keyboard.press('ArrowLeft'); await p.waitForTimeout(200);
    await p.keyboard.press('Escape'); await p.waitForTimeout(200);
  },
  async keyboard(p, BASE, fl, SLUG, SHOT) {
    const out = {};
    await p.goto(`${BASE}/t/${fl}/${SLUG}`, { waitUntil: 'load' });
    await p.waitForTimeout(800);
    out.initial = await state(p, 'dark');
    out.overflowX = await p.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);

    // 1. Start by keyboard: focus moves into the popover (role=dialog, not modal), no layout shift.
    const start = p.locator(`${sel('dark')} button`, { hasText: 'Start tour' });
    await start.focus();
    out.focusBeforeStart = await act(p);
    await p.keyboard.press('Enter'); await p.waitForTimeout(700);
    out.focusAfterStart = await act(p);
    out.step1 = await state(p, 'dark');
    out.heightUnchanged = out.step1.height === out.initial.height;
    out.spotFitsSearch = await spotFit(p, 'dark', 'search');

    // 2. Tab through the popover, Next with Enter, then arrows.
    const tabs = [];
    for (let i = 0; i < 3; i++) { await p.keyboard.press('Tab'); tabs.push(await act(p)); }
    out.tabOrder = tabs;
    await p.keyboard.press('Enter'); await p.waitForTimeout(700);
    out.afterNextEnter = { focus: await act(p), counter: (await state(p, 'dark')).counter, live: (await state(p, 'dark')).live };
    out.spotFitsCreate = await spotFit(p, 'dark', 'create');
    await p.keyboard.press('ArrowRight'); await p.waitForTimeout(700);
    out.afterArrowRight = await state(p, 'dark');
    out.spotFitsStats = await spotFit(p, 'dark', 'stats');
    await p.screenshot({ path: `${SHOT}/${fl}-step3.jpg`, type: 'jpeg', quality: 70 });
    await p.keyboard.press('ArrowLeft'); await p.waitForTimeout(500);
    out.afterArrowLeft = (await state(p, 'dark')).counter;
    await p.keyboard.press('Shift+Tab'); out.shiftTabTo = await act(p);
    await p.keyboard.press('Enter'); await p.waitForTimeout(500);
    out.afterBackEnter = { counter: (await state(p, 'dark')).counter, focus: await act(p) };

    // 3. Esc ends the tour and focus returns to Start.
    await p.keyboard.press('Escape'); await p.waitForTimeout(400);
    out.afterEsc = await state(p, 'dark');
    out.focusAfterEsc = await act(p);

    // 4. Run to the end with Next: Finish ends and returns focus.
    await p.keyboard.press('Enter'); await p.waitForTimeout(400);
    for (let i = 0; i < 4; i++) { await p.keyboard.press('ArrowRight'); await p.waitForTimeout(250); }
    out.lastStep = await state(p, 'dark');
    const next = p.locator(`${sel('dark')} [role="dialog"] button`).last();
    await next.focus(); await p.keyboard.press('Enter'); await p.waitForTimeout(400);
    out.afterFinish = { active: (await state(p, 'dark')).active, focus: await act(p), live: (await state(p, 'dark')).live };

    // 5. Edge cases.
    out.empty = await p.evaluate(() => { const r = document.querySelector('[data-s="empty"]'); return { startButtons: [...r.querySelectorAll('button')].length, text: r.textContent.includes('No tour steps yet.') }; });
    await p.locator(`${sel('one')} button`, { hasText: 'Start tour' }).click(); await p.waitForTimeout(400);
    out.one = await state(p, 'one');
    await p.keyboard.press('Escape'); await p.waitForTimeout(300);

    await p.locator(`${sel('twelve')} button`, { hasText: 'Start tour' }).click(); await p.waitForTimeout(400);
    for (let i = 0; i < 10; i++) { await p.keyboard.press('ArrowRight'); await p.waitForTimeout(120); }
    await p.waitForTimeout(600);
    out.twelveStep11 = await state(p, 'twelve');
    await p.keyboard.press('Escape'); await p.waitForTimeout(300);

    await p.locator(`${sel('long')} button`, { hasText: 'Start the guided' }).click(); await p.waitForTimeout(700);
    out.long = await state(p, 'long');
    await p.keyboard.press('Escape'); await p.waitForTimeout(300);

    await p.locator(`${sel('narrow')} button`, { hasText: 'Start tour' }).click(); await p.waitForTimeout(700);
    const narrow = [];
    for (let i = 0; i < 5; i++) { const s = await state(p, 'narrow'); narrow.push({ counter: s.counter, side: s.side, inside: s.popInsideTour, w: s.popWidth }); await p.keyboard.press('ArrowRight'); await p.waitForTimeout(600); }
    out.narrow = narrow;
    await p.keyboard.press('Escape'); await p.waitForTimeout(300);

    await p.locator(`${sel('custom')} button`, { hasText: 'Start tour' }).click(); await p.waitForTimeout(700);
    out.custom = { state: await state(p, 'custom'), spotFitsLeft: await spotFit(p, 'custom', 'left') };
    await p.keyboard.press('Escape'); await p.waitForTimeout(300);

    // 6. autoStart runs without taking focus; two instances stay independent.
    out.auto = await state(p, 'auto');
    await p.locator(`${sel('dark2')} button`, { hasText: 'Start tour' }).click(); await p.waitForTimeout(500);
    out.dark2Active = (await state(p, 'dark2')).active;
    out.darkActiveWhileDark2 = (await state(p, 'dark')).active;
    await p.screenshot({ path: `${SHOT}/${fl}-second-instance.jpg`, type: 'jpeg', quality: 70 });
    await p.keyboard.press('Escape'); await p.waitForTimeout(300);
    out.dark2AfterEsc = { active: (await state(p, 'dark2')).active, focus: await act(p) };

    out.duplicateIds = await p.evaluate(() => { const ids = [...document.querySelectorAll('[id]')].map((e) => e.id); return ids.filter((x, i) => ids.indexOf(x) !== i).length; });
    out.smallTargets = await p.evaluate(() => [...document.querySelectorAll('#cg-test button')].filter((e) => { const r = e.getBoundingClientRect(); return r.width && (r.height < 44 || r.width < 44); }).map((e) => e.textContent.trim().slice(0, 20) + ':' + Math.round(e.getBoundingClientRect().width) + 'x' + Math.round(e.getBoundingClientRect().height)).slice(0, 8));
    return out;
  },
};
