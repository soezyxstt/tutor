import type { MaterialItem } from '@tutor/core';

export const studyGuide: MaterialItem = {
  id: 'gmd-study-guide', kind: 'material', slug: 'mulai-belajar',
  title: 'Pilih urutan belajar dan cek cakupan soal', estimatedMinutes: 4,
  body: `Mulai dari materi jika kamu perlu menata konsep. Jika sedang menyiapkan ujian, pilih **Per Ujian** pada daftar isi, lalu buka soal yang ingin kamu bahas. Setiap soal memuat data, yang dicari, asumsi model, langkah hitung, dan alasan memilih cara.

## Urutan yang bisa kamu pakai

1. **Susun model.** Pilih koordinat, gambar gaya dan inersia, lalu tentukan hubungan gerak antarbagian.
2. **Pilih jenis respons.** Bedakan getaran bebas, gaya harmonik, gerak alas, dan sistem dua derajat kebebasan.
3. **Ikuti pembahasan bertahap.** Coba jawab cek keputusan sebelum membuka alasan atau hasil langkah berikutnya.
4. **Kerjakan latihan.** Mulai dari pilihan konsep, lanjutkan tugas terpandu, lalu tulis esai dengan bantuan yang makin sedikit.

Saat memakai simulasi, tekan Putar/Jeda dan ubah parameter yang tersedia. Gerak, grafik, serta angka berasal dari model yang sama. Panah putus-putus pada diagram benda bebas menunjukkan gaya atau kopel inersia D'Alembert. Nilai contoh pada soal simbolik memiliki label khusus.

## Ujian yang tersedia

| Kelompok tahun | UTS 1 | UTS 2 | UAS |
| --- | --- | --- | --- |
| 2023 | 3 soal | 3 soal | Tidak ada dalam folder sumber |
| 2024 | 3 soal | 3 soal | 3 soal |
| 2025 | 3 soal | 4 soal | 3 soal |

Seluruh 25 soal utama mencakup bagian pertanyaannya. Kumpulan tahun mengikuti folder sumber dan tahun akademik pada naskah. UAS kelompok 2024 berlangsung pada Januari 2025.

Untuk UAS kelompok 2024, sumber memuat halaman 1 sampai 3 dari empat halaman. Ketiga soal beserta bobot total 100% terbaca; halaman keempat tidak tersedia. Pembahasan menurunkan rumus yang diperlukan dari materi kuliah. Soal UTS 1 tahun 2024 memiliki versi PDF dan foto dengan perbedaan bobot; pembahasan mencakup permintaan keduanya.

## Rujukan dan batas pembahasan

Materi merangkum Modul 1 sampai 12, termasuk dua bagian Modul 6 dan contoh soal pendukung. Materi lama memakai kode **MS3110**, sedangkan ujian terbaru memakai **MS3104**. Sepuluh bab di situs mengikuti topik agar satu konsep dapat dipakai pada beberapa ujian.

Setiap pembahasan menyediakan naskah asal dan tautan sumber. Jika data belum memiliki nilai angka, jawaban tetap simbolik. Jika hasil hitung melampaui syarat sudut kecil atau sumber memuat salah cetak, catatannya muncul pada soal terkait.

- [Folder soal ujian](https://drive.google.com/drive/u/0/folders/1InMTwxy3bBhfg7JZLz-k34y1T-9DoHA-)
- [Folder materi kuliah](https://drive.google.com/drive/folders/1ErM3YgnK_VHI9v0bpUXZOgPiz3PnuOJa)

Isi belajar saat ini memakai bahasa Indonesia. Pilihan bahasa antarmuka tetap tersedia; teks sumber ujian mempertahankan bahasa aslinya.`,
  checkpoints: ['Saya dapat menemukan soal menurut tahun dan jenis ujian.', 'Saya membedakan angka sumber dari nilai contoh simulasi.', 'Saya memeriksa asumsi sebelum memakai rumus.'],
};
