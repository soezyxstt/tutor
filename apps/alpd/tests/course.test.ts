import assert from 'node:assert/strict';
import test from 'node:test';
import { resolveCourseLocale } from '../../../packages/core/src/i18n/course-localization';
import { course } from '../src/content/course';
import { determinant, homogeneousState, quadraticValue, transform } from '../src/simulations/models';

const lessons = course.modules.flatMap(module => module.items);
const problems = lessons.filter(item => item.kind === 'problem');

test('ALPD keeps all eight syllabus modules and a fully translated English course', () => {
  assert.equal(course.modules.length, 8);
  assert.equal(lessons.length, 32);
  assert.equal(problems.length, 15);
  const english = resolveCourseLocale(course, 'en');
  assert.deepEqual(english.missingItemIds, []);
  assert.deepEqual(english.partiallyTranslatedItemIds, []);
  for (const [index, translated] of english.course.modules.flatMap(module => module.items).entries()) {
    assert.equal(translated.id, lessons[index].id);
    if (translated.kind === 'problem' && lessons[index].kind === 'problem') {
      assert.deepEqual(translated.sourceDetails, lessons[index].sourceDetails);
      assert.deepEqual(translated.examFigures, lessons[index].examFigures);
      assert.deepEqual(translated.steps.map(step => step.id), lessons[index].steps.map(step => step.id));
    }
  }
});

test('every selected exam is dated 2023 onward and keeps source-course labels and formula references', () => {
  for (const problem of problems) {
    assert.ok(problem.exam && problem.exam.year >= 2023, problem.id);
    assert.ok(problem.sourceDetails?.url.startsWith('https://drive.google.com/file/d/'), problem.id);
    assert.ok(problem.sourceDetails.pages.length > 0, problem.id);
    assert.equal(problem.sourceDetails.originalStatus, 'verified', problem.id);
    assert.equal(problem.sourceDetails.originalFormat, 'markdown', problem.id);
    assert.match(problem.sourceDetails.original, /^\d+\\\./, problem.id);
    for (const figure of problem.examFigures ?? []) assert.ok(problem.sourceDetails.pages.includes(figure.page), problem.id);
    if (!problem.id.includes('wf2102')) assert.match(problem.source ?? '', /MS(?:2102|2202).*Kurikulum 2019/, problem.id);
    for (const step of problem.steps) assert.ok(step.formulaSources?.length, `${problem.id}: ${step.id}`);
  }
});

test('historical ALPD prompts preserve bilingual wording, labels, and the paper figure', () => {
  const wfMidterm = problems.find(item => item.id === 'alpd-wf2102-uts24-q1')!;
  assert.match(wfMidterm.sourceDetails!.original, /Compute the solution using Elementary Row Operation/);
  assert.match(wfMidterm.sourceDetails!.original, /bmatrix/);
  const wfFinal = problems.find(item => item.id === 'alpd-wf2102-uas25-q3')!;
  assert.match(wfFinal.sourceDetails!.original, /^b\. Bentuk/m);
  assert.match(wfFinal.sourceDetails!.original, /^c\. Hitung/m);
  assert.doesNotMatch(wfFinal.sourceDetails!.original, /^a\./m);
  const laplace = problems.find(item => item.id === 'alpd-ms2102-uas23-q2')!;
  assert.deepEqual(laplace.examFigures?.map(figure => [figure.src, figure.page]), [['/exam-figures/ms2102-2023-uas-2a.svg', 1]]);
  assert.ok(laplace.sourceNotes?.some(note => /dicoret/.test(note)));
});

test('content has no accidental string-escape control characters', () => {
  const visit = (value: unknown, path: string) => {
    if (typeof value === 'string') assert.doesNotMatch(value, /[\u0000-\u0008\u000b\u000c\u000e-\u001f]/, path);
    else if (Array.isArray(value)) value.forEach((entry, i) => visit(entry, `${path}[${i}]`));
    else if (value && typeof value === 'object') Object.entries(value).forEach(([key, entry]) => visit(entry, `${path}.${key}`));
  };
  visit(course, 'course');
});

test('linear map preserves the source vector relation, orientation, and singular area', () => {
  assert.deepEqual(transform([0, -1, 1, 0], [2, -3]), [3, 2]);
  assert.equal(determinant([0, -1, 1, 0]), 1);
  assert.equal(determinant([1, 1, 1, 1]), 0);
  assert.equal(determinant([1, 0, 0, -1]), -1);
  assert.deepEqual(transform([1, 1, 1, 1], [2, -2]), [0, 0]);
});

test('quadratic plot exposes positive, zero, and negative principal values', () => {
  for (const rotation of [0, 30, 90]) {
    assert.ok(Math.abs(quadraticValue(rotation, rotation, -2) - 3) < 1e-12);
    assert.ok(Math.abs(quadraticValue(rotation + 90, rotation, -2) + 2) < 1e-12);
    assert.ok(Math.abs(quadraticValue(rotation + 90, rotation, 0)) < 1e-12);
  }
  assert.ok(Math.abs(quadraticValue(60, 30, 1) - 2.5) < 1e-12);
});

test('animated homogeneous solution satisfies the source ODE and initial condition', () => {
  assert.deepEqual(homogeneousState(0), [-1, 1]);
  const e = Math.E;
  const terminal = homogeneousState(1);
  assert.ok(Math.abs(terminal[0] + e) < 1e-12);
  assert.ok(Math.abs(terminal[1] - e) < 1e-12);
  for (const epsilon of [-0.01, 0, 0.01]) {
    assert.deepEqual(homogeneousState(0, epsilon), [-1 + epsilon, 1 + epsilon]);
    for (const t of [0, 0.3, 1]) {
      const h = 1e-5;
      const before = homogeneousState(t - h, epsilon), after = homogeneousState(t + h, epsilon);
      const expectedDerivative = transform([3, 2, 2, 3], homogeneousState(t, epsilon));
      expectedDerivative.forEach((expected, i) => assert.ok(Math.abs((after[i] - before[i]) / (2 * h) - expected) < 1e-7));
      assert.ok(homogeneousState(t, epsilon).every(value => Math.abs(value) < 4.5));
    }
  }
});

test('source graph and animated solution attach to their actual exam IDs', () => {
  assert.equal(problems.find(item => item.id === 'alpd-ms2102-uas23-q2')?.simulation?.data?.model, 'laplace');
  const simulation = problems.find(item => item.id === 'alpd-wf2102-uas25-q3')?.simulation;
  assert.equal(simulation?.data?.model, 'ode');
  assert.equal(simulation?.defaultPlaying, false);
});
