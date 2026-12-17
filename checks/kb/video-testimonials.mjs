// Keyboard and behaviour checks for VideoTestimonials. Facts only.
const act = (p) => p.evaluate(() => {
  const a = document.activeElement;
  if (!a) return 'none';
  return a.tagName.toLowerCase() + '|' + (a.getAttribute('aria-label') || a.textContent || '').trim().slice(0, 50);
});
const dialogOpen = (p, s, k = 0) => p.evaluate(({ s, k }) => !!document.querySelectorAll(`[data-s="${s}"] dialog`)[k]?.open, { s, k });
const videos = (p) => p.evaluate(() => [...document.querySelectorAll('#cg-test video')].map((v) => ({
  section: v.closest('[data-s]')?.getAttribute('data-s'),
  paused: v.paused,
  autoplayAttr: v.hasAttribute('autoplay'),
  muted: v.muted,
  captionsTrack: !!v.querySelector('track[kind="captions"][default]'),
  trackMode: v.textTracks[0]?.mode ?? null,
})));
const markOrigin = (p) => p.evaluate(() => { document.querySelectorAll('[data-kb-origin]').forEach((e) => e.removeAttribute('data-kb-origin')); document.activeElement?.setAttribute('data-kb-origin', ''); });
const focusIsOrigin = (p) => p.evaluate(() => document.activeElement?.hasAttribute('data-kb-origin') ?? false);

export default {
  async reduced(p) {
    // Expand with reduced motion: no animations should run, and Escape should close at once.
    const btn = p.locator('[data-s="video"] li button').first();
    await btn.focus();
    await p.keyboard.press('Enter');
    await p.waitForTimeout(60);
    const afterOpen = await p.evaluate(() => ({
      open: !!document.querySelector('[data-s="video"] dialog')?.open,
      runningAnimations: document.getAnimations().filter((a) => a.playState === 'running').length,
    }));
    await p.keyboard.press('Escape');
    await p.waitForTimeout(60);
    const closedAtOnce = !(await dialogOpen(p, 'video'));
    await p.keyboard.press('Escape');
    return p.evaluate(({ afterOpen, closedAtOnce }) => {
      const all = [...document.querySelectorAll('[data-s="dark"] *')];
      const moving = all.filter((e) => { const cs = getComputedStyle(e); return parseFloat(cs.transitionDuration) > 0 || (cs.animationName !== 'none' && parseFloat(cs.animationDuration) > 0); }).length;
      return { elementsStillAnimating: moving, openedWithReduced: afterOpen.open, animationsRunningAfterOpen: afterOpen.runningAnimations, closedAtOnceOnEscape: closedAtOnce };
    }, { afterOpen, closedAtOnce });
  },

  async exercise(p) {
    // The default demo has quote cards only: open and close each transcript, hover the frames.
    const summaries = p.locator('[data-s="dark"] summary');
    const n = await summaries.count();
    for (let i = 0; i < n; i++) { await summaries.nth(i).click(); await p.waitForTimeout(80); await summaries.nth(i).click(); }
    const frames = p.locator('[data-s="dark"] li article > :first-child');
    const m = Math.min(await frames.count(), 4);
    for (let i = 0; i < m; i++) await frames.nth(i).hover();
    await p.locator('[data-s="dark"] summary').first().focus().catch(() => {});
    await p.keyboard.press('Enter');
    await p.waitForTimeout(150);
  },

  async keyboard(p, BASE, fl, SLUG, SHOT) {
    const out = {};
    await p.goto(`${BASE}/t/${fl}/${SLUG}`, { waitUntil: 'load' });
    await p.waitForTimeout(700);

    // 1. Nothing plays by itself.
    out.videosAtLoad = await videos(p);
    out.darkPlayButtons = await p.evaluate(() => document.querySelectorAll('[data-s="dark"] li button').length);
    out.darkSampleTags = await p.evaluate(() => [...document.querySelectorAll('[data-s="dark"] li')].filter((li) => /\bSample\b/.test(li.textContent)).length);
    out.darkItems = await p.evaluate(() => document.querySelectorAll('[data-s="dark"] li').length);
    out.posterNames = await p.evaluate(() => [...document.querySelectorAll('[data-s="video"] li button')].map((b) => b.getAttribute('aria-label')));
    out.quoteCardsWithoutButton = await p.evaluate(() => [...document.querySelectorAll('[data-s="video"] li')].filter((li) => !li.querySelector('button')).map((li) => li.textContent.trim().slice(0, 40)));

    // 2. Open with Enter: expands, plays, focus moves into the player.
    const first = p.locator('[data-s="video"] li button').first();
    await first.focus();
    await markOrigin(p);
    await p.keyboard.press('Enter');
    await p.waitForTimeout(250);
    await p.screenshot({ path: `${SHOT}/${fl}-expanding.jpg`, type: 'jpeg', quality: 70 });
    await p.waitForTimeout(700);
    out.openedByEnter = await dialogOpen(p, 'video');
    out.focusAfterOpen = await act(p);
    out.dialogName = await p.evaluate(() => { const d = document.querySelector('[data-s="video"] dialog'); const id = d?.getAttribute('aria-labelledby'); return id ? document.getElementById(id)?.textContent : null; });
    out.videosAfterOpen = await videos(p);
    out.transcriptInPlayer = await p.evaluate(() => document.querySelector('[data-s="video"] dialog')?.textContent.includes('Every word of the first sample film'));
    await p.screenshot({ path: `${SHOT}/${fl}-player.jpg`, type: 'jpeg', quality: 70 });

    // 3. Captions toggle with Space.
    const cc = p.locator('[data-s="video"] dialog button[aria-pressed]');
    out.captionsToggleShown = (await cc.count()) > 0;
    if (out.captionsToggleShown) {
      out.captionsBefore = { pressed: await cc.getAttribute('aria-pressed'), text: (await cc.textContent())?.trim() };
      await cc.focus();
      await p.keyboard.press('Space');
      await p.waitForTimeout(200);
      out.captionsAfter = { pressed: await cc.getAttribute('aria-pressed'), text: (await cc.textContent())?.trim(), trackMode: (await videos(p))[0]?.trackMode ?? null };
      await p.keyboard.press('Space');
      await p.waitForTimeout(150);
    }

    // 4. Next with Enter: one video element, the new one plays.
    const next = p.locator('[data-s="video"] dialog button', { hasText: 'Next' });
    if (await next.count()) {
      await next.focus();
      await p.keyboard.press('Enter');
      await p.waitForTimeout(700);
      out.afterNext = { name: await p.evaluate(() => document.querySelector('[data-s="video"] dialog h3')?.textContent), videos: await videos(p) };
      await next.focus();
      await p.keyboard.press('Enter');
      await p.waitForTimeout(500);
      out.thirdHasNoCaptionsNote = await p.evaluate(() => document.querySelector('[data-s="video"] dialog')?.textContent.includes('No captions file'));
    }

    // 5. Escape closes. Focus goes to the poster of the film on screen (after Next twice: the third one).
    const shownName = await p.evaluate(() => document.querySelector('[data-s="video"] dialog h3')?.textContent ?? '');
    await p.keyboard.press('Escape');
    await p.waitForTimeout(800);
    out.openAfterEscape = await dialogOpen(p, 'video');
    out.focusAfterEscape = await act(p);
    out.focusOnPosterOfShownFilm = await p.evaluate((n) => !!n && (document.activeElement?.getAttribute('aria-label') ?? '').includes(n), shownName);
    out.focusOnFirstOpener = await focusIsOrigin(p);
    // Open and close without switching: focus must land on the very poster that opened it.
    await first.focus();
    await markOrigin(p);
    await p.keyboard.press('Enter');
    await p.waitForTimeout(800);
    await p.keyboard.press('Escape');
    await p.waitForTimeout(800);
    out.plainOpenCloseFocusReturned = await focusIsOrigin(p);
    out.videosAfterClose = await videos(p);

    // 6. Only one plays across two instances: open the first, then make the second play.
    const a = p.locator('[data-s="two"] > section').nth(0).locator('li button').first();
    await a.focus();
    await p.keyboard.press('Enter');
    await p.waitForTimeout(800);
    out.twoFirstPlaying = await p.evaluate(() => { const v = document.querySelectorAll('[data-s="two"] > section')[0]?.querySelector('video'); return v ? !v.paused : null; });
    await p.evaluate(() => document.querySelectorAll('[data-s="two"] > section')[1]?.querySelector('li button')?.click());
    await p.waitForTimeout(900);
    out.twoAfterSecondStarted = await p.evaluate(() => [...document.querySelectorAll('[data-s="two"] > section')].map((s) => { const v = s.querySelector('video'); return v ? (v.paused ? 'paused' : 'playing') : 'no video'; }));
    // Same rule through the page event alone, in case autoplay was refused for the scripted click.
    out.pageEventPausesOthers = await p.evaluate(() => {
      const v = document.querySelectorAll('[data-s="two"] > section')[1]?.querySelector('video');
      if (!v) return null;
      let calls = 0;
      const realPause = v.pause.bind(v);
      Object.defineProperty(v, 'paused', { configurable: true, get: () => false });
      v.pause = () => { calls++; };
      window.dispatchEvent(new CustomEvent('cg-video-testimonials:play', { detail: document.createElement('video') }));
      delete v.paused; delete v.pause; realPause();
      return calls;
    });
    await p.keyboard.press('Escape');
    await p.waitForTimeout(700);
    await p.keyboard.press('Escape');
    await p.waitForTimeout(700);
    out.twoOpenAfterEscapes = [await dialogOpen(p, 'two', 0), await dialogOpen(p, 'two', 1)];

    // 7. A video that fails: visible message, transcript still there.
    const bad = p.locator('[data-s="fail"] li button').first();
    await bad.focus();
    await markOrigin(p);
    await p.keyboard.press('Enter');
    await p.waitForTimeout(1500);
    out.failMessage = await p.evaluate(() => document.querySelector('[data-s="fail"] dialog [role="status"]')?.textContent ?? null);
    out.failTranscript = await p.evaluate(() => document.querySelector('[data-s="fail"] dialog')?.textContent.includes('still carries every word'));
    out.failCaptionsDisabled = await p.evaluate(() => document.querySelector('[data-s="fail"] dialog button[aria-pressed]')?.disabled ?? null);
    await p.screenshot({ path: `${SHOT}/${fl}-failed.jpg`, type: 'jpeg', quality: 70 });
    await p.keyboard.press('Escape');
    await p.waitForTimeout(800);
    out.failClosed = !(await dialogOpen(p, 'fail'));
    out.failFocusReturned = await focusIsOrigin(p);

    // 8. Mouse: click a poster, click the dimmed page to close.
    await p.locator('[data-s="video"] li button').nth(1).click();
    await p.waitForTimeout(800);
    out.clickOpens = await dialogOpen(p, 'video');
    await p.mouse.click(4, 4);
    await p.waitForTimeout(800);
    out.scrimClickCloses = !(await dialogOpen(p, 'video'));

    // 9. Ids and target sizes.
    out.duplicateIds = await p.evaluate(() => { const ids = [...document.querySelectorAll('[id]')].map((e) => e.id); return ids.filter((x, i) => ids.indexOf(x) !== i).length; });
    out.smallTargets = await p.evaluate(() => [...document.querySelectorAll('#cg-test button, #cg-test summary')].filter((e) => { const r = e.getBoundingClientRect(); return r.width && (r.height < 44 || r.width < 44); }).map((e) => (e.getAttribute('aria-label') || e.textContent).trim().slice(0, 20) + ':' + Math.round(e.getBoundingClientRect().width) + 'x' + Math.round(e.getBoundingClientRect().height)).slice(0, 8));
    out.videosAtEnd = await videos(p);
    return out;
  },
};
