// Keyboard / behaviour checks for KanbanBoard. Returns plain facts.
const sel = (s) => `[data-s="${s}"]`;
const card = (p, s, title) => p.locator(`${sel(s)} button`, { hasText: title }).first();
const live = (p, s) => p.evaluate((s) => document.querySelector(`[data-s="${s}"] [role="status"]`)?.textContent.replace(/ /g, '') || '', s);
const act = (p) => p.evaluate(() => { const a = document.activeElement; return a ? a.tagName.toLowerCase() + '|' + (a.textContent || '').trim().slice(0, 30) : 'none'; });
const order = (p, s) => p.evaluate((s) => [...document.querySelectorAll(`[data-s="${s}"] section`)].map((sec) => {
  const head = sec.querySelector('div');
  return head.firstChild.textContent + ' (' + head.lastChild.textContent.replace(/\D/g, '') + '): ' + [...sec.querySelectorAll('li button')].filter((b) => getComputedStyle(b.parentElement).display !== 'none').map((b) => b.querySelector('span + span > span').textContent.slice(0, 24)).join(' | ');
}), s);
const center = async (loc) => { const b = await loc.boundingBox(); return { x: b.x + b.width / 2, y: b.y + b.height / 2, b }; };

export default {
  async reduced(p) {
    return p.evaluate(() => {
      const all = [...document.querySelectorAll('[data-s="dark"] *')];
      const moving = all.filter((e) => { const cs = getComputedStyle(e); return parseFloat(cs.transitionDuration) > 0 || (cs.animationName !== 'none' && parseFloat(cs.animationDuration) > 0); }).length;
      return { elementsStillAnimating: moving };
    });
  },
  async exercise(p) {
    await card(p, 'nodeco', 'Write docs').focus();
    for (const k of ['Space', 'ArrowDown', 'ArrowRight', 'Escape', 'Space', 'ArrowRight', 'Enter']) { await p.keyboard.press(k); await p.waitForTimeout(60); }
    const a = await center(card(p, 'nodeco', 'Sketch the onboarding'));
    const t = await center(p.locator(`${sel('nodeco')} section`).nth(3));
    await p.mouse.move(a.x, a.y); await p.mouse.down(); await p.mouse.move(a.x + 12, a.y + 6, { steps: 3 });
    await p.mouse.move(t.x, t.y, { steps: 10 }); await p.mouse.up();
    await p.waitForTimeout(200);
  },
  async keyboard(p, BASE, fl, SLUG, SHOT) {
    const out = {};
    await p.goto(`${BASE}/t/${fl}/${SLUG}`, { waitUntil: 'load' });
    await p.waitForTimeout(700);
    out.initialOrder = await order(p, 'dark');
    out.sampleLabel = await p.evaluate(() => document.querySelector('[data-s="dark"] > div > div').textContent.slice(0, 60));
    out.cardDescribedBy = await p.evaluate(() => { const b = document.querySelector('[data-s="dark"] li button'); return document.getElementById(b.getAttribute('aria-describedby'))?.textContent.slice(0, 60); });
    out.liveAttrs = await p.evaluate(() => { const s = document.querySelector('[data-s="dark"] [role="status"]'); return s.getAttribute('aria-live'); });
    // 1. Keyboard move: pick up, move down, move right twice, drop
    await card(p, 'dark', 'Write docs').focus();
    await p.keyboard.press('Space'); await p.waitForTimeout(80);
    out.pick = await live(p, 'dark');
    out.hintWhileHeld = await p.evaluate(() => document.querySelector('[data-s="dark"] [data-on]')?.textContent);
    await p.keyboard.press('ArrowDown'); await p.waitForTimeout(80);
    out.down = await live(p, 'dark');
    out.focusAfterDown = await act(p);
    await p.keyboard.press('ArrowRight'); await p.waitForTimeout(80);
    out.right = await live(p, 'dark');
    out.focusAfterRight = await act(p);
    await p.locator(sel('dark')).screenshot({ path: `${SHOT}/${fl}-key-held.jpg`, type: 'jpeg', quality: 70 });
    await p.keyboard.press('ArrowRight'); await p.waitForTimeout(80);
    out.right2 = await live(p, 'dark');
    await p.keyboard.press('Space'); await p.waitForTimeout(120);
    out.drop = await live(p, 'dark');
    out.orderAfterDrop = await order(p, 'dark');
    out.focusAfterDrop = await act(p);
    // 2. Escape returns the card
    await p.keyboard.press('Enter'); await p.waitForTimeout(80);
    await p.keyboard.press('ArrowLeft'); await p.waitForTimeout(80);
    out.orderWhileMoving = await order(p, 'dark');
    await p.keyboard.press('Escape'); await p.waitForTimeout(120);
    out.cancel = await live(p, 'dark');
    out.orderAfterCancel = await order(p, 'dark');
    out.focusAfterCancel = await act(p);
    // 3. Edges are announced; Tab away cancels
    await p.keyboard.press('Space'); await p.keyboard.press('ArrowUp'); await p.waitForTimeout(80);
    out.topEdge = await live(p, 'dark');
    await p.keyboard.press('Tab'); await p.waitForTimeout(150);
    out.tabAway = await live(p, 'dark');
    out.heldAfterTab = await p.evaluate(() => !!document.querySelector('[data-s="dark"] [data-held]'));
    // 4. Arrow keys move focus between cards when nothing is held
    await card(p, 'dark', 'Fix the login').focus();
    await p.keyboard.press('ArrowDown'); out.navDown = await act(p);
    await p.keyboard.press('ArrowRight'); out.navRight = await act(p);
    await p.keyboard.press('ArrowLeft'); await p.keyboard.press('ArrowLeft'); out.navLeft2 = await act(p);
    // 5. Pointer drag with the mouse: across columns, placeholder and ghost while dragging
    const from = await center(card(p, 'second', 'Write docs'));
    const doneList = p.locator(`${sel('second')} section`).nth(3).locator('ul');
    const to = (await doneList.boundingBox());
    await p.mouse.move(from.x, from.y); await p.mouse.down();
    await p.mouse.move(from.x + 10, from.y + 4, { steps: 2 });
    await p.mouse.move(to.x + to.width / 2, to.y + to.height - 4, { steps: 14 });
    await p.waitForTimeout(120);
    out.midDrag = await p.evaluate(() => {
      const root = document.querySelector('[data-s="second"] > div');
      const ghost = [...root.children].find((e) => e.getAttribute('aria-hidden') === 'true' && e.style.transform);
      return { dragging: root.hasAttribute('data-dragging'), placeholders: root.querySelectorAll('li[aria-hidden="true"]').length, ghost: !!ghost, ghostTransform: ghost?.style.transform || '', counts: [...root.querySelectorAll('section > div > span:last-child')].map((s) => s.textContent.replace(/\D/g, '')).join(',') };
    });
    out.pickByPointer = await live(p, 'second');
    await p.locator(sel('second')).screenshot({ path: `${SHOT}/${fl}-drag.jpg`, type: 'jpeg', quality: 70 });
    await p.mouse.up(); await p.waitForTimeout(150);
    out.pointerDrop = await live(p, 'second');
    out.pointerOrder = await order(p, 'second');
    out.afterDropClean = await p.evaluate(() => { const root = document.querySelector('[data-s="second"] > div'); return { dragging: root.hasAttribute('data-dragging'), placeholders: root.querySelectorAll('li[aria-hidden="true"]').length, held: !!root.querySelector('[data-held]') }; });
    // 5b. Within one column (drag 'Plan the roadmap' to the top of To do)
    const plan = await center(card(p, 'light', 'Plan the roadmap'));
    const top = await center(card(p, 'light', 'Write docs'));
    await p.mouse.move(plan.x, plan.y); await p.mouse.down();
    await p.mouse.move(plan.x, plan.y - 8, { steps: 2 });
    await p.mouse.move(top.x, top.b.y + 4, { steps: 12 }); await p.mouse.up(); await p.waitForTimeout(150);
    out.withinColumn = (await order(p, 'light'))[0];
    // 5c. Escape during a pointer drag cancels it
    const solo = await center(card(p, 'one', 'The only card'));
    await p.mouse.move(solo.x, solo.y); await p.mouse.down(); await p.mouse.move(solo.x + 30, solo.y + 30, { steps: 5 });
    await p.keyboard.press('Escape'); await p.waitForTimeout(100);
    out.escPointer = await live(p, 'one');
    await p.mouse.up();
    out.escPointerClean = await p.evaluate(() => !document.querySelector('[data-s="one"] > div').hasAttribute('data-dragging'));
    // 6. Fifty cards scroll inside the column; dragging near the edge auto-scrolls it
    const list = p.locator(`${sel('fifty')} section`).first().locator('ul');
    out.fiftyList = await list.evaluate((u) => ({ scrollH: u.scrollHeight, clientH: u.clientHeight, overflowY: getComputedStyle(u).overflowY }));
    const lb = await list.boundingBox();
    const first = await center(card(p, 'fifty', 'Sample task 1'));
    await p.mouse.move(first.x, first.y); await p.mouse.down();
    await p.mouse.move(first.x, first.y + 10, { steps: 2 });
    await p.mouse.move(lb.x + lb.width / 2, lb.y + lb.height - 6, { steps: 8 });
    await p.waitForTimeout(900);
    out.autoScrollTop = await list.evaluate((u) => Math.round(u.scrollTop));
    await p.mouse.up(); await p.waitForTimeout(150);
    out.autoScrollDrop = await live(p, 'fifty');
    // 7. Touch: only the grip blocks panning
    out.touchActions = await p.evaluate(() => { const b = document.querySelector('[data-s="dark"] li button'); return { card: getComputedStyle(b).touchAction, grip: getComputedStyle(b.querySelector('[data-kb-handle]')).touchAction }; });
    // 8. Empty, long text, layout
    out.emptyZones = await p.evaluate(() => [...document.querySelectorAll('[data-s="empty"] p')].filter((x) => x.textContent.includes('Drop cards here')).length);
    out.smallTargets = await p.evaluate(() => [...document.querySelectorAll('#cg-test li button')].filter((e) => { const r = e.getBoundingClientRect(); return r.width && (r.height < 44 || r.width < 44); }).length);
    const size = p.viewportSize();
    for (const w of [320, 390]) {
      await p.setViewportSize({ width: w, height: 800 }); await p.waitForTimeout(300);
      out['overflowAt' + w] = await p.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    }
    out.boardScrollsInside = await p.evaluate(() => { const b = document.querySelector('[data-s="dark"] [role="group"]'); return b.scrollWidth > b.clientWidth && getComputedStyle(b).overflowX; });
    out.longCardWraps = await p.evaluate(() => { const b = document.querySelector('[data-s="long"] li button'); return b.scrollWidth <= b.clientWidth + 1; });
    await p.locator(sel('long')).screenshot({ path: `${SHOT}/${fl}-long-320.jpg`, type: 'jpeg', quality: 70 });
    if (size) await p.setViewportSize(size);
    out.duplicateIds = await p.evaluate(() => { const ids = [...document.querySelectorAll('[id]')].map((e) => e.id); return ids.filter((x, i) => ids.indexOf(x) !== i).length; });
    return out;
  },
};
