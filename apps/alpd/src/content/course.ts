import type { CourseConfig, CourseModule, ProblemItem } from '@tutor/core';
import { studyGuide } from './guide';
import { materials } from './materials';
import { practices } from './practice';
import { problemsWf2102 } from './exams-wf2102';
import { problemsK2019 } from './exams-k2019';
import { withFormulaSources } from './formula-sources';
import { english } from './course.en';
import { attachVisual } from './visuals';

const topics = [
  ['m1', 'Ruang Linier, Transformasi Linier, dan Matriks'],
  ['m2', 'Sistem Persamaan Linier dan Solusinya'],
  ['m3', 'Fungsi Determinan'],
  ['m4', 'Masalah Eigen'],
  ['m5', 'Diagonalisasi Matriks'],
  ['m6', 'Fungsi Kuadrat'],
  ['m7', 'Solusi Persamaan Diferensial Biasa Tunggal'],
  ['m8', 'Solusi Sistem Persamaan Diferensial Biasa'],
] as const;

const problemsByTopic: Record<string, ProblemItem[]> = {};
for (const bank of [problemsWf2102, problemsK2019]) {
  for (const [topicKey, list] of Object.entries(bank)) {
    problemsByTopic[topicKey] = [
      ...(problemsByTopic[topicKey] ?? []),
      ...list.map(withFormulaSources).map(attachVisual),
    ];
  }
}

const examOrder = (term: string): number => {
  if (term.startsWith('UTS 1')) return 1;
  if (term.startsWith('UTS 2')) return 2;
  if (term.startsWith('UTS')) return 1;
  if (term.startsWith('UAS')) return 3;
  return 4;
};

const modules: CourseModule[] = topics.map(([key, title], index) => ({
  id: `alpd-${key}`,
  code: `M${index + 1}`,
  title,
  items: [
    ...(index === 0 ? [studyGuide] : []),
    attachVisual(materials[key]),
    ...(problemsByTopic[key] ?? []).sort(
      (a, b) =>
        (a.exam?.year ?? 0) - (b.exam?.year ?? 0)
        || examOrder(a.exam?.term ?? '') - examOrder(b.exam?.term ?? '')
        || Number(a.exam?.number ?? 0) - Number(b.exam?.number ?? 0),
    ),
    practices[key],
  ],
}));

export const course: CourseConfig = {
  slug: 'alpd',
  analysisFormat: 'mathematics',
  sourceLanguage: 'id',
  catalog: { status: 'published' },
  curriculum: {
    institution: 'ITB',
    year: 2024,
    placements: [
      {
        programCode: '131',
        programName: { id: 'Teknik Mesin', en: 'Mechanical Engineering' },
        semester: 3,
        sourceUrl: 'https://six.itb.ac.id/pub/kur2024/131',
      },
      {
        programCode: '136',
        programName: { id: 'Teknik Dirgantara', en: 'Aerospace Engineering' },
        semester: 3,
        sourceUrl: 'https://six.itb.ac.id/pub/kur2024/136',
      },
      {
        programCode: '137',
        programName: { id: 'Teknik Material', en: 'Materials Engineering' },
        semester: 3,
        sourceUrl: 'https://six.itb.ac.id/pub/kur2024/137',
      },
    ],
  },
  code: 'WF2102',
  title: 'Aljabar Linear dan Persamaan Diferensial',
  subtitle:
    'Materi 8 bab silabus, latihan 3 tingkat, dan 15 pembahasan soal ujian terpilih (2023 sampai 2025) dari WF2102 serta mata kuliah ekuivalen Kurikulum 2019.',
  domain: 'alpd.tutor.adihnursyam.com',
  semester: 'Semester 3',
  modules,
  translations: { en: english },
};
