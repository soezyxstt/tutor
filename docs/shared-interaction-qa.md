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

## Pemeriksaan pada halaman yang berubah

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
