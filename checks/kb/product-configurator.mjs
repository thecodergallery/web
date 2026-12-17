// Keyboard and behaviour checks for ProductConfigurator. Returns plain facts.
const st = (p, s, k = 0) =>
  p.evaluate(({ s, k }) => {
    const r = document.querySelectorAll(`[data-s="${s}"] > section`)[k];
    if (!r) return null;
    const fig = r.querySelector('figure');
    const svg = r.querySelector('svg[role="img"]');
    const cta = r.querySelector('button[type="submit"]');
    return {
      groups: [...r.querySelectorAll('fieldset')].map((f) => ({
        legend: f.querySelector('legend')?.textContent.trim().slice(0, 50) ?? null,
        radios: f.querySelectorAll('input[type="radio"]').length,
        checked: f.querySelector('input:checked')?.closest('label')?.textContent.trim().slice(0, 40) ?? null,
        disabled: f.querySelectorAll('input:disabled').length,
      })),
      total: [...r.querySelectorAll('p')].find((x) => /^Total/.test(x.textContent.trim()))?.textContent.trim() ?? null,
      lines: [...r.querySelectorAll('dl > div')].map((d) => d.textContent.replace(/\s+/g, ' ').trim()),
      look: fig ? { shade: fig.style.getPropertyValue('--pcf-shade'), base: fig.style.getPropertyValue('--pcf-base'), scale: fig.style.getPropertyValue('--pcf-scale'), finish: fig.getAttribute('data-finish'), lit: fig.hasAttribute('data-lit') } : null,
      previewLabel: svg?.getAttribute('aria-label') ?? null,
      caption: fig?.querySelector('figcaption')?.textContent.trim() ?? null,
      cta: cta ? { text: cta.textContent.trim(), disabled: cta.disabled } : null,
      blocked: [...r.querySelectorAll('p')].find((x) => /^Not available/.test(x.textContent.trim()))?.textContent.trim() ?? null,
      status: r.querySelector('[role="status"]')?.textContent.trim() ?? null,
      live: r.querySelector('[aria-live="polite"]')?.textContent.trim() ?? null,
      lightPressed: r.querySelector('button[aria-pressed]')?.getAttribute('aria-pressed') ?? null,
    };
  }, { s, k });
const act = (p) =>
  p.evaluate(() => {
    const a = document.activeElement;
    if (!a) return 'none';
    return a.tagName.toLowerCase() + (a.type ? '[' + a.type + ']' : '') + '|' + ((a.type === 'radio' ? a.closest('label')?.textContent : a.textContent) || '').trim().slice(0, 40) + (a.checked ? ' (checked)' : '');
  });
const shot = async (p, s, path) => {
  const loc = p.locator(`[data-s="${s}"]`).first();
  await loc.evaluate((e) => e.scrollIntoView({ block: 'start' }));
  await p.waitForTimeout(250);
  const b = await loc.boundingBox();
  const vw = p.viewportSize();
  if (b) await p.screenshot({ path, type: 'jpeg', quality: 70, clip: { x: 0, y: Math.max(0, b.y), width: vw.width, height: Math.min(b.height, vw.height) } });
};

export default {
  async reduced(p) {
    const moving = await p.evaluate(() => [...document.querySelectorAll('[data-s="dark"] *')].filter((e) => { const cs = getComputedStyle(e); return parseFloat(cs.transitionDuration) > 0 || (cs.animationName !== 'none' && parseFloat(cs.animationDuration) > 0); }).length);
    // Change the colour with reduced motion: the preview must switch at once.
    await p.locator('[data-s="dark"] fieldset').first().locator('input:checked').focus();
    await p.keyboard.press('ArrowRight');
    await p.waitForTimeout(30);
    const lamp = await p.evaluate(() => { const g = document.querySelector('[data-s="dark"] svg[role="img"] g'); return g ? getComputedStyle(g).transitionDuration : null; });
    await p.keyboard.press('ArrowLeft');
    return { elementsStillAnimating: moving, lampTransitionDuration: lamp };
  },

  async exercise(p) {
    const labels = p.locator('[data-s="dark"] fieldset label');
    const n = await labels.count();
    for (let i = 0; i < n; i++) { await labels.nth(i).click({ force: true }); await p.waitForTimeout(60); }
    await p.locator('[data-s="dark"] fieldset input[type="radio"]').first().focus();
    for (const k of ['ArrowRight', 'ArrowRight', 'ArrowLeft', 'Tab', 'ArrowDown', 'ArrowDown']) { await p.keyboard.press(k); await p.waitForTimeout(60); }
    await p.locator('[data-s="dark"] button[aria-pressed]').first().click();
    await p.locator('[data-s="dark"] button[type="submit"]').first().click();
    await p.waitForTimeout(700);
  },

  async keyboard(p, BASE, fl, SLUG, SHOT) {
    const out = {};
    await p.goto(`${BASE}/t/${fl}/${SLUG}`, { waitUntil: 'load' });
    await p.waitForTimeout(700);

    // 0. Server HTML: native radios and the sample price already there.
    const html = await (await p.request.get(`${BASE}/t/${fl}/${SLUG}`)).text();
    out.ssrRadios = (html.match(/type="radio"/g) || []).length;
    out.ssrHas189 = html.includes('$189');
    out.initial = await st(p, 'dark');
    out.radiosNamed = await p.evaluate(() => [...document.querySelectorAll('[data-s="dark"] input[type="radio"]')].every((i) => (i.closest('label')?.textContent ?? '').trim().length > 0));
    out.soldOutDescribed = await p.evaluate(() => [...document.querySelectorAll('[data-s="dark"] input[type="radio"]:disabled')].map((i) => document.getElementById(i.getAttribute('aria-describedby') ?? '')?.textContent ?? null));
    out.radioGroupNames = await p.evaluate(() => { const names = [...document.querySelectorAll('#cg-test input[type="radio"]')].map((i) => i.name); return { total: names.length, unique: new Set(names).size }; });

    // 1. Shade colour: arrows move the choice, the preview recolours, sold-out Saffron is skipped.
    const firstChecked = p.locator('[data-s="dark"] fieldset').first().locator('input:checked');
    await firstChecked.focus();
    out.focusStart = await act(p);
    await p.keyboard.press('ArrowRight');
    await p.waitForTimeout(100);
    out.afterRight = { focus: await act(p), look: (await st(p, 'dark')).look, total: (await st(p, 'dark')).total };
    await p.keyboard.press('ArrowRight');
    out.afterRight2Total = (await st(p, 'dark')).total;
    await p.keyboard.press('ArrowRight');
    await p.keyboard.press('ArrowRight');
    out.afterSkippingSoldOut = await act(p);
    await p.waitForTimeout(700);
    out.liveAfterPause = (await st(p, 'dark')).live;

    // 2. Material with the keyboard: Tab into the next group, arrows to brass.
    await p.keyboard.press('Tab');
    out.tabToMaterial = await act(p);
    await p.keyboard.press('ArrowDown');
    await p.keyboard.press('ArrowDown');
    await p.waitForTimeout(100);
    out.afterBrass = await st(p, 'dark');

    // 3. Size: Tab into the group (Medium), ArrowRight to Large.
    await p.keyboard.press('Tab');
    out.tabToSize = await act(p);
    await p.keyboard.press('ArrowRight');
    await p.waitForTimeout(800);
    out.afterLarge = await st(p, 'dark');
    await shot(p, 'dark', `${SHOT}/${fl}-configured.jpg`);

    // 4. Next Tab stops after the size group, then add to cart (no callback in the demo: it says so).
    const order = [];
    for (let i = 0; i < 2; i++) { await p.keyboard.press('Tab'); order.push(await act(p)); }
    out.tabAfterSize = order;
    const cta = p.locator('[data-s="dark"] button[type="submit"]').first();
    await cta.focus();
    await p.keyboard.press('Enter');
    await p.waitForTimeout(200);
    out.afterAddToCart = (await st(p, 'dark')).status;

    // 5. Light switch with Space.
    const lamp = p.locator('[data-s="dark"] button[aria-pressed]').first();
    await lamp.focus();
    await p.keyboard.press('Space');
    await p.waitForTimeout(100);
    out.afterLightOff = { pressed: (await st(p, 'dark')).lightPressed, lit: (await st(p, 'dark')).look?.lit };
    await p.keyboard.press('Space');

    // 6. Other cases.
    out.preset = await st(p, 'preset');
    out.soldout = await st(p, 'soldout');
    out.empty = await st(p, 'empty');
    out.one = await st(p, 'one');
    const fifty = await st(p, 'fifty');
    out.fifty = { groups: fifty.groups, total: fifty.total };
    // Two instances: a change in the first leaves the second alone.
    const t0 = p.locator('[data-s="two"] > section').nth(0).locator('fieldset').first().locator('input:checked');
    await t0.focus();
    await p.keyboard.press('ArrowRight');
    await p.waitForTimeout(100);
    out.twoChecked = [(await st(p, 'two', 0)).groups[0]?.checked, (await st(p, 'two', 1)).groups[0]?.checked];
    await shot(p, 'light', `${SHOT}/${fl}-light.jpg`);

    // 7. Ids and target sizes.
    out.duplicateIds = await p.evaluate(() => { const ids = [...document.querySelectorAll('[id]')].map((e) => e.id); return ids.filter((x, i) => ids.indexOf(x) !== i).length; });
    out.smallTargets = await p.evaluate(() => [...document.querySelectorAll('#cg-test button, #cg-test fieldset label')].filter((e) => { const r = e.getBoundingClientRect(); return r.width && (r.height < 44 || r.width < 44); }).map((e) => e.textContent.trim().slice(0, 20) + ':' + Math.round(e.getBoundingClientRect().width) + 'x' + Math.round(e.getBoundingClientRect().height)).slice(0, 8));
    return out;
  },
};
