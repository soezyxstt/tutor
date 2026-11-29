import assert from 'node:assert/strict';

export async function checkCourseTour(browser, courseUrl, { width, height, reducedMotion = 'reduce', locale = 'en', screenshot } = {}) {
  const page = await browser.newPage({ viewport: { width, height }, reducedMotion });
  const tr = (id, en) => locale === 'id' ? id : en;
  const modelText = tr('Grafik uji Tutor AI.', 'Tutor AI test plot.');
  const plotTitle = tr('Grafik uji', 'Test plot');
  const requests = [];
  await page.route('**/api/ai', route => {
    requests.push(route.request().postDataJSON());
    const usage = { promptTokens: 1, completionTokens: 1 };
    const toolCall = { toolCallId: 'guided-plot', toolName: 'renderInteractivePlot', args: {
      title: plotTitle, xLabel: 'x', xDomain: [-4, 4],
      curves: [{ label: 'y', expression: 'A*sin(x)' }],
      sliders: [{ key: 'A', label: 'A', min: 0.5, max: 3, step: 0.1, defaultValue: 1.4 }],
    } };
    const parts = requests.length === 1
      ? [['f', { messageId: 'mock-guided-visual' }], ['0', modelText], ['9', toolCall],
        ['a', { toolCallId: toolCall.toolCallId, result: { ok: true } }]]
      : [['f', { messageId: 'mock-guided-visual-end' }], ['0', tr('Visual siap.', 'Visual ready.')]];
    parts.push(['e', { finishReason: 'stop', usage, isContinued: false }], ['d', { finishReason: 'stop', usage }]);
    return route.fulfill({ status: 200, headers: { 'Content-Type': 'text/plain; charset=utf-8', 'x-vercel-ai-data-stream': 'v1' },
      body: parts.map(([code, value]) => code + ':' + JSON.stringify(value) + '\n').join('') });
  });
  page.setDefaultTimeout(25_000);
  page.setDefaultNavigationTimeout(90_000);
  const url = courseUrl + '/?item=uts2-2024-q1&lang=' + locale;
  try {
    await page.goto(url, { waitUntil: 'domcontentloaded' });
    const offer = page.getByRole('complementary', { name: tr('Panduan Tutor', 'Tutor guide') });
    await offer.getByRole('button', { name: tr('Lewati tur', 'Skip tour') }).click();
    await offer.waitFor({ state: 'detached' });
    await page.reload({ waitUntil: 'domcontentloaded' });
    const replay = page.getByRole('button', { name: tr('Buka tur Tutor', 'Open Tutor tour') });
    await replay.waitFor();
    assert.equal(await page.evaluate(() => localStorage.getItem('tutor-course-tour-v1')), '1');
    await replay.click();
    const dialog = page.locator('dialog[open]').first();
    await dialog.getByRole('heading', { name: tr('Temukan materi dan soal', 'Find lessons and problems') }).waitFor();
    await dialog.locator('[data-course-tour-spotlight]').waitFor();
    await page.keyboard.press('Escape');
    await dialog.waitFor({ state: 'detached' });
    await page.waitForFunction(() => document.activeElement?.hasAttribute('data-tour-relaunch'));

    if (width >= 768) {
      await page.goto(courseUrl + '/?item=panduan-belajar&lang=' + locale, { waitUntil: 'domcontentloaded' });
      assert.match(page.url(), /panduan-belajar/);
    }
    await replay.click();
    const advance = dialog.getByRole('button', { name: tr('Lanjut', 'Next') });
    await advance.click();
    await dialog.getByRole('heading', { name: tr('Ikuti pembahasan', 'Work through a solution') }).waitFor();
    await advance.click();
    const coach = page.getByRole('region', { name: tr('Sorot teks langsung di soal', 'Select text in the actual question') });
    await coach.waitFor();
    await dialog.waitFor({ state: 'detached' });
    const sentence = page.locator('main [data-tour-question-prose] [data-course-tour-target], main [data-tour-question-prose][data-course-tour-target]').first();
    const toolbar = page.locator('[data-guide-selection]');
    await sentence.waitFor();
    assert(await sentence.evaluate(el => el.closest('main') !== null && !el.closest('dialog, [role=region][data-agent-hidden]')));
    assert.doesNotMatch(page.url(), /panduan-belajar/);
    assert.equal(await toolbar.count(), 0);
    assert.equal(await coach.locator('[data-tour-question-prose]').count(), 0, 'The tour must not duplicate the problem text in a card.');
    if (width >= 768) {
      const points = await sentence.evaluate(el => {
        const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
        let text;
        while (walker.nextNode()) if (walker.currentNode.textContent?.trim().length > 16) { text = walker.currentNode; break; }
        if (!text) throw Error('No selectable question prose');
        const range = document.createRange();
        range.setStart(text, 1);
        range.setEnd(text, Math.min(17, text.length));
        const first = range.getBoundingClientRect();
        return { start: [first.left, first.y + first.height / 2], end: [first.right, first.y + first.height / 2] };
      });
      await page.mouse.move(...points.start);
      await page.mouse.down();
      await page.mouse.move(...points.end, { steps: 16 });
      await page.mouse.up();
    } else {
      await coach.getByRole('button', { name: tr('Pilih teks yang ditandai', 'Select highlighted text') }).press('Enter');
    }
    await toolbar.waitFor();
    const actualSelection = await page.evaluate(() => window.getSelection()?.toString().trim());
    assert(actualSelection?.length > 5, 'A real browser selection must exist in the lesson.');
    if (screenshot) await screenshot(page, 'selection');
    await toolbar.getByRole('button', { name: tr('Tanya AI', 'Ask AI'), exact: true }).click();
    const thread = page.locator('main [data-inline-ai]').filter({ has: page.locator('[data-ai-quote]') });
    const quote = thread.locator('[data-ai-quote]');
    await quote.waitFor();
    assert((await quote.innerText()).trim().length > 5);
    assert.equal(requests.length, 0);
    const visual = thread.getByRole('button', { name: tr('Buat visualisasi', 'Create a visual'), exact: true });
    await visual.waitFor();
    const finalCoach = page.getByRole('region', { name: tr('Buat visualisasi dari kutipan', 'Create a visual from the quote') });
    await finalCoach.waitFor();
    await page.waitForFunction(() => {
      const button = document.querySelector('[data-tour-visualize][data-course-tour-target]');
      if (!button) return false;
      const rect = button.getBoundingClientRect();
      const focus = document.querySelector('[data-course-tour-spotlight]')?.getBoundingClientRect();
      return rect.top > 52 && rect.bottom < innerHeight * 0.54 && focus && Math.abs(focus.top - (rect.top - 6)) < 4;
    });
    if (screenshot) await screenshot(page, 'visual-button');
    await visual.click();
    await finalCoach.waitFor({ state: 'detached' });
    await thread.getByText(modelText, { exact: true }).waitFor();
    assert(requests.length >= 1 && requests.length <= 2, 'Only the clicked visual turn and any model tool continuation may be sent.');
    const prompt = requests[0].messages.at(-1).content;
    assert.match(prompt, tr(/Buat visualisasi interaktif.*Teks yang saya pilih:/s, /Create an interactive visualization.*My selected text:/s));
    const chart = thread.getByRole('img', { name: plotTitle });
    await chart.waitFor();
    if (screenshot) await screenshot(page, 'grafik');

    await page.goto(url, { waitUntil: 'domcontentloaded' });
    const reference = page.getByRole('button', { name: tr(/Rujukan rumus/, /Formula references/) }).first();
    await reference.click();
    const source = page.getByText(tr('Rumus sebagaimana tertulis di sumber', 'Equation as printed in the source'), { exact: false }).first();
    await source.waitFor();
    assert(await source.locator('..').locator('.katex').count() > 0);
    assert.equal(await page.locator('.katex-error').count(), 0);
    console.log(`Actual question selection and inline AI visual verified at ${width}px (${reducedMotion}, ${locale}).`);
  } finally { await page.close(); }
}
