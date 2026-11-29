import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { resolve, extname, sep } from 'node:path';
import { build } from 'esbuild';
import { chromium } from 'playwright';

// Read the actual question IDs and formulas, so a stale dist cannot silently
// pass with a smaller fixture or a shortened version of the formula sheet.
const source = await build({ entryPoints: ['apps/heat-transfer/src/content/mock-up4-choice.ts'], bundle: true, platform: 'node', format: 'esm', write: false, logLevel: 'warning' });
const { up4ChoiceExam, up4ChoiceTranslation } = await import(`data:text/javascript;base64,${Buffer.from(source.outputFiles[0].text).toString('base64')}`);
const exam = {
  ...up4ChoiceExam,
  ...up4ChoiceTranslation,
  questions: up4ChoiceExam.questions.map(question => ({ ...question, ...up4ChoiceTranslation.questions.find(translated => translated.id === question.id) })),
};
assert.equal(exam.id, 'up4-mc');
assert.equal(exam.questions.length, 40);
assert(exam.questions.every(question => question.kind === 'choice' && question.options.length === 4 && question.options.every(option => option.feedback?.trim())), 'Every source question must explain all four options.');
const storageKey = 'tutor:mock:v1:heat-transfer:up4-mc';
const artifactDirectory = resolve(process.env.MOCK_STUDY_ARTIFACT_DIR || 'artifacts');
await mkdir(artifactDirectory, { recursive: true });
const report = { startedAt: new Date().toISOString(), pack: exam.id, questions: exam.questions.length, cases: [] };
const mime = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.woff2': 'font/woff2', '.json': 'application/json', '.svg': 'image/svg+xml' };
let server;

async function serveHeatTransfer() {
  const root = resolve('apps/heat-transfer/dist');
  await readFile(resolve(root, 'index.html'));
  server = createServer(async (request, response) => {
    try {
      const path = new URL(request.url ?? '/', 'http://localhost').pathname;
      if (path === '/favicon.ico') return response.writeHead(204).end();
      const file = resolve(root, path === '/' ? 'index.html' : '.' + path);
      assert(file.startsWith(root + sep));
      const body = await readFile(file);
      response.writeHead(200, { 'Content-Type': mime[extname(file)] ?? 'application/octet-stream' });
      response.end(body);
    } catch {
      response.writeHead(404).end();
    }
  });
  await new Promise((done, fail) => { server.once('error', fail); server.listen(0, '127.0.0.1', done); });
  return `http://127.0.0.1:${server.address().port}`;
}

const questionId = index => exam.questions[index].id;
const snapshot = page => page.evaluate(key => localStorage.getItem(key), storageKey);
const currentMock = page => page.locator('[data-mock-exam="up4-mc"]');

async function route(page, expected) {
  await page.waitForURL(url => Object.entries(expected).every(([key, value]) => value === null ? !url.searchParams.has(key) : url.searchParams.get(key) === value));
  const params = new URL(page.url()).searchParams;
  assert.equal(params.get('probe'), 'mock-study', 'Navigation must retain unrelated query parameters.');
  for (const key of ['answer', 'answers', 'score', 'deadline', 'startedAt', 'flagged']) assert.equal(params.has(key), false, `${key} must stay outside the URL.`);
}

async function question(page, index, mode) {
  await route(page, { mock: exam.id, mode, question: questionId(index), item: null });
  const section = currentMock(page);
  await page.locator(`[data-mock-exam="up4-mc"][data-mock-mode="${mode}"]`).waitFor();
  await section.getByRole('heading', { name: new RegExp(`^Question ${index + 1}\\s*/\\s*40$`) }).waitFor();
  // AnimatePresence must finish removing the previous question before assertions.
  await page.waitForFunction(() => document.querySelectorAll('[data-mock-exam="up4-mc"] h2[tabindex="-1"]').length === 1);
  return section;
}

async function noOverflowOrMathErrors(page) {
  assert.equal(await page.locator('.katex-error, [data-math-error]').count(), 0, 'All visible formulas and diagram labels must parse.');
  assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), 'Mock content must fit the viewport without horizontal page scrolling.');
}

async function studyQuestion(page, index) {
  const section = await question(page, index, 'study');
  assert.equal(await section.locator('input[type="radio"], input[type="checkbox"], textarea, [role="timer"]').count(), 0, 'Direct study must not show answer inputs, rubric checkboxes, or a timer.');
  const review = section.locator('section[aria-label="Question explanation"]');
  await review.waitFor();
  const reasoning = review.locator('section[aria-label="Reasoning for every option"]');
  await reasoning.waitFor();
  assert.equal(await reasoning.getByRole('listitem').count(), 4, `Question ${index + 1} must render all four rationales.`);
  assert.equal(await reasoning.getByText('Correct', { exact: true }).count(), 1);
  assert.equal(await reasoning.getByText('Incorrect', { exact: true }).count(), 3);
  for (const option of await reasoning.getByRole('listitem').all()) assert((await option.innerText()).trim().length > 20, 'Each option needs its actual explanation.');
  assert.equal(await section.getByText('You did not answer this question.', { exact: true }).count(), 0, 'Study mode must not mark questions unanswered.');
  const diagram = section.locator(`[data-simulation-id="${questionId(index)}-review-diagram"] svg[data-uas-diagram]`);
  await diagram.waitFor();
  await noOverflowOrMathErrors(page);
  return section;
}

async function chooseQuestion(page, index, mode = 'study') {
  const section = currentMock(page);
  const toggle = section.getByRole('button', { name: /^Question list/ });
  if (await toggle.getAttribute('aria-expanded') !== 'true') await toggle.click();
  const numbers = section.getByRole('navigation', { name: 'Mock exam question numbers', exact: true });
  const name = mode === 'study' ? `Question ${index + 1}` : new RegExp(`^Question ${index + 1},`);
  await numbers.getByRole('button', { name, exact: typeof name === 'string' }).click();
  await question(page, index, mode);
  if (await toggle.getAttribute('aria-expanded') === 'true') await toggle.click();
  await numbers.waitFor({ state: 'hidden' });
}

async function nextWithKeyboard(page, index, mode) {
  const section = currentMock(page);
  const previousHeading = await section.locator('h2[tabindex="-1"]').elementHandle();
  assert(previousHeading);
  const next = section.getByRole('button', { name: 'Next', exact: true });
  await next.focus();
  await next.press('Enter');
  await page.waitForFunction(element => !element.isConnected || !!element.closest('[inert][aria-hidden="true"]'), previousHeading, { polling: 'raf' });
  const leaving = await previousHeading.evaluate(element => {
    if (!element.isConnected) return { detached: true };
    const container = element.closest('[inert][aria-hidden="true"]');
    const control = container?.querySelector('button, input, textarea, [tabindex]');
    control?.focus();
    return { detached: false, inert: !!container, focusInside: !!container?.contains(document.activeElement) };
  });
  if (!leaving.detached) {
    assert(leaving.inert, 'An exiting question must be inert and hidden from assistive technology.');
    assert.equal(leaving.focusInside, false, 'Exiting controls must not accept keyboard focus.');
  }
  await question(page, index + 1, mode);
  await page.waitForFunction(() => document.activeElement === document.querySelector('[data-mock-exam="up4-mc"] h2[tabindex="-1"]'));
}

async function checkFormulaSheet(page) {
  const section = currentMock(page);
  const trigger = section.getByRole('button', { name: 'Formula sheet', exact: true });
  await trigger.click();
  assert.equal(await trigger.getAttribute('aria-expanded'), 'true');
  const panel = section.locator('[id="study-formulas-up4-mc"]');
  await panel.waitFor();
  for (const name of ['Surface radiation', 'Radiation exchange', 'Composition and mass flux', 'Diffusion models']) await panel.getByRole('heading', { name, exact: true }).waitFor();
  const normalize = formula => formula.replace(/\s+/g, '');
  const expected = [...exam.formulaSheet.matchAll(/\$\$([\s\S]*?)\$\$/g)].map(match => normalize(match[1]));
  const actual = (await panel.locator('.katex-display annotation[encoding="application/x-tex"]').allTextContents()).map(normalize);
  assert.deepEqual(actual, expected, 'Every display formula must render in full, in source order.');
  assert(expected.length >= 8, 'The smoke must cover the complete multi-topic sheet.');
  await noOverflowOrMathErrors(page);
  await trigger.click();
  assert.equal(await trigger.getAttribute('aria-expanded'), 'false');
  await panel.waitFor({ state: 'hidden' });
}

async function captureDiagram(page, index, name, kind) {
  await chooseQuestion(page, index);
  await studyQuestion(page, index);
  const frame = page.locator('[data-visual-frame="lesson"]').filter({ has: page.locator(`[data-simulation-id="${questionId(index)}-review-diagram"]`) });
  await frame.locator(`svg[data-uas-diagram="${kind}"]`).waitFor();
  assert(await frame.locator('[data-diagram-math="svg"] .katex').count() > 0, 'Diagram labels must use the shared math renderer.');
  await frame.scrollIntoViewIfNeeded();
  await frame.screenshot({ path: resolve(artifactDirectory, `mock-study-diagram-${kind}-${name}.png`), animations: 'disabled' });
  const svg = await frame.locator('svg[data-uas-diagram]').elementHandle();
  await frame.locator('[data-visual-fullscreen-toggle]').click();
  const dialog = page.locator('dialog[open]');
  await dialog.waitFor();
  assert(await svg.evaluate(element => element.isConnected && !!element.closest('dialog[open]')), 'Fullscreen must keep the same diagram mounted.');
  await noOverflowOrMathErrors(page);
  await page.keyboard.press('Escape');
  await dialog.waitFor({ state: 'hidden' });
  await page.waitForFunction(() => document.activeElement?.hasAttribute('data-visual-fullscreen-toggle'));
  assert(await svg.evaluate(element => element.isConnected));
}

async function runCase(browser, origin, { name, viewport, reduced }) {
  const entry = { name, viewport, reducedMotion: reduced, status: 'running', reviewedQuestions: 0, errors: [] };
  report.cases.push(entry);
  const context = await browser.newContext({ viewport, reducedMotion: reduced ? 'reduce' : 'no-preference' });
  const page = await context.newPage();
  page.setDefaultTimeout(15_000);
  page.on('pageerror', error => entry.errors.push(error.message));
  page.on('console', message => { if (message.type() === 'error') entry.errors.push(message.text()); });
  try {
    await page.goto(`${origin}/?lang=en&mock=up4-mc&mode=study&question=${questionId(0)}&probe=mock-study`);
    await studyQuestion(page, 0);
    await page.evaluate(() => document.fonts.ready);
    assert.equal(await snapshot(page), null);
    await checkFormulaSheet(page);
    await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
    await page.screenshot({ path: resolve(artifactDirectory, `mock-study-${name}.png`), fullPage: true, animations: 'disabled' });

    // Sweep the actual 40-question bank once; other viewport/motion cases exercise
    // the same controls plus long equations, option reasoning, and SVG labels.
    if (name === 'desktop') {
      for (let index = 0; index < exam.questions.length; index++) {
        await studyQuestion(page, index);
        entry.reviewedQuestions++;
        assert.equal(await snapshot(page), null);
        if (index === 0) await nextWithKeyboard(page, index, 'study');
        else if (index + 1 < exam.questions.length) await currentMock(page).getByRole('button', { name: 'Next', exact: true }).click();
      }
    } else {
      await nextWithKeyboard(page, 0, 'study');
      await studyQuestion(page, 1);
      entry.reviewedQuestions = 2;
    }

    const spectrum = up4ChoiceExam.questions.findIndex(item => item.solutionSimulation?.data?.kind === 'spectrum' && item.solutionSimulation.data.curve !== 'selective');
    const transient = up4ChoiceExam.questions.findIndex(item => item.solutionSimulation?.data?.kind === 'transient');
    assert(spectrum >= 0 && transient >= 0, 'The source bank must expose spectrum and diffusion-profile reviews.');
    await captureDiagram(page, spectrum, name, 'spectrum');
    await captureDiagram(page, transient, name, 'transient');
    await chooseQuestion(page, 1);
    await studyQuestion(page, 1);
    const selected = exam.questions[1];
    await currentMock(page).getByRole('button', { name: 'Open worked solution', exact: true }).click();
    await route(page, { item: selected.solutionId, mock: exam.id, mode: 'study', question: selected.id });
    for (const heading of ['KNOWN', 'FIND', 'SCHEMATIC', 'GIVEN DATA', 'ENGINEERING MODELS', 'ANALYSIS']) await page.getByRole('heading', { name: heading, exact: true }).waitFor();
    await noOverflowOrMathErrors(page);
    await page.goBack();
    await studyQuestion(page, 1);
    await page.goForward();
    await route(page, { item: selected.solutionId, mode: 'study', question: selected.id });
    await page.reload();
    await page.getByRole('heading', { name: 'KNOWN', exact: true }).waitFor();
    assert.equal(await snapshot(page), null, 'Reading/reloading a full solution must not create an attempt.');
    await page.getByRole('button', { name: 'Back to mock exam solutions', exact: true }).click();
    await studyQuestion(page, 1);

    await currentMock(page).getByRole('button', { name: 'Take exam', exact: true }).click();
    await currentMock(page).getByRole('button', { name: 'Start exam', exact: true }).click();
    await question(page, 0, 'exam');
    await currentMock(page).getByRole('timer').waitFor();
    assert.equal(await currentMock(page).locator('[aria-label="Question explanation"]').count(), 0);
    const chosen = up4ChoiceExam.questions[0].options[0].id;
    await currentMock(page).locator(`input[type="radio"][value="${chosen}"]`).check();
    await nextWithKeyboard(page, 0, 'exam');
    const beforeStudy = await snapshot(page);
    const attempt = JSON.parse(beforeStudy);
    assert.equal(attempt.answers[questionId(0)], chosen);
    assert.equal(attempt.currentQuestionId, questionId(1));
    assert.equal(attempt.deadlineAt - attempt.startedAt, exam.durationMinutes * 60_000);
    await currentMock(page).getByRole('button', { name: 'Read solutions without answering', exact: true }).click();
    await studyQuestion(page, 1);
    await currentMock(page).getByRole('button', { name: 'Next', exact: true }).click();
    await studyQuestion(page, 2);
    assert.equal(await snapshot(page), beforeStudy, 'Study navigation must leave saved answers, position, and deadline untouched.');
    await currentMock(page).getByRole('button', { name: 'Resume exam', exact: true }).click();
    await question(page, 2, 'exam');
    await currentMock(page).getByRole('timer').waitFor();
    await page.reload();
    await question(page, 2, 'exam');
    const resumed = JSON.parse(await snapshot(page));
    assert.deepEqual(resumed.answers, attempt.answers);
    assert.equal(resumed.startedAt, attempt.startedAt);
    assert.equal(resumed.deadlineAt, attempt.deadlineAt, 'Resuming/reloading must not reset the exam clock.');
    await chooseQuestion(page, 0, 'exam');
    assert(await currentMock(page).locator(`input[type="radio"][value="${chosen}"]`).isChecked());
    await noOverflowOrMathErrors(page);
    assert.deepEqual(entry.errors, [], 'Mock interactions must not emit browser errors.');
    entry.status = 'passed';
    console.log(`Mock study browser check passed: ${name}, ${viewport.width}×${viewport.height}, ${entry.reviewedQuestions} question reviews.`);
  } catch (error) {
    entry.status = 'failed';
    entry.failure = error.stack ?? String(error);
    await page.screenshot({ path: resolve(artifactDirectory, `mock-study-failure-${name}.png`), fullPage: true, animations: 'disabled' }).catch(() => {});
    throw error;
  } finally {
    await context.close();
  }
}

let browser;
try {
  const origin = process.env.MOCK_STUDY_BASE_URL?.replace(/\/$/, '') || await serveHeatTransfer();
  browser = await chromium.launch({ executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE || undefined, args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  report.browser = browser.version();
  for (const [device, viewport] of [['desktop', { width: 1280, height: 900 }], ['mobile', { width: 390, height: 844 }]]) {
    for (const reduced of [false, true]) await runCase(browser, origin, { name: `${device}${reduced ? '-reduced' : ''}`, viewport, reduced });
  }
} catch (error) {
  report.failure = error.stack ?? String(error);
  throw error;
} finally {
  report.finishedAt = new Date().toISOString();
  await writeFile(resolve(artifactDirectory, 'mock-study-report.json'), JSON.stringify(report, null, 2) + '\n');
  await browser?.close();
  if (server?.listening) await new Promise(done => server.close(done));
}
