# Indeks Mata Kuliah & Deployment (`COURSES.md`)

Daftar resmi seluruh deployment mata kuliah di monorepo `soezyxstt/tutor`.
Setiap mata kuliah di-host terpisah sebagai **Cloudflare Worker (Static Assets + Hono AI API)** pada subdomain `<slug>.tutor.adihnursyam.com`.

> **Catatan untuk AI Agent:** Selalu periksa tabel ini sebelum membuat app baru. Saat membuat mata kuliah baru lewat `pnpm new-course`, baris baru akan ditambahkan otomatis; lengkapi kolom ringkasan modul/ujian setelah konten selesai disusun.

## Daftar Deployment Aktif

Katalog pusat: `https://tutor.adihnursyam.com`, Worker `tutor-catalog`, workflow `.github/workflows/deploy-catalog.yml`. Admin: `/admin`. Katalog membaca app mata kuliah secara otomatis saat build.

App `demo` merupakan referensi UI dan tidak muncul di katalog publik.

Katalog memisahkan mata kuliah lewat filter mata kuliah, program studi, dan semester.
Pemetaan berasal dari `course.curriculum` pada setiap app. Cocokkan kode mata kuliah
dengan [kurikulum ITB 2024](https://six.itb.ac.id/pub/kur2024) sebelum publikasi.
MS3103, MS3104, dan MS3105 berada pada **Teknik Mesin (131), semester 5** menurut
[tabel prodi](https://six.itb.ac.id/pub/kur2024/131); MS2105, MS2103, WF2101, dan WF2102 berada pada semester 3.
WF2101 dan WF2102 juga berada pada semester 3 [Teknik Dirgantara (136)](https://six.itb.ac.id/pub/kur2024/136) dan [Teknik Material (137)](https://six.itb.ac.id/pub/kur2024/137).
Validasi dan build katalog
menolak course terbit tanpa pemetaan yang lengkap. Lihat `docs/catalog-and-admin.md`.

Semua mata kuliah memakai UI dan Tutor AI bersama dari `@tutor/core` dan `@tutor/ui`. Buat mata kuliah baru lewat `pnpm new-course` agar struktur pembahasan, preset pilihan teks, UI SDK, simulasi AI, dan prompt tutor ikut terpasang. Perbaikan pada paket bersama berlaku untuk semua app; workflow tiap mata kuliah membangun dan merilis ulang saat paket tersebut berubah.

| Slug | Kode | Mata Kuliah | Domain | Worker Name | Workflow CI/CD | Status | Ringkasan Konten & Ujian |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `demo` | `FI1101` | Mekanika & Getaran | `https://demo.tutor.adihnursyam.com` | `tutor-demo` | `.github/workflows/deploy-demo.yml` | Showcase / Core Reference | 2 modul (`M1 Osilasi Teredam`, `M2 Dinamika Benda Tegar`), 2 materi, 1 latihan, 3 pembahasan (`UTS 2024`, `UTS 2023`), simulasi RK4, katalog Core UI (`?view=components`) |
| `starter` | `MK1001` | Template Starter | `https://starter.tutor.adihnursyam.com` | `tutor-starter` | *(template — tidak di-deploy)* | Template | Template bersih untuk `pnpm new-course` |
| `ipe` | `MS3105` | Instrumentasi, Pengukuran & Eksperimen | `https://ipe.tutor.adihnursyam.com` | `tutor-ipe` | `.github/workflows/deploy-ipe.yml` | Aktif | 8 modul, 8 materi, 8 set latihan (30 soal konsep, 8 tugas terbimbing, 8 esai), 47 soal ujian dengan 419 langkah, 90 visual, UTS 1/UTS 2/UAS 2023 sampai 2025, bahasa Indonesia dan Inggris |
| `gmd` | `MS3104` | Getaran Mekanik Dasar | `https://gmd.tutor.adihnursyam.com` | `tutor-gmd` | `.github/workflows/deploy-gmd.yml` | Aktif | 10 bab, 10 materi dan panduan belajar, 38 unit konsep, 10 set latihan (30 soal konsep, 10 tugas terpandu, 10 esai), 25 soal ujian dengan 127 langkah dan 36 visual, 8 set UTS 1/UTS 2/UAS 2023 sampai 2025; UAS 2023 tidak tersedia di sumber. Seluruh 46 bagian tersedia dalam bahasa Indonesia dan Inggris; naskah ujian mempertahankan bahasa aslinya. |
| `heat-transfer` | `MS3103` | Perpindahan Panas dan Massa | `https://perpan.tutor.adihnursyam.com` | `tutor-heat-transfer` | `.github/workflows/deploy-heat-transfer.yml` | Aktif | 16 bab dan panduan, 16 set latihan, 136 pembahasan ujian (120 pilihan ganda dan 16 esai) UP-1 sampai UP-4 2024/2025; 12 paket mock-up (2 UP-1, 2 UP-2, 5 UP-3, 3 UP-4/UAS), total 160 pilihan ganda dan 16 esai, 136 pembahasan lengkap mock. Mode ujian atau langsung belajar; alasan tiap opsi. 43 tabel acuan dengan sorotan sel. Lab interaktif, diagram, dan model 3D (bola, kawat berlapis, bata transien). Domain lama heat-transfer tetap aktif. Bahasa Indonesia dan Inggris. |
| `kindin` | `MS2105` | Kinematika dan Dinamika | `https://kindin.tutor.adihnursyam.com` | `tutor-kindin` | `.github/workflows/deploy-kindin.yml` | Aktif | 8 bab, panduan belajar, latihan konsep, UTS 1 dan UTS 2 2024–2025, UAS 2024 (28 soal), 2 latihan tambahan MS2111 2023 yang diseleksi; Indonesia dan Inggris; FBD, simulasi engkol-peluncur, gerobak-silinder, serta mekanisme jendela. |
| `alpd` | `WF2102` | Aljabar Linear dan Persamaan Diferensial | `https://alpd.tutor.adihnursyam.com` | `tutor-alpd` | `.github/workflows/deploy-alpd.yml` | Aktif | 8 bab dan panduan, 14 unit konsep, 8 set latihan (16 soal konsep, 8 tugas terbimbing, 8 esai), 15 soal ujian terpilih dengan 43 langkah (2023 sampai 2025), 3 lab interaktif dan 1 grafik sumber pada 6 bagian. Indonesia dan Inggris lengkap; soal ekuivalen mencantumkan mata kuliah asal dan Kurikulum 2019. |
| `termo` | `MS2103` | Termodinamika Teknik | `https://termo.tutor.adihnursyam.com` | `tutor-termo` | `.github/workflows/deploy-termo.yml` | Aktif | 12 bab dan panduan, 12 set latihan, 41 soal utama esai dari 11 ujian 2023 sampai 2025, seluruh subsoal, 4 mock esai UP-1 sampai UP-4/UAS dengan 14 pembahasan, 25 tabel acuan dengan sorotan sel, piston 3D serta skema dan grafik keadaan. Indonesia dan Inggris. |
| `mekmat` | `WF2101` | Mekanika Material | `https://mekmat.tutor.adihnursyam.com` | `tutor-mekmat` | `.github/workflows/deploy-mekmat.yml` | Aktif | 10 bab, 10 set latihan, 14 pembahasan UTS/UAS 2024–2025, 3 soal ekuivalensi MS2110 2023, dan lab balok, poros, serta lingkaran Mohr. Semester 3 Teknik Mesin ITB; Indonesia dan Inggris. |

## Infrastruktur & Secret Bersama

- **Hosting**: Cloudflare Workers dengan Static Assets (`./dist`) + API route `/api/ai` (`@tutor/core/worker`).
- **Custom Domain Pattern**: `<slug>.tutor.adihnursyam.com` (dideklarasikan di `apps/<slug>/wrangler.jsonc`).
- **GitHub Actions Secrets** (di repo `soezyxstt/tutor`):
  - `CF_ACCOUNT_ID` → dipetakan ke `CLOUDFLARE_ACCOUNT_ID` dan disuntikkan ke Worker var
  - `CF_DEPLOY_PAGES_TOKEN` → dipetakan ke `CLOUDFLARE_API_TOKEN`
  - `CF_AIG_TOKEN` *(pasang sekali di GitHub Secrets)* → otomatis disinkronkan ke seluruh Worker untuk **Cloudflare AI Gateway BYOK** (`tutor-ai-gateway`)
- **AI Providers (BYOK via Cloudflare AI Gateway `/compat`)**:
  - Model utama dan cadangan bisa diubah di `https://tutor.adihnursyam.com/admin`; pilihan berlaku untuk semua mata kuliah.
  - Primary default: `google-ai-studio/gemini-2.5-flash`
  - Fallback default: `openai/gpt-4o-mini` (bisa ditambah Muse AI via Custom Provider `custom-muse/<model>`)
  - Panduan lengkap setup AI Gateway BYOK & R2: [`docs/cloudflare-setup.md`](docs/cloudflare-setup.md)
