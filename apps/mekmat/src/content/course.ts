import type { CourseConfig, CourseModule, LessonItem, LessonTranslation, MaterialItem } from '@tutor/core';
import { materialLabSpecs } from '../simulations/specs';
import { lessonsId, lessonsEn } from './lessons';
import { midtermsId, midtermsEn, midtermTopics } from './midterms';
import { finalsId, finalsEn, finalTopics } from './finals';
import { legacyId, legacyEn, legacyTopics } from './legacy';

const syllabus = 'https://six.itb.ac.id/pub/kur2024/matakuliah/50991';
const archive = 'https://drive.google.com/drive/folders/1WFuQgHL1nSeZkI4rCaqFBnfTmwS4lyUG';
const guide = (en: boolean): MaterialItem => ({
  id: 'mekmat-guide', slug: 'panduan-belajar', kind: 'material', estimatedMinutes: 5,
  title: en ? 'Study guide and exam archive' : 'Panduan belajar dan arsip ujian',
  body: en ? '## Choose a starting point\n\n**By chapter** takes you from a free-body diagram to internal forces, stress or strain, and finally deformation. Use **By exam** for past papers. The 2023 MS2110 problems are selected equivalents, not WF2101 papers.\n\n## Start with a cut\n\nIsolate the part you need. Use equilibrium for reactions and internal resultants. Choose the stress formula based on the load and cross-section. Add compatibility and material behavior when equilibrium alone is not enough. Before reporting an answer, check units and identify the point or face and the sign.\n\n## Study tools\n\nUse the beam, shaft, and Mohr-circle labs to test an assumption before calculating. The diagrams are redrawn and most lab dimensions are illustrative. The notes and sequence on this site are for learning; the exam paper sets its own instructions.'
    + '\n\n[SIX syllabus: WF2101](' + syllabus + ') · [2024 and 2025 papers](' + archive + ')'
    : '## Pilih cara mulai\n\nBuka **Per Bab** untuk belajar dari diagram benda bebas ke gaya dalam, tegangan atau regangan, lalu deformasi. Buka **Per Ujian** untuk mencoba naskah terdahulu. Soal MS2110 tahun 2023 adalah pilihan dari kurikulum ekuivalen, bukan naskah WF2101.\n\n## Mulai dari potongan\n\nIsolasi bagian yang ingin diperiksa. Gunakan keseimbangan untuk menentukan reaksi dan resultan gaya dalam. Pilih rumus tegangan sesuai beban dan bentuk penampang. Jika keseimbangan belum cukup, tambahkan kompatibilitas dan hubungan tegangan–regangan. Sebelum menuliskan hasil, cek satuan serta nyatakan letak dan tandanya.\n\n## Gunakan visual untuk memeriksa dugaan\n\nCoba lab balok, poros, dan lingkaran Mohr sebelum berhitung. Diagram digambar ulang dan dimensi lab bersifat ilustratif. Catatan dan urutan di situs ini membantu belajar, bukan aturan format jawaban ujian.'
    + '\n\n[Silabus WF2101 di SIX](' + syllabus + ') · [Naskah 2024 dan 2025](' + archive + ')',
});

const topics: Record<string, string> = {...midtermTopics, ...finalTopics, ...legacyTopics};
function build(en: boolean): CourseModule[] {
  const chapters = en ? lessonsEn : lessonsId;
  const papers = en ? [...midtermsEn, ...finalsEn, ...legacyEn] : [...midtermsId, ...finalsId, ...legacyId];
  return chapters.map(({ key, title, material, practice }, index) => {
    const simulation = materialLabSpecs(key, en ? 'en' : 'id')[0];
    const items: LessonItem[] = [
      ...(index === 0 ? [guide(en)] : []),
      { ...material, ...(simulation ? { simulation } : {}) },
      ...papers.filter(item => topics[item.id] === key),
      practice,
    ];
    return { id: 'mm-' + key, code: 'M' + (index + 1), title, items };
  });
}
export const course: CourseConfig = {
  slug: 'mekmat', code: 'WF2101', title: 'Mekanika Material',
  subtitle: 'Materi, lab interaktif, latihan, dan pembahasan ujian Teknik Mesin ITB.',
  domain: 'mekmat.tutor.adihnursyam.com', semester: 'Semester 3',
  sourceLanguage: 'id', analysisFormat: 'mechanics', catalog: { status: 'published' },
  curriculum: {
    institution: 'ITB', year: 2024,
    placements: [{ programCode: '131', programName: { id: 'Teknik Mesin', en: 'Mechanical Engineering' }, semester: 3, sourceUrl: 'https://six.itb.ac.id/pub/kur2024/131' },
      { programCode: '136', programName: { id: 'Teknik Dirgantara', en: 'Aerospace Engineering' }, semester: 3, sourceUrl: 'https://six.itb.ac.id/pub/kur2024/136' },
      { programCode: '137', programName: { id: 'Teknik Material', en: 'Materials Engineering' }, semester: 3, sourceUrl: 'https://six.itb.ac.id/pub/kur2024/137' }],
  },
  modules: build(false),
  translations: { en: {
    title: 'Mechanics of Materials',
    subtitle: 'Lessons, interactive labs, practice and worked exam problems.',
    semester: 'Semester 3',
    modules: Object.fromEntries(build(true).map(({id,title,items}) => [id, {
      title, items: Object.fromEntries(items.map(item => [item.id,item as unknown as LessonTranslation])),
    }])),
  }},
};
