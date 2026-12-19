// Keyboard, behaviour and renderer checks for WaitlistHero (particle version). Facts only.
const act = (p) => p.evaluate(() => {
  const a = document.activeElement;
  if (!a) return 'none';
  const desc = (a.getAttribute('aria-describedby') || '').split(' ').filter(Boolean).map((id) => document.getElementById(id)?.textContent.trim()).join(' / ');
  return a.tagName.toLowerCase() + (a.name ? '[' + a.name + ']' : '') + (a.getAttribute('aria-invalid') ? ' invalid' : '') + '|' + (a.textContent || a.value || '').trim().slice(0, 40) + (desc ? ' -> ' + desc : '');
});
const input = (s) => `[data-s="${s}"] input[type="email"]`;
const submitBtn = (s) => `[data-s="${s}"] button[type="submit"]`;
const facts = (p, s) => p.evaluate((s) => {
  const root = document.querySelector(`[data-s="${s}"]`);
  const ticket = root.querySelector('[data-state]');
  const form = root.querySelector('form');
  const btn = root.querySelector('button[type="submit"]');
  const done = form?.nextElementSibling;
  return {
    state: ticket?.getAttribute('data-state'),
    formInert: form?.inert,
    doneInert: done?.inert,
    formVisible: form ? getComputedStyle(form).visibility : null,
    ticketVisible: done ? getComputedStyle(done).visibility : null,
    ariaBusy: form?.getAttribute('aria-busy'),
    button: btn ? btn.textContent.trim() + '|aria-disabled=' + btn.getAttribute('aria-disabled') : null,
    number: done?.querySelector('h2 span')?.textContent.trim() ?? null,
    live: root.querySelector('[role="status"]')?.textContent.trim(),
  };
}, s);

export default {
  async reduced(p) {
    // Give the page time to apply the media change (slow software GPU in the test browser).
    await p.waitForTimeout(1500);
    return p.evaluate(() => {
      const all = [...document.querySelectorAll('[data-s="dark"] *')];
      const moving = all.filter((e) => { const cs = getComputedStyle(e); return parseFloat(cs.transitionDuration) > 0 || (cs.animationName !== 'none' && parseFloat(cs.animationDuration) > 0); }).length;
      const c = document.querySelector('[data-s="dark"] canvas:not([hidden])');
      return { elementsStillAnimating: moving, renderer: document.querySelector('[data-s="dark"] section')?.dataset.renderer, framesNow: c?.dataset.frames ?? null };
    }).then(async (r) => {
      // A still frame: the frame counter must not move.
      await p.waitForTimeout(1200);
      const later = await p.evaluate(() => document.querySelector('[data-s="dark"] canvas:not([hidden])')?.dataset.frames ?? null);
      return { ...r, framesStill: r.framesNow === later };
    });
  },
  async exercise(p) {
    const box = p.locator(input('dark'));
    if (!(await box.count())) return;
    await box.fill('not-an-email');
    await box.press('Enter');
    await p.waitForTimeout(150);
    await box.fill('sample@example.com');
    await box.press('Enter');
    await p.waitForTimeout(1500);
    const again = p.locator('[data-s="dark"] button', { hasText: 'different email' });
    if (await again.count()) await again.click();
    await p.waitForTimeout(400);
  },
  async keyboard(p, BASE, fl, SLUG, SHOT) {
    const out = {};
    await p.goto(`${BASE}/t/${fl}/${SLUG}`, { waitUntil: 'load' });
    await p.waitForTimeout(600);
    out.landmark = await p.evaluate(() => { const s = document.querySelector('[data-s="dark"] section'); return s ? document.getElementById(s.getAttribute('aria-labelledby'))?.textContent.trim() : 'missing'; });
    out.labelFor = await p.evaluate(() => { const i = document.querySelector('[data-s="dark"] input[type="email"]'); return document.querySelector(`label[for="${i.id}"]`)?.textContent.trim(); });
    out.idle = await facts(p, 'dark');
    // The particle renderer runs (WebGL2, or the Canvas2D fallback) and keeps drawing.
    out.renderer = await p.evaluate(() => document.querySelector('[data-s="dark"] section')?.dataset.renderer);
    const f0 = await p.evaluate(() => +(document.querySelector('[data-s="dark"] canvas:not([hidden])')?.dataset.frames || 0));
    await p.waitForTimeout(800);
    out.framesAdvance = (await p.evaluate(() => +(document.querySelector('[data-s="dark"] canvas:not([hidden])')?.dataset.frames || 0))) > f0;
    out.canvasHidden = await p.evaluate(() => document.querySelector('[data-s="dark"] [aria-hidden="true"] canvas') !== null);

    // 1. Invalid email: accessible message, focus stays in the field.
    await p.locator(input('dark')).focus();
    await p.keyboard.type('not-an-email');
    await p.keyboard.press('Enter');
    await p.waitForTimeout(200);
    out.focusAfterInvalid = await act(p);
    out.liveAfterInvalid = (await facts(p, 'dark')).live;
    await p.locator('[data-s="dark"]').screenshot({ path: `${SHOT}/${fl}-invalid.jpg`, type: 'jpeg', quality: 70 });
    await p.keyboard.press('ControlOrMeta+a');
    await p.keyboard.type('sample@example.com');
    out.invalidClearedWhileTyping = await p.evaluate(() => document.querySelector('[data-s="dark"] input[type="email"]').getAttribute('aria-invalid'));

    // 2. Submit by keyboard: loading state, double submit ignored.
    await p.keyboard.press('Enter');
    await p.waitForTimeout(120);
    out.loading = await facts(p, 'dark');
    out.inputReadOnlyWhileLoading = await p.evaluate(() => document.querySelector('[data-s="dark"] input[type="email"]').readOnly);
    await p.keyboard.press('Enter');
    await p.locator(submitBtn('dark')).focus();
    await p.keyboard.press('Enter');
    await p.waitForTimeout(100);
    out.stillLoadingAfterRepeat = (await facts(p, 'dark')).state;

    // 3. Success: ticket with the sample number from props, focus on the ticket heading.
    await p.waitForTimeout(1600);
    out.success = await facts(p, 'dark');
    out.focusAfterSuccess = await act(p);
    out.sampleTag = await p.evaluate(() => document.querySelector('[data-s="dark"]').textContent.includes('Sample number'));
    await p.locator('[data-s="dark"]').screenshot({ path: `${SHOT}/${fl}-ticket.jpg`, type: 'jpeg', quality: 70 });
    await p.keyboard.press('Tab');
    out.tabAfterSuccess = await act(p);
    await p.keyboard.press('Enter');
    await p.waitForTimeout(300);
    out.afterReset = await facts(p, 'dark');
    out.focusAfterReset = await act(p);

    // 4. Error path (sample join that fails): message tied to the field, retry label, focus usable.
    await p.locator(input('error')).scrollIntoViewIfNeeded();
    await p.locator(input('error')).focus();
    await p.keyboard.type('sample@example.com');
    await p.keyboard.press('Enter');
    await p.waitForTimeout(1500);
    out.error = await facts(p, 'error');
    out.focusAfterError = await act(p);
    out.errorDescribed = await p.evaluate(() => { const i = document.querySelector('[data-s="error"] input[type="email"]'); return document.getElementById(i.getAttribute('aria-describedby'))?.textContent.trim(); });
    await p.keyboard.press('Enter');
    await p.waitForTimeout(150);
    out.retryLoading = (await facts(p, 'error')).state;

    // 5. Controlled states rendered by the server.
    out.ssrSuccess = await facts(p, 'success');
    out.ssrSuccessEmail = await p.evaluate(() => document.querySelector('[data-s="success"] strong')?.textContent);
    out.ssrHuge = (await facts(p, 'huge')).number;
    out.ssrNoNumber = await p.evaluate(() => document.querySelector('[data-s="nonumber"] h2')?.textContent.trim() + ' | number shown: ' + !!document.querySelector('[data-s="nonumber"] h2 span'));
    out.ssrLoading = await facts(p, 'loading');
    out.ssrError = await p.evaluate(() => document.querySelector('[data-s="cerror"] form p[id]')?.textContent.trim());
    await p.locator('[data-s="success"]').screenshot({ path: `${SHOT}/${fl}-ssr-success.jpg`, type: 'jpeg', quality: 70 });

    out.horizontalOverflow = await p.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth);
    out.duplicateIds = await p.evaluate(() => { const ids = [...document.querySelectorAll('[id]')].map((e) => e.id); return ids.filter((x, i) => ids.indexOf(x) !== i).length; });
    // Off screen the renderer pauses: scroll the first demo away and the counter stops.
    await p.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
    await p.waitForTimeout(500);
    const off0 = await p.evaluate(() => document.querySelector('[data-s="dark"] canvas:not([hidden])')?.dataset.frames);
    await p.waitForTimeout(800);
    out.pausedOffScreen = off0 === (await p.evaluate(() => document.querySelector('[data-s="dark"] canvas:not([hidden])')?.dataset.frames));
    await p.evaluate(() => window.scrollTo(0, 0));
    out.smallTargets = await p.evaluate(() => [...document.querySelectorAll('#cg-test button, #cg-test input')].filter((e) => { const r = e.getBoundingClientRect(); return r.width && r.height < 44 && getComputedStyle(e.closest('form, div')).visibility !== 'hidden'; }).map((e) => e.textContent.trim().slice(0, 20) + ':' + Math.round(e.getBoundingClientRect().height)).slice(0, 8));
    return out;
  },
};
