# WF2102: Aljabar Linear dan Persamaan Diferensial

Paket Indonesia dan Inggris ini memuat delapan bab silabus, latihan, dan 15 pembahasan soal pilihan dari 2023 sampai 2025. App memakai UI, navigasi, dan Tutor AI bersama dari `@tutor/core`. Kumpulan soal ini merupakan pilihan untuk belajar, bukan salinan lengkap semua soal yang terkait silabus.

## Pemetaan kurikulum

Tabel SIX Kurikulum ITB 2024 menempatkan **WF2102** pada semester 3 di [Teknik Mesin (131)](https://six.itb.ac.id/pub/kur2024/131), [Teknik Dirgantara (136)](https://six.itb.ac.id/pub/kur2024/136), dan [Teknik Material (137)](https://six.itb.ac.id/pub/kur2024/137). Pemeriksaan pada 29 November 2026 mencocokkan kode WF2102 pada kolom semester 3 di tiap tabel. `course.curriculum.placements` memakai ketiga pasangan prodi dan semester ini untuk filter katalog. Nama prodi tersedia dalam Indonesia dan Inggris.

## Alur pembahasan matematika

ALPD memakai `analysisFormat: 'mathematics'`: **Soal → Pembahasan → Jawaban dan pemeriksaan**. Langkah mengikuti subsoal dan metode matematika, baik hitungan maupun bukti. Catatan memuat syarat yang perlu, seperti domain, determinan tak nol, normalisasi, dan kondisi awal. Visual membantu membaca konsep atau hasil.

Format **Known → Find → Schematic → Given Data → Engineering Models → Analysis** berlaku untuk mata kuliah energi, bukan ALPD. Materi, latihan, dan Tutor AI ALPD mengikuti alur matematika yang sama.

## Pilihan soal dan sumber

Audit pada 29 November 2026 memeriksa isi tujuh folder sumber. Semua 15 soal yang masuk paket cocok dengan nomor, data, dan subsoal pada naskah asli. Nomor halaman mengikuti urutan halaman PDF, mulai dari 1; foto UTS memiliki satu halaman.

| Sumber | Hasil audit dan pilihan |
| --- | --- |
| [Arsip soal WF2102](https://drive.google.com/drive/folders/1a4QZNwvjdktCG4e939fwAw_V6N3PFeKO) | UTS 7 November 2024 No. 1 sampai 4 dan UAS 19 Desember 2025 No. 1 sampai 4: **8 soal**. |
| [Arsip soal MS2102](https://drive.google.com/drive/folders/1CRpQLCy_hDJhMX8eR4i28RMO1JB3oeA1) | UTS 19 Oktober 2023 No. 1; UAS 6 Desember 2023 No. 1 dan 2: **3 soal**. Folder 2019 dan 2020 tidak masuk pilihan. |
| [Materi MS2102](https://drive.google.com/drive/folders/1hr5qmQNb9QSulmxAY-MOQkYnq5DOh4c2) | Bab 3 (aljabar linier dan matriks), Bab 6 (PDB), dan Bab 7 (Laplace) mendukung materi dan catatan rumus. Bab lain di luar cakupan. |
| [Arsip soal MS2202](https://drive.google.com/drive/folders/12iKJIwz_YRckko87kJ6Ikq_jI-jV1db6) | UTS 1 tanggal 3 April 2024 No. 2 dan 3; UTS 2 tanggal 22 April 2024 No. 5; UAS 10 Juni 2024 No. 2: **4 soal**. |
| [Arsip soal MS2201](https://drive.google.com/drive/folders/1gBJ_PR10SvogwaYe1aJ375Wwrhgf7Nl9) | UTS dan UAS dalam folder 2024 sudah diperiksa. Tidak ada soal MS2201 dalam pilihan 15 soal ini. Lihat batas cakupan di bawah. |
| [Materi MS2201](https://drive.google.com/drive/folders/1Rx0OnwBacff58ruzj9yLdk_Ucva-J2Wj) | `Copy of Algebraic Equation and Matrix.pdf`, halaman PDF 3 dan 4, memberi eliminasi Gauss dan substitusi mundur. Materi galat, akar numerik, serta integrasi numerik tidak masuk cakupan. |
| [E-book referensi](https://drive.google.com/drive/folders/1okUFeNlYo4ilKbkDeGeGOn6tKx_9uWAk) | Folder memuat tiga pintasan buku Kreyszig edisi 10 dan solusi. Audit memeriksa daftar pintasan, bukan isi buku. Catatan rumus paket tidak mengklaim halaman buku tersebut. |

Setiap soal lama mencantumkan nama mata kuliah asal dan **Kurikulum 2019**: MS2102 Analisis Teknik Dasar atau MS2202 Dinamika Sistem. Tahun ujian tetap mengikuti tanggal naskah. Tahun kurikulum tidak mengganti tahun ujian.

## Perbedaan dan batas sumber

- Foto UTS 2024 mencetak kode **WF2101**, sementara paket memakai kode mata kuliah saat ini, **WF2102**. Catatan sumber menjaga perbedaan itu agar pembaca dapat mengecek naskah asli.
- Soal UAS WF2102 2025 No. 3 langsung memakai huruf **b** dan **c**. Paket mempertahankan kedua label itu.
- Pada MS2202 UAS 2024 No. 2, naskah tidak membedakan nilai awal sebelum dan sesudah masukan tangga. Pembahasan menyatakan tafsir nilai awal yang dipakai dan memeriksa lompatan akibat turunan masukan.
- MS2201 UAS dalam folder 2024 No. 2(a), mengubah PDB massa, pegas, dan peredam menjadi sistem orde satu, **terkait silabus tetapi belum masuk pilihan**. Bagian (b) dan (c) meminta metode Euler dan grafik hasil numeriknya. Judul naskah juga bertentangan: tahun ajaran 2023/2024, tetapi tanggal cetak 30 Mei 2023. Paket tidak mengubah tanggal itu atau menyajikan soal tersebut sebagai soal 2024 yang sudah pasti.
- Topik kalkulus vektor, Fourier, PDP, linearisasi, pencocokan kurva, Bode, dan metode numerik di luar silabus tidak masuk paket. Materi pendukung tidak terkena batas tahun soal.

## Asal rumus

`formula-sources.ts` menyimpan satu daftar rujukan dengan label dan catatan Indonesia serta Inggris. Kedua bahasa memakai URL, halaman, jumlah rujukan, dan ID langkah yang sama.

Catatan membedakan rumus atau data yang ada di sumber dari penurunan dalam pembahasan. Contohnya, Bab 3 halaman 18 membahas rank; halaman 54 dan 55 membahas nilai serta vektor eigen. Pemilihan basis kolom, diagonalisasi ortogonal, matriks eksponensial, dan matriks fundamental merupakan penerapan atau penurunan di paket, bukan kutipan rumus dari halaman tersebut.

Naskah soal di bagian utama mempertahankan teks, bahasa (termasuk dua bahasa jika tercetak), nomor bagian, bobot, dan notasi dari ketujuh naskah sumber. Rumus ditata ulang dengan KaTeX. Satu grafik cetak, MS2102 UAS 2023 No. 2(a), digambar ulang sebagai SVG; model interaktif untuk pembahasan tetap terpisah. Catatan Soal No. 2 menjelaskan angka waktu dan suku kondisi awal yang dicoret pada naskah.

App menyimpan tautan dan transkripsi sumber, bukan salinan PDF, foto, atau hasil render audit.

## Visual dan batas model

| Visual | Cakupan |
| --- | --- |
| Transformasi matriks | Contoh matriks 2 kali 2, citra kotak satuan, determinan bertanda, orientasi, dan kasus singular. Skala kedua sumbu sama. |
| Bentuk kuadrat | Nilai bentuk kuadrat dua variabel pada vektor satuan menurut arah. Nilai eigen pertama tetap 3; nilai eigen kedua dan sudut sumbu utama dapat berubah. Contoh ini bukan pengganti matriks tiga variabel pada soal ujian. |
| Sistem PDB homogen | Matriks WF2102 UAS 2025 No. 3(c), waktu 0 sampai 1, serta perubahan kecil kondisi awal. Grafik tidak memasukkan fungsi pemaksa karena subsoal meminta solusi homogen. Putar, jeda, geser waktu, dan reset memakai kontrol Tutor bersama. |
| Grafik Laplace | Gambar ulang fungsi pada MS2102 UAS 2023 No. 2(a); grafik statis tidak memakai tombol putar. |

Tiga lab dan satu grafik memakai enam lokasi materi/pembahasan. Semua label mendukung Indonesia dan Inggris. App memuat renderer visual secara terpisah saat diperlukan; paket tidak menambah dependensi grafis.

## Jalankan dan periksa

Dari root monorepo:

```bash
pnpm --filter @tutor/app-alpd dev
pnpm validate
pnpm typecheck
pnpm test
pnpm --filter @tutor/app-alpd build
```

Workflow `deploy-alpd.yml` mengikuti pola preview PR dan deploy `main` milik Tutor. PR tidak mengubah domain produksi sampai proses merge dan deploy berjalan.
