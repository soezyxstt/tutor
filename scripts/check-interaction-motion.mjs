import { checkVerifiedProblemVisual } from './verified-visual-browser.mjs';
import { checkCollarVisual } from './collar-visual-browser.mjs';
import { checkCourseTour } from './course-tour-browser.mjs';
import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { resolve, extname, sep } from 'node:path';
import { chromium } from 'playwright';

const mime = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.woff2': 'font/woff2', '.svg': 'image/svg+xml' };
const servers = [];
async function serve(slug, handleAi) {
  const root = resolve('apps', slug, 'dist');
  await readFile(resolve(root, 'index.html'));
  const server = createServer(async (request, response) => {
    try {
      const path = new URL(request.url, 'http://localhost').pathname;
      if (handleAi && request.method === 'POST' && path === '/api/ai') {
        handleAi(request, response);
        return;
      }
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

// Hold the mock response until the UI has painted its waiting state. Then
// send only the first data-stream chunk so the responding state can be tested
// separately. No model, gateway key, or timing guess is needed.
let receiveMockAi;
function nextMockAiResponse() {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => {
      receiveMockAi = undefined;
      reject(new Error('No request reached the mock Tutor AI endpoint'));
    }, 12_000);
    receiveMockAi = response => {
      clearTimeout(timer);
      receiveMockAi = undefined;
      resolve(response);
    };
  });
}

async function inlineAi(page, alpd, reduced, mobile) {
  await page.goto(alpd + '/?item=wf2102-uas-2025-no-1-tiga-metode-pdb-tunggal&lang=id');
  const paragraph = page.locator('[data-reading-section="analysis"] .tutor-prose p')
    .filter({ hasText: 'Faktor integrasi adalah' }).first();
  await paragraph.scrollIntoViewIfNeeded();
  await paragraph.evaluate(el => {
    const range = document.createRange();
    range.selectNodeContents(el);
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    document.dispatchEvent(new Event('selectionchange'));
  });
  const toolbar = page.locator('[data-ai-selection-toolbar]');
  await toolbar.waitFor();
  if (mobile) {
    await toolbar.locator('[data-ai-selection-preview] .katex').first().waitFor({ state: 'attached' });
  }
  const [response] = await Promise.all([
    nextMockAiResponse(),
    toolbar.getByRole('button', { name: 'Jelaskan per langkah' }).click(),
  ]);
  const quote = page.locator('[data-ai-quote]');
  const thread = page.locator('[data-inline-ai]').filter({ has: quote });
  const progress = thread.locator('[data-ai-response-progress]');
  const annotation = quote.locator('annotation[encoding="application/x-tex"]').first();
  await quote.locator('.katex').first().waitFor();
  assert.match(await annotation.textContent(), /\\mu\(t\)/);
  assert.equal(await quote.locator('.katex-error').count(), 0);
  await progress.waitFor();
  assert.equal(await progress.getAttribute('data-phase'), 'waiting');
  assert.match(await progress.textContent(), /Menyusun jawaban/);
  const skeleton = progress.locator('[data-slot="skeleton"]').first();
  await skeleton.waitFor();
  assert.equal(await skeleton.evaluate(el => getComputedStyle(el).animationName), reduced ? 'none' : 'pulse');
  const spinner = progress.locator('svg');
  assert.equal(await spinner.evaluate(el => getComputedStyle(el).animationName), reduced ? 'none' : 'spin');

  response.writeHead(200, {
    'Content-Type': 'text/plain; charset=utf-8',
    'x-vercel-ai-data-stream': 'v1',
    'Cache-Control': 'no-cache',
  });
  response.write('f:{"messageId":"mock-tutor-answer"}\n');
  response.write('0:' + JSON.stringify('Jawaban contoh: faktor integrasi.') + '\n');
  await thread.getByText('Jawaban contoh: faktor integrasi.', { exact: true }).waitFor();
  await progress.and(page.locator('[data-phase="responding"]')).waitFor();
  assert.equal(await progress.locator('[data-slot="skeleton"]').count(), 0);
  const usage = { promptTokens: 1, completionTokens: 1 };
  response.end('e:' + JSON.stringify({ finishReason: 'stop', usage, isContinued: false }) + '\n'
    + 'd:' + JSON.stringify({ finishReason: 'stop', usage }) + '\n');
  await progress.waitFor({ state: 'detached' });

  // A failed request must also clear the waiting state and restore retry.
  const composer = thread.getByRole('textbox', { name: 'Pertanyaan untuk Tutor AI' });
  await composer.fill('Pertanyaan berikutnya');
  const [failedResponse] = await Promise.all([
    nextMockAiResponse(),
    thread.getByRole('button', { name: 'Kirim pertanyaan' }).click(),
  ]);
  await progress.and(page.locator('[data-phase="waiting"]')).waitFor();
  failedResponse.writeHead(503, { 'Content-Type': 'text/plain' }).end('Mock unavailable');
  await progress.waitFor({ state: 'detached' });
  await thread.getByRole('button', { name: 'Coba lagi' }).waitFor();

  const [retryResponse] = await Promise.all([
    nextMockAiResponse(),
    thread.getByRole('button', { name: 'Coba lagi' }).click(),
  ]);
  await progress.and(page.locator('[data-phase="waiting"]')).waitFor();
  await thread.getByRole('button', { name: 'Hentikan jawaban' }).click();
  retryResponse.destroy();
  await progress.waitFor({ state: 'detached' });
  assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
}

let browser;
try {
  const kindin = await serve('kindin');
  const demo = await serve('demo');
  const alpd = await serve('alpd', (request, response) => {
    request.resume();
    request.once('end', () => {
      if (receiveMockAi) receiveMockAi(response);
      else response.writeHead(500).end('Unexpected test request');
    });
  });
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
      const dock = analysis.getByRole('navigation', { name: 'Step navigation' });
      const next = dock.getByRole('button', { name: 'Next' });
      const review = analysis.locator('[data-problem-review]');
      assert.equal(await review.count(), 0, 'The first step cannot reveal the final answer.');

      await analysis.locator('.tutor-step-start').evaluate(el => el.scrollIntoView({ block: 'start', behavior: 'instant' }));
      const nextBefore = await next.boundingBox();
      const beforeHeight = await analysis.locator('[data-tutor-transition]').first().evaluate(el => el.clientHeight);
      assert(nextBefore && nextBefore.height >= 44);
      await next.press('Enter');
      await analysis.locator('[data-tutor-transition] h3').filter({ hasText: /^2\./ }).waitFor();
      await analysis.locator('[data-tutor-transition] h3').filter({ hasText: /^1\./ }).waitFor({ state: 'detached' });
      assert.equal(await analysis.locator('[data-tutor-transition]').count(), 1);
      const nextAfter = await next.boundingBox();
      assert(nextAfter && Math.abs(nextBefore.y - nextAfter.y) <= 2 && Math.abs(nextBefore.x - nextAfter.x) <= 2,
        'Next must stay in place when switching between differently sized steps');
      const secondHeight = await analysis.locator('[data-tutor-transition]').first().evaluate(el => el.clientHeight);
      assert.notEqual(beforeHeight, secondHeight);
      assert.equal(await next.evaluate(el => el === document.activeElement), true);
      assert.equal(await review.count(), 0, 'An intermediate step cannot reveal the final answer.');
      await next.press('Enter');
      await review.waitFor();
      assert.equal(await review.locator('xpath=ancestor::*[@data-tutor-transition]').count(), 1, 'The review belongs to the final step.');
      await dock.getByRole('button', { name: 'Previous' }).press('Enter');
      await review.waitFor({ state: 'detached' });

      const jump = dock.getByRole('combobox');
      await jump.press('Enter');
      await page.getByRole('option').first().press('Enter');
      await analysis.locator('[data-tutor-transition] h3').filter({ hasText: /^1\./ }).waitFor();
      assert.equal(await dock.getByRole('button', { name: 'Previous' }).getAttribute('aria-disabled'), 'true');

      await page.goto(kindin + '/?item=computational-materi&lang=en');
      const lessonIndex = page.getByRole('navigation', { name: 'Lesson sections' });
      assert(await lessonIndex.getByRole('link').count() >= 3);
      await lessonIndex.getByRole('link', { name: /Explore the model/ }).press('Enter');
      assert(page.url().includes(':read:simulation'));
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
      await inlineAi(page, alpd, reduced, viewport.width < 768);
      await page.close();
      console.log(`Shared UI browser smoke passed: ${viewport.width}px, ${reduced ? 'reduced motion' : 'full motion'}`);
    }
  }
  await checkVerifiedProblemVisual(browser, kindin, 390, 'id');
  await checkVerifiedProblemVisual(browser, kindin, 1280, 'en');
  await checkCollarVisual(browser, kindin, { width: 390, height: 844, locale: 'id' });
  await checkCollarVisual(browser, kindin, { width: 1280, height: 900, locale: 'en' });
  await checkCourseTour(browser, kindin, { width: 390, height: 844, reducedMotion: 'reduce', locale: 'id' });
  await checkCourseTour(browser, kindin, { width: 1280, height: 900, reducedMotion: 'no-preference' });
} finally {
  await browser?.close();
  await Promise.all(servers.map(server => new Promise(done => {
    server.close(done);
    server.closeAllConnections();
  })));
}
