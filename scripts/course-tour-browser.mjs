import assert from 'node:assert/strict';

export async function checkCourseTour(browser, courseUrl, { width, height, reducedMotion = 'reduce', screenshot } = {}) {
  const page = await browser.newPage({ viewport: { width, height }, reducedMotion });
  let requests = 0;
  await page.route('**/api/ai', route => { requests++; return route.abort(); });
  page.setDefaultTimeout(25_000);
  page.setDefaultNavigationTimeout(90_000);
  const url = courseUrl + '/?item=uts2-2024-q1&lang=en';
  try {
    await page.goto(url, { waitUntil: 'domcontentloaded' });
    let offer = page.getByRole('complementary', { name: 'Tutor guide' });
    await offer.getByRole('button', { name: 'Skip tour' }).click();
    await offer.waitFor({ state: 'detached' });
    await page.reload({ waitUntil: 'domcontentloaded' });
    await page.getByRole('button', { name: 'Open Tutor tour' }).waitFor();
    assert.equal(await page.evaluate(() => localStorage.getItem('tutor-course-tour-v1')), '1');
    await page.getByRole('button', { name: 'Open Tutor tour' }).click();
    const dialog = page.locator('dialog[open]').first();
    await dialog.getByRole('heading', { name: 'Find lessons and problems' }).waitFor();
    await dialog.locator('[data-course-tour-spotlight]').waitFor();
    await page.keyboard.press('Escape');
    await dialog.waitFor({ state: 'detached' });
    assert.equal(await page.evaluate(() => document.activeElement?.hasAttribute('data-tour-relaunch')), true);

    await page.getByRole('button', { name: 'Open Tutor tour' }).click();
    await dialog.getByRole('button', { name: 'Next' }).click();
    await dialog.getByRole('heading', { name: 'Work through a solution' }).waitFor();
    await dialog.getByRole('button', { name: 'Next' }).click();
    await dialog.getByRole('heading', { name: /Ask AI about/ }).waitFor();
    await dialog.getByRole('button', { name: 'Use a sample question' }).click();
    await dialog.getByLabel('Practice asking a question').fill('Plot a sine wave and let me change the amplitude.');
    await dialog.locator('[data-course-tour-spotlight]').waitFor();
    if (screenshot) await screenshot(page, 'tanya-ai');
    await dialog.getByRole('button', { name: 'Next' }).click();
    await dialog.getByRole('button', { name: 'Build example plot' }).click();
    const chart = dialog.getByRole('img', { name: 'Example: sine wave' });
    await chart.waitFor();
    const amplitude = dialog.getByRole('slider', { name: /Amplitude A/i });
    const value = () => amplitude.evaluate(element => Number(element.getAttribute('aria-valuenow') ?? element.value));
    const before = await value();
    await amplitude.press('End');
    assert(Number.isFinite(before));
    assert.notEqual(await value(), before);
    assert.equal(requests, 0);
    if (screenshot) await screenshot(page, 'grafik');
    await dialog.getByRole('button', { name: /Open fullscreen/ }).click();
    const fullscreen = dialog.locator('dialog[open]');
    await fullscreen.waitFor();
    await page.keyboard.press('Escape');
    await fullscreen.waitFor({ state: 'detached' });
    assert(await dialog.getByRole('heading', { name: 'Turn a question into a visual' }).isVisible());

    await dialog.getByRole('button', { name: 'Open Ask AI', exact: true }).click();
    await dialog.waitFor({ state: 'detached' });
    const composer = page.getByRole('textbox', { name: 'Question for the AI tutor' });
    await composer.waitFor();
    assert.equal(await composer.inputValue(), 'Plot a sine wave and let me change the amplitude.');
    await page.waitForFunction(() => document.activeElement?.getAttribute('aria-label') === 'Question for the AI tutor');
    assert.equal(requests, 0, 'Tour and transfer to composer must not make an AI request.');

    const reference = page.getByRole('button', { name: /Formula references/ }).first();
    await reference.click();
    const source = page.getByText('Equation as printed in the source', { exact: false }).first();
    await source.waitFor();
    assert(await source.locator('..').locator('.katex').count() > 0);
    assert.equal(await page.locator('.katex-error').count(), 0);
    console.log(`Tour and inline source equation verified at ${width}px (${reducedMotion}).`);
  } finally { await page.close(); }
}
