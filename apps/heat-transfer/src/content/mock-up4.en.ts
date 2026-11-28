import type { LessonTranslation, MockExamTranslation } from '@tutor/core';
import { buildUp4Content } from './mock-up4';

// The shared authoring definition preserves question, option, step and solution IDs.
// The locale merger reads only text; numeric data and answer keys stay in the source.
const english = buildUp4Content('en');
const invariantKeys = new Set([
  'slug', 'kind', 'type', 'mode', 'code', 'domain', 'difficulty', 'correctOptionId',
  'misconceptionTag', 'latex', 'unit', 'data', 'sourceDetails', 'relatedProblemId',
  'solutionId', 'analysisFormat', 'theoryOnly', 'url', 'playback', 'defaultPlaying',
]);
function textOverlay(value: unknown): unknown {
  if (typeof value === 'string') return value;
  if (Array.isArray(value)) {
    if (value.length && value.every((entry) => typeof entry === 'number')) return undefined;
    return value.map(textOverlay);
  }
  if (value && typeof value === 'object') {
    return Object.fromEntries(Object.entries(value)
      .filter(([key]) => !invariantKeys.has(key))
      .map(([key, entry]) => [key, textOverlay(entry)])
      .filter(([, entry]) => entry !== undefined));
  }
  return undefined;
}
export const up4MockTranslations: Record<string, MockExamTranslation> = Object.fromEntries(
  english.exams.map((exam) => [exam.id, textOverlay(exam) as MockExamTranslation]),
);
export const up4SolutionTranslations: Record<string, LessonTranslation> = Object.fromEntries(
  english.solutions.map((solution) => [solution.id, textOverlay(solution) as LessonTranslation]),
);
