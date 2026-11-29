import type { CourseConfig, CourseModule, ProblemItem } from '@tutor/core';
import { materials } from './materials';
import { practices } from './practice';
import { problems2023_2024 } from './exams-2023-2024';
import { problems2025 } from './exams-2025';
import { originals2025 } from './exam-originals-2025';
import { studyGuide } from './guide';
import { withFormulaSources } from './formula-sources';
import { english } from './course.en';

const topics = [
  ['basics', 'Dasar dan getaran bebas'],
  ['energy', 'Energi dan parameter ekuivalen'],
  ['viscous', 'Redaman viskos dan identifikasi'],
  ['coulomb', 'Redaman gesekan'],
  ['harmonic', 'Gaya harmonik dan fase'],
  ['unbalance', 'Massa tak seimbang pada rotor'],
  ['isolation', 'Isolasi getaran'],
  ['measurement', 'Alat ukur getaran'],
  ['modes', 'Dua derajat kebebasan dan bentuk mode'],
  ['absorber', 'Penyerap getaran dinamik'],
] as const;

const aliases: Record<string, string> = { friction: 'coulomb', 'two-dof': 'modes' };
const problemsByTopic: Record<string, ProblemItem[]> = {};
for (const bank of [problems2023_2024, problems2025]) {
  for (const [moduleId, problems] of Object.entries(bank)) {
    const key = moduleId.replace(/^gmd-/, '');
    const topic = aliases[key] ?? key;
    problemsByTopic[topic] = [...(problemsByTopic[topic] ?? []), ...problems.map(problem => {
      const original = originals2025[problem.id];
      return withFormulaSources(original && problem.sourceDetails ? {
        ...problem,
        examFigures: original.examFigures,
        sourceDetails: { ...problem.sourceDetails, original: original.original, originalStatus: 'verified', originalFormat: 'markdown' },
      } : problem);
    })];
  }
}
const examOrder: Record<string, number> = { 'UTS 1': 1, 'UTS 2': 2, UAS: 3 };
const modules: CourseModule[] = topics.map(([key, title], index) => ({
  id: `gmd-${key}`,
  code: `M${index + 1}`,
  title,
  items: [
    ...(index === 0 ? [studyGuide] : []),
    materials[key],
    ...(problemsByTopic[key] ?? []).sort((a, b) =>
      (a.exam?.year ?? 0) - (b.exam?.year ?? 0)
      || (examOrder[a.exam?.term ?? ''] ?? 0) - (examOrder[b.exam?.term ?? ''] ?? 0)
      || Number(a.exam?.number ?? 0) - Number(b.exam?.number ?? 0)),
    practices[key],
  ],
}));

export const course: CourseConfig = {
  slug: 'gmd',
  analysisFormat: 'mechanics',
  sourceLanguage: 'id',
  catalog: { status: 'published' },
  curriculum: {
    institution: 'ITB', year: 2024,
    placements: [{ programCode: '131', programName: { id: 'Teknik Mesin', en: 'Mechanical Engineering' }, semester: 5, sourceUrl: 'https://six.itb.ac.id/pub/kur2024/131' }],
  },
  code: 'MS3104',
  title: 'Getaran Mekanik Dasar',
  subtitle: 'Materi, latihan konsep, dan pembahasan 25 soal dari 8 set ujian tahun 2023 sampai 2025.',
  domain: 'gmd.tutor.adihnursyam.com',
  semester: 'Semester 5',
  modules,
  translations: { en: english },
};
