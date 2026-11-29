import assert from 'node:assert/strict';
import test from 'node:test';
import type { CourseConfig, MockExam, ProblemItem } from '../src/types/course';
import { courseWithoutMockSolutions, mockSolutionAccess, type MockReviewGrant } from '../src/mock/mock-access';
import { finishMockAttempt, mockStorageKey, startMockAttempt } from '../src/mock/mock-attempt';

const solution: ProblemItem = {
  id: 'solution', slug: 'worked-solution', kind: 'problem', title: 'Mock solution',
  difficulty: 'menengah', statement: 'Explain.', steps: [], finalAnswer: 'The answer.',
};
const exam: MockExam = {
  id: 'up4', title: 'UP-4', term: 'UP-4', durationMinutes: 60, description: 'Practice.', instructions: ['Work alone.'],
  questions: [{ id: 'essay', kind: 'essay', title: 'Essay', prompt: 'Explain.', points: 100, solutionId: solution.id, rubric: [{ id: 'reason', label: 'Reason', weight: 100, fullCredit: 'Explain fully.' }] }],
};
const course: CourseConfig = {
  slug: 'heat-transfer', code: 'HT', title: 'Heat Transfer', subtitle: 'Heat Transfer', domain: 'heat.example',
  modules: [{ id: 'one', title: 'One', items: [solution, { id: 'lesson', slug: 'lesson', kind: 'material', title: 'Public lesson', body: 'Study.' }] }],
  mockExams: [exam],
};

test('mock solutions stay out of study navigation without removing the source content', () => {
  const study = courseWithoutMockSolutions(course);
  assert.deepEqual(study.modules.flatMap((module) => module.items.map((item) => item.id)), ['lesson']);
  assert.equal(course.modules[0].items[0], solution);
  assert.equal(study.mockExams, course.mockExams);
  assert.deepEqual(mockSolutionAccess(course, 'lesson', () => { throw new Error('No storage needed'); }), { kind: 'lesson' });
});

test('direct mock solution access requires completion and a retake locks it again', () => {
  const active = startMockAttempt(exam, 1_000);
  const complete = finishMockAttempt(active, 2_000);
  const read = (attempt: typeof active | null) => () => attempt ? JSON.stringify(attempt) : null;
  assert.deepEqual(mockSolutionAccess(course, 'solution', read(null), null, 3_000), { kind: 'locked', examId: 'up4' });
  assert.deepEqual(mockSolutionAccess(course, 'solution', read(active), null, 3_000), { kind: 'locked', examId: 'up4' });
  assert.deepEqual(mockSolutionAccess(course, 'solution', read(complete), null, 3_000), { kind: 'review', examId: 'up4' });
  assert.deepEqual(mockSolutionAccess(course, 'solution', read(active), null, active.deadlineAt), { kind: 'review', examId: 'up4' });
  assert.deepEqual(mockSolutionAccess(course, 'solution', read(startMockAttempt(exam, 3_000)), null, 4_000), { kind: 'locked', examId: 'up4' });
});

test('shared solutions cannot reveal answers from another active exam', () => {
  const second = { ...exam, id: 'up4-b' };
  const sharedCourse = { ...course, mockExams: [exam, second] };
  const records = new Map([
    [mockStorageKey(course.slug, exam.id), JSON.stringify(finishMockAttempt(startMockAttempt(exam, 1_000), 2_000))],
    [mockStorageKey(course.slug, second.id), JSON.stringify(startMockAttempt(second, 3_000))],
  ]);
  assert.deepEqual(mockSolutionAccess(sharedCourse, 'solution', (key) => records.get(key) ?? null, null, 4_000), { kind: 'locked', examId: 'up4-b' });
  assert.deepEqual(mockSolutionAccess({ ...course, slug: 'different-course' }, 'solution', (key) => records.get(key) ?? null, null, 4_000), { kind: 'locked', examId: 'up4' });
});

test('a completed in-memory review survives a failed save but never overrides a newer retake or revision', () => {
  const active = startMockAttempt(exam, 1_000);
  const complete = finishMockAttempt(active, 2_000);
  const grant: MockReviewGrant = { courseSlug: course.slug, examId: exam.id, attempt: complete };
  assert.deepEqual(mockSolutionAccess(course, 'solution', () => { throw new Error('Storage denied'); }, grant, 3_000), { kind: 'review', examId: 'up4' });
  assert.deepEqual(mockSolutionAccess(course, 'solution', () => JSON.stringify(active), grant, 3_000), { kind: 'review', examId: 'up4' });
  assert.deepEqual(mockSolutionAccess(course, 'solution', () => JSON.stringify(startMockAttempt(exam, 3_000)), grant, 4_000), { kind: 'locked', examId: 'up4' });
  assert.deepEqual(mockSolutionAccess({ ...course, mockExams: [{ ...exam, revision: 2 }] }, 'solution', () => JSON.stringify(complete), grant, 4_000), { kind: 'locked', examId: 'up4' });
  assert.deepEqual(mockSolutionAccess({ ...course, slug: 'different-course' }, 'solution', () => null, grant, 4_000), { kind: 'locked', examId: 'up4' });
});

test('choice solutions use the same hide, unlock and retake guard while unlinked choices stay ordinary', () => {
  const linkedExam: MockExam = { ...exam, id: 'choice-pack', questions: [
    { id: 'choice', kind: 'choice', prompt: 'Choose.', points: 1, options: [{ id: 'a', label: 'A' }, { id: 'b', label: 'B' }], correctOptionId: 'a', explanation: 'Reason.', solutionId: solution.id },
    { id: 'unlinked', kind: 'choice', prompt: 'Choose again.', points: 1, options: [{ id: 'a', label: 'A' }, { id: 'b', label: 'B' }], correctOptionId: 'b', explanation: 'Another reason.' },
  ] };
  const linkedCourse = { ...course, mockExams: [linkedExam] };
  assert.deepEqual(courseWithoutMockSolutions(linkedCourse).modules[0].items.map((item) => item.id), ['lesson']);
  assert.deepEqual(mockSolutionAccess(linkedCourse, undefined, () => null), { kind: 'lesson' });
  const active = startMockAttempt(linkedExam, 1000);
  const complete = finishMockAttempt(active, 2000);
  assert.deepEqual(mockSolutionAccess(linkedCourse, solution.id, () => null, null, 3000), { kind: 'locked', examId: linkedExam.id });
  assert.deepEqual(mockSolutionAccess(linkedCourse, solution.id, () => JSON.stringify(active), null, 3000), { kind: 'locked', examId: linkedExam.id });
  assert.deepEqual(mockSolutionAccess(linkedCourse, solution.id, () => JSON.stringify(complete), null, 3000), { kind: 'review', examId: linkedExam.id });
  const grant = { courseSlug: course.slug, examId: linkedExam.id, attempt: complete };
  assert.deepEqual(mockSolutionAccess(linkedCourse, solution.id, () => JSON.stringify(startMockAttempt(linkedExam, 3000)), grant, 4000), { kind: 'locked', examId: linkedExam.id });
  const shared = { ...course, mockExams: [exam, linkedExam] };
  const records = new Map([
    [mockStorageKey(course.slug, exam.id), JSON.stringify(finishMockAttempt(startMockAttempt(exam, 1000), 2000))],
    [mockStorageKey(course.slug, linkedExam.id), JSON.stringify(active)],
  ]);
  assert.deepEqual(mockSolutionAccess(shared, solution.id, (key) => records.get(key) ?? null, null, 3000), { kind: 'locked', examId: linkedExam.id });
});

test('explicit study access needs a matching exam, question and solution, without reading or writing attempts', () => {
  const context = { examId: exam.id, mode: 'study' as const, questionId: 'essay' };
  assert.deepEqual(mockSolutionAccess(course, 'solution', () => { throw new Error('Study does not need storage'); }, null, 3000, context), { kind: 'study', examId: exam.id });
  const active = JSON.stringify(startMockAttempt(exam, 1000));
  assert.deepEqual(mockSolutionAccess(course, 'solution', () => active, null, 3000, context), { kind: 'study', examId: exam.id });
  for (const invalid of [
    { ...context, examId: 'different-exam' }, { ...context, questionId: 'different-question' },
    { ...context, questionId: null }, { ...context, mode: 'exam' as const },
  ]) assert.deepEqual(mockSolutionAccess(course, 'solution', () => active, null, 3000, invalid), { kind: 'locked', examId: exam.id });
  assert.deepEqual(mockSolutionAccess(course, 'lesson', () => active, null, 3000, context), { kind: 'lesson' });
});
