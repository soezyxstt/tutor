# MS2105 · Kinematika dan Dinamika

Paket ID/EN mengikuti silabus MS2105: gerak partikel, kinematika benda tegar, mobilitas, kendala komputasional, gaya dan percepatan, kerja dan energi, impuls dan momentum, serta kerja virtual dan dinamika Lagrange.

## Cakupan naskah

| Kelompok tahun akademik | UTS 1 | UTS 2 | UAS |
| --- | --- | --- | --- |
| MS2105 2024/25 | 4 soal | 4 soal | A1–A10 dan B1–B2 |
| MS2105 2025/26 | 4 soal | 4 soal | Tidak ada dalam sumber |
| MS2111 2023/24 (tambahan) | No. 1a–b | Adaptasi no. 2 | Tidak digunakan |

### Seleksi dari kurikulum MS2111

| Soal | Keputusan | Hubungan dengan silabus MS2105 |
| --- | --- | --- |
| UTS 1 no. 1a–b | Masuk sebagai soal tambahan | Diagram batang dan sambungan, hitung mobilitas. Bentuk soalnya sama dengan mekanisme jendela MS2105 UTS 1 2025 no. 4. |
| UTS 1 no. 2–4 | Tidak dimasukkan | Gambar 2–4 tidak tersedia. Metode pusat sesaat muncul di kuliah, tetapi geometri yang diperlukan untuk mencari hasil tidak tersedia. |
| UTS 2 no. 1 | Tidak dimasukkan | Kerja virtual termasuk dalam bahan rujukan, tetapi gaya pada mekanisme enam batang bergantung pada Gambar 1 berskala yang tidak tersedia. |
| UTS 2 no. 2 | Adaptasi parametrik, bukan jawaban numerik resmi | Kendala slider-crank, percepatan benda tegar, dan diagram gaya sesuai materi 06/07/09a. Gambar 2 tidak tersedia, sehingga konfigurasi dan sudut dinyatakan sebagai model latihan. |
| UTS 2 no. 3 | Tidak dimasukkan | Penyeimbangan rotor pada dua bidang tidak sebanding dengan bentuk soal MS2105 2024–2025 yang disediakan, dan Gambar 3 tidak tersedia. |

Materi tidak menyertakan salinan PDF. Gunakan tautan naskah dan sumber rumus di halaman pembahasan.

## Uji lokal

Dari akar monorepo:

```sh
pnpm validate
pnpm typecheck
pnpm test
pnpm --filter @tutor/app-kindin build
pnpm --filter @tutor/app-kindin preview
```

Gunakan `?lang=id&item=uts2-2024-q3` untuk silinder pada gerobak, `?lang=en&item=uts1-2025-4` untuk sambungan jendela, dan `?item=computational-materi` untuk slider-crank.

## Kontrol visual

- Pada engkol-peluncur, **Ulang maju-mundur** memutar satu siklus maju lalu memutar ulang garis waktu ke belakang. **Ulang maju** terus memutar ke arah fisik yang sama. Jeda untuk menggeser waktu dengan keyboard atau sentuhan.
- Lapisan **Kecepatan** dan **Percepatan** dinonaktifkan saat pertama dibuka. Nyalakan salah satu atau keduanya untuk melihat arah vektor dan nilai komponennya. Skala kedua jenis panah berbeda. Putar balik adalah kontrol pemutaran; vektor tetap memakai turunan model waktu maju.
- Visual gerobak dan jendela bisa dibuka dalam 3D atau 2D. Pada gerobak, penanda C menunjukkan titik material silinder yang sedang menyentuh alas. Kecepatannya sama dengan alas pada saat kontak, tetapi percepatan vertikalnya tidak nol ketika silinder berputar. Nilai gerak jendela mengikuti asumsi ilustratif yang tertulis di halaman, bukan laju engsel dari soal.
- Tombol **Buka layar penuh** mempertahankan posisi, parameter, dan pemutaran saat dialog dibuka. Tekan Escape untuk menutup.
