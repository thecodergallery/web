// Keyboard / behaviour checks for CodeTabs. Returns plain facts.
const act = (p) => p.evaluate(() => { const a = document.activeElement; return a ? (a.getAttribute('role') || a.tagName.toLowerCase()) + '|' + (a.getAttribute('aria-label') || a.textContent || '').trim().slice(0, 40) : 'none'; });
const sel = (s) => `[data-s="${s}"]`;
const state = (p, s) => p.evaluate((s) => {
  const root = document.querySelector(`[data-s="${s}"]`);
  const tabs = [...root.querySelectorAll('[role="tab"]')];
  const on = tabs.find((t) => t.getAttribute('aria-selected') === 'true');
  const panel = on ? document.getElementById(on.getAttribute('aria-controls')) : null;
  const shown = [...root.querySelectorAll('[role="tabpanel"]')].filter((x) => !x.hidden);
  return {
    selected: on?.textContent.trim(),
    tabindex0: tabs.filter((t) => t.tabIndex === 0).map((t) => t.textContent.trim()),
    panelMatches: !!panel && shown.length === 1 && shown[0] === panel,
    markerTransform: root.querySelector('[role="tablist"] > span[aria-hidden="true"]')?.style.transform || '',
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
    const tab = p.locator('[data-s="dark"] [role="tab"]').first();
    await tab.focus();
    for (const k of ['ArrowRight', 'ArrowRight', 'End', 'Home', 'ArrowLeft']) { await p.keyboard.press(k); await p.waitForTimeout(80); }
    await p.locator('[data-s="pm"] [role="tab"]').nth(2).click();
    await p.waitForTimeout(150);
  },
  async keyboard(p, BASE, fl, SLUG, SHOT) {
    const out = {};
    await p.goto(`${BASE}/t/${fl}/${SLUG}`, { waitUntil: 'load' });
    await p.waitForTimeout(700);
    // 1. Roving tabindex and arrow keys
    out.initial = await state(p, 'dark');
    await p.locator(`${sel('dark')} [role="tab"]`).first().focus();
    await p.keyboard.press('ArrowRight'); await p.waitForTimeout(120);
    out.afterRight = { ...(await state(p, 'dark')), focus: await act(p) };
    await p.keyboard.press('End'); await p.waitForTimeout(120);
    out.afterEnd = { ...(await state(p, 'dark')), focus: await act(p) };
    await p.keyboard.press('ArrowRight'); await p.waitForTimeout(120);
    out.afterRightWraps = (await state(p, 'dark')).selected;
    await p.keyboard.press('ArrowLeft'); await p.keyboard.press('Home'); await p.waitForTimeout(450);
    out.afterHome = { ...(await state(p, 'dark')), focus: await act(p) };
    // Tab from the tab list goes to the copy button, then into the code scroller
    await p.keyboard.press('Tab'); out.tab1 = await act(p);
    await p.keyboard.press('Tab'); out.tab2 = await act(p);
    out.tokenKinds = await p.evaluate(() => { const c = {}; document.querySelectorAll('[data-s="dark"] [role="tabpanel"]:not([hidden]) [data-k]').forEach((e) => { c[e.dataset.k] = (c[e.dataset.k] || 0) + 1; }); return c; });
    out.highlightBars = await p.evaluate(() => document.querySelectorAll('[data-s="dark"] [role="tabpanel"]:not([hidden]) [style*="--line"]').length);
    await p.locator(sel('dark')).screenshot({ path: `${SHOT}/${fl}-default.jpg`, type: 'jpeg', quality: 70 });
    // 2. Copy fails (clipboard rejects): failed state, code selected, announced
    await p.evaluate(() => { Object.defineProperty(navigator, 'clipboard', { configurable: true, value: { writeText: () => Promise.reject(new Error('denied')) } }); });
    const copy = p.locator(`${sel('dark')} [role="tablist"] ~ button`);
    await copy.focus(); await p.keyboard.press('Enter'); await p.waitForTimeout(250);
    out.failed = await p.evaluate(() => {
      const root = document.querySelector('[data-s="dark"]');
      const code = root.querySelector('[role="tabpanel"]:not([hidden]) code');
      return {
        buttonText: root.querySelector('[role="tablist"] ~ button').textContent.trim(),
        notice: [...root.querySelectorAll('p')].map((x) => x.textContent).find((t) => t.includes('Copy failed')) || '',
        selectionIsCode: window.getSelection().toString() === code.textContent,
        selectionLength: window.getSelection().toString().length,
        live: root.querySelector('[role="status"]').textContent,
        liveAttr: root.querySelector('[role="status"]').getAttribute('aria-live'),
      };
    });
    await p.locator(sel('dark')).screenshot({ path: `${SHOT}/${fl}-copy-failed.jpg`, type: 'jpeg', quality: 70 });
    // 3. Clipboard missing entirely
    await p.evaluate(() => { Object.defineProperty(navigator, 'clipboard', { configurable: true, value: undefined }); });
    await p.locator(`${sel('pm')} [role="tablist"] ~ button`).click(); await p.waitForTimeout(200);
    out.missingApi = await p.evaluate(() => document.querySelector('[data-s="pm"] [role="tablist"] ~ button').textContent.trim());
    // 4. Copy works
    await p.evaluate(() => { window.__copied = ''; Object.defineProperty(navigator, 'clipboard', { configurable: true, value: { writeText: (t) => { window.__copied = t; return Promise.resolve(); } } }); });
    await p.locator(`${sel('pm')} [role="tab"]`).nth(1).click(); await p.waitForTimeout(100);
    await p.locator(`${sel('pm')} [role="tablist"] ~ button`).click(); await p.waitForTimeout(200);
    out.copied = await p.evaluate(() => ({ text: window.__copied, button: document.querySelector('[data-s="pm"] [role="tablist"] ~ button').textContent.trim(), live: document.querySelector('[data-s="pm"] [role="status"]').textContent }));
    await p.waitForTimeout(2300);
    out.copiedResets = await p.evaluate(() => document.querySelector('[data-s="pm"] [role="tablist"] ~ button').textContent.trim());
    // 5. Keyboard scrolls the long code region; page does not overflow at 320px
    const scroller = p.locator(`${sel('long')} [role="tabpanel"]:not([hidden]) [role="region"]`);
    out.scrollerLabel = await scroller.getAttribute('aria-label');
    await scroller.focus();
    for (let i = 0; i < 6; i++) await p.keyboard.press('ArrowRight');
    await p.waitForTimeout(200);
    out.scrollerScrolledBy = await scroller.evaluate((e) => e.scrollLeft);
    const size = p.viewportSize();
    await p.setViewportSize({ width: 320, height: 800 }); await p.waitForTimeout(300);
    out.overflowAt320 = await p.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    await p.locator(sel('long')).screenshot({ path: `${SHOT}/${fl}-long-320.jpg`, type: 'jpeg', quality: 70 });
    if (size) await p.setViewportSize(size);
    // 6. Fifty tabs: End reaches the last and scrolls it into the tab list
    await p.locator(`${sel('fifty')} [role="tab"]`).first().focus();
    await p.keyboard.press('End'); await p.waitForTimeout(200);
    out.fiftyEnd = await p.evaluate(() => { const l = document.querySelector('[data-s="fifty"] [role="tablist"]'); const t = l.querySelector('[aria-selected="true"]'); return { selected: t.textContent, listScrolled: l.scrollLeft > 0, visible: t.offsetLeft >= l.scrollLeft && t.offsetLeft + t.offsetWidth <= l.scrollLeft + l.clientWidth + 1 }; });
    // 7. Empty and pre-split tokens, independent instances
    out.emptyText = await p.evaluate(() => document.querySelector('[data-s="empty"]').textContent.trim());
    out.tokenSpans = await p.evaluate(() => [...document.querySelectorAll('[data-s="tokens"] [data-k]')].map((e) => e.dataset.k + ':' + e.textContent));
    out.secondSelected = (await state(p, 'second')).selected;
    out.duplicateIds = await p.evaluate(() => { const ids = [...document.querySelectorAll('[id]')].map((e) => e.id); return ids.filter((x, i) => ids.indexOf(x) !== i).length; });
    out.smallTargets = await p.evaluate(() => [...document.querySelectorAll('#cg-test button')].filter((e) => { const r = e.getBoundingClientRect(); return r.width && (r.height < 44 || r.width < 44); }).map((e) => e.textContent.trim().slice(0, 20) + ':' + Math.round(e.getBoundingClientRect().height)).slice(0, 8));
    return out;
  },
};
