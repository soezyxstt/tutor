# Sumber dan pemeriksaan Getaran Mekanik Dasar

Kursus `gmd` memakai UI, latihan, Tutor AI, dan Worker bersama dari repo Tutor. Domain: <https://gmd.tutor.adihnursyam.com>. Isi belajar memakai bahasa Indonesia; teks asli ujian tetap berbahasa Inggris. Terjemahan Inggris seluruh pelajaran belum tersedia.

## Cakupan sumber

- [Folder soal ujian](https://drive.google.com/drive/u/0/folders/1InMTwxy3bBhfg7JZLz-k34y1T-9DoHA-)
- [Folder materi kuliah](https://drive.google.com/drive/folders/1ErM3YgnK_VHI9v0bpUXZOgPiz3PnuOJa)
- Materi: 13 PDF dengan 188 halaman dan dua PPTX dengan 15 slide. Modul 1 sampai 12 mencakup dua bagian Modul 6, ditambah contoh soal pendukung.
- Pembahasan: 25 soal utama, 96 subbagian akhir, dan 127 langkah. Setiap soal menyertakan tautan berkas, halaman, teks asal, asumsi, langkah, alasan metode, serta jawaban akhir.
- Materi belajar: 10 bab, 10 materi utama, satu panduan awal, dan 38 unit konsep dengan cek keputusan.
- Latihan buatan: 30 soal konsep, 10 tugas terpandu, dan 10 esai. Tiap esai memiliki tiga petunjuk bertahap dan rubrik dengan bobot total 100.
- Visual: 38 penempatan visual interaktif pada materi dan pembahasan. Beberapa visual memakai model yang sama dengan parameter berbeda; jumlah ini bukan jumlah model fisik unik.

| Kelompok tahun | UTS 1 | UTS 2 | UAS | Keterangan |
| --- | ---: | ---: | ---: | --- |
| 2023 | 3 | 3 | Tidak tersedia | Tidak membuat soal pengganti lalu menamainya UAS 2023. |
| 2024 | 3 | 3 | 3 | UAS berlangsung 14 Januari 2025; pengelompokan mengikuti folder dan tahun akademik. |
| 2025 | 3 | 4 | 3 | Seluruh halaman ketiga naskah tersedia. |

UTS 1 tahun 2024 memiliki PDF dan foto dengan isi fisik yang sama, tetapi bobot berbeda. Foto juga meminta persamaan gerak pada soal 1(a); pembahasan mencakup permintaan keduanya. UAS kelompok 2024 hanya memiliki halaman 1 sampai 3 dari empat halaman. Ketiga soal dan bobot total 100% lengkap pada halaman yang tersedia.

Kode lama pada materi adalah MS3110; naskah terbaru memakai MS3104. Header UTS 2 tahun 2023 mencetak MS3100. Kode kursus mengikuti naskah terbaru, tanpa mengubah bukti sumber.

## Keputusan sains dan koreksi sumber

1. **UTS 1 2023, soal 2:** tali menyinggung puncak bola yang menggelinding. Gerak tali menjadi dua kali gerak pusat bola. Pembahasan mengikuti gambar dan menjelaskan hasil alternatif jika sambungan sebenarnya berada di pusat.
2. **UTS 2 2023, soal 1:** angka gaya memberi hasil formal sekitar 0,638 rad, melebihi syarat sumber 0,1 rad. Catatan pada soal menyatakan batas model linear tersebut.
3. **UTS 2 2024, soal 3:** fase 53,3° mengacu pada penanda putaran dan lembah percepatan. Pembahasan tidak menggantinya menjadi fase perpindahan tanpa acuan tambahan.
4. **UTS 1 2025, soal 1:** gambar memuat dua roda gigi berlabel inersia yang sama, sedangkan teks menyebut gear tunggal. Pembahasan memakai dua roda dan menjelaskan arti jika simbol inersia ternyata menyatakan gabungan.
5. **UTS 2 2025, soal 4:** panah 67 ms mencakup dua periode, sehingga frekuensinya 29,8507 Hz. Batas fase 180° memerlukan redaman nol atau pendekatan yang sesuai; untuk redaman positif dan rasio frekuensi di atas satu, fase berada antara 90° dan 180°.
6. **UAS 2025, soal 3:** tanda kopling mengikuti sudut batang positif ke kiri pada gambar. Titik bawah acuan silinder merupakan simpul linear pada kedua mode. Mode kedua juga memiliki simpul batang 6,25 cm di bawah pin. Keduanya merupakan hasil orde pertama, bukan titik bahan yang persis diam pada gerak hingga.
7. **Modul 3 dan 4:** momen luas polar penampang poros pejal memakai pangkat empat diameter, `πd⁴/32`.
8. **Modul 11:** matriks translasi dan rotasi diturunkan ulang dari energi agar tanda suku silang dan kuadrat lengan pada kekakuan rotasi benar.
9. **Praktikum:** folder tidak memuat panduan praktikum khusus. Pembahasan membedakan teori pengukuran yang sah dari prosedur kelas yang belum diketahui. Definisi diameter dan lilitan aktif pegas memakai rujukan MW Components; rumus kekakuan pegas memakai Applied Mechanics dari Jönköping University. Penjelasan lilitan aktif pecahan ditandai sebagai penalaran geometri, bukan prosedur praktikum resmi.

Soal yang hanya memberi simbol tetap memiliki jawaban simbolik. Parameter contoh pada simulasi diberi label. Gerak, grafik, dan angka memakai keadaan model yang sama; pembesaran gambar tidak mengubah hasil fisik. Neraca D'Alembert membedakan gaya nyata dari gaya dan kopel inersia.

## Revisi gerak, FBD, dan rujukan rumus

[Mapping rujukan](../apps/gmd/src/content/formula-sources.ts) memberi 237 catatan
sumber pada seluruh 127 langkah dari 25 soal. Catatan memilih halaman yang
sesuai dengan langkah, lalu membedakan rumus tercetak, data/geometri soal,
dan hasil penurunan. Sumber berasal dari 25 berkas atau halaman web, bukan
salinan seluruh daftar pustaka pada setiap langkah.

Course memakai format `mechanics`. Dua soal praktikum kini memiliki skema
massa–pegas gantung dengan berat, gaya pegas total, dan neraca setimbang.
Angka visual itu berstatus contoh. Pada UTS 2 2025 soal 4, grafik 67 ms dan
FBD model fase berada sebelum analisis; keduanya memakai judul yang berbeda.
Tidak ada soal yang memakai pengecualian teori tanpa benda.

Pada UTS 2 2025 soal 1, sudut contoh sekitar 1,25 × 10⁻⁵ rad semula menghasilkan
gerak yang hampir tidak tampak. [Skala tampilan](../apps/gmd/src/simulations/motion-display.ts)
kini memberi satu faktor tetap untuk seluruh koordinat yang saling terikat.
Nilai fisik tetap sama. Label skala terlihat; faktor tidak bergantung pada waktu,
dan slider amplitudo bebas tetap memakai skala yang sama. Mode nol tetap diam
ketika kecepatan awal nol, sesuai modelnya.

Label diagram dan grafik memakai KaTeX/MathML melalui renderer bersama.
Pemeriksaan FBD mencakup letak gaya pendulum pada lengan sumber, lengan gravitasi,
reaksi tumpuan, serta indeks massa/inersia. Catatan menjelaskan ketika FBD
memakai perubahan gaya setelah keseimbangan statik dikurangkan.

## Pemeriksaan yang dapat diulang

Jalankan dari root repo:

```bash
pnpm validate
pnpm typecheck
pnpm test
pnpm build
```

Tes kursus berada di `apps/gmd/tests/`:

- `course-content.test.ts`: kelengkapan delapan set ujian, ID, sumber, struktur belajar, umpan balik opsi, rubrik, rumus KaTeX, serta parameter visual.
- `exams-2023-2024.test.ts`: 12 pemeriksaan hitungan dan hubungan fisik dari sumber.
- `exams-2025.test.ts`: 12 pemeriksaan data puncak, energi, persamaan gerak, fase, bentuk mode, dan simpul.
- `visual-models.test.ts`: respons model, residu persamaan, bentuk mode, skala gerak, batas geometri, notasi, dan lengan gaya pada FBD.
- `formula-sources.test.ts`: cakupan 127 langkah, penunjuk halaman, status penurunan, serta penempatan skema/FBD.

Pemeriksaan tampilan harus mencakup soal per bab/per ujian, pembukaan langkah dan sumber, jawaban latihan beserta umpan baliknya, kontrol putar/jeda/reset, perubahan parameter, rumus lebar, dan ukuran layar ponsel. Pemeriksaan setelah deploy juga mencakup HTTPS, katalog, serta satu percakapan Tutor AI pada konteks pelajaran.

File PDF dan foto asal tetap berada di Drive. Repo menyimpan isi belajar, rujukan, dan bukti uji; berkas sumber mentah tidak disalin ke repo.

## Hasil pemeriksaan situs, 28 November 2026

[PR #10](https://github.com/soezyxstt/tutor/pull/10) dan
[PR #11](https://github.com/soezyxstt/tutor/pull/11) sudah terbit melalui workflow
GMD. Pemeriksaan langsung pada UTS 2 2025 soal 1 menunjukkan waktu dan
simpangan berubah saat diputar. Jeda mempertahankan keduanya; reset mengembalikan
waktu ke nol. Skala gerak contoh 8.340,553 tampil pada gambar, sedangkan
amplitudo fisik tetap sekitar 1,2457 × 10⁻⁵ rad.

Pada lebar layar 380 px, lebar dokumen 374 px. Rumus panjang UTS 1 2025 soal 1
bergulir di dalam kotaknya hingga ujung kanan; halaman tidak melebar.
Gambar, grafik, dan hasil pada contoh tersebut tidak memiliki galat KaTeX.
Pemeriksaan lanjutan memisahkan label engsel, reaksi, dan kopel inersia pada
FBD batang. Latihan dasar memberi umpan balik berbeda untuk jawaban salah dan
benar, lalu memperbarui skor sesuai pilihan. Katalog menautkan domain GMD
dan menampilkan 11 materi, 10 latihan, serta 25 pembahasan.

## Rujukan rumus yang dapat dibuka

[PR #12](https://github.com/soezyxstt/tutor/pull/12) memakai komponen rujukan
bersama yang tertutup saat awal. Baris kecil **Rujukan rumus (jumlah)** membuka
judul sumber, halaman, tautan, dan catatan asal rumus pada langkah terkait.
Perubahan ini sudah terbit melalui workflow GMD; tes renderer memeriksa
keadaan awal tertutup serta keutuhan tautan dan halaman.
