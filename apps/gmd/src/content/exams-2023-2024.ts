import type { ProblemItem } from '@tutor/core';
import { examProblems2023 } from './exams-2023';
import { examProblems2024 } from './exams-2024';
import { withGmdOriginals2023_2024 } from './exam-originals-2023-2024';

export const problems2023_2024: Record<string, ProblemItem[]> = {};
for (const source of [examProblems2023, examProblems2024]) {
  for (const [moduleId, problems] of Object.entries(source)) {
    problems2023_2024[moduleId] = [...(problems2023_2024[moduleId] ?? []), ...problems.map(withGmdOriginals2023_2024)];
  }
}
