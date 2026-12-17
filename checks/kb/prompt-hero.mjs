// Keyboard and behaviour checks for PromptHero. Facts only.
const act = (p) => p.evaluate(() => {
  const a = document.activeElement;
  if (!a) return 'none';
  return a.tagName.toLowerCase() + (a.name ? '[' + a.name + ']' : '') + '|' + (a.textContent || a.value || '').trim().slice(0, 40);
});
const ghost = (p, s) => p.evaluate((s) => document.querySelector(`[data-s="${s}"] textarea + [aria-hidden="true"] > span:first-child`)?.textContent ?? null, s);
const field = (s) => `[data-s="${s}"] textarea`;
const shownReply = (p, s) => p.evaluate((s) => {
  const on = document.querySelector(`[data-s="${s}"] [data-on]`);
  return on ? on.textContent.trim().slice(0, 50) : null;
}, s);

export default {
  async reduced(p) {
    const before = await ghost(p, 'dark');
    await p.waitForTimeout(1200);
    const after = await ghost(p, 'dark');
    return p.evaluate(({ before, after }) => {
      const all = [...document.querySelectorAll('[data-s="dark"] *')];
      const moving = all.filter((e) => { const cs = getComputedStyle(e); return parseFloat(cs.transitionDuration) > 0 || (cs.animationName !== 'none' && parseFloat(cs.animationDuration) > 0); }).length;
      const chip = document.querySelector('[data-s="dark"] li button span:last-child')?.textContent;
      return {
        elementsStillAnimating: moving,
        ghostText: after,
        ghostChangedWhileReduced: before !== after,
        pauseButtonShown: !![...document.querySelectorAll('[data-s="dark"] button')].find((b) => /typing/i.test(b.textContent)),
        firstChip: chip,
        replyShown: document.querySelector('[data-s="dark"] [data-on]')?.textContent.trim().slice(0, 40),
      };
    }, { before, after });
  },
  async exercise(p) {
    const box = p.locator(field('dark'));
    if (!(await box.count())) return;
    await p.waitForTimeout(600);
    await box.focus();
    await p.keyboard.type('Sample prompt');
    await p.keyboard.press('Shift+Enter');
    await p.keyboard.type('second line');
    await p.keyboard.press('Enter');
    await p.waitForTimeout(200);
    const chip = p.locator('[data-s="dark"] li button').first();
    if (await chip.count()) await chip.click();
    await p.waitForTimeout(300);
  },
  async keyboard(p, BASE, fl, SLUG, SHOT) {
    const out = {};
    await p.goto(`${BASE}/t/${fl}/${SLUG}`, { waitUntil: 'load' });
    await p.waitForTimeout(400);

    // 1. Demo runs by itself while idle and on screen.
    out.landmark = await p.evaluate(() => { const s = document.querySelector('[data-s="dark"] section'); return s ? s.getAttribute('aria-labelledby') && document.getElementById(s.getAttribute('aria-labelledby'))?.textContent.trim() : 'missing'; });
    out.sampleLabels = await p.evaluate(() => { const t = document.querySelector('[data-s="dark"]').textContent; return { eyebrow: t.includes('Sample AI assistant'), replyBadge: t.includes('Sample reply') }; });
    out.ghostAtStart = await ghost(p, 'dark');
    await p.waitForTimeout(3600);
    const g1 = await ghost(p, 'dark');
    await p.waitForTimeout(500);
    const g2 = await ghost(p, 'dark');
    out.ghostSamples = [g1, g2];
    out.demoTyping = g1 !== g2;
    await p.locator('[data-s="dark"]').screenshot({ path: `${SHOT}/${fl}-typing.jpg`, type: 'jpeg', quality: 70 });

    // 2. Pause control by keyboard (second instance), then resume.
    const pause = p.locator('[data-s="second"] button', { hasText: /typing/i });
    out.pauseLabelBefore = (await pause.count()) ? (await pause.textContent()).trim() : 'missing';
    if (await pause.count()) {
      await pause.scrollIntoViewIfNeeded();
      await p.waitForTimeout(2200);
      await pause.focus();
      await p.keyboard.press(' ');
      out.pauseLabelAfter = (await pause.textContent()).trim();
      const a = await ghost(p, 'second');
      await p.waitForTimeout(1200);
      out.ghostFrozenWhilePaused = a === (await ghost(p, 'second'));
      await p.keyboard.press('Enter');
      out.pauseLabelResumed = (await pause.textContent()).trim();
    }

    // 3. Focus stops the demo for good; the visitor's text is never overwritten.
    await p.locator(field('dark')).scrollIntoViewIfNeeded();
    await p.locator(field('dark')).focus();
    await p.waitForTimeout(100);
    out.ghostAfterFocus = await ghost(p, 'dark');
    out.valueAfterFocus = await p.locator(field('dark')).inputValue();
    out.stateText = await p.evaluate(() => [...document.querySelectorAll('[data-s="dark"] form span')].map((s) => s.textContent.trim()).filter((t) => /turn/i.test(t))[0] ?? null);
    out.pauseGoneAfterFocus = !(await p.locator('[data-s="dark"] button', { hasText: /typing/i }).count());
    await p.keyboard.type('My own words');
    await p.waitForTimeout(3500);
    out.valueAfterWait = await p.locator(field('dark')).inputValue();

    // 4. Shift+Enter makes a new line; Enter submits.
    await p.keyboard.press('Shift+Enter');
    await p.keyboard.type('line two');
    out.valueWithNewline = JSON.stringify(await p.locator(field('dark')).inputValue());
    await p.keyboard.press('Enter');
    await p.waitForTimeout(200);
    out.valueAfterEnter = await p.locator(field('dark')).inputValue();
    out.previewAfterSubmit = await p.evaluate(() => document.querySelector('[data-s="dark"] figure')?.textContent.trim().slice(0, 120));
    out.liveAfterSubmit = await p.evaluate(() => document.querySelector('[data-s="dark"] [role="status"]')?.textContent.trim());
    out.focusAfterSubmit = await act(p);

    // 5. Enter on an empty box: no submit, a message tied to the field.
    await p.keyboard.press('Enter');
    await p.waitForTimeout(150);
    out.emptySubmit = await p.evaluate(() => { const t = document.querySelector('[data-s="dark"] textarea'); return { invalid: t.getAttribute('aria-invalid'), described: document.getElementById(t.getAttribute('aria-describedby'))?.textContent.trim() }; });

    // 6. Chips by keyboard fill the box and show their sample reply.
    const chip = p.locator('[data-s="dark"] li button').nth(2);
    await chip.focus();
    out.chipFocused = await act(p);
    await p.keyboard.press('Enter');
    await p.waitForTimeout(500);
    out.valueAfterChip = await p.locator(field('dark')).inputValue();
    out.focusAfterChip = await act(p);
    out.caretAtEnd = await p.evaluate(() => { const t = document.querySelector('[data-s="dark"] textarea'); return t.selectionStart === t.value.length; });
    out.replyAfterChip = await shownReply(p, 'dark');
    await p.locator('[data-s="dark"]').screenshot({ path: `${SHOT}/${fl}-chip.jpg`, type: 'jpeg', quality: 70 });

    // 7. Edge cases.
    out.emptyCase = await p.evaluate(() => { const s = document.querySelector('[data-s="empty"]'); return { chips: s.querySelectorAll('li button').length, ghost: !!s.querySelector('textarea + [aria-hidden]'), text: s.querySelector('figure')?.textContent.trim().slice(0, 60) }; });
    out.oneCase = await p.evaluate(() => { const s = document.querySelector('[data-s="one"]'); return { chips: s.querySelectorAll('li button').length, ghost: s.querySelector('textarea + [aria-hidden] > span')?.textContent, pause: !![...s.querySelectorAll('button')].find((b) => /typing/i.test(b.textContent)) }; });
    out.fiftyChips = await p.evaluate(() => document.querySelectorAll('[data-s="fifty"] li button').length);
    out.noautoPause = await p.evaluate(() => !![...document.querySelectorAll('[data-s="noauto"] button')].find((b) => /typing/i.test(b.textContent)));
    out.horizontalOverflow = await p.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth);
    out.duplicateIds = await p.evaluate(() => { const ids = [...document.querySelectorAll('[id]')].map((e) => e.id); return ids.filter((x, i) => ids.indexOf(x) !== i).length; });
    out.smallTargets = await p.evaluate(() => [...document.querySelectorAll('#cg-test button, #cg-test textarea')].filter((e) => { const r = e.getBoundingClientRect(); return r.width && r.height < 44; }).map((e) => e.textContent.trim().slice(0, 20) + ':' + Math.round(e.getBoundingClientRect().height)).slice(0, 8));
    return out;
  },
};
