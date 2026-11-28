# WF2101 · Mekanika Material

Paket bilingual untuk Teknik Mesin ITB, semester 3, 3 SKS. Pemetaan mengikuti [daftar kurikulum](https://six.itb.ac.id/pub/kur2024/131) dan [silabus WF2101](https://six.itb.ac.id/pub/kur2024/matakuliah/50991).

Sepuluh bab mencakup tinjauan statika, tegangan, regangan dan sifat mekanik, beban aksial, torsi, lentur, gaya lintang, transformasi tegangan, beban kombinasi, dan defleksi balok. Model balok, poros, dan lingkaran Mohr dapat diubah dan diperbesar melalui komponen Tutor bersama. Dimensi lab bersifat ilustratif.

| Naskah | UTS 1 | UTS 2 | UAS |
| --- | --- | --- | --- |
| 2024/25 | 3 | 2 | 2 |
| 2025/26 | 3 | 2 | 2 |
| 2023/24, ekuivalensi MS2110 | 2 pilihan | 1 pilihan | Tidak digunakan |

Sumber utama ialah [arsip Soal dan Pembahasan 2024–2025](https://drive.google.com/drive/folders/1WFuQgHL1nSeZkI4rCaqFBnfTmwS4lyUG). Dua naskah UTS 1 tercetak **WF2102** meski nama arsip dan isi soal sesuai Mekanika Material. Kode naskah dicatat sebagai ketidaksesuaian sumber, bukan sebagai perubahan kode mata kuliah di SIX. Naskah 2023 dipilih untuk kompatibilitas aksial, kompatibilitas torsi lewat roda gigi, dan invers transformasi tegangan; soal lama lain tidak diperlukan pada susunan ini. Tidak ada naskah berlabel 2026/27 dalam daftar yang ditinjau.

Bab yang memakai slide lama menautkan halaman yang relevan. Presentasi dan soal lama hanya dipakai bila topiknya masih tercakup dalam silabus. Pembahasan dan diagram ditulis ulang, bukan salinan naskah atau kunci resmi. Mekanika Material tidak mengikuti template pembahasan energi. Ringkasan data dan asumsi adalah alat belajar, bukan format jawaban ujian.

`pnpm --filter @tutor/app-mekmat build` membangun paket; `pnpm test` mencakup audit cakupan, terjemahan, dan cek analitik tiga model.
