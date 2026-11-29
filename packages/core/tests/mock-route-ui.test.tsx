import assert from 'node:assert/strict';
import test from 'node:test';
import { MessageChannel as NodeMessageChannel } from 'node:worker_threads';
import { JSDOM } from 'jsdom';
import type { CourseConfig } from '../src/types/course';

test('TutorApp preserves mock mode/question through solutions, history, reload and exam start without writing study attempts', async (t) => {
  const dom = new JSDOM('<!doctype html><html><head></head><body><div id="app"></div></body></html>', { url: 'https://tutor.example/?lang=en&mock=up1&mode=study&question=q2&campaign=keep', pretendToBeVisual: true });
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
  const { mockStorageKey } = await import('../src/mock/mock-attempt');
  const course: CourseConfig = {
    slug: 'mock-route-test', code: 'MS3103', title: 'Course', subtitle: 'Test', domain: 'test.example', sourceLanguage: 'en',
    modules: [{ id: 'unit', title: 'Unit', items: [
      { id: 'lesson', slug: 'public-lesson', kind: 'material', title: 'Public lesson', body: 'Heat flows down the temperature gradient.' },
      { id: 's1', slug: 'solution-one', kind: 'problem', title: 'First solution', difficulty: 'dasar', statement: 'First prompt', steps: [], finalAnswer: 'FIRST_FULL_SOLUTION' },
      { id: 's2', slug: 'solution-two', kind: 'problem', title: 'Second solution', difficulty: 'dasar', statement: 'Second prompt', steps: [], finalAnswer: 'SECOND_FULL_SOLUTION' },
    ] }],
    mockExams: [{ id: 'up1', title: 'UP-1 practice', term: 'UP-1', durationMinutes: 60, description: 'Try the exam.', instructions: ['Show your work.'], questions: [
      { id: 'q1', kind: 'choice', prompt: 'FIRST_QUESTION', points: 20, solutionId: 's1', correctOptionId: 'a', options: [{ id: 'a', label: 'First choice' }, { id: 'b', label: 'Second choice' }], explanation: 'FIRST_REVIEW' },
      { id: 'q2', kind: 'essay', title: 'Second', prompt: 'SECOND_QUESTION', points: 40, solutionId: 's2', rubric: [{ id: 'r2', label: 'Balance', weight: 100, fullCredit: 'Write the balance.' }] },
      { id: 'q3', kind: 'essay', title: 'Third', prompt: 'THIRD_QUESTION', points: 40, solutionId: 's1', rubric: [{ id: 'r3', label: 'Balance', weight: 100, fullCredit: 'Write the balance.' }] },
    ] }],
  };
  const host = browser.document.getElementById('app')!;
  let root = createRoot(host);
  const storageKey = mockStorageKey(course.slug, 'up1');
  const params = () => new URL(browser.location.href).searchParams;
  const render = async () => { await React.act(async () => { root.render(<TutorApp course={course} />); }); };
  const click = async (label: string) => {
    const button = [...host.querySelectorAll('button')].find((entry) => entry.textContent?.trim() === label);
    assert.ok(button, `Missing button: ${label}`);
    await React.act(async () => { button.click(); await new Promise((resolve) => setTimeout(resolve, 35)); });
  };
  const traverse = async (direction: 'back' | 'forward') => {
    await React.act(async () => {
      await new Promise<void>((resolve) => { browser.addEventListener('popstate', () => resolve(), { once: true }); browser.history[direction](); });
      await new Promise((resolve) => setTimeout(resolve, 35));
    });
  };
  const reload = async () => {
    await React.act(async () => { root.unmount(); });
    root = createRoot(host);
    await render();
  };
  try {
    await render();
    assert.ok(host.textContent?.includes('SECOND_QUESTION'));
    assert.equal(host.querySelector('textarea, input[type=radio], [role=timer]'), null);
    assert.equal(browser.localStorage.getItem(storageKey), null);
    const historyLength = browser.history.length;
    await click('Next');
    assert.equal(params().get('question'), 'q3');
    assert.equal(browser.history.length, historyLength, 'Question navigation replaces its position instead of filling history.');
    await click('Open worked solution');
    assert.equal(params().get('item'), 'solution-one');
    assert.equal(params().get('question'), 'q3', 'Questions sharing a solution keep their own return position.');
    await click('Back to mock exam solutions');
    assert.equal(params().get('question'), 'q3');
    await click('Previous');
    await click('Open worked solution');
    assert.equal(params().get('item'), 'solution-two');
    assert.equal(params().get('mock'), 'up1');
    assert.equal(params().get('mode'), 'study');
    assert.equal(params().get('question'), 'q2');
    assert.ok(host.textContent?.includes('SECOND_FULL_SOLUTION'));
    assert.equal(params().get('campaign'), 'keep');
    await traverse('back');
    assert.ok(host.querySelector('[data-mock-mode=study]'));
    assert.equal(params().get('question'), 'q2');
    await traverse('forward');
    assert.ok(host.textContent?.includes('SECOND_FULL_SOLUTION'));
    await reload();
    assert.ok(host.textContent?.includes('SECOND_FULL_SOLUTION'));
    assert.equal(browser.localStorage.getItem(storageKey), null);
    await click('Back to mock exam solutions');
    assert.ok(host.textContent?.includes('SECOND_QUESTION'));
    await click('Take exam');
    await click('Start exam');
    assert.equal(params().get('mode'), 'exam');
    assert.equal(params().get('question'), 'q1', 'A new attempt starts at question one even after studying another question.');
    assert.ok(host.querySelector('[role=timer]'));
    await React.act(async () => { (host.querySelector('input[value=b]') as HTMLInputElement).click(); });
    await click('Next');
    const beforeStudy = browser.localStorage.getItem(storageKey)!;
    const attempt = JSON.parse(beforeStudy);
    assert.equal(attempt.answers.q1, 'b');
    assert.equal(attempt.currentQuestionId, 'q2');
    await click('Read solutions without answering');
    await click('Next');
    assert.equal(params().get('question'), 'q3');
    assert.equal(browser.localStorage.getItem(storageKey), beforeStudy);
    await click('Resume exam');
    assert.ok(host.textContent?.includes('THIRD_QUESTION'));
    assert.ok(host.querySelector('[role=timer]'));
    assert.equal(JSON.parse(browser.localStorage.getItem(storageKey)!).deadlineAt, attempt.deadlineAt);
    await traverse('back');
    assert.equal(params().get('mode'), 'study');
    assert.equal(params().get('question'), 'q3');
    assert.equal(browser.localStorage.getItem(storageKey), beforeStudy);
    await traverse('forward');
    await reload();
    assert.equal(params().get('question'), 'q3');
    assert.ok(host.textContent?.includes('THIRD_QUESTION'));
    assert.ok(!host.textContent?.includes('FIRST_REVIEW'));
    assert.equal(params().has('answers'), false);
    assert.equal(params().has('answer'), false);
    await React.act(async () => {
      browser.history.pushState({}, '', '?lang=en&mock=up1&mode=study&question=removed&campaign=keep');
      browser.dispatchEvent(new browser.PopStateEvent('popstate'));
    });
    assert.equal(params().get('question'), 'q1', 'An invalid question settles on the first available question.');
    assert.equal(browser.localStorage.getItem(storageKey), beforeStudy);
    await React.act(async () => {
      browser.history.pushState({}, '', '?lang=en&item=solution-two&mock=up1&mode=study&question=q1&campaign=keep');
      browser.dispatchEvent(new browser.PopStateEvent('popstate'));
    });
    assert.ok(host.textContent?.includes('Choose how to open solutions'));
    assert.equal(params().get('item'), 'solution-two');
    assert.equal(params().has('mode'), false);
    assert.equal(params().has('mock'), false);
    assert.equal(params().get('campaign'), 'keep');
  } finally { await React.act(async () => { root.unmount(); }); }
});
