import type { CourseConfig, LessonItem } from '../types/course';
import { singleSearchParam, type UrlParamPatch } from './url-state';

export type MockMode = 'exam' | 'study';
export type AppView = 'lesson' | 'showcase' | 'mock';
export interface TutorRoute {
  view: AppView;
  itemId: string | null;
  mockId: string | null;
  mode: MockMode | null;
  questionId: string | null;
}

/** Read stable IDs only; display labels and translated titles never define routes. */
export function readTutorRoute(search: string, course: CourseConfig): TutorRoute {
  const params = new URLSearchParams(search);
  const items = course.modules.flatMap((module) => module.items);
  const mockSolutionIds = new Set((course.mockExams ?? []).flatMap((exam) => exam.questions.map((question) => question.solutionId)));
  const fallback: TutorRoute = {
    view: 'lesson', itemId: items.find((item) => !mockSolutionIds.has(item.id))?.id ?? null,
    mockId: null, mode: null, questionId: null,
  };
  const itemValue = singleSearchParam(params, 'item');
  const item = items.find((entry) => entry.slug === itemValue || entry.id === itemValue);
  const exam = course.mockExams?.find((entry) => entry.id === singleSearchParam(params, 'mock'));
  const modeValue = singleSearchParam(params, 'mode');
  const mode = modeValue === 'study' || modeValue === 'exam' ? modeValue : null;
  const question = exam?.questions.find((entry) => entry.id === singleSearchParam(params, 'question'));

  // A solution can retain its parent mock context. Other lessons cannot acquire
  // study access by attaching an unrelated exam or question to their URL.
  if (item) {
    const matchingQuestion = question?.solutionId === item.id ? question
      : !params.has('question') ? exam?.questions.find((entry) => entry.solutionId === item.id) : undefined;
    return {
      ...fallback, itemId: item.id,
      ...(exam && matchingQuestion ? { mockId: exam.id, mode, questionId: matchingQuestion.id } : {}),
    };
  }
  if (singleSearchParam(params, 'view') === 'components' && course.enableShowcase) return { ...fallback, view: 'showcase' };
  if (params.has('mock') && course.mockExams?.length) {
    return { ...fallback, view: 'mock', mockId: exam?.id ?? null, mode: exam ? mode : null, questionId: question?.id ?? (mode === 'study' ? exam?.questions[0]?.id ?? null : null) };
  }
  return fallback;
}

/** Canonicalize only route keys, retaining language, sidebar, catalog and host keys. */
export function tutorRouteParams(route: TutorRoute, items: readonly LessonItem[]): UrlParamPatch {
  return {
    view: route.view === 'showcase' ? 'components' : null,
    item: route.view === 'lesson' ? items.find((item) => item.id === route.itemId)?.slug ?? null : null,
    mock: route.view === 'mock' ? route.mockId ?? 'all' : route.view === 'lesson' ? route.mockId : null,
    mode: route.mockId ? route.mode : null,
    question: route.mockId ? route.questionId : null,
  };
}
