// Keyboard and behaviour checks for PodcastPlayer. Returns plain facts.
const st = (p, s, k = 0) =>
  p.evaluate(({ s, k }) => {
    const r = document.querySelectorAll(`[data-s="${s}"] > section`)[k];
    if (!r) return null;
    const a = r.querySelector('audio');
    const range = r.querySelector('input[type="range"]');
    const lines = [...r.querySelectorAll('ol[aria-labelledby] button')];
    const chaps = [...r.querySelectorAll('ol:not([aria-labelledby]) button')];
    const box = r.querySelector('ol[aria-labelledby]')?.parentElement;
    const play = [...r.querySelectorAll('button')].find((b) => /^(Play|Pause)$/.test(b.textContent.trim()));
    return {
      value: range ? Math.round(Number(range.value) * 100) / 100 : null,
      max: range ? Number(range.max) : null,
      valuetext: range?.getAttribute('aria-valuetext') ?? null,
      clock: [...r.querySelectorAll('p')].find((x) => /^\s*\d+:\d{2}(:\d{2})? \/ /.test(x.textContent))?.textContent.trim() ?? null,
      status: [...r.querySelectorAll('p')].find((x) => /^(Playing|Paused|No audio|Audio failed)/.test(x.textContent.trim()))?.textContent.trim().slice(0, 80) ?? null,
      pp: r.style.getPropertyValue('--pp-p') || null,
      audio: a ? { paused: a.paused, t: Math.round(a.currentTime * 100) / 100, rate: a.playbackRate, autoplayAttr: a.hasAttribute('autoplay'), error: !!a.error } : null,
      playLabel: play?.textContent.trim() ?? null,
      playDisabled: play ? play.disabled : null,
      note: r.querySelector('[role="status"]')?.textContent.trim().slice(0, 90) ?? null,
      line: lines.findIndex((b) => b.getAttribute('aria-current') === 'true'),
      lineCount: lines.length,
      tabbableLines: lines.filter((b) => b.tabIndex === 0).length,
      chapter: chaps.findIndex((b) => b.getAttribute('aria-current') === 'true'),
      follow: r.querySelector('button[aria-pressed]')?.getAttribute('aria-pressed') ?? null,
      boxScroll: box ? Math.round(box.scrollTop) : null,
    };
  }, { s, k });
const act = (p) =>
  p.evaluate(() => {
    const a = document.activeElement;
    if (!a) return 'none';
    return a.tagName.toLowerCase() + (a.type ? '[' + a.type + ']' : '') + '|' + (a.getAttribute('aria-label') || a.labels?.[0]?.textContent || a.textContent || '').trim().slice(0, 40) + (a.dataset.i ? '#' + a.dataset.i : '');
  });
const scrollY = (p) => p.evaluate(() => Math.round(window.scrollY));
const shot = async (p, s, path) => {
  const box = await p.locator(`[data-s="${s}"]`).first().boundingBox();
  if (!box) return;
  const vw = p.viewportSize();
  await p.evaluate((y) => window.scrollTo(0, y), Math.max(0, box.y + (await scrollY(p)) - 8));
  await p.waitForTimeout(150);
  const b2 = await p.locator(`[data-s="${s}"]`).first().boundingBox();
  await p.screenshot({ path, type: 'jpeg', quality: 70, clip: { x: 0, y: Math.max(0, b2.y), width: vw.width, height: Math.min(b2.height, vw.height) } });
};
// The play button is the first button of each player.
const playBtn = (p, s, k = 0) => p.locator(`[data-s="${s}"] > section`).nth(k).locator('button').first();

export default {
  async reduced(p) {
    const moving = await p.evaluate(() => [...document.querySelectorAll('[data-s="dark"] *')].filter((e) => { const cs = getComputedStyle(e); return parseFloat(cs.transitionDuration) > 0 || (cs.animationName !== 'none' && parseFloat(cs.animationDuration) > 0); }).length);
    // Play the test clip with reduced motion: the fill must still follow (from timeupdate, no frame loop).
    const btn = playBtn(p, 'audio');
    await btn.focus();
    await p.keyboard.press('Space');
    await p.waitForTimeout(1600);
    const s = await st(p, 'audio');
    await btn.focus();
    if (s?.audio && !s.audio.paused) await p.keyboard.press('Space');
    return { elementsStillAnimating: moving, playedWithReduced: s?.audio ? !s.audio.paused : null, fillAfterPlay: s?.pp ?? null, timeAfterPlay: s?.audio?.t ?? null };
  },

  async exercise(p) {
    const wave = p.locator('[data-s="dark"] input[type="range"]').first();
    const box = await wave.boundingBox();
    if (box) for (const f of [0.1, 0.4, 0.8, 0.95]) { await p.mouse.move(box.x + box.width * f, box.y + box.height / 2); await p.waitForTimeout(40); }
    await wave.focus();
    for (const k of ['ArrowRight', 'ArrowRight', 'PageUp', 'End', 'Home', 'PageUp']) { await p.keyboard.press(k); await p.waitForTimeout(60); }
    const chaps = p.locator('[data-s="dark"] ol:not([aria-labelledby]) button');
    const n = Math.min(await chaps.count(), 4);
    for (let i = 0; i < n; i++) { await chaps.nth(i).click(); await p.waitForTimeout(120); }
    const lines = p.locator('[data-s="dark"] ol[aria-labelledby] button');
    const m = Math.min(await lines.count(), 3);
    for (let i = 0; i < m; i++) { await lines.nth(i).click(); await p.waitForTimeout(100); }
    const tb = await p.locator('[data-s="dark"] ol[aria-labelledby]').first().boundingBox();
    if (tb) { await p.mouse.move(tb.x + tb.width / 2, tb.y + 40); await p.mouse.wheel(0, 120); await p.waitForTimeout(150); }
    await p.locator('[data-s="dark"] button[aria-pressed]').first().click();
    await p.waitForTimeout(400);
  },

  async keyboard(p, BASE, fl, SLUG, SHOT) {
    const out = {};
    await p.goto(`${BASE}/t/${fl}/${SLUG}`, { waitUntil: 'load' });
    await p.waitForTimeout(900);

    // 0. Server HTML and the state at load: nothing plays, nothing autoplays.
    const html = await (await p.request.get(`${BASE}/t/${fl}/${SLUG}`)).text();
    out.ssrRanges = (html.match(/type="range"/g) || []).length;
    out.ssrHasUnavailableNote = html.includes('Audio not available in this sample');
    out.audiosAtLoad = await p.evaluate(() => [...document.querySelectorAll('#cg-test audio')].map((a) => ({ s: a.closest('[data-s]')?.getAttribute('data-s'), paused: a.paused, autoplayAttr: a.hasAttribute('autoplay'), preload: a.preload })));
    out.darkAtLoad = await st(p, 'dark');
    out.rangeLabel = await p.evaluate(() => document.querySelector('[data-s="dark"] input[type="range"]')?.labels?.[0]?.textContent ?? null);

    // 1. No src: seek with the keyboard; the transcript follows inside its box, the page does not move.
    const range = p.locator('[data-s="dark"] input[type="range"]').first();
    await range.focus();
    await p.waitForTimeout(200);
    const y0 = await scrollY(p);
    await p.keyboard.press('ArrowRight');
    await p.keyboard.press('ArrowRight');
    await p.keyboard.press('ArrowRight');
    out.after3Right = await st(p, 'dark');
    await p.keyboard.press('PageUp');
    out.afterPageUp = (await st(p, 'dark')).value;
    await p.keyboard.press('End');
    await p.waitForTimeout(900);
    out.afterEnd = await st(p, 'dark');
    out.pageScrollUnchangedBySeek = (await scrollY(p)) === y0;
    out.focusAfterEnd = await act(p);
    await shot(p, 'dark', `${SHOT}/${fl}-dark-end.jpg`);
    await range.focus();
    await p.keyboard.press('Home');
    await p.waitForTimeout(700);
    out.afterHome = await st(p, 'dark');

    // 2. Chapters: Enter on the third chapter seeks there.
    const ch = p.locator('[data-s="dark"] ol:not([aria-labelledby]) button');
    out.chapterCount = await ch.count();
    await ch.nth(2).focus();
    await p.keyboard.press('Enter');
    await p.waitForTimeout(700);
    out.afterChapter3 = await st(p, 'dark');

    // 3. Transcript: one tab stop, arrows move, Enter seeks; page never scrolls.
    const y1 = await scrollY(p);
    const rover = p.locator('[data-s="dark"] ol[aria-labelledby] button[tabindex="0"]');
    out.roverCount = await rover.count();
    await rover.first().focus();
    out.roverFocus = await act(p);
    await p.keyboard.press('ArrowDown');
    await p.keyboard.press('ArrowDown');
    out.afterTwoDown = await act(p);
    await p.keyboard.press('Enter');
    await p.waitForTimeout(500);
    out.afterLineEnter = await st(p, 'dark');
    await p.keyboard.press('End');
    out.afterLinesEnd = await act(p);
    await p.waitForTimeout(200);
    out.afterLinesEndState = await st(p, 'dark');
    out.pageScrollUnchangedInTranscript = (await scrollY(p)) === y1;

    // 4. The user scrolls the transcript: following stops, and a seek no longer moves the box.
    await p.keyboard.press('Home');
    await p.keyboard.press('Enter');
    await p.waitForTimeout(600);
    const tb = await p.locator('[data-s="dark"] ol[aria-labelledby]').first().boundingBox();
    await p.mouse.move(tb.x + tb.width / 2, tb.y + 30);
    await p.mouse.wheel(0, 160);
    await p.waitForTimeout(400);
    const afterWheel = await st(p, 'dark');
    out.followAfterWheel = afterWheel.follow;
    await range.focus();
    await p.keyboard.press('End');
    await p.waitForTimeout(800);
    const afterSeekNoFollow = await st(p, 'dark');
    out.boxScrollWheelThenSeek = [afterWheel.boxScroll, afterSeekNoFollow.boxScroll];
    out.lineAfterSeekNoFollow = afterSeekNoFollow.line;
    const follow = p.locator('[data-s="dark"] button[aria-pressed]').first();
    await follow.focus();
    await p.keyboard.press('Space');
    await p.waitForTimeout(800);
    out.afterFollowOn = await st(p, 'dark');

    // 5. A real (silent) clip: Space plays, the fill and the transcript move, speed, skip.
    const play = playBtn(p, 'audio');
    await play.focus();
    await p.keyboard.press('Space');
    await p.waitForTimeout(1500);
    out.audioPlaying = await st(p, 'audio');
    out.focusOnPlayAfterSpace = await act(p);
    await shot(p, 'audio', `${SHOT}/${fl}-playing.jpg`);
    await p.waitForTimeout(1300);
    out.audioLater = await st(p, 'audio');
    await p.locator('[data-s="audio"] select').first().selectOption('1.5');
    await p.waitForTimeout(150);
    out.rateAfterSelect = (await st(p, 'audio')).audio?.rate ?? null;
    await p.locator('[data-s="audio"] button[aria-label="Back 15 seconds"]').first().focus();
    await p.keyboard.press('Enter');
    await p.waitForTimeout(250);
    out.afterBack15 = (await st(p, 'audio')).audio;
    await p.locator('[data-s="audio"] button[aria-label="Forward 30 seconds"]').first().focus();
    await p.keyboard.press('Enter');
    await p.waitForTimeout(700);
    out.afterForward30 = await st(p, 'audio');
    await play.focus();
    await p.keyboard.press('Space');
    await p.waitForTimeout(500);
    out.afterReplay = (await st(p, 'audio')).audio;
    if (out.afterReplay && !out.afterReplay.paused) await p.keyboard.press('Space');
    await p.waitForTimeout(200);

    // 6. Only one plays at a time across instances.
    const a1 = playBtn(p, 'two', 0);
    const a2 = playBtn(p, 'two', 1);
    await a1.focus();
    await p.keyboard.press('Space');
    await p.waitForTimeout(600);
    out.twoFirstOnly = [(await st(p, 'two', 0)).audio?.paused, (await st(p, 'two', 1)).audio?.paused];
    await a2.focus();
    await p.keyboard.press('Space');
    await p.waitForTimeout(700);
    out.twoAfterSecond = [(await st(p, 'two', 0)).audio?.paused, (await st(p, 'two', 1)).audio?.paused];
    out.twoStatus = [(await st(p, 'two', 0)).status, (await st(p, 'two', 1)).status];
    await a2.focus();
    await p.keyboard.press('Space');

    // 7. Audio that fails: message, play disabled, chapters and transcript still there.
    out.fail = await st(p, 'fail');

    // 8. Ids, target sizes, everything paused at the end.
    out.duplicateIds = await p.evaluate(() => { const ids = [...document.querySelectorAll('[id]')].map((e) => e.id); return ids.filter((x, i) => ids.indexOf(x) !== i).length; });
    out.smallTargets = await p.evaluate(() => [...document.querySelectorAll('#cg-test button, #cg-test select')].filter((e) => { const r = e.getBoundingClientRect(); return r.width && (r.height < 44 || r.width < 44); }).map((e) => (e.getAttribute('aria-label') || e.textContent).trim().slice(0, 20) + ':' + Math.round(e.getBoundingClientRect().width) + 'x' + Math.round(e.getBoundingClientRect().height)).slice(0, 8));
    out.audiosAtEnd = await p.evaluate(() => [...document.querySelectorAll('#cg-test audio')].map((a) => a.paused));
    return out;
  },
};
