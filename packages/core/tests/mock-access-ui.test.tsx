import assert from 'node:assert/strict';
import test from 'node:test';
import { MessageChannel as NodeMessageChannel } from 'node:worker_threads';
import { JSDOM } from 'jsdom';
import type { CourseConfig } from '../src/types/course';

test('essay and choice solution routes, study navigation and AI stay locked until completion, including retakes in another tab', async (t) => {
  const dom = new JSDOM('<!doctype html><html><head></head><body><div id="app"></div></body></html>', { url: 'https://tutor.example/?lang=en&item=worked-solution', pretendToBeVisual: true });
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
  for (const name of ['window', 'document', 'navigator', 'localStorage', 'Node', 'NodeFilter', 'Document', 'DocumentFragment', 'Element', 'ShadowRoot', 'MutationObserver', 'Event', 'EventTarget', 'CustomEvent', 'KeyboardEvent', 'MouseEvent', 'PointerEvent', 'DOMRect', 'getComputedStyle', 'requestAnimationFrame', 'cancelAnimationFrame', ...Object.getOwnPropertyNames(browser).filter((name) => /^(HTML|SVG).*Element$/.test(name))]) {
    const value = name === 'window' ? browser : browser[name as keyof typeof browser];
    Object.defineProperty(globalThis, name, { value: typeof value === 'function' && ['getComputedStyle', 'requestAnimationFrame', 'cancelAnimationFrame'].includes(name) ? value.bind(browser) : value, configurable: true, writable: true });
  }
  Object.assign(globalThis, { IS_REACT_ACT_ENVIRONMENT: true, ResizeObserver: class { observe() {} unobserve() {} disconnect() {} }, CSS: { escape: (value: string) => value.replace(/[^a-zA-Z0-9_-]/g, '\\$&') } });
  Object.assign(browser.Element.prototype, { getAnimations: () => [], scrollIntoView() {}, checkVisibility() { return true; }, getClientRects: () => [new browser.DOMRect(0, 0, 600, 40)] });
  browser.matchMedia = () => ({ matches: true, addEventListener() {}, removeEventListener() {}, addListener() {}, removeListener() {} }) as unknown as MediaQueryList;
  browser.scrollTo = () => {};
  const React = await import('react');
  const { createRoot } = await import('react-dom/client');
  const { TutorApp } = await import('../src/app/tutor-app');
  const { mockStorageKey, startMockAttempt, finishMockAttempt } = await import('../src/mock/mock-attempt');
  const { runTutorAgentTool } = await import('../src/ai/agent-runtime');
  const course: CourseConfig = {
    slug: 'test', code: 'M1', title: 'Course', subtitle: 'Test', domain: 'test.example', sourceLanguage: 'en',
    modules: [{ id: 'unit', title: 'Unit', items: [
      { id: 'public-a', slug: 'public-a', kind: 'material', title: 'Public lesson A', body: 'Study the model.' },
      { id: 'solution', slug: 'worked-solution', kind: 'problem', title: 'PRIVATE_SOLUTION_TITLE', difficulty: 'menengah', statement: 'PRIVATE_STATEMENT', steps: [], finalAnswer: 'PRIVATE_FINAL_ANSWER' },
      { id: 'public-b', slug: 'public-b', kind: 'material', title: 'Public lesson B', body: 'Study another model.' },
    ] }],
    mockExams: [{ id: 'up4', title: 'UP-4 practice', term: 'UP-4', durationMinutes: 60, description: 'Try a timed exam.', instructions: ['Use the provided formulas.'], questions: [
      { id: 'essay1', kind: 'essay', title: 'Explain', prompt: 'Explain the balance.', points: 100, solutionId: 'solution', rubric: [{ id: 'balance', label: 'Energy balance', weight: 100, fullCredit: 'Show your balance.' }] },
    ] }],
  };
  const exam = course.mockExams![0];
  const storageKey = mockStorageKey(course.slug, exam.id);
  const originalSetItem = browser.Storage.prototype.setItem;
  t.after(() => { browser.Storage.prototype.setItem = originalSetItem; });
  const host = browser.document.getElementById('app')!;
  const root = createRoot(host);
  const click = async (label: string) => {
    const control = Array.from(browser.document.querySelectorAll('button')).find((button) => button.textContent?.trim() === label);
    assert.ok(control, `Missing button: ${label}`);
    await React.act(async () => { control.click(); await new Promise((resolve) => setTimeout(resolve, 30)); });
  };
  const locked = async () => {
    assert.ok(host.textContent?.includes('Choose how to open solutions'));
    assert.ok(!host.querySelector('main')?.textContent?.includes('PRIVATE_FINAL_ANSWER'));
    assert.equal(host.querySelector('[data-ai-anchor]'), null);
    assert.equal(host.querySelector('[data-tutor-agent-scope]'), null);
    assert.deepEqual(await runTutorAgentTool('test:solution', 'snapshot', {}), []);
  };
  const externalSave = async (attempt: ReturnType<typeof startMockAttempt>) => {
    const raw = JSON.stringify(attempt);
    originalSetItem.call(browser.localStorage, storageKey, raw);
    await React.act(async () => { browser.dispatchEvent(new browser.StorageEvent('storage', { key: storageKey, newValue: raw })); });
  };
  try {
    for (const kind of ['essay', 'choice'] as const) {
      if (kind === 'choice') exam.questions = [{ id: 'choice1', kind: 'choice', prompt: 'Choose the balance.', points: 100, solutionId: 'solution', options: [{ id: 'a', label: 'First balance' }, { id: 'b', label: 'Second balance' }], correctOptionId: 'a', explanation: 'Use energy conservation.' }];
      browser.Storage.prototype.setItem = originalSetItem;
      browser.localStorage.removeItem(storageKey);
      browser.history.replaceState({}, '', '?lang=en&item=worked-solution');
      await React.act(async () => { root.render(<TutorApp key={kind} course={course} />); });
      await locked();
      assert.ok(!host.querySelector('aside')?.textContent?.includes('PRIVATE_SOLUTION_TITLE'));
      await click('Open mock exam');
      assert.equal(new URL(browser.location.href).searchParams.get('mock'), 'up4');
      await click('Start exam');
      browser.history.replaceState({}, '', `${browser.location.href}#test:solution:schematic`);
      await click('Study');
      assert.equal(browser.location.hash, '', 'Selecting a lesson must discard an anchor from the previous page.');
      assert.ok(host.querySelector('main')?.textContent?.includes('Public lesson A'));
      const pagination = host.querySelector('nav[aria-label="Page navigation"]');
      assert.ok(pagination?.textContent?.includes('Public lesson B'));
      assert.ok(!pagination?.textContent?.includes('PRIVATE_SOLUTION_TITLE'));
      await React.act(async () => { browser.dispatchEvent(new browser.KeyboardEvent('keydown', { key: 'k', ctrlKey: true, bubbles: true })); });
      const search = browser.document.querySelector('[role="dialog"]');
      assert.ok(search?.textContent?.includes('Public lesson A'));
      assert.ok(!search?.textContent?.includes('PRIVATE_SOLUTION_TITLE'));
      await React.act(async () => { (search!.querySelector('button[aria-label="Close"]') as HTMLButtonElement).click(); });
      browser.history.replaceState({}, '', '?lang=en&item=solution');
      await React.act(async () => { browser.dispatchEvent(new browser.PopStateEvent('popstate')); });
      await locked();
      const stored = JSON.parse(browser.localStorage.getItem(storageKey)!);
      await externalSave(finishMockAttempt(stored));
      assert.ok(host.querySelector('main')?.textContent?.includes('PRIVATE_FINAL_ANSWER'));
      assert.ok(host.querySelector('[data-ai-anchor]'));
      assert.ok(host.textContent?.includes('Back to mock exam results'));
      await new Promise((resolve) => setTimeout(resolve, 5));
      await externalSave(startMockAttempt(exam));
      await locked();

      // A failed final save must not strand the student after the review button opens a solution.
      await click('Open mock exam');
      browser.Storage.prototype.setItem = function (key, value) {
        if (key === storageKey) throw new Error('Storage is full');
        originalSetItem.call(this, key, value);
      };
      await click('Finish');
      await click('Submit answers');
      assert.equal(JSON.parse(browser.localStorage.getItem(storageKey)!).finishedAt, undefined);
      await click('Open worked solution');
      assert.ok(host.querySelector('main')?.textContent?.includes('PRIVATE_FINAL_ANSWER'));
      await new Promise((resolve) => setTimeout(resolve, 5));
      await externalSave(startMockAttempt(exam));
      await locked();
      const savedBeforeStudy = browser.localStorage.getItem(storageKey);
      await click('Read solution now');
      assert.equal(new URL(browser.location.href).searchParams.get('mode'), 'study');
      assert.ok(host.querySelector('main')?.textContent?.includes('PRIVATE_FINAL_ANSWER'));
      assert.ok(host.querySelector('[data-ai-anchor]'));
      assert.equal(browser.localStorage.getItem(storageKey), savedBeforeStudy);
      await click('Back to mock exam solutions');
      assert.ok(host.querySelector('[data-mock-mode=study]'));
      assert.equal(host.querySelector('[role=timer], textarea'), null);
      assert.equal(browser.localStorage.getItem(storageKey), savedBeforeStudy);
    }
  } finally { await React.act(async () => { root.unmount(); }); }
});
