import type { CourseConfig, CourseModule, LessonTranslation, MaterialItem } from '@tutor/core';
import { materials as baseMaterials, practices, materialTranslations, topicLabels } from './materials';
import { withThermalLabs, withThermalLabTranslations } from './thermal-labs';
import { withSpatialMaterials, withSpatialMaterialTranslations, withSpatialProblems, withSpatialProblemTranslations } from './spatial-labs';
import { historicalProblems, historicalTranslations } from './historical';
import { addHistoricalExamEvidence } from './historical-exam-sources';
import { addExamFormulaSources, addExamFormulaTranslations } from './historical-exam-formulas';
import { up12MockExams, up12MockTranslations, up12MockSolutions, up12MockSolutionTranslations } from './mock-up12';
import { up3MockExams, up3Solutions } from './mock-up3';
import { up3MockTranslations, up3SolutionTranslations } from './mock-up3.en';
import { up4MockExams, up4Solutions } from './mock-up4';
import { up4MockTranslations, up4SolutionTranslations } from './mock-up4.en';
import { up4ChoiceExam, up4ChoiceTranslation, up4ChoiceSeeds, up4ChoiceSolutions, up4ChoiceSolutionTranslations } from './mock-up4-choice';
import { materialFiles } from './source-files';
import { withHeatReferenceTables } from './property-tables';

const supplemental = [
  ['Persiapan UAS Perpan', '10zbZND0AhKTnT8JFNrW9KhFwpsj3DUgS'],
  ['Persiapan UTS 3 MC Perpan', '10zsSIHVoHeSvDlp1AwThN9oPtlmYvwBa'],
  ['Persiapan UTS 2 MC Perpan', '110PuQtgq3bPUIt1qaN6IKU32voAs4Eqp'],
];
const lectureLinks = (en: boolean) => Object.entries(materialFiles).map(([n, f]) => `- [${en ? 'Lecture' : 'Materi'} ${n}: ${f.title}](${f.url})`).join('\n');
const supplementLinks = supplemental.map(([title, id]) => `- [${title}](https://drive.google.com/file/d/${id}/view)`).join('\n');
const guide: MaterialItem = {
  id: 'ht-guide', kind: 'material', slug: 'panduan-belajar', title: 'Mulai belajar Heat Transfer', estimatedMinutes: 5,
  examHook: { prompt: 'Rumus sudah tersedia, tetapi bagaimana memilih model yang sesuai dengan soal?', targetOutcome: 'Susun alasan, model, dan pemeriksaan sebelum menghitung.' },
  body: `Paket ini mengikuti 16 bagian materi MS3103. Mulai dari bab yang ingin kamu pelajari, lalu buka pembahasan ujian yang memakai konsep itu. **Per Ujian** mengumpulkan soal UP-1 sampai UP-4 tahun 2024 dan 2025. **UP-4 dan UAS adalah ujian yang sama.**

## Pilih cara belajar

1. **Materi:** kenali keadaan fisik, hubungan utama, dan syarat model. Cek keputusanmu lewat soal singkat.
2. **Pembahasan:** ikuti KNOWN, FIND, SCHEMATIC, GIVEN DATA, ENGINEERING MODELS, dan ANALYSIS. Buka langkah serta rujukan rumus saat perlu.
3. **Latihan:** nilai pilihan model, periksa langkah yang salah, lalu jelaskan alur sendiri.
4. **Mock-up:** pilih mengerjakan ujian atau langsung membaca pembahasan. Saat ujian, jawaban tersimpan pada perangkat ini dan waktu tetap berjalan saat halaman ditutup. Mode belajar membuka analisis tiap opsi, diagram, dan solusi tanpa perlu menjawab.

## Paket mock-up

- UP-1: 40 pilihan ganda dalam 50 menit tentang mekanisme kalor, neraca energi, konduksi, pembangkitan, dan sirip. Paket esai memuat dua soal dengan target latihan 60 menit.
- UP-2: 40 pilihan ganda dalam 50 menit tentang konduksi transien, lapisan batas, serta konveksi luar dan dalam. Paket esai memuat dua soal dengan target latihan 60 menit.
- UP-3: 40 pilihan ganda dalam 60 menit, serta empat paket yang masing-masing berisi dua esai dalam 60 menit. Isi dan pasangan esai mengikuti mock-up Perpan sebelumnya.
- UP-4 / UAS pilihan ganda: 40 soal radiasi dan perpindahan massa dalam 50 menit, total 100 poin. Pola penalaran mengikuti PG UP-1 dan UP-2. Setiap soal memiliki pembahasan lengkap, lewat mode belajar atau setelah ujian selesai.
- UP-4 / UAS A: dua esai radiasi dan difusi transien dalam 60 menit, mengikuti pola ujian 2024.
- UP-4 / UAS B: dua esai ruang radiasi dan difusi dengan reaksi dalam 70 menit, mengikuti pola ujian 2025.

Mock-up adalah latihan dengan data tersendiri. Jumlah 40 soal UP-1 dan UP-2 menyesuaikan latihan; naskah PG asli memuat 38, 42, atau 40 soal. Waktu esai UP-1 dan UP-2 merupakan target latihan, bukan durasi resmi. Nilai otomatis hanya berlaku untuk pilihan ganda. Gunakan rubrik dan pembahasan untuk menilai alur esai.

## Baca sumber dengan teliti

Pembahasan mencakup 120 soal pilihan ganda dan 16 esai dari berkas ujian 2024 dan 2025. Beberapa soal pilihan ganda memiliki lebih dari satu opsi benar. Nomor soal mengikuti naskah, termasuk nomor yang mulai dari 5 setelah kolom identitas. Jawaban tulisan tangan tidak menjadi kunci.

Jika data kurang atau satuan naskah tidak konsisten, pembahasan menjelaskan batas atau koreksinya. Angka hasil hitung bukan kunci resmi dosen. Naskah asli dapat dibuka lewat rujukan pada tiap soal.

${lectureLinks(false)}

Catatan persiapan berikut memuat ringkasan dan rujukan tambahan. Gunakan sebagai pendamping; catatan tersebut juga mengingatkan bahwa jawaban lama belum tentu benar.

${supplementLinks}

[Folder materi](https://drive.google.com/drive/folders/1idHNUWU1Ab8qKmtFLB0dvlQ1Fq_tWt6R) · [Folder soal](https://drive.google.com/drive/folders/1D_ghZ_gMZo8P6lR0bOLjwq7hufkUnEUI) · [Sumber mock-up UP-3](https://perpan.pages.dev/mock-up3)`,
  checkpoints: ['Saya memahami beda belajar, latihan, dan mock-up.', 'Saya akan memeriksa syarat rumus sebelum menghitung.'],
};
const guideTranslation: LessonTranslation = {
  title: 'Start learning Heat Transfer',
  examHook: { prompt: 'The formulas are available, but how do you choose the model that fits the question?', targetOutcome: 'Set out the reasoning, model, and checks before calculating.' },
  body: `This course follows 16 MS3103 lecture files. Start with the topic you need, then open an exam solution using that concept. **By exam** groups UP-1 through UP-4 questions from 2024 and 2025. **UP-4 and UAS refer to the same final exam.**

## Choose how to study

1. **Materials:** understand the physical situation, main relation, and model conditions. Test your decisions with a short question.
2. **Worked solutions:** follow KNOWN, FIND, SCHEMATIC, GIVEN DATA, ENGINEERING MODELS, and ANALYSIS. Open steps and formula references when needed.
3. **Practice:** assess model choices, find an invalid step, then explain the approach yourself.
4. **Mock exams:** take a timed exam or read the solutions directly. Exam answers are saved on this device and time keeps running if you close the page. Study mode opens every option’s reasoning, diagrams, and worked solutions without requiring answers.

## Mock exam packs

- UP-1: 40 multiple-choice questions in 50 minutes on heat-transfer modes, energy balances, conduction, generation, and fins. The essay pack has two questions with a 60-minute practice target.
- UP-2: 40 multiple-choice questions in 50 minutes on transient conduction, boundary layers, and external and internal convection. The essay pack has two questions with a 60-minute practice target.
- UP-3: 40 multiple-choice questions in 60 minutes, plus four packs of two essays in 60 minutes each. Content and essay pairings follow the earlier Perpan mock.
- UP-4 / UAS multiple choice: 40 radiation and mass-transfer questions in 50 minutes, worth 100 points. Reasoning patterns follow UP-1 and UP-2 MC papers. Every question has a full worked solution in study mode or after the timed attempt ends.
- UP-4 / UAS A: two essays on radiation and transient diffusion in 60 minutes, following the 2024 format.
- UP-4 / UAS B: two essays on a radiation enclosure and diffusion with reaction in 70 minutes, following the 2025 format.

Mock exams are practice with their own data. UP-1 and UP-2 use a 40-question practice format; the original MC papers have 38, 42, or 40 questions. Their essay timing is a practice target, not an official duration. Automatic scores apply only to multiple-choice questions. Use the rubric and worked solution to assess essay reasoning.

## Read sources carefully

The worked bank covers 120 multiple-choice questions and 16 essays from the 2024 and 2025 exam files. Some source multiple-choice questions allow multiple correct options. Question numbers follow the papers, including papers starting at 5 after identity fields. Handwritten responses are not treated as answer keys.

When data are missing or printed units conflict, the solution explains the limitation or correction. Calculated results are not official instructor keys. Each question links to its source paper.

${lectureLinks(true)}

The preparation notes below contain summaries and additional references. Use them as companions; the notes also warn that previous answers may be wrong.

${supplementLinks}

[Lecture folder](https://drive.google.com/drive/folders/1idHNUWU1Ab8qKmtFLB0dvlQ1Fq_tWt6R) · [Exam folder](https://drive.google.com/drive/folders/1D_ghZ_gMZo8P6lR0bOLjwq7hufkUnEUI) · [UP-3 mock source](https://perpan.pages.dev/mock-up3)`,
  checkpoints: ['I understand the difference between studying, practice, and mock exams.', 'I will check formula conditions before calculating.'],
};

const mockSolutionModule: Record<string, number> = {
  ...Object.fromEntries(up12MockSolutions.map(solution => [solution.id, Number(solution.tags?.find(tag => /^m\d{2}$/.test(tag))?.slice(1))])),
  'up3-es01': 11, 'up3-es02': 11, 'up3-es03': 12, 'up3-es04': 12,
  'up3-es05': 12, 'up3-es06': 12, 'up3-es07': 13, 'up3-es08': 13,
  'ht-up4-a-radiation': 15, 'ht-up4-b-enclosure': 15,
  'ht-up4-a-diffusion': 16, 'ht-up4-b-reaction': 16,
  ...Object.fromEntries(up4ChoiceSeeds.map((seed, index) => [up4ChoiceSolutions[index].id, seed.module])),
};
const mockSolutions = [...up12MockSolutions, ...up3Solutions, ...up4Solutions, ...up4ChoiceSolutions];
const materials = withSpatialMaterials(withThermalLabs(baseMaterials));
const sourceProblems = addExamFormulaSources(withSpatialProblems(addHistoricalExamEvidence(historicalProblems)));
const lessonsById: Record<string, LessonTranslation> = {
  ...up12MockSolutionTranslations,
  ...withSpatialMaterialTranslations(withThermalLabTranslations(materialTranslations)), ...addExamFormulaTranslations(withSpatialProblemTranslations(historicalTranslations)), ...up3SolutionTranslations, ...up4SolutionTranslations, ...up4ChoiceSolutionTranslations,
  [guide.id]: guideTranslation,
};
const modules: CourseModule[] = topicLabels.map((topic, index) => ({
  id: topic.id, code: topic.code, title: topic.title,
  items: [
    ...(index === 0 ? [guide] : []), materials[index],
    ...sourceProblems.filter((problem) => problem.tags?.includes(`m${String(index + 1).padStart(2, '0')}`))
      .sort((a, b) => (a.exam?.year ?? 0) - (b.exam?.year ?? 0) || (a.exam?.term ?? '').localeCompare(b.exam?.term ?? '') || (a.exam?.number ?? 0) - (b.exam?.number ?? 0)),
    practices[index], ...mockSolutions.filter((problem) => mockSolutionModule[problem.id] === index + 1),
  ],
}));

export const course: CourseConfig = withHeatReferenceTables({
  slug: 'heat-transfer', code: 'MS3103', title: 'Perpindahan Panas dan Massa',
  subtitle: '16 bab, pembahasan ujian 2024 dan 2025, serta mock-up UP-1 sampai UP-4/UAS.',
  domain: 'perpan.tutor.adihnursyam.com', semester: 'Semester 5',
  sourceLanguage: 'id', analysisFormat: 'thermal-fluid', catalog: { status: 'published' },
  curriculum: {
    institution: 'ITB', year: 2024,
    placements: [{ programCode: '131', programName: { id: 'Teknik Mesin', en: 'Mechanical Engineering' }, semester: 5, sourceUrl: 'https://six.itb.ac.id/pub/kur2024/131' }],
  },
  modules, mockExams: [...up12MockExams, ...up3MockExams, up4ChoiceExam, ...up4MockExams],
  translations: { en: {
    title: 'Heat and Mass Transfer', subtitle: '16 topics, 2024 and 2025 exam solutions, and UP-1 through UP-4/UAS mock exams.', semester: 'Semester 5',
    modules: Object.fromEntries(modules.map((module, index) => [module.id, {
      title: topicLabels[index].en, items: Object.fromEntries(module.items.map((item) => [item.id, lessonsById[item.id]])),
    }])),
    mockExams: { ...up12MockTranslations, ...up3MockTranslations, [up4ChoiceExam.id]: up4ChoiceTranslation, ...up4MockTranslations },
  } },
});
