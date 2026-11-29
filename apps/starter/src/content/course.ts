import type { CourseConfig } from '@tutor/core';

export const course: CourseConfig = {
  slug: 'starter',
  sourceLanguage: 'id',
  catalog: { status: 'draft' },
  // Before publishing, verify the code, program, and semester at
  // https://six.itb.ac.id/pub/kur2024 and add curriculum.placements.
  // See docs/catalog-and-admin.md. Keep draft status until the mapping is known.
  code: 'MK1001',
  title: 'Nama Mata Kuliah',
  subtitle: 'Materi & Pembahasan Soal',
  domain: 'starter.tutor.adihnursyam.com',
  modules: [
    {
      id: 'mod-1',
      code: 'M1',
      title: 'Pendahuluan',
      items: [
        {
          id: 'prob-1',
          kind: 'problem',
          slug: 'contoh-soal-1',
          title: 'Contoh Pembahasan Soal',
          // Template content, not historical exam evidence. Add exam and sourceDetails
          // only for a real exam with a traceable paper.
          source: 'Contoh templat · Bukan soal ujian asli',
          difficulty: 'dasar',
          estimatedMinutes: 5,
          statement:
            'Ganti pernyataan soal ini dengan soal mata kuliah Anda. Mendukung rumus inline $E = mc^2$ dan persamaan blok.',
          given: ['Data awal pertama', 'Data awal kedua'],
          asked: 'Besaran yang dicari.',
          steps: [
            {
              id: 's1',
              title: 'Langkah pertama',
              summary: 'Identifikasi prinsip utama.',
              content: 'Tuliskan penurunan matematis di sini:\n\n$$a + b = c$$',
            },
          ],
          finalAnswer: 'Hasil akhir soal.',
        },
      ],
    },
  ],
};
