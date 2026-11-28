---
name: build-course-simulation
description: Build and lazy-register course simulations in the shared Tutor app, with synchronized parameters and agent-readable controls. Use for custom 2D/3D visuals and charts; keep shared UI, AI tools, and provider logic in @tutor/core.
---
# Building & Registering Lazy-Loaded Course Simulations

Gunakan skill ini saat sebuah soal atau materi membutuhkan simulasi fisika, grafik teknik, atau visualisasi 3D khusus yang belum tersedia di registry bawaan (`damped-oscillator`).

## 0. Kontrak Visual Teknik dan Sumber

Baca **Format Analisis Teknik Wajib** pada `.agents/skills/author-course-content/SKILL.md` sebelum menggambar. Visual melayani model dan analisis berikut:

- Mata kuliah termodinamika, mekanika fluida, dan perpindahan panas: sediakan SCHEMATIC dengan sistem atau volume kendali, batas, dimensi, arah aliran/panas/kerja, dan titik keadaan yang sama dengan ANALYSIS.
- IPE: tampilkan alat/model ukur, masukan, keluaran, dan besaran yang dianalisis. Soal pengukuran aliran atau suhu tetap memakai alur IPE; adanya neraca panas atau Bernoulli tidak mengaktifkan enam judul termal. Sertakan FBD saat gaya atau gerak benda masuk analisis.
- Kinematika/dinamika/mekanika terkait: sediakan skema susunan **dan FBD** tiap benda yang dianalisis. Kecualikan hanya teori murni tanpa benda fisik dengan alasan jelas. Metode energi tidak menghapus kewajiban FBD.
- Teknik lain: pilih diagram/rangkaian/geometri yang memperlihatkan model, batas, masukan, dan keluaran. Grafik atau animasi hasil saja belum menggantikan visual model.

Pertahankan notasi, letak sambungan, lengan, jari-jari, arah koordinat, dan fase dari materi atau lembar soal. Baca gambar sumber pada resolusi yang cukup; teks hasil ekstraksi tidak cukup untuk menebak hubungan gerak. Tuliskan asumsi visual dan labeli nilai contoh yang tidak berasal dari soal.

Untuk FBD, isolasi benda dan tampilkan gaya/kopel nyata, reaksi, serta titik kerja. Bila memakai D'Alembert, bedakan inersia dari gaya nyata; cocokkan arah acuan dengan persamaan bertanda. Jelaskan bila gambar hanya memuat perubahan dinamik setelah keseimbangan statik dikurangkan. Jangan menghapus gaya yang mengubah kekakuan linear atau memasukkan dua bentuk inersia sekaligus.

Pastikan hubungan gerak tetap berlaku sepanjang animasi. Contoh: kabel tanpa selip di puncak benda menggelinding bergerak dua kali gerak pusat; dua jari-jari katrol memberi rasio gerak sesuai radius; gaya pegas mengikuti perpindahan relatif. Gunakan satu skala yang konsisten untuk komponen yang terikat. Pembatasan gambar tidak boleh membuat kabel putus, massa menembus tumpuan, atau membalik rasio gerak.

Sediakan gambar/skema yang terbaca sebelum siswa menjalankan animasi. Cantumkan sumber rumus pada langkah analisis melalui `formulaSources`, serta sumber gambar/parameter di konteks visual. Simulasi harus membantu siswa melacak gambar → hubungan gerak → neraca → hasil, bukan hanya menampilkan gerakan.

### Label matematika pada diagram

- Pakai komponen bersama dari `@tutor/core`: `DiagramMathLayer` untuk label overlay Canvas/3D, `SvgMathLabel` untuk SVG, dan `MathExpression` untuk label HTML. Baca kontrak helper terbaru sebelum menghubungkannya ke bidang gambar.
- Gunakan LaTeX untuk simbol berindeks, pecahan, huruf Yunani, vektor, dan turunan. Jangan menggantinya dengan teks ASCII (`x_ddot`, `F_k`, `theta`) atau susunan pseudo-subscript melalui `CanvasRenderingContext2D.fillText`. Teks penjelas biasa boleh tetap berupa teks biasa.
- Render KaTeX hanya saat isi label berubah. Pada animasi, perbarui posisi/transform label melalui ref atau mekanisme posisi helper; jangan merender matematika berulang atau memanggil React state tiap frame.
- Koordinat label harus mengikuti skala gambar yang sama dengan benda/titik acuannya, termasuk saat layar berubah ukuran. Jaga label tetap jelas pada tema terang dan gelap.
- Uji parser pada seluruh label. Ambil tangkapan layar ponsel dan desktop, termasuk keadaan awal, simpangan ekstrem, serta label panjang. Periksa ukuran simbol, indeks, pecahan, label terpotong, dan tumpang tindih; parser yang lulus belum menjamin gambar terbaca.

## 1. Pilih Library yang Tepat (Ringan & Sesuai Kebutuhan)
- **Persamaan diferensial / kinematika / osilasi / kontrol 2D**: Solver numerik RK4/Euler dalam TypeScript + HTML5 Canvas (paling ringan, ~2–4 kB gzip, 60fps).
- **Grafik matematika & vektor interaktif**: `mafs`.
- **Plot teknik / Bode plot / respons waktu / distribusi data**: `echarts` atau `uplot`.
- **3D spasial & mekanika benda tegar**: `@react-three/fiber` + `@react-three/drei` (dan `@react-three/rapier` bila butuh physics engine 3D WASM).

## 2. Kontrak Komponen Simulasi
Setiap komponen simulasi harus menerima `SimulationRendererProps` dari `@tutor/core`:
```tsx
import type { SimulationRendererProps } from '@tutor/core';

export default function MyCourseSim({
  params,
  playing,
  resetSignal,
}: SimulationRendererProps) {
  // Baca parameter dari `params.<key>`
  // Hormati `playing` (pause/play) dan `resetSignal` (reset state)
}
```

### Aturan Performa & Tema (Wajib)
1. **Jangan panggil React `setState` di dalam loop 60fps** (`requestAnimationFrame` / `useFrame`). Simpan state animasi di `useRef` dan baca `paramsRef.current` / `playingRef.current`.
2. **Adaptif Terang & Gelap**: Baca warna dari CSS variables pada `document.documentElement` (`--background`, `--surface-subtle`, `--foreground`, `--muted-foreground`, `--primary`, `--border`) — jangan hardcode warna hitam/putih statis.
3. **Responsif Mobile**: Baca `canvas.getBoundingClientRect()` dengan `window.devicePixelRatio`, dan padatkan teks telemetri saat lebar `< 460px` agar tidak terpotong di layar HP.

## 3. Registrasi Lazy-Loaded (Wajib Dynamic Import)
Daftarkan simulasi di `apps/<slug>/src/main.tsx` menggunakan `registerSimulation` sebelum `createRoot(...).render(...)`:
```ts
import { registerSimulation } from '@tutor/core';

registerSimulation('heat-conduction-1d', () => import('./simulations/heat-conduction-1d'));
```
Dengan `React.lazy`, library berat (Three.js, Rapier, ECharts) **hanya diunduh** saat siswa membuka halaman yang memakainya.

## 4. Hubungkan ke Konten & AI Tutor
Pasang spesifikasi `simulation` pada `ProblemItem`, `MaterialItem`, atau `PracticeItem`:
```ts
simulation: {
  id: 'sim-konduksi-1d',
  type: 'heat-conduction-1d',
  title: 'Profil Suhu Konduksi 1D',
  caption: 'Geser konduktivitas termal k untuk mengamati gradien suhu.',
  params: [
    { key: 'k', label: 'Konduktivitas (k)', unit: 'W/m·K', min: 10, max: 400, step: 10, defaultValue: 50 },
  ],
}
```
Otomatis:
- `SimulationStage` merender tombol Play/Pause, Reset, `Uji via AI`, dan slider parameter.
- Parameter tersimpan di `useTutorStore`. Tool `updateSimulationParams` hanya mengubah parameter yang terdaftar pada simulasi bawaan materi tersebut.
- Tutor membaca dan mengubah kontrol belajar lewat `snapshot`, `query`, dan `act`. Grafik atau animasi yang dibuat Tutor melalui `renderInteractivePlot`, `renderInteractive3D`, atau `renderInteractiveSimulation` memakai jalur kontrol ini, termasuk penggeser waktu.

Untuk kontrol eksplorasi tambahan, impor `AgentButton` dan `AgentSlider` dari `@tutor/core`. Gunakan `setParam` pada `SimulationRendererProps` untuk menjaga parameter visual dan slider bersama tetap sama. Beri setiap kontrol nama jelas yang mencakup judul simulasi. Pertahankan pilihan jawaban, penanda selesai, dan formulir chat sebagai tindakan siswa. Baca skill UI SDK resmi sesuai petunjuk `AGENTS.md` saat menambah jenis kontrol baru.

Pertahankan `<TutorApp course={course} />` dan worker factory dari starter. Daftarkan hanya visual khusus course di app; gunakan prompt, validator ekspresi, renderer hasil AI, dan gateway dari core tanpa menyalinnya. Jalankan `pnpm validate`, `pnpm typecheck`, `pnpm test`, dan build course setelah perubahan.

## 5. Pemeriksaan Visual yang Menentukan Kebenaran

Bandingkan keadaan acuan, simpangan positif/negatif, titik balik, dan gerak tiap mode dengan sumber serta persamaan. Periksa hubungan terikat, satuan/arah, fase, jalur gaya yang diminta, dan batas model. Uji label dan FBD pada lebar ponsel serta desktop; tidak boleh ada gaya penting tersembunyi atau garis penghubung terputus. Untuk node/simpul dan sudut kecil, bedakan hasil linear dari gerak hingga. Perhitungan yang benar belum cukup jika gambar mengajarkan model yang berbeda.
