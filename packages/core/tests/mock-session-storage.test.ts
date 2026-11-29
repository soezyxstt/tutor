import test from 'node:test';
import assert from 'node:assert/strict';
import type { MockExam } from '../src/types/course';
import { mockStorageKey, setMockAnswer, startMockAttempt } from '../src/mock/mock-attempt';
import { discardUnsavedMockAttempt, readMockSession, saveMockSession } from '../src/mock/mock-session-storage';

const exam: MockExam = { id: 'storage-test', title: 'Exam', term: 'UP-1', durationMinutes: 10, description: 'Practice', instructions: ['Try'], questions: [{ id: 'q1', kind: 'choice', prompt: 'Choose', points: 1, options: [{ id: 'a', label: 'A' }, { id: 'b', label: 'B' }], correctOptionId: 'a', explanation: 'Reason' }] };
const key = mockStorageKey('test-memory', exam.id);

test('failed writes survive mode and route changes without changing stored answers or deadline', (t) => {
  t.after(() => discardUnsavedMockAttempt(key));
  const original = startMockAttempt(exam, 1000);
  const saved = JSON.stringify(original);
  const edited = setMockAnswer(original, exam.questions[0], 'b', 2000);
  assert.equal(saveMockSession(key, edited, () => { throw new Error('Quota exceeded'); }), false);
  for (const read of [() => saved, () => { throw new Error('Storage denied'); }]) {
    const session = readMockSession('test-memory', exam, read, 3000);
    assert.equal(session.storageError, true);
    assert.equal(session.attempt?.answers.q1, 'b');
    assert.equal(session.attempt?.deadlineAt, original.deadlineAt);
    assert.equal(session.attempt?.finishedAt, undefined);
  }
  const restored = readMockSession('test-memory', exam, () => saved, 3000).attempt!;
  let written = '';
  assert.equal(saveMockSession(key, restored, (_key, value) => { written = value; }), true);
  assert.equal(readMockSession('test-memory', exam, () => written, 3000).storageError, false);
  assert.equal(JSON.parse(saved).answers.q1, undefined);
});

test('a newer saved retake or changed revision cannot reuse stale unsaved answers', (t) => {
  t.after(() => discardUnsavedMockAttempt(key));
  const pending = setMockAnswer(startMockAttempt(exam, 1000), exam.questions[0], 'a', 2000);
  saveMockSession(key, pending, () => { throw new Error('Quota exceeded'); });
  const retake = startMockAttempt(exam, 4000);
  assert.deepEqual(readMockSession('test-memory', exam, () => JSON.stringify(retake), 5000).attempt?.answers, {});
  assert.equal(readMockSession('test-memory', { ...exam, revision: 2 }, () => null, 5000).attempt, null);
  assert.equal(readMockSession('another-course', exam, () => null, 5000).attempt, null);
});
