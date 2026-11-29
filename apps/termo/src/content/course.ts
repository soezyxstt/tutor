import type { CourseConfig, CourseModule, LessonTranslation, MaterialItem } from '@tutor/core';
import { materials as baseMaterials, practices as basePractices, topicTitles, learningTranslations } from './learning';
import { foundationProblems, foundationTranslations } from './historical-foundations';
import { advancedProblems, advancedTranslations } from './historical-advanced';
import { mockExams as baseMockExams, mockSolutions, mockSolutionTranslations, mockTranslations } from './mock-exams';
import { withPistonLab, withPistonTranslations } from './piston-lab';
import { files } from './references';
import { withExamSource } from './exam-source-text';
import {
  referenceTables, referenceTableTranslations, withReferenceTables, withReferenceTableTranslations,
  withMockReferenceTables, withMockReferenceTableTranslations,
} from './property-tables';

function guideBody(en = false) {
  const links = Object.entries(files).filter(([key]) => !key.includes('2025'))
    .map(([, [title, id]]) => `- [${title}](https://drive.google.com/file/d/${id}/view)`).join('\n');
  return en ? `This course follows MS2103 Engineering Thermodynamics, with 12 topics from system properties to combustion. Start with a material page, check your model choice, then open a worked exam problem using that concept.

## Choose how to study

1. **Materials:** learn the model and its limits through an example and decision checks.
2. **Worked solutions:** follow KNOWN, FIND, SCHEMATIC, GIVEN DATA, ENGINEERING MODELS, and ANALYSIS. Open formula references in each step to trace the method.
3. **Practice:** check decisions, repair an invalid argument, then write an essay with hints and a rubric.
4. **Mock exams:** choose a timed essay attempt or open the solutions to study. In a timed attempt, time keeps running if you close the page; submit before reviewing your work.

## Historical exams and original mocks

The source bank contains **41 main essay questions from 11 exam papers in 2023, 2024, and 2025**, with every available subpart. The folders contain no UP-2 paper for 2023 and no exam paper dated 2026. Older material can support a method; exam questions before 2023 are excluded.

The four original mocks follow the latest available exam: UP-1 has 3 essays in 100 minutes; UP-2 has 3 in 105 minutes; UP-3 has 4 in 120 minutes; UP-4 / UAS has 4 in 180 minutes. Each pack is worth 100 points. **UP-4 and UAS mean the same final exam.** Essay scores require rubric review.

## Read data and figures carefully

The solution identifies supplemental property calculations, missing charts, and conflicts in a source. Handwritten responses are not official answer keys. Use the supplied properties when comparing results; table interpolation may change the final decimals.

Open **Tables** in the top bar for the course reference collection. Large tables open in a side panel; small tables expand beside the relevant material or step. Marked cells show the values used. Interpolation marks both bracketing rows. Each table states whether it is a source excerpt, supplied example data, or a model calculation. Keep the same substance, units, and energy reference throughout a calculation. The source excerpts cover the visible lecture rows; they are not complete textbook appendices.

The 3D piston connects geometry, pressure, temperature, work, and heat to the same gas state. Its color represents **uniform gas temperature**, not a resolved temperature field. Controls select states along a path without prescribing process time. System diagrams and state plots help explain each balance.

## Course sources

${links}

[Updated exams](https://drive.google.com/drive/folders/18VztTsVNGiSUejMh_zq2z2nNdcrTfDx4) · [Updated materials](https://drive.google.com/drive/folders/1N3OT7P5bkKpzjlorctPk15_VkJJvA0sg) · [Older exam archive](https://drive.google.com/drive/folders/1WSIM2nr1DYSA-PsRfx8MkUtaFsfGMplQ) · [Older materials](https://drive.google.com/drive/folders/1cKDOjf8zV9M4P5dBToKmM6rRBFJrbmlm)` : `Paket ini mengikuti Termodinamika Teknik MS2103, dengan 12 bab dari sifat sistem sampai pembakaran. Mulai dari materi, periksa pilihan model, lalu buka pembahasan ujian yang memakai konsep tersebut.

## Pilih cara belajar

1. **Materi:** pahami model dan batasnya lewat contoh serta cek keputusan.
2. **Pembahasan:** ikuti KNOWN, FIND, SCHEMATIC, GIVEN DATA, ENGINEERING MODELS, dan ANALYSIS. Buka rujukan rumus pada tiap langkah untuk menelusuri cara hitung.
3. **Latihan:** cek keputusan, perbaiki alasan yang keliru, lalu tulis esai dengan petunjuk dan rubrik.
4. **Mock-up:** pilih sesi esai dengan batas waktu atau buka pembahasan untuk belajar. Dalam sesi ujian, waktu tetap berjalan jika halaman ditutup; akhiri sesi sebelum meninjau jawaban.

## Ujian asli dan mock baru

Bank sumber memuat **41 soal utama berbentuk esai dari 11 naskah ujian tahun 2023, 2024, dan 2025**, lengkap dengan semua subsoal yang tersedia. Folder sumber tidak memuat UP-2 tahun 2023 maupun naskah ujian bertahun 2026. Materi lama boleh mendukung cara hitung; paket ini tidak memakai soal ujian sebelum 2023.

Empat mock baru mengikuti ujian terbaru yang tersedia: UP-1 berisi 3 esai dalam 100 menit; UP-2 berisi 3 esai dalam 105 menit; UP-3 berisi 4 esai dalam 120 menit; UP-4 / UAS berisi 4 esai dalam 180 menit. Tiap paket bernilai 100 poin. **UP-4 dan UAS berarti ujian akhir yang sama.** Gunakan rubrik untuk menilai esai.

## Baca data dan gambar dengan teliti

Pembahasan menandai hitungan sifat tambahan, bagan yang tidak tersedia, dan data sumber yang bertentangan. Tulisan tangan pada naskah bukan kunci resmi. Pakai data sifat yang tersedia saat membandingkan hasil; interpolasi tabel bisa mengubah angka terakhir.

Buka **Tabel** pada bilah atas untuk melihat kumpulan rujukan mata kuliah. Tabel besar membuka panel samping; tabel kecil bisa dibuka di dekat materi atau langkah yang memakainya. Sel bertanda menunjukkan nilai yang dipakai. Interpolasi menandai kedua baris pembatas. Tiap tabel menyebut asalnya: cuplikan sumber, data contoh, atau hasil model. Pertahankan zat, satuan, dan acuan energi yang sama sepanjang hitungan. Cuplikan sumber hanya memuat baris yang terlihat pada slide, bukan lampiran buku lengkap.

Piston 3D menghubungkan geometri, tekanan, suhu, kerja, dan kalor dengan satu keadaan gas yang sama. Warnanya menyatakan **suhu gas seragam**, bukan medan suhu hasil hitungan ruang. Kontrol memilih keadaan sepanjang lintasan tanpa menetapkan waktu proses. Skema sistem dan grafik keadaan membantu membaca tiap neraca.

## Sumber kuliah

${links}

[Ujian kurikulum baru](https://drive.google.com/drive/folders/18VztTsVNGiSUejMh_zq2z2nNdcrTfDx4) · [Materi kurikulum baru](https://drive.google.com/drive/folders/1N3OT7P5bkKpzjlorctPk15_VkJJvA0sg) · [Arsip ujian lama](https://drive.google.com/drive/folders/1WSIM2nr1DYSA-PsRfx8MkUtaFsfGMplQ) · [Materi lama](https://drive.google.com/drive/folders/1cKDOjf8zV9M4P5dBToKmM6rRBFJrbmlm)`;
}
const guide: MaterialItem = {
  id: 'termo-guide', kind: 'material', slug: 'panduan-belajar', title: 'Mulai belajar Termodinamika', estimatedMinutes: 5,
  examHook: { prompt: 'Data sudah lengkap. Batas sistem dan model mana yang harus kamu pilih?', targetOutcome: 'Pilih alur belajar dan baca sumber sebelum menghitung.' },
  body: guideBody(), checkpoints: ['Saya tahu cara membuka materi, pembahasan, latihan, dan mock.', 'Saya akan memeriksa model serta sumber sifat sebelum menghitung.'],
};
const guideTranslation: LessonTranslation = {
  title: 'Start learning Thermodynamics', body: guideBody(true),
  examHook: { prompt: 'The data are complete. Which boundary and model should you choose?', targetOutcome: 'Choose a study route and read sources before calculating.' },
  checkpoints: ['I know how to open materials, worked solutions, practice, and mocks.', 'I will check the model and property source before calculating.'],
};
const materials = withReferenceTables(withPistonLab(baseMaterials));
const practices = withReferenceTables(basePractices);
const allSolutions = withReferenceTables([...[...foundationProblems, ...advancedProblems].map(withExamSource), ...mockSolutions]);
const mockExams = withMockReferenceTables(baseMockExams);
const lessons: Record<string, LessonTranslation> = withReferenceTableTranslations({
  ...withPistonTranslations(learningTranslations), ...foundationTranslations, ...advancedTranslations,
  ...mockSolutionTranslations, [guide.id]: guideTranslation,
});
const modules: CourseModule[] = topicTitles.map(([title], i) => ({
  id: `termo-m${String(i + 1).padStart(2, '0')}`, code: `M${i + 1}`, title,
  items: [
    ...(i === 0 ? [guide] : []), materials[i],
    ...allSolutions.filter(p => p.tags?.find(tag => /^m\d\d$/.test(tag)) === `m${String(i + 1).padStart(2, '0')}`)
      .sort((a, b) => (a.exam?.year ?? 9999) - (b.exam?.year ?? 9999) || (a.exam?.term ?? '').localeCompare(b.exam?.term ?? '') || (a.exam?.number ?? 0) - (b.exam?.number ?? 0)),
    practices[i],
  ],
}));
export const course: CourseConfig = {
  slug: 'termo', code: 'MS2103', title: 'Termodinamika Teknik',
  subtitle: '12 bab, esai ujian 2023 sampai 2025, dan empat mock UP-1 hingga UAS.',
  domain: 'termo.tutor.adihnursyam.com', semester: 'Semester 3',
  sourceLanguage: 'id', analysisFormat: 'thermal-fluid', catalog: { status: 'published' },
  curriculum: {
    institution: 'ITB', year: 2024,
    placements: [{ programCode: '131', programName: { id: 'Teknik Mesin', en: 'Mechanical Engineering' }, semester: 3, sourceUrl: 'https://six.itb.ac.id/pub/kur2024/131' }],
  },
  modules, mockExams, referenceTables,
  translations: { en: {
    title: 'Engineering Thermodynamics', subtitle: '12 topics, exam essays from 2023 through 2025, and four mocks from UP-1 to the final exam.', semester: 'Semester 3',
    modules: Object.fromEntries(modules.map((module, i) => [module.id, {
      title: topicTitles[i][1], items: Object.fromEntries(module.items.map(item => [item.id, lessons[item.id]])),
    }])), mockExams: withMockReferenceTableTranslations(mockTranslations), referenceTables: referenceTableTranslations,
  } },
};
