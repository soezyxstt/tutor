import type { LessonTranslation, MockExam, MockExamTranslation } from '@tutor/core';
import { foundationMockSeeds } from './mock-foundations';
import { advancedMockSeeds } from './mock-advanced';
import { mockProblem, mockQuestion } from './mock-common';
import { ref } from './references';
import { textOverlay } from './translation';

export const mockSeeds = [...foundationMockSeeds, ...advancedMockSeeds];
export const mockSolutions = mockSeeds.map(seed => mockProblem(seed));
export const mockSolutionTranslations: Record<string, LessonTranslation> = Object.fromEntries(
  mockSeeds.map(seed => {
    const p = mockProblem(seed, true);
    return [p.id, textOverlay({ ...p, simulations: p.simulations?.map(plot => ({
      ...plot, title: `State diagram: ${String(plot.data?.plot ?? '')}`,
      caption: 'Plotted states use the supplied property model. Solid paths follow the stated process; isolated states do not prescribe a path between them.',
    })) }) as LessonTranslation];
  }),
);

function buildExam(term: number, en = false): MockExam {
  const selected = mockSeeds.filter(seed => seed.term === term);
  const title = term === 4 ? 'UP-4 / UAS' : `UP-${term}`;
  const topics = [
    ['', ''],
    ['sifat zat dan neraca energi', 'properties and energy balances'],
    ['entropi, eksergi, dan batas kinerja', 'entropy, exergy, and performance limits'],
    ['siklus daya dan refrigerasi', 'power and refrigeration cycles'],
    ['udara lembap dan pembakaran', 'humid air and combustion'],
  ][term][en ? 1 : 0];
  const sourceKey = (['up12025', 'up22025', 'up32025', 'uas2025'] as const)[term - 1];
  return {
    id: `termo-mock-up${term}`, title: `Mock-up ${title}: ${topics}`, term: `UP-${term}`,
    ...(term === 4 ? { aliases: ['UAS'] } : {}), revision: 1,
    durationMinutes: [0, 100, 105, 120, 180][term],
    description: en
      ? `${selected.length} original essay questions, worth 100 points in total. Topics, format, and reasoning demands follow the 2025 exam. Property data are supplied in the questions.`
      : `${selected.length} soal esai baru, total 100 poin. Topik, bentuk, dan tuntutan nalar mengikuti ujian 2025. Data sifat tersedia dalam soal.`,
    instructions: en ? [
      'Use KNOWN, FIND, SCHEMATIC, GIVEN DATA, ENGINEERING MODELS, and ANALYSIS. Show the boundary, assumptions, equations, units, and checks.',
      'Use the supplied property values. A temperature-dependent practice-gas model is stated where needed; it is not an official air table.',
      'Answer every subpart. Your answers are saved on this device; the timer keeps running if you leave the page.',
      'After submission, compare your work with the rubric and full solution. Essay scores require review; they are not awarded automatically.',
    ] : [
      'Gunakan KNOWN, FIND, SCHEMATIC, GIVEN DATA, ENGINEERING MODELS, dan ANALYSIS. Tunjukkan batas sistem, asumsi, persamaan, satuan, dan pemeriksaan hasil.',
      'Pakai nilai sifat yang tersedia. Model gas latihan dengan kalor jenis bergantung suhu dinyatakan pada soal terkait; model itu bukan tabel udara resmi.',
      'Jawab semua subsoal. Perangkat ini menyimpan jawabanmu; waktu tetap berjalan saat kamu meninggalkan halaman.',
      'Setelah selesai, bandingkan jawaban dengan rubrik dan pembahasan lengkap. Nilai esai memerlukan penilaian, bukan skor otomatis.',
    ],
    formulaSheet: (en ? '## Balance and unit reminders\n\n' : '## Pengingat neraca dan satuan\n\n') + String.raw`$$\Delta U+\Delta KE+\Delta PE=Q-W,\qquad W_b=\int p\,dV.$$

$$q-w=h_2-h_1+\frac{V_2^2-V_1^2}{2000}+\frac{g(z_2-z_1)}{1000}\quad[\mathrm{kJ/kg}].$$

$$S_2-S_1=\int\frac{\delta Q}{T_b}+S_{\mathrm{gen}},\qquad E_D=T_0S_{\mathrm{gen}}.$$

$$y=y_f+x(y_g-y_f),\qquad T_K=T_{^\circ C}+273.15,\qquad T_{^\circ R}=1.8T_K.$$

` + (en ? 'Heat into the system and work out are positive. Use absolute pressure for property relations. The flow expression uses velocities in m/s and elevations in m. This practice sheet does not reproduce an official exam aid.' : 'Kalor masuk dan kerja keluar bernilai positif. Pakai tekanan absolut pada hubungan sifat. Persamaan aliran memakai kecepatan dalam m/s dan tinggi dalam m. Lembar latihan ini bukan salinan lembar bantuan resmi ujian.'),
    sources: [ref(sourceKey, term === 1 || term === 4 ? [1, 2] : [1], en ? 'Reference for topic coverage, essay structure, and duration. Mock questions and data are newly authored.' : 'Acuan topik, bentuk esai, dan durasi. Pertanyaan serta angka mock disusun baru.')],
    questions: selected.map(seed => mockQuestion(seed, en)),
  };
}

export const mockExams = [1, 2, 3, 4].map(term => buildExam(term));
export const mockTranslations: Record<string, MockExamTranslation> = Object.fromEntries(
  [1, 2, 3, 4].map(term => [mockExams[term - 1].id, textOverlay(buildExam(term, true)) as MockExamTranslation]),
);
