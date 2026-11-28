# Pemeriksaan interaksi Tutor

Mulai dari komponen bersama di `@tutor/ui` dan `@tutor/core`, bukan dari UI satu mata kuliah. Perubahan di sana harus tetap bekerja di course yang tidak sedang diedit.

## Pemeriksaan otomatis

```bash
pnpm exec playwright install --only-shell chromium
pnpm --filter @tutor/app-kindin build
pnpm --filter @tutor/app-demo build
pnpm test:motion
```

Workflow **Check Tutor** menjalankan smoke Chromium pada hasil build. Fixture KinDin mewakili langkah, rujukan rumus, dan simulasi yang ditulis pengajar. Halaman `?view=components&lang=en` di demo memakai komponen yang sama untuk dialog, accordion, dan visual hasil Tutor AI tanpa membutuhkan akses ke model. Jika menambah primitif, tambahkan fixture atau perluas uji; jangan bergantung pada screenshot diam atau sekadar keberadaan kelas CSS.

## Pemeriksaan pada halaman yang berubah

- Di ponsel dan desktop, uji keadaan awal, buka, tutup, dan buka lagi sebelum transisi sebelumnya selesai. Panel harus bergerak ke ukuran yang benar tanpa meloncat atau menggeser fokus secara tidak terduga. Coba navigasi dengan keyboard, terutama Escape, Tab, dan fokus setelah menutup.
- Aktifkan **reduced motion**. Fungsi dan semantik harus sama, tanpa gerak yang tidak perlu.
- Buka visual di layar penuh. Ubah parameter, posisi waktu atau kamera, lalu keluar. Pastikan renderer tidak dipasang ulang, kontrol tetap dapat dijangkau, dan tidak ada scroll mendatar pada halaman.
- Periksa label dan vektor pada posisi awal serta posisi ekstrem. Pastikan simbol persamaan, indeks, vektor, dan satuan dirender sebagai matematika dan tidak bertabrakan dengan panah atau gambar. Untuk persamaan yang terlalu panjang, pecah di batas operator; gunakan scroll lokal hanya untuk rumus yang tidak bisa dipisah.
- Sertakan ukuran viewport dan fitur yang betul-betul diuji ketika melaporkan hasil. Sebutkan batas uji (misalnya fallback 2D jika WebGL tidak tersedia).
