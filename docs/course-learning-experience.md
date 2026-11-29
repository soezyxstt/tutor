# Pengalaman belajar bersama Tutor

Aturan ini berlaku pada setiap mata kuliah yang diterbitkan. Implementasikan di paket bersama agar paket baru langsung mengikuti pola yang sama.

## Soal historis dan pembahasan

- Gunakan redaksi lengkap yang dicocokkan dengan naskah, termasuk semua opsi dan subsoal. Tampilkan sebagai isi pertama bagian Soal, bukan sebagai salinan kedua di balik tombol. Pertahankan bahasa asli, notasi, nomor, dan gambar yang diperlukan. Tautkan berkas/halaman; tandai gambar ulang yang setia pada naskah. Diagram analisis dan data manipulatif tidak boleh dianggap gambar asli.
- Bila redaksi belum diverifikasi, sebut sebagai ringkasan dan tetap tautkan naskah selama bisa diidentifikasi. Jangan mengarang bagian yang tidak terbaca, mengklaim mock-up sebagai ujian historis, atau menyertakan pindaian yang belum diizinkan untuk publikasi.
- Pisahkan bagian utama dengan judul deskriptif dan garis pembatas yang jelas. Gunakan satu navigasi langkah yang tetap dapat dijangkau saat isi berubah tinggi. Pastikan kontrol tidak menutupi isi, bisa dipakai dengan papan ketik, dan fokus tidak hilang saat berpindah.
- Jawaban akhir, pemeriksaan, dan catatan yang merangkum jawaban melekat pada **langkah terakhir**. Langkah sebelumnya tidak menampilkan atau menautkannya sebagai bagian terpisah. Mode “Lihat semua langkah” meletakkan hasil di akhir. Pembahasan lawas tanpa langkah tetap memiliki panel jawaban setelah aksesnya terbuka; perlindungan jawaban mock-up tetap berlaku.
- Pola KNOWN, FIND, SCHEMATIC, GIVEN DATA, ENGINEERING MODELS, ANALYSIS hanya untuk mata kuliah energi yang memilih format itu secara eksplisit, bukan ketentuan ujian. Jangan gunakan pola itu sebagai default KinDin, MekMat, IPE, GMD, atau ALPD.

## Rujukan rumus

Rujukan dekat langkah yang memakai rumus dan tertutup pada keadaan awal. Isi label, tautan serta halaman, dan penjelasan apakah rumus dikutip, diturunkan, atau data dari soal. Jika persamaan tertulis di sumber dan editor telah memeriksa halaman itu, tambahkan `sourceFormula` sebagai TeX mentah tanpa delimiter `$`, tanpa mengubah simbol, urutan, maupun bentuk matematikanya. Jika tersedia dan sudah diperiksa, gunakan `sourceFormulaLabel` untuk nomor atau judul persamaan yang tercetak. Rumus muncul di panel yang sama dalam KaTeX. Tautan tetap berguna untuk membaca konteks; klik tautan tidak diperlukan untuk melihat persamaannya. Omit field jika sumber tidak mencetak persamaan atau belum bisa diperiksa. Jangan mengambil persamaan turunan dari langkah kemudian mengatribusikannya ke sumber. Terjemahkan penjelasan, bukan notasi atau nomor persamaan sumber.

## Tur pertama

- Tawarkan setelah membuka halaman belajar pada mata kuliah sungguhan, bukan dari katalog, halaman mock-up, atau showcase. Undangan nonmodal tidak merintangi membaca. Pengguna boleh lewati kapan saja dan mengulang lewat ikon bantuan.
- Empat langkah: navigasi materi/soal, alur pembahasan, Tanya AI berbasis bagian yang dipilih, dan contoh visual interaktif. Sorot elemen yang sungguh ada. Bila target tidak tersedia gunakan fallback yang wajar, bukan overlay kosong tanpa konteks.
- Contoh visual menjalankan renderer resmi UI SDK Tutor dengan input contoh lokal, diberi penjelasan bahwa itu bukan respons AI. Tombol akhir boleh membawa draf ke composer AI aktif tanpa mengirim. Jangan menimpa draf yang sudah berisi. Tidak ada pengiriman sampai pengguna menekan Kirim atau Enter.
- Gunakan animasi dari `motion/react` dan gaya dari `@tutor/ui`; hormati reduced motion. Dialog mengunci fokus, menerima Escape, dan memulihkan fokus ke pemicu atau mengalihkan ke composer sesuai pilihan. Buat kartu ringkas dan bisa digulir bila viewport sempit. Status sudah melihat tur bukan data akun; jangan menyimpan isi draf atau panggilan ke AI dalam penyimpanan status tur.
- QA desktop dan ponsel: undangan pertama, lewati lalu refresh, buka ulang, perpindahan sorotan, ketik atau pilih contoh, ubah slider contoh, Escape, fokus, dark mode, reduced motion, dan nol permintaan AI sebelum pengiriman yang disengaja.
