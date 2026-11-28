import type { MockExam, MockExamQuestion } from '../types/course';

export interface MockAttempt {
  version: 1;
  signature: string;
  startedAt: number;
  deadlineAt: number;
  updatedAt: number;
  finishedAt?: number;
  finishReason?: 'submitted' | 'expired';
  answers: Record<string, string>;
  flagged: string[];
  currentQuestionId: string;
}

export function mockStorageKey(courseSlug: string, examId: string) {
  return `tutor:mock:v1:${encodeURIComponent(courseSlug)}:${encodeURIComponent(examId)}`;
}

export function mockExamSignature(exam: MockExam) {
  return JSON.stringify([exam.id, exam.revision ?? 1, exam.durationMinutes, exam.questions.map((question) => {
    const signature = [question.id, question.kind, question.points,
      question.kind === 'choice' ? [question.correctOptionId, ...question.options.map((option) => option.id)] : question.solutionId];
    // Keep the persisted signature of choice packs without worked solutions unchanged.
    if (question.kind === 'choice' && question.solutionId !== undefined) signature.push(question.solutionId);
    return signature;
  })]);
}

export function startMockAttempt(exam: MockExam, now = Date.now()): MockAttempt {
  return {
    version: 1, signature: mockExamSignature(exam), startedAt: now,
    deadlineAt: now + exam.durationMinutes * 60_000, updatedAt: now,
    answers: {}, flagged: [], currentQuestionId: exam.questions[0]?.id ?? '',
  };
}

export function finishMockAttempt(attempt: MockAttempt, now = Date.now()): MockAttempt {
  if (attempt.finishedAt !== undefined) return attempt;
  now = Math.max(attempt.startedAt, now);
  const expired = now >= attempt.deadlineAt;
  return { ...attempt, finishedAt: expired ? attempt.deadlineAt : now, finishReason: expired ? 'expired' : 'submitted', updatedAt: now };
}

export function remainingSeconds(attempt: MockAttempt, now = Date.now()) {
  return Math.max(0, Math.ceil((attempt.deadlineAt - Math.max(attempt.startedAt, now)) / 1000));
}

export function parseMockAttempt(raw: string | null, exam: MockExam, now = Date.now()): MockAttempt | null {
  if (!raw) return null;
  try {
    const value: unknown = JSON.parse(raw);
    if (!value || typeof value !== 'object') return null;
    const candidate = value as Partial<MockAttempt>;
    if (candidate.version !== 1 || candidate.signature !== mockExamSignature(exam)
      || typeof candidate.startedAt !== 'number' || !Number.isFinite(candidate.startedAt)
      || typeof candidate.deadlineAt !== 'number' || !Number.isFinite(candidate.deadlineAt)
      || candidate.deadlineAt !== candidate.startedAt + exam.durationMinutes * 60_000
      || typeof candidate.updatedAt !== 'number' || !Number.isFinite(candidate.updatedAt)
      || typeof candidate.answers !== 'object' || !candidate.answers || Array.isArray(candidate.answers)
      || !Array.isArray(candidate.flagged)
      || (candidate.finishedAt !== undefined && (typeof candidate.finishedAt !== 'number' || !Number.isFinite(candidate.finishedAt)
        || candidate.finishedAt < candidate.startedAt || candidate.finishedAt > candidate.deadlineAt
        || !['submitted', 'expired'].includes(candidate.finishReason ?? '')))) return null;
    const answers: Record<string, string> = {};
    for (const question of exam.questions) {
      const answer = candidate.answers[question.id];
      if (typeof answer === 'string' && (question.kind === 'essay' || question.options.some((option) => option.id === answer))) {
        answers[question.id] = answer.slice(0, 50_000);
      }
    }
    const ids = new Set(exam.questions.map((question) => question.id));
    const attempt: MockAttempt = {
      version: 1, signature: candidate.signature, startedAt: candidate.startedAt, deadlineAt: candidate.deadlineAt,
      updatedAt: candidate.updatedAt, answers, flagged: [...new Set(candidate.flagged.filter((id) => ids.has(id)))],
      currentQuestionId: ids.has(candidate.currentQuestionId ?? '') ? candidate.currentQuestionId! : exam.questions[0]?.id ?? '',
      ...(candidate.finishedAt === undefined ? {} : { finishedAt: candidate.finishedAt, finishReason: candidate.finishReason }),
    };
    return attempt.finishedAt === undefined && now >= attempt.deadlineAt ? finishMockAttempt(attempt, now) : attempt;
  } catch { return null; }
}

export function setMockAnswer(attempt: MockAttempt, question: MockExamQuestion, value: string, now = Date.now()): MockAttempt {
  if (attempt.finishedAt !== undefined) return attempt;
  if (now >= attempt.deadlineAt) return finishMockAttempt(attempt, now);
  if (question.kind === 'choice' && value && !question.options.some((option) => option.id === value)) return attempt;
  return { ...attempt, answers: { ...attempt.answers, [question.id]: value.slice(0, 50_000) }, updatedAt: now };
}

export function scoreMockAttempt(exam: MockExam, attempt: MockAttempt) {
  const choices = exam.questions.filter((question) => question.kind === 'choice');
  return {
    correct: choices.filter((question) => attempt.answers[question.id] === question.correctOptionId).length,
    choiceCount: choices.length,
    earnedPoints: choices.reduce((sum, question) => sum + (attempt.answers[question.id] === question.correctOptionId ? question.points : 0), 0),
    possiblePoints: choices.reduce((sum, question) => sum + question.points, 0),
    answered: exam.questions.filter((question) => !!attempt.answers[question.id]?.trim()).length,
    essayCount: exam.questions.length - choices.length,
  };
}

export function mockExamLabel(exam: MockExam) {
  const seen = new Set<string>();
  return [exam.term, ...(exam.aliases ?? [])].flatMap((label) => label.split('/'))
    .map((label) => label.trim())
    .filter((label) => {
      const key = label.normalize('NFKC').replace(/[\s\p{Dash_Punctuation}]/gu, '').toUpperCase();
      if (!key || seen.has(key)) return false;
      seen.add(key);
      return true;
    }).join(' / ');
}
