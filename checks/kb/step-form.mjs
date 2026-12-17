// Keyboard and behaviour checks for StepForm. Facts only.
const act = (p) => p.evaluate(() => {
  const a = document.activeElement;
  if (!a) return 'none';
  const desc = (a.getAttribute('aria-describedby') || '').split(' ').filter(Boolean).map((id) => document.getElementById(id)?.textContent.trim()).join(' / ');
  return a.tagName.toLowerCase() + (a.name ? '[' + a.name + ']' : '') + (a.getAttribute('aria-invalid') ? ' invalid' : '') + '|' + (a.textContent || a.value || '').trim().slice(0, 40) + (desc ? ' -> ' + desc : '');
});
const current = (p, s) => p.evaluate((s) => document.querySelector(`[data-s="${s}"] [aria-current="step"]`)?.textContent.trim(), s);
const sel = (s, name) => `[data-s="${s}"] [name="${name}"]`;
const primary = (s) => `[data-s="${s}"] button[type="submit"]`;

export default {
  async reduced(p) {
    return p.evaluate(() => {
      const all = [...document.querySelectorAll('[data-s="dark"] *')];
      const moving = all.filter((e) => { const cs = getComputedStyle(e); return parseFloat(cs.transitionDuration) > 0 || (cs.animationName !== 'none' && parseFloat(cs.animationDuration) > 0); }).length;
      return { elementsStillAnimating: moving };
    });
  },
  async exercise(p) {
    const btn = p.locator(primary('prefilled'));
    if (await btn.count()) {
      await btn.click();
      await p.waitForTimeout(500);
      await p.locator(primary('prefilled')).click();
      await p.waitForTimeout(500);
    }
  },
  async keyboard(p, BASE, fl, SLUG, SHOT) {
    const out = {};
    await p.goto(`${BASE}/t/${fl}/${SLUG}`, { waitUntil: 'load' });
    await p.waitForTimeout(700);
    out.stepList = await p.evaluate(() => { const ol = document.querySelector('[data-s="dark"] ol'); return ol ? ol.tagName + ':' + ol.children.length : 'missing'; });
    out.currentAtStart = await current(p, 'dark');
    out.fieldsets = await p.evaluate(() => [...document.querySelectorAll('[data-s="dark"] fieldset legend')].map((l) => l.textContent.trim()));
    out.sampleLabel = await p.evaluate(() => document.querySelector('[data-s="dark"]').textContent.includes('Sample form'));

    // 1. Next on an empty step: focus goes to the first invalid field, errors are linked.
    await p.locator(sel('dark', 'name')).focus();
    await p.keyboard.press('Enter');
    await p.waitForTimeout(250);
    out.focusAfterEmptyNext = await act(p);
    out.invalidFields = await p.evaluate(() => [...document.querySelectorAll('[data-s="dark"] [aria-invalid="true"]')].map((e) => e.name));
    out.summary = await p.evaluate(() => [...document.querySelectorAll('[data-s="dark"] form p')].map((x) => x.textContent.trim()).filter((t) => t.includes('attention')));
    out.stillStep1 = await current(p, 'dark');

    // 2. Fill name, bad email, short password: focus lands on email.
    await p.keyboard.type('Sample Person');
    await p.keyboard.press('Tab');
    await p.keyboard.type('not-an-email');
    await p.keyboard.press('Tab');
    await p.keyboard.type('abc');
    await p.keyboard.press('Enter');
    await p.waitForTimeout(250);
    out.focusAfterBadEmail = await act(p);
    out.errorsNow = await p.evaluate(() => [...document.querySelectorAll('[data-s="dark"] [aria-invalid="true"]')].map((e) => e.name + ': ' + document.getElementById(e.getAttribute('aria-describedby').split(' ').pop())?.textContent.trim()));
    await p.locator('[data-s="dark"]').screenshot({ path: `${SHOT}/${fl}-errors.jpg`, type: 'jpeg', quality: 70 });
    await p.locator(sel('dark', 'email')).fill('sample@example.com');
    await p.locator(sel('dark', 'password')).fill('abcdefgh');
    await p.locator(sel('dark', 'password')).press('Enter');
    await p.waitForTimeout(250);
    out.customValidator = await act(p);
    await p.locator(sel('dark', 'password')).fill('abcdefg1');
    await p.locator(sel('dark', 'password')).press('Enter');
    await p.waitForTimeout(500);
    out.focusAfterStep1 = await act(p);
    out.currentAfterStep1 = await current(p, 'dark');

    // 3. Back keeps the values.
    await p.locator('[data-s="dark"] button', { hasText: 'Back' }).focus();
    await p.keyboard.press('Enter');
    await p.waitForTimeout(500);
    out.focusAfterBack = await act(p);
    out.valuesKept = await p.evaluate(() => ['name', 'email', 'password'].map((n) => document.querySelector(`[data-s="dark"] [name="${n}"]`)?.value));
    await p.locator(primary('dark')).focus();
    await p.keyboard.press('Enter');
    await p.waitForTimeout(500);

    // 4. Step 2: select by keyboard, short textarea, then fix.
    await p.locator(sel('dark', 'role')).selectOption('Developer');
    await p.locator(sel('dark', 'project')).fill('Too short');
    await p.locator(primary('dark')).focus();
    await p.keyboard.press('Enter');
    await p.waitForTimeout(250);
    out.focusAfterShortText = await act(p);
    await p.locator(sel('dark', 'project')).fill('A sample project description, long enough to pass.');
    out.errorClearedWhileTyping = await p.evaluate(() => document.querySelector('[data-s="dark"] [name="project"]').getAttribute('aria-invalid'));
    await p.locator(sel('dark', 'updates')).focus();
    await p.keyboard.press(' ');
    out.checkboxBySpace = await p.evaluate(() => document.querySelector('[data-s="dark"] [name="updates"]').checked);
    await p.locator(primary('dark')).focus();
    await p.keyboard.press('Enter');
    await p.waitForTimeout(500);
    out.currentOnReview = await current(p, 'dark');
    out.review = await p.evaluate(() => [...document.querySelectorAll('[data-s="dark"] dl > div')].map((d) => d.textContent.trim()));
    await p.locator('[data-s="dark"]').screenshot({ path: `${SHOT}/${fl}-review.jpg`, type: 'jpeg', quality: 70 });

    // 5. Step list: earlier steps are buttons and go back.
    out.completedStepButtons = await p.evaluate(() => [...document.querySelectorAll('[data-s="dark"] ol button')].map((b) => b.textContent.trim()));

    // 6. Submit (sample): submitting state, then the done heading gets focus.
    await p.locator(primary('dark')).focus();
    await p.keyboard.press('Enter');
    await p.waitForTimeout(150);
    out.submitting = await p.evaluate(() => document.querySelector('[data-s="dark"] button[type="submit"]')?.textContent.trim() + '|busy=' + document.querySelector('[data-s="dark"] form')?.getAttribute('aria-busy'));
    await p.waitForTimeout(1200);
    out.focusAfterSubmit = await act(p);

    // 7. Other cases.
    out.oneStepButton = await p.evaluate(() => document.querySelector('[data-s="one"] button[type="submit"]')?.textContent.trim());
    out.emptyStepsText = await p.evaluate(() => document.querySelector('[data-s="empty"] form')?.textContent.trim().slice(0, 80));
    out.fiftyFirstStepFields = await p.evaluate(() => document.querySelectorAll('[data-s="fifty"] input').length);
    out.horizontalOverflow = await p.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth);
    out.duplicateIds = await p.evaluate(() => { const ids = [...document.querySelectorAll('[id]')].map((e) => e.id); return ids.filter((x, i) => ids.indexOf(x) !== i).length; });
    out.smallTargets = await p.evaluate(() => [...document.querySelectorAll('#cg-test button, #cg-test input:not([type=checkbox]), #cg-test select, #cg-test label:has(input[type=checkbox])')].filter((e) => { const r = e.getBoundingClientRect(); return r.width && r.height < 44; }).map((e) => e.textContent.trim().slice(0, 20) + ':' + Math.round(e.getBoundingClientRect().height)).slice(0, 8));
    return out;
  },
};
