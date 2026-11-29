# AGENTS.md — Tutor Monorepo Operating Manual

Repo ini adalah monorepo untuk platform materi, latihan, dan pembahasan soal interaktif per mata kuliah (`<slug>.tutor.adihnursyam.com`) yang di-host di **Cloudflare Workers (Static Assets + Hono AI API)**.

Jika pengguna hanya menyebut repo ini dan memberikan tautan/berkas materi, soal ujian, atau referensi lalu meminta Anda membuat/memperbarui pembahasan, ikuti panduan ini dari awal sampai akhir tanpa perlu menanyakan ulang arsitektur dasar.

---

## 1. Peta Cepat Repo

- **`apps/catalog`**: Katalog pusat di `tutor.adihnursyam.com`. Build membaca konfigurasi semua mata kuliah secara otomatis. Jangan buat daftar katalog manual.
- **`docs/catalog-and-admin.md`**: Acuan publikasi katalog, terjemahan `id`/`en`, setelan AI bersama, dan login admin.

- **`COURSES.md`** — Indeks resmi seluruh mata kuliah yang sudah ada, domain custom, nama Worker, workflow deploy, dan daftar modul/ujiannya. **Selalu baca file ini lebih dulu** untuk mengecek apakah mata kuliah sudah ada atau perlu dibuat baru.
- **`packages/ui` (`@tutor/ui`)** — Sistem desain, token warna kontras belajar (terang & gelap), primitif Shadcn/Radix, dan animasi `motion/react`.
- **`packages/core` (`@tutor/core`)** — Engine aplikasi bersama: layout & sidebar (`Per Bab` & `Per Ujian`), renderer Markdown + KaTeX, langkah pembahasan, latihan interaktif (`PracticeView`), registry simulasi *lazy-loaded*, **Inline AI Tutor** (+ *highlight-to-ask*), 10 alat pengajaran dan visual, 3 alat UI SDK resmi (`snapshot`, `query`, `act`), dan factory Cloudflare Worker (`createTutorWorker`).
- **`packages/sim-numeric` (`@tutor/sim-numeric`)** — Lapisan numerik & geometri bersama (*lazy-loaded* lewat app): wrapper `pmndrs/math` (`math`), integrator ODE (RK4/RK45), dan solver linear (tridiagonal/LU `Float64Array`).
- **`packages/sim-2d` (`@tutor/sim-2d`)** — Primitif visualisasi teknik 2D (painter Canvas FBD/skema terhubung ke `DiagramMathLayer`, tema diagram, serta subpath terpisah `@tutor/sim-2d/echarts`).
- **`packages/sim-3d` (`@tutor/sim-3d`)** — Pondasi visualisasi 3D spasial (`supportsWebGL2`, `supportsWebGPU`, `SpatialViewport` dengan `frameloop="demand"` & kontrol keyboard, serta `SpatialLabels` terhubung ke `DiagramMathLayer`).
- **`apps/<slug>`** — Deployment per mata kuliah. Setiap app hanya menyimpan konfigurasi mata kuliah, konten (`src/content/`), simulasi khusus (bila perlu), `wrangler.jsonc`, dan entrypoint minimal `<TutorApp course={course} />`.
- **`apps/starter`** — Template bersih yang disalin oleh `pnpm new-course`.
- **`apps/demo`** — Showcase referensi (`FI1101 · Mekanika & Getaran`) + katalog Komponen Core UI (`?view=components`).
- **`scripts/new-course.mjs`** — CLI generator untuk membuat app mata kuliah baru, `wrangler.jsonc`, workflow `.github/workflows/deploy-<slug>.yml`, sekaligus mendaftarkannya ke `COURSES.md`.

---

## 2. Skill Set Bundled di Repo

Baca skill yang relevan di `.agents/skills/` sebelum mengeksekusi tugas:

| Skill | Lokasi | Kapan Digunakan |
| --- | --- | --- |
| **new-course-pipeline** | `.agents/skills/new-course-pipeline/SKILL.md` | Membuat mata kuliah baru dari nol, setup domain `<slug>.tutor.adihnursyam.com`, Cloudflare Workers & GitHub Actions, serta memperbarui `COURSES.md`. |
| **pedagogical-structure** | `.agents/skills/pedagogical-structure/SKILL.md` | Standar struktur pedagogis 4 fase (Exam Hook → Micro-Theory + Decision Check → Worked Example + Rationale → Faded Practice 3 tingkat), Socratic/Rubric AI, dan verifikasi 5 lapis. |
| **author-course-content** | `.agents/skills/author-course-content/SKILL.md` | Mengubah referensi/soal/PDF/URL menjadi `MaterialItem`, `PracticeItem`, dan `ProblemItem` (dengan KaTeX, step-by-step, dan metadata `exam` lintas bab). |
| **build-course-simulation** | `.agents/skills/build-course-simulation/SKILL.md` | Membuat visualisasi/simulasi interaktif *lazy-loaded* (RK4 Canvas, Mafs, ECharts, R3F/Rapier) yang terhubung ke slider & AI tool `updateSimulationParams`. |

### External Skills (Wajib Rujuk Langsung — Jangan Duplikasi)

Saat mengubah kontrol yang dipakai Tutor AI, baca skill resmi UI SDK pada `packages/core/node_modules/@ui-sdk/core/skills/ui-sdk/SKILL.md`, lalu indeks `packages/core/node_modules/@ui-sdk/react/docs/llms.txt`. Baca halaman komponen dan `docs/agents.md` sesuai tugas. Paket `@ui-sdk/core` dan `@ui-sdk/react` memakai versi yang sama; ikuti dokumen versi terpasang. Jangan ubah kebijakan umur rilis agar paket baru bisa dipasang.

Kontrol belajar memakai `AgentButton` dan `AgentSlider`, yang dapat diimpor dari `@tutor/core`, dengan gaya dari `@tutor/ui`. Beri nama yang jelas dan unik pada setiap kontrol. `agent-runtime.ts` membatasi bacaan serta tindakan pada pelajaran aktif. Pertahankan jawaban kuis, centang kemajuan, penanda, dan formulir percakapan sebagai tindakan siswa. Alat pembuat grafik, tampilan 3D, dan simulasi memakai skema data tervalidasi; alat tersebut berbeda dari pustaka UI SDK resmi. Jangan jalankan kode bebas dari model.

Saat menulis narasi materi, pembahasan soal, petunjuk, atau latihan, **selalu gunakan versi terbaru** dari kedua skill berikut yang berada di repository **`soezyxstt/agent-skills`** (via skill terpasang di agent atau baca langsung dari `soezyxstt/agent-skills`):
- **`bahasa-ajar`** (`soezyxstt/agent-skills`) — standar gaya bahasa pengajaran Bahasa Indonesia yang jernih, natural, dan mudah dipahami.
- **`instructional-language`** (`soezyxstt/agent-skills`) — prinsip penyusunan kalimat instruksional dan alur pedagogis agar penjelasan tidak bertele-tele dan efektif untuk belajar.

---

## 3. Alur Kerja Standar (End-to-End Pipeline)

Pada checkout baru, jalankan `pnpm install` sebelum memakai generator atau validasi.

1. **Cek Indeks**: Buka `COURSES.md`.
   - Jika mata kuliah **belum ada** → jalankan:
     ```bash
     pnpm new-course --slug <slug> --name "<Nama Mata Kuliah>" --code <KODE>
     pnpm install
     ```
   - Jika mata kuliah **sudah ada** → langsung edit di `apps/<slug>/src/content/`.
2. **Analisis Sumber Referensi**: Ekstrak konsep inti (untuk `kind: 'material'`), soal cek pemahaman (untuk `kind: 'practice'`), dan soal ujian/tutorial lengkap (untuk `kind: 'problem'`).
   - **Petakan kurikulum sebelum publikasi**: Buka [SIX Kurikulum ITB 2024](https://six.itb.ac.id/pub/kur2024), lalu tabel program studi. Cocokkan `course.code` dengan kode mata kuliah yang sama pada tabel. Isi `course.curriculum` dengan tahun 2024 dan setiap pasangan prodi/semester beserta tautan sumbernya. Nama yang mirip, awalan kode, tahun ujian, dan teks `course.semester` bukan bukti semester studi. Contoh lengkap ada di `docs/catalog-and-admin.md`.
3. **Susun Konten**:
   - Ikuti struktur 4 fase & anti-wall-of-text pada skill `pedagogical-structure`, serta gaya bahasa dari `bahasa-ajar` & `instructional-language`.
   - Terapkan **format analisis teknik wajib** pada bagian 3A di bawah sesuai mata kuliah dan arahan pengguna. Pilih model serta gambar dari isi soal, lalu tampilkan analisis dan sumber rumus sebagai bagian pembahasan yang dapat dibaca siswa.
   - Kelompokkan berdasarkan **Bab / Modul** di `course.modules`.
   - Tampilkan naskah historis yang telah dicocokkan sebagai soal utama, bukan parafrasa dengan salinan rangkap. Isi status verifikasi dan sumber; letakkan gambar soal di dekat naskah dan visual analisis di pembahasan. Jangan menandai kutipan atau ringkasan sebagai naskah utuh, atau menyalin pindaian tanpa hak publikasi. Ikuti rincian pada skill `author-course-content`.
   - Untuk soal ujian (UTS/UAS/Kuis), **wajib** isi field `exam: { term, year, number }` agar otomatis muncul di tab **`Per Ujian`** pada sidebar meski soal ujian mencakup lintas bab.
   - Pecah pembahasan menjadi langkah-langkah atomik (`steps[]`) dengan KaTeX, `checkpoint` 1-klik, `rationale` (*"Kenapa pakai cara ini?"*), petunjuk (`hint`), `finalAnswer`, dan `takeaway`.
4. **Tambah Simulasi Interaktif (Bila Relevan)**:
   - Jika materi/soal sangat terbantu oleh grafik dinamis, solver numerik, atau visualisasi 3D, buat komponen terpisah dan daftarkan secara *lazy-loaded* via `registerSimulation(type, () => import('./...'))` sebelum render `<TutorApp />`.
   - Aksi **Buat visualisasi** di pembahasan soal hanya memakai `ProblemItem.visualization` (simulasi yang cocok dengan naskah) atau `visualizationPlot` (grafik persamaan yang sudah diperiksa). Ini berlaku juga untuk percakapan lanjutan dan tidak bergantung pada model. Tanpa keduanya tampilkan tautan gambar/skema sumber, bukan animasi tebakan. Pertahankan asisten teks dan kontrol visual yang sudah terpasang.
   - Untuk setiap grafik soal, periksa angka awal, arah/tanda, satuan, keadaan batas, dan kendala yang mengikat gerak. Nilai tetap harus berupa konstanta, bukan slider. Bagian grafik yang tidak mungkin secara fisik harus kosong dan dijelaskan, bukan dipaksa bernilai nol. Verifikasi kedua bahasa dan tambahkan uji regresi numerik.

5. **Perbarui `COURSES.md`**:
   - Pastikan jumlah modul, daftar ujian, dan status deployment di `COURSES.md` selalu mutakhir.
6. **Verifikasi Wajib Sebelum Selesai**:
   ```bash
   pnpm validate
   pnpm typecheck
   pnpm test
   pnpm build
   ```
   Pastikan lulus validasi skema/pedagogi dan batas UI/worker bersama (`pnpm validate`), tidak ada error TypeScript, tidak ada broken LaTeX, dan chunk simulasi berat terpisah (*lazy-loaded*). Uji generator pada `pnpm test` memeriksa build UI dan worker dari course yang benar-benar dibuat lewat CLI.
7. **Deployment (Cloudflare Workers via GitHub Actions)**:
   - Setiap app di `apps/<slug>` memiliki `wrangler.jsonc` dengan custom domain `<slug>.tutor.adihnursyam.com` dan workflow `.github/workflows/deploy-<slug>.yml` yang menggunakan GitHub Secrets:
     - `CF_ACCOUNT_ID`
     - `CF_DEPLOY_PAGES_TOKEN`
   - Push ke branch `main` (atau jalankan `workflow_dispatch`) akan otomatis mem-build dan men-deploy Worker + Static Assets + endpoint `/api/ai`.

---

## 3A. Standar Pembahasan Teknik untuk Semua Course

Standar ini berlaku untuk course baru dan pembahasan yang diperbarui. Pilih susunan pembahasan sesuai mata kuliah dan arahan pengguna. Enam judul termal hanya untuk mata kuliah energi yang dipilih secara eksplisit, seperti termodinamika, mekanika fluida, dan perpindahan panas. Ini konvensi pembahasan Tutor, bukan ketentuan ujian. Untuk mata kuliah energi baru, selaraskan daftar persetujuan pada scripts/check-course-runtime.mjs, course.analysisFormat, dan TUTOR_ANALYSIS_FORMAT di Worker. Jangan aktifkan dari satu soal atau berdasarkan kata kunci. Pada mekanika, tampilkan diagram dan analisis; letakkan data dan asumsi sebagai catatan pendukung. Pada IPE, pertahankan alur pembahasan pengukuran, termasuk saat soal memakai Bernoulli atau neraca panas. Struktur langkah interaktif tetap dipakai; jumlah langkah mengikuti kebutuhan subsoal, bukan batas tetap. Rincian, contoh, dan pemetaan field ada pada `.agents/skills/author-course-content/SKILL.md`, bagian **Format Pembahasan Teknik**.

| Mata kuliah atau kebutuhan analisis | Bagian wajib |
| --- | --- |
| Matematika, termasuk Aljabar Linear dan Persamaan Diferensial | Gunakan `analysisFormat: 'mathematics'`: **Soal → Pembahasan → Jawaban dan pemeriksaan**. Ikuti subsoal, pilih metode hitung atau bukti, nyatakan syarat yang perlu, dan periksa hasil. Visual hanya mendukung konsep. Jangan memakai bagian Known, Find, Schematic, atau model teknik sebagai format jawaban matematika. Arahan Tutor AI, materi, dan latihan harus mengikuti alur ini. |
| Mata kuliah termodinamika, mekanika fluida, dan perpindahan panas | **KNOWN → FIND → SCHEMATIC → GIVEN DATA → ENGINEERING MODELS → ANALYSIS**. Pisahkan cerita/kondisi awal, target, gambar sistem atau volume kendali, data beserta satuan dan sumber, asumsi model, lalu penurunan dan hasil. |
| IPE: Instrumentasi, Pengukuran & Eksperimen | Alur pengukuran: data dan target ukur, alat atau model, skema/rangkaian, asumsi, analisis bertahap, serta hasil dan batasnya. Gunakan format umum; sertakan FBD saat gaya atau gerak masuk analisis. Soal ukur aliran dan suhu tetap memakai alur IPE ini. |
| Kinematika, dinamika, getaran, dan mekanika terkait | Data dan target, **FBD/diagram benda bebas** untuk benda yang dianalisis, hubungan gerak, asumsi, analisis bertahap, dan rujukan rumus. Teori murni tanpa benda atau sistem fisik boleh tanpa FBD; jelaskan pengecualian tersebut. |
| Bidang teknik lain | Visual yang menjelaskan model, asumsi, rumus dengan sumber, dan analisis bertahap. Pilih visual sesuai isi: rangkaian, diagram proses, geometri, diagram blok, atau grafik data. |

- **Ikuti notasi sumber.** Pertahankan simbol, arah positif, nama titik, dan satuan dari materi/soal. Nyatakan hubungan jika koordinat baru diperlukan. Bila sumber salah atau ambigu, tampilkan catatan koreksi dan alasan; jangan mengubahnya diam-diam.
- **Tautkan setiap rumus ke sumber yang tepat.** Tampilkan catatan kaki pada langkah yang memakainya, dengan judul berkas, halaman/nomor persamaan bila tersedia, dan tautan. Utamakan lembar soal serta materi kuliah yang diberikan. Bedakan rumus yang tertulis di sumber, rumus yang diturunkan dari model, dan data/geometri yang hanya berasal dari soal. Daftar pustaka umum di akhir tidak menggantikan rujukan per langkah.
- **Rujukan rumus tetap ringkas.** Pakai bagian kecil yang bisa dibuka dan ditutup, dengan keadaan awal tertutup. Judul, halaman, tautan, dan catatan asal rumus tetap tersedia saat siswa membukanya.
- **Sertakan tabel sifat dan konstanta yang dipakai.** Aturan ini berlaku pada setiap mata kuliah yang memerlukan tabel, termasuk termodinamika, perpindahan panas, dan mekanika fluida. Utamakan tabel dari ebook, materi Drive, atau naskah ujian yang diberikan. Simpan tabel terstruktur di `course.referenceTables` dan tautkan pemakaiannya lewat `referenceTables` pada materi, data soal, langkah, atau pembahasan mock-up. Tabel besar memakai panel bersama dari navbar; tabel kecil yang muat satu layar memakai bagian lipat inline. Jangan membuat panel sendiri di app.
- **Sorot sel yang benar-benar dipakai.** Nyatakan kondisi pencarian, satuan, baris, dan kolom. Untuk interpolasi, sorot kedua baris pengapit dan jelaskan hitungannya dalam langkah. Bedakan nilai tabel, nilai soal, dan nilai model/perhitungan tambahan melalui `provenance`, sumber, halaman, serta catatan. Pertahankan presisi dan datum sumber; jangan menyebut angka buatan atau hasil solver sebagai salinan tabel buku. Bila hanya cuplikan tabel tersedia, nyatakan batasnya. Lihat [panduan tabel acuan](docs/reference-tables.md).
- **Tabel harus menjaga konteks belajar.** Terjemahkan judul, label, dan catatan tanpa mengubah ID, angka, satuan, atau sel acuan. Pilihan tabel besar memakai parameter `table`. Tabel umum dapat memakai `examAvailable: true`; data khusus pembahasan dan sorotan jawaban hanya muncul pada mode belajar atau setelah ujian selesai. Tautan langsung tidak boleh membuka tabel pembahasan pada ujian yang masih berjalan.
- **FBD harus mendukung persamaan.** Gambar tiap benda yang diisolasi, gaya, momen, reaksi, titik kerja, lengan, serta arah koordinat yang dipakai. Bedakan gaya nyata dari gaya/kopel inersia bila memakai D'Alembert. Jangan menjumlahkan inersia dua kali. Gambar susunan sistem saja belum memenuhi FBD.
- **Visual harus tersedia saat analisis dibaca.** Simulasi boleh melengkapi gambar sumber atau skema berlabel. Jangan mengandalkan animasi yang belum dimuat, teks “bayangkan gambar”, atau gambar hias untuk memenuhi kewajiban visual.
- **Label matematika gambar wajib memakai renderer matematika.** Gunakan `DiagramMathLayer` untuk overlay Canvas/3D, `SvgMathLabel` untuk SVG, dan `MathExpression` untuk label HTML. Jangan mengganti indeks, pecahan, huruf Yunani, turunan, atau vektor dengan teks ASCII maupun pseudo-subscript dari `fillText`. Render KaTeX sekali saat teks berubah; selama animasi, perbarui posisi label tanpa merender ulang matematika atau memakai React state tiap frame. Uji semua label lewat parser dan tangkapan layar ponsel.
- **Buktikan hubungan model ke hasil.** Tulis neraca umum, sebutkan asumsi yang menghapus suku, turunkan secara simbolik, substitusi data bersatuan, lalu periksa dimensi, tanda, batas model, dan semua subbagian soal.

Sebelum menyatakan pembahasan teknik selesai, audit urutan bagian, kecocokan gambar dengan persamaan, cakupan subsoal, notasi, dan catatan kaki rumus. Validasi tipe saja tidak membuktikan isi rujukan atau ketepatan FBD.

---

## 4. Aturan Desain & Invarian UI (Jangan Dilanggar)

Ikuti [standar pengalaman belajar](docs/course-learning-experience.md) untuk naskah asli dan gambar, hasil di langkah terakhir, rumus sumber yang tampil di tempat, dan tur pertama semua mata kuliah. Terapkan serta uji fitur tersebut melalui komponen bersama, bukan salinan per paket.

### Bahasa dan publikasi

- Gunakan `sourceLanguage` dan `translations` pada `CourseConfig`. Semua teks UI bersama memakai `useLanguage()` dari `@tutor/core`; jangan menambah teks antarmuka satu bahasa saja.
- Pertahankan ID modul, item, langkah, opsi, dan parameter saat menerjemahkan. Terjemahkan teks saja. Jangan membuat ID baru per bahasa.
- Starter memakai `catalog.status: 'draft'`. Setelah isi selesai dan lolos verifikasi, ubah ke `'published'` sebelum push ke `main`. Workflow katalog membaca data baru secara otomatis.
- Semua mata kuliah yang diterbitkan wajib punya `curriculum`: `institution: 'ITB'`, `year: 2024`, dan `placements` berisi `programCode`, `programName.id/en`, `semester`, serta `sourceUrl` dari tabel prodi SIX yang sesuai. Pakai kode prodi yang tetap, bukan nama sebagai ID. Jika satu mata kuliah tercantum di beberapa prodi, tulis tiap pasangan prodi/semester sebagai placement terpisah. Jangan memisahkan keduanya menjadi dua daftar yang bisa salah dipasangkan.
- `pnpm validate` dan build katalog menolak metadata kurikulum yang hilang/tidak sah. Workflow deploy wajib menjalankan validasi sebelum mengirim Worker. Jangan melewati pemeriksaan ini, menebak metadata, atau menyembunyikan course untuk meloloskan deploy. Pertahankan status draft jika pemetaan belum pasti; demo dan starter tetap di luar katalog.
- Filter katalog memakai kode mata kuliah, kode prodi, dan semester studi dari metadata ini. Pilihan terakhir disimpan di browser. Perubahan daftar course harus tetap memulihkan pilihan yang masih sah dan membuang pilihan yang sudah tidak tersedia.
- Kontrol navigasi seperti select, tab, pilihan paket, mode belajar, dan nomor soal memakai `useUrlState` atau parser bersama `useUrlSearch` dari `@tutor/core` (`@tutor/core/catalog` untuk katalog/admin). Ikuti [aturan URL bersama](docs/url-state.md). Batasi nilai dengan ID yang sah, pertahankan parameter lain, dan pulihkan pilihan saat Back, Forward, atau reload. Jangan menyalin router ke dalam app.
- Parameter filter katalog yang eksplisit mengalahkan pilihan tersimpan sebagai satu set; parameter yang tidak ada memakai `all`. Tautan `?course=MS3103` harus bekerja meski browser menyimpan prodi lain. Tanpa parameter filter, pulihkan pilihan tersimpan yang sah. Reset memakai `course=all` agar tautannya jelas.
- Pakai history `push` untuk pilihan halaman/tab dan `replace` untuk normalisasi atau pergantian nomor soal yang sering. Jangan menambah riwayat untuk nilai yang sama, menghapus parameter milik kontrol lain, atau menggeser halaman saat hanya mengganti filter.
- Jawaban, draf esai, pilihan kuis, nilai, progres, penanda, percakapan, kredensial, dan draf setelan admin tetap lokal. Jangan membuat primitif `Select`/`Tabs` menyimpan semua nilai ke URL secara otomatis; hubungkan hanya kontrol navigasi yang sesuai.
- App `demo` hanya untuk referensi UI dan pengujian. Jangan masukkan demo ke katalog publik atau gunakan demo untuk mengisi katalog yang masih kosong.
- Katalog menandai terjemahan yang belum lengkap dan menampilkan bahasa sumber sebagai pengganti. Jangan mengklaim terjemahan lengkap jika hanya judul yang diterjemahkan.
- Untuk katalog/admin, gunakan entry point `@tutor/core/catalog` agar halaman tidak memuat engine simulasi dan matematika yang tidak dipakai.
- Login admin hanya tersedia di Worker katalog. Semua Worker mata kuliah membaca pilihan model dari `https://tutor.adihnursyam.com/api/tutor-config`.

- **Satu Sistem UI Bersama**: Jangan membangun ulang sidebar, topbar, layout, atau primitif UI di dalam `apps/<slug>`. Selalu impor dari `@tutor/core` dan `@tutor/ui`.
- **Default Course Baru**: Pertahankan entrypoint, CSS, dan worker starter. `scripts/check-course-runtime.mjs` menjaga pemakaian paket workspace, layer UI SDK, sumber Tailwind, API, serta setelan AI pusat melalui `pnpm validate` dan pemeriksaan generator. Konten dan simulasi khusus tetap berada di app. Perubahan sistem pengajaran bersama masuk ke core agar setiap course mendapat pembaruan pada deploy berikutnya.
- **Hampir 0 Cards**: Hindari membungkus paragraf, soal, atau langkah dalam kotak card/shadow. Gunakan tipografi, spasi lega, garis tipis 1px (`border-border`), dan callout `border-l-2`.
- **Tanpa Eyebrow / Pill Title**: Jangan tambahkan label uppercase kecil di atas judul (seperti `SIMULASI INTERAKTIF` atau pill badge dekoratif).
- **Kontrol Minimalis**:
  - `Select`: tanpa border (hanya teks + chevron).
  - Icon button (`size="icon"`): tanpa border dan tanpa background.
  - Button biasa: padding ringkas (`@tutor/ui` `Button`).
- **Ikon AI**: Jangan gunakan `Sparkles`. Gunakan `BotMessageSquare`.
- **Breadcrumb Tunggal**: Breadcrumb hanya tampil di topbar; jangan duplikasi di header artikel.
- **Animasi adalah default komponen bersama.** Gunakan disclosure, accordion, dialog, sheet, tab, dan transisi dari `@tutor/ui` atau `@tutor/core`. Hindari `<details>` mentah atau pelepasan panel lewat `hidden`/render bersyarat yang melewati fase keluar. Panel menyesuaikan tinggi mengikuti isi, menutup sebelum dikeluarkan dari layout, dan menghormati `prefers-reduced-motion`. Isi yang sedang ditutup tidak boleh dapat ditab. Untuk mode tanpa gerak, pergantian keadaan tetap harus berfungsi.
- **Fullscreen adalah default semua visual interaktif.** Simulasi course otomatis mendapat tombol melalui `SimulationStage`; grafik, visual 3D, dan simulasi hasil Tutor AI memakai bingkai fullscreen bersama. Daftarkan visual lewat jalur bersama, bukan dialog baru per mata kuliah. Fullscreen dibuka atas tindakan siswa, mempertahankan elemen yang sama, sudut kamera, posisi waktu, dan nilai kontrol. Uji tombol tutup, Escape, pemulihan fokus, serta ukuran viewport yang berubah.
- **Pemeriksaan browser wajib untuk perubahan UI interaktif.** Jalankan `pnpm test:motion` setelah build KinDin, demo, dan ALPD. Uji halaman yang benar-benar berubah pada ponsel dan desktop: buka dan tutup termasuk Escape, ganti langkah, uji reduced motion, lalu periksa di fullscreen apakah label saling menimpa, rumus terpotong, atau kontrol/keadaan simulasi hilang. CI yang hanya memvalidasi tipe bukan bukti animasi terlihat. Lihat [daftar uji](docs/shared-interaction-qa.md).
- **Kontrol gerak sesuai gambar**: Tombol putar harus menggerakkan model atau penanda waktu yang relevan. Diagram statis memakai `playback: false`; gunakan `defaultPlaying: false` jika gambar harus menunggu siswa menekan putar. Uji putar, jeda, reset, dan geser waktu pada spesifikasi yang dipakai halaman, bukan hanya pada contoh factory. Nyatakan skala waktu atau gerak contoh, dan pertahankan hubungan fisiknya.
- **Inline AI Tutor**: Interaksi AI selalu bersifat *inline* tepat di bawah bagian/langkah/simulasi atau lewat *highlight-to-ask*, bukan drawer/sheet samping yang menutupi bacaan. Kutipan pilihan teks dan pratinjaunya memakai `MathMarkdown`; jangan tampilkan sumber LaTeX sebagai teks biasa. Tampilkan indikator menunggu sampai ada jawaban atau visual yang benar-benar terlihat, dengan animasi lokal yang menghormati reduced motion; hapus indikator saat selesai, batal, atau gagal.

### Review mock-up

Setiap opsi pilihan ganda wajib memiliki `feedback` yang menjelaskan alasan benar atau salah secara spesifik. Gunakan analisis dan visual sesuai kebutuhan soal. `solutionSimulation` hanya muncul pada review atau mode belajar; soal tetap harus bisa dikerjakan tanpa visual pembahasan. Mode belajar tidak membuat atau mengganti percobaan. Ikuti `docs/mock-exams.md`.
