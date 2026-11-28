import type { ProblemItem } from '@tutor/core';
import { uts1Problems2025 } from './exams-2025-uts1';
import { uts2Problems2025 } from './exams-2025-uts2';
import { uasProblems2025 } from './exams-2025-uas';

export const problems2025: Record<string, ProblemItem[]> = {};
for (const group of [uts1Problems2025, uts2Problems2025, uasProblems2025]) {
  for (const [key, items] of Object.entries(group)) {
    problems2025[key] = [...(problems2025[key] ?? []), ...items];
  }
}
