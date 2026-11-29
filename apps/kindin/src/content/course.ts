import type { CourseConfig, CourseModule, LessonItem, LessonTranslation, MaterialItem, ProblemItem, SimulationSpec } from '@tutor/core';
import { introReference, lesson, practice, topics } from './lessons';
import { uts1Id, uts1En } from './uts1';
import { uts2Id, uts2En } from './uts2';
import { uasId, uasEn } from './uas';
import { legacy1Id, legacy1En } from './legacy1';
import { legacy2Id, legacy2En } from './legacy2';

const examsID = [...uts1Id, ...uts2Id, ...uasId, ...legacy1Id, ...legacy2Id];
const examsEN = [...uts1En, ...uts2En, ...uasEn, ...legacy1En, ...legacy2En];
const examEN = new Map(examsEN.map((item) => [item.id, item]));

const crank = (l: 0 | 1): SimulationSpec => ({
  id: 'kd-slider-crank', type: 'kindin-slider-crank', title: l ? 'Slider-crank: position, velocity, and acceleration' : 'Slider-crank: posisi, kecepatan, dan percepatan',
  caption: l ? 'Illustrative model: 80 mm crank, 240 mm connecting rod, horizontal slider.' : 'Model ilustrasi: engkol 80 mm, batang penghubung 240 mm, peluncur mendatar.',
  defaultPlaying: false, params: [{ key: 'omega', label: l ? 'Crank angular speed' : 'Kecepatan sudut engkol', unit: 'rad/s', min: .5, max: 4, step: .1, defaultValue: 2 }],
});
const guide = (l: 0 | 1): MaterialItem => ({
  id: 'kd-guide', slug: 'panduan-belajar', kind: 'material', title: l ? 'Study guide and exam coverage' : 'Panduan belajar dan cakupan ujian', estimatedMinutes: 5,
  body: (l ? `Start with **By chapter** if you’re learning a method. Use **By exam** for past papers. Each worked problem separates the physical model from the equations, and the original source stays linked.

## Which approach fits the question?

1. **Position, velocity, or acceleration?** Begin with geometry, then differentiate the motion constraints. A zero velocity at one instant does not imply zero acceleration.
2. **A force or acceleration at the current instant?** Isolate the body in a free-body diagram. Use force and moment balances, then bring in the kinematic constraints.
3. **A speed after a given displacement, or a velocity after a force acts for a time?** Try work–energy for displacement, impulse–momentum for time, and Lagrange's equations for constrained systems with convenient independent coordinates.

## Source papers

| Academic year group | Midterm 1 | Midterm 2 | Final |
| --- | --- | --- | --- |
| 2024/25 | 4 problems | 4 problems | A1–A10 and B1–B2 |
| 2025/26 | 4 problems | 4 problems | Not supplied |

The optional 2023 MS2111 exercises are grouped separately. Midterm 1 question 1 has figures and mirrors the MS2105 window-linkage task. Midterm 2 question 2 is a clearly marked adaptation: its figure is missing, so the geometry and angle convention are stated rather than reconstructed as if they were known. The other questions were not included.

The diagrams are redrawn, not scans. Model assumptions and inconsistencies in question data are stated where they affect the answer. The notes linked below show the original syllabus.`
 : `Mulai dari **Per Bab** untuk belajar satu metode. Pilih **Per Ujian** untuk membuka pembahasan naskah terdahulu. Setiap pembahasan memisahkan model fisik dari hitungannya, dan tautan naskah tetap tersedia.

## Metode mana yang cocok?

1. **Posisi, kecepatan, atau percepatan?** Mulai dari geometri, lalu turunkan kendala gerak. Kecepatan nol sesaat tidak berarti percepatannya nol.
2. **Gaya atau percepatan pada suatu saat?** Isolasi benda pada diagram benda bebas. Tulis neraca gaya dan momen, lalu hubungkan dengan kendala gerak.
3. **Kelajuan setelah berpindah sejauh tertentu atau kecepatan setelah gaya bekerja selama selang waktu?** Coba kerja–energi untuk perpindahan, impuls–momentum untuk waktu, dan Lagrange bila koordinat bebas memudahkan analisis kendala.

## Naskah yang tersedia

| Tahun akademik | UTS 1 | UTS 2 | UAS |
| --- | --- | --- | --- |
| 2024/25 | 4 soal | 4 soal | A1–A10 dan B1–B2 |
| 2025/26 | 4 soal | 4 soal | Tidak tersedia di sumber |

Latihan tambahan MS2111 tahun 2023 ditampilkan terpisah. UTS 1 no. 1 masih memiliki gambar dan sejalan dengan soal engsel jendela MS2105. UTS 2 no. 2 ditandai sebagai adaptasi: karena gambarnya tidak tersedia, geometri dan konvensi sudut dinyatakan sebagai model latihan, bukan dugaan jawaban resmi. Soal lain tidak dimasukkan.

Diagram digambar ulang, bukan salinan pindai. Asumsi model dan ketidakkonsistenan data soal dicatat jika memengaruhi jawaban. Catatan di bawah menautkan silabus asli.`)
    + (l ? '\n\nCourse introduction: ' : '\n\nPengantar mata kuliah: ') + introReference + '.',
});
const keysByPaper: Record<string, string[]> = {
  '2024:UTS 1': ['particle','energy','mechanism','rigid-motion'],
  '2025:UTS 1': ['rigid-motion','particle','rigid-motion','mechanism'],
  '2024:UTS 2': ['force','energy','impulse','lagrange'],
  '2025:UTS 2': ['impulse','force','energy','lagrange'],
  '2023:UTS 1 · MS2111': ['mechanism'],
  '2023:Adaptasi UTS 2 · MS2111': ['force'],
  '2024:UAS': ['rigid-motion','rigid-motion','rigid-motion','rigid-motion','force','force','energy','impulse','energy','lagrange','force','energy'],
};
function assign(bank: ProblemItem[]) {
  const counters = new Map<string, number>();
  return bank.map(item => {
    const exam = item.exam!;
    const paper = `${exam.year}:${exam.term}`;
    const offset = counters.get(paper) ?? 0;
    counters.set(paper, offset+1);
    return [item, keysByPaper[paper]?.[offset] ?? 'rigid-motion'] as const;
  });
}
function buildContent(l: 0 | 1): CourseModule[] {
  const grouped = assign(examsID);
  return topics.map((topic, index) => {
    const material = lesson(topic, l);
    if (topic.key === 'computational') material.simulation = crank(l);
    const items: LessonItem[] = [
      ...(index === 0 ? [guide(l)] : []),
      material,
      ...grouped.filter(([,key])=>key === topic.key).map(([item]) => l ? examEN.get(item.id) ?? item : item),
      practice(topic, l),
    ];
    return { id: 'kd-'+topic.key, code: 'M'+(index+1), title: topic.title[l], items };
  });
}

const modules = buildContent(0);
export const course: CourseConfig = {
  slug: 'kindin', code: 'MS2105', sourceLanguage: 'id', analysisFormat: 'mechanics',
  title: 'Kinematika dan Dinamika', subtitle: 'Materi, latihan konsep, dan pembahasan MS2105 dari UTS dan UAS.',
  semester: 'Semester 3', domain: 'kindin.tutor.adihnursyam.com', catalog: { status: 'published' },
  curriculum: {
    institution: 'ITB', year: 2024,
    placements: [{ programCode: '131', programName: { id: 'Teknik Mesin', en: 'Mechanical Engineering' }, semester: 3, sourceUrl: 'https://six.itb.ac.id/pub/kur2024/131' }],
  },
  modules,
  translations: { en: {
    title: 'Kinematics and Dynamics', subtitle: 'MS2105 lessons, concept practice, and worked exam problems.', semester: 'Semester 3',
    modules: Object.fromEntries(buildContent(1).map(module => [module.id, {
      title: module.title,
      items: Object.fromEntries(module.items.map(item => [item.id, item as unknown as LessonTranslation])),
    }])),
  } },
};
