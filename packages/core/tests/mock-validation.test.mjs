import test from 'node:test';
import assert from 'node:assert/strict';
import { checkMockExams } from '../../../scripts/validate-mock-exams.mjs';

const source = {
  modules: [{ items: [{ id: 'solution', kind: 'problem' }] }],
  mockExams: [{ id: 'up4', title: 'Mock UP-4', term: 'UP-4', description: 'Practice', durationMinutes: 60, instructions: ['Try.'], questions: [
    { id: 'q1', kind: 'choice', prompt: 'Choose.', points: 10, options: [{ id: 'a', label: 'A' }, { id: 'b', label: 'B' }], correctOptionId: 'a', explanation: 'Reason.' },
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
