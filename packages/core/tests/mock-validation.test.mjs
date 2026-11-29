import test from 'node:test';
import assert from 'node:assert/strict';
import { checkMockExams } from '../../../scripts/validate-mock-exams.mjs';

const source = {
  modules: [{ items: [{ id: 'solution', kind: 'problem' }] }],
  mockExams: [{ id: 'up4', title: 'Mock UP-4', term: 'UP-4', description: 'Practice', durationMinutes: 60, instructions: ['Try.'], questions: [
    { id: 'q1', kind: 'choice', prompt: 'Choose.', points: 10, options: [{ id: 'a', label: 'A', feedback: 'This model satisfies the boundary condition.' }, { id: 'b', label: 'B', feedback: 'This model neglects the imposed surface loss.' }], correctOptionId: 'a', explanation: 'Reason.' },
    { id: 'q2', kind: 'essay', prompt: 'Explain.', points: 90, solutionId: 'solution', rubric: [{ id: 'reason', label: 'Reason', weight: 100, fullCredit: 'Show reasoning.' }] },
  ] }],
};
test('mock validation checks real answer keys, essay solution links and rubric weights', () => {
  assert.deepEqual(checkMockExams(source), []);
  const bad = structuredClone(source);
  bad.mockExams[0].questions[0].correctOptionId = 'missing';
  bad.mockExams[0].questions[1].solutionId = 'missing';
  bad.mockExams[0].questions[1].rubric[0].weight = 99;
  const errors = checkMockExams(bad);
  assert.equal(errors.length, 3);
  assert.ok(errors.some((error) => error.includes('answer key')));
  assert.ok(errors.some((error) => error.includes('solutionId')));
  assert.ok(errors.some((error) => error.includes('100%')));
});

test('each option needs its own rationale and review visuals need a complete spec', () => {
  const missing = structuredClone(source);
  delete missing.mockExams[0].questions[0].options[1].feedback;
  assert.match(checkMockExams(missing)[0], /every option needs feedback/);
  const visual = structuredClone(source);
  visual.mockExams[0].questions[0].solutionSimulation = { id: 'review', type: 'diagram', title: 'Model', params: [] };
  assert.deepEqual(checkMockExams(visual), []);
  delete visual.mockExams[0].questions[0].solutionSimulation.title;
  assert.match(checkMockExams(visual)[0], /solutionSimulation/);
});

test('choice worked-solution links are optional but must resolve a problem when present', () => {
  assert.deepEqual(checkMockExams(source), []);
  const linked = structuredClone(source);
  const choice = linked.mockExams[0].questions[0];
  choice.solutionId = 'solution';
  assert.deepEqual(checkMockExams(linked), []);
  linked.modules[0].items.push({ id: 'material', kind: 'material' });
  for (const invalid of ['', null, 42, 'missing', 'material']) {
    choice.solutionId = invalid;
    const errors = checkMockExams(linked);
    assert.equal(errors.length, 1);
    assert.match(errors[0], /q1: solutionId must reference a worked problem/);
  }
});
