---
name: author-course-content
description: Guidelines and schema for authoring high-quality Materi (MaterialItem), Latihan (PracticeItem), and Pembahasan Soal (ProblemItem) with KaTeX math, ipe.tutor-style progressive steps, and multi-chapter exam metadata in apps/{slug}/src/content/.
---
# Authoring Course Content (`Materi`, `Latihan`, `Pembahasan`)

Gunakan skill ini saat mengubah materi kuliah, diktat, slide, atau naskah soal ujian (PDF, gambar, URL, teks) menjadi konten terstruktur di `apps/<slug>/src/content/`.

> **Prasyarat Struktur, Gaya Bahasa & Pedagogi:**
> - Ikuti **`.agents/skills/pedagogical-structure/SKILL.md`** untuk struktur 4 fase (Exam Hook → Micro-Theory + Decision Check → Worked Example + `checkpoint` & `rationale` → Faded Practice 3 tingkat) dan verifikasi 5 lapis (`pnpm validate`).
> - Muat/ikuti versi terbaru dari skill **`bahasa-ajar`** dan **`instructional-language`** dari repo **`soezyxstt/agent-skills`** untuk gaya bahasa pengajaran.

## 1. Struktur File Konten yang Disarankan
Untuk mata kuliah kecil (≤ 10 item), cukup di `apps/<slug>/src/content/course.ts`.
Untuk mata kuliah besar (> 10 item), pecah per modul agar mudah dirawat:
```
apps/<slug>/src/content/
├── course.ts          # Gabungkan CourseConfig & daftar modules
├── m1-<topik>.ts      # CourseModule 1
├── m2-<topik>.ts      # CourseModule 2
└── ...
```

## 2. Tiga Jenis Konten (`LessonItem`)

### A. Materi (`kind: 'material'`)
Untuk ringkasan konsep, teori, definisi, dan rumus inti per bab.
- `keyFormula`: 1 persamaan paling fundamental (`label`, `latex` tanpa `$$`, `note`).
- `body`: Markdown + GFM table + KaTeX (`$...$` inline, `$$...$$` blok). Tulis ringkas, tajam, mudah dipindai — hindari paragraf terlalu panjang.
- `derivations`: array opsional `{ id, title, content }` yang otomatis dirender sebagai **Accordion** penurunan rumus (agar halaman utama tetap ringan dibaca).
- `checkpoints`: array opsional `string[]` (3–5 butir) yang dirender sebagai **Checkbox** cek penguasaan konsep.
- `simulation`: opsional `SimulationSpec` bila konsep terbantu simulasi langsung.

### B. Latihan (`kind: 'practice'`)
Untuk kuis cek pemahaman interaktif sebelum/sesudah pembahasan soal panjang.
- `questions`: 2–5 soal pilihan ganda (`prompt`, `options`, `correctOptionId`, `hint`, `explanation`).
- Setiap opsi & penjelasan mendukung KaTeX penuh.

### C. Pembahasan Soal (`kind: 'problem'`)
Untuk pembahasan soal UTS, UAS, kuis, atau tutorial lengkap.
- **Metadata Ujian (WAJIB untuk soal ujian)**:
  ```ts
  source: 'UTS 2024 · No. 2',
  exam: { term: 'UTS', year: 2024, number: 2 },
  ```
  Field `exam` membuat soal ini otomatis dikelompokkan di tab **`Per Ujian`** pada sidebar, walaupun satu UTS/UAS terdiri dari soal-soal lintas bab (`M1`, `M2`, dst.)!
- `statement`: Pernyataan soal yang jelas dan akurat sesuai soal asli.
- `given`: Daftar poin data yang diketahui (ringkas, lengkap dengan satuan SI).
- `asked`: Pertanyaan spesifik yang dicari.
- `steps`: Pecah menjadi langkah logis (biasanya 4–6; tambah bila subsoal memerlukan). Jangan menggabungkan dua keputusan penting hanya untuk mengejar jumlah langkah:
  - `title`: Kata kerja aktif & singkat (misal `"Susun neraca energi konduksi"`).
  - `hint`: Petunjuk singkat sebelum siswa membaca penurunan penuh (opsional tapi sangat dianjurkan).
  - `content`: Penurunan matematis bertahap dengan KaTeX, penjelasan fisis singkat, dan cek satuan.
- `finalAnswer`: Ringkasan jawaban akhir yang tegas beserta satuan.
- `takeaway`: Catatan penting, intuisi fisis, atau jebakan ujian yang sering terjadi.

## 3. Format Pembahasan Teknik

Pilih susunan pembahasan sesuai mata kuliah dan arahan pengguna. Gunakan isi soal untuk memilih model, hukum, skema, dan kebutuhan FBD. Enam judul pada bagian A khusus untuk termodinamika, mekanika fluida, perpindahan panas, atau mata kuliah energi sejenis yang memang ditetapkan memakai format itu. Susunan pembahasan di situs bukan aturan ujian; jangan menyebut format, skema, atau FBD sebagai syarat ujian kecuali naskah atau instruksi dosen secara eksplisit menyebutkannya. Pada IPE, pakai alur pengukuran pada bagian C, termasuk untuk soal aliran atau suhu. Terapkan panduan ini pada pembahasan ujian, contoh kerja materi, dan jawaban latihan uraian. Baca tipe terbaru di `packages/core/src/types/course.ts` sebelum memetakan bagian ke data; gunakan renderer bersama, jangan membuat layout pembahasan terpisah di app.

### A. Mata kuliah termodinamika, mekanika fluida, dan perpindahan panas

Untuk mata kuliah yang memakai pola ini, sajikan enam bagian berikut dalam urutan ini. Boleh tambahkan padanan Indonesia pada judul, tetapi pertahankan identitas bagiannya.

| Bagian | Isi yang harus dapat diperiksa siswa | Kekeliruan yang harus dicegah |
| --- | --- | --- |
| **KNOWN** | Sistem, proses, kondisi awal, dan informasi kualitatif yang diberikan soal. | Menyalin tabel angka tanpa menjelaskan keadaan fisik. |
| **FIND** | Semua besaran yang ditanya, lokasi atau keadaan acuannya, serta satuan hasil. | Melewatkan subsoal atau menjawab besaran yang berbeda. |
| **SCHEMATIC** | Gambar sistem/volume kendali, batas, dimensi, arah aliran, tanda panas/kerja, titik keadaan, dan posisi ukur yang relevan. | Gambar hias atau diagram tanpa label yang cocok dengan persamaan. |
| **GIVEN DATA** | Tabel simbol, nilai, satuan, dan sumber. Pisahkan nilai soal, sifat dari tabel, konstanta pilihan, serta nilai hasil hitung. | Memasukkan asumsi atau angka contoh sebagai data soal. |
| **ENGINEERING MODELS** | Asumsi bernomor, alasan pemilihan, dan pengaruhnya pada persamaan: keadaan tunak, satu dimensi, gas ideal, sifat konstan, rugi diabaikan, dan sebagainya hanya jika berlaku. | Daftar asumsi baku yang tidak terhubung ke kasus atau suku persamaan. |
| **ANALYSIS** | Neraca/hukum umum → penyederhanaan dengan asumsi → hubungan sifat/konstitutif → substitusi bersatuan → jawaban tiap subsoal → cek dimensi dan kewajaran. | Langsung menaruh angka pada rumus hasil tanpa menunjukkan asal dan syaratnya. |

Contoh penerapan pada penukar kalor: KNOWN menjelaskan dua aliran dan susunannya; SCHEMATIC menandai empat titik masuk/keluar; GIVEN DATA memuat laju massa dan suhu; ENGINEERING MODELS menjelaskan keadaan tunak serta rugi panas yang diabaikan; ANALYSIS menurunkan neraca energi sebelum memakai hubungan perpindahan panas. Jika konfigurasi atau data belum cukup, tampilkan hasil simbolik dan batas penentuannya.

### B. Kinematika, dinamika, getaran, dan mekanika terkait

Jangan memaksakan enam judul termal. Sajikan data, target, dan asumsi ketika membantu mahasiswa mengikuti analisis; diagram benda bebas tetap merupakan bagian pembahasan jika ada benda yang dianalisis.

1. Tulis data, target, koordinat, serta kondisi acuan. Gunakan simbol dan arah positif dari sumber. Bila perlu koordinat bantu, jelaskan hubungan dan satuannya sebelum dipakai.
2. Tampilkan skema susunan dan **FBD (diagram benda bebas)** untuk setiap benda yang masuk analisis. Cantumkan gaya nyata, kopel, reaksi, titik kerja, dan lengan. Hubungan perpindahan, kecepatan, dan percepatan harus mengikuti geometri yang sama.
3. Untuk D'Alembert, bedakan gaya/kopel inersia secara visual dan jelaskan arah acuannya. Pilih salah satu bentuk yang setara: gaya inersia di pusat massa beserta kopel terhadap pusat massa, atau inersia ekuivalen terhadap titik putar yang sah. Jangan memakai keduanya sekaligus.
4. Jika memakai gaya dinamik setelah keseimbangan statik dikurangkan, nyatakan itu; tunjukkan neraca statik atau jelaskan gaya yang hilang. Jangan menghapus suku gravitasi yang berubah terhadap sudut hanya karena sistem bergetar di sekitar setimbang.
5. Nyatakan asumsi dan analisis: syarat gerak, neraca gaya/momen atau energi, persamaan gerak, penyelesaian, lalu pemeriksaan. Metode energi tetap memerlukan FBD jika soal mekanika memiliki benda fisik yang dianalisis.
6. Pengecualian FBD hanya untuk teori murni tanpa benda/sistem fisik, misalnya bukti perubahan basis koordinat secara umum. Tuliskan alasan singkat. Soal yang meminta FBD, melibatkan benda, atau menurunkan gaya tidak boleh memakai pengecualian tersebut.

Contoh pada batang berengsel: gambar pin, pusat massa, pegas, peredam, arah sudut, dan jarak tiap titik. Turunkan gerak titik $y=a\theta$, gaya pegas $F_k=ka\theta$, lalu momen $F_ka=ka^2\theta$. Dengan urutan ini siswa dapat melihat alasan kuadrat lengan, bukan hanya menerima koefisien akhir.

### C. IPE dan bidang teknik lain

Untuk IPE, mulai dari data dan besaran yang ditanya, jelaskan alat atau model ukur, lalu hubungkan masukan dengan keluaran melalui langkah analisis. Sertakan skema/rangkaian, asumsi, sumber rumus, satuan, hasil, dan batas model. Pertahankan alur ini pada pengukuran debit maupun suhu. Gunakan FBD dari bagian B saat analisis memakai gaya, momen, atau gerak benda.

Untuk bidang teknik lain, sertakan visual model, asumsi, rumus bersumber, dan analisis. Pilih visual yang membantu keputusan: rangkaian untuk rangkaian listrik, diagram blok untuk kontrol, diagram proses untuk proses industri, geometri serta beban untuk analisis tegangan. Tandai masukan, keluaran, batas, dan variabel yang sama dengan persamaan. Grafik hasil tanpa diagram model belum cukup jika hubungan komponen menentukan analisis.

### D. Catatan kaki rumus dan kesetiaan sumber

- Audit setiap langkah: catat rumus yang dipakai, dari mana asalnya, dan halaman yang benar-benar memuat dasar rumus itu. Prioritaskan **lembar soal** untuk data/geometri/rumus yang diberikan dan **materi kuliah** untuk hukum atau model. Pakai sumber primer tambahan hanya jika keduanya belum mendukung bagian yang diperlukan.
- Gunakan `SolutionStep.formulaSources` untuk catatan kaki yang tampil pada langkah terkait. Setiap entri harus memiliki judul/label, URL, penunjuk halaman bila ada, dan catatan hubungan rumus dengan sumber. Jangan menaruh seluruh modul pada semua langkah atau menganggap link folder sebagai sumber rumus.
- Bila persamaan benar-benar tertulis pada halaman rujukan, isi `sourceFormula` dengan TeX mentah sesuai sumber, tanpa delimiter, dan `sourceFormulaLabel` jika nomor tercetak terverifikasi. Jangan mengisi dari persamaan turunan yang tidak muncul di sumber. Panel rujukan menampilkan persamaan dalam KaTeX dengan tautan konteks.
- Nyatakan status dengan jelas: **tertulis pada sumber**, **diturunkan dari rumus/model sumber**, atau **data/geometri soal**. Hasil aljabar dan angka hitungan sendiri tidak boleh disebut jawaban resmi atau rumus yang disalin dari dosen.
- Bila satu langkah menurunkan beberapa baris dari satu hukum, satu catatan kaki yang menyebut hukum dan lingkup penurunan cukup. Tambahkan rujukan saat memakai hukum baru, hubungan sifat baru, atau data dari sumber lain.
- Pertahankan notasi sumber: simbol, indeks, besar/arah, satuan, nama titik, dan urutan koordinat. Beri definisi alias bila benturan simbol terjadi. Koreksi salah cetak secara terbuka dengan cek dimensi atau penurunan; tetap simpan transkripsi sumber aslinya.
- Nomor halaman PDF berarti urutan fisik halaman. Jika nomor cetak berbeda, sebutkan keduanya. Untuk foto lepas, sebutkan halaman naskah yang terlihat dan identitas foto; untuk web tanpa halaman, gunakan judul bagian. Jangan mengarang nomor persamaan atau halaman.
- Langkah tanpa rumus tidak perlu catatan kaki formula yang dipaksakan. Klaim konsep tetap perlu rujukan yang sesuai. Pada materi dan jawaban latihan, tampilkan sumber di dekat rumus melalui field yang tersedia atau catatan Markdown yang jelas.
- Notasi matematika di gambar mengikuti mutu rumus pada teks. Gunakan `DiagramMathLayer` untuk overlay Canvas/3D, `SvgMathLabel` untuk SVG, atau `MathExpression` untuk HTML. Indeks, pecahan, huruf Yunani, turunan, dan vektor tidak boleh diganti ASCII atau pseudo-subscript dengan `fillText`. Pastikan parser menerima label dan periksa tangkapan layar ponsel untuk ukuran, tumpang tindih, serta label yang terpotong.

### E. Pemetaan dan pemeriksaan isi

Tetapkan `CourseConfig.analysisFormat` sesuai mata kuliah: `'thermal-fluid'` untuk mata kuliah pada bagian A, `'mechanics'` untuk mata kuliah mekanika, atau `'general'` untuk alur umum. Gunakan `'general'` sebagai format IPE. Soal IPE yang memakai Bernoulli atau neraca panas tetap mengikuti format umum; hukum yang dipakai tidak mengubah mata kuliahnya. `ProblemItem.analysisFormat: 'mechanics'` boleh dipakai pada soal IPE yang menganalisis gaya/gerak dan memiliki FBD, misalnya sensor seismik. Pertahankan data, asumsi, langkah, dan rujukan pada semua format.

| Isi pembahasan | Field yang dipakai |
| --- | --- |
| Keadaan awal dan konteks | `known`: ringkasan keadaan fisik dan kondisi yang diberikan; berbeda dari salinan daftar angka. |
| Target | `asked`: semua target, acuan, dan satuan hasil. |
| Skema dan FBD | `simulation`, `simulations`, atau visual dalam konten yang tetap terbaca sebelum animasi berjalan. |
| Data | `given`: nilai, simbol, satuan, serta asal data; pisahkan dari asumsi dan hasil hitung. |
| Model dan asumsi | `assumptions`: asumsi beserta alasan dan dampaknya pada persamaan. |
| Analisis | `steps`: penurunan dan pemeriksaan; `formulaSources` berada pada langkah yang memakai rumus tersebut. |
| Naskah asli | `sourceDetails`: berkas, halaman, teks asli, bahasa sumber, dan status verifikasi; bukan pengganti catatan kaki rumus. `examFigures` untuk gambar soal yang direplikasi setia; `examFacsimiles` untuk cuplikan yang diizinkan untuk publikasi. |


#### Pisahkan naskah ujian dari penjelasan

- Tampilkan naskah utuh sebagai isi utama Soal, bukan parafrasa yang diikuti salinan dalam panel terlipat. Bandingkan redaksi, semua subsoal, opsi, data, satuan, notasi, dan urutan terhadap lembar yang benar. Setel `sourceDetails.originalStatus: 'verified'` hanya setelah perbandingan tersebut dan isi `originalLanguage`. Kutipan pendek, hasil OCR yang belum diperiksa, atau kesamaan angka bukan bukti redaksi persis. Simpan teks sumber tanpa penerjemahan. Pakai `originalFormat: 'markdown'` hanya untuk memulihkan struktur, tabel, dan notasi matematika (KaTeX) tanpa menulis ulang redaksinya.
- Gambar naskah juga bagian dari soal. Cocokkan geometri, dimensi, arah panah, simbol, urutan, dan semua label; sertakan deskripsi alternatif. Gambar ulang sebagai `examFigures` tanpa menambahkan jawaban. Buat FBD, sorotan, dan simulasi analisis terpisah. Gunakan `examFacsimiles` hanya jika publikasi cuplikan asli diizinkan dan sertakan transkripsi yang telah diperiksa untuk aksesibilitas. Akses ke folder sumber bukan izin otomatis untuk menyebarluaskan pindaian.
- Jika sumber tidak ada atau belum bisa diperiksa, pertahankan soal sementara sebagai ringkasan, tautkan berkas yang diketahui, dan catat kekurangannya. Jangan menerbitkan ulang scan tak berizin atau mengisi naskah dari dugaan. Mock-up dan soal karangan bukan naskah historis. Ringkasan analisis boleh dipakai dalam bagian KNOWN untuk mata kuliah yang memilih pola energi, terpisah dari redaksi soal.

`theoryOnly: true` hanya boleh dipakai setelah memastikan soal tidak menganalisis benda atau sistem fisik. Soal metode ukur yang masih memakai sistem massa–pegas, soal yang hanya memberi grafik respons mesin, dan penyelesaian dengan metode energi tetap memerlukan skema/FBD sesuai modelnya. Data visual contoh harus diberi label contoh dan tidak boleh masuk daftar data ujian.

Contoh kontrak catatan kaki; isi judul, URL, halaman, dan catatan harus mengikuti sumber yang sudah dibaca:

```ts
formulaSources: [{
  label: 'Judul materi atau lembar soal',
  url: 'https://alamat-berkas-sumber',
  pages: [7],
  note: 'Diturunkan dari hubungan amplitudo pada halaman ini; data dan geometri mengikuti lembar soal.',
}]
```

Jangan menyalin contoh URL atau halaman di atas sebagai rujukan nyata. Untuk web tanpa nomor halaman, hilangkan `pages` dan sebutkan judul bagian pada `note`. Jika bagian wajib belum punya padanan data, perluas renderer bersama atau nyatakan bagian itu secara jelas dalam konten; jangan membuangnya agar cocok dengan skema lama.

Sebelum memberi status selesai, buat daftar audit per soal: bagian wajib hadir, tiap subsoal terjawab, visual terbaca, simbol konsisten, asumsi benar-benar dipakai, dan tiap rumus memiliki dasar yang dapat dibuka. Hitung ulang besaran yang menentukan model atau jawaban, lalu cocokkan FBD dengan tanda setiap suku. Pemeriksaan jumlah link saja tidak membuktikan provenance.

## 4. Aturan Penulisan KaTeX & Bahasa
- Di dalam string TypeScript biasa (`'...'` atau `"..."`), escape backslash LaTeX menjadi double backslash (`\\frac`, `\\sqrt`, `\\text{m/s}`). Di dalam template literal multi-baris juga tetap gunakan `\\`.
- Gunakan spasi tipis `\\,` antara angka dan satuan: `$12.0\\,\\text{N/m}$`.
- Gunakan `\\text{...}` untuk satuan dan subskrip kata (`$c_{\\text{kritis}}$`, `$v_{\\text{cm}}$`).
- Jangan biarkan angka tanpa satuan pada hasil fisika/teknik.
- Pastikan tidak ada duplikasi `id` atau `slug` di seluruh modul dalam satu `CourseConfig`.

Gunakan disclosure bersama untuk rujukan rumus, petunjuk, dan penalaran. Bagian rujukan tetap tertutup saat awal dan harus beranimasi saat dibuka maupun ditutup, kecuali pengguna memilih reduced motion. Tulis simbol dalam isi, hasil akhir, dan label visual dengan renderer KaTeX yang tersedia; jangan menggunakan `aG`, `theta`, atau subskrip Unicode sebagai pengganti rumus.

## 5. Verifikasi Sebelum Selesai
Jalankan `pnpm typecheck` dan `pnpm --filter @tutor/app-<slug> build`, lalu pastikan semua soal ujian tampil rapi di tab `Per Bab` maupun `Per Ujian`. Buka satu contoh tiap format teknik yang dipakai pada desktop dan ponsel: urutan bagian, gambar/FBD, analisis, dan catatan kaki harus terbaca serta tautannya menuju berkas/halaman yang benar.
