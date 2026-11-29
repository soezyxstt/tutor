import assert from 'node:assert/strict';

export async function checkCollarVisual(browser, courseUrl, { width, height, locale, screenshot }) {
  const page = await browser.newPage({ viewport: { width, height }, reducedMotion: 'reduce' });
  const tr = (id,en) => locale==='id'?id:en;
  let requests = 0;
  await page.route('**/api/ai', route => { requests++; return route.abort(); });
  await page.addInitScript(() => localStorage.setItem('tutor-course-tour-v1', '1'));
  page.setDefaultTimeout(25_000);
  page.setDefaultNavigationTimeout(90_000);
  try {
    await page.goto(courseUrl + '/?item=uts2-2025-q1&lang='+locale, {waitUntil:'domcontentloaded'});
    const prose=page.locator('main [data-tour-question-prose] .tutor-prose p').first();
    await prose.scrollIntoViewIfNeeded();
    await prose.evaluate(el=>{
      const r=document.createRange();r.selectNodeContents(el);
      const s=getSelection();s.removeAllRanges();s.addRange(r);
    });
    const toolbar=page.locator('[data-ai-selection-toolbar]');
    await toolbar.waitFor();
    if (width < 768) {
      await toolbar.getByRole('button',{name:tr('Tanya AI','Ask AI'),exact:true}).click();
      await page.locator('[data-inline-ai] [data-tour-visualize]').click();
    } else {
      await toolbar.getByRole('button',{name:tr('Buat visualisasi','Create a visual'),exact:true}).click();
    }
    const shell=page.locator('[data-ai-reference-visual]');
    const model=shell.locator('[data-collar-pulley]');
    await model.waitFor();
    const vb=model.locator('[data-collar-vb]');
    const va=model.locator('[data-collar-va]');
    const tension=model.locator('[data-collar-tension]');
    assert.equal(Number(await vb.getAttribute('data-collar-vb')),0);
    assert.equal(Number(await tension.getAttribute('data-collar-tension')),57);
    const cab=model.locator('[data-collar-cable]');
    const cable0=await cab.getAttribute('d');
    const play=shell.getByRole('button',{name:tr(/Jalankan simulasi/,/Play simulation/)});
    await play.click();
    await page.waitForFunction(()=>Number(document.querySelector('[data-collar-vb]')?.getAttribute('data-collar-vb'))>=2.499);
    assert.notEqual(await cab.getAttribute('d'),cable0);
    assert.equal(Number(await va.getAttribute('data-collar-va')),5);
    assert.equal(Number(await vb.getAttribute('data-collar-vb')),2.5);
    await play.waitFor();
    assert.equal(requests,0,'A validated authored visual must not call the model.');
    const forces = model.getByRole('button',{name:tr('Gaya','Forces'),exact:true});
    await forces.click();
    assert.equal(await forces.getAttribute('aria-pressed'),'true');
    const svg=model.getByRole('img').first();
    assert.equal(await model.locator('.katex-error').count(),0);
    assert(await svg.locator('.katex').count()>0);
    await shell.scrollIntoViewIfNeeded();
    if(screenshot) {
      await shell.evaluate(el => window.scrollBy({ top: el.getBoundingClientRect().top-105, behavior: 'instant' }));
      await screenshot(page);
    }
    const full=shell.getByRole('button',{name:tr(/Buka layar penuh/,/Open fullscreen/)});
    await full.click();
    await shell.locator('dialog[open]').waitFor();
    assert.equal(Number(await vb.getAttribute('data-collar-vb')),2.5);
    await page.keyboard.press('Escape');
    await shell.locator('dialog[open]').waitFor({state:'detached'});
    const reset=shell.getByRole('button',{name:tr(/Reset parameter simulasi/,/Reset simulation parameters/)});
    await reset.click();
    await page.waitForFunction(()=>Number(document.querySelector('[data-collar-vb]')?.getAttribute('data-collar-vb'))===0);
    assert.equal(await cab.getAttribute('d'),cable0);
    console.log(`Source-authored moving pulley verified at ${width}px (${locale}).`);
  } finally { await page.close(); }
}
