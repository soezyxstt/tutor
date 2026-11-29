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
      { id: 'mc1', kind: 'choice', prompt: 'Pick the valid model.', points: 10, options: [{ id: 'a', label: 'First model', feedback: 'REVIEW_ONLY correct model reason.' }, { id: 'b', label: 'Second model', feedback: 'REVIEW_ONLY missing physical mechanism.' }], correctOptionId: 'a', explanation: 'REVIEW_ONLY explanation.', hint: 'HIDDEN_HINT', solutionSimulation: { id: 'review-diagram', type: 'test-diagram', title: 'REVIEW_ONLY diagram', caption: 'Incident flux $G$ balances $J$ at equilibrium.', params: [], playback: false }, solutionId: 'choice-solution' },
      { id: 'essay1', kind: 'essay', title: 'Explain', prompt: 'Explain the balance.', points: 90, solutionId: 'solution', rubric: [{ id: 'balance', label: 'Energy balance', weight: 100, fullCredit: 'REVIEW_ONLY rubric.' }] },
    ],
  }] };
  const host = browser.document.getElementById('app')!;
  let root = createRoot(host);
  let revision = 0;
  const openedSolutions: Array<{ id: string; finishedAt?: number }> = [];
  function Harness() {
    const [mode, setMode] = React.useState<'exam' | 'study' | null>(null);
    const [questionId, setQuestionId] = React.useState<string | null>(null);
    return <MockExamView course={course} examId="up4" mode={mode} questionId={questionId} onModeChange={setMode} onQuestionChange={setQuestionId} onSelectExam={() => {}} onOpenSolution={(id, attempt) => { openedSolutions.push({ id, finishedAt: attempt?.finishedAt }); }} />;
  }
  const render = async () => { await React.act(async () => { root.render(<LanguageProvider><MotionConfig reducedMotion="always"><Harness key={revision} /></MotionConfig></LanguageProvider>); }); };
  const click = async (label: string) => {
    const control = Array.from(browser.document.querySelectorAll('button')).find((button) => button.textContent?.trim() === label);
    assert.ok(control, `Missing button: ${label}`);
    await React.act(async () => { control.click(); await new Promise((resolve) => setTimeout(resolve, 30)); });
  };
  initializeTutorAgent();
  try {
    await render();
    assert.ok(host.textContent?.includes('UP-4 / UAS'));
    const storageKey = mockStorageKey(course.slug, 'up4');
    await click('Read solutions without answering');
    assert.ok(host.textContent?.includes('Study mode'));
    assert.ok(host.textContent?.includes('REVIEW_ONLY explanation.'));
    assert.ok(host.textContent?.includes('REVIEW_ONLY correct model reason.'));
    assert.ok(host.textContent?.includes('REVIEW_ONLY missing physical mechanism.'));
    assert.ok(host.textContent?.includes('REVIEW_ONLY diagram'));
    const diagram = host.querySelector('[data-simulation-id="review-diagram"]')!;
    assert.equal(diagram.querySelectorAll('.katex').length, 2, 'Diagram captions render inline math.');
    assert.ok(!diagram.textContent?.includes('$G$'), 'Diagram captions must not expose raw math delimiters.');
    assert.equal(host.querySelector('input[type=radio], textarea, [role=timer]'), null);
    assert.equal(browser.localStorage.getItem(storageKey), null);
    assert.ok(!host.textContent?.includes('You did not answer'));
    await click('Next');
    assert.ok(host.textContent?.includes('REVIEW_ONLY rubric.'));
    assert.equal(host.querySelector('input[type=checkbox], textarea'), null);
    await click('Open worked solution');
    assert.deepEqual(openedSolutions.pop(), { id: 'solution', finishedAt: undefined });
    await click('Take exam');
    await click('Start exam');
    assert.ok(host.querySelector('[role="timer"]'));
    assert.ok(!host.textContent?.includes('REVIEW_ONLY'));
    assert.ok(!host.textContent?.includes('HIDDEN_HINT'));
    assert.ok(!host.textContent?.includes('Open worked solution'));
    const started = JSON.parse(browser.localStorage.getItem(storageKey)!);
    await React.act(async () => { (host.querySelector('input[value="a"]') as HTMLInputElement).click(); });
    assert.equal(JSON.parse(browser.localStorage.getItem(storageKey)!).answers.mc1, 'a');
    await click('Flag question');
    assert.deepEqual(JSON.parse(browser.localStorage.getItem(storageKey)!).flagged, ['mc1']);
    const originalSetItem = browser.Storage.prototype.setItem;
    browser.Storage.prototype.setItem = function (key, value) { if (key === storageKey) throw new Error('Quota exceeded'); originalSetItem.call(this, key, value); };
    t.after(() => { browser.Storage.prototype.setItem = originalSetItem; });
    await React.act(async () => { (host.querySelector('input[value=b]') as HTMLInputElement).click(); });
    const beforeStudy = browser.localStorage.getItem(storageKey);
    await click('Read solutions without answering');
    assert.ok(host.textContent?.includes('Your exam attempt is still running'));
    assert.equal(browser.localStorage.getItem(storageKey), beforeStudy);
    assert.equal(host.querySelector('[role=timer]'), null);
    await click('Next');
    assert.equal(browser.localStorage.getItem(storageKey), beforeStudy, 'Reading other solutions cannot change the saved exam position or answers.');
    await click('Resume exam');
    await click('Previous');
    assert.equal(JSON.parse(browser.localStorage.getItem(storageKey)!).deadlineAt, started.deadlineAt);
    assert.equal((host.querySelector('input[value=b]') as HTMLInputElement).checked, true, 'Unsaved in-memory answers survive mode changes.');
    browser.Storage.prototype.setItem = originalSetItem;
    await React.act(async () => { (host.querySelector('input[value=a]') as HTMLInputElement).click(); });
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
