import test from 'node:test';
import assert from 'node:assert/strict';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { JSDOM } from 'jsdom';
import { LanguageProvider } from '../src/i18n/language-provider';
import { localizeLesson } from '../src/i18n/course-localization';
import { ProblemView } from '../src/content/problem-view';
import type { EngineeringFormat, ProblemItem } from '../src/types/course';

const problem: ProblemItem = {
  id: 'pipe', slug: 'pipe', kind: 'problem', title: 'Flow through a horizontal pipe',
  difficulty: 'dasar', statement: 'Find the downstream pressure from the given flow.',
  known: 'Steady water flow passes through a horizontal pipe.',
  given: [String.raw`$\rho=1000\,\mathrm{kg/m^3}$`], asked: String.raw`Find $p_2$.`,
  assumptions: ['Treat the liquid as incompressible; neglect friction between the two stations.'],
  simulation: { id: 'pipe-schematic', title: 'Pipe and pressure stations', type: 'test-pipe', params: [] },
  steps: [{ id: 'energy', title: 'Apply energy conservation',
    content: String.raw`$$p_1+\frac12\rho v_1^2=p_2+\frac12\rho v_2^2$$`,
    formulaSources: [{ label: 'Course notes', url: 'https://example.com/course.pdf', pages: [6, 7], note: 'Apply the stated assumptions before reducing the energy equation.' }],
  }],
  finalAnswer: String.raw`$$p_2=p_1+\frac12\rho(v_1^2-v_2^2)$$`,
};

function render(value: ProblemItem, format: EngineeringFormat) {
  const descriptor = Object.getOwnPropertyDescriptor(globalThis, 'navigator');
  try {
    Object.defineProperty(globalThis, 'navigator', { configurable: true, value: { languages: ['en'], language: 'en' } });
    return new JSDOM(renderToStaticMarkup(createElement(LanguageProvider, null,
      createElement(ProblemView, { courseSlug: 'test', problem: value, courseAnalysisFormat: format }))));
  } finally {
    if (descriptor) Object.defineProperty(globalThis, 'navigator', descriptor);
    else Reflect.deleteProperty(globalThis, 'navigator');
  }
}

test('thermal and fluid worked solutions show their six teaching sections without claiming an exam format', () => {
  const dom = render(problem, 'thermal-fluid');
  try {
    const doc = dom.window.document;
    assert.deepEqual([...doc.querySelectorAll('h2')].map(node => node.textContent), [
      'KNOWN', 'FIND', 'SCHEMATIC', 'GIVEN DATA', 'ENGINEERING MODELS (assumptions)', 'ANALYSIS',
    ]);
    assert.match(doc.querySelector('[data-reading-section="question"]')!.textContent!, /follow the instructions on the paper/i);
    assert.equal(doc.querySelector('[data-reading-section="question"] .tutor-prose')?.textContent, problem.known);
    assert.ok(doc.querySelector('[data-reading-section="schematic"] button')?.textContent?.includes('Diagram and simulation'));
    assert.ok(doc.querySelector('[data-reading-section="given"] math'));
    assert.ok(doc.querySelector('[data-reading-section="models"]')?.textContent?.includes(problem.assumptions![0]));
    const refs = doc.querySelector('[aria-label="Formula references"]')!;
    assert.equal(refs.querySelector('button')?.getAttribute('aria-expanded'), 'false', 'Formula sources start collapsed.');
    assert.equal(refs.querySelector('a'), null, 'Closed formula references do not expose hidden links.');
    assert.ok(doc.querySelector('[data-tutor-transition] [data-problem-review]'), 'A one-step solution has its result inside that step.');
    assert.ok(doc.querySelector('[data-reading-section="analysis"]')?.contains(refs), 'References belong to the analysis step that uses the formula.');
    assert.equal(doc.querySelector('.katex-error, [data-math-error]'), null);
  } finally { dom.window.close(); }
});

test('mechanics names its free-body diagram, with explicit theory-only and per-problem format overrides', () => {
  const mechanics = render(problem, 'mechanics');
  const theory = render({ ...problem, theoryOnly: true }, 'mechanics');
  const mixed = render({ ...problem, analysisFormat: 'thermal-fluid' }, 'general');
  try {
    assert.ok(mechanics.window.document.body.textContent?.includes('Schematic and free-body diagram'));
    assert.equal(mechanics.window.document.querySelector('[data-reading-section="setup"] button[aria-expanded="false"]')?.textContent, 'Data and assumptions summary');
    assert.equal(mechanics.window.document.querySelectorAll('dt').length, 0);
    assert.equal(mechanics.window.document.querySelector('[data-reading-section="find"]'), null);
    assert.ok(!theory.window.document.body.textContent?.includes('Schematic and free-body diagram'));
    assert.equal(mixed.window.document.querySelector('h2')?.textContent, 'Problem');
  } finally { mechanics.window.close(); theory.window.close(); mixed.window.close(); }
});

test('a mathematics course keeps its solution flow even when an item requests the energy template', () => {
  const dom = render({ ...problem, analysisFormat: 'thermal-fluid' }, 'mathematics');
  try {
    const doc = dom.window.document;
    assert.deepEqual([...doc.querySelectorAll('h2')].map(node => node.textContent), ['Problem', 'Solution']);
    assert.deepEqual([...doc.querySelectorAll('[data-reading-section]')].map(node => node.getAttribute('data-reading-section')), ['question', 'analysis']);
    assert.equal(doc.querySelectorAll('dt').length, 0, 'Mathematics does not prescribe separate Known or Find blocks.');
    assert.ok(doc.querySelector('[data-reading-section="analysis"]')?.textContent?.includes('Solution notes'));
    assert.ok(doc.querySelector('[data-reading-section="analysis"]')?.textContent?.includes('Supporting visual'));
  } finally { dom.window.close(); }
});

test('translation cannot replace the engineering format or formula source URL and page numbers', () => {
  const original = { ...problem, analysisFormat: 'mechanics' as const, theoryOnly: false,
    simulation: { ...problem.simulation!, playback: false, defaultPlaying: false } };
  const translated = localizeLesson(original, {
    analysisFormat: 'general', theoryOnly: true,
    simulation: { playback: true, defaultPlaying: true },
    steps: [{ id: 'energy', formulaSources: [{ label: 'Materi kuliah', url: 'https://example.org/wrong.pdf', pages: [99], note: 'Gunakan asumsi pada model.' }] }],
  } as never).item as ProblemItem;
  assert.equal(translated.analysisFormat, 'mechanics');
  assert.equal(translated.theoryOnly, false);
  assert.equal(translated.simulation?.playback, false);
  assert.equal(translated.simulation?.defaultPlaying, false);
  assert.equal(translated.steps[0].formulaSources![0].url, original.steps[0].formulaSources![0].url);
  assert.deepEqual(translated.steps[0].formulaSources![0].pages, [6, 7]);
  assert.equal(translated.steps[0].formulaSources![0].label, 'Materi kuliah');
  assert.equal(translated.steps[0].formulaSources![0].note, 'Gunakan asumsi pada model.');
});

test('static diagrams omit playback controls while animated diagrams can start paused', () => {
  const staticDiagram = render({ ...problem, simulation: { ...problem.simulation!, playback: false } }, 'mechanics');
  const pausedDiagram = render({ ...problem, simulation: { ...problem.simulation!, playback: true, defaultPlaying: false } }, 'mechanics');
  const legacyDiagram = render(problem, 'mechanics');
  try {
    const names = (dom: JSDOM) => [...dom.window.document.querySelectorAll('figure button')].map(button => button.getAttribute('aria-label') ?? '');
    assert.ok(names(staticDiagram).some(name => name.includes('Reset simulation parameters')));
    assert.ok(!names(staticDiagram).some(name => /Play simulation|Pause simulation/.test(name)));
    assert.ok(names(pausedDiagram).some(name => name.includes('Play simulation')));
    assert.ok(names(legacyDiagram).some(name => name.includes('Pause simulation')));
  } finally { staticDiagram.window.close(); pausedDiagram.window.close(); legacyDiagram.window.close(); }
});

test('a verified exam appears once before the separate thermal solution', () => {
  const original = 'Printed statement, including every subpart.\n(b) State your answer.';
  const value: ProblemItem = { ...problem, exam: { term: 'UTS', year: 2025, number: 1 },
    sourceDetails: { original, originalStatus: 'verified', originalLanguage: 'id',
      url: 'https://example.com/paper.pdf', file: 'Paper.pdf', pages: [2, 3] },
    examFigures: [{ src: '/exam-figures/pipe.svg', alt: 'Pipe with two stations labeled in the original.', page: 2 }],
  };
  const dom = render(value, 'thermal-fluid');
  try {
    const doc = dom.window.document;
    const copy = doc.querySelector('[data-question-copy="verbatim"]')!;
    assert.equal(doc.querySelector('h2')?.textContent, 'Problem');
    assert.equal(copy.querySelector('[lang="id"]')?.textContent, original);
    assert.equal(doc.body.textContent?.split(original).length, 2);
    assert.ok(!doc.body.textContent?.includes(problem.statement));
    assert.equal(copy.querySelector('a')?.href, value.sourceDetails!.url);
    assert.equal(copy.querySelector('img')?.getAttribute('src'), '/exam-figures/pipe.svg');
    assert.match(copy.querySelector('figcaption')!.textContent!, /redrawn/);
    assert.equal(doc.querySelector('[data-reading-section="known"] .tutor-prose')?.textContent, problem.known);
    const localized = localizeLesson(value, { examFigures: [{ src: '/not-the-source.svg' }] } as never).item as ProblemItem;
    assert.equal(localized.examFigures, value.examFigures);
  } finally { dom.window.close(); }
});

test('legacy excerpts are not treated as exact wording and known papers remain linked', () => {
  const original = 'An unchecked legacy excerpt';
  const value: ProblemItem = { ...problem, exam: { term: 'UTS', year: 2025, number: 1 },
    sourceDetails: { original, url: 'https://example.com/paper.pdf', file: 'Paper.pdf', pages: [2] },
  };
  const dom = render(value, 'general');
  try {
    const copy = dom.window.document.querySelector('[data-question-copy="summary"]')!;
    assert.match(copy.textContent!, /full wording has not been verified/i);
    assert.ok(copy.textContent!.includes(value.statement));
    assert.ok(!copy.textContent!.includes(original));
    assert.match(copy.textContent!, /pages 2/);
    assert.equal(copy.querySelector('a')?.href, value.sourceDetails!.url);
  } finally { dom.window.close(); }
});


test('multi-step solutions do not expose the final result or its navigation link on the first step', () => {
  const dom = render({ ...problem, steps: [...problem.steps, { id: 'second', title: 'Second step', content: 'Continue.' }] }, 'mechanics');
  try {
    const doc = dom.window.document;
    assert.equal(doc.querySelector('[data-problem-review]'), null);
    assert.equal(doc.querySelector('a[href$=":result"]'), null);
    assert.ok(!doc.body.textContent?.includes('Final answer'));
  } finally { dom.window.close(); }
});

test('Indonesian thermal-fluid headings localize clearly while preserving engineering terms, and interactive problem simulations resolve for inline visuals', async () => {
  const { resolveProblemVisualization } = await import('../src/ai/problem-visualization');
  const staticOnly: ProblemItem = { ...problem, simulation: { ...problem.simulation!, playback: false, params: [] } };
  const interactive: ProblemItem = { ...problem, simulation: { ...problem.simulation!, playback: true, params: [] } };
  assert.equal(resolveProblemVisualization(staticOnly), undefined);
  assert.equal(resolveProblemVisualization(interactive)?.id, interactive.simulation?.id);

  const descriptor = Object.getOwnPropertyDescriptor(globalThis, 'navigator');
  try {
    Object.defineProperty(globalThis, 'navigator', { configurable: true, value: { languages: ['id'], language: 'id' } });
    const dom = new JSDOM(renderToStaticMarkup(createElement(LanguageProvider, null,
      createElement(ProblemView, { courseSlug: 'test', problem, courseAnalysisFormat: 'thermal-fluid' }))));
    try {
      assert.deepEqual([...dom.window.document.querySelectorAll('h2')].map(node => node.textContent), [
        'Diketahui (KNOWN)', 'Dicari (FIND)', 'Skema (SCHEMATIC)', 'Data soal (GIVEN DATA)', 'Model dan asumsi (ENGINEERING MODELS)', 'Analisis (ANALYSIS)',
      ]);
    } finally { dom.window.close(); }
  } finally {
    if (descriptor) Object.defineProperty(globalThis, 'navigator', descriptor);
    else Reflect.deleteProperty(globalThis, 'navigator');
  }
});
