import type { CourseTranslation } from '@tutor/core';
import { enMaterialsAndPractices } from './course.en.materials';
import { enExams } from './course.en.exams';
import { englishFormulaSourcesByStep } from './formula-sources';
import { visualTranslations } from './visuals';
import { problemsWf2102 } from './exams-wf2102';
import { problemsK2019 } from './exams-k2019';

const moduleTitles: Record<string, string> = {
  'alpd-m1': 'Linear Spaces, Linear Transformations, and Matrices',
  'alpd-m2': 'Systems of Linear Equations and Their Solutions',
  'alpd-m3': 'Determinant Function',
  'alpd-m4': 'Eigenvalue Problems',
  'alpd-m5': 'Matrix Diagonalization',
  'alpd-m6': 'Quadratic Forms',
  'alpd-m7': 'Solutions of Single Ordinary Differential Equations',
  'alpd-m8': 'Solutions of Systems of Ordinary Differential Equations',
};

const modules: NonNullable<CourseTranslation['modules']> = {};
for (const [modId, title] of Object.entries(moduleTitles)) {
  modules[modId] = {
    title,
    items: {
      ...(enMaterialsAndPractices[modId] ?? {}),
      ...(enExams[modId] ?? {}),
    },
  };
}

const examTerms = new Map(
  [...Object.values(problemsWf2102), ...Object.values(problemsK2019)].flat().map((problem) => [
    problem.id,
    problem.exam?.term.replace('Kurikulum 2019', '2019 Curriculum').replace(/^UTS/, 'Midterm').replace(/^UAS/, 'Final'),
  ]),
);

for (const module of Object.values(modules)) {
  for (const [id, item] of Object.entries(module.items ?? {})) {
    const term = examTerms.get(id);
    if (term) Object.assign(item, { exam: { term } });
    const visual = visualTranslations[id];
    if (visual) Object.assign(item, { simulation: visual });
    if ('steps' in item && item.steps) {
      item.steps = item.steps.map((step) => ({
        ...step,
        formulaSources: englishFormulaSourcesByStep[step.id]?.map(({ label, note }) => ({ label, note })),
      }));
    }
  }
}
export const english: CourseTranslation = {
  title: 'Linear Algebra and Differential Equations',
  subtitle:
    '8 syllabus chapters, 3-tier practice sets, and 15 selected worked exam problems (2023 to 2025) from WF2102 and equivalent 2019 Curriculum courses.',
  semester: 'Semester 3',
  modules,
};
