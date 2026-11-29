import type { ProblemItem } from '@tutor/core';
import { decision, refs, sourceFile, step, tex } from './helpers';

const MS2102_UTS23_ID = '1trJJeQUc9zkRjQDeJ5bJcjlHnM5ae4Hx';
const MS2102_UAS23_ID = '1epAmpMkPbFAehI_1QB8EkM4UJlic0eH_';
const DINSIS_UTS1_24_ID = '1xsC1Lyqnf3lJ_bwbAY6qi7nThK8Wn3qu';
const DINSIS_UTS2_24_ID = '1xt3_ekLgoxyhuTozzqbKs1zie8PfybPY';
const DINSIS_UAS_24_ID = '1xrzvsxZnBxqN6htRJNuIXys3ZQCKjyVO';

export const problemsK2019: Record<string, ProblemItem[]> = {
  m2: [
    {
      id: 'alpd-ms2102-uts23-q1',
      kind: 'problem',
      slug: 'ms2102-kurikulum-2019-uts-2023-no-1-eliminasi-gauss',
      title: 'MS2102 (Kurikulum 2019) UTS 2023 No. 1: Eliminasi Gauss pada SPL tegangan',
      source: 'MS2102 Analisis Teknik Dasar (Kurikulum 2019) · UTS 2023 No. 1',
      exam: { term: 'UTS MS2102 (Kurikulum 2019)', year: 2023, number: 1 },
      difficulty: 'dasar',
      estimatedMinutes: 12,
      tags: ['MS2102', 'Kurikulum 2019', 'SPL', 'eliminasi Gauss', 'OBE'],
      theoryOnly: true,
      known:
        'Tiga tegangan struktur $T_1, T_2, T_3$ dihubungkan oleh sistem tiga persamaan linier dari naskah UTS 2023 MS2102 Analisis Teknik Dasar (Kurikulum 2019).',
      assumptions: [
        'Perhitungan diselesaikan secara eksak dengan pecahan lalu dinyatakan pula dalam desimal empat angka di belakang koma.',
      ],
      statement: tex`**Sumber mata kuliah:** MS2102 Analisis Teknik Dasar (*Basic Engineering Analysis*, **Kurikulum 2019**): UTS 19 Oktober 2023, No. 1 (bobot 20%).

Pada suatu struktur, terdapat tiga tegangan $T_1$, $T_2$, dan $T_3$ yang dinyatakan oleh sistem persamaan linier:
$$\begin{cases} 5T_1 + 6T_2 + 5T_3 = 7{,}0 \\ T_1 + 2T_2 + 4T_3 = 2{,}4 \\ 4T_1 + 2T_2 = 4{,}0 \end{cases}$$
Hitung $T_1$, $T_2$, dan $T_3$ menggunakan metode **Eliminasi Gauss**.`,
      given: [
        tex`$5T_1 + 6T_2 + 5T_3 = 7{,}0$`,
        tex`$T_1 + 2T_2 + 4T_3 = 2{,}4$`,
        tex`$4T_1 + 2T_2 + 0T_3 = 4{,}0$`,
      ],
      asked: 'Nilai $T_1, T_2, T_3$ menggunakan Eliminasi Gauss.',
      sourceDetails: sourceFile(
        MS2102_UTS23_ID,
        'MS2102 Analisis Teknik Dasar (Kurikulum 2019) — UTS_Soal.pdf (19 Okt 2023)',
        [1],
        tex`1\. **Linear Algebra (20% - 20 minutes)**

In a structure, there are three stresses $T_1$, $T_2$, and $T_3$ that can be represented by a linear equation system as

$$
\begin{cases}
5T_1+6T_2+5T_3=7.0\\
T_1+2T_2+4T_3=2.4\\
4T_1+2T_2=4.0
\end{cases}
$$

Calculate $T_1$, $T_2$, and $T_3$ using Gauss Elimination method.`,
        'en',
        [refs.ms2102Bab3([12, 13, 14, 15, 16, 17])],
      ),
      sourceNotes: [
        'Berasal dari mata kuliah ekuivalen Kurikulum 2019: MS2102 Analisis Teknik Dasar (Basic Engineering Analysis), UTS 2023. Soal No. 2 sampai 5 pada naskah asli berada di luar silabus WF2102 sehingga tidak dimasukkan.',
      ],
      steps: [
        step(
          'ms23u1-s1',
          'Susun matriks diperbesar dan pilih pivot satu',
          tex`Susun matriks diperbesar $[A\mid\mathbf{b}]$, lalu tukar $R_1 \leftrightarrow R_2$ agar elemen pivot kolom pertama bernilai $1$:
$$\left[\begin{array}{ccc|c}1 & 2 & 4 & 2{,}4\\ 5 & 6 & 5 & 7{,}0\\ 4 & 2 & 0 & 4{,}0\end{array}\right].$$`,
          'Memilih baris dengan koefisien $1$ sebagai baris pivot menghindari pecahan di tahap eliminasi kolom pertama.',
          'Pastikan seluruh entri termasuk kolom ruas kanan ikut bertukar saat menukar baris.',
        ),
        step(
          'ms23u1-s2',
          'Eliminasi maju kolom 1 dan kolom 2',
          tex`1. Eliminasi kolom 1 dengan $R_2 \leftarrow R_2 - 5R_1$ dan $R_3 \leftarrow R_3 - 4R_1$:
$$\left[\begin{array}{ccc|c}1 & 2 & 4 & 2{,}4\\ 0 & -4 & -15 & -5{,}0\\ 0 & -6 & -16 & -5{,}6\end{array}\right].$$
2. Eliminasi kolom 2 dengan $R_3 \leftarrow R_3 - \frac{3}{2}R_2$:
$$\left[\begin{array}{ccc|c}1 & 2 & 4 & 2{,}4\\ 0 & -4 & -15 & -5{,}0\\ 0 & 0 & \frac{13}{2} & \frac{19}{10}\end{array}\right].$$`,
          'Bentuk segitiga atas membuat variabel $T_3$ terisolasi pada baris terakhir.',
          'Hati-hati pada baris 3: $-16 - \\frac{3}{2}(-15) = -16 + 22{,}5 = 6{,}5 = \\frac{13}{2}$.',
        ),
        step(
          'ms23u1-s3',
          'Substitusi mundur dan cek hasil',
          tex`- Dari baris 3: $\frac{13}{2}T_3 = \frac{19}{10} \implies T_3 = \frac{19}{65} \approx 0{,}2923$
- Dari baris 2: $-4T_2 - 15\left(\frac{19}{65}\right) = -5 \implies -4T_2 = -\frac{8}{13} \implies T_2 = \frac{2}{13} \approx 0{,}1538$
- Dari baris 1: $T_1 = 2{,}4 - 2\left(\frac{2}{13}\right) - 4\left(\frac{19}{65}\right) = \frac{12}{13} \approx 0{,}9231$.

Cek persamaan 3 asli: $4\left(\frac{12}{13}\right) + 2\left(\frac{2}{13}\right) = \frac{52}{13} = 4{,}0$ (cocok tepat).`,
          'Menyimpan pecahan eksak hingga akhir mencegah galat pembulatan merambat saat substitusi mundur.',
          'Membulatkan $T_3 \\approx 0{,}29$ terlalu dini menggeser nilai $T_1$ dan $T_2$.',
        ),
      ],
      finalAnswer: tex`$T_1 = \frac{12}{13} \approx 0{,}9231$, $T_2 = \frac{2}{13} \approx 0{,}1538$, dan $T_3 = \frac{19}{65} \approx 0{,}2923$.`,
      takeaway: 'Pertukaran baris ke pivot bernilai $1$ mempercepat eliminasi Gauss dan mengurangi kesalahan aritmetika.',
    },
  ],

  m7: [
    {
      id: 'alpd-ms2102-uas23-q1',
      kind: 'problem',
      slug: 'ms2102-kurikulum-2019-uas-2023-no-1-pdb-akar-kembar',
      title: 'MS2102 (Kurikulum 2019) UAS 2023 No. 1: PDB orde dua akar kembar',
      source: 'MS2102 Analisis Teknik Dasar (Kurikulum 2019) · UAS 2023 No. 1',
      exam: { term: 'UAS MS2102 (Kurikulum 2019)', year: 2023, number: 1 },
      difficulty: 'menengah',
      estimatedMinutes: 14,
      tags: ['MS2102', 'Kurikulum 2019', 'PDB tunggal', 'koefisien tak tentu', 'akar kembar'],
      theoryOnly: true,
      known:
        'Masalah nilai awal PDB orde dua dengan akar karakteristik kembar $r = -3$ dan pemaksa $4e^{-3t}$ yang beresonansi ganda, harus diselesaikan tanpa transformasi Laplace.',
      assumptions: [
        'Diselesaikan dengan metode koefisien tak tentu (aturan modifikasi multiplisitas 2).',
      ],
      statement: tex`**Sumber mata kuliah:** MS2102 Analisis Teknik Dasar (*Basic Engineering Analysis*, **Kurikulum 2019**): UAS 6 Desember 2023, No. 1 (bobot 20%).

Selesaikan masalah nilai awal berikut (tanpa menggunakan transformasi Laplace):
$$\ddot{x} + 6\dot{x} + 9x = 4e^{-3t},\qquad x(0) = \dot{x}(0) = 0.$$`,
      given: [
        tex`$\ddot{x} + 6\dot{x} + 9x = 4e^{-3t}$`,
        tex`$x(0) = 0,\; \dot{x}(0) = 0$`,
      ],
      asked: 'Solusi eksak $x(t)$ tanpa transformasi Laplace.',
      sourceDetails: sourceFile(
        MS2102_UAS23_ID,
        'MS2102 Analisis Teknik Dasar (Kurikulum 2019) — UAS_Soal.pdf (6 Des 2023)',
        [1],
        tex`1\. **Ordinary Differential Equation (20%; 22 minutes)**

Solve this initial value problem (without Laplace transform): $\ddot{x}+6\dot{x}+9x=4e^{-3t}$, $x(0)=\dot{x}(0)=0$.`,
        'en',
        [refs.ms2102Bab6([22, 23, 24, 28, 29])],
      ),
      sourceNotes: [
        'Berasal dari mata kuliah ekuivalen Kurikulum 2019: MS2102 Analisis Teknik Dasar (Basic Engineering Analysis), UAS 2023. Soal No. 3 (Deret Fourier) dan No. 4 (PDP) di luar silabus WF2102 sehingga tidak dimasukkan.',
      ],
      steps: [
        step(
          'ms23f1-s1',
          'Cari solusi homogen untuk akar karakteristik kembar',
          tex`Persamaan karakteristik: $r^2 + 6r + 9 = (r + 3)^2 = 0 \implies r_1 = r_2 = -3$.
Solusi homogen untuk akar kembar adalah:
$$x_h(t) = (C_1 + C_2 t)e^{-3t}.$$`,
          'Akar kembar mengharuskan pengali $t$ agar kedua basis homogen bebas linier.',
          'Keliru menulis $C_1 e^{-3t} + C_2 e^{-3t}$ yang hanya memiliki satu fungsi bebas.',
        ),
        step(
          'ms23f1-s2',
          'Sesuaikan tebakan untuk akar kembar',
          tex`Karena $e^{-3t}$ dan $te^{-3t}$ keduanya sudah menjadi bagian $x_h$, pilih $x_p(t) = A t^2 e^{-3t}$.
Hitung turunannya:
$$\dot{x}_p = A(2t - 3t^2)e^{-3t},\qquad \ddot{x}_p = A(2 - 12t + 9t^2)e^{-3t}.$$
Substitusi ke ruas kiri $\ddot{x}_p + 6\dot{x}_p + 9x_p$:
$$A\big[(2 - 12t + 9t^2) + 6(2t - 3t^2) + 9t^2\big]e^{-3t} = 2A e^{-3t} = 4e^{-3t} \implies A = 2.$$`,
          'Semua suku $t$ dan $t^2$ otomatis habis, menyisakan $2Ae^{-3t} = 4e^{-3t}$.',
          'Mencoba $A t e^{-3t}$ akan menghasilkan $0 = 4e^{-3t}$.',
          decision(
            'Mengapa tebakan $x_p$ harus dikalikan $t^2$?',
            '$r = -3$ adalah akar kembar (multiplisitas 2), sehingga $e^{-3t}$ dan $te^{-3t}$ sudah ada di $x_h$.',
            'Orde PDB adalah 2, sehingga semua tebakan selalu dikali $t^2$.',
            'Pengali $t^k$ mengikuti multiplisitas akar $k$ yang berimpit dengan eksponen ruas kanan.',
          ),
        ),
        step(
          'ms23f1-s3',
          'Terapkan syarat awal pada solusi total',
          tex`Solusi total: $x(t) = (C_1 + C_2 t + 2t^2)e^{-3t}$.
- $x(0) = 0 \implies C_1 = 0$.
- $\dot{x}(t) = (C_2 + 4t - 3C_2 t - 6t^2)e^{-3t} \implies \dot{x}(0) = C_2 = 0$.
Jadi solusi eksaknya adalah:
$$x(t) = 2t^2 e^{-3t}.$$`,
          'Dengan kondisi awal nol murni dan $x_p(0) = \\dot{x}_p(0) = 0$, kedua konstanta homogen langsung nol.',
          'Selalu cek turunan pertama pada $t = 0$.',
        ),
      ],
      finalAnswer: tex`$x(t) = 2t^2 e^{-3t}$.`,
      takeaway: 'Pada akar kembar yang berimpit dengan fungsi eksponensial ruas kanan, tebakan khusus wajib naik menjadi $A t^2 e^{rt}$.',
    },
    {
      id: 'alpd-ms2102-uas23-q2',
      kind: 'problem',
      slug: 'ms2102-kurikulum-2019-uas-2023-no-2-transformasi-laplace',
      title: 'MS2102 (Kurikulum 2019) UAS 2023 No. 2: Transformasi Laplace sinyal & PDB orde satu',
      source: 'MS2102 Analisis Teknik Dasar (Kurikulum 2019) · UAS 2023 No. 2',
      exam: { term: 'UAS MS2102 (Kurikulum 2019)', year: 2023, number: 2 },
      difficulty: 'dasar',
      estimatedMinutes: 15,
      tags: ['MS2102', 'Kurikulum 2019', 'transformasi Laplace', 'fungsi tangga'],
      theoryOnly: true,
      known:
        'Bagian (a) memberikan grafik ramp terpotong $x(t) = 5 + t$ untuk $0 \\le t \\le 5$ dan nol untuk $t > 5$; bagian (b) memberikan PDB orde satu $\\dot{x} + 6x = 5$ dengan $x(0) = 0$.',
      assumptions: [
        'Transformasi Laplace dihitung pada $s > 0$ sesuai definisi integral $\\int_0^\\infty x(t)e^{-st}\\,dt$.',
      ],
      statement: tex`**Sumber mata kuliah:** MS2102 Analisis Teknik Dasar (*Basic Engineering Analysis*, **Kurikulum 2019**): UAS 6 Desember 2023, No. 2 (bobot 25%).

**a.** Carilah Transformasi Laplace dari fungsi $x(t)$ yang diberikan oleh grafik garis lurus dari $(0, 5)$ ke $(5, 10)$ untuk $0 \le t \le 5$, dan $x(t) = 0$ untuk $t > 5$.

**b.** Dengan menggunakan Transformasi Laplace, tentukan solusi persamaan diferensial:
$$\dot{x} + 6x = 5,\qquad x(0) = 0.$$`,
      given: [
        tex`(a) $x(t) = 5 + t$ pada $0 \le t \le 5$, dan $x(t) = 0$ untuk $t > 5$`,
        tex`(b) $\dot{x} + 6x = 5$, $x(0) = 0$`,
      ],
      asked: 'Ekspresi $X(s)$ untuk fungsi sepotong-sepotong (a) dan solusi $x(t)$ via Laplace (b).',
      sourceDetails: sourceFile(
        MS2102_UAS23_ID,
        'MS2102 Analisis Teknik Dasar (Kurikulum 2019) — UAS_Soal.pdf (6 Des 2023)',
        [1],
        tex`2\. **Laplace Transform (25%; 22 minutes)**

a. Find Laplace transform for given $x(t)$.

b. Using Laplace transform, find the solution for the following differential equation.

$$\dot{x}+6x=5,\text{ and }x(0)=0.$$`,
        'en',
        [refs.ms2102Bab7([3, 8, 9, 11, 12, 13]), refs.wf2102Uas2025([2])],
      ),
      examFigures: [{
        src: '/exam-figures/ms2102-2023-uas-2a.svg',
        alt: 'The signal x(t) is zero before t = 0, rises from 5 to 10 between t = 0 and t = 5, then drops to zero.',
        page: 1,
      }],
      sourceNotes: [
        'Pada naskah, alokasi waktu yang tercetak dicoret dan diberi angka 22. Suku kondisi awal di antara dua tanda sama dengan pada bagian b juga dicoret; naskah masih memperlihatkan kondisi awal $x(0) = 0$.',
        'Berasal dari mata kuliah ekuivalen Kurikulum 2019: MS2102 Analisis Teknik Dasar (Basic Engineering Analysis), UAS 2023.',
      ],
      steps: [
        step(
          'ms23f2-s1',
          'Bagian (a): Susun fungsi dan hitung integral Laplace',
          tex`Dari grafik, gradien garis adalah $\frac{10 - 5}{5 - 0} = 1$ dengan titik potong $5$, sehingga $x(t) = 5 + t$ pada $[0, 5]$ dan $0$ untuk $t > 5$.
Gunakan definisi integral Laplace langsung (batas atas terpotong di $t = 5$):
$$X(s) = \int_0^5 (5 + t)e^{-st}\,dt = \left[-\frac{5 + t}{s}e^{-st} - \frac{1}{s^2}e^{-st}\right]_0^5$$
$$X(s) = \left(-\frac{10}{s} - \frac{1}{s^2}\right)e^{-5s} + \frac{5}{s} + \frac{1}{s^2} = \frac{5s + 1 - (10s + 1)e^{-5s}}{s^2}.$$`,
          'Integrasi langsung pada $[0, 5]$ sama cepat dan setara dengan dekomposisi fungsi tangga $u_s(t) - u_s(t-5)$.',
          'Jika memakai $t$-shifting, ingat menulis $(5+t)u_s(t-5) = \\big(10 + (t-5)\\big)u_s(t-5)$ sehingga koefisien konstanta di $t=5$ adalah $10$, bukan $5$.',
        ),
        step(
          'ms23f2-s2',
          'Bagian (b): Terapkan Laplace dan cari inversnya',
          tex`Transformasikan kedua ruas dengan $x(0) = 0$:
$$sX(s) - 0 + 6X(s) = \frac{5}{s} \implies X(s) = \frac{5}{s(s + 6)}.$$
Pecahan parsial:
$$\frac{5}{s(s + 6)} = \frac{5}{6}\left(\frac{1}{s} - \frac{1}{s + 6}\right).$$
Inversi Laplace menghasilkan:
$$x(t) = \frac{5}{6}\left(1 - e^{-6t}\right).$$`,
          'Pasangan $\\frac{a}{s(s+a)} \\leftrightarrow 1 - e^{-at}$ langsung memberikan respons orde satu klasik.',
          'Cek batas tunak: saat $t \\to \\infty$, $x(\\infty) = 5/6$ sesuai $6x = 5$, dan $x(0) = 0$.',
        ),
      ],
      finalAnswer: tex`(a) $X(s) = \frac{5s + 1 - (10s + 1)e^{-5s}}{s^2}$; (b) $x(t) = \frac{5}{6}(1 - e^{-6t})$.`,
      takeaway: 'Pada fungsi sepotong-sepotong, batas integral Laplace langsung mengikuti selang aktif fungsi tersebut.',
    },
    {
      id: 'alpd-dinsis-uts1-24-q2',
      kind: 'problem',
      slug: 'ms2202-kurikulum-2019-uts1-2024-no-2-pdb-nonhomogen',
      title: 'MS2202 (Kurikulum 2019) UTS 1 2024 No. 2: Solusi umum PDB orde dua sinusoidal',
      source: 'MS2202 Dinamika Sistem (Kurikulum 2019) · UTS 1 2024 No. 2',
      exam: { term: 'UTS 1 MS2202 (Kurikulum 2019)', year: 2024, number: 2 },
      difficulty: 'menengah',
      estimatedMinutes: 14,
      tags: ['MS2202', 'Kurikulum 2019', 'PDB tunggal', 'koefisien tak tentu'],
      theoryOnly: true,
      known:
        'PDB orde dua koefisien konstan berakar kembar $r = -2$ dengan ruas kanan sinusoidal $2\\sin(3t)$, diselesaikan tanpa transformasi Laplace.',
      assumptions: [
        'Tebakan solusi khusus memuat suku sinus dan kosinus karena suku turunan pertama menghubungkan keduanya.',
      ],
      statement: tex`**Sumber mata kuliah:** MS2202 Dinamika Sistem (*System Dynamics*, **Kurikulum 2019**): UTS 1 (3 April 2024), No. 2 (bobot 10%).

Tanpa menggunakan transformasi Laplace, tentukan solusi umum $x(t)$ untuk persamaan diferensial berikut:
$$\ddot{x} + 4\dot{x} + 4x = 2\sin(3t).$$`,
      given: [tex`$\ddot{x} + 4\dot{x} + 4x = 2\sin(3t)$`],
      asked: 'Solusi umum $x(t) = x_h(t) + x_p(t)$ tanpa transformasi Laplace.',
      sourceDetails: sourceFile(
        DINSIS_UTS1_24_ID,
        'MS2202 Dinamika Sistem (Kurikulum 2019) — UTS1 Dinamika Sistem 2024.pdf (3 Apr 2024)',
        [1],
        tex`2\. **Ordinary Differential Equation**

**[10%]** Without using Laplace transform, determine the general solution $x(t)$ for the following differential equation.

$$\ddot{x}+4\dot{x}+4x=2\sin(3t)$$`,
        'en',
        [refs.ms2102Bab6([22, 23, 28, 29, 30])],
      ),
      sourceNotes: [
        'Berasal dari mata kuliah ekuivalen Kurikulum 2019: MS2202 Dinamika Sistem (System Dynamics), UTS 1 2024. Soal No. 1, 4, 5, 6 berada di luar silabus WF2102 sehingga tidak dimasukkan.',
      ],
      steps: [
        step(
          'ds24u1q2-s1',
          'Tentukan solusi homogen',
          tex`Persamaan karakteristik: $r^2 + 4r + 4 = (r + 2)^2 = 0 \implies r_1 = r_2 = -2$.
Maka solusi homogennya adalah:
$$x_h(t) = (C_1 + C_2 t)e^{-2t}.$$`,
          'Akar kembar real $-2$ menghasilkan pasangan bebas linier $e^{-2t}$ dan $te^{-2t}$.',
          'Jangan lupa faktor $t$ pada suku kedua.',
        ),
        step(
          'ds24u1q2-s2',
          'Cari solusi khusus dengan koefisien tak tentu',
          tex`Karena ruas kanan $2\sin(3t)$ tidak berimpit dengan $x_h$, pilih tebakan:
$$x_p(t) = A\cos(3t) + B\sin(3t).$$
Turunan: $\dot{x}_p = -3A\sin 3t + 3B\cos 3t$ dan $\ddot{x}_p = -9A\cos 3t - 9B\sin 3t$.
Substitusi ke $\ddot{x} + 4\dot{x} + 4x = 2\sin(3t)$:
$$(-5A + 12B)\cos(3t) + (-12A - 5B)\sin(3t) = 2\sin(3t).$$
Selesaikan SPL $2\times 2$:
$$\begin{cases}-5A + 12B = 0\\ -12A - 5B = 2\end{cases} \implies A = -\frac{24}{169},\quad B = -\frac{10}{169}.$$`,
          'Suku $\\dot{x}$ mengonversi sinus menjadi kosinus dan sebaliknya, sehingga tebakan wajib menyertakan $A\\cos(3t)$ sekaligus $B\\sin(3t)$.',
          'Menebak $B\\sin(3t)$ saja tidak akan pernah memenuhi persamaan karena koefisien $\\dot{x}$ tak nol.',
        ),
        step(
          'ds24u1q2-s3',
          'Gabungkan solusi umum',
          tex`$$x(t) = (C_1 + C_2 t)e^{-2t} - \frac{24}{169}\cos(3t) - \frac{10}{169}\sin(3t).$$`,
          'Karena tidak ada kondisi awal yang diberikan, $C_1$ dan $C_2$ dibiarkan sebagai konstanta sembarang.',
        ),
      ],
      finalAnswer: tex`$x(t) = (C_1 + C_2 t)e^{-2t} - \frac{24}{169}\cos(3t) - \frac{10}{169}\sin(3t)$.`,
      takeaway: 'Suku turunan pertama menghubungkan sinus dan kosinus, sehingga tebakan solusi khusus memuat keduanya. Penyebut $169 = (-5)^2 + 12^2$ berasal dari determinan SPL untuk koefisien $A$ dan $B$.',
    },
    {
      id: 'alpd-dinsis-uts1-24-q3',
      kind: 'problem',
      slug: 'ms2202-kurikulum-2019-uts1-2024-no-3-laplace-respon-step',
      title: 'MS2202 (Kurikulum 2019) UTS 1 2024 No. 3: Fungsi transfer & Laplace respon step',
      source: 'MS2202 Dinamika Sistem (Kurikulum 2019) · UTS 1 2024 No. 3',
      exam: { term: 'UTS 1 MS2202 (Kurikulum 2019)', year: 2024, number: 3 },
      difficulty: 'dasar',
      estimatedMinutes: 14,
      tags: ['MS2202', 'Kurikulum 2019', 'transformasi Laplace', 'PDB orde dua'],
      theoryOnly: true,
      known:
        'PDB orde dua $\\ddot{x} + 4\\dot{x} + 3x = f(t)$ dengan kondisi awal $x(0) = 1, \\dot{x}(0) = 0$ dan masukan unit step $f(t) = u_s(t)$.',
      assumptions: [
        'Fungsi transfer didefinisikan pada kondisi awal nol; solusi $x(t)$ pada bagian (b) memasukkan kondisi awal $x(0)=1, \\dot{x}(0)=0$.',
      ],
      statement: tex`**Sumber mata kuliah:** MS2202 Dinamika Sistem (*System Dynamics*, **Kurikulum 2019**): UTS 1 (3 April 2024), No. 3 (bobot 15%).

Suatu sistem dinamik memenuhi persamaan diferensial:
$$\frac{d^2 x(t)}{dt^2} + 4\frac{dx(t)}{dt} + 3x(t) = f(t)$$

**a.** Tentukan fungsi transfer sistem $G(s) = X(s)/F(s)$.

**b.** Gunakan transformasi Laplace untuk memperoleh $x(t)$ dengan kondisi awal $x(0) = 1$, $\dot{x}(0) = 0$, dan masukan $f(t)$ berupa *unit step*.`,
      given: [
        tex`$\ddot{x} + 4\dot{x} + 3x = f(t)$`,
        tex`$x(0) = 1,\; \dot{x}(0) = 0,\; f(t) = u_s(t) \implies F(s) = 1/s$`,
      ],
      asked: 'Fungsi transfer $G(s)$ (a) dan solusi waktu $x(t)$ via Laplace (b).',
      sourceDetails: sourceFile(
        DINSIS_UTS1_24_ID,
        'MS2202 Dinamika Sistem (Kurikulum 2019) — UTS1 Dinamika Sistem 2024.pdf (3 Apr 2024)',
        [1],
        tex`3\. **Transfer Function**

A system dynamic has the characteristics equation:

$$\frac{d^2x(t)}{dt^2}+4\frac{dx(t)}{dt}+3x(t)=f(t)$$

where $x(t)$ is the system’s output, representing displacement, and $f(t)$ is the system’s input, representing force.

a. **[5%]** Find the transfer function of the system.

b. **[10%]** Use Laplace transform to obtain $x(t)$ with the initial conditions of $x(0)=1$ and $\left.\dfrac{dx(t)}{dt}\right|_{t=0}=0$, and the input $f(t)$ is unit step.`,
        'en',
        [refs.ms2102Bab7([8, 9, 12, 13, 14]), refs.wf2102Uas2025([2])],
      ),
      sourceNotes: [
        'Berasal dari mata kuliah ekuivalen Kurikulum 2019: MS2202 Dinamika Sistem (System Dynamics), UTS 1 2024.',
      ],
      steps: [
        step(
          'ds24u1q3-s1',
          'Bagian (a): Tentukan fungsi transfer',
          tex`Dengan kondisi awal nol, transformasi Laplace menghasilkan $(s^2 + 4s + 3)X(s) = F(s)$, sehingga:
$$G(s) = \frac{X(s)}{F(s)} = \frac{1}{s^2 + 4s + 3} = \frac{1}{(s + 1)(s + 3)}.$$`,
          'Fungsi transfer hanya bergantung pada koefisien PDB, selalu dievaluasi pada syarat awal nol.',
          'Jangan memasukkan $x(0) = 1$ ke dalam definisi fungsi transfer.',
        ),
        step(
          'ds24u1q3-s2',
          'Bagian (b): Transformasi dengan syarat awal dan inversi Laplace',
          tex`Substitusikan $x(0) = 1$, $\dot{x}(0) = 0$, dan $F(s) = \frac{1}{s}$:
$$(s^2 X - s - 0) + 4(sX - 1) + 3X = \frac{1}{s} \implies (s^2 + 4s + 3)X(s) = s + 4 + \frac{1}{s} = \frac{s^2 + 4s + 1}{s}.$$
Dekomposisi pecahan parsial:
$$X(s) = \frac{s^2 + 4s + 1}{s(s + 1)(s + 3)} = \frac{A}{s} + \frac{B}{s + 1} + \frac{C}{s + 3}.$$
Dengan metode tutup-tutup (*cover-up*):
- $A = \left.\frac{s^2+4s+1}{(s+1)(s+3)}\right|_{s=0} = \frac{1}{3}$
- $B = \left.\frac{s^2+4s+1}{s(s+3)}\right|_{s=-1} = \frac{-2}{-2} = 1$
- $C = \left.\frac{s^2+4s+1}{s(s+1)}\right|_{s=-3} = \frac{-2}{6} = -\frac{1}{3}$.

Inversi Laplace untuk $t \ge 0$:
$$x(t) = \frac{1}{3} + e^{-t} - \frac{1}{3}e^{-3t}.$$`,
          'Cek: $x(0) = \\frac{1}{3} + 1 - \\frac{1}{3} = 1$, $\\dot{x}(0) = -1 + 1 = 0$, dan $x(\\infty) = \\frac{1}{3}$.',
          'Jangan lupa menyertakan suku $-4x(0) = -4$ dari transformasi $4\\dot{x}$.',
        ),
      ],
      finalAnswer: tex`(a) $G(s) = \frac{1}{s^2 + 4s + 3}$; (b) $x(t) = \frac{1}{3} + e^{-t} - \frac{1}{3}e^{-3t}$ ($t \ge 0$).`,
      takeaway: 'Fungsi transfer mengasumsikan kondisi awal nol, sedangkan respons total MNA menggabungkan respons syarat awal dan respons paksa.',
    },
  ],

  m8: [
    {
      id: 'alpd-dinsis-uts2-24-q5',
      kind: 'problem',
      slug: 'ms2202-kurikulum-2019-uts2-2024-no-5-state-space',
      title: 'MS2202 (Kurikulum 2019) UTS 2 2024 No. 5: Konversi PDB ke sistem orde satu (ruang keadaan)',
      source: 'MS2202 Dinamika Sistem (Kurikulum 2019) · UTS 2 2024 No. 5',
      exam: { term: 'UTS 2 MS2202 (Kurikulum 2019)', year: 2024, number: 5 },
      difficulty: 'menengah',
      estimatedMinutes: 14,
      tags: ['MS2202', 'Kurikulum 2019', 'sistem PDB', 'ruang keadaan', 'fungsi transfer'],
      theoryOnly: true,
      known:
        'PDB orde dua dengan turunan masukan pada ruas kanan: $2\\ddot{x} + 3\\dot{x} + 25x = 3\\dot{f}(t)$.',
      assumptions: [
        'Menggunakan bentuk kanonik terkendali (*controllable canonical form*) untuk menangani suku turunan masukan $\\dot{f}(t)$ tanpa memunculkan $\\dot{f}$ pada persamaan keadaan.',
      ],
      statement: tex`**Sumber mata kuliah:** MS2202 Dinamika Sistem (*System Dynamics*, **Kurikulum 2019**): UTS 2 (22 April 2024), No. 5 (bobot 15%).

Diberikan persamaan gerak suatu sistem mekanik:
$$2\frac{d^2 x(t)}{dt^2} + 3\frac{dx(t)}{dt} + 25x(t) = 3\frac{df(t)}{dt}$$
dengan $x(t)$ keluaran dan $f(t)$ masukan sistem.

**a.** Tentukan fungsi transfer sistem.

**b.** Tentukan representasi ruang keadaan (sistem PDB orde satu) berupa matriks $A, B, C,$ dan $D$.`,
      given: [tex`$2\ddot{x} + 3\dot{x} + 25x = 3\dot{f}(t)$`],
      asked: 'Fungsi transfer $G(s) = X(s)/F(s)$ (a) dan matriks ruang keadaan $A, B, C, D$ (b).',
      sourceDetails: sourceFile(
        DINSIS_UTS2_24_ID,
        'MS2202 Dinamika Sistem (Kurikulum 2019) — UTS2 Dinamika Sistem 2024.pdf (22 Apr 2024)',
        [2],
        tex`5\. **State Space**

Given an equation of motion of a mechanical system

$$2\frac{d^2x(t)}{dt^2}+3\frac{dx(t)}{dt}+25x(t)=3\frac{df(t)}{dt}$$

where $x(t)$ is the output and $f(t)$ is the input of the system.

a. **[5%]** Find the transfer function of the system.

b. **[10%]** Find the state-space representation of the system, i.e., the matrices $A$, $B$, $C$, and $D$.`,
        'en',
        [refs.ms2102Bab7([8, 9])],
      ),
      sourceNotes: [
        'Berasal dari mata kuliah ekuivalen Kurikulum 2019: MS2202 Dinamika Sistem (System Dynamics), UTS 2 2024. Soal No. 1 sampai 4 (rangkaian op-amp, motor DC, FRF, Bode) di luar silabus WF2102 sehingga tidak dimasukkan.',
      ],
      steps: [
        step(
          'ds24u2q5-s1',
          'Bagian (a): Tentukan fungsi transfer',
          tex`Transformasikan pada syarat awal nol:
$$(2s^2 + 3s + 25)X(s) = 3s F(s) \implies G(s) = \frac{X(s)}{F(s)} = \frac{3s}{2s^2 + 3s + 25} = \frac{\frac{3}{2}s}{s^2 + \frac{3}{2}s + \frac{25}{2}}.$$`,
          'Membagi pembilang dan penyebut dengan koefisien tertinggi $2$ menyiapkan bentuk monik untuk konversi ruang keadaan.',
          'Jangan lupa membagi seluruh suku, termasuk pembilang $3s$.',
        ),
        step(
          'ds24u2q5-s2',
          'Bagian (b): Bentuk sistem PDB orde satu (A, B, C, D)',
          tex`Karena ruas kanan memuat $\dot{f}(t)$, perkenalkan variabel bantu $z(t)$ yang memenuhi $\ddot{z} + \frac{3}{2}\dot{z} + \frac{25}{2}z = f(t)$, sehingga $x(t) = \frac{3}{2}\dot{z}(t)$.
Pilih variabel keadaan $x_1 = z$ dan $x_2 = \dot{z}$:
$$\dot{x}_1 = x_2,\qquad \dot{x}_2 = -\frac{25}{2}x_1 - \frac{3}{2}x_2 + f(t),\qquad x(t) = \frac{3}{2}x_2.$$
Dalam bentuk matriks $\dot{\vec{x}} = A\vec{x} + Bf$, $y = C\vec{x} + Df$:
$$A = \begin{bmatrix}0 & 1\\ -\frac{25}{2} & -\frac{3}{2}\end{bmatrix},\quad B = \begin{bmatrix}0\\ 1\end{bmatrix},\quad C = \begin{bmatrix}0 & \frac{3}{2}\end{bmatrix},\quad D = [0].$$
Cek balik: $C(sI - A)^{-1}B = \frac{\frac{3}{2}s}{s^2 + \frac{3}{2}s + \frac{25}{2}} = G(s)$ (cocok tepat).`,
          'Bentuk kanonik terkendali menghindari turunan masukan $\\dot{f}(t)$ pada persamaan keadaan.',
          'Jika langsung memilih $x_1 = x, x_2 = \\dot{x}$, maka $\\dot{x}_2$ masih mengandung $\\dot{f}(t)$ sehingga bukan bentuk ruang keadaan baku.',
        ),
      ],
      finalAnswer: tex`(a) $G(s) = \frac{3s}{2s^2 + 3s + 25}$; (b) $A = \begin{bmatrix}0 & 1\\ -12{,}5 & -1{,}5\end{bmatrix}$, $B = \begin{bmatrix}0\\ 1\end{bmatrix}$, $C = \begin{bmatrix}0 & 1{,}5\end{bmatrix}$, $D = [0]$.`,
      takeaway: 'Bila PDB memiliki turunan masukan di ruas kanan, gunakan variabel bantu $z$ agar bentuk sistem PDB orde satu tetap murni $\\dot{\\vec{x}} = A\\vec{x} + Bu$.',
    },
    {
      id: 'alpd-dinsis-uas-24-q2',
      kind: 'problem',
      slug: 'ms2202-kurikulum-2019-uas-2024-no-2-laplace-dan-state-space',
      title: 'MS2202 (Kurikulum 2019) UAS 2024 No. 2: Fungsi transfer, sistem orde satu, & Laplace',
      source: 'MS2202 Dinamika Sistem (Kurikulum 2019) · UAS 2024 No. 2',
      exam: { term: 'UAS MS2202 (Kurikulum 2019)', year: 2024, number: 2 },
      difficulty: 'menengah',
      estimatedMinutes: 18,
      tags: ['MS2202', 'Kurikulum 2019', 'sistem PDB', 'ruang keadaan', 'transformasi Laplace'],
      theoryOnly: true,
      known:
        'PDB orde dua $\\ddot{x} + 5\\dot{x} + 6x = \\dot{y} + y$ dengan syarat awal $x(0) = 0, \\dot{x}(0) = 1, y(0) = 0$ dan masukan unit step $y(t) = u_s(t)$.',
      assumptions: [
        tex`Naskah tidak membedakan $0^-$ dan $0^+$. Pembahasan ini membaca kondisi awal sebagai nilai sebelum masukan berubah: $x(0^-)=0$, $\dot{x}(0^-)=1$, dan $y(0^-)=0$.`,
        tex`Masukan $y(t)=u_s(t)$ naik dari $0$ ke $1$ pada $t=0$, sehingga $\dot{y}(t)=\delta(t)$. Lompatan ini membuat $\dot{x}(0^+)=2$. Jika angka $1$ pada soal dimaksudkan sebagai $\dot{x}(0^+)$, hasilnya berbeda; alternatif itu ditunjukkan pada akhir langkah (c).`,
      ],
      statement: tex`**Sumber mata kuliah:** MS2202 Dinamika Sistem (*System Dynamics*, **Kurikulum 2019**): UAS (10 Juni 2024), No. 2 (bobot 20%).

Diberikan persamaan gerak suatu sistem mekanik:
$$\frac{d^2 x(t)}{dt^2} + 5\frac{dx(t)}{dt} + 6x(t) = \frac{dy(t)}{dt} + y(t)$$
dengan $x(t)$ keluaran dan $y(t)$ masukan.

**a.** Tentukan fungsi transfer sistem.

**b.** Tentukan representasi ruang keadaan (sistem PDB orde satu) berupa matriks $A, B, C,$ dan $D$.

**c.** Dengan kondisi awal $x(0) = 0$, $\dot{x}(0) = 1$, dan $y(0) = 0$, gunakan transformasi Laplace untuk mencari $x(t)$ jika $y(t)$ adalah *unit step*.`,
      given: [
        tex`$\ddot{x} + 5\dot{x} + 6x = \dot{y} + y$`,
        tex`$x(0) = 0,\; \dot{x}(0) = 1,\; y(0) = 0,\; y(t) = u_s(t)$`,
      ],
      asked: 'Fungsi transfer $X(s)/Y(s)$ (a), matriks $A, B, C, D$ (b), dan solusi $x(t)$ via Laplace (c).',
      sourceDetails: sourceFile(
        DINSIS_UAS_24_ID,
        'MS2202 Dinamika Sistem (Kurikulum 2019) — UAS DINSIS 2024 SOAL.pdf (10 Jun 2024)',
        [1],
        tex`2\. **Laplace Transform and State Space**

Given an equation of motion of a mechanical system

$$\frac{d^2x(t)}{dt^2}+5\frac{dx(t)}{dt}+6x(t)=\frac{dy(t)}{dt}+y(t)$$

where $x(t)$ is the output displacement and $y(t)$ is the input displacement.

a. **[4%]** Find the transfer function of the system.

b. **[8%]** Find the state-space representation of the system, i.e., the matrices $A$, $B$, $C$, and $D$.

c. **[8%]** Given the initial conditions $x(0)=0$, $\left.\dfrac{dx(t)}{dt}\right|_{t=0}=1$, and $y(0)=0$. Use the Laplace transform to obtain $x(t)$ if the input $y(t)$ is a unit step.`,
        'en',
        [refs.ms2102Bab7([8, 9, 12, 13, 14]), refs.wf2102Uas2025([2])],
      ),
      sourceNotes: [
        'Berasal dari mata kuliah ekuivalen Kurikulum 2019: MS2202 Dinamika Sistem (System Dynamics), UAS 2024. Soal No. 1, 3, 4, 5 di luar silabus WF2102 sehingga tidak dimasukkan.',
      ],
      steps: [
        step(
          'ds24f2-s1',
          'Bagian (a) & (b): Fungsi transfer dan matriks ruang keadaan',
          tex`Pada syarat awal nol: $(s^2 + 5s + 6)X(s) = (s + 1)Y(s)$, sehingga:
$$G(s) = \frac{X(s)}{Y(s)} = \frac{s + 1}{s^2 + 5s + 6} = \frac{s + 1}{(s + 2)(s + 3)}.$$
Dengan bentuk kanonik terkendali ($x_1 = z$, $x_2 = \dot{z}$, $\ddot{z} + 5\dot{z} + 6z = y$, $x = z + \dot{z}$):
$$A = \begin{bmatrix}0 & 1\\ -6 & -5\end{bmatrix},\quad B = \begin{bmatrix}0\\ 1\end{bmatrix},\quad C = \begin{bmatrix}1 & 1\end{bmatrix},\quad D = [0].$$`,
          'Bentuk kanonik terkendali langsung memetakan koefisien penyebut ke baris bawah $A$ dan koefisien pembilang $(1 + 1\\cdot s)$ ke vektor $C = [1\\;\\; 1]$.',
          'Urutan elemen vektor $C$ dimulai dari pangkat terendah $s^0$ (kiri) ke $s^1$ (kanan).',
        ),
        step(
          'ds24f2-s2',
          'Bagian (c): Transformasi Laplace dengan syarat awal dan inversi',
          tex`Pakai konvensi sebelum masukan berubah: $x(0^-)=0$, $\dot{x}(0^-)=1$, dan $y(0^-)=0$. Karena $Y(s)=1/s$, transformasi satu sisi memberi:
$$\big(s^2 X - 0 - 1\big) + 5(sX - 0) + 6X = \big(sY - 0\big) + Y = (s + 1)\frac{1}{s}.$$
Kumpulkan $X(s)$:
$$(s^2 + 5s + 6)X(s) = 1 + \frac{s + 1}{s} = \frac{2s + 1}{s} \implies X(s) = \frac{2s + 1}{s(s + 2)(s + 3)}.$$
Pecahan parsial dengan metode tutup-tutup:
- $A = \left.\frac{2s+1}{(s+2)(s+3)}\right|_{s=0} = \frac{1}{6}$
- $B = \left.\frac{2s+1}{s(s+3)}\right|_{s=-2} = \frac{-3}{-2} = \frac{3}{2}$
- $C = \left.\frac{2s+1}{s(s+2)}\right|_{s=-3} = \frac{-5}{3}$.

Inversi Laplace untuk $t \ge 0$:
$$x(t)=\frac{1}{6}+\frac{3}{2}e^{-2t}-\frac{5}{3}e^{-3t}.$$
Periksa lompatan pada $t=0$. Integrasi PDB melewati impuls memberi $\dot{x}(0^+)-\dot{x}(0^-)=1$. Solusi di atas memang memenuhi $x(0^+)=0$ dan $\dot{x}(0^+)=2$, serta $\ddot{x}+5\dot{x}+6x=1$ untuk $t>0$.

Jika kondisi $\dot{x}(0)=1$ pada naskah dimaksudkan sebagai nilai **sesudah** masukan berubah, selesaikan PDB untuk $t>0$ dengan $\dot{x}(0^+)=1$. Hasilnya:
$$x(t)=\frac{1}{6}+\frac{1}{2}e^{-2t}-\frac{2}{3}e^{-3t}.$$
Kedua hasil memakai kondisi awal yang berbeda. Nyatakan pilihan $0^-$ atau $0^+$ sebelum menghitung.`,
          'Cek: $x(0^+) = \\frac{1}{6} + \\frac{9}{6} - \\frac{10}{6} = 0$, dan $\\dot{x}(0^+) = -3 + 5 = 2$ (melompat dari $\\dot{x}(0^-)=1$ sebesar $+1$ akibat impuls $\\dot{y}(t) = \\delta(t)$ dari masukan unit step!).',
          'Jangan kaget jika $\\dot{x}(0^+) = 2 \\neq 1$: adanya turunan unit step $\\dot{y} = \\delta(t)$ di ruas kanan memang memberi lompatan kecepatan sebesar $+1$ pada $t=0$.',
        ),
      ],
      finalAnswer: tex`(a) $G(s) = \frac{s+1}{s^2+5s+6}$; (b) $A = \begin{bmatrix}0 & 1\\ -6 & -5\end{bmatrix}$, $B = \begin{bmatrix}0\\ 1\end{bmatrix}$, $C = \begin{bmatrix}1 & 1\end{bmatrix}$, $D = [0]$; (c) Dengan $\dot{x}(0^-)=1$, $x(t)=\frac{1}{6}+\frac{3}{2}e^{-2t}-\frac{5}{3}e^{-3t}$ untuk $t\ge0$, sehingga $\dot{x}(0^+)=2$. Jika syarat soal berarti $\dot{x}(0^+)=1$, gunakan $x(t)=\frac{1}{6}+\frac{1}{2}e^{-2t}-\frac{2}{3}e^{-3t}$.`,
      takeaway: 'Turunan masukan tangga memberi impuls. Bedakan kondisi sebelum dan sesudah perubahan agar tidak menghitung pengaruh impuls dua kali.',
    },
  ],
};
