const act = (p) => p.evaluate(() => { const a = document.activeElement; return a ? (a.getAttribute('role') || a.tagName.toLowerCase()) + (a.getAttribute('aria-activedescendant') ? '#' + document.getElementById(a.getAttribute('aria-activedescendant'))?.textContent?.slice(0, 30) : '') + '|' + (a.textContent || a.value || '').trim().slice(0, 30) : 'none'; });
const open = (p, s) => p.evaluate((s) => !!document.querySelector(`[data-s="${s}"] dialog`)?.open, s);
export default {
  async reduced(p) {
    return p.evaluate(() => { const el = document.querySelector('[data-s="dark"] [role="listbox"]')?.parentElement; const all = [...document.querySelectorAll('[data-s="dark"] *')]; const moving = all.filter(e => { const cs = getComputedStyle(e); return parseFloat(cs.transitionDuration) > 0 || (cs.animationName !== 'none' && parseFloat(cs.animationDuration) > 0); }).length; return { elementsStillAnimating: moving }; });
  },
  async exercise(p) {
    const inputs = await p.$$('[role="combobox"]');
    if (!inputs.length) { await p.keyboard.press('Control+k'); await p.waitForTimeout(250); await p.keyboard.type('th'); await p.keyboard.press('ArrowDown'); await p.keyboard.press('Escape'); await p.keyboard.press('Escape'); await p.waitForTimeout(200); }
  },
  async keyboard(p, BASE, fl, SLUG, SHOT) {
    const out = {};
    await p.goto(`${BASE}/t/${fl}/${SLUG}`, { waitUntil: 'load' }); await p.waitForTimeout(700);
    // 1. dialog via keyboard on its trigger
    const trig = p.locator('[data-s="dialog1"] button').first();
    await trig.focus(); out.triggerFocused = await act(p);
    await p.keyboard.press('Enter'); await p.waitForTimeout(400);
    out.openedByEnter = await open(p, 'dialog1'); out.focusAfterOpen = await act(p);
    await p.screenshot({ path: `${SHOT}/${fl}-dialog-open.jpg`, type: 'jpeg', quality: 70 });
    await p.keyboard.type('theme'); await p.waitForTimeout(150);
    out.optionsAfterFuzzy = await p.evaluate(() => [...document.querySelectorAll('[data-s="dialog1"] [role="option"]')].map(o => o.textContent.trim().slice(0, 40)));
    out.liveRegion = await p.evaluate(() => [...document.querySelectorAll('[data-s="dialog1"] [role="status"]')].map(s => s.textContent));
    await p.keyboard.press('Enter'); await p.waitForTimeout(250);
    out.subPage = await p.evaluate(() => [...document.querySelectorAll('[data-s="dialog1"] [role="option"]')].map(o => o.textContent.trim().slice(0, 30)));
    await p.screenshot({ path: `${SHOT}/${fl}-subpage.jpg`, type: 'jpeg', quality: 70 });
    await p.keyboard.press('ArrowDown'); out.activeAfterDown = await act(p);
    await p.keyboard.press('Backspace'); await p.waitForTimeout(150);
    out.afterBackspaceCount = await p.evaluate(() => document.querySelectorAll('[data-s="dialog1"] [role="option"]').length);
    const tabs = []; for (let i = 0; i < 4; i++) { await p.keyboard.press('Tab'); tabs.push(await p.evaluate(() => !!document.activeElement.closest('[data-s="dialog1"] dialog'))); }
    out.tabStaysInDialog = tabs.every(Boolean);
    await p.locator('[data-s="dialog1"] [role="combobox"]').focus();
    await p.keyboard.type('zzzz'); await p.waitForTimeout(150);
    out.emptyText = await p.evaluate(() => document.querySelector('[data-s="dialog1"] dialog').textContent.includes('No results'));
    await p.keyboard.press('Escape'); out.openAfterEsc1 = await open(p, 'dialog1');
    out.queryAfterEsc1 = await p.evaluate(() => document.querySelector('[data-s="dialog1"] [role="combobox"]')?.value);
    await p.keyboard.press('Escape'); await p.waitForTimeout(300);
    out.openAfterEsc2 = await open(p, 'dialog1'); out.focusReturned = await act(p);
    // 2. Ctrl+K opens first palette with shortcut; second instance stays closed
    await p.locator('body').click({ position: { x: 5, y: 5 } });
    await p.keyboard.press('Control+k'); await p.waitForTimeout(300);
    out.ctrlK = { first: await open(p, 'dialog1'), second: await open(p, 'dialog2') };
    await p.keyboard.press('Escape'); await p.waitForTimeout(250);
    // 3. backdrop click closes
    await trig.click(); await p.waitForTimeout(300); await p.mouse.click(10, 880); await p.waitForTimeout(300);
    out.backdropCloses = !(await open(p, 'dialog1'));
    // 4. selecting an item closes and runs (inline: hover moves marker, click keeps focus)
    const inl = p.locator('[data-s="dark"] [role="combobox"]'); await inl.focus(); await inl.type('inv');
    out.inlineFirst = await p.evaluate(() => { const i = document.querySelector('[data-s="dark"] [role="combobox"]'); return document.getElementById(i.getAttribute('aria-activedescendant'))?.textContent.trim().slice(0, 30); });
    // 5. unique ids across instances
    out.duplicateIds = await p.evaluate(() => { const ids = [...document.querySelectorAll('[id]')].map(e => e.id); return ids.filter((x, i) => ids.indexOf(x) !== i).length; });
    // 6. target sizes of interactive elements in dark section and dialog trigger
    out.smallTargets = await p.evaluate(() => [...document.querySelectorAll('#cg-test button, #cg-test [role="option"], #cg-test input')].filter(e => { const r = e.getBoundingClientRect(); return r.width && (r.height < 44 && e.tagName !== 'INPUT'); }).map(e => e.textContent.trim().slice(0, 20) + ':' + Math.round(e.getBoundingClientRect().height)).slice(0, 8));
    return out;
  },
};
