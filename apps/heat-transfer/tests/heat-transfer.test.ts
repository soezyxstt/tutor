import assert from 'node:assert/strict';
import test from 'node:test';
import katex from 'katex';
import { course } from '../src/content/course';
import { historicalProblems } from '../src/content/historical';
import { advanceThermalTime, lumpedState, plateFlux, wallState, TRANSIENT_END } from '../src/simulations/thermal-models';

const close = (actual: number, expected: number, tolerance = 1e-9) =>
  assert.ok(Math.abs(actual - expected) <= tolerance * Math.max(1, Math.abs(expected)), `${actual} differs from ${expected}`);

test('all supplied historical papers survive topic grouping exactly once', () => {
  const expected: Record<string, number> = {
    '2024-e1': 2, '2024-e2': 2, '2024-e3': 2, '2024-e4': 2,
    '2025-e1': 2, '2025-e2': 2, '2025-e3': 2, '2025-e4': 2,
    // The source forms include four identity fields before question 5.
    // Last question numbers are 42, 46 and 44 respectively.
    '2024-mc1': 38, '2024-mc2': 42, '2025-mc2': 40,
  };
  const actual: Record<string, number> = {};
  const grouped = course.modules.flatMap(module => module.items);
  for (const problem of historicalProblems) {
    const paper = problem.id.replace(/^ht-/, '').replace(/-q\d+$/, '');
    actual[paper] = (actual[paper] ?? 0) + 1;
    assert.equal(grouped.filter(item => item.id === problem.id).length, 1, problem.id);
    assert.equal(problem.tags?.filter(tag => /^m\d{2}$/.test(tag)).length, 1, problem.id);
    assert.ok(problem.sourceNotes?.some(note => note.includes('https://drive.google.com/')), `${problem.id}: missing original paper link`);
    for (const step of problem.steps) assert.ok(step.formulaSources?.length, `${problem.id}/${step.id}: missing formula source`);
  }
  assert.deepEqual(actual, expected);
  assert.equal(new Set(grouped.map(item => item.id)).size, grouped.length);
});

test('mock packs retain the imported UP3 bank and the two UAS paper patterns', () => {
  const packs = course.mockExams ?? [];
  assert.equal(packs.length, 7);
  const up3 = packs.filter(pack => pack.term === 'UP-3');
  assert.equal(up3.length, 5);
  assert.equal(up3.flatMap(pack => pack.questions).filter(question => question.kind === 'choice').length, 40);
  assert.equal(new Set(up3.flatMap(pack => pack.questions).filter(question => question.kind === 'essay').map(question => question.id)).size, 8);
  const uas = packs.filter(pack => pack.term === 'UP-4');
  assert.deepEqual(uas.map(pack => pack.durationMinutes), [60, 70]);
  for (const pack of uas) {
    assert.ok(pack.aliases?.includes('UAS'));
    assert.equal(pack.questions.length, 2);
    assert.ok(pack.questions.every(question => question.kind === 'essay'));
    assert.equal(pack.questions.reduce((total, question) => total + question.points, 0), 100);
  }
});

test('both languages contain valid math and no escaped control characters', () => {
  let formulas = 0;
  const visit = (value: unknown, path: string) => {
    if (typeof value === 'string') {
      assert.ok(!/[\u0000-\u0009\u000b-\u001f]/.test(value), `${path}: invalid control character`);
      let remainder = value;
      for (const match of value.matchAll(/\$\$([\s\S]*?)\$\$|(?<!\\)\$([^$]+?)(?<!\\)\$/g)) {
        const latex = match[1] ?? match[2];
        assert.doesNotThrow(() => katex.renderToString(latex, { throwOnError: true, strict: 'error' }), `${path}: ${latex}`);
        formulas++;
        remainder = remainder.replace(match[0], '');
      }
      assert.ok(!/(?<!\\)\$/.test(remainder), `${path}: unmatched math delimiter`);
    } else if (Array.isArray(value)) value.forEach((entry, index) => visit(entry, `${path}[${index}]`));
    else if (value && typeof value === 'object') for (const [key, entry] of Object.entries(value)) visit(entry, `${path}.${key}`);
  };
  visit(course, 'course');
  assert.ok(formulas > 1000, 'the full content and translation set must be checked');
});

test('wall flux conserves energy, follows its gradient, and reverses with the boundary temperatures', () => {
  const first = wallState(1.5, 0.1, 80, 0);
  const second = wallState(1.5, 0.1, 80, 1);
  close(first.flux, 1200);
  close(first.temperature, 100);
  close(second.temperature, 20);
  close(first.flux, -1.5 * first.gradient);
  close(second.flux, first.flux);
  close(wallState(1.5, 0.1, -80).flux, -first.flux);
  close(wallState(1.5, 0.1, 0).flux, 0);
});

test('lumped response respects initial/equilibrium limits and its Biot condition', () => {
  const initial = lumpedState(50, 20, 100, 20, 0);
  close(initial.temperature, 100);
  close(initial.tau, 260);
  close(lumpedState(50, 20, 100, 20, initial.tau).temperature, 49.43035529371539);
  close(lumpedState(50, 20, 100, 20, 10000).temperature, 20);
  close(lumpedState(50, 20, 20, 100, initial.tau).temperature, 70.56964470628461);
  assert.equal(initial.valid, true);
  assert.equal(lumpedState(200, 0.5, 100, 20, 0).valid, false);
  close(advanceThermalTime(0, 1), 60);
  close(advanceThermalTime(TRANSIENT_END - 1, 1), TRANSIENT_END);
  close(advanceThermalTime(100, -1), 100);
});

test('radiation satisfies equilibrium, reciprocity, and the blackbody upper bound', () => {
  const blackbody = plateFlux(700, 300, 1);
  const gray = plateFlux(700, 300, 0.8);
  close(gray, 8770.179101386667);
  close(plateFlux(700, 700, 0.8), 0);
  close(plateFlux(300, 700, 0.8), -gray);
  assert.ok(blackbody > gray && gray > plateFlux(700, 300, 0.2));
});
