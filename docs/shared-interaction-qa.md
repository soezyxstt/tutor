# Pemeriksaan interaksi Tutor

Mulai dari komponen bersama di `@tutor/ui` dan `@tutor/core`, bukan dari UI satu mata kuliah. Perubahan di sana harus tetap bekerja di course yang tidak sedang diedit.

## Pemeriksaan otomatis

```bash
pnpm exec playwright install --only-shell chromium
pnpm --filter @tutor/app-kindin build
pnpm --filter @tutor/app-demo build
pnpm --filter @tutor/app-alpd build
pnpm test:motion
```

Workflow **Check Tutor** menjalankan smoke Chromium pada hasil build. Fixture KinDin mewakili langkah, rujukan rumus, dan simulasi yang ditulis pengajar. Halaman `?view=components&lang=en` di demo memakai komponen yang sama untuk dialog, accordion, dan visual hasil Tutor AI tanpa membutuhkan akses ke model. Fixture ALPD memilih teks yang berisi rumus, membuka Tutor AI, menahan respons tiruan sebelum potongan pertama, lalu memeriksa aliran jawaban, kegagalan, coba lagi, dan pembatalan. Jika menambah primitif, tambahkan fixture atau perluas uji; jangan bergantung pada screenshot diam atau sekadar keberadaan kelas CSS.

### Mock-up: mode belajar dan ujian

```bash
pnpm --filter @tutor/app-heat-transfer build
pnpm test:mock
```

Uji memakai paket UP-4/UAS PG yang sebenarnya pada desktop 1280 × 900 dan ponsel 390 × 844, dengan gerak normal dan reduced motion. Satu sesi memeriksa 40 soal beserta alasan empat opsi. Setiap ukuran menguji lembar rumus lengkap, label matematika, batas lebar halaman, gambar spektrum dan profil difusi, fullscreen dan Escape, serta fokus setelah tombol Next. Soal yang sedang keluar harus inert agar tombolnya tidak menerima fokus.

Pada ukuran dan setelan gerak yang sama, uji membuka skema bola berpembangkit dari esai UP-1, sirip dari PG UP-1, serta lapisan batas dengan bagian depan tanpa pemanasan dari PG UP-2. Jenis diagram dan ID soal berasal dari data paket. Gambar bukti mengambil SVG di layar penuh agar header halaman tidak menutup label; uji tetap memeriksa lebar halaman sebelum membuka layar penuh. Keterangan diagram memakai `MathMarkdown` bersama agar simbol tampil sebagai rumus.

Untuk gerak normal, uji juga membuka model 3D bola pada kedua ukuran. Uji harus mendapat canvas WebGL, radius 40 mm, suhu muka 65°C, dan suhu pusat 69°C. Slider probe mencapai kedua ujung, sementara profil suhu tetap dan penanda serta angkanya berubah. Fullscreen mempertahankan canvas dan posisi probe. Gambar 3D dan profil disimpan terpisah agar keduanya terlihat utuh di ponsel.

Alur uji juga membuka pembahasan lengkap, memakai Back/Forward, memuat ulang, memulai ujian, lalu beralih ke belajar dan kembali ke ujian. Mode belajar tidak boleh menulis percobaan; jawaban dan batas waktu tetap sama setelah kembali. URL harus mempertahankan mode, soal, dan parameter lain tanpa memuat jawaban.

Workflow mengunggah `mock-study-browser-review`, yang berisi `artifacts/mock-study-desktop.png`, `artifacts/mock-study-mobile.png`, versi reduced motion, gambar tiap diagram, dan `mock-study-report.json`. Saat uji gagal setelah browser terbuka, skrip juga menyimpan tangkapan layar saat gagal. Hasil tipe/unit atau skrip yang belum dijalankan bukan bukti uji Chromium lulus.

Secara default skrip menyajikan `apps/heat-transfer/dist` pada port lokal. `PLAYWRIGHT_CHROMIUM_EXECUTABLE` dapat menunjuk biner Chromium yang tersedia. `MOCK_STUDY_BASE_URL` memilih server Heat Transfer lain untuk pemeriksaan, dan `MOCK_STUDY_ARTIFACT_DIR` mengubah lokasi hasil. Jangan memakai server yang memiliki isi berbeda dari source yang sedang diuji.

## Pemeriksaan pada halaman yang berubah

### Tabel sifat dan konstanta

```bash
pnpm --filter @tutor/app-heat-transfer build
pnpm --filter @tutor/app-termo build
pnpm test:tables
```

Uji halaman Heat Transfer dan Engineering Thermodynamics yang benar-benar memakai tabel. Buka panel dari navbar dan tautan pada langkah. Periksa dua baris interpolasi, angka dan satuan, sumber serta nomor halaman, judul kolom yang tetap terlihat, dan scroll lokal pada ponsel. Buka-tutup tabel kecil lewat bagian lipat; Escape harus menutup panel besar dan mengembalikan fokus. Ganti bahasa serta pilihan tabel, lalu gunakan Back, Forward, dan reload. Tabel dan caption harus sesuai soal aktif.

Dalam mode belajar, sorotan menunjukkan sel yang dipakai. Dalam ujian yang belum selesai, panel hanya menampilkan tabel umum tanpa sorotan pembahasan. Uji juga URL langsung ke tabel khusus pembahasan, solusi yang terkunci, percobaan yang sudah selesai, dan keadaan saat penyimpanan browser gagal. Ulangi interaksi utama dengan reduced motion. Simpan laporan dan tangkapan layar kedua mata kuliah dari Chromium.

### Daftar periksa umum

- Di ponsel dan desktop, uji keadaan awal, buka, tutup, dan buka lagi sebelum transisi sebelumnya selesai. Panel harus bergerak ke ukuran yang benar tanpa meloncat atau menggeser fokus secara tidak terduga. Coba navigasi dengan keyboard, terutama Escape, Tab, dan fokus setelah menutup.
- Aktifkan **reduced motion**. Fungsi dan semantik harus sama, tanpa gerak yang tidak perlu.
- Buka visual di layar penuh. Ubah parameter, posisi waktu atau kamera, lalu keluar. Pastikan renderer tidak dipasang ulang, kontrol tetap dapat dijangkau, dan tidak ada scroll mendatar pada halaman.
- Periksa label dan vektor pada posisi awal serta posisi ekstrem. Pastikan simbol persamaan, indeks, vektor, dan satuan dirender sebagai matematika dan tidak bertabrakan dengan panah atau gambar. Untuk persamaan yang terlalu panjang, pecah di batas operator; gunakan scroll lokal hanya untuk rumus yang tidak bisa dipisah.
- Sertakan ukuran viewport dan fitur yang betul-betul diuji ketika melaporkan hasil. Sebutkan batas uji (misalnya fallback 2D jika WebGL tidak tersedia).

- Pada kutipan Tutor AI dan pratinjau pilihan teks, gunakan `MathMarkdown` agar LaTeX hasil pemilihan tetap tampil sebagai rumus. Uji teks biasa, rumus sebaris, dan rumus blok. Selama AI menunggu jawaban pertama, tampilkan status yang jelas dan animasi lokal pada indikator; jangan redupkan bacaan atau kutipan yang sudah tampil. Ganti status saat jawaban mulai terlihat, hapus saat selesai, batal, atau gagal, dan hormati reduced motion. Semua label status tersedia dalam bahasa Indonesia dan Inggris.


## Alur baca dan navigasi langkah

- Buka pembahasan dengan langkah pendek dan panjang. Setelah **Lanjut** atau **Sebelumnya**, tombol harus tetap di posisi yang sama; rumus, petunjuk dan visual di bawahnya boleh bertambah tinggi tanpa scrollbar vertikal kedua.
- Saat membaca langkah panjang, gunakan navigasi yang menempel di bawah daftar bagian. Langkah baru harus dapat dibaca dari awal. Uji juga pemilih langkah lewat keyboard, mode semua langkah, dan gerak dikurangi.
- Periksa materi yang memiliki dan tidak memiliki simulasi: setiap tautan daftar bagian harus menuju konten yang benar-benar ada. Judul besar, garis pemisah, dan penanda pendek memberi hierarki yang sama di materi, latihan, dan pembahasan, tanpa menambah kartu bertumpuk.

Pada pembahasan bertahap, jawaban akhir dan catatan pemeriksaan hanya muncul di akhir langkah terakhir. Uji langkah awal/tengah tanpa spoiler, langkah terakhir dengan hasil, serta kembali ke langkah sebelumnya. Mode sengaja menampilkan semua langkah meletakkan hasil setelah langkah terakhir.

Standar penerimaan tur dan perilaku sumber ada di [Pengalaman belajar bersama Tutor](course-learning-experience.md). Periksa preview dengan penyimpanan kosong dan buka ulang setelah dilewati. Pastikan tur membuka soal asli, sorotan memungkinkan seleksi langsung di isi halaman, dan tidak ada panggilan AI saat membuka blok dari bilah seleksi. Klik Buat visualisasi mengirim permintaan yang terikat pada kutipan dan merender hasil pada blok asli. Uji tanpa kredensial dengan stub aliran data. Area baca harus tetap dapat digunakan jika undangan tidak dipilih.
