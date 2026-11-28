import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { resolve, extname, sep } from 'node:path';
import { chromium } from 'playwright';

const mime = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.woff2': 'font/woff2' };
const servers = [];
async function serve(slug) {
  const root = resolve('apps', slug, 'dist');
  await readFile(resolve(root, 'index.html'));
  const server = createServer(async (request, response) => {
    try {
      const path = new URL(request.url, 'http://localhost').pathname;
      const file = resolve(root, path === '/' ? 'index.html' : '.' + path);
      assert(file.startsWith(root + sep));
      const body = await readFile(file);
      response.writeHead(200, { 'Content-Type': mime[extname(file)] ?? 'application/octet-stream' });
      response.end(body);
    } catch {
      response.writeHead(404).end();
    }
  });
  await new Promise((done, fail) => {
    server.once('error', fail);
    server.listen(0, '127.0.0.1', done);
  });
  servers.push(server);
  return 'http://127.0.0.1:' + server.address().port;
}

async function openDisclosure(page, trigger) {
  assert.equal(await trigger.getAttribute('aria-expanded'), 'false');
  await trigger.press('Enter');
  const id = await trigger.getAttribute('aria-controls');
  assert(id);
  const panel = page.locator(`[id=${JSON.stringify(id)}]`);
  const opened = panel.and(page.locator('[data-state="open"]'));
  await opened.waitFor();
  return { panel, opened };
}

async function cssDisclosure(page, trigger, reduced, inspect) {
  const { panel, opened } = await openDisclosure(page, trigger);
  await inspect?.(opened);
  assert.equal(await opened.evaluate(el => getComputedStyle(el).animationName), reduced ? 'none' : 'tutor-accordion-down');
  await trigger.press('Space');
  assert.equal(await trigger.getAttribute('aria-expanded'), 'false');
  if (!reduced) {
    const closed = panel.and(page.locator('[data-state="closed"]'));
    assert.equal(await closed.evaluate(el => getComputedStyle(el).animationName), 'tutor-accordion-up');
  }
  await opened.waitFor({ state: 'hidden' });
}

async function fullscreen(page, frame, reduced, stateElement) {
  const button = frame.locator('[data-visual-fullscreen-toggle]');
  await button.scrollIntoViewIfNeeded();
  const original = stateElement && await stateElement.elementHandle();
  const modal = page.locator('dialog[open]');
  await button.press('Enter');
  assert(await modal.evaluate(el => el.matches(':modal')));
  assert.equal(await modal.evaluate(el => el.getAnimations().length > 0), !reduced);
  if (original) assert(await original.evaluate(el => el.isConnected && !!el.closest('dialog[open]')));
  // Trigger the same cancel event that Escape dispatches and sample synchronously:
  // a real outgoing animation must keep the native modal open until it ends.
  const openDuringExit = await modal.evaluate(el => {
    el.dispatchEvent(new Event('cancel', { cancelable: true }));
    return el.open;
  });
  assert.equal(openDuringExit, !reduced);
  await modal.waitFor({ state: 'hidden' });
  await page.waitForFunction(() => document.activeElement?.hasAttribute('data-visual-fullscreen-toggle'));
  if (original) assert(await original.evaluate(el => el.isConnected));
  assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
}

let browser;
try {
  const kindin = await serve('kindin');
  const demo = await serve('demo');
  browser = await chromium.launch({
    executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE || undefined,
    args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'],
  });
  for (const viewport of [{ width: 390, height: 844 }, { width: 1280, height: 900 }]) {
    for (const reduced of [false, true]) {
      const page = await browser.newPage({ viewport, reducedMotion: reduced ? 'reduce' : 'no-preference' });
      page.setDefaultTimeout(12_000);
      await page.goto(kindin + '/?item=uts1-2024-1&lang=en');
      const analysis = page.locator('[data-reading-section="analysis"]');
      const formulas = analysis.getByRole('button', { name: /Formula references/ });
      await cssDisclosure(page, formulas, reduced, async panel => {
        const link = panel.getByRole('link').first();
        assert.match(await link.getAttribute('href'), /^https:\/\/drive\.google\.com\//);
      });
      const next = analysis.getByRole('button', { name: 'Next' });
      await next.press('Enter');
      await analysis.locator('[data-tutor-transition] h3').filter({ hasText: /^2\./ }).waitFor();
      await analysis.locator('[data-tutor-transition] h3').filter({ hasText: /^1\./ }).waitFor({ state: 'detached' });
      assert.equal(await analysis.locator('[data-tutor-transition]').count(), 1);

      await page.goto(kindin + '/?item=computational-materi&lang=en');
      const stage = page.locator('[data-visual-frame="lesson"]').filter({
        has: page.locator('[data-simulation-id="kd-slider-crank"]'),
      });
      const svg = stage.locator('svg[role="img"]').first();
      await svg.waitFor();
      await fullscreen(page, stage, reduced, svg);

      await page.goto(demo + '/?view=components&lang=en');
      const accordion = page.getByRole('button', { name: 'Derive the characteristic equation' });
      await cssDisclosure(page, accordion, reduced);
      const callouts = page.getByRole('tab', { name: 'Callouts & badges' });
      await callouts.press('Enter');
      const tabPanel = page.getByRole('tabpanel', { name: 'Callouts & badges' });
      assert.equal(await tabPanel.evaluate(el => getComputedStyle(el).animationName), reduced ? 'none' : 'tutor-fade-in');
      const dialogTrigger = page.getByRole('button', { name: 'Open dialog', exact: true });
      await dialogTrigger.press('Enter');
      const dialog = page.getByRole('dialog', { name: 'Physical constants' });
      assert.equal(await dialog.evaluate(el => getComputedStyle(el).animationName), reduced ? 'none' : 'tutor-pop-in');
      await page.keyboard.press('Escape');
      await dialog.waitFor({ state: 'hidden' });

      const chart = page.locator('[data-visual-frame="plot"]');
      const canvas = chart.locator('canvas');
      await canvas.waitFor();
      const slider = chart.getByRole('slider').first();
      const sliderValue = () => slider.evaluate(el => Number(el.getAttribute('aria-valuenow') ?? el.value));
      const before = await sliderValue();
      await slider.press('End');
      const changed = await sliderValue();
      assert(Number.isFinite(changed));
      assert.notEqual(changed, before);
      await fullscreen(page, chart, reduced, canvas);
      assert.equal(await sliderValue(), changed);
      for (const kind of ['simulation', 'scene-3d']) {
        const frame = page.locator(`[data-visual-frame="${kind}"]`);
        const toolCanvas = frame.locator('canvas');
        await toolCanvas.waitFor();
        await fullscreen(page, frame, reduced, toolCanvas);
      }
      await page.close();
      console.log(`Shared UI browser smoke passed: ${viewport.width}px, ${reduced ? 'reduced motion' : 'full motion'}`);
    }
  }
} finally {
  await browser?.close();
  await Promise.all(servers.map(server => new Promise(done => server.close(done))));
}
