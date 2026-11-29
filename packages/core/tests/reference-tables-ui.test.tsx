import assert from 'node:assert/strict';
import test from 'node:test';
import { MessageChannel as NodeMessageChannel } from 'node:worker_threads';
import { JSDOM } from 'jsdom';
import { referenceTableCourse } from './fixtures/reference-tables';

test('reference panels preserve URL history, exact cells, source links and timed-exam access in both languages', async t => {
  const dom = new JSDOM('<!doctype html><html><body><div id="app"></div></body></html>', { url: 'https://tutor.example/?lang=en&campaign=keep#lesson-note', pretendToBeVisual: true });
  const browser = dom.window;
  const channels = new Set<NodeMessageChannel>();
  class TestMessageChannel extends NodeMessageChannel { constructor() { super(); channels.add(this); } }
  Object.defineProperty(globalThis, 'MessageChannel', { value: TestMessageChannel, configurable: true });
  const timers = new Set<ReturnType<typeof setTimeout>>();
  const originalTimeout = globalThis.setTimeout;
  const originalInterval = globalThis.setInterval;
  globalThis.setTimeout = ((...args: Parameters<typeof setTimeout>) => { const timer = originalTimeout(...args); timers.add(timer); return timer; }) as typeof setTimeout;
  globalThis.setInterval = ((...args: Parameters<typeof setInterval>) => { const timer = originalInterval(...args); timers.add(timer); return timer; }) as typeof setInterval;
  t.after(() => {
    dom.window.close();
    for (const timer of timers) { clearTimeout(timer); clearInterval(timer); }
    for (const channel of channels) { channel.port1.close(); channel.port2.close(); }
    globalThis.setTimeout = originalTimeout; globalThis.setInterval = originalInterval;
  });
  for (const name of ['window', 'document', 'navigator', 'localStorage', 'Node', 'NodeFilter', 'Document', 'DocumentFragment', 'Element', 'ShadowRoot', 'MutationObserver', 'Event', 'EventTarget', 'CustomEvent', 'KeyboardEvent', 'MouseEvent', 'PointerEvent', 'DOMRect', 'getComputedStyle', 'requestAnimationFrame', 'cancelAnimationFrame', ...Object.getOwnPropertyNames(browser).filter(name => /^(HTML|SVG).*Element$/.test(name))]) {
    const value = name === 'window' ? browser : browser[name as keyof typeof browser];
    Object.defineProperty(globalThis, name, { value: typeof value === 'function' && ['getComputedStyle', 'requestAnimationFrame', 'cancelAnimationFrame'].includes(name) ? value.bind(browser) : value, configurable: true, writable: true });
  }
  Object.assign(globalThis, { IS_REACT_ACT_ENVIRONMENT: true, ResizeObserver: class { observe() {} unobserve() {} disconnect() {} }, CSS: { escape: (value: string) => value.replace(/[^a-zA-Z0-9_-]/g, '\\$&') } });
  Object.assign(browser.Element.prototype, { getAnimations: () => [], scrollIntoView() {}, scrollTo() {}, checkVisibility() { return true; }, getClientRects: () => [new browser.DOMRect(0, 0, 600, 40)] });
  browser.matchMedia = () => ({ matches: true, addEventListener() {}, removeEventListener() {}, addListener() {}, removeListener() {} }) as unknown as MediaQueryList;
  let scrollCalls = 0;
  browser.scrollTo = () => { scrollCalls++; };
  const React = await import('react');
  const { createRoot } = await import('react-dom/client');
  const { MotionProvider } = await import('@tutor/ui');
  const { LanguageProvider, useLanguage } = await import('../src/i18n/language-provider');
  const { resolveCourseLocale } = await import('../src/i18n/course-localization');
  const { ReferenceTablesProvider, ReferenceTablesButton, ReferenceTableUses } = await import('../src/content/reference-tables');
  const { TutorApp } = await import('../src/app/tutor-app');
  const { mockStorageKey, finishMockAttempt } = await import('../src/mock/mock-attempt');
  const source = referenceTableCourse();
  function Content({ restricted = false }: { restricted?: boolean }) {
    const { locale } = useLanguage();
    const localized = resolveCourseLocale(source, locale).course;
    const uses = localized.modules[0].items[0].referenceTables;
    return <ReferenceTablesProvider tables={localized.referenceTables!} uses={uses} restricted={restricted} scopeKey="lesson">
      <ReferenceTablesButton /><ReferenceTableUses uses={uses} />
    </ReferenceTablesProvider>;
  }
  const host = browser.document.getElementById('app')!;
  let root = createRoot(host);
  const pause = () => new Promise(resolve => setTimeout(resolve, 25));
  const render = async (restricted = false) => { await React.act(async () => { root.render(<MotionProvider><LanguageProvider><Content restricted={restricted} /></LanguageProvider></MotionProvider>); await pause(); }); };
  const sheet = () => browser.document.querySelector<HTMLElement>('[data-reference-sheet]');
  const button = (name: string) => {
    const found = [...browser.document.querySelectorAll<HTMLButtonElement>('button')].find(element => element.textContent?.trim() === name || element.getAttribute('aria-label') === name);
    assert(found, `Missing button ${name}`); return found;
  };
  const click = async (element: HTMLElement) => { await React.act(async () => { element.focus(); element.click(); await pause(); }); };
  const key = async (element: Element | Document, key: string) => { await React.act(async () => { element.dispatchEvent(new browser.KeyboardEvent('keydown', { key, bubbles: true, cancelable: true })); await pause(); }); };
  const tableParam = () => new URL(browser.location.href).searchParams.get('table');
  const setUrl = async (search: string) => { await React.act(async () => { browser.history.replaceState(browser.history.state, '', search); browser.dispatchEvent(new browser.PopStateEvent('popstate')); await pause(); }); };
  const traverse = async (direction: 'back' | 'forward') => { await React.act(async () => { await new Promise<void>(resolve => { browser.addEventListener('popstate', () => resolve(), { once: true }); browser.history[direction](); }); await pause(); }); };
  const cells = () => [...(sheet()?.querySelectorAll('[data-reference-highlight="true"]') ?? [])].map(cell => `${cell.closest('[data-reference-row]')?.getAttribute('data-reference-row')}:${cell.getAttribute('data-reference-column')}`).sort();
  const brackets = ['t300:conductivity', 't300:viscosity', 't350:conductivity', 't350:viscosity'];
  const choose = async (title: string) => {
    const select = sheet()?.querySelector('[role="combobox"]'); assert(select);
    await key(select, 'ArrowDown');
    const option = [...browser.document.querySelectorAll<HTMLElement>('[role="option"]')].find(element => element.textContent?.trim() === title);
    assert(option, `Missing option ${title}`);
    await React.act(async () => { option.focus(); }); await key(option, 'Enter');
  };
  try {
    await render();
    assert.equal(sheet(), null);
    assert.equal(host.querySelector('[data-reference-table="constants"]'), null, 'Small constants begin collapsed.');
    await click(button('Practice constants'));
    assert(host.querySelector('[data-reference-table="constants"]'));
    assert.equal(host.querySelectorAll('[data-reference-table="constants"] [data-reference-highlight="true"]').length, 1);
    await click(button('Practice constants'));
    const history = browser.history.length;
    await click(button('Open reference tables'));
    assert.equal(tableParam(), 'fluid-properties');
    assert.equal(browser.history.length, history + 1);
    assert.equal(new URL(browser.location.href).searchParams.get('campaign'), 'keep');
    assert.equal(browser.location.hash, '#lesson-note');
    assert.deepEqual(cells(), brackets);
    const sourceLink = sheet()!.querySelector<HTMLAnchorElement>('[data-reference-sources] a');
    assert.equal(sourceLink?.href, 'https://example.com/reference-fixture.pdf');
    assert.equal(sourceLink?.textContent, 'Fixture property source');
    assert.match(sheet()!.textContent!, /pp\. 2, 3/);
    assert.match(sheet()!.textContent!, /Synthetic UI-test data/);
    assert.equal(sheet()!.querySelector('.katex-error, [data-math-error]'), null);
    await choose('Practice constants');
    assert.equal(tableParam(), 'constants');
    assert.deepEqual(cells(), ['gravity:value']);
    await traverse('back'); assert.equal(tableParam(), 'fluid-properties'); assert.deepEqual(cells(), brackets);
    await traverse('forward'); assert.equal(tableParam(), 'constants');
    await React.act(async () => { root.unmount(); }); root = createRoot(host); await render();
    assert.equal(tableParam(), 'constants'); assert(sheet()?.querySelector('[data-reference-table="constants"]'));
    await key(browser.document, 'Escape');
    assert.equal(sheet(), null); assert.equal(tableParam(), null);
    assert.equal(browser.document.activeElement?.hasAttribute('data-reference-tables-trigger'), true);
    const beforeNormalize = browser.history.length;
    for (const bad of ['missing', 'fluid-properties&table=constants', 'fluid-properties&table=fluid-properties', '%E0%A4%A']) {
      await setUrl(`?lang=en&campaign=keep&table=${bad}`);
      assert.equal(sheet(), null); assert.equal(tableParam(), null);
      assert.equal(browser.history.length, beforeNormalize);
      assert.equal(new URL(browser.location.href).searchParams.get('campaign'), 'keep');
    }
    await setUrl('?lang=id&table=fluid-properties');
    assert(sheet()!.textContent?.includes('Tabel acuan'));
    assert(sheet()!.textContent?.includes('Data sifat latihan'));
    assert.deepEqual(cells(), brackets);
    await setUrl('?lang=en&table=solution-data');
    assert(sheet()!.textContent?.includes('PRIVATE_TABLE_VALUE'));
    await render(true);
    assert.equal(tableParam(), null);
    assert(!browser.document.body.textContent?.includes('PRIVATE_TABLE_VALUE'));
    await setUrl('?lang=en&table=fluid-properties');
    assert(sheet()); assert.deepEqual(cells(), []);
    assert.equal(browser.document.querySelector('[data-reference-uses]'), null);
    assert.equal(scrollCalls, 0, 'Reference panel selection should not scroll the lesson.');

    // Exercise TutorApp's actual policy with a timed session, not only the provider flag.
    await React.act(async () => { root.unmount(); }); root = createRoot(host);
    await setUrl('?lang=en&item=problem');
    await React.act(async () => { root.render(<TutorApp course={source} />); await pause(); });
    await click(button('View table: Practice property data'));
    assert(sheet()!.textContent?.includes('Read the two rows.'));
    await setUrl('?lang=id&item=problem&table=fluid-properties');
    assert(sheet()!.textContent?.includes('Interpolasi pada'), 'A scoped table caption must follow URL language changes.');
    assert(!sheet()!.textContent?.includes('Read the two rows.'), 'A requested step must not retain text from the previous locale.');
    assert.deepEqual(cells(), brackets);
    await setUrl('?lang=en&mock=up1&mode=study&question=essay1&table=fluid-properties');
    assert.deepEqual(cells(), brackets);
    const storageKey = mockStorageKey(source.slug, 'up1');
    assert.equal(browser.localStorage.getItem(storageKey), null);
    await setUrl('?lang=en&mock=up1&mode=exam&question=essay1&table=fluid-properties');
    assert(sheet()); assert.deepEqual(cells(), []);
    await setUrl('?lang=en&mock=up1&mode=exam&question=essay1&table=solution-data');
    assert.equal(tableParam(), null); assert(!browser.document.body.textContent?.includes('PRIVATE_TABLE_VALUE'));
    await click(button('Start exam'));
    assert(browser.localStorage.getItem(storageKey));
    await click(button('Open reference tables')); assert.deepEqual(cells(), []);
    await setUrl('?lang=en&item=worked&mock=up1&mode=exam&question=essay1&table=fluid-properties');
    assert(host.textContent?.includes('Choose how to open solutions'));
    assert.deepEqual(cells(), []); assert(!browser.document.body.textContent?.includes('PRIVATE_FINAL'));
    const finished = finishMockAttempt(JSON.parse(browser.localStorage.getItem(storageKey)!));
    browser.localStorage.setItem(storageKey, JSON.stringify(finished));
    await React.act(async () => { browser.dispatchEvent(new browser.StorageEvent('storage', { key: storageKey, newValue: JSON.stringify(finished) })); await pause(); });
    assert(host.textContent?.includes('PRIVATE_FINAL'));
    assert.deepEqual(cells(), brackets);
  } finally { await React.act(async () => { root.unmount(); }); }
});
