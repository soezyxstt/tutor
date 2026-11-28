import assert from 'node:assert/strict';
import test from 'node:test';
import type { MockExam } from '../src/types/course';
import { finishMockAttempt, mockExamLabel, mockExamSignature, mockStorageKey, parseMockAttempt, remainingSeconds, scoreMockAttempt, setMockAnswer, startMockAttempt } from '../src/mock/mock-attempt';

const exam: MockExam = {
  id: 'up4', title: 'UP-4', term: 'UP-4', aliases: ['UAS'], durationMinutes: 60,
  description: 'A mock exam.', instructions: ['Use the formula sheet.'],
  questions: [
    { id: 'q1', kind: 'choice', prompt: 'First?', points: 5, options: [{ id: 'a', label: 'A' }, { id: 'b', label: 'B' }], correctOptionId: 'a', explanation: 'First solution.' },
    { id: 'q2', kind: 'choice', prompt: 'Second?', points: 15, options: [{ id: 'a', label: 'A' }, { id: 'b', label: 'B' }], correctOptionId: 'b', explanation: 'Second solution.' },
    { id: 'q3', kind: 'essay', title: 'Essay', prompt: 'Explain.', points: 80, solutionId: 'essay-solution', rubric: [{ id: 'reason', label: 'Reasoning', weight: 100, fullCredit: 'Show reasoning.' }] },
  ],
};

test('timer follows an absolute deadline across reloads and expires at the deadline', () => {
  const attempt = startMockAttempt(exam, 1000);
  assert.equal(remainingSeconds(attempt, 2000), 3599);
  assert.equal(remainingSeconds(attempt, attempt.deadlineAt - 1), 1);
  const restored = parseMockAttempt(JSON.stringify(attempt), exam, 61_000)!;
  assert.equal(restored.deadlineAt, attempt.deadlineAt);
  assert.equal(remainingSeconds(restored, 61_000), 3540);
  const expired = parseMockAttempt(JSON.stringify(attempt), exam, attempt.deadlineAt + 1000)!;
  assert.equal(expired.finishedAt, attempt.deadlineAt);
  assert.equal(expired.finishReason, 'expired');
  assert.equal(remainingSeconds(expired, attempt.deadlineAt + 1000), 0);
});

test('answers freeze on submit or expiry and invalid choices never enter an attempt', () => {
  const initial = startMockAttempt(exam, 1000);
  const answered = setMockAnswer(initial, exam.questions[0], 'a', 2000);
  assert.deepEqual(answered.answers, { q1: 'a' });
  assert.strictEqual(setMockAnswer(answered, exam.questions[0], 'unknown', 2500), answered);
  const submitted = finishMockAttempt(answered, 3000);
  assert.strictEqual(setMockAnswer(submitted, exam.questions[0], 'b', 4000), submitted);
  const expired = setMockAnswer(answered, exam.questions[0], 'b', answered.deadlineAt);
  assert.equal(expired.finishReason, 'expired');
  assert.equal(expired.answers.q1, 'a');
});

test('MC score uses point weights and never adds an essay grade', () => {
  let attempt = startMockAttempt(exam, 1000);
  attempt = setMockAnswer(attempt, exam.questions[0], 'b', 2000);
  attempt = setMockAnswer(attempt, exam.questions[1], 'b', 2001);
  attempt = setMockAnswer(attempt, exam.questions[2], 'My essay.', 2002);
  assert.deepEqual(scoreMockAttempt(exam, attempt), { correct: 1, choiceCount: 2, earnedPoints: 15, possiblePoints: 20, answered: 3, essayCount: 1 });
});

test('corrupt storage, changed answer keys and changed exam revisions cannot restore an old attempt', () => {
  const attempt = startMockAttempt(exam, 1000);
  for (const raw of ['{bad', 'null', '[]', JSON.stringify({ ...attempt, deadlineAt: 'tomorrow' }), JSON.stringify({ ...attempt, answers: null }), JSON.stringify({ ...attempt, finishedAt: 0, finishReason: 'submitted' })]) {
    assert.equal(parseMockAttempt(raw, exam, 2000), null);
  }
  assert.equal(parseMockAttempt(JSON.stringify(attempt), { ...exam, revision: 2 }, 2000), null);
  const changed = { ...exam, questions: exam.questions.map((question) => question.kind === 'choice' ? { ...question, correctOptionId: 'b' } : question) };
  assert.equal(parseMockAttempt(JSON.stringify(attempt), changed, 2000), null);
});

test('language changes preserve attempts, IDs, answer ordering and distinct course storage', () => {
  const translated = { ...exam, title: 'Judul', description: 'Ujian', instructions: ['Rumus'], questions: exam.questions.map((question) => ({ ...question, prompt: 'Soal' })) };
  assert.equal(mockExamSignature(exam), mockExamSignature(translated));
  assert.notEqual(mockStorageKey('heat-transfer', 'up4'), mockStorageKey('mechanics', 'up4'));
  const stored = { ...startMockAttempt(exam, 1000), answers: { q1: 'a', q2: 'invalid', hidden: 'data' }, flagged: ['q1', 'q1', 'unknown'], currentQuestionId: 'unknown' };
  const restored = parseMockAttempt(JSON.stringify(stored), translated, 2000)!;
  assert.deepEqual(restored.answers, { q1: 'a' });
  assert.deepEqual(restored.flagged, ['q1']);
  assert.equal(restored.currentQuestionId, 'q1');
});

test('stage labels omit spelling variants while preserving distinct names such as UAS', () => {
  const aliases = ['UP3', 'UP 3', 'up‑3', ' UP-3 '];
  assert.equal(mockExamLabel({ ...exam, term: 'UP-3', aliases }), 'UP-3');
  assert.equal(mockExamLabel({ ...exam, aliases: ['UP4', 'UAS', ' uas '] }), 'UP-4 / UAS');
  assert.equal(mockExamLabel({ ...exam, term: 'UP-4 / UAS', aliases: ['UP 4', 'UAS'] }), 'UP-4 / UAS');
  assert.deepEqual(aliases, ['UP3', 'UP 3', 'up‑3', ' UP-3 ']);
});

test('optional choice solutions retain old signatures when absent and invalidate attempts when their link changes', () => {
  const legacySignature = '["up4",1,60,[["q1","choice",5,["a","a","b"]],["q2","choice",15,["b","a","b"]],["q3","essay",80,"essay-solution"]]]';
  assert.equal(mockExamSignature(exam), legacySignature);
  const legacy = { ...startMockAttempt(exam, 1000), signature: legacySignature, answers: { q1: 'a' } };
  assert.deepEqual(parseMockAttempt(JSON.stringify(legacy), exam, 2000)?.answers, { q1: 'a' });
  const link = (solutionId: string): MockExam => ({ ...exam, questions: exam.questions.map((question) => question.id === 'q1' && question.kind === 'choice' ? { ...question, solutionId } : question) });
  const linked = link('choice-solution');
  assert.notEqual(mockExamSignature(linked), legacySignature);
  assert.equal(parseMockAttempt(JSON.stringify(legacy), linked, 2000), null);
  const saved = startMockAttempt(linked, 1000);
  assert.ok(parseMockAttempt(JSON.stringify(saved), linked, 2000));
  assert.equal(parseMockAttempt(JSON.stringify(saved), link('replacement-solution'), 2000), null);
});
