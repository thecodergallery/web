// Keyboard and behaviour checks for UploadDropzone. Facts only.
const PNG = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==', 'base64');
const png = (name) => ({ name, mimeType: 'image/png', buffer: PNG });
const pdf = (name, size = 2000) => ({ name, mimeType: 'application/pdf', buffer: Buffer.alloc(size, 37) });
const txt = (name, size) => ({ name, mimeType: 'text/plain', buffer: Buffer.alloc(size, 97) });
const act = (p) => p.evaluate(() => { const a = document.activeElement; return a ? a.tagName.toLowerCase() + '|' + (a.getAttribute('aria-label') || a.textContent || '').trim().slice(0, 40) : 'none'; });
const rows = (p, s) => p.evaluate((s) => [...document.querySelectorAll(`[data-s="${s}"] li`)].map((li) => li.getAttribute('data-status') + ': ' + li.textContent.trim().slice(0, 90)), s);
const live = (p, s) => p.evaluate((s) => document.querySelector(`[data-s="${s}"] [role="status"]`)?.textContent.trim(), s);
const zone = (s) => `[data-s="${s}"] button[aria-describedby]`;
const input = (s) => `[data-s="${s}"] input[type="file"]`;

export default {
  async reduced(p) {
    return p.evaluate(() => {
      const all = [...document.querySelectorAll('[data-s="dark"] *')];
      const moving = all.filter((e) => { const cs = getComputedStyle(e); return parseFloat(cs.transitionDuration) > 0 || (cs.animationName !== 'none' && parseFloat(cs.animationDuration) > 0); }).length;
      return { elementsStillAnimating: moving };
    });
  },
  async exercise(p) {
    const inp = p.locator(input('dark'));
    if (await inp.count()) {
      await inp.setInputFiles([png('exercise.png'), pdf('exercise.pdf')]);
      await p.waitForTimeout(600);
      const btn = p.locator('[data-s="dark"] li button').first();
      if (await btn.count()) await btn.click();
      await p.waitForTimeout(200);
    }
  },
  async keyboard(p, BASE, fl, SLUG, SHOT) {
    const out = {};
    await p.goto(`${BASE}/t/${fl}/${SLUG}`, { waitUntil: 'load' });
    await p.waitForTimeout(700);
    out.zoneIsButton = await p.evaluate((sel) => document.querySelector(sel)?.tagName, zone('dark'));
    out.inputDisplay = await p.evaluate((sel) => { const i = document.querySelector(sel); return i ? getComputedStyle(i).display + '/tab=' + i.tabIndex : 'missing'; }, input('dark'));
    out.demoLabel = await p.evaluate(() => document.querySelector('[data-s="dark"]').textContent.includes('Demo upload'));

    // 1. Enter and Space on the drop area open the native chooser.
    await p.locator(zone('dark')).first().focus();
    out.focusOnZone = await act(p);
    const [chooserEnter] = await Promise.all([p.waitForEvent('filechooser', { timeout: 2000 }).catch(() => null), p.keyboard.press('Enter')]);
    out.enterOpensChooser = !!chooserEnter;
    if (chooserEnter) await chooserEnter.setFiles([png('photo-one.png'), pdf('brief.pdf')]);
    await p.waitForTimeout(150);
    out.liveAfterAdd = await live(p, 'dark');
    out.previewSrc = await p.evaluate(() => document.querySelector('[data-s="dark"] li img')?.getAttribute('src')?.slice(0, 5));
    out.progressbarsWhileUploading = await p.evaluate(() => [...document.querySelectorAll('[data-s="dark"] [role="progressbar"]')].map((b) => b.getAttribute('aria-valuenow')));
    await p.screenshot({ path: `${SHOT}/${fl}-uploading.jpg`, type: 'jpeg', quality: 70 });
    await p.locator(zone('dark')).first().focus();
    const [chooserSpace] = await Promise.all([p.waitForEvent('filechooser', { timeout: 2000 }).catch(() => null), p.keyboard.press(' ')]);
    out.spaceOpensChooser = !!chooserSpace;
    if (chooserSpace) await chooserSpace.setFiles([png('will-fail.png')]);
    await p.waitForTimeout(4500);
    out.rowsAfterUpload = await rows(p, 'dark');
    out.liveAfterUpload = await live(p, 'dark');
    out.retryButton = await p.evaluate(() => !!document.querySelector('[data-s="dark"] button[aria-label^="Retry"]'));

    // 2. Remove with the keyboard revokes the preview URL and keeps focus in the list.
    const src = await p.evaluate(() => document.querySelector('[data-s="dark"] li img')?.src);
    await p.locator('[data-s="dark"] button[aria-label="Remove photo-one.png"]').focus();
    await p.keyboard.press('Enter');
    await p.waitForTimeout(200);
    out.focusAfterRemove = await act(p);
    out.liveAfterRemove = await live(p, 'dark');
    out.previewRevoked = src ? await p.evaluate(async (u) => { try { await fetch(u); return false; } catch { return true; } }, src) : 'no preview';

    // 3. Validation: type, size and count.
    await p.locator(input('small')).setInputFiles([txt('notes.txt', 400), txt('too-big.txt', 5000), png('wrong-type.png'), pdf('third.pdf', 300), pdf('fourth.pdf', 300)]);
    await p.waitForTimeout(150);
    out.validationRows = await rows(p, 'small');
    out.validationLive = await live(p, 'small');
    await p.locator(input('dark')).setInputFiles(Array.from({ length: 8 }, (_, i) => pdf('bulk-' + i + '.pdf')));
    await p.waitForTimeout(150);
    out.maxFilesRejected = await p.evaluate(() => document.querySelectorAll('[data-s="dark"] li[data-status="invalid"]').length);

    // 4. Cancel with the keyboard.
    await p.locator(input('light')).setInputFiles([pdf('cancel-me.pdf')]);
    await p.waitForTimeout(120);
    await p.locator('[data-s="light"] button[aria-label^="Cancel upload"]').focus();
    await p.keyboard.press('Enter');
    await p.waitForTimeout(250);
    out.afterCancel = await rows(p, 'light');
    out.focusAfterCancel = await act(p);

    // 5. Drag and drop: visible drag-over state, then a drop adds the file.
    await p.evaluate(() => {
      const z = document.querySelector('[data-s="nodeco"] button[aria-describedby]').parentElement;
      const dt = new DataTransfer();
      dt.items.add(new File(['hello'], 'dropped.pdf', { type: 'application/pdf' }));
      window.__cgDT = dt;
      z.dispatchEvent(new DragEvent('dragenter', { bubbles: true, cancelable: true, dataTransfer: dt }));
      z.dispatchEvent(new DragEvent('dragover', { bubbles: true, cancelable: true, dataTransfer: dt }));
    });
    await p.waitForTimeout(250);
    out.dragOver = await p.evaluate(() => { const z = document.querySelector('[data-s="nodeco"] [data-dragging]'); return z ? z.textContent.trim().slice(0, 40) : 'no drag state'; });
    await p.locator('[data-s="nodeco"]').screenshot({ path: `${SHOT}/${fl}-dragover.jpg`, type: 'jpeg', quality: 70 });
    await p.evaluate(() => {
      const z = document.querySelector('[data-s="nodeco"] button[aria-describedby]').parentElement;
      z.dispatchEvent(new DragEvent('drop', { bubbles: true, cancelable: true, dataTransfer: window.__cgDT }));
    });
    await p.waitForTimeout(150);
    out.afterDrop = await rows(p, 'nodeco');
    out.dragStateCleared = await p.evaluate(() => !document.querySelector('[data-s="nodeco"] [data-dragging]'));

    // 6. Single-file mode replaces; disabled zone ignores.
    await p.locator(input('one')).setInputFiles([png('first.png')]);
    await p.locator(input('one')).setInputFiles([png('second.png')]);
    await p.waitForTimeout(150);
    out.singleRows = await rows(p, 'one');
    out.disabledZone = await p.evaluate(() => document.querySelector('[data-s="disabled"] button[aria-describedby]')?.disabled);

    // 7. Fifty files: no horizontal overflow, list grows below.
    const zoneTop = await p.evaluate(() => document.querySelector('[data-s="fifty"] button').getBoundingClientRect().top + scrollY);
    await p.locator(input('fifty')).setInputFiles(Array.from({ length: 50 }, (_, i) => pdf('file-number-' + i + '-with-a-fairly-long-name.pdf', 500)));
    await p.waitForTimeout(200);
    out.fiftyRows = await p.evaluate(() => document.querySelectorAll('[data-s="fifty"] li').length);
    out.zoneDidNotMove = zoneTop === (await p.evaluate(() => document.querySelector('[data-s="fifty"] button').getBoundingClientRect().top + scrollY));
    out.horizontalOverflow = await p.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth);

    out.duplicateIds = await p.evaluate(() => { const ids = [...document.querySelectorAll('[id]')].map((e) => e.id); return ids.filter((x, i) => ids.indexOf(x) !== i).length; });
    out.smallTargets = await p.evaluate(() => [...document.querySelectorAll('#cg-test button')].filter((e) => { const r = e.getBoundingClientRect(); return r.width && (r.height < 44 || r.width < 44); }).map((e) => (e.getAttribute('aria-label') || e.textContent).trim().slice(0, 20) + ':' + Math.round(e.getBoundingClientRect().height)).slice(0, 8));
    return out;
  },
};
