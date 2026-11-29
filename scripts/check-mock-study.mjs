import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { resolve, extname, sep } from 'node:path';
import { build } from 'esbuild';
import { chromium } from 'playwright';

// Read the actual question IDs and formulas, so a stale dist cannot silently
// pass with a smaller fixture or a shortened version of the formula sheet.
const source = await build({
  stdin: {
    contents: "export { up4ChoiceExam, up4ChoiceTranslation } from './apps/heat-transfer/src/content/mock-up4-choice';\nexport { up12MockExams, up12MockSolutions } from './apps/heat-transfer/src/content/mock-up12';",
    resolveDir: process.cwd(), loader: 'ts',
  },
  bundle: true, platform: 'node', format: 'esm', write: false, logLevel: 'warning',
});
const { up4ChoiceExam, up4ChoiceTranslation, up12MockExams, up12MockSolutions } = await import(`data:text/javascript;base64,${Buffer.from(source.outputFiles[0].text).toString('base64')}`);
const exam = {
  ...up4ChoiceExam,
  ...up4ChoiceTranslation,
  questions: up4ChoiceExam.questions.map(question => ({ ...question, ...up4ChoiceTranslation.questions.find(translated => translated.id === question.id) })),
};
assert.equal(exam.id, 'up4-mc');
assert.equal(exam.questions.length, 40);
assert(exam.questions.every(question => question.kind === 'choice' && question.options.length === 4 && question.options.every(option => option.feedback?.trim())), 'Every source question must explain all four options.');
const earlyDiagramCases = [
  { packId: 'up1-essay', kind: 'generating-sphere', solutionId: 'ht-up1-es01', artifact: 'up1-generating-sphere' },
  { packId: 'up1-mc', kind: 'fin', artifact: 'up1-fin' },
  { packId: 'up2-mc', kind: 'boundary-layers', flag: 'unheated', artifact: 'up2-unheated-boundary-layers' },
].map(item => {
  const pack = up12MockExams.find(candidate => candidate.id === item.packId);
  assert(pack, `Missing source pack ${item.packId}.`);
  const question = pack.questions.find(candidate => item.solutionId
    ? candidate.solutionId === item.solutionId
    : candidate.solutionSimulation?.data?.kind === item.kind && (!item.flag || candidate.solutionSimulation.data[item.flag] === 1));
  assert(question, `Missing ${item.kind} source question in ${item.packId}.`);
  const spec = item.solutionId
    ? up12MockSolutions.find(candidate => candidate.id === item.solutionId)?.simulation
    : question.solutionSimulation;
  assert.equal(spec?.type, 'heat-transfer-up12-diagram');
  assert.equal(spec.data?.kind, item.kind);
  return { ...item, pack, question, spec };
});
const storageKey = 'tutor:mock:v1:heat-transfer:up4-mc';
const artifactDirectory = resolve(process.env.MOCK_STUDY_ARTIFACT_DIR || 'artifacts');
await mkdir(artifactDirectory, { recursive: true });
const report = { startedAt: new Date().toISOString(), pack: exam.id, questions: exam.questions.length, cases: [], captures: [] };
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
  const stableControl = await section.getByRole('button', { name: /^Question list/ }).elementHandle();
  assert(stableControl);
  const next = section.getByRole('button', { name: 'Next', exact: true });
  await next.focus();
  await next.press('Enter');
  await page.waitForFunction(element => !element.isConnected || !!element.closest('[inert][aria-hidden="true"]'), previousHeading, { polling: 'raf' });
  const leaving = await previousHeading.evaluate((element, outside) => {
    if (!element.isConnected) return { detached: true };
    const container = element.closest('[inert][aria-hidden="true"]');
    const control = container?.querySelector('button, input, textarea, [tabindex]');
    // A newly inert subtree may temporarily retain the old Next button as its
    // activeElement. First establish focus outside it, then test a new request.
    outside.focus({ preventScroll: true });
    const outsideFocused = document.activeElement === outside;
    control?.focus({ preventScroll: true });
    return { detached: false, inert: !!container, outsideFocused, attempted: !!control, focusInside: !!container?.contains(document.activeElement) };
  }, stableControl);
  if (!leaving.detached) {
    assert(leaving.inert, 'An exiting question must be inert and hidden from assistive technology.');
    assert(leaving.outsideFocused && leaving.attempted, 'The focus probe must begin on a live control outside the exiting question.');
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

async function captureFullscreenDiagram(page, frame, svgSelector, artifactName) {
  const graphic = frame.locator(svgSelector);
  await graphic.waitFor();
  assert(await frame.locator('[data-diagram-math="svg"] .katex').count() > 0, 'Diagram labels must use the shared math renderer.');
  const svg = await graphic.elementHandle();
  await frame.locator('[data-visual-fullscreen-toggle]').click();
  const dialog = page.locator('dialog[open]');
  await dialog.waitFor();
  assert(await svg.evaluate(element => element.isConnected && !!element.closest('dialog[open]')), 'Fullscreen must keep the same diagram mounted.');
  await noOverflowOrMathErrors(page);
  await captureSettledSvg(page, graphic, dialog, artifactName);
  await page.keyboard.press('Escape');
  await dialog.waitFor({ state: 'hidden' });
  await page.waitForFunction(() => document.activeElement?.hasAttribute('data-visual-fullscreen-toggle'));
  assert(await svg.evaluate(element => element.isConnected));
}

async function captureSettledSvg(page, graphic, dialog, artifactName) {
  const evidence = { artifact: `mock-study-${artifactName}.png`, status: 'pending' };
  report.captures.push(evidence);
  const originalPageScroll = await page.evaluate(() => ({ x: scrollX, y: scrollY }));
  evidence.originalPageScroll = originalPageScroll;
  try {
    // Chromium's screenshot backend adds the page offset to a viewport clip.
    // A native top-layer dialog stays fixed, so normalize only the page behind
    // it for capture, then restore the lesson's original position in finally.
    await page.evaluate(() => window.scrollTo({ top: 0, left: 0, behavior: 'instant' }));
    // Wait for the actual native-dialog entrance. Finishing animations during an
    // element screenshot can change its transform after the clip was measured.
    await dialog.evaluate(async element => {
      await document.fonts.ready;
      const finite = element.getAnimations({ subtree: true }).filter(animation =>
        (animation.playState === 'running' || animation.pending) && Number.isFinite(animation.effect?.getTiming().iterations));
      await Promise.allSettled(finite.map(animation => animation.finished));
      await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
    });
    evidence.bounds = await graphic.evaluate(async element => {
      const container = element.closest('dialog[open]');
      if (!container) throw new Error('The SVG must remain in the open native dialog.');
      const rect = node => {
        const box = node.getBoundingClientRect();
        return { x: box.x, y: box.y, width: box.width, height: box.height, right: box.right, bottom: box.bottom };
      };
      const before = rect(element);
      const dialogBox = rect(container);
      const top = Math.max(8, dialogBox.y + 8);
      const bottom = Math.min(innerHeight - 8, dialogBox.bottom - 8);
      const targetTop = top + (bottom - top - before.height) / 2;
      // Scroll only the dialog. Element screenshot's automatic page scrolling
      // can otherwise combine a stale document offset with a top-layer SVG.
      container.scrollTo({ top: container.scrollTop + before.y - targetTop, left: 0, behavior: 'instant' });
      let previous = rect(element);
      let stableFrames = 0;
      for (let index = 0; index < 12 && stableFrames < 3; index++) {
        await new Promise(resolve => requestAnimationFrame(resolve));
        const next = rect(element);
        stableFrames = ['x', 'y', 'width', 'height'].every(key => Math.abs(next[key] - previous[key]) < 0.1) ? stableFrames + 1 : 0;
        previous = next;
      }
      return {
        before, svg: rect(element), dialog: rect(container), stableFrames,
        viewport: { width: innerWidth, height: innerHeight },
        dialogScroll: { top: container.scrollTop, left: container.scrollLeft },
        pageScroll: { x: scrollX, y: scrollY },
      };
    });
    const { svg, dialog: box, viewport, stableFrames } = evidence.bounds;
    assert.deepEqual(evidence.bounds.pageScroll, { x: 0, y: 0 }, 'Top-layer capture requires a zero underlying page offset.');
    assert(stableFrames >= 3, `SVG layout did not settle: ${JSON.stringify(evidence.bounds)}`);
    assert(svg.width > 0 && svg.height > 0, 'The SVG capture must have a nonzero area.');
    assert(svg.x >= Math.max(0, box.x) && svg.y >= Math.max(0, box.y)
      && svg.right <= Math.min(viewport.width, box.right) && svg.bottom <= Math.min(viewport.height, box.bottom),
    `The complete SVG must fit the dialog viewport before capture: ${JSON.stringify(evidence.bounds)}`);
    const clip = {
      x: Math.floor(svg.x), y: Math.floor(svg.y),
      width: Math.ceil(svg.right) - Math.floor(svg.x), height: Math.ceil(svg.bottom) - Math.floor(svg.y),
    };
    evidence.clip = clip;
    // Page clips use viewport coordinates. Do not add window.scrollY: the SVG
    // lives in a fixed top-layer dialog even when the lesson is far down-page.
    // No screenshot-time animation mutation or automatic element scrolling.
    await page.screenshot({ path: resolve(artifactDirectory, evidence.artifact), clip, fullPage: false, animations: 'allow' });
    const after = await graphic.evaluate(element => {
      const { x, y, width, height } = element.getBoundingClientRect();
      return { x, y, width, height };
    });
    evidence.after = after;
    assert(['x', 'y', 'width', 'height'].every(key => Math.abs(after[key] - svg[key]) < 0.1), 'The SVG bounds must stay fixed during screenshot capture.');
    evidence.status = 'passed';
  } catch (error) {
    evidence.status = 'failed';
    evidence.failure = error.stack ?? String(error);
    throw error;
  } finally {
    await page.evaluate(({ x, y }) => window.scrollTo({ top: y, left: x, behavior: 'instant' }), originalPageScroll);
  }
}

async function captureDiagram(page, index, name, kind) {
  await chooseQuestion(page, index);
  await studyQuestion(page, index);
  const frame = page.locator('[data-visual-frame="lesson"]').filter({ has: page.locator(`[data-simulation-id="${questionId(index)}-review-diagram"]`) });
  await captureFullscreenDiagram(page, frame, `svg[data-uas-diagram="${kind}"]`, `diagram-${kind}-${name}`);
}

async function checkGeneratingSphere3d(page, name, entry) {
  const source = up12MockSolutions.find(item => item.id === 'ht-up1-es01')?.simulations?.find(spec => spec.type === 'heat-transfer-spatial' && spec.data?.model === 'sphere');
  assert(source, 'The generating-sphere essay must include its own 3D source model.');
  assert.deepEqual([source.data.radius, source.data.surfaceTemperature, source.data.generation, source.data.conductivity], [0.04, 65, 180000, 12]);
  const trigger = page.getByRole('button', { name: '3D: center-to-surface temperature', exact: true });
  if (await trigger.getAttribute('aria-expanded') !== 'true') await trigger.click();
  const stage = page.locator(`figure[data-simulation-id="${source.id}"]`);
  const spatial = stage.locator('[data-thermal-spatial="sphere"]');
  await spatial.waitFor();
  const scene = spatial.getByRole('group', { name: /^3D temperature field\./ });
  await scene.locator('canvas').waitFor();
  const canvas = await scene.locator('canvas').elementHandle();
  await page.waitForFunction(element => element.width > 0 && element.height > 0, canvas);
  assert.equal(await scene.getByRole('status').count(), 0, 'The Chromium 3D check requires an actual canvas, not a fallback.');
  const readout = spatial.locator('[data-probe-temperature]');
  const readValues = () => readout.evaluate(element => ({
    probe: Number(element.dataset.probeTemperature), center: Number(element.dataset.centerTemperature),
    displayed: [...element.querySelectorAll('output')].map(output => Number(output.textContent.replaceAll(',', ''))),
  }));
  await page.waitForFunction(element => Number(element.dataset.probeTemperature) === 68.36, await readout.elementHandle());
  const initial = await readValues();
  assert.equal(initial.center, 69);
  assert.deepEqual(initial.displayed, [68.36, 69, 48.25, 960]);
  assert.equal(await spatial.locator('output').first().textContent(), '16');
  const profile = spatial.getByRole('img', { name: /^Temperature profile and color section\./ });
  const profilePath = await profile.locator(':scope > path').getAttribute('d');
  assert(profilePath?.startsWith('M'), 'The physical temperature profile must be painted.');
  assert.deepEqual(await profile.locator(':scope > text').allTextContents(), ['0', '40'], 'The source sphere radius is 40 mm.');
  const initialProbeX = Number(await profile.locator(':scope > circle').getAttribute('cx'));
  const slider = stage.getByRole('slider', { name: '3D: center-to-surface temperature: Probe position along the radius', exact: true });
  // UI SDK uses a native range input and intentionally omits aria-valuenow.
  // Read its live value, which is also what native accessibility exposes.
  assert.equal(await slider.inputValue(), '40');
  await slider.press('End');
  await page.waitForFunction(element => Number(element.dataset.probeTemperature) === 65, await readout.elementHandle());
  assert.equal(await slider.inputValue(), '100');
  const surface = await readValues();
  assert.deepEqual(surface.displayed, [65, 69, 48.25, 2400]);
  assert.equal(await spatial.locator('output').first().textContent(), '40');
  assert(Number(await profile.locator(':scope > circle').getAttribute('cx')) > initialProbeX);
  await slider.press('Home');
  await page.waitForFunction(element => Number(element.dataset.probeTemperature) === 69, await readout.elementHandle());
  assert.equal(await slider.inputValue(), '0');
  const center = await readValues();
  assert.deepEqual(center.displayed, [69, 69, 48.25, 0]);
  assert.equal(await spatial.locator('output').first().textContent(), '0');
  assert(Number(await profile.locator(':scope > circle').getAttribute('cx')) < initialProbeX);
  assert.equal(await profile.locator(':scope > path').getAttribute('d'), profilePath, 'Moving a probe must not change the steady temperature field.');
  const scale = spatial.locator('[aria-label="Fixed temperature color scale"]');
  assert.match(await scale.innerText(), /25\s*°C/);
  assert.match(await scale.innerText(), /75\s*°C/);
  assert((await scene.locator('annotation[encoding="application/x-tex"]').allTextContents()).includes('T_s=65^\\circ\\mathrm C'), 'The 3D surface label must use the essay’s 65°C boundary.');
  await noOverflowOrMathErrors(page);
  if (name === 'desktop') {
    const row = scene.locator('..');
    const evidence = { artifact: `mock-study-up1-sphere3d-inline-${name}.png`, status: 'pending' };
    report.captures.push(evidence);
    await row.evaluate(async element => {
      await document.fonts.ready;
      const animations = document.getAnimations().filter(animation =>
        (animation.playState === 'running' || animation.pending) && Number.isFinite(animation.effect?.getTiming().iterations));
      await Promise.allSettled(animations.map(animation => animation.finished));
      window.scrollTo({ top: scrollY + element.getBoundingClientRect().top - 96, behavior: 'instant' });
      for (let index = 0; index < 3; index++) await new Promise(resolve => requestAnimationFrame(resolve));
    });
    const [containerBox, sceneBox, profileBox, rowBox] = await Promise.all([
      spatial.boundingBox(), scene.boundingBox(), profile.locator('..').boundingBox(), row.boundingBox(),
    ]);
    evidence.bounds = { container: containerBox, scene: sceneBox, profile: profileBox, row: rowBox, viewport: page.viewportSize() };
    assert(containerBox && sceneBox && profileBox && rowBox, 'The inline 3D scene and profile must both have measurable bounds.');
    assert(sceneBox.width >= containerBox.width * 0.35 && profileBox.width >= containerBox.width * 0.35,
      `The desktop article must give the 3D scene and profile usable columns: ${JSON.stringify(evidence.bounds)}`);
    const viewport = page.viewportSize();
    assert(rowBox.x >= 0 && rowBox.y >= 80 && rowBox.x + rowBox.width <= viewport.width && rowBox.y + rowBox.height <= viewport.height,
      `The inline 3D row must fit below the sticky header before capture: ${JSON.stringify(evidence.bounds)}`);
    evidence.clip = {
      x: Math.floor(rowBox.x), y: Math.floor(rowBox.y),
      width: Math.ceil(rowBox.x + rowBox.width) - Math.floor(rowBox.x), height: Math.ceil(rowBox.y + rowBox.height) - Math.floor(rowBox.y),
    };
    await page.screenshot({ path: resolve(artifactDirectory, evidence.artifact), clip: evidence.clip, fullPage: false, animations: 'allow' });
    evidence.after = await row.boundingBox();
    assert(evidence.after && ['x', 'y', 'width', 'height'].every(key => Math.abs(evidence.after[key] - rowBox[key]) < 0.1), 'The inline 3D row must stay fixed during capture.');
    evidence.status = 'passed';
  }
  await stage.locator('[data-visual-fullscreen-toggle]').click();
  const dialog = page.locator('dialog[open]');
  await dialog.waitFor();
  assert(await canvas.evaluate(element => element.isConnected && !!element.closest('dialog[open]')), 'Fullscreen must preserve the same WebGL canvas.');
  assert.equal((await readValues()).probe, 69);
  await noOverflowOrMathErrors(page);
  if (name === 'mobile') {
    await captureSettledSvg(page, scene, dialog, `up1-sphere3d-${name}`);
    await captureSettledSvg(page, profile.locator('..'), dialog, `up1-sphere3d-profile-${name}`);
  } else {
    await scene.screenshot({ path: resolve(artifactDirectory, `mock-study-up1-sphere3d-${name}.png`), animations: 'disabled' });
    await profile.locator('..').screenshot({ path: resolve(artifactDirectory, `mock-study-up1-sphere3d-profile-${name}.png`), animations: 'disabled' });
  }
  await page.keyboard.press('Escape');
  await dialog.waitFor({ state: 'hidden' });
  await page.waitForFunction(() => document.activeElement?.hasAttribute('data-visual-fullscreen-toggle'));
  assert(await canvas.evaluate(element => element.isConnected));
  assert.equal(await slider.inputValue(), '0', 'Fullscreen must preserve the native probe slider value.');
  assert.equal((await readValues()).probe, 69);
  entry.sphere3d = { initial, surface, center, radiusMm: 40, screenshot: `mock-study-up1-sphere3d-${name}.png` };
}

async function captureEarlyDiagrams(page, origin, name, entry) {
  const keys = earlyDiagramCases.map(item => `tutor:mock:v1:heat-transfer:${item.pack.id}`);
  const before = await page.evaluate(storageKeys => storageKeys.map(key => localStorage.getItem(key)), keys);
  entry.earlyDiagrams = [];
  for (const item of earlyDiagramCases) {
    const search = new URLSearchParams({ lang: 'en', mock: item.pack.id, mode: 'study', question: item.question.id, probe: 'mock-study' });
    if (item.solutionId) search.set('item', item.solutionId);
    await page.goto(`${origin}/?${search}`);
    await route(page, { mock: item.pack.id, mode: 'study', question: item.question.id, item: item.solutionId ?? null });
    if (item.solutionId) await page.getByRole('heading', { name: 'KNOWN', exact: true }).waitFor();
    else {
      const section = page.locator(`[data-mock-exam="${item.pack.id}"][data-mock-mode="study"]`);
      await section.waitFor();
      assert.equal(await section.locator('input[type="radio"], input[type="checkbox"], textarea, [role="timer"]').count(), 0);
      assert.equal(await section.locator('section[aria-label="Reasoning for every option"]').getByRole('listitem').count(), 4);
    }
    const frame = page.locator('[data-visual-frame="lesson"]').filter({ has: page.locator(`[data-simulation-id="${item.spec.id}"]`) });
    const selector = `svg[data-up12-diagram="${item.kind}"]`;
    await frame.locator(selector).waitFor();
    await page.evaluate(() => document.fonts.ready);
    await noOverflowOrMathErrors(page);
    await captureFullscreenDiagram(page, frame, selector, `${item.artifact}-${name}`);
    entry.earlyDiagrams.push({ pack: item.pack.id, question: item.question.id, kind: item.kind, screenshot: `mock-study-${item.artifact}-${name}.png` });
    if (item.kind === 'generating-sphere' && !entry.reducedMotion) await checkGeneratingSphere3d(page, name, entry);
  }
  assert.deepEqual(await page.evaluate(storageKeys => storageKeys.map(key => localStorage.getItem(key)), keys), before, 'Reading UP1/UP2 diagrams must not create or alter an attempt.');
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
    for (const heading of ['KNOWN', 'FIND', 'SCHEMATIC', 'GIVEN DATA', /^ENGINEERING MODELS(?:\s|$)/, 'ANALYSIS']) await page.getByRole('heading', { name: heading, exact: typeof heading === 'string' }).waitFor();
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
    const preservedAttempt = await snapshot(page);
    await captureEarlyDiagrams(page, origin, name, entry);
    assert.equal(await snapshot(page), preservedAttempt, 'Opening another pack’s study diagrams must preserve the UAS attempt.');
    assert.deepEqual(entry.errors, [], 'Mock interactions must not emit browser errors.');
    entry.status = 'passed';
    console.log(`Mock study browser check passed: ${name}, ${viewport.width}×${viewport.height}, ${entry.reviewedQuestions} question reviews.`);
  } catch (error) {
    entry.status = 'failed';
    entry.failure = error.stack ?? String(error);
    for (const capture of report.captures) if (capture.status === 'pending') {
      capture.status = 'failed';
      capture.failure = entry.failure;
    }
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
