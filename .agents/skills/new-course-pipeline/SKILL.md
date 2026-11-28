---
name: new-course-pipeline
description: End-to-end pipeline for creating a new course deployment in the tutor monorepo, configuring its Cloudflare Workers custom domain ({slug}.tutor.adihnursyam.com), GitHub Actions workflow, and updating COURSES.md.
---
# New Course Deployment Pipeline

Gunakan skill ini saat pengguna meminta membuat pembahasan/materi untuk **mata kuliah baru** yang belum terdaftar di `COURSES.md`.

## Langkah 1 — Cek `COURSES.md`
Pastikan slug mata kuliah belum ada di `COURSES.md`. Pilih slug pendek, huruf kecil, tanpa spasi (contoh: `perpan`, `statistika`, `kalkulus-1`, `mekflu`). Domain otomatis menjadi:
```
https://<slug>.tutor.adihnursyam.com
```

## Langkah 2 — Jalankan Generator CLI
Dari root monorepo, jalankan `pnpm install` dahulu jika dependensi checkout belum terpasang. Lalu:
```bash
pnpm new-course --slug <slug> --name "<Nama Mata Kuliah>" --code <KODE>
pnpm install
```

Perintah ini otomatis membuat:
1. `apps/<slug>/` (disalin dari `apps/starter`, memakai `@tutor/core` dan `@tutor/ui`).
2. `apps/<slug>/wrangler.jsonc` dengan:
   - `name: "tutor-<slug>"`
   - `main: "src/worker.ts"` (menggunakan `createTutorWorker()` dari `@tutor/core/worker`)
   - `assets: { directory: "./dist", binding: "ASSETS", not_found_handling: "single-page-application" }`
   - `routes: [{ pattern: "<slug>.tutor.adihnursyam.com", custom_domain: true }]`
3. `.github/workflows/deploy-<slug>.yml` yang mem-build `@tutor/app-<slug>` dan menjalankan `wrangler deploy` dengan secret GitHub:
   - `CLOUDFLARE_ACCOUNT_ID: ${{ secrets.CF_ACCOUNT_ID }}`
   - `CLOUDFLARE_API_TOKEN: ${{ secrets.CF_DEPLOY_PAGES_TOKEN }}`
4. Baris baru di `COURSES.md`.

Pertahankan entry UI `TutorApp`, worker `createTutorWorker()`, dependensi `workspace:*`, dan CSS bersama dari starter. Generator memeriksa template sebelum menyalinnya. `pnpm validate` memeriksa batas yang sama pada setiap course: layer UI SDK, sumber Tailwind core/UI, rute API, gateway, dan binding setelan katalog. Tambahkan konten dan registrasi simulasi di app; ubah UI, prompt, atau alat Tutor yang berlaku umum di `packages/core` atau `packages/ui`.

### Pemetaan katalog wajib sebelum publikasi

1. Buka [SIX Kurikulum ITB 2024](https://six.itb.ac.id/pub/kur2024), lalu tabel prodi terkait. Cocokkan **kode mata kuliah** dengan tabel itu; jangan mengira semester dari judul, awalan kode, tahun ujian, atau teks `course.semester`.
2. Isi `course.curriculum` dengan `institution: 'ITB'`, `year: 2024`, dan `placements`. Setiap placement menyimpan `programCode`, `programName: { id, en }`, `semester`, serta `sourceUrl` ke halaman `https://six.itb.ac.id/pub/kur2024/<kode-prodi>`. Contoh lengkap ada di `docs/catalog-and-admin.md`.
3. Untuk mata kuliah lintas prodi, catat setiap pasangan prodi/semester yang terbukti di sumber. Kode mata kuliah yang berbeda tidak boleh digabung hanya karena namanya mirip. Pakai nama prodi yang sama dengan course lain untuk kode prodi yang sama.
4. Tetap gunakan `catalog.status: 'draft'` sampai data ini pasti dan isi selesai. `pnpm validate` serta build katalog menolak course terbit yang belum punya pemetaan sah. Jangan menghapus pemeriksaan deploy atau memakai `catalog.listed: false` untuk melewatinya.

## Langkah 3 — Susun Konten & Simulasi
- Ikuti skill `author-course-content` untuk mengisi `apps/<slug>/src/content/` (jika soal banyak, pecah per modul/ujian, misal `src/content/m1-konduksi.ts`, `src/content/m2-konveksi.ts`, lalu gabungkan di `src/content/course.ts`).
- Sebelum menulis, buat matriks cakupan sumber: mata kuliah, ujian, nomor soal/subsoal, halaman, gambar, model analisis, dan rumus dasar. Mata kuliah termodinamika, mekanika fluida, dan perpindahan panas memakai enam bagian **KNOWN, FIND, SCHEMATIC, GIVEN DATA, ENGINEERING MODELS, ANALYSIS**. IPE memakai alur pengukuran dengan data, target, skema, model, asumsi, analisis, dan sumber, termasuk pada soal aliran atau suhu. Analisis gaya/gerak tetap memerlukan FBD; teori murni tanpa benda dapat memakai pengecualian yang dijelaskan. Ikuti rincian pada bagian **Format Analisis Teknik Wajib** di skill authoring.
- Buat satu contoh lengkap untuk tiap model utama dalam alur mata kuliah yang dipilih, lalu cek struktur, notasi, FBD/skema, dan catatan kaki formula sebelum memperbanyak konten. Sesuaikan model fisik dan sumber setiap soal.
- Jika butuh visualisasi khusus (grafik ECharts, Mafs, solver numerik Canvas, 3D R3F/Rapier), ikuti skill `build-course-simulation`.

## Langkah 4 — Perbarui `COURSES.md`
Lengkapi kolom **Ringkasan Konten & Ujian** di `COURSES.md` (jumlah modul, daftar materi, latihan, paket ujian UTS/UAS, dan simulasi).

## Langkah 5 — Verifikasi Wajib
Jalankan dari root monorepo:
```bash
pnpm validate
pnpm typecheck
pnpm test
pnpm --filter @tutor/app-<slug> build
```
Pastikan:
- 0 error TypeScript di seluruh workspace.
- Pemetaan kurikulum sesuai tabel sumber dan lulus `pnpm validate`; pastikan filter mata kuliah/prodi/semester pada build katalog menampilkan course di pasangan yang benar.
- Build produksi selesai bersih tanpa warning broken import.
- Jalankan `pnpm --filter @tutor/app-<slug> preview` dan verifikasi tampilan desktop & mobile, termasuk pembahasan, pilihan teks, dan kontrol simulasi yang ditambahkan.
- Rekonsiliasi matriks cakupan dengan konten jadi: semua subsoal, bagian analisis, gambar/FBD, dan catatan kaki rumus harus ada. Periksa halaman sumber pada contoh yang mewakili tiap hukum/model; jangan menganggap jumlah rujukan atau lolos TypeScript membuktikan kebenaran sumber.
- Uji parse label matematika pada gambar dan ambil tangkapan layar ponsel. Gunakan `DiagramMathLayer`, `SvgMathLabel`, atau `MathExpression` sesuai bidang gambar; jangan meloloskan ASCII atau pseudo-subscript sebagai pengganti notasi. Pastikan animasi hanya memperbarui posisi label, bukan render KaTeX atau React state setiap frame.

## Langkah 6 — Deploy
- Commit pada feature branch atau push ke `main` sesuai instruksi pengguna.
- Jalankan `pnpm validate` sebelum setiap deploy. Pertahankan langkah ini pada workflow baru maupun yang sudah ada. Build katalog otomatis membaca pemetaan terbaru dari setiap `course.ts`; jangan membuat daftar course manual.
- Workflow `.github/workflows/deploy-<slug>.yml` otomatis berjalan saat ada perubahan di `apps/<slug>/**`, `packages/ui/**`, atau `packages/core/**`, lalu men-deploy ke `https://<slug>.tutor.adihnursyam.com`.
- Workflow memakai secret bersama `CF_AIG_TOKEN` untuk gateway BYOK. Starter mewariskan binding `TUTOR_CONFIG` ke `tutor-catalog`; pilih model melalui admin katalog agar semua course memakai setelan yang sama. Variabel model pada starter hanya menjadi nilai cadangan saat setelan pusat tidak tersedia. Ikuti `docs/cloudflare-setup.md` dan `docs/catalog-and-admin.md` untuk infrastruktur bersama.
- Uji generator pada `pnpm test` membuat course sementara, membangun UI aslinya, dan memeriksa worker beserta alat AI melalui provider lokal tiruan. Uji ini tidak menggantikan pemeriksaan domain dan provider setelah deploy.
