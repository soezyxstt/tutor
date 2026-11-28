import assert from 'node:assert/strict';
import test from 'node:test';
import { MessageChannel as NodeMessageChannel } from 'node:worker_threads';
import { JSDOM } from 'jsdom';
import type { CourseConfig } from '../src/types/course';

test('mock exam UI saves student answers, keeps solutions hidden until submission and exposes the formula sheet', async (t) => {
  const dom = new JSDOM('<!doctype html><html><head></head><body><div id="app"></div></body></html>', { url: 'https://tutor.example/?lang=en&mock=up4', pretendToBeVisual: true });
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
  for (const name of ['window', 'document', 'navigator', 'localStorage', 'Node', 'NodeFilter', 'Element', 'ShadowRoot', 'MutationObserver', 'Event', 'EventTarget', 'CustomEvent', 'KeyboardEvent', 'MouseEvent', 'PointerEvent', 'DOMRect', 'getComputedStyle', 'requestAnimationFrame', 'cancelAnimationFrame', ...Object.getOwnPropertyNames(browser).filter((name) => /^(HTML|SVG).*Element$/.test(name))]) {
    const value = name === 'window' ? browser : browser[name as keyof typeof browser];
    Object.defineProperty(globalThis, name, { value: typeof value === 'function' && ['getComputedStyle', 'requestAnimationFrame', 'cancelAnimationFrame'].includes(name) ? value.bind(browser) : value, configurable: true, writable: true });
  }
  Object.assign(globalThis, { IS_REACT_ACT_ENVIRONMENT: true, ResizeObserver: class { observe() {} unobserve() {} disconnect() {} }, CSS: { escape: (value: string) => value.replace(/[^a-zA-Z0-9_-]/g, '\\$&') } });
  Object.assign(browser.Element.prototype, { getAnimations: () => [], scrollIntoView() {}, checkVisibility() { return true; }, getClientRects: () => [new browser.DOMRect(0, 0, 600, 40)] });
  browser.matchMedia = () => ({ matches: true, addEventListener() {}, removeEventListener() {}, addListener() {}, removeListener() {} }) as unknown as MediaQueryList;
  const React = await import('react');
  const { createRoot } = await import('react-dom/client');
  const { MotionConfig } = await import('motion/react');
  const { LanguageProvider } = await import('../src/i18n/language-provider');
  const { MockExamView } = await import('../src/mock/mock-exam-view');
  const { mockStorageKey } = await import('../src/mock/mock-attempt');
  const { initializeTutorAgent, runTutorAgentTool } = await import('../src/ai/agent-runtime');
  const course: CourseConfig = { slug: 'test', code: 'M1', title: 'Course', subtitle: 'Test', domain: 'test.example', modules: [], mockExams: [{
    id: 'up4', title: 'UP-4 practice', term: 'UP-4', aliases: ['UAS'], durationMinutes: 60, description: 'Try a timed exam.', instructions: ['Use the provided formulas.'], formulaSheet: 'Allowed formula: $q=hA\\Delta T$.', questions: [
      { id: 'mc1', kind: 'choice', prompt: 'Pick the valid model.', points: 10, options: [{ id: 'a', label: 'First model' }, { id: 'b', label: 'Second model' }], correctOptionId: 'a', explanation: 'REVIEW_ONLY explanation.', hint: 'HIDDEN_HINT', solutionId: 'choice-solution' },
      { id: 'essay1', kind: 'essay', title: 'Explain', prompt: 'Explain the balance.', points: 90, solutionId: 'solution', rubric: [{ id: 'balance', label: 'Energy balance', weight: 100, fullCredit: 'REVIEW_ONLY rubric.' }] },
    ],
  }] };
  const host = browser.document.getElementById('app')!;
  let root = createRoot(host);
  let revision = 0;
  const openedSolutions: Array<{ id: string; finishedAt?: number }> = [];
  const render = async () => { await React.act(async () => { root.render(<LanguageProvider><MotionConfig reducedMotion="always"><MockExamView key={revision} course={course} examId="up4" onSelectExam={() => {}} onOpenSolution={(id, attempt) => { openedSolutions.push({ id, finishedAt: attempt.finishedAt }); }} /></MotionConfig></LanguageProvider>); }); };
  const click = async (label: string) => {
    const control = Array.from(browser.document.querySelectorAll('button')).find((button) => button.textContent?.trim() === label);
    assert.ok(control, `Missing button: ${label}`);
    await React.act(async () => { control.click(); await new Promise((resolve) => setTimeout(resolve, 30)); });
  };
  initializeTutorAgent();
  try {
    await render();
    assert.ok(host.textContent?.includes('UP-4 / UAS'));
    await click('Start exam');
    assert.ok(host.querySelector('[role="timer"]'));
    assert.ok(!host.textContent?.includes('REVIEW_ONLY'));
    assert.ok(!host.textContent?.includes('HIDDEN_HINT'));
    assert.ok(!host.textContent?.includes('Open worked solution'));
    const storageKey = mockStorageKey(course.slug, 'up4');
    const started = JSON.parse(browser.localStorage.getItem(storageKey)!);
    await React.act(async () => { (host.querySelector('input[value="a"]') as HTMLInputElement).click(); });
    assert.equal(JSON.parse(browser.localStorage.getItem(storageKey)!).answers.mc1, 'a');
    await click('Flag question');
    assert.deepEqual(JSON.parse(browser.localStorage.getItem(storageKey)!).flagged, ['mc1']);
    await click('Formula sheet');
    assert.ok(host.textContent?.includes('Allowed formula'));
    assert.equal(host.querySelector('.katex-error'), null);
    assert.deepEqual(await runTutorAgentTool('test:any-lesson', 'snapshot', {}), [], 'The AI bridge cannot see or submit the student’s mock-exam controls.');
    revision++;
    await render();
    assert.equal((host.querySelector('input[value="a"]') as HTMLInputElement).checked, true);
    assert.equal(JSON.parse(browser.localStorage.getItem(storageKey)!).deadlineAt, started.deadlineAt);
    await click('Finish');
    assert.ok(browser.document.querySelector('[role="dialog"]')?.textContent?.includes('1 questions are still unanswered'));
    assert.ok(!host.textContent?.includes('REVIEW_ONLY'));
    await click('Submit answers');
    assert.ok(host.textContent?.includes('REVIEW_ONLY explanation.'));
    assert.ok(host.textContent?.includes('Essays have not been graded'));
    assert.equal((host.querySelector('fieldset') as HTMLFieldSetElement).disabled, true);
    assert.equal(JSON.parse(browser.localStorage.getItem(storageKey)!).finishReason, 'submitted');
    await click('Open worked solution');
    assert.equal(openedSolutions[0].id, 'choice-solution');
    assert.equal(typeof openedSolutions[0].finishedAt, 'number');
    course.mockExams![0] = { ...course.mockExams![0], revision: 2, durationMinutes: 90, questions: course.mockExams![0].questions.map((question) => question.kind === 'choice' ? { ...question, solutionId: undefined } : question) };
    await render();
    assert.ok(!host.textContent?.includes('REVIEW_ONLY explanation.'));
    assert.ok(host.textContent?.includes('Before you start'), 'A changed exam revision must not reuse a mounted attempt.');
    await click('Start exam');
    const revised = JSON.parse(browser.localStorage.getItem(storageKey)!);
    assert.equal(revised.deadlineAt - revised.startedAt, 90 * 60_000);
    assert.deepEqual(revised.answers, {});
    await click('Finish');
    await click('Submit answers');
    assert.ok(host.textContent?.includes('REVIEW_ONLY explanation.'));
    assert.ok(!host.textContent?.includes('Open worked solution'), 'Unlinked choice questions keep their short review without a broken solution button.');
  } finally { await React.act(async () => { root.unmount(); }); }
});
