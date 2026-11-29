import type { CourseConfig, ReferenceTable, ReferenceTableUse } from '../../src/types/course';

export const interpolationUse: ReferenceTableUse = {
  tableId: 'fluid-properties',
  caption: 'Interpolasi pada $T=320\\,\\mathrm K$ memakai kedua baris pembatas.',
  highlights: [
    { rowId: 't300', columnIds: ['conductivity', 'viscosity'] },
    { rowId: 't350', columnIds: ['conductivity', 'viscosity'] },
  ],
};

export const fixtureTables: ReferenceTable[] = [
  {
    id: 'fluid-properties', title: 'Data sifat latihan', description: 'Dua suhu mengapit kondisi yang ditinjau.',
    presentation: 'sheet', provenance: 'problem-data', examAvailable: true, rowLabel: 'Keadaan',
    columns: [
      { id: 'temperature', label: '$T$', unit: '$\\mathrm K$' },
      { id: 'conductivity', label: '$k$', unit: '$\\mathrm{W/(m\\,K)}$' },
      { id: 'viscosity', label: '$\\nu$', unit: '$\\mathrm{m^2/s}$' },
    ],
    rows: [
      { id: 't300', label: 'Batas bawah', values: { temperature: '$300$', conductivity: '$0.02630$', viscosity: '$15.89\\times10^{-6}$' } },
      { id: 't350', label: 'Batas atas', values: { temperature: '$350$', conductivity: '$0.03000$', viscosity: '$20.92\\times10^{-6}$' } },
    ],
    sources: [{ label: 'Sumber latihan untuk uji', url: 'https://example.com/reference-fixture.pdf', pages: [2, 3], note: 'Data buatan untuk uji UI; bukan tabel sifat produksi.' }],
    notes: ['Pertahankan presisi angka yang diberikan.'],
  },
  {
    id: 'constants', title: 'Konstanta latihan', presentation: 'inline', provenance: 'problem-data', examAvailable: true,
    columns: [{ id: 'value', label: 'Nilai', unit: '$\\mathrm{m/s^2}$' }],
    rows: [{ id: 'gravity', label: '$g$', values: { value: '$9.81$' } }],
    sources: [{ label: 'Konstanta yang diberikan soal uji', url: 'https://example.com/reference-fixture.pdf', pages: [1] }],
  },
  {
    id: 'solution-data', title: 'Data pembahasan', presentation: 'sheet', provenance: 'model-data', examAvailable: false,
    columns: [{ id: 'answer', label: 'Hasil model' }],
    rows: [{ id: 'solved', label: 'Hasil', values: { answer: 'PRIVATE_TABLE_VALUE' } }],
    sources: [{ label: 'Model untuk uji akses', url: 'https://example.com/model-fixture', note: 'Data ini khusus pembahasan.' }],
  },
];

const constantUse: ReferenceTableUse = { tableId: 'constants', highlights: [{ rowId: 'gravity', columnIds: ['value'] }] };

export function referenceTableCourse(): CourseConfig {
  return {
    slug: 'reference-test', code: 'QA01', title: 'Kelas uji', subtitle: 'Uji tabel', domain: 'test.example', sourceLanguage: 'id',
    referenceTables: structuredClone(fixtureTables),
    modules: [{ id: 'm1', title: 'Sifat', items: [
      { id: 'lesson', kind: 'material', slug: 'lesson', title: 'Sifat fluida', body: 'Baca data sebelum menghitung.', referenceTables: [interpolationUse, constantUse] },
      { id: 'problem', kind: 'problem', slug: 'problem', title: 'Interpolasi sifat', difficulty: 'dasar', statement: 'Cari sifat pada 320 K.', referenceTables: [constantUse], steps: [{ id: 'lookup', title: 'Pilih dua baris', content: 'Kedua suhu mengapit 320 K.', referenceTables: [interpolationUse] }], finalAnswer: 'Gunakan interpolasi linear.' },
      { id: 'practice', kind: 'practice', slug: 'practice', title: 'Latihan membaca tabel', difficulty: 'dasar', referenceTables: [constantUse], questions: [
        { id: 'practice-q1', prompt: 'Baris mana mengapit 320 K?', options: [{ id: 'a', label: '300 dan 350 K' }, { id: 'b', label: 'Satu baris saja' }], correctOptionId: 'a', explanation: 'Gunakan kedua batas.', referenceTables: [interpolationUse] },
      ] },
      { id: 'worked', kind: 'problem', slug: 'worked', title: 'Pembahasan mock', difficulty: 'dasar', statement: 'PRIVATE_STATEMENT', steps: [{ id: 'worked-lookup', title: 'Data untuk pembahasan', content: 'PRIVATE_ANALYSIS', referenceTables: [interpolationUse, { tableId: 'solution-data', highlights: [{ rowId: 'solved', columnIds: ['answer'] }] }] }], finalAnswer: 'PRIVATE_FINAL' },
    ] }],
    mockExams: [{ id: 'up1', title: 'Mock UP1', term: 'UP-1', durationMinutes: 60, description: 'Latihan ujian.', instructions: ['Gunakan data yang diberikan.'], questions: [
      { id: 'essay1', kind: 'essay', title: 'Gunakan tabel', prompt: 'Temukan sifat pada 320 K.', points: 50, solutionId: 'worked', referenceTables: [interpolationUse], rubric: [{ id: 'lookup', label: 'Pilih baris pembatas', weight: 100, fullCredit: 'Gunakan kedua baris.' }] },
      { id: 'choice1', kind: 'choice', prompt: 'Pilih baris pembatas.', points: 50, solutionId: 'worked', options: [{ id: 'a', label: '300 dan 350 K' }, { id: 'b', label: 'Satu baris' }], correctOptionId: 'a', explanation: 'Gunakan dua suhu.', referenceTables: [interpolationUse] },
    ] }],
    translations: { en: {
      title: 'Test course', subtitle: 'Table tests',
      referenceTables: {
        'fluid-properties': {
          title: 'Practice property data', description: 'Two temperatures bracket the target state.', rowLabel: 'State',
          columns: [{ id: 'temperature', label: '$T$' }, { id: 'conductivity', label: '$k$' }, { id: 'viscosity', label: '$\\nu$' }],
          rows: [{ id: 't300', label: 'Lower bracket' }, { id: 't350', label: 'Upper bracket' }],
          sources: [{ label: 'Fixture property source', note: 'Synthetic UI-test data, not a production property table.' }], notes: ['Retain the supplied numerical precision.'],
        },
        constants: { title: 'Practice constants', columns: [{ id: 'value', label: 'Value' }], sources: [{ label: 'Constants supplied by the test question' }] },
        'solution-data': { title: 'Solution data', columns: [{ id: 'answer', label: 'Model result' }], rows: [{ id: 'solved', label: 'Result' }], sources: [{ label: 'Access-test model', note: 'These data belong to the solution.' }] },
      },
      modules: { m1: { title: 'Properties', items: {
        lesson: { title: 'Fluid properties', body: 'Read the data before calculating.', referenceTables: [{ caption: 'Use both bracketing rows at $T=320\\,\\mathrm K$.' }] },
        problem: { title: 'Property interpolation', statement: 'Find properties at 320 K.', steps: [{ id: 'lookup', title: 'Choose both brackets', content: 'The temperatures bracket 320 K.', referenceTables: [{ caption: 'Read the two rows.' }] }], finalAnswer: 'Use linear interpolation.' },
      } } },
    } },
  };
}
