import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { resolve, extname, sep } from 'node:path';
import { chromium } from 'playwright';

const storageKey = 'tutor:catalog:filters:v1';
const defaults = { program: 'all', semester: 'all', course: 'all', content: 'all', search: '' };
const selected = { program: '131', semester: '5', course: 'MS3105', content: 'problems', search: 'MS3105' };
const manifest = JSON.parse(await readFile('apps/catalog/src/generated/catalog.json', 'utf8'));
const ipe = manifest.courses.find(course => course.code === 'MS3105');
assert(ipe, 'The catalog smoke requires the published IPE course.');
const root = resolve('apps/catalog/dist');
await readFile(resolve(root, 'index.html'));
const mime = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.woff2': 'font/woff2', '.json': 'application/json' };
const errors = [];
const server = createServer(async (request, response) => {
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

async function createPage(browser, name, options = {}) {
  const context = await browser.newContext({ viewport: { width: 1280, height: 900 }, ...options });
  const page = await context.newPage();
  page.setDefaultTimeout(12_000);
  page.on('pageerror', error => errors.push(`${name}: ${error.message}`));
  page.on('console', message => { if (message.type() === 'error') errors.push(`${name}: ${message.text()}`); });
  return page;
}

async function choose(page, label, option) {
  await page.getByRole('combobox', { name: label, exact: true }).click();
  await page.getByRole('option', { name: option, exact: true }).click();
  await page.getByRole('listbox').waitFor({ state: 'hidden' });
}

async function resultCount(page, count) {
  await page.waitForFunction(expected => document.querySelectorAll('a.catalog-course').length === expected, count);
}

async function storedFilters(page, filters) {
  await page.waitForFunction(({ key, expected }) => {
    try {
      const saved = JSON.parse(localStorage.getItem(key));
      return saved.version === 1 && Object.entries(expected).every(([field, value]) => saved.filters?.[field] === value);
    } catch { return false; }
  }, { key: storageKey, expected: filters });
}

async function selectedControls(page, locale, search = selected.search) {
  const labels = locale === 'id'
    ? { program: 'Program studi', name: 'Teknik Mesin', course: 'Mata kuliah', content: 'Jenis isi', contentValue: 'Pembahasan soal' }
    : { program: 'Study program', name: 'Mechanical Engineering', course: 'Course', content: 'Content type', contentValue: 'Worked solutions' };
  await page.getByRole('heading', { name: ipe.locales[locale].title, exact: true }).waitFor();
  for (const [label, text] of [[labels.program, labels.name], ['Semester', 'Semester 5'], [labels.course, `MS3105 · ${ipe.locales[locale].title}`], [labels.content, labels.contentValue]]) {
    assert.equal((await page.getByRole('combobox', { name: label, exact: true }).textContent()).trim(), text);
  }
  assert.equal(await page.locator('#course-search').inputValue(), search);
  await resultCount(page, 1);
  assert.equal(new URL(await page.locator('a.catalog-course').getAttribute('href')).origin, ipe.url);
}

async function noOverflow(page) {
  assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), 'The catalog must fit the viewport.');
}

let browser;
try {
  await new Promise((done, fail) => {
    server.once('error', fail);
    server.listen(0, '127.0.0.1', done);
  });
  const origin = 'http://127.0.0.1:' + server.address().port;
  browser = await chromium.launch({ executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE || undefined });
  const page = await createPage(browser, 'persistence');
  await page.goto(origin + '/?lang=id');
  await resultCount(page, manifest.courses.length);
  await choose(page, 'Program studi', 'Teknik Mesin');
  await choose(page, 'Semester', 'Semester 5');
  await choose(page, 'Mata kuliah', `MS3105 · ${ipe.locales.id.title}`);
  await choose(page, 'Jenis isi', 'Pembahasan soal');
  await page.locator('#course-search').fill(selected.search);
  await storedFilters(page, selected);
  await selectedControls(page, 'id');

  await page.reload();
  // Explicit filter links restore the linked selection without a hidden saved
  // free-text search. Search stays local and is never part of the shared URL.
  await selectedControls(page, 'id', '');
  await storedFilters(page, { ...selected, search: '' });
  await page.goto(origin + '/?lang=en');
  await selectedControls(page, 'en', '');
  await storedFilters(page, { ...selected, search: '' });
  console.log('Catalog filters: selection, combined search, reload, and English restore passed.');

  for (const width of [390, 320]) {
    await page.setViewportSize({ width, height: 844 });
    await noOverflow(page);
    const trigger = page.getByRole('combobox', { name: 'Course', exact: true });
    await trigger.click();
    const menu = page.getByRole('listbox');
    await menu.waitFor();
    const bounds = await menu.boundingBox();
    assert(bounds && bounds.x >= -1 && bounds.x + bounds.width <= width + 1, 'The course menu must remain inside the viewport.');
    const longOption = page.getByRole('option', { name: `MS3105 · ${ipe.locales.en.title}`, exact: true });
    assert(await longOption.evaluate(element => element.scrollWidth <= element.clientWidth + 1), 'Long option labels must fit their menu item.');
    await noOverflow(page);
    await page.keyboard.press('Escape');
    await menu.waitFor({ state: 'hidden' });
    await page.waitForFunction(() => document.activeElement?.id === 'catalog-course');
    await noOverflow(page);
    console.log(`Catalog filters: ${width}px menu, long label, and Escape focus passed.`);
  }

  await page.getByRole('button', { name: 'Reset filters', exact: true }).click();
  await resultCount(page, manifest.courses.length);
  await storedFilters(page, defaults);
  assert.equal(await page.locator('#course-search').inputValue(), '');
  assert.equal((await page.locator('#catalog-program').textContent()).trim(), 'All study programs');
  assert.equal((await page.locator('#catalog-semester').textContent()).trim(), 'All semesters');
  assert.equal((await page.locator('#catalog-course').textContent()).trim(), 'All courses');
  await page.reload();
  await resultCount(page, manifest.courses.length);
  await storedFilters(page, defaults);
  await page.context().close();

  const malformed = await createPage(browser, 'malformed storage');
  await malformed.addInitScript(key => localStorage.setItem(key, '{broken'), storageKey);
  await malformed.goto(origin + '/?lang=id');
  await resultCount(malformed, manifest.courses.length);
  await choose(malformed, 'Mata kuliah', `MS3105 · ${ipe.locales.id.title}`);
  await resultCount(malformed, 1);
  await storedFilters(malformed, { ...defaults, course: 'MS3105' });
  await malformed.context().close();

  const denied = await createPage(browser, 'denied storage');
  await denied.addInitScript(() => {
    Object.defineProperty(window, 'localStorage', {
      configurable: true,
      get() { throw new DOMException('Storage disabled for this test', 'SecurityError'); },
    });
  });
  await denied.goto(origin + '/?lang=id');
  await resultCount(denied, manifest.courses.length);
  await choose(denied, 'Program studi', 'Teknik Mesin');
  await choose(denied, 'Semester', 'Semester 5');
  await choose(denied, 'Mata kuliah', `MS3105 · ${ipe.locales.id.title}`);
  await denied.locator('#course-search').fill('MS3105');
  await resultCount(denied, 1);
  await denied.getByRole('button', { name: 'Atur ulang', exact: true }).click();
  await resultCount(denied, manifest.courses.length);
  await denied.context().close();
  console.log('Catalog filters: saved reset, malformed storage, and denied storage passed.');
  assert.deepEqual(errors, [], 'Catalog interactions must not emit browser errors.');
} finally {
  await browser?.close();
  if (server.listening) await new Promise(done => server.close(done));
}
