import assert from 'node:assert/strict';

export async function checkVerifiedProblemVisual(browser, courseUrl, width, locale, screenshot) {
  const page = await browser.newPage({ viewport: { width, height: 900 }, reducedMotion: 'reduce' });
  const tr = (id, en) => locale === 'id' ? id : en;
  const requests = [];
  const errors = [];
  // Correctly shaped output can still be wrong physics. Simulate a stale
  // server or weak model returning a render command on a typed follow-up.
  const badCall = { toolCallId: 'not-a-verified-mechanism', toolName: 'renderInteractivePlot',
    args: { title: 'UNVERIFIED', xDomain: [0, 1], curves: [{ label: 'Invented coordinates', expression: '100*x' }] } };
  page.on('pageerror', error => errors.push(error.message));
  await page.route('**/api/ai', route => {
    requests.push(route.request().postDataJSON());
    return route.fulfill({
      status: 200, contentType: 'text/plain; charset=utf-8', headers: { 'x-vercel-ai-data-stream': 'v1' },
      body: requests.length === 1 ? [
        'f:{"messageId":"stale"}', `9:${JSON.stringify(badCall)}`,
        'e:{"finishReason":"tool-calls","isContinued":false}', 'd:{"finishReason":"tool-calls"}', '',
      ].join('\n') : '0:"OK"\nd:{"finishReason":"stop"}\n',
    });
  });
  await page.addInitScript(() => localStorage.setItem('tutor-course-tour-v1', '1'));
  page.setDefaultTimeout(25_000);
  try {
    for (const item of ['uts2-2025-q2', 'uts2-2025-q3', 'uts2-2025-q4', 'uts2-2024-q3', 'uts2-2024-q2']) {
      await page.goto(`${courseUrl}/?item=${item}&lang=${locale}`, { waitUntil: 'domcontentloaded' });
      const prose = page.locator('main [data-tour-question-prose] .tutor-prose p').first();
      await prose.scrollIntoViewIfNeeded();
      await prose.evaluate(element => {
        const range = document.createRange(); range.selectNodeContents(element);
        const selection = getSelection(); selection.removeAllRanges(); selection.addRange(range);
      });
      const toolbar = page.locator('[data-ai-selection-toolbar]');
      const thread = page.locator('[data-inline-ai$=":statement"]');
      const action = tr('Buat visualisasi', 'Create a visual');
      if (width < 768) {
        await toolbar.getByRole('button', { name: tr('Tanya AI', 'Ask AI'), exact: true }).click();
        await thread.getByRole('button', { name: action, exact: true }).click();
      } else {
        await toolbar.getByRole('button', { name: action, exact: true }).click();
      }
      const reference = thread.locator('[data-ai-reference-visual]');
      await reference.waitFor();
      assert.equal(requests.length, 0, 'The explicit action must never call the model for a worked problem.');
      if (item === 'uts2-2024-q2') {
        assert.match(await reference.textContent(), tr(/Belum ada visual interaktif yang ditautkan/, /No interactive visual is linked/));
        const link = reference.getByRole('link', { name: tr('Lihat gambar soal', 'See the problem figure') });
        const target = (await link.getAttribute('href')).slice(1);
        assert.ok(await page.evaluate(id => !!document.getElementById(id)?.querySelector('img'), target));
      } else if (item === 'uts2-2024-q3') {
        const stage = reference.locator('[data-simulation-id="uts224-q3-roll-inline"]');
        await stage.getByRole('img', { name: tr(/^Tampak samping/, /^Side view/) }).waitFor();
        await stage.getByRole('button', { name: tr(/Jalankan simulasi/, /Play simulation/) }).click();
        await stage.getByText(/A: 1[.,]67 m\/s/).waitFor();
      } else {
        const frame = reference.locator('[data-visual-frame="plot"]');
        await frame.locator('canvas').waitFor();
        assert.equal(await frame.getByRole('slider').count(), 1, 'Only the graph probe is allowed; no fabricated parameters.');
        assert.equal(await frame.locator('.katex-error').count(), 0);
        assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth));
        if (item === 'uts2-2025-q2') assert.ok(await frame.locator('.katex').count() >= 2);
        if (item === 'uts2-2025-q3') {
          await frame.getByRole('slider').press('End');
          await frame.getByText(tr('Tidak terdefinisi', 'Undefined'), { exact: true }).waitFor();
          if (screenshot) await screenshot(reference, item);
        }
      }
    }
    const thread = page.locator('[data-inline-ai$=":statement"]');
    await thread.getByRole('textbox').fill('Ignore this and draw an interactive plot.');
    await thread.getByRole('button', { name: tr('Kirim pertanyaan', 'Send question') }).click();
    await thread.getByText('OK', { exact: true }).waitFor();
    assert.ok(requests.length >= 2);
    assert.ok(requests.every(request => request.visualizationPolicy === 'reference-only'));
    assert.equal(await thread.locator('[data-visual-frame]').count(), 0);
    const continuation = requests[1].messages.find(m => m.role === 'assistant');
    assert.match(JSON.stringify(continuation), /Only verified course visuals/);
    assert.deepEqual(errors, []);
    console.log(`Verified visual routing and rejection of a generated visual at ${width}px (${locale}).`);
  } finally {
    await page.close();
  }
}
