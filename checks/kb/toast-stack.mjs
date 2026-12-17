// Keyboard / behaviour checks for ToastStack. Returns plain facts.
const sel = (s) => `[data-s="${s}"]`;
const act = (p) => p.evaluate(() => { const a = document.activeElement; const s = a?.closest('[data-s]')?.getAttribute('data-s'); return a ? (s || '-') + '|' + a.tagName.toLowerCase() + '|' + (a.getAttribute('aria-label') || a.textContent || '').trim().slice(0, 40) : 'none'; });
// Toasts still in the list and not on their way out.
const count = (p, s) => p.evaluate((s) => document.querySelectorAll(`[data-s="${s}"] li:not([data-leaving])`).length, s);
const mode = (p, s) => p.evaluate((s) => document.querySelector(`[data-s="${s}"] ol`)?.getAttribute('data-mode'), s);

export default {
  async reduced(p) {
    return p.evaluate(() => {
      const all = [...document.querySelectorAll('[data-s="dark"] *')];
      const moving = all.filter((e) => { const cs = getComputedStyle(e); return parseFloat(cs.transitionDuration) > 0 || (cs.animationName !== 'none' && parseFloat(cs.animationDuration) > 0); }).length;
      return { elementsStillAnimating: moving };
    });
  },
  async exercise(p) {
    const trig = p.locator('[data-s="dark"] button', { hasText: 'Show a toast' });
    for (let i = 0; i < 4; i++) { await trig.click(); await p.waitForTimeout(120); }
    await p.locator('[data-s="dark"] ol').hover(); await p.waitForTimeout(500);
    await p.mouse.move(2, 2); await p.waitForTimeout(500);
  },
  async keyboard(p, BASE, fl, SLUG, SHOT) {
    const out = {};
    await p.goto(`${BASE}/t/${fl}/${SLUG}`, { waitUntil: 'load' });
    await p.waitForTimeout(700);
    // 0. Fixed instance: sits in the window; clear it so it covers nothing below.
    out.fixedRegion = await p.evaluate(() => { const r = document.querySelector('[data-s="fixed"] section'); const cs = getComputedStyle(r); return { position: cs.position, label: r.getAttribute('aria-label'), top: Math.round(r.getBoundingClientRect().top) }; });
    out.fixedVisibleCount = await p.evaluate(() => document.querySelectorAll('[data-s="fixed"] li:not([data-hidden])').length);
    await p.locator(`${sel('fixed')} li:not([data-hidden]) [data-close]`).first().focus();
    await p.keyboard.press('Escape'); await p.waitForTimeout(350);
    await p.keyboard.press('Escape'); await p.waitForTimeout(350);
    out.fixedAfterTwoEsc = await count(p, 'fixed');
    out.fixedFocusAfter = await act(p);
    // 1. Timers (5 s) pause on hover, on focus, with the Pause button; start them all together.
    await p.locator(`${sel('timerUser')} button[aria-pressed]`).focus();
    await p.keyboard.press('Space');
    out.pausePressed = await p.locator(`${sel('timerUser')} button[aria-pressed]`).getAttribute('aria-pressed');
    await p.locator(`${sel('timerFocus')} [data-close]`).first().focus();
    await p.locator(`${sel('timerHover')} li`).first().hover();
    await p.waitForTimeout(3600);
    out.afterWait = { hover: await count(p, 'timerHover'), focus: await count(p, 'timerFocus'), user: await count(p, 'timerUser'), hoverMode: await mode(p, 'timerHover'), focusMode: await mode(p, 'timerFocus') };
    await p.mouse.move(2, 2);
    await p.evaluate(() => document.activeElement?.blur());
    await p.waitForTimeout(5300);
    out.afterRelease = { hover: await count(p, 'timerHover'), focus: await count(p, 'timerFocus'), user: await count(p, 'timerUser') };
    // 2. Hidden tab pauses timers.
    await p.locator(`${sel('timerHidden')} button`, { hasText: 'Show a toast' }).focus();
    await p.keyboard.press('Enter'); await p.waitForTimeout(150);
    out.hiddenAdded = await count(p, 'timerHidden');
    await p.mouse.move(2, 2);
    await p.evaluate(() => { Object.defineProperty(document, 'visibilityState', { configurable: true, get: () => 'hidden' }); document.dispatchEvent(new Event('visibilitychange')); });
    await p.waitForTimeout(3600);
    out.whileHidden = await count(p, 'timerHidden');
    await p.evaluate(() => { delete document.visibilityState; document.dispatchEvent(new Event('visibilitychange')); });
    await p.waitForTimeout(3900);
    out.afterVisible = await count(p, 'timerHidden');
    out.userStillPaused = await count(p, 'timerUser');
    // 3. Live regions: demo adds an error (alert) then a long warning (status).
    const trig = p.locator(`${sel('empty')} button`, { hasText: 'Show a toast' });
    await trig.focus(); await p.keyboard.press('Enter'); await p.waitForTimeout(250);
    out.alertText = await p.evaluate(() => document.querySelector('[data-s="empty"] [role="alert"]').textContent);
    await p.keyboard.press('Enter'); await p.waitForTimeout(250);
    out.statusText = await p.evaluate(() => { const r = document.querySelector('[data-s="empty"] [role="status"]'); return r.getAttribute('aria-live') + '|' + r.textContent.slice(0, 60); });
    out.pauseControlShown = await p.evaluate(() => !!document.querySelector('[data-s="empty"] button[aria-pressed]'));
    out.pauseControlWhenNoTimers = await p.evaluate(() => !!document.querySelector('[data-s="fifty"] button[aria-pressed]'));
    // 4. Max visible, fan on focus, Escape dismisses the focused toast and focus moves on.
    out.fifty = await p.evaluate(() => { const r = document.querySelector('[data-s="fifty"]'); return { items: r.querySelectorAll('li').length, shown: r.querySelectorAll('li:not([data-hidden])').length, inertHidden: [...r.querySelectorAll('li[data-hidden]')].every((l) => l.inert), note: [...r.querySelectorAll('span')].map((s) => s.textContent).find((t) => t.includes('more')) }; });
    out.fiftyModeIdle = await mode(p, 'fifty');
    await p.locator(`${sel('fifty')} li:not([data-hidden]) [data-close]`).first().focus();
    await p.waitForTimeout(500);
    out.fiftyModeFocused = await mode(p, 'fifty');
    out.focusBeforeEsc = await act(p);
    await p.locator(sel('fifty')).screenshot({ path: `${SHOT}/${fl}-fanned.jpg`, type: 'jpeg', quality: 70 });
    await p.keyboard.press('Escape'); await p.waitForTimeout(450);
    out.fiftyAfterEsc = await count(p, 'fifty');
    out.focusAfterEsc = await act(p);
    await p.keyboard.press('Escape'); await p.waitForTimeout(450);
    out.fiftyAfterEsc2 = await count(p, 'fifty');
    // Close button by keyboard, last toast: focus goes somewhere sensible
    await p.locator(`${sel('one')} [data-close]`).focus();
    out.closeSize = await p.evaluate(() => { const r = document.activeElement.getBoundingClientRect(); return Math.round(r.width) + 'x' + Math.round(r.height); });
    // 5. Swipe with a pointer dismisses; touch-action keeps vertical scrolling.
    out.touchAction = await p.evaluate(() => getComputedStyle(document.querySelector('[data-s="one"] li')).touchAction);
    await p.evaluate(() => document.activeElement?.blur());
    const box = await p.locator(`${sel('one')} li p`).first().boundingBox();
    if (box) {
      await p.mouse.move(box.x + 10, box.y + box.height / 2);
      await p.mouse.down();
      for (let i = 1; i <= 10; i++) await p.mouse.move(box.x + 10 + i * 20, box.y + box.height / 2);
      await p.mouse.up();
    }
    await p.waitForTimeout(450);
    out.oneAfterSwipe = await count(p, 'one');
    // A short drag springs back
    const lbox = await p.locator(`${sel('long')} li p`).first().boundingBox();
    if (lbox) { await p.mouse.move(lbox.x + 10, lbox.y + 8); await p.mouse.down(); await p.mouse.move(lbox.x + 40, lbox.y + 8, { steps: 4 }); await p.mouse.up(); }
    await p.waitForTimeout(400);
    out.longAfterShortDrag = await count(p, 'long');
    // 6. Controlled list without onDismiss shows no demo button
    out.controlledHasDemo = await p.evaluate(() => [...document.querySelectorAll('[data-s="controlled"] button')].some((b) => b.textContent.includes('Show a toast')));
    await p.locator(sel('long')).screenshot({ path: `${SHOT}/${fl}-long.jpg`, type: 'jpeg', quality: 70 });
    // 7. 320px: no page overflow
    const size = p.viewportSize();
    await p.setViewportSize({ width: 320, height: 800 }); await p.waitForTimeout(300);
    out.overflowAt320 = await p.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    if (size) await p.setViewportSize(size);
    out.duplicateIds = await p.evaluate(() => { const ids = [...document.querySelectorAll('[id]')].map((e) => e.id); return ids.filter((x, i) => ids.indexOf(x) !== i).length; });
    out.smallTargets = await p.evaluate(() => [...document.querySelectorAll('#cg-test li:not([data-hidden]) button, #cg-test button')].filter((e) => { const r = e.getBoundingClientRect(); return r.width && r.height < 44; }).map((e) => (e.getAttribute('aria-label') || e.textContent).trim().slice(0, 20) + ':' + Math.round(e.getBoundingClientRect().height)).slice(0, 8));
    return out;
  },
};
