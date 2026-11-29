import type { ProblemItem } from '@tutor/core';

const R = String.raw;
type ExamOriginal = { original: string; originalLanguage: 'id'; figures: NonNullable<ProblemItem['examFigures']> };

/** MS2110, UTS1 9 October 2023 and UTS2 13 November 2023. */
export const legacy2023Originals: Partial<Record<string, ExamOriginal>> = {
  'legacy-2023-u1-2': {original: R`2\. [30%] Dua batang baja ($E=200\,\mathrm{GPa}$, $\sigma_y=250\,\mathrm{MPa}$) dihubungkan pada batang siku “kaku” pada titik A dan C. Batang siku ditumpu oleh pin pada titik B, dan batang pada titik A dan C. Kedua batang tidak memiliki tegangan awal. Batang siku diberi beban $F=10\,\mathrm{kN}$ pada titik D. Jika diameter batang (1) dan (2) adalah sama, tentukan

a. gaya pada batang (1) dan (2)

b. diameter kedua batang dalam *mm* terdekat sehingga faktor keamanan pada kedua batang tidak kurang dari 1.5`, originalLanguage: 'id', figures: [{src: '/exam-figures/legacy-2023-u1-2.svg', alt: "Siku A–B–C tertumpu pada B. A–D dan D–B masing-masing 120 mm, B–C 120 mm. Gaya F ke bawah di D; batang (1) vertikal di bawah A dan (2) horizontal di kanan C, masing-masing 200 mm.", page: 1}]},
  'legacy-2023-u1-3': {original: R`3\. [40%] Saat rotasi ditahan pada ujung bawah setiap batang, torsi sebesar 80 N.m diaplikasikan pada ujung A dari batang AB. Diketahui $G=77{,}2\,\mathrm{GPa}$ untuk kedua batang, tentukan

a. tegangan geser maksimum pada batang CD

b. sudut puntir pada ujung A`, originalLanguage: 'id', figures: [{src: '/exam-figures/legacy-2023-u1-3.svg', alt: "Dua poros vertikal dengan ujung bawah B dan D tertahan, panjang 240 mm, diameter AB 18 mm dan CD 15 mm. Roda gigi AB berjari-jari 75 mm dan CD berjari-jari 50 mm.", page: 1}]},
  'legacy-2023-u2-3': {original: R`3\. [20%] Tegangan-tegangan pada suatu titik di tabung bawah rangka sepeda ditunjukkan pada Gambar 4. Diketahui bahwa salah satu besar tegangan utama sama dengan 44 MPa dalam kondisi tarik.

(a) Tentukan besarnya tegangan $\sigma_y$.

(b) Tentukan besar tegangan-tegangan utama dan orientasinya, lalu gambarkan kondisi tegangan utama tersebut pada elemen segi empat.`, originalLanguage: 'id', figures: [{src: '/exam-figures/legacy-2023-u2-3.svg', alt: "Gambar 4. Frame sepeda dan kondisi tegangan yang terjadi. Pada elemen, normal 33 MPa mengarah keluar pada sisi x, sigma_y mengarah keluar pada sisi y, dan geser 13 MPa ke bawah pada muka x positif dan ke kiri pada muka y positif.", page: 2}]},
};
