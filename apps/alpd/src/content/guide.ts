import type { MaterialItem } from '@tutor/core';

export const studyGuide: MaterialItem = {
  id: 'alpd-study-guide',
  kind: 'material',
  slug: 'panduan-belajar-dan-cakupan-ujian',
  title: 'Panduan belajar dan peta soal ujian (2023 sampai 2025)',
  estimatedMinutes: 5,
  tags: ['panduan', 'silabus', 'cakupan ujian'],
  body: `Mulai dari ringkasan tiap bab untuk mengenali konsep utama aljabar linear dan persamaan diferensial. Jika kamu bersiap menghadapi UTS atau UAS, buka tab **Per Ujian** pada daftar isi untuk langsung memilih naskah soal yang ingin dipelajari.

## Alur belajar yang disarankan

1. **Pahami struktur matriks sebelum menghitung.** Bedakan ruang vektor, operasi baris elementer, determinan, nilai eigen, diagonalisasi, dan bentuk kuadrat.
2. **Kenali kelas PDB terlebih dahulu.** Pisahkan PDB orde satu (separable, eksak, faktor integrasi), PDB orde dua koefisien konstan (kandidat solusi, koefisien tak tentu, variasi parameter, Laplace), dan sistem PDB orde satu.
3. **Ikuti pembahasan langkah demi langkah.** Coba cek keputusan sebelum membuka alasan pemilihan metode dan hasil akhir.
4. **Uji pemahaman dengan latihan 3 tingkat.** Mulai dari soal konsep singkat, lanjut ke analisis kesalahan, lalu kerjakan esai terstruktur dengan rubrik.

## Cara menulis jawaban

Kerjakan tiap subsoal dan tunjukkan langkah hitung atau bukti yang mendukung jawaban. Sebutkan metode serta syarat matematika yang relevan, seperti domain atau syarat awal. Nyatakan hasil akhir, lalu periksa dengan cara yang sesuai, misalnya substitusi ke persamaan semula.

## Cakupan soal ujian (2023 sampai 2025)

Paket ini membahas 15 soal terpilih yang sesuai silabus **WF2102 Aljabar Linear dan Persamaan Diferensial**. Soal dari mata kuliah ekuivalen **Kurikulum 2019** dibatasi mulai tahun **2023** ke atas dan diberi label mata kuliah asalnya secara jelas. Arsip masih dapat memuat soal atau subsoal yang sesuai silabus dan belum masuk paket ini.

| Mata Kuliah | Kurikulum | Ujian | Soal Terpilih (Sesuai Silabus) |
| --- | --- | --- | --- |
| **WF2102 Aljabar Linear dan Persamaan Diferensial** | 2024 sampai 2026 | UTS 2024 (7 Nov 2024) | No. 1 (OBE, LU, Determinan), No. 2 (Bentuk Kuadrat, Eigen, Diagonalisasi), No. 3 (SPL Parameter $s$ & Cramer), No. 4 (Kebebasan Linier & Basis) |
| **WF2102 Aljabar Linear dan Persamaan Diferensial** | 2024 sampai 2026 | UAS 2025 (19 Des 2025) | No. 1 (Faktor Integrasi, Koefisien Tak Tentu, Variasi Parameter), No. 2 (Laplace & Kandidat Solusi), No. 3 ($e^{At}$ via Diagonalisasi), No. 4 (Konversi Orde-1, Matriks Fundamental, Solusi Total) |
| **MS2102 Analisis Teknik Dasar** | Kurikulum 2019 | UTS 2023 (19 Okt 2023) | No. 1 (Eliminasi Gauss / SPL Tegangan) |
| **MS2102 Analisis Teknik Dasar** | Kurikulum 2019 | UAS 2023 (6 Des 2023) | No. 1 (PDB Orde-2 Akar Kembar), No. 2 (Transformasi Laplace Sepotong-sepotong & PDB Orde-1) |
| **MS2202 Dinamika Sistem** | Kurikulum 2019 | UTS 1 2024 (3 Apr 2024) | No. 2 (PDB Orde-2 Non-homogen), No. 3 (Fungsi Transfer & Transformasi Laplace) |
| **MS2202 Dinamika Sistem** | Kurikulum 2019 | UTS 2 2024 (22 Apr 2024) | No. 5 (Representasi Ruang Keadaan / Sistem PDB Orde-1) |
| **MS2202 Dinamika Sistem** | Kurikulum 2019 | UAS 2024 (10 Jun 2024) | No. 2 (Transformasi Laplace, Ruang Keadaan, & Respon Step) |

> **Catatan cakupan:** Topik di luar silabus WF2102 pada naskah Kurikulum 2019 (seperti kalkulus vektor, bilangan kompleks, deret Fourier, persamaan diferensial parsial, linearisasi, *curve fitting*, diagram Bode, dan metode numerik bisection/Euler) sengaja tidak dimasukkan. Pada naskah foto UTS 2024, tajuk cetak tertulis \`WF2101\`, sedangkan folder resmi menggunakan kode \`WF2102\`.

## Tautan sumber utama

- [WF2102: Arsip Soal dan Pembahasan](https://drive.google.com/drive/folders/1a4QZNwvjdktCG4e939fwAw_V6N3PFeKO)
- [WF2102: E-book Referensi (Kreyszig Ed. 10)](https://drive.google.com/drive/folders/1okUFeNlYo4ilKbkDeGeGOn6tKx_9uWAk)
- [MS2102 Analisis Teknik Dasar (Kurikulum 2019): Presentasi Materi](https://drive.google.com/drive/folders/1hr5qmQNb9QSulmxAY-MOQkYnq5DOh4c2)
- [MS2102 Analisis Teknik Dasar (Kurikulum 2019): Soal 2023](https://drive.google.com/drive/folders/1CRpQLCy_hDJhMX8eR4i28RMO1JB3oeA1)
- [MS2202 Dinamika Sistem (Kurikulum 2019): Soal 2024](https://drive.google.com/drive/folders/12iKJIwz_YRckko87kJ6Ikq_jI-jV1db6)
- [MS2201 Analisis Numerik (Kurikulum 2019): Arsip Soal](https://drive.google.com/drive/folders/1gBJ_PR10SvogwaYe1aJ375Wwrhgf7Nl9)
- [MS2201 Analisis Numerik (Kurikulum 2019): Presentasi Aljabar Linier](https://drive.google.com/drive/folders/1Rx0OnwBacff58ruzj9yLdk_Ucva-J2Wj)`,
  checkpoints: [
    'Saya mengetahui peta 8 modul silabus WF2102 Aljabar Linear dan Persamaan Diferensial.',
    'Saya dapat membedakan soal WF2102 (Kurikulum 2024 sampai 2026) dan soal ekuivalen Kurikulum 2019.',
    'Saya siap berpindah bahasa antarmuka Indonesia dan Inggris sesuai kebutuhan belajar.',
  ],
};
