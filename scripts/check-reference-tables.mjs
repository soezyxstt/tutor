import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { resolve, extname, sep } from 'node:path';
import { build } from 'esbuild';
import { chromium } from 'playwright';
import { checkReferenceTables } from './validate-reference-tables.mjs';

const bundle = await build({ stdin: {
  contents: "export { course as heat } from './apps/heat-transfer/src/content/course';\nexport { course as termo } from './apps/termo/src/content/course';\nexport { resolveCourseLocale } from './packages/core/src/i18n/course-localization';",
  resolveDir: process.cwd(), loader: 'ts',
}, bundle: true, platform: 'node', format: 'esm', write: false, logLevel: 'warning' });
const { heat, termo, resolveCourseLocale } = await import(`data:text/javascript;base64,${Buffer.from(bundle.outputFiles[0].text).toString('base64')}`);
const artifactDirectory = resolve(process.env.REFERENCE_TABLE_ARTIFACT_DIR || 'artifacts');
await mkdir(artifactDirectory, { recursive: true });
const report = { startedAt: new Date().toISOString(), cases: [] };
const servers = [];
const mime = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.woff2': 'font/woff2', '.json': 'application/json', '.svg': 'image/svg+xml' };
const lessonUses = lesson => [...(lesson.referenceTables ?? []), ...(lesson.kind === 'problem' ? lesson.steps.flatMap(step => step.referenceTables ?? []) : [])];
const allLessons = course => course.modules.flatMap(module => module.items);
const cellsFor = (tableId, uses) => [...new Set(uses.filter(use => use.tableId === tableId).flatMap(use => (use.highlights ?? []).flatMap(highlight => highlight.columnIds.map(column => `${highlight.rowId}:${column}`))))].sort();
const formulas = text => [...text.matchAll(/\$\$([\s\S]*?)\$\$|(?<!\\)\$([^$]+?)(?<!\\)\$/g)].map(match => (match[1] ?? match[2]).replace(/\s+/g, ''));

async function serve(app) {
  const override = process.env[app === 'heat-transfer' ? 'REFERENCE_TABLE_HEAT_URL' : 'REFERENCE_TABLE_TERMO_URL'];
  if (override) return override.replace(/\/$/, '');
  const root = resolve(`apps/${app}/dist`);
  await readFile(resolve(root, 'index.html'));
  const server = createServer(async (request, response) => {
    try {
      const pathname = new URL(request.url ?? '/', 'http://localhost').pathname;
      if (pathname === '/favicon.ico') return response.writeHead(204).end();
      const file = resolve(root, pathname === '/' ? 'index.html' : '.' + pathname);
      assert(file.startsWith(root + sep));
      const body = await readFile(file);
      response.writeHead(200, { 'Content-Type': mime[extname(file)] ?? 'application/octet-stream' }); response.end(body);
    } catch { response.writeHead(404).end(); }
  });
  servers.push(server);
  await new Promise((done, fail) => { server.once('error', fail); server.listen(0, '127.0.0.1', done); });
  return `http://127.0.0.1:${server.address().port}`;
}

async function urlHas(page, expected) {
  await page.waitForURL(url => Object.entries(expected).every(([key, value]) => value === null ? !url.searchParams.has(key) : url.searchParams.get(key) === value));
  const search = new URL(page.url()).searchParams;
  assert.equal(search.get('probe'), 'reference-tables');
  for (const key of ['answer', 'answers', 'score', 'deadline', 'startedAt', 'highlights', 'row', 'column']) assert.equal(search.has(key), false, `${key} must stay outside table URLs.`);
}

async function healthy(page) {
  assert.equal(await page.locator('.katex-error, [data-math-error]').count(), 0, 'Table labels, units and values must render as valid math.');
  assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), 'Reference tables must not add horizontal scrolling to the page.');
}

const sheet = page => page.locator('[data-reference-sheet]');
const grid = (page, id) => sheet(page).locator(`[data-reference-table="${id}"]`);
const actualCells = area => area.locator('[data-reference-highlight="true"]').evaluateAll(elements => elements.map(element => `${element.closest('[data-reference-row]').dataset.referenceRow}:${element.dataset.referenceColumn}`).sort());

async function chooseTable(page, table, en) {
  const trigger = sheet(page).getByRole('combobox', { name: en ? 'Choose a table' : 'Pilih tabel', exact: true });
  await trigger.press('Enter');
  const option = page.getByRole('option', { name: table.title, exact: true });
  await option.waitFor(); await option.press('Enter');
  await urlHas(page, { table: table.id }); await grid(page, table.id).waitFor();
  // The selected value changes before the shared Select finishes its exit.
  // Let its dismissable layer release Escape and return focus to the trigger.
  await page.locator('[role="listbox"]').waitFor({ state: 'detached' });
  await page.waitForFunction(element => document.activeElement === element && element.getAttribute('aria-expanded') === 'false', await trigger.elementHandle());
}

async function assertSourcesAndUnits(page, table, panel = sheet(page)) {
  assert.deepEqual(await panel.locator('[data-reference-sources] a').evaluateAll(elements => elements.map(element => element.getAttribute('href'))), table.sources.map(source => source.url));
  const citations = await panel.locator('[data-reference-sources]').innerText();
  for (const source of table.sources) {
    assert(citations.includes(source.label));
    if (source.pages?.length) assert(citations.includes(source.pages.join(', ')), `${table.id}: source page locator is visible.`);
  }
  for (const column of table.columns) {
    if (!column.unit) continue;
    const header = panel.locator(`[data-reference-table="${table.id}"] thead [data-reference-column="${column.id}"]`);
    const actual = (await header.locator('annotation[encoding="application/x-tex"]').allTextContents()).map(value => value.replace(/\s+/g, ''));
    for (const expected of formulas(column.unit)) assert(actual.includes(expected), `${table.id}/${column.id}: unit ${expected} must be complete.`);
  }
}

async function bracketRowsVisible(page, tableId, expectedCells) {
  const rowIds = [...new Set(expectedCells.map(cell => cell.split(':')[0]))];
  await page.waitForFunction(({ tableId, rowIds }) => {
    const table = document.querySelector(`[data-reference-sheet] [data-reference-table="${tableId}"]`);
    const area = table?.querySelector('[data-reference-table-scroll]');
    if (!area) return false;
    const bounds = area.getBoundingClientRect();
    const body = table.closest('[data-reference-sheet-body]').getBoundingClientRect();
    const headerBottom = area.querySelector('thead').getBoundingClientRect().bottom;
    return rowIds.every(id => {
      const row = area.querySelector(`[data-reference-row="${id}"]`);
      const highlighted = [...row.querySelectorAll('[data-reference-highlight="true"]')];
      const nonSticky = highlighted.find(cell => getComputedStyle(cell).position !== 'sticky');
      const cell = nonSticky ?? highlighted[0];
      if (!cell) return false;
      const box = cell.getBoundingClientRect();
      const rowHeader = row.querySelector('th[scope="row"]');
      const stickyRight = nonSticky && rowHeader && getComputedStyle(rowHeader).position === 'sticky' ? rowHeader.getBoundingClientRect().right : bounds.left;
      // A sticky T/p cell alone is not evidence that Jump revealed the property
      // column. The first used non-sticky cell must fit beside the frozen label.
      return box.top >= Math.max(bounds.top, body.top, headerBottom, 0) - 1
        && box.bottom <= Math.min(bounds.bottom, body.bottom, innerHeight) + 1
        && box.left >= Math.max(bounds.left, body.left, stickyRight, 0) - 1
        && box.right <= Math.min(bounds.right, body.right, innerWidth) + 1;
    });
  }, { tableId, rowIds });
}

async function inspectSheet(page, table, uses, en, artifactName, entry) {
  const area = grid(page, table.id);
  await area.waitFor();
  await sheet(page).evaluate(async element => {
    await document.fonts.ready;
    await Promise.allSettled(element.getAnimations({ subtree: true }).filter(animation => (animation.playState === 'running' || animation.pending) && Number.isFinite(animation.effect?.getTiming().iterations)).map(animation => animation.finished));
    await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
  });
  const expected = cellsFor(table.id, uses);
  assert(expected.length > 0);
  assert.deepEqual(await actualCells(area), expected, 'Highlight only the exact source cells, including both interpolation rows.');
  await assertSourcesAndUnits(page, table);
  await bracketRowsVisible(page, table.id, expected);
  const scroller = area.locator('[data-reference-table-scroll]');
  const bounds = await scroller.boundingBox();
  assert(bounds && bounds.width <= page.viewportSize().width);
  const sticky = await scroller.evaluate(element => {
    const first = element.querySelector('tbody th[scope="row"]');
    return { header: getComputedStyle(element.querySelector('thead')).position, firstColumn: first && getComputedStyle(first).position, width: element.clientWidth, scrollWidth: element.scrollWidth };
  });
  assert.equal(sticky.header, 'sticky'); assert.equal(sticky.firstColumn, 'sticky');
  await scroller.focus();
  await scroller.evaluate(element => { element.scrollLeft = 0; });
  if (sticky.scrollWidth > sticky.width + 1) {
    await scroller.press('ArrowRight');
    await page.waitForFunction(element => element.scrollLeft > 0, await scroller.elementHandle());
  }
  await scroller.evaluate(element => { element.scrollTop = element.scrollHeight; element.scrollLeft = element.scrollWidth; });
  await area.getByRole('button', { name: en ? 'Jump to highlighted cells' : 'Ke sel yang disorot', exact: true }).press('Enter');
  await bracketRowsVisible(page, table.id, expected);
  const afterJump = await scroller.evaluate(element => ({ left: element.scrollLeft, top: element.scrollTop }));
  await healthy(page);
  await sheet(page).evaluate(async element => {
    await document.fonts.ready;
    await Promise.allSettled(element.getAnimations({ subtree: true }).filter(animation => (animation.playState === 'running' || animation.pending) && Number.isFinite(animation.effect?.getTiming().iterations)).map(animation => animation.finished));
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
  });
  await page.screenshot({ path: resolve(artifactDirectory, artifactName), fullPage: false, animations: 'allow' });
  entry.tables.push({ id: table.id, cells: expected, sourceUrls: table.sources.map(source => source.url), viewport: await scroller.boundingBox(), afterJump, screenshot: artifactName });
}

async function showAllSteps(page, en) {
  const button = page.getByRole('button', { name: en ? /^(Show all steps|One step at a time)$/ : /^(Lihat semua langkah|Mode bertahap)$/ });
  if (await button.getAttribute('aria-pressed') !== 'true') await button.click();
}

async function inlineConstants(page, origin, localized, en, entry) {
  const mockSolutions = new Set((localized.mockExams ?? []).flatMap(exam => exam.questions.map(question => question.solutionId)));
  const candidates = allLessons(localized).filter(item => !mockSolutions.has(item.id));
  candidates.sort((left, right) => Number(right.kind === 'material') - Number(left.kind === 'material'));
  const isHighlightedInline = use => use.highlights?.length && localized.referenceTables.some(table => table.id === use.tableId && table.presentation === 'inline');
  const lesson = candidates.find(item => lessonUses(item).some(isHighlightedInline));
  assert(lesson, 'The real course must provide a small inline constants/property table.');
  const use = lessonUses(lesson).find(isHighlightedInline);
  const table = localized.referenceTables.find(table => table.id === use.tableId);
  const params = new URLSearchParams({ lang: en ? 'en' : 'id', item: lesson.id, probe: 'reference-tables' });
  await page.goto(`${origin}/?${params}`);
  await page.locator('[data-reference-tables-trigger]').waitFor();
  if (lesson.kind === 'problem') await showAllSteps(page, en);
  const trigger = page.getByRole('button', { name: table.title, exact: true }).first();
  await trigger.waitFor(); assert.equal(await trigger.getAttribute('aria-expanded'), 'false');
  await trigger.press('Enter');
  const opened = page.locator(`[data-reference-table="${table.id}"]:visible`).first();
  await opened.waitFor();
  assert((await actualCells(opened)).length > 0);
  assert.equal(new URL(page.url()).searchParams.has('table'), false, 'A small disclosure stays inline.');
  await healthy(page);
  entry.inline = { lesson: lesson.id, table: table.id, cells: await actualCells(opened) };
  await trigger.press('Enter'); await opened.waitFor({ state: 'hidden' });
}

async function scopedStepTable(page, origin, localized, en, entry) {
  const fixture = localized.slug === 'heat-transfer'
    ? { lesson: 'ht-2024-e4-q2', step: 'ht-2024-e4-q2-s4', table: 'ht-erf' }
    : { lesson: 'termo-2024-up4-q2', step: 's2', table: 'termo-mixture-entropy' };
  const lesson = allLessons(localized).find(item => item.id === fixture.lesson);
  assert.equal(lesson?.kind, 'problem');
  const step = lesson.steps.find(step => step.id === fixture.step);
  const use = step?.referenceTables?.find(use => use.tableId === fixture.table);
  const table = localized.referenceTables.find(table => table.id === fixture.table);
  assert(use && table);
  const params = new URLSearchParams({ lang: en ? 'en' : 'id', item: lesson.id, probe: 'reference-tables' });
  await page.goto(`${origin}/?${params}`);
  await showAllSteps(page, en);
  const stepArea = page.locator(`[data-ai-anchor="${localized.slug}:${lesson.id}:step:${step.id}"]`);
  const expected = cellsFor(table.id, [use]);
  const artifact = `reference-tables-${entry.name}-step.png`;
  if (table.presentation === 'sheet') {
    const trigger = stepArea.getByRole('button', { name: `${en ? 'View table' : 'Lihat tabel'}: ${table.title}`, exact: true });
    await trigger.press('Enter');
    await inspectSheet(page, table, [use], en, artifact, entry);
    await page.keyboard.press('Escape'); await sheet(page).waitFor({ state: 'hidden' });
    await page.waitForFunction(element => document.activeElement === element, await trigger.elementHandle());
    await urlHas(page, { item: lesson.id, table: null });
  } else {
    const trigger = stepArea.getByRole('button', { name: table.title, exact: true });
    assert.equal(await trigger.getAttribute('aria-expanded'), 'false');
    await trigger.press('Enter');
    const area = stepArea.locator(`[data-reference-table="${table.id}"]`);
    await area.waitFor();
    assert.deepEqual(await actualCells(area), expected, 'An inline step must highlight its own two source bounds, without cells from other steps.');
    await assertSourcesAndUnits(page, table, stepArea);
    await stepArea.evaluate(async element => {
      await document.fonts.ready;
      await Promise.allSettled(element.getAnimations({ subtree: true }).filter(animation => (animation.playState === 'running' || animation.pending) && Number.isFinite(animation.effect?.getTiming().iterations)).map(animation => animation.finished));
    });
    await area.evaluate(element => element.scrollIntoView({ block: 'center', behavior: 'instant' }));
    await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))));
    const bounds = await area.boundingBox();
    assert(bounds && bounds.y >= 0 && bounds.y + bounds.height <= page.viewportSize().height + 1, 'The small interpolation table must fit the viewport.');
    await healthy(page); await urlHas(page, { item: lesson.id, table: null });
    await page.screenshot({ path: resolve(artifactDirectory, artifact), fullPage: false, animations: 'allow' });
    entry.tables.push({ id: table.id, cells: expected, sourceUrls: table.sources.map(source => source.url), viewport: bounds, screenshot: artifact });
    await trigger.press('Enter'); await area.waitFor({ state: 'hidden' });
  }
  entry.scopedStep = { lesson: lesson.id, step: step.id, table: table.id, cells: expected };
}

async function checkExamPolicy(page, origin, localized, en, entry) {
  const exam = localized.mockExams.find(exam => exam.questions.some(question => question.referenceTables?.some(use => use.highlights?.length)));
  assert(exam, 'A real mock question must carry solution-specific table references.');
  const question = exam.questions.find(question => question.referenceTables?.some(use => use.highlights?.length));
  const neutral = localized.referenceTables.find(table => table.presentation === 'sheet' && table.examAvailable === true);
  const privateTable = localized.referenceTables.find(table => table.examAvailable !== true && question.referenceTables.some(use => use.tableId === table.id));
  assert(neutral);
  const params = new URLSearchParams({ lang: en ? 'en' : 'id', mock: exam.id, mode: 'exam', question: question.id, table: neutral.id, probe: 'reference-tables' });
  await page.goto(`${origin}/?${params}`);
  await grid(page, neutral.id).waitFor();
  assert.equal(await page.locator('[data-reference-highlight="true"]').count(), 0);
  assert.equal(await page.locator('[data-reference-uses]').count(), 0);
  await page.keyboard.press('Escape'); await sheet(page).waitFor({ state: 'hidden' });
  await page.getByRole('button', { name: en ? 'Start exam' : 'Mulai ujian', exact: true }).click();
  await page.getByRole('timer').waitFor();
  await page.locator('[data-reference-tables-trigger]').press('Enter');
  await sheet(page).waitFor();
  assert.equal(await page.locator('[data-reference-highlight="true"]').count(), 0, 'An active exam must expose neutral lookups without solution cells.');
  if (privateTable) {
    params.set('table', privateTable.id);
    await page.goto(`${origin}/?${params}`);
    await urlHas(page, { table: null, mode: 'exam' });
    assert.equal(await page.locator(`[data-reference-table="${privateTable.id}"]`).count(), 0, 'A direct table URL must respect exam policy.');
  }
  const key = `tutor:mock:v1:${encodeURIComponent(localized.slug)}:${encodeURIComponent(exam.id)}`;
  const beforeStudy = await page.evaluate(key => localStorage.getItem(key), key);
  assert(beforeStudy);
  const use = question.referenceTables.find(use => use.highlights?.length);
  params.set('mode', 'study'); params.set('table', use.tableId);
  await page.goto(`${origin}/?${params}`);
  await grid(page, use.tableId).waitFor();
  assert.deepEqual(await actualCells(grid(page, use.tableId)), cellsFor(use.tableId, question.referenceTables));
  assert.equal(await page.evaluate(key => localStorage.getItem(key), key), beforeStudy, 'Opening study tables must preserve the timed attempt.');
  assert.equal(await page.locator('[role="timer"]').count(), 0);
  await healthy(page);
  entry.examPolicy = { exam: exam.id, question: question.id, neutralTable: neutral.id, privateTable: privateTable?.id ?? null, studyTable: use.tableId };
}

async function runCase(browser, origin, source, { app, locale, reducedMotion, viewport, lessonId, tableId }) {
  const name = `${app}-${viewport.width < 600 ? 'mobile' : 'desktop'}-${locale}`;
  const en = locale === 'en';
  const localized = resolveCourseLocale(source, locale).course;
  const lesson = allLessons(localized).find(item => item.id === lessonId);
  const table = localized.referenceTables?.find(table => table.id === tableId);
  assert(lesson && table, `Missing real reference fixture ${app}/${lessonId}/${tableId}.`);
  const uses = lessonUses(lesson);
  assert(new Set(cellsFor(table.id, uses).map(cell => cell.split(':')[0])).size >= 2, 'The main fixture must include both interpolation rows.');
  const entry = { name, locale, reducedMotion, viewport, status: 'running', tables: [], errors: [] }; report.cases.push(entry);
  const context = await browser.newContext({ viewport, reducedMotion: reducedMotion ? 'reduce' : 'no-preference' });
  const page = await context.newPage(); page.setDefaultTimeout(15_000);
  page.on('pageerror', error => entry.errors.push(error.message));
  page.on('console', message => { if (message.type() === 'error') entry.errors.push(message.text()); });
  try {
    const params = new URLSearchParams({ lang: locale, item: lesson.id, table: table.id, probe: 'reference-tables' });
    await page.goto(`${origin}/?${params}`);
    await urlHas(page, { item: lesson.id, table: table.id, lang: locale });
    await inspectSheet(page, table, uses, en, `reference-tables-${name}.png`, entry);
    await page.keyboard.press('Escape'); await sheet(page).waitFor({ state: 'hidden' });
    await urlHas(page, { table: null, item: lesson.id });
    await page.waitForFunction(() => document.activeElement?.hasAttribute('data-reference-tables-trigger'));
    await page.locator('[data-reference-tables-trigger]').press('Enter'); await sheet(page).waitFor();
    if (new URL(page.url()).searchParams.get('table') !== table.id) await chooseTable(page, table, en);
    const alternate = localized.referenceTables.find(candidate => candidate.id !== table.id && candidate.presentation === 'sheet'); assert(alternate);
    await chooseTable(page, alternate, en);
    await page.goBack(); await urlHas(page, { table: table.id }); await grid(page, table.id).waitFor();
    assert.deepEqual(await actualCells(grid(page, table.id)), cellsFor(table.id, uses));
    await page.goForward(); await urlHas(page, { table: alternate.id }); await grid(page, alternate.id).waitFor();
    await page.reload(); await grid(page, alternate.id).waitFor(); await urlHas(page, { table: alternate.id, item: lesson.id });
    await chooseTable(page, table, en); await page.keyboard.press('Escape'); await sheet(page).waitFor({ state: 'hidden' });
    await page.waitForFunction(() => document.activeElement?.hasAttribute('data-reference-tables-trigger'));
    await inlineConstants(page, origin, localized, en, entry);
    await scopedStepTable(page, origin, localized, en, entry);
    await checkExamPolicy(page, origin, localized, en, entry);
    assert.deepEqual(entry.errors, []);
    entry.status = 'passed'; console.log(`Reference-table browser check passed: ${name}, ${reducedMotion ? 'reduced' : 'normal'} motion.`);
  } catch (error) {
    entry.status = 'failed'; entry.failure = error.stack ?? String(error);
    await page.screenshot({ path: resolve(artifactDirectory, `reference-tables-failure-${name}.png`), fullPage: false, animations: 'disabled' }).catch(() => {});
    throw error;
  } finally { await context.close(); }
}

let browser;
try {
  for (const course of [heat, termo]) assert.deepEqual(checkReferenceTables(course), [], `${course.slug}: source table definitions and references must validate.`);
  const origins = { 'heat-transfer': await serve('heat-transfer'), termo: await serve('termo') };
  browser = await chromium.launch({ executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE || undefined, args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  report.browser = browser.version();
  for (const options of [
    { app: 'heat-transfer', locale: 'en', reducedMotion: false, viewport: { width: 1280, height: 900 }, lessonId: 'ht-2025-e2-q2', tableId: 'ht-water-saturated' },
    { app: 'heat-transfer', locale: 'id', reducedMotion: true, viewport: { width: 390, height: 844 }, lessonId: 'ht-2025-e2-q2', tableId: 'ht-water-saturated' },
    { app: 'termo', locale: 'id', reducedMotion: true, viewport: { width: 1280, height: 900 }, lessonId: 'termo-m03-material', tableId: 'termo-moran-a4' },
    { app: 'termo', locale: 'en', reducedMotion: false, viewport: { width: 390, height: 844 }, lessonId: 'termo-m03-material', tableId: 'termo-moran-a4' },
  ]) await runCase(browser, origins[options.app], options.app === 'termo' ? termo : heat, options);
} catch (error) { report.failure = error.stack ?? String(error); throw error; }
finally {
  report.finishedAt = new Date().toISOString();
  await writeFile(resolve(artifactDirectory, 'reference-tables-report.json'), JSON.stringify(report, null, 2) + '\n');
  await browser?.close();
  for (const server of servers) if (server.listening) await new Promise(done => server.close(done));
}
