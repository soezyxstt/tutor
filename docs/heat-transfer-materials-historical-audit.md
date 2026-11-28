# Audit materi dan soal historis Heat Transfer

Audit ini meninjau `materials.ts` dan `historical.ts` pada paket Heat Transfer. Isinya mencakup 16 materi, 16 latihan, serta 136 soal historis dari naskah 2024/2025 dan 2025/2026: 120 pilihan ganda dan 16 esai. Sumber soal, nomor, tahun, dan catatan ketidakpastian tetap mengikuti impor.

## Perbaikan isi

- Escape pada materi persamaan konduksi sempat mengubah `\alpha`, `\rho`, dan `\nabla` menjadi karakter kontrol atau baris baru. Seluruh kemunculan rusak pada ID/EN sudah diperbaiki.
- Soal pilihan ganda kedua pada setiap latihan kini meminta koreksi khusus sesuai kesalahan yang ditampilkan. Tiga pilihannya memiliki alasan masing-masing. Urutan opsi benar bervariasi, sedangkan ID opsi tetap agar jawaban tersimpan tetap dapat dipetakan. Latihan terbimbing memakai versi koreksi yang sama.
- Definisi diameter anulus membedakan diameter luar pipa dalam dari diameter dalam selubung. Teks memisahkan perimeter basah untuk diameter hidraulik dan perimeter panas untuk luas perpindahan kalor.
- Daya pancar radiasi kini jelas berarti daya per luas. Rumus jaringan dua permukaan menyatakan syarat selubung tertutup dan permukaan opak, difus, abu-abu. Soal satuan panjang gelombang membedakan konversi yang sah dari dugaan salah cetak.
- Pemindahan rujukan lama meninggalkan kalimat terputus, terutama pada versi Indonesia. Sebanyak 139 penggantian terarah memperbaiki kalimat dan memindahkan rincian rujukan panjang dari teks analisis ke catatan sumber. Notasi prime pada delapan string juga diperbaiki.
- Catatan sumber pada 18 langkah esai dilengkapi, termasuk tahanan konveksi, radius kritis, panjang masuk, NTU, LMTD, anulus, dan radiositas. Dua langkah konsep pendidihan kini memakai materi 12, sesuai isinya.
- Seluruh 136 tag topik ditelaah dari pertanyaan dan pembahasannya; 58 tag diperbaiki. Setiap soal memiliki satu tag `mNN`. Sebanyak 116 catatan sumber kuliah generik pada langkah MC mengikuti topik yang benar setelah audit ini. Rujukan buku dan sumber esai lintas topik tidak disamakan secara otomatis dengan tag.
- Skema soal `ht-2025-mc2-q22` memiliki `data.shape: 'wall'` sesuai permintaan soal energi total pada dinding. Renderer bersama menangani bentuk tersebut.

## Sebaran soal historis setelah audit

| Modul | Topik | Jumlah |
| --- | --- | ---: |
| M1 | Mekanisme panas dan neraca | 6 |
| M2 | Sifat, persamaan konduksi, dan syarat batas | 9 |
| M3 | Konduksi tunak dan tahanan | 10 |
| M4 | Insulasi kritis dan sirip | 7 |
| M5 | Konduksi dua dimensi | 9 |
| M6 | Konduksi tak tunak dan Biot | 18 |
| M7 | Banyak arah dan semi-tak hingga | 8 |
| M8 | Dasar konveksi dan lapisan batas | 32 |
| M9 | Konveksi paksa luar | 13 |
| M10 | Aliran dalam dan anulus | 15 |
| M11 | Konveksi bebas | 1 |
| M12 | Pendidihan dan kondensasi | 1 |
| M13 | Penukar kalor | 2 |
| M14 | Dasar radiasi | 1 |
| M15 | Pertukaran radiasi | 2 |
| M16 | Difusi massa | 2 |
| **Jumlah** | | **136** |

Soal dapat memakai beberapa konsep. Tag di atas menentukan tempat utama dalam navigasi; rujukan langkah tetap mengikuti hukum atau data yang digunakan pada langkah tersebut.

## Verifikasi

| Pemeriksaan | Hasil |
| --- | --- |
| Ekspresi matematika ID/EN | 4.400 ekspresi berhasil diproses KaTeX dengan mode ketat |
| Karakter kontrol tak diharapkan | 0 |
| Bidang teks terjemahan yang hilang | 0, dengan pencocokan ID pada array |
| Hitungan pembanding | 81 pemeriksaan lulus |
| Lint Bahasa Ajar | 0 P0; 42 peringatan P1 untuk peninjauan panjang dan alur teks |
| Lint Instructional Language | 0 P0; 5 peringatan P1 |
| Typecheck aplikasi | Lulus sebelum perubahan metadata sumber dan bentuk skema terakhir; gate repo memeriksa keadaan akhir |

Hitungan pembanding mencakup contoh numerik pada seluruh 16 materi, kasus MC yang memiliki hasil numerik, dan hasil kunci seluruh esai numerik. Nilai dihitung ulang dari data kasus, termasuk pencarian akar deret bata, suhu keluar penukar kalor, radiositas selubung, serta integral Planck untuk tafsir panjang gelombang milimeter. Selisih terbesar terhadap angka tampilan sekitar 0,10%, dari pembulatan. Esai distribusi suhu bola bersifat simbolik; hubungan gradien, fluks, dan neraca pembangkitan dipertahankan.

Audit membaca teks materi kuliah dan catatan sumber yang sudah tersedia. Pemeriksaan langsung buku *Fundamentals of Heat and Mass Transfer*, edisi 7, mencakup contoh yang mewakili risiko rumus: PDF 162-166 untuk konduksi radial dan radius kritis, PDF 326-327 untuk deret dinding, PDF 580 untuk anulus, serta PDF 903-904 untuk neraca radiositas. Nomor PDF memakai urutan fisik halaman. Penunjuk lain mengikuti metadata sumber yang diwariskan dari audit paket Perpan; laporan ini tidak mengklaim telah membuka ulang setiap halaman buku atau setiap foto ujian.

## Batas sumber yang tetap terlihat pada soal

- Pendidihan amonia 2024 memberi sifat yang meragukan dan tidak menyediakan konduktivitas cairan atau Prandtl yang cukup. Fluks nukleat dan penguapan tetap bersyarat. Angka kritis yang memakai data literal tidak diberi status hasil desain yang pasti.
- Pelat panas 2025 menghasilkan Rayleigh sekitar `1.80 × 10^12`; korelasi laminar pada naskah berada di luar rentangnya. Hasil `22.11 kW/m²` tetap diberi label hasil formal, dengan batas model pendidihan yang jelas.
- Radiasi selubung 2025 mencetak satuan mm. Tafsir literal dan dugaan μm menghasilkan angka berbeda. Reflektivitas dinding saja belum menentukan suhu dinding, sehingga pembahasan tetap membedakan dinding adiabatik yang meradiasi ulang dan dinding dingin.
- Difusi gas 2025 mencetak dimensi difusivitas yang salah. Koreksi ke m²/s serta syarat model fluks linear tetap dinyatakan. Konsentrasi permukaan dicari dari neraca difusi dan reaksi.
- Beberapa MC memang memiliki lebih dari satu pilihan benar, tidak memiliki pilihan tepat, atau kurang data. Audit mempertahankan penjelasan tersebut.

Tiga PDF persiapan lama merupakan bacaan tertaut. Audit ini tidak menambah soal atau kunci baru dari dokumen tersebut. Verifikasi visual, navigasi, dan gate repo dilakukan pada tahap integrasi bersama; hasil di atas hanya mencakup isi dua berkas yang ditinjau.
