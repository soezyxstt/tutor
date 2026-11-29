import type { CourseConfig } from '../types/course';
import { mockStorageKey, parseMockAttempt, type MockAttempt } from './mock-attempt';
import { newerMockAttempt, unsavedMockAttempt } from './mock-session-storage';

/** Allows a completed attempt to open its review when browser storage is unavailable. */
export interface MockReviewGrant {
  courseSlug: string;
  examId: string;
  attempt: MockAttempt;
}

export type MockSolutionAccess =
  | { kind: 'lesson' }
  | { kind: 'locked' | 'review' | 'study'; examId: string };

export interface MockStudyContext {
  examId: string | null;
  mode: 'exam' | 'study' | null;
  questionId: string | null;
}

export function mockSolutionIds(course: CourseConfig): Set<string> {
  return new Set((course.mockExams ?? []).flatMap((exam) =>
    exam.questions.flatMap((question) => question.solutionId ? [question.solutionId] : [])
  ));
}

/** Mock solutions remain addressable for completed reviews but stay out of study navigation. */
export function courseWithoutMockSolutions(course: CourseConfig): CourseConfig {
  const solutionIds = mockSolutionIds(course);
  if (!solutionIds.size) return course;
  return {
    ...course,
    modules: course.modules
      .map((module) => ({ ...module, items: module.items.filter((item) => !solutionIds.has(item.id)) }))
      .filter((module) => module.items.length > 0),
  };
}

export function mockSolutionAccess(
  course: CourseConfig,
  itemId: string | undefined,
  readStorage: (key: string) => string | null,
  grant: MockReviewGrant | null = null,
  now = Date.now(),
  context: MockStudyContext | null = null,
): MockSolutionAccess {
  const related = (course.mockExams ?? []).filter((exam) =>
    exam.questions.some((question) => !!question.solutionId && question.solutionId === itemId)
  );
  if (!related.length) return { kind: 'lesson' };

  if (context?.mode === 'study') {
    const studyExam = related.find((exam) => exam.id === context.examId && exam.questions.some((question) =>
      question.id === context.questionId && question.solutionId === itemId
    ));
    if (studyExam) return { kind: 'study', examId: studyExam.id };
  }

  let completedExamId: string | undefined;
  for (const exam of related) {
    let saved: MockAttempt | null = null;
    try { saved = parseMockAttempt(readStorage(mockStorageKey(course.slug, exam.id)), exam, now); }
    catch { /* The in-memory completion below still permits review if storage is blocked. */ }
    saved = newerMockAttempt(saved, unsavedMockAttempt(mockStorageKey(course.slug, exam.id), exam, now));
    const completedGrant = grant?.courseSlug === course.slug && grant.examId === exam.id
      ? parseMockAttempt(JSON.stringify(grant.attempt), exam, now)
      : null;
    // A newer retake overrides an earlier review, including one opened in another tab.
    const attempt = completedGrant?.finishedAt !== undefined && (!saved || saved.startedAt <= completedGrant.startedAt)
      ? completedGrant
      : saved;
    if (attempt && attempt.finishedAt === undefined) return { kind: 'locked', examId: exam.id };
    if (attempt?.finishedAt !== undefined) completedExamId ??= exam.id;
  }
  return completedExamId
    ? { kind: 'review', examId: completedExamId }
    : { kind: 'locked', examId: related[0].id };
}
