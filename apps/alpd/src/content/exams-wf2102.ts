import type { ProblemItem } from '@tutor/core';
import { decision, refs, sourceFile, step, tex } from './helpers';

const UTS2024_ID = '1eN2C0S59aMbpu0gds41-Bp4NhH04s-ur';
const UAS2025_ID = '1rSqIOSYuWSoVXQizGWJ8-BgErNgzugx-';

export const problemsWf2102: Record<string, ProblemItem[]> = {
  m1: [
    {
      id: 'alpd-wf2102-uts24-q4',
      kind: 'problem',
      slug: 'wf2102-uts-2024-no-4-kebebasan-linier-dan-basis',
      title: 'UTS 2024 No. 4: Kebebasan linier dan basis himpunan vektor',
      source: 'WF2102 Aljabar Linear dan Persamaan Diferensial · UTS 2024 No. 4',
      exam: { term: 'UTS WF2102', year: 2024, number: 4 },
      difficulty: 'dasar',
      estimatedMinutes: 10,
      tags: ['WF2102', 'ruang linier', 'kebebasan linier', 'basis'],
      theoryOnly: true,
      known:
        'Diberikan tiga vektor baris/kolom di $\\mathbb{R}^3$: $\\mathbf{v}_1=(6,-2,4)$, $\\mathbf{v}_2=(1,0,-2)$, dan $\\mathbf{v}_3=(5,-1,-2)$.',
      assumptions: [
        'Ruang vektor yang digunakan adalah $\\mathbb{R}^3$ atas lapangan bilangan real.',
        'Operasi baris elementer mempertahankan hubungan ketergantungan antarkolom sehingga indeks kolom pivot menentukan basis dari vektor-vektor asli.',
      ],
      statement: tex`Diberikan himpunan vektor berikut (bobot 15%):
$$S = \{(6, -2, 4),\; (1, 0, -2),\; (5, -1, -2)\}$$

**a.** Tunjukkan dan tentukan apakah set di atas bebas linier atau tidak bebas linier.

**b.** Tentukan basis yang dapat digunakan untuk mendefinisikan set di atas.`,
      given: [
        tex`$\mathbf{v}_1 = (6, -2, 4)$`,
        tex`$\mathbf{v}_2 = (1, 0, -2)$`,
        tex`$\mathbf{v}_3 = (5, -1, -2)$`,
      ],
      asked: 'Status kebebasan linier himpunan $S$ (bagian a) dan satu basis untuk subruang yang direntang oleh $S$ (bagian b).',
      sourceDetails: sourceFile(
        UTS2024_ID,
        'UTS 2024 / 1744907870394.jpg (WF2101 Aljabar Linier dan Persamaan Diferensial, 7 Nov 2024)',
        [1],
        tex`4\. Diberikan set vektor berikut / *Given the following vectors set:* (15%)

$$\{(6\;\;-2\;\;4),(1\;\;0\;\;-2),(5\;\;-1\;\;-2)\}$$

a. Tunjukkan dan tentukan apakah set di atas bebas/tidak bebas linier

*Show and determine whether the set above is linearly dependent / independent*

b. Tentukan basis yang bisa digunakan untuk mendefinisikan set di atas

*Determine the basis that can be used for defining the set above*`,
        'id',
        [refs.ms2102Bab3([18, 24])],
      ),
      sourceNotes: [
        'Berasal dari mata kuliah WF2102 Aljabar Linear dan Persamaan Diferensial (Kurikulum 2024 sampai 2026); tajuk cetak pada foto naskah tertulis WF2101.',
      ],
      steps: [
        step(
          'wf24u4-s1',
          'Susun matriks vektor dan uji kebebasan linier lewat OBE',
          tex`Susun ketiga vektor sebagai kolom matriks $V$ untuk menyelesaikan $c_1\mathbf{v}_1 + c_2\mathbf{v}_2 + c_3\mathbf{v}_3 = \mathbf{0}$:
$$V = \begin{bmatrix}6 & 1 & 5\\ -2 & 0 & -1\\ 4 & -2 & -2\end{bmatrix}.$$
Lakukan Operasi Baris Elementer (OBE):
1. Tukar $R_1 \leftrightarrow R_2$ lalu kalikan $R_1$ dengan $-\frac{1}{2}$: $\begin{bmatrix}1 & 0 & 1/2\\ 6 & 1 & 5\\ 4 & -2 & -2\end{bmatrix}$.
2. $R_2 \leftarrow R_2 - 6R_1$ dan $R_3 \leftarrow R_3 - 4R_1$: $\begin{bmatrix}1 & 0 & 1/2\\ 0 & 1 & 2\\ 0 & -2 & -4\end{bmatrix}$.
3. $R_3 \leftarrow R_3 + 2R_2$: $\begin{bmatrix}1 & 0 & 1/2\\ 0 & 1 & 2\\ 0 & 0 & 0\end{bmatrix}$.`,
          'OBE sekaligus mengungkap rank matriks, hubungan ketergantungan antarkolom, dan kolom pivot untuk basis pada bagian (b).',
          'Jangan berhenti di baris nol tanpa mencatat relasi antarvektor sebagai bukti eksplisit.',
          decision(
            'Setelah OBE muncul satu baris nol pada matriks $3\\times 3$. Apa artinya?',
            'Rank = 2 < 3 sehingga ketiga vektor bergantung linier.',
            'Ketiga vektor bebas linier karena ada dua pivot.',
            'Himpunan 3 vektor hanya bebas linier jika seluruh 3 kolomnya menjadi kolom pivot (rank = 3).',
          ),
        ),
        step(
          'wf24u4-s2',
          'Tulis hubungan ketergantungan linier eksplisit (Jawaban a)',
          tex`Dari bentuk eselon baris tereduksi $\begin{bmatrix}1 & 0 & 1/2\\ 0 & 1 & 2\\ 0 & 0 & 0\end{bmatrix}$, variabel bebas $c_3 = t$ memberikan $c_1 = -\frac{1}{2}t$ dan $c_2 = -2t$. Pilih $t = 2$:
$$-\mathbf{v}_1 - 4\mathbf{v}_2 + 2\mathbf{v}_3 = \mathbf{0} \iff \mathbf{v}_3 = \frac{1}{2}\mathbf{v}_1 + 2\mathbf{v}_2.$$
Cek langsung: $\frac{1}{2}(6,-2,4) + 2(1,0,-2) = (3,-1,2) + (2,0,-4) = (5,-1,-2) = \mathbf{v}_3$. Selain itu $\det(V) = 0$. Maka himpunan $S$ **tidak bebas linier (bergantung linier)**.`,
          'Menunjukkan kombinasi non-trivial $\\mathbf{v}_3 = \\frac{1}{2}\\mathbf{v}_1 + 2\\mathbf{v}_2$ membuktikan ketergantungan linier secara tak terbantahkan.',
          'Pastikan mengecek tanda saat memindahkan suku ke ruas kanan.',
        ),
        step(
          'wf24u4-s3',
          'Tentukan basis subruang yang direntang oleh S (Jawaban b)',
          tex`Kolom pivot berada pada kolom 1 dan kolom 2, sehingga dimensi subruang adalah $\dim(\operatorname{span}(S)) = 2$. Ambil dua vektor asli pada kolom pivot:
$$\mathcal{B} = \{(6, -2, 4),\; (1, 0, -2)\}.$$
Alternatif setara (basis ruang baris dari RREF $V^T$): $\{(1, 0, -2),\; (0, 1, -8)\}$ juga merentang bidang yang sama di $\mathbb{R}^3$.`,
          'Basis ruang kolom diambil dari vektor asli pada posisi kolom pivot, bukan dari kolom matriks RREF.',
          'Keliru mengambil $(1,0,0)$ dan $(0,1,0)$ dari matriks RREF sebagai basis ruang kolom.',
        ),
      ],
      finalAnswer: tex`(a) **Tidak bebas linier (bergantung linier)** karena $\mathbf{v}_3 = \frac{1}{2}\mathbf{v}_1 + 2\mathbf{v}_2$ ($\det(V)=0$, $\operatorname{rank}(V)=2$). (b) Salah satu basisnya adalah $\mathcal{B} = \{(6,-2,4),\; (1,0,-2)\}$ (berdimensi 2).`,
      takeaway: 'Cek ulang kombinasi linier secara eksplisit untuk memastikan hasil OBE 100% tepat.',
    },
  ],

  m2: [
    {
      id: 'alpd-wf2102-uts24-q1',
      kind: 'problem',
      slug: 'wf2102-uts-2024-no-1-spl-obe-lu-determinan',
      title: 'UTS 2024 No. 1: SPL dengan OBE, Dekomposisi LU, dan Determinan',
      source: 'WF2102 Aljabar Linear dan Persamaan Diferensial · UTS 2024 No. 1',
      exam: { term: 'UTS WF2102', year: 2024, number: 1 },
      difficulty: 'menengah',
      estimatedMinutes: 20,
      tags: ['WF2102', 'SPL', 'OBE', 'dekomposisi LU', 'determinan'],
      theoryOnly: true,
      known:
        'Sistem persamaan linier $3\\times 3$ yang masih memuat suku variabel $x_1, x_2, x_3$ pada ruas kanan.',
      assumptions: [
        'Seluruh suku variabel dipindahkan ke ruas kiri terlebih dahulu sehingga terbentuk bentuk baku $A\\mathbf{x}=\\mathbf{b}$.',
        'Dekomposisi LU memakai konvensi Doolittle (diagonal utama $L$ bernilai $1$) tanpa pertukaran baris karena semua pivot tak nol.',
      ],
      statement: tex`Diketahui suatu sistem persamaan linier berikut (bobot 35%):
$$\begin{bmatrix}2 & -6 & 2\\ 2 & -4 & 5\\ 1 & -1 & -5\end{bmatrix}\begin{bmatrix}x_1\\ x_2\\ x_3\end{bmatrix} = \begin{bmatrix}2 - 2x_1\\ -1 + x_3\\ -3x_2\end{bmatrix}$$

**a.** Hitung solusinya dengan menggunakan operasi baris elementer (OBE).

**b.** Hitung solusinya dengan menggunakan dekomposisi LU.

**c.** Hitung determinan matriks koefisien sistem persamaan linier di atas berdasarkan langkah perhitungan (a).`,
      given: [
        tex`Persamaan 1: $2x_1 - 6x_2 + 2x_3 = 2 - 2x_1$`,
        tex`Persamaan 2: $2x_1 - 4x_2 + 5x_3 = -1 + x_3$`,
        tex`Persamaan 3: $x_1 - x_2 - 5x_3 = -3x_2$`,
      ],
      asked: 'Solusi $(x_1, x_2, x_3)$ via OBE (a), solusi via Dekomposisi LU (b), dan $\\det(A)$ dari langkah OBE (c).',
      sourceDetails: sourceFile(
        UTS2024_ID,
        'UTS 2024 / 1744907870394.jpg (WF2101 Aljabar Linier dan Persamaan Diferensial, 7 Nov 2024)',
        [1],
        tex`1\. Diketahui suatu sistem persamaan linier berikut / *Given the following system of linear equations :* (35%)

$$
\begin{bmatrix}2&-6&2\\2&-4&5\\1&-1&-5\end{bmatrix}
\begin{pmatrix}x_1\\x_2\\x_3\end{pmatrix}
=
\begin{bmatrix}2-2x_1\\-1+x_3\\-3x_2\end{bmatrix}
$$

a. Hitung solusinya dengan menggunakan operasi baris elementer /

*Compute the solution using Elementary Row Operation*

b. Hitung solusinya dengan menggunakan dekomposisi LU /

*Compute the solution using LU decomposition*

c. Hitung determinan matriks koefisien sistem persamaan linier di atas berdasarkan langkah perhitungan (a). /

*Compute the determinant of coefficient matrix based on the procesure taken in (a).*`,
        'id',
        [refs.ms2102Bab3([12, 13, 14, 15, 27, 28]), refs.anumMatrix([3, 4])],
      ),
      sourceNotes: [
        'Berasal dari mata kuliah WF2102 Aljabar Linear dan Persamaan Diferensial (Kurikulum 2024 sampai 2026); tajuk cetak pada foto naskah tertulis WF2101.',
      ],
      steps: [
        step(
          'wf24u1-s1',
          'Rapikan SPL ke bentuk matriks',
          tex`Pindahkan seluruh suku variabel dari ruas kanan ke ruas kiri:
- Baris 1: $(2+2)x_1 - 6x_2 + 2x_3 = 2 \implies 4x_1 - 6x_2 + 2x_3 = 2$
- Baris 2: $2x_1 - 4x_2 + (5-1)x_3 = -1 \implies 2x_1 - 4x_2 + 4x_3 = -1$
- Baris 3: $x_1 + (-1+3)x_2 - 5x_3 = 0 \implies x_1 + 2x_2 - 5x_3 = 0$

Diperoleh matriks koefisien dan vektor konstanta:
$$A = \begin{bmatrix}4 & -6 & 2\\ 2 & -4 & 4\\ 1 & 2 & -5\end{bmatrix},\qquad \mathbf{b} = \begin{bmatrix}2\\ -1\\ 0\end{bmatrix}.$$`,
          'Matriks awal pada soal belum merupakan matriks koefisien sejati karena variabel $x_1, x_2, x_3$ masih tersebar di ruas kanan.',
          'Langsung memakai matriks $[2,-6,2;\\dots]$ tanpa memindahkan suku ruas kanan adalah jebakan utama soal ini.',
          decision(
            'Apa langkah wajib pertama sebelum OBE dan LU?',
            'Memindahkan $-2x_1, +x_3, -3x_2$ ke ruas kiri untuk membentuk $A$ yang benar.',
            'Langsung melakukan OBE pada matriks $3\\times 3$ yang tertulis di ruas kiri.',
            'Bentuk baku $A\\mathbf{x}=\\mathbf{b}$ mensyaratkan vektor $\\mathbf{b}$ murni konstanta tanpa variabel.',
          ),
        ),
        step(
          'wf24u1-s2',
          'Selesaikan dengan Operasi Baris Elementer (Jawaban a)',
          tex`Bentuk matriks diperbesar $[A\mid\mathbf{b}]$ dan lakukan eliminasi maju tanpa tukar baris:
$$\left[\begin{array}{ccc|c}4 & -6 & 2 & 2\\ 2 & -4 & 4 & -1\\ 1 & 2 & -5 & 0\end{array}\right]$$
1. $R_2 \leftarrow R_2 - \frac{1}{2}R_1$ dan $R_3 \leftarrow R_3 - \frac{1}{4}R_1$:
$$\left[\begin{array}{ccc|c}4 & -6 & 2 & 2\\ 0 & -1 & 3 & -2\\ 0 & \frac{7}{2} & -\frac{11}{2} & -\frac{1}{2}\end{array}\right]$$
2. $R_3 \leftarrow R_3 + \frac{7}{2}R_2$ (yaitu $R_3 - (-\frac{7}{2})R_2$):
$$\left[\begin{array}{ccc|c}4 & -6 & 2 & 2\\ 0 & -1 & 3 & -2\\ 0 & 0 & 5 & -\frac{15}{2}\end{array}\right].$$
Substitusi mundur:
- $5x_3 = -\frac{15}{2} \implies x_3 = -\frac{3}{2} = -1{,}5$
- $-x_2 + 3(-\frac{3}{2}) = -2 \implies -x_2 = \frac{5}{2} \implies x_2 = -\frac{5}{2} = -2{,}5$
- $4x_1 - 6(-\frac{5}{2}) + 2(-\frac{3}{2}) = 2 \implies 4x_1 + 15 - 3 = 2 \implies x_1 = -\frac{5}{2} = -2{,}5$.`,
          'Mempertahankan operasi murni $R_i \\leftarrow R_i - \\ell_{ij}R_j$ tanpa tukar baris membuat faktor pengali langsung siap dipakai untuk Dekomposisi LU dan determinan.',
          'Hati-hati pada aritmetika pecahan di baris 3: $-\\frac{11}{2} + \\frac{7}{2}(3) = \\frac{10}{2} = 5$.',
        ),
        step(
          'wf24u1-s3',
          'Susun Dekomposisi LU dan hitung solusi (Jawaban b)',
          tex`Dari tiga pengali eliminasi di langkah (a) ($\ell_{21} = \frac{1}{2}$, $\ell_{31} = \frac{1}{4}$, $\ell_{32} = -\frac{7}{2}$), kita peroleh $A = LU$:
$$L = \begin{bmatrix}1 & 0 & 0\\ \frac{1}{2} & 1 & 0\\ \frac{1}{4} & -\frac{7}{2} & 1\end{bmatrix},\qquad U = \begin{bmatrix}4 & -6 & 2\\ 0 & -1 & 3\\ 0 & 0 & 5\end{bmatrix}.$$
**Substitusi maju ($L\mathbf{y} = \mathbf{b}$):**
- $y_1 = 2$
- $\frac{1}{2}(2) + y_2 = -1 \implies y_2 = -2$
- $\frac{1}{4}(2) - \frac{7}{2}(-2) + y_3 = 0 \implies \frac{1}{2} + 7 + y_3 = 0 \implies y_3 = -\frac{15}{2}$.

**Substitusi mundur ($U\mathbf{x} = \mathbf{y}$):**
- $5x_3 = -\frac{15}{2} \implies x_3 = -\frac{3}{2}$
- $-x_2 + 3(-\frac{3}{2}) = -2 \implies x_2 = -\frac{5}{2}$
- $4x_1 - 6(-\frac{5}{2}) + 2(-\frac{3}{2}) = 2 \implies x_1 = -\frac{5}{2}$.`,
          'Operasi $L\\mathbf{y}=\\mathbf{b}$ dan $U\\mathbf{x}=\\mathbf{y}$ memverifikasi kembali solusi yang persis sama dengan OBE.',
          'Ingat bahwa $R_3 \\leftarrow R_3 + \\frac{7}{2}R_2$ berarti $\\ell_{32} = -\\frac{7}{2}$ (bertanda negatif).',
        ),
        step(
          'wf24u1-s4',
          'Hitung determinan dari matriks segitiga atas U (Jawaban c)',
          tex`Pada langkah (a), seluruh OBE yang dipakai hanyalah penambahan kelipatan baris lain ($R_i \leftarrow R_i - \ell_{ij}R_j$) tanpa pertukaran baris dan tanpa penskalaan baris. Oleh karena itu, determinan tidak berubah:
$$\det(A) = \det(U) = u_{11}\,u_{22}\,u_{33} = (4)(-1)(5) = -20.$$`,
          'Karena $\\det(L) = 1$ dan tidak ada tukar baris atau penskalaan, $\\det(A) = \\det(U)$ langsung sama dengan hasil kali diagonal utama $U$.',
          'Jika kamu tadi membagi baris 1 dengan 4 di OBE, jangan lupa mengalikan hasil akhir kembali dengan 4.',
        ),
      ],
      finalAnswer: tex`(a) & (b) $x_1 = -\frac{5}{2} = -2{,}5$, $x_2 = -\frac{5}{2} = -2{,}5$, $x_3 = -\frac{3}{2} = -1{,}5$. (c) $\det(A) = -20$.`,
      takeaway: 'Satu rangkaian eliminasi Gauss yang rapi tanpa tukar baris langsung menjawab OBE, faktorisasi $A=LU$, dan $\\det(A)$ sekaligus.',
    },
  ],

  m3: [
    {
      id: 'alpd-wf2102-uts24-q3',
      kind: 'problem',
      slug: 'wf2102-uts-2024-no-3-spl-parameter-cramer',
      title: 'UTS 2024 No. 3: SPL berparameter s dengan Aturan Cramer dan fungsi transfer',
      source: 'WF2102 Aljabar Linear dan Persamaan Diferensial · UTS 2024 No. 3',
      exam: { term: 'UTS WF2102', year: 2024, number: 3 },
      difficulty: 'dasar',
      estimatedMinutes: 12,
      tags: ['WF2102', 'determinan', 'Cramer', 'SPL simbolik'],
      theoryOnly: true,
      known:
        'Sistem dua persamaan linier dalam domain $s$ dengan peubah $(X_1, X_2)$ dan masukan $(F_1, F_2)$.',
      assumptions: [
        'Determinan sistem $\\Delta(s) = -2(s+2)(s^2 - 2s + 3) \\neq 0$ agar solusi rasional terdefinisi.',
        'Rasio $X_2/F_1$ dievaluasi pada masukan tunggal $F_2 = 0$ sesuai definisi fungsi transfer.',
      ],
      statement: tex`Diketahui suatu sistem persamaan linier berikut (bobot 15%):
$$(s + 2)X_1 + 2sX_2 = F_1$$
$$(s^2 - 4)X_1 - 6X_2 = F_2$$

**a.** Tentukan $X_1$ dan $X_2$ sebagai fungsi $F_1$ dan $F_2$.

**b.** Tentukan fungsi $X_2 / F_1$.`,
      given: [
        tex`$(s + 2)X_1 + 2sX_2 = F_1$`,
        tex`$(s^2 - 4)X_1 - 6X_2 = F_2$`,
      ],
      asked: 'Ekspresi $X_1(F_1, F_2)$ dan $X_2(F_1, F_2)$ (a), serta fungsi rasional $X_2 / F_1$ (b).',
      sourceDetails: sourceFile(
        UTS2024_ID,
        'UTS 2024 / 1744907870394.jpg (WF2101 Aljabar Linier dan Persamaan Diferensial, 7 Nov 2024)',
        [1],
        tex`3\. Diketahui suatu sistem persamaan linier berikut / *Observe the following system of linear equations:* (15%)

$$
\begin{aligned}
(s+2)X_1+2sX_2 &= F_1\\
(s^2-4)X_1-6X_2 &= F_2
\end{aligned}
$$

a. Tentukan $X_1$ dan $X_2$ sebagai fungsi $F_1$ dan $F_2$ / *Determine $X_1$ and $X_2$ as functions of $F_1$ and $F_2$*

b. Tentukan fungsi $X_2/F_1$ / *Determine the function $X_2/F_1$*`,
        'id',
        [refs.ms2102Bab3([25, 29, 30])],
      ),
      sourceNotes: [
        'Berasal dari mata kuliah WF2102 Aljabar Linear dan Persamaan Diferensial (Kurikulum 2024 sampai 2026); tajuk cetak pada foto naskah tertulis WF2101.',
      ],
      steps: [
        step(
          'wf24u3-s1',
          'Susun matriks dan hitung determinan utama',
          tex`Bentuk matriks sistemnya adalah:
$$\begin{bmatrix}s+2 & 2s\\ s^2-4 & -6\end{bmatrix}\begin{bmatrix}X_1\\ X_2\end{bmatrix} = \begin{bmatrix}F_1\\ F_2\end{bmatrix}.$$
Faktorkan $s^2 - 4 = (s-2)(s+2)$ agar determinan mudah disederhanakan:
$$\Delta(s) = -6(s+2) - 2s(s^2-4) = -2(s+2)\big[3 + s(s-2)\big] = -2(s+2)(s^2 - 2s + 3) = -2(s^3 - s + 6).$$
Aturan Cramer memberi solusi tunggal jika $\Delta(s)\ne0$. Untuk $s$ kompleks, syarat ini mengecualikan $s=-2$ dan $s=1\pm i\sqrt2$.`,
          'Memfaktorkan $(s+2)$ sejak awal menghindarkan ekspansi polinomial panjang dan langsung memperlihatkan faktor persekutuan yang bisa dicoret pada $X_2$.',
          'Lupa memfaktorkan $s^2 - 4 = (s-2)(s+2)$ membuat penyederhanaan $X_2$ terlewat.',
        ),
        step(
          'wf24u3-s2',
          'Hitung kedua peubah dengan aturan Cramer (Jawaban a)',
          tex`Hitung determinan pembilang untuk $X_1$ dan $X_2$:
$$\Delta_1 = \det\begin{bmatrix}F_1 & 2s\\ F_2 & -6\end{bmatrix} = -6F_1 - 2sF_2 = -2(3F_1 + sF_2)$$
$$\Delta_2 = \det\begin{bmatrix}s+2 & F_1\\ (s-2)(s+2) & F_2\end{bmatrix} = (s+2)\big[F_2 - (s-2)F_1\big].$$
Bagi dengan $\Delta(s)$:
$$X_1 = \frac{\Delta_1}{\Delta} = \frac{3F_1 + sF_2}{(s+2)(s^2 - 2s + 3)} = \frac{3F_1 + sF_2}{s^3 - s + 6}$$
$$X_2 = \frac{\Delta_2}{\Delta} = \frac{(s-2)F_1 - F_2}{2(s^2 - 2s + 3)}.$$`,
          'Faktor $(s+2)$ pada pembilang dan penyebut $X_2$ saling meniadakan (untuk $s \\neq -2$), menghasilkan bentuk yang sangat bersih.',
          'Jangan sampai salah tanda negatif saat membagi $-2$ di penyebut.',
        ),
        step(
          'wf24u3-s3',
          'Tentukan rasio keluaran terhadap masukan (Jawaban b)',
          tex`Dengan menetapkan masukan kedua $F_2 = 0$ pada ekspresi $X_2$:
$$\frac{X_2}{F_1} = \frac{s - 2}{2(s^2 - 2s + 3)} = \frac{s - 2}{2s^2 - 4s + 6}.$$`,
          'Fungsi transfer $X_2/F_1$ mengukur respons keluaran $X_2$ terhadap masukan $F_1$ saat masukan lainnya nol.',
          'Membiarkan faktor $(s+2)$ belum dicoret membuat bentuk fungsi transfer belum paling sederhana.',
        ),
      ],
      finalAnswer: tex`(a) $X_1 = \frac{3F_1 + sF_2}{s^3 - s + 6}$, $X_2 = \frac{(s-2)F_1 - F_2}{2(s^2 - 2s + 3)}$. (b) $\frac{X_2}{F_1} = \frac{s - 2}{2(s^2 - 2s + 3)}$. Hasil ini memakai syarat $\Delta(s)\ne0$; untuk rasio pada (b), tetapkan $F_2=0$.`,
      takeaway: 'Untuk SPL $2\\times 2$ berparameter $s$, Aturan Cramer yang dipadukan dengan pemfaktoran aljabar adalah jalur tercepat dan paling bersih.',
    },
  ],

  m6: [
    {
      id: 'alpd-wf2102-uts24-q2',
      kind: 'problem',
      slug: 'wf2102-uts-2024-no-2-fungsi-kuadrat-eigen-diagonalisasi',
      title: 'UTS 2024 No. 2: Fungsi kuadrat, simetrisasi B, eigen, dan diagonalisasi',
      source: 'WF2102 Aljabar Linear dan Persamaan Diferensial · UTS 2024 No. 2',
      exam: { term: 'UTS WF2102', year: 2024, number: 2 },
      difficulty: 'lanjut',
      estimatedMinutes: 25,
      tags: ['WF2102', 'fungsi kuadrat', 'masalah eigen', 'diagonalisasi matriks'],
      theoryOnly: true,
      known:
        'Fungsi kuadrat $Q(\\mathbf{x}) = \\mathbf{x}^T A \\mathbf{x}$ dengan matriks $A$ tak simetris berukuran $3\\times 3$, dan petunjuk salah satu nilai eigen matriks simetris $B$ adalah $-6{,}08$.',
      assumptions: [
        'Matriks simetris ekuivalen dibentuk sebagai $B = \\frac{1}{2}(A + A^T)$.',
        'Diagonalisasi ortogonal menggunakan vektor eigen satuan $\\hat{\\mathbf{v}}_i$ sehingga $P^{-1} = P^T$ dan $\\mathbf{y} = P^T \\mathbf{x}$.',
      ],
      statement: tex`Diketahui persamaan kuadratik $Q(\vec{x}) = \vec{x}^T A \vec{x}$ dengan (bobot 35%):
$$A = \begin{bmatrix}4 & -1 & -2\\ 5 & -5 & 2\\ 2 & 4 & 7\end{bmatrix}$$

**a.** Tentukan formulasi kuadratik $Q(x)$.

**b.** Jika $B$ adalah matriks simetrik yang memberikan nilai fungsi kuadratik $Q(x) = x^T B x$ yang sama, tentukan Eigenvalue dan Eigenvector $B$ (salah satu Eigenvalue $B$ adalah $-6{,}08$).

**c.** Diagonalisasi $B$ dan tunjukkan fungsi transformasi yang menghubungkan variabel baru dengan variabel asal, serta bentuk baru $Q(\vec{y}) = \vec{y}^T D \vec{y}$.

**d.** Hitung nilai $Q(x)$ untuk $\vec{x} = [3,\; 0,\; -1]^T$ dan tunjukkan hasil perhitungan yang sama pada $Q(y)$.`,
      given: [
        tex`$A = \begin{bmatrix}4 & -1 & -2\\ 5 & -5 & 2\\ 2 & 4 & 7\end{bmatrix}$`,
        tex`Petunjuk soal: salah satu nilai eigen $B$ adalah $\lambda_1 \approx -6{,}08$`,
        tex`Titik evaluasi: $\vec{x} = [3,\; 0,\; -1]^T$`,
      ],
      asked: 'Polinomial $Q(x)$ (a), matriks simetris $B$ beserta nilai dan vektor eigen (b), diagonalisasi $B$, transformasi $\\vec{x}=P\\vec{y}$, dan $Q(\\vec{y})$ (c), serta verifikasi $Q(\\vec{x}) = Q(\\vec{y})$ di $[3,0,-1]^T$ (d).',
      sourceDetails: sourceFile(
        UTS2024_ID,
        'UTS 2024 / 1744907870394.jpg (WF2101 Aljabar Linier dan Persamaan Diferensial, 7 Nov 2024)',
        [1],
        tex`2\. Diketahui persamaan kuadratik berikut / *Consider the following quadratic function :* (35%)

$$Q(\vec{x}) = \vec{x}^{T}A\vec{x}$$

di mana / *where*

$$A = \begin{bmatrix}4&-1&-2\\5&-5&2\\2&4&7\end{bmatrix}$$

a. Tentukan formulasi kuadratik $Q(x)$

*Determine the quadratic formulation $Q(x)$*

b. Jika B adalah matriks simetrik yang akan memberikan nilai fungsi kuadratik $Q(x)=x^T\mathrm{B}x$ yang sama dengan nilai fungsi di atas, tentukan Eigenvalue dan Eigenvector B (salah satu Eigenvalue B adalah -6,08).

*Suppose B is a symmetric matrix that can give a quadratic function $Q(x)=x^T\mathrm{B}x$ whose value is equal to the value of the function above, determine the eigenvalues and eigenvectors of B (one of the eigenvalues of B is -6.08).*

c. Diagonalisasi B dan tunjukkan fungsi transformasi yang menghubungkan variabel baru dengan variabel asal, serta tunjukkan pula bentuk baru fungsi kuadratik diagonal yang diperoleh $Q(\vec{y})=\vec{y}^T\mathrm{D}\vec{y}$. /

*Diagonalize B and show the transformation relating the new variable to the original variable, and show also the resulted diagonalized quadratic form $Q(\vec{y})=\vec{y}^T\mathrm{D}\vec{y}$.*

d. Hitung nilai fungsi kuadrat $Q(x)$ untuk $\vec{x}=[3\;\;0\;\;-1]$, dan tunjukkan hasil perhitungan pada fungsi quadratic diagonal $Q(y)$. /

*Compute the value of quadratic function $Q(x)$ for $\vec{x}=[3\;\;0\;\;-1]$, and show the same computation using diagonalized quadratic function $Q(y)$.*`,
        'id',
        [refs.ms2102Bab3([10, 11, 51, 52, 53, 54, 55])],
      ),
      sourceNotes: [
        'Berasal dari mata kuliah WF2102 Aljabar Linear dan Persamaan Diferensial (Kurikulum 2024 sampai 2026); tajuk cetak pada foto naskah tertulis WF2101.',
        'Petunjuk $-6{,}08$ merupakan pembulatan. Akar polinomialnya adalah $\\lambda_1 \\approx -6{,}08448633$. Nilai eigen dan vektor eigen di pembahasan tampil dengan empat desimal; gunakan nilai sebelum pembulatan saat mengecek identitas.',
      ],
      steps: [
        step(
          'wf24u2-s1',
          'Uraikan bentuk kuadrat dan susun matriks simetris (Jawaban a dan awal b)',
          tex`Kalikan $Q(\vec{x}) = \vec{x}^T A \vec{x}$:
$$Q(\vec{x}) = 4x_1^2 + (-1+5)x_1x_2 + (-2+2)x_1x_3 - 5x_2^2 + (2+4)x_2x_3 + 7x_3^2$$
$$Q(\vec{x}) = 4x_1^2 - 5x_2^2 + 7x_3^2 + 4x_1x_2 + 6x_2x_3.$$
Bentuk matriks simetris $B = \frac{1}{2}(A + A^T)$:
$$B = \begin{bmatrix}4 & 2 & 0\\ 2 & -5 & 3\\ 0 & 3 & 7\end{bmatrix}.$$`,
          'Suku silang $x_1 x_3$ memiliki koefisien $(-2 + 2) = 0$, sehingga $b_{13} = b_{31} = 0$ yang sangat menyederhanakan perhitungan determinan karakteristik.',
          'Keliru menulis $b_{12} = 4$ (lupa membagi 2 pada suku silang).',
        ),
        step(
          'wf24u2-s2',
          'Hitung seluruh nilai eigen matriks simetris B (Jawaban b)',
          tex`Susun persamaan karakteristik $\det(B-\lambda I)=0$:
$$\det\begin{bmatrix}4-\lambda&2&0\\2&-5-\lambda&3\\0&3&7-\lambda\end{bmatrix}=0$$
$$(4-\lambda)\big[(-5-\lambda)(7-\lambda)-9\big]-4(7-\lambda)=0.$$
Kalikan dengan $-1$, lalu kumpulkan pangkat $\lambda$:
$$p(\lambda)=\lambda^3-6\lambda^2-40\lambda+204=0.$$
Petunjuk $-6{,}08$ hanya memiliki dua desimal. Untuk memperoleh hasil empat desimal, perbaiki akar itu dengan
$$\lambda_{\text{baru}}=\lambda_{\text{lama}}-\frac{p(\lambda_{\text{lama}})}{3\lambda_{\text{lama}}^2-12\lambda_{\text{lama}}-40}.$$
Dua kali perbaikan dari $-6{,}08$ memberi $\lambda_1\approx-6{,}08448633$. Pembagian dengan akar yang belum dibulatkan memberi faktor kuadratik dengan koefisien sekitar $1$, $-12{,}08448633$, dan $33{,}52789190$. Akar lainnya:
- $\lambda_2\approx4{,}31574076$
- $\lambda_3\approx7{,}76874558$.

Nilai eigen eksak memenuhi $\sum\lambda_i=6=\operatorname{tr}(B)$ dan $\prod\lambda_i=-204=\det(B)$. Angka empat desimal memberi jumlah $5{,}9999$ dan hasil kali sekitar $-203{,}9973$. Selisih kecil itu berasal dari pembulatan.`,
          'Kita perbaiki dulu akar dari petunjuk agar pembagian polinomial tetap teliti. Sesudah itu, dua akar lain berasal dari faktor kuadratik.',
          'Selalu cek jumlah akar terhadap $\\operatorname{tr}(B) = 4 - 5 + 7 = 6$.',
        ),
        step(
          'wf24u2-s3',
          'Tentukan vektor eigen satuan dan diagonalisasi ortogonal B (Jawaban b & c)',
          tex`Dari $(B - \lambda_i I)\mathbf{v}_i = \mathbf{0}$ (karena $b_{13}=0$, baris 1 dan 3 langsung memberi $v_1 = \frac{2}{\lambda_i - 4}v_2$ dan $v_3 = \frac{3}{\lambda_i - 7}v_2$):
- Untuk $\lambda_1 \approx -6{,}0845$: $\hat{\mathbf{v}}_1 \approx \begin{bmatrix}0{,}1898\\ -0{,}9570\\ 0{,}2194\end{bmatrix}$
- Untuk $\lambda_2 \approx 4{,}3157$: $\hat{\mathbf{v}}_2 \approx \begin{bmatrix}0{,}9731\\ 0{,}1536\\ -0{,}1717\end{bmatrix}$
- Untuk $\lambda_3 \approx 7{,}7687$: $\hat{\mathbf{v}}_3 \approx \begin{bmatrix}0{,}1306\\ 0{,}2461\\ 0{,}9604\end{bmatrix}$.

Susun $P = [\hat{\mathbf{v}}_1\;\hat{\mathbf{v}}_2\;\hat{\mathbf{v}}_3]$ dan $D = \operatorname{diag}(\lambda_1,\lambda_2,\lambda_3)$. Vektor di atas tampil setelah pembulatan. Untuk nilai sebelum pembulatan, $P^TP=I$ dan $B=PDP^T$; angka empat desimal hanya mendekati kedua identitas itu.
Transformasi variabel: $\vec{x} = P\vec{y} \iff \vec{y} = P^T\vec{x}$, menghasilkan bentuk kuadratik diagonal:
$$Q(\vec{y}) = \vec{y}^T D \vec{y} \approx -6{,}0845\,y_1^2 + 4{,}3157\,y_2^2 + 7{,}7687\,y_3^2.$$`,
          'Karena $b_{13} = 0$, perbandingan $v_1/v_2$ dan $v_3/v_2$ langsung terbaca dari baris 1 dan baris 3 tanpa eliminasi panjang.',
          'Lupa menormalisasi $\\mathbf{v}_i$ menjadi vektor satuan sehingga $P^T \\neq P^{-1}$.',
        ),
        step(
          'wf24u2-s4',
          'Cek nilai bentuk kuadrat pada kedua koordinat (Jawaban d)',
          tex`Pada $\vec{x}=[3,0,-1]^T$, kita dapat nilai eksak langsung:
$$Q(\vec{x})=4(3)^2-5(0)^2+7(-1)^2+4(3)(0)+6(0)(-1)=43.$$
Sekarang pakai vektor eigen empat desimal untuk menghitung $\vec{y}=P^T\vec{x}$:
- $y_1\approx0{,}1898(3)-0{,}2194=0{,}3500$
- $y_2\approx0{,}9731(3)+0{,}1717=3{,}0910$
- $y_3\approx0{,}1306(3)-0{,}9604=-0{,}5686$.

Substitusi angka yang sudah dibulatkan memberi
$$Q(\vec{y})\approx-6{,}0845(0{,}3500)^2+4{,}3157(3{,}0910)^2+7{,}7687(-0{,}5686)^2\approx42{,}9997.$$
Hasil ini mendekati $43$. Identitas eksaknya berasal dari $B=PDP^T$:
$$\vec{x}^TB\vec{x}=(P\vec{y})^TB(P\vec{y})=\vec{y}^TD\vec{y}=43.$$
Jadi perubahan koordinat menjaga nilai fungsi, sedangkan pembulatan menambah selisih kecil pada cek angka.`,
          'Cek nilai fungsi membantu menemukan salah tanda atau urutan kolom. Kita juga perlu mengecek $B\\mathbf{v}_i=\\lambda_i\\mathbf{v}_i$ dan $P^TP=I$.',
          'Menggunakan $\\vec{y} = P\\vec{x}$ alih-alih $P^T\\vec{x}$ akan memberikan angka yang meleset jauh dari 43.',
        ),
      ],
      finalAnswer: tex`(a) $Q(\vec{x}) = 4x_1^2 - 5x_2^2 + 7x_3^2 + 4x_1x_2 + 6x_2x_3$. (b) $B = \begin{bmatrix}4 & 2 & 0\\ 2 & -5 & 3\\ 0 & 3 & 7\end{bmatrix}$, $\lambda \approx \{-6{,}0845,\; 4{,}3157,\; 7{,}7687\}$. (c) $B = PDP^T$, $\vec{x}=P\vec{y}$, $Q(\vec{y}) \approx -6{,}0845y_1^2 + 4{,}3157y_2^2 + 7{,}7687y_3^2$. (d) $Q(\vec{x}) = Q(\vec{y}) = 43$.`,
      takeaway: 'Perubahan koordinat $\\vec{x}=P\\vec{y}$ mengubah matriks koefisien dari $B$ ke $D$. Nilai skalarnya tetap sama: $\\vec{x}^TB\\vec{x}=\\vec{y}^TD\\vec{y}$.',
    },
  ],

  m7: [
    {
      id: 'alpd-wf2102-uas25-q1',
      kind: 'problem',
      slug: 'wf2102-uas-2025-no-1-tiga-metode-pdb-tunggal',
      title: 'UAS 2025 No. 1: Faktor integrasi, koefisien tak tentu, dan variasi parameter',
      source: 'WF2102 Aljabar Linear dan Persamaan Diferensial · UAS 2025 No. 1',
      exam: { term: 'UAS WF2102', year: 2025, number: 1 },
      difficulty: 'menengah',
      estimatedMinutes: 24,
      tags: ['WF2102', 'PDB tunggal', 'faktor integrasi', 'koefisien tak tentu', 'variasi parameter'],
      theoryOnly: true,
      known:
        'Tiga masalah nilai awal (MNA) PDB tunggal, masing-masing mewajibkan satu metode analitik spesifik: faktor integrasi, koefisien tak tentu, dan variasi parameter.',
      assumptions: [
        'Solusi dicari pada domain $t \\ge 0$ dengan memenuhi seluruh syarat awal yang diberikan.',
      ],
      statement: tex`Tentukan solusi persamaan diferensial berikut menggunakan metode yang ditentukan (bobot 30%):

**a.** $\dfrac{dy}{dt} + 3y = 9t,\quad y(0) = 2$ *(metode integrating factor)*

**b.** $\dfrac{d^2 y}{dt^2} + 5\dfrac{dy}{dt} - 14y = e^{2t},\quad y(0) = 1,\; y'(0) = 2$ *(metode undetermined coefficient)*

**c.** $\dfrac{d^2 y}{dt^2} + 9y = 2t,\quad y(0) = 0,\; y'(0) = 1$ *(metode variasi parameter)*`,
      given: [
        tex`(a) $y' + 3y = 9t$, $y(0) = 2$`,
        tex`(b) $y'' + 5y' - 14y = e^{2t}$, $y(0) = 1$, $y'(0) = 2$`,
        tex`(c) $y'' + 9y = 2t$, $y(0) = 0$, $y'(0) = 1$`,
      ],
      asked: 'Solusi eksak $y(t)$ untuk ketiga MNA (a, b, c) sesuai metode yang diminta.',
      sourceDetails: sourceFile(
        UAS2025_ID,
        'UAS WF2102 Sem 1 20252026.pdf (19 Des 2025)',
        [1],
        tex`1\. Tentukan solusi persamaan diferensial berikut menggunakan metode yang ditentukan / *Compute the solutions of the following differential equation using the suggested method* (30%):

a. $\dfrac{dy}{dt}+3y=9t,\quad y(0)=2$ (metode *integrating factor*)

b. $\dfrac{d^2y}{dt^2}+5\dfrac{dy}{dt}-14y=e^{2t},\quad y(0)=1,\quad y'(0)=2$ (metode undetermined coefficient)

c. $\dfrac{d^2y}{dt^2}+9y=2t,\quad y(0)=0,\quad y'(0)=1$ (metode variasi parameter)`,
        'id',
        [refs.ms2102Bab6([10, 11, 22, 23, 28, 29, 31])],
      ),
      sourceNotes: [
        'Berasal dari mata kuliah WF2102 Aljabar Linear dan Persamaan Diferensial (Kurikulum 2024 sampai 2026).',
      ],
      steps: [
        step(
          'wf25f1-s1',
          'Bagian (a): Terapkan faktor integrasi',
          tex`Faktor integrasi adalah $\mu(t) = e^{\int 3\,dt} = e^{3t}$. Kalikan kedua ruas:
$$\frac{d}{dt}\!\left(e^{3t}y\right) = 9t e^{3t}.$$
Integralkan parsial ruas kanan dengan memilih $u = 9t \implies du = 9\,dt$ dan $dv = e^{3t}\,dt \implies v = \frac{1}{3}e^{3t}$:
$$\int 9t e^{3t}\,dt = uv - \int v\,du = 9t\!\left(\frac{1}{3}e^{3t}\right) - \int 3e^{3t}\,dt = 3t e^{3t} - e^{3t} + C = (3t - 1)e^{3t} + C.$$
Bagi kedua ruas dengan $e^{3t}$:
$$e^{3t}y = (3t - 1)e^{3t} + C \implies y(t) = 3t - 1 + C e^{-3t}.$$
Masukkan $y(0) = 2$: $-1 + C = 2 \implies C = 3$.
$$y(t) = 3t - 1 + 3e^{-3t}.$$`,
          'Faktor integrasi mengubah ruas kiri menjadi satu turunan hasil kali yang bisa langsung diintegralkan.',
          'Lupa membagi konstanta $C$ dengan $e^{3t}$ saat menyelesaikan $y(t)$.',
        ),
        step(
          'wf25f1-s2',
          'Bagian (b): Metode koefisien tak tentu (aturan modifikasi)',
          tex`Persamaan karakteristik: $r^2 + 5r - 14 = (r + 7)(r - 2) = 0 \implies r_1 = -7,\; r_2 = 2$.
Solusi homogen: $y_h(t) = C_1 e^{-7t} + C_2 e^{2t}$.
Karena ruas kanan $e^{2t}$ sudah ada di $y_h$ (multiplisitas 1), gunakan aturan modifikasi: $y_p(t) = A t e^{2t}$.
Turunan: $y_p' = A(1 + 2t)e^{2t}$ dan $y_p'' = A(4 + 4t)e^{2t}$. Substitusi ke PDB:
$$A\big[(4+4t) + 5(1+2t) - 14t\big]e^{2t} = e^{2t} \implies 9A = 1 \implies A = \frac{1}{9}.$$
Solusi total: $y(t) = C_1 e^{-7t} + C_2 e^{2t} + \frac{1}{9}t e^{2t}$.
Syarat awal $y(0) = 1 \implies C_1 + C_2 = 1$ (sehingga $C_2 = 1 - C_1$) dan $y'(0) = 2 \implies -7C_1 + 2C_2 + \frac{1}{9} = 2 \implies -7C_1 + 2C_2 = \frac{17}{9}$.
Substitusi $C_2 = 1 - C_1$ ke persamaan kedua:
$$-7C_1 + 2(1 - C_1) = \frac{17}{9} \implies -9C_1 + 2 = \frac{17}{9} \implies -9C_1 = \frac{17}{9} - \frac{18}{9} = -\frac{1}{9} \implies C_1 = \frac{1}{81}.$$
Maka $C_2 = 1 - \frac{1}{81} = \frac{80}{81}$, sehingga:
$$y(t) = \frac{1}{81}e^{-7t} + \frac{80}{81}e^{2t} + \frac{1}{9}t e^{2t}.$$`,
          'Aturan modifikasi wajib diterapkan karena eksponen ruas kanan $e^{2t}$ berimpit dengan akar karakteristik $r = 2$.',
          'Lupa menyertakan suku $A = \\frac{1}{9}$ saat mengevaluasi $y\'(0) = 2$.',
          decision(
            'Mengapa tebakan $y_p = Ae^{2t}$ gagal pada bagian (b)?',
            '$e^{2t}$ sudah menjadi bagian solusi homogen, sehingga substitusi menghasilkan $0 = e^{2t}$.',
            'Koefisien $y$ bernilai negatif ($-14$).',
            'Aturan modifikasi mengalikan tebakan dengan $t$ setiap kali berimpit dengan akar karakteristik.',
          ),
        ),
        step(
          'wf25f1-s3',
          'Bagian (c): Terapkan variasi parameter',
          tex`Akar karakteristik $r^2 + 9 = 0 \implies r = \pm 3i$, sehingga basis homogen $y_1 = \cos(3t)$ dan $y_2 = \sin(3t)$ dengan Wronskian:
$$W = \det\begin{bmatrix}\cos 3t & \sin 3t\\ -3\sin 3t & 3\cos 3t\end{bmatrix} = 3.$$
Rumus variasi parameter $y_p = u_1 y_1 + u_2 y_2$ memerlukan dua integral parsial dengan $u = t \implies du = dt$:
- Untuk $u_1 = -\frac{2}{3}\int t\sin 3t\,dt$, pilih $dv = \sin 3t\,dt \implies v = -\frac{1}{3}\cos 3t$:
$$u_1 = -\frac{2}{3}\left[-\frac{t}{3}\cos 3t + \frac{1}{3}\int \cos 3t\,dt\right] = \frac{2}{9}t\cos 3t - \frac{2}{27}\sin 3t.$$
- Untuk $u_2 = \frac{2}{3}\int t\cos 3t\,dt$, pilih $dv = \cos 3t\,dt \implies v = \frac{1}{3}\sin 3t$:
$$u_2 = \frac{2}{3}\left[\frac{t}{3}\sin 3t - \frac{1}{3}\int \sin 3t\,dt\right] = \frac{2}{9}t\sin 3t + \frac{2}{27}\cos 3t.$$
Sederhanakan $y_p = u_1\cos 3t + u_2\sin 3t$:
$$y_p(t) = \frac{2}{9}t(\cos^2 3t + \sin^2 3t) + \frac{2}{27}(-\sin 3t\cos 3t + \cos 3t\sin 3t) = \frac{2}{9}t.$$
Solusi total: $y(t) = C_1\cos(3t) + C_2\sin(3t) + \frac{2}{9}t$.
Dari $y(0) = 0 \implies C_1 = 0$, dan $y'(0) = 3C_2 + \frac{2}{9} = 1 \implies 3C_2 = \frac{7}{9} \implies C_2 = \frac{7}{27}$:
$$y(t) = \frac{2}{9}t + \frac{7}{27}\sin(3t).$$`,
          'Identitas $\\cos^2 3t + \\sin^2 3t = 1$ membuat semua suku trigonometri pada $y_p$ saling menyederhanakan menjadi $\\frac{2}{9}t$ yang ringkas.',
          'Jangan lupa faktor $3$ pada turunan $\\frac{d}{dt}\\sin(3t) = 3\\cos(3t)$ saat menghitung Wronskian dan $y\'(0)$.',
        ),
      ],
      visualizationPlot: {
        title: 'Kurva solusi eksak y(t) untuk bagian (a) dan (c)',
        xLabel: 't',
        xDomain: [0, 3],
        curves: [
          { label: '(a) y(t) = 3t - 1 + 3e^(-3t)', expression: '3*x - 1 + 3*exp(-3*x)', color: 'primary' },
          { label: '(c) y(t) = (2/9)t + (7/27)sin(3t)', expression: '(2/9)*x + (7/27)*sin(3*x)', color: 'success' },
        ],
        explanation: 'Grafik membandingkan solusi eksak bagian (a) yang mendekati garis $3t-1$ saat $3e^{-3t}$ meluruh, dan bagian (c) yang berosilasi di sekitar garis $\\frac{2}{9}t$ dengan syarat awal $y(0)=0, y\'(0)=1$.',
      },
      finalAnswer: tex`(a) $y(t) = 3t - 1 + 3e^{-3t}$; (b) $y(t) = \frac{1}{81}e^{-7t} + \frac{80}{81}e^{2t} + \frac{1}{9}te^{2t}$; (c) $y(t) = \frac{2}{9}t + \frac{7}{27}\sin(3t)$.`,
      takeaway: 'Selalu uji balik $y(0)$ dan $y\'(0)$ pada jawaban akhir tiap subsoal untuk mendeteksi salah pecahan sejak dini.',
    },
    {
      id: 'alpd-wf2102-uas25-q2',
      kind: 'problem',
      slug: 'wf2102-uas-2025-no-2-laplace-dan-kandidat-solusi',
      title: 'UAS 2025 No. 2: Transformasi Laplace dan metode kandidat solusi',
      source: 'WF2102 Aljabar Linear dan Persamaan Diferensial · UAS 2025 No. 2',
      exam: { term: 'UAS WF2102', year: 2025, number: 2 },
      difficulty: 'menengah',
      estimatedMinutes: 18,
      tags: ['WF2102', 'transformasi Laplace', 'kandidat solusi', 'PDB orde dua'],
      theoryOnly: true,
      known:
        'Dua MNA PDB orde dua koefisien konstan berakar kompleks konjugat dengan pemaksa konstan.',
      assumptions: [
        'Transformasi Laplace menggunakan pasangan standar pada halaman 2 naskah UAS WF2102 2025.',
      ],
      statement: tex`Selesaikan persamaan diferensial berikut dengan metode yang ditentukan (bobot 20%):

**a.** $\ddot{x} + 4\dot{x} + 5x = 8;\quad x(0) = 10,\; \dot{x}(0) = 4$ *(metode transformasi Laplace)*

**b.** $\ddot{x} - 2\dot{x} + 10x = 5;\quad x(0) = 1,\; \dot{x}(0) = 1$ *(metode candidate of solution)*`,
      given: [
        tex`(a) $\ddot{x} + 4\dot{x} + 5x = 8$, $x(0) = 10$, $\dot{x}(0) = 4$`,
        tex`(b) $\ddot{x} - 2\dot{x} + 10x = 5$, $x(0) = 1$, $\dot{x}(0) = 1$`,
      ],
      asked: 'Solusi $x(t)$ menggunakan Transformasi Laplace (a) dan metode kandidat solusi (b).',
      sourceDetails: sourceFile(
        UAS2025_ID,
        'UAS WF2102 Sem 1 20252026.pdf (19 Des 2025)',
        [1, 2],
        tex`2\. Selesaikan persamaan diferensial berikut dengan metode yang ditentukan / *Solve the following DEs using the suggested methods* (20%)

a. $\ddot{x}+4\dot{x}+5x=8;\quad x(0)=10,\ \dot{x}(0)=4$ (metode transformasi Laplace)

b. $\ddot{x}-2\dot{x}+10x=5;\quad x(0)=1,\ \dot{x}(0)=1$ (metode *candidate of solution*)`,
        'id',
        [refs.wf2102Uas2025([2]), refs.ms2102Bab7([8, 9, 12, 13, 14]), refs.ms2102Bab6([22, 23, 28])],
      ),
      sourceNotes: [
        'Berasal dari mata kuliah WF2102 Aljabar Linear dan Persamaan Diferensial (Kurikulum 2024 sampai 2026). Halaman 2 naskah melampirkan Table 3.3.1 & 3.3.2 Laplace transform.',
      ],
      steps: [
        step(
          'wf25f2-s1',
          'Bagian (a): Transformasi Laplace kedua ruas dan pecah parsial',
          tex`Terapkan transformasi Laplace dengan $x(0) = 10$ dan $\dot{x}(0) = 4$:
$$\big(s^2 X - 10s - 4\big) + 4\big(sX - 10\big) + 5X = \frac{8}{s}$$
$$(s^2 + 4s + 5)X(s) = 10s + 44 + \frac{8}{s} = \frac{10s^2 + 44s + 8}{s}.$$
Pecah menjadi fraksi parsial:
$$X(s) = \frac{10s^2 + 44s + 8}{s(s^2 + 4s + 5)} = \frac{A}{s} + \frac{Bs + C}{s^2 + 4s + 5}.$$
Samakan pembilang: $A(s^2 + 4s + 5) + (Bs + C)s = 10s^2 + 44s + 8$:
- $s = 0$: $5A = 8 \implies A = \frac{8}{5}$
- Koefisien $s^2$: $A + B = 10 \implies B = \frac{42}{5}$
- Koefisien $s$: $4A + C = 44 \implies C = 44 - \frac{32}{5} = \frac{188}{5}$.`,
          'Transformasi Laplace langsung memadukan respons awal dan respons paksa ke dalam satu fungsi rasional $X(s)$.',
          'Sering terlewat suku $-4x(0) = -40$ saat mentransformasi $4\\dot{x}$.',
        ),
        step(
          'wf25f2-s2',
          'Bagian (a): Lengkapi kuadrat dan inversi Laplace',
          tex`Tulis $s^2 + 4s + 5 = (s + 2)^2 + 1^2$, lalu sesuaikan pembilang menjadi bentuk $(s + 2)$:
$$\frac{42}{5}s + \frac{188}{5} = \frac{42}{5}(s + 2) + \frac{104}{5}.$$
Sehingga:
$$X(s) = \frac{8}{5}\cdot\frac{1}{s} + \frac{42}{5}\cdot\frac{s+2}{(s+2)^2 + 1} + \frac{104}{5}\cdot\frac{1}{(s+2)^2 + 1}.$$
Inversi Laplace berdasarkan Table 3.3.1 (pasangan no. 3, 10, dan 11):
$$x(t) = \frac{8}{5} + e^{-2t}\left(\frac{42}{5}\cos t + \frac{104}{5}\sin t\right).$$
Cek: $x(0) = \frac{8+42}{5} = 10$ dan $\dot{x}(0) = -2(\frac{42}{5}) + \frac{104}{5} = \frac{20}{5} = 4$.`,
          'Menulis ulang $Bs + C = B(s + a) + (C - Ba)$ adalah kunci inversi untuk penyebut kuadrat $(s+a)^2 + b^2$.',
          'Jangan lupa mengurangkan $B\\cdot a = \\frac{42}{5}(2) = \\frac{84}{5}$ dari konstanta $\\frac{188}{5}$.',
        ),
        step(
          'wf25f2-s3',
          'Bagian (b): Tentukan kandidat solusi',
          tex`1. **Solusi homogen** (kandidat $x = e^{rt}$):
$$r^2 - 2r + 10 = 0 \implies r = \frac{2 \pm \sqrt{4 - 40}}{2} = 1 \pm 3i.$$
Maka $x_h(t) = e^t\big(C_1\cos 3t + C_2\sin 3t\big)$.
2. **Solusi khusus** (ruas kanan konstan $5$, kandidat $x_p = K$):
$$10K = 5 \implies K = \frac{1}{2}.$$
3. **Solusi total & syarat awal**: $x(t) = \frac{1}{2} + e^t(C_1\cos 3t + C_2\sin 3t)$.
- $x(0) = 1 \implies \frac{1}{2} + C_1 = 1 \implies C_1 = \frac{1}{2}$.
- $\dot{x}(0) = C_1 + 3C_2 = 1 \implies \frac{1}{2} + 3C_2 = 1 \implies C_2 = \frac{1}{6}$.
$$x(t) = \frac{1}{2} + e^t\left(\frac{1}{2}\cos 3t + \frac{1}{6}\sin 3t\right).$$`,
          'Untuk ruas kanan konstan sederhana, metode kandidat solusi jauh lebih cepat dibanding Laplace.',
          'Saat menurunkan $e^t(C_1\\cos 3t + C_2\\sin 3t)$, jangan lupa aturan perkalian sehingga $\\dot{x}(0) = C_1 + 3C_2$, bukan $3C_2$ saja.',
        ),
      ],
      finalAnswer: tex`(a) $x(t) = \frac{8}{5} + e^{-2t}\left(\frac{42}{5}\cos t + \frac{104}{5}\sin t\right)$; (b) $x(t) = \frac{1}{2} + e^t\left(\frac{1}{2}\cos 3t + \frac{1}{6}\sin 3t\right)$.`,
      takeaway: 'Cek syarat awal untuk menilai konstanta integrasi, lalu substitusikan solusi ke PDB untuk memastikan seluruh persamaan terpenuhi.',
    },
  ],

  m8: [
    {
      id: 'alpd-wf2102-uas25-q3',
      kind: 'problem',
      slug: 'wf2102-uas-2025-no-3-matriks-eksponensial-diagonalisasi',
      title: 'UAS 2025 No. 3: Matriks eksponensial dan solusi homogen',
      source: 'WF2102 Aljabar Linear dan Persamaan Diferensial · UAS 2025 No. 3',
      exam: { term: 'UAS WF2102', year: 2025, number: 3 },
      difficulty: 'menengah',
      estimatedMinutes: 18,
      tags: ['WF2102', 'sistem PDB', 'matriks eksponensial', 'diagonalisasi matriks'],
      theoryOnly: true,
      known:
        'Sistem dua PDB orde satu terkopel dengan faktor $e^{2t}(3 - 2e^{-2t}x_2)$ pada ruas kanan persamaan pertama dan kondisi awal $\\vec{x}(0) = [-1, 1]^T$.',
      assumptions: [
        'Suku variabel tersembunyi $-2x_2$ di ruas kanan dipindahkan ke matriks koefisien $A$ sebelum diagonalisasi.',
      ],
      statement: tex`Perhatikan sistem persamaan diferensial berikut (bobot 25%):
$$\dot{x}_1 - 3x_1 - 4x_2 = e^{2t}(3 - 2e^{-2t}x_2)$$
$$\dot{x}_2 - 2x_1 - 3x_2 = 2t$$
$$\vec{x} = [x_1\;\; x_2]^T,\qquad \vec{x}(0) = [-1\;\; 1]^T$$

**b.** Bentuk fungsi eksponensial $e^{At}$ dengan menggunakan teknik diagonalisasi matriks $A$.

**c.** Hitung solusi homogen persamaan diferensial di atas.`,
      given: [
        tex`$\dot{x}_1 - 3x_1 - 4x_2 = e^{2t}(3 - 2e^{-2t}x_2)$`,
        tex`$\dot{x}_2 - 2x_1 - 3x_2 = 2t$`,
        tex`$\vec{x}(0) = [-1,\; 1]^T$`,
      ],
      asked: 'Matriks eksponensial $e^{At}$ melalui diagonalisasi (b) dan solusi homogen $\\vec{x}_h(t)$ (c).',
      sourceDetails: sourceFile(
        UAS2025_ID,
        'UAS WF2102 Sem 1 20252026.pdf (19 Des 2025)',
        [1],
        tex`3\. Perhatikan sistem persamaan diferensial berikut / *Consider the following system of ODE* (25%):

$$
\begin{aligned}
\dot{x}_1-3x_1-4x_2 &= e^{2t}(3-2e^{-2t}x_2)\\
\dot{x}_2-2x_1-3x_2 &= 2t\\
\vec{x} &= [x_1\;\;x_2]^T;\quad\vec{x}(0)=[-1\;\;1]^T
\end{aligned}
$$

b. Bentuk fungsi eksponensial $e^{At}$ dengan menggunakan teknik diagonalisasi matriks A /

*Form the exponential $e^{At}$ using matrix diagonalization*

c. Hitung solusi homogen persamaan differensial di atas / *Compute the homogenous solution of the system above.*`,
        'id',
        [refs.ms2102Bab3([51, 52, 53, 54, 55])],
      ),
      sourceNotes: [
        'Berasal dari mata kuliah WF2102 Aljabar Linear dan Persamaan Diferensial (Kurikulum 2024 sampai 2026). Penomoran subsoal pada naskah cetak langsung dimulai dari huruf b dan c (tanpa huruf a).',
      ],
      steps: [
        step(
          'wf25f3-s1',
          'Sederhanakan ruas kanan dan identifikasi matriks A',
          tex`Jabarkan ruas kanan persamaan pertama:
$$e^{2t}(3 - 2e^{-2t}x_2) = 3e^{2t} - 2x_2.$$
Pindahkan semua suku $x_1, x_2$ ke ruas kanan persamaan $\dot{\vec{x}} = A\vec{x} + \vec{g}(t)$:
$$\dot{x}_1 = 3x_1 + (4 - 2)x_2 + 3e^{2t} = 3x_1 + 2x_2 + 3e^{2t}$$
$$\dot{x}_2 = 2x_1 + 3x_2 + 2t.$$
Matriks sistemnya simetris:
$$A = \begin{bmatrix}3 & 2\\ 2 & 3\end{bmatrix},\qquad \vec{g}(t) = \begin{bmatrix}3e^{2t}\\ 2t\end{bmatrix}.$$`,
          'Menyederhanakan $e^{2t}e^{-2t} = 1$ mengungkap bahwa $A$ sebenarnya matriks simetris $\\begin{bmatrix}3 & 2\\\\ 2 & 3\\end{bmatrix}$, bukan $\\begin{bmatrix}3 & 4\\\\ 2 & 3\\end{bmatrix}$.',
          'Terjebak memakai $a_{12} = 4$ tanpa mengalikan $e^{2t}$ ke dalam kurung.',
        ),
        step(
          'wf25f3-s2',
          'Diagonalisasi A dan bentuk matriks eksponensial (Jawaban b)',
          tex`Persamaan karakteristik: $(3-\lambda)^2 - 4 = \lambda^2 - 6\lambda + 5 = (\lambda - 1)(\lambda - 5) = 0 \implies \lambda_1 = 1,\; \lambda_2 = 5$.
Vektor eigen:
- $\lambda_1 = 1$: $(A - I)\mathbf{v}_1 = \begin{bmatrix}2 & 2\\ 2 & 2\end{bmatrix}\mathbf{v}_1 = \mathbf{0} \implies \mathbf{v}_1 = \begin{bmatrix}-1\\ 1\end{bmatrix}$
- $\lambda_2 = 5$: $(A - 5I)\mathbf{v}_2 = \begin{bmatrix}-2 & 2\\ 2 & -2\end{bmatrix}\mathbf{v}_2 = \mathbf{0} \implies \mathbf{v}_2 = \begin{bmatrix}1\\ 1\end{bmatrix}$.

Susun $P = \begin{bmatrix}-1 & 1\\ 1 & 1\end{bmatrix}$, $D = \begin{bmatrix}1 & 0\\ 0 & 5\end{bmatrix}$, dan $P^{-1} = \frac{1}{2}\begin{bmatrix}-1 & 1\\ 1 & 1\end{bmatrix}$. Maka:
$$e^{At} = P e^{Dt} P^{-1} = \frac{1}{2}\begin{bmatrix}-e^t & e^{5t}\\ e^t & e^{5t}\end{bmatrix}\begin{bmatrix}-1 & 1\\ 1 & 1\end{bmatrix} = \frac{1}{2}\begin{bmatrix}e^{5t} + e^t & e^{5t} - e^t\\ e^{5t} - e^t & e^{5t} + e^t\end{bmatrix}.$$`,
          'Diagonalisasi mengubah $e^{At}$ menjadi perkalian matriks $2\\times 2$ sederhana. Cek: $e^{A\\cdot 0} = I$ dan $(e^{At})\'|_{t=0} = A$.',
          'Urutan kolom $P$ dan diagonal $D$ harus konsisten.',
        ),
        step(
          'wf25f3-s3',
          'Hitung solusi homogen dengan kondisi awal (Jawaban c)',
          tex`Solusi homogen umum adalah $\vec{x}_h(t) = c_1\begin{bmatrix}-1\\ 1\end{bmatrix}e^t + c_2\begin{bmatrix}1\\ 1\end{bmatrix}e^{5t}$.
Dengan kondisi awal $\vec{x}(0) = \begin{bmatrix}-1\\ 1\end{bmatrix}$:
$$\vec{x}_h(t) = e^{At}\vec{x}(0) = \frac{1}{2}\begin{bmatrix}e^{5t} + e^t & e^{5t} - e^t\\ e^{5t} - e^t & e^{5t} + e^t\end{bmatrix}\begin{bmatrix}-1\\ 1\end{bmatrix} = \begin{bmatrix}-e^t\\ e^t\end{bmatrix}.$$`,
          'Karena $\\vec{x}(0) = [-1, 1]^T$ kebetulan tepat searah dengan vektor eigen $\\mathbf{v}_1$ untuk $\\lambda_1 = 1$, mode $e^{5t}$ lenyap sama sekali!',
          'Tetap tuliskan juga bentuk solusi homogen umum sebelum mensubstitusikan $\\vec{x}(0)$.',
        ),
      ],
      finalAnswer: tex`(b) $e^{At} = \frac{1}{2}\begin{bmatrix}e^{5t}+e^t & e^{5t}-e^t\\ e^{5t}-e^t & e^{5t}+e^t\end{bmatrix}$; (c) Solusi homogen untuk $\vec{x}(0)=[-1,1]^T$ adalah $\vec{x}_h(t) = \begin{bmatrix}-e^t\\ e^t\end{bmatrix}$ (umum: $c_1[-1,1]^T e^t + c_2[1,1]^T e^{5t}$).`,
      takeaway: 'Periksa selalu apakah ada suku variabel tersembunyi pada ruas kanan sebelum mengekstrak matriks koefisien $A$.',
    },
    {
      id: 'alpd-wf2102-uas25-q4',
      kind: 'problem',
      slug: 'wf2102-uas-2025-no-4-konversi-orde-1-matriks-fundamental-solusi-total',
      title: 'UAS 2025 No. 4: Konversi orde satu, matriks fundamental, dan solusi total',
      source: 'WF2102 Aljabar Linear dan Persamaan Diferensial · UAS 2025 No. 4',
      exam: { term: 'UAS WF2102', year: 2025, number: 4 },
      difficulty: 'lanjut',
      estimatedMinutes: 24,
      tags: ['WF2102', 'sistem PDB', 'matriks fundamental', 'variasi parameter'],
      theoryOnly: true,
      known:
        'PDB orde dua non-homogen $y\'\' + 2y\' - 15y = 2t$ dengan $y(0) = 0, y\'(0) = 1$, diselesaikan melalui konversi ke sistem PDB orde satu.',
      assumptions: [
        'Pemilihan variabel keadaan baku $x_1 = y$ dan $x_2 = y\'$.',
      ],
      statement: tex`Perhatikan persamaan diferensial berikut (bobot 25%):
$$\frac{d^2 y}{dt^2} + 2\frac{dy}{dt} - 15y = 2t,\qquad y(0) = 0,\; y'(0) = 1$$

**a.** Konversi persamaan di atas menjadi bentuk sistem persamaan diferensial biasa orde satu.

**b.** Hitung matriks fundamental sistem persamaan diferensial berdasarkan hasil dari 4a.

**c.** Hitung solusi total sistem persamaan diferensial di atas.`,
      given: [
        tex`$y'' + 2y' - 15y = 2t$`,
        tex`$y(0) = 0,\; y'(0) = 1$`,
      ],
      asked: 'Sistem PDB orde satu (a), matriks fundamental $\\Phi(t)$ (b), dan solusi total $\\vec{x}(t) = [y(t), y\'(t)]^T$ (c).',
      sourceDetails: sourceFile(
        UAS2025_ID,
        'UAS WF2102 Sem 1 20252026.pdf (19 Des 2025)',
        [1],
        tex`4\. Perhatikan persamaan diferensial berikut / *Consider the following differential equations* (25%) :

$$\dfrac{d^2y}{dt^2}+2\dfrac{dy}{dt}-15y=2t,\quad y(0)=0,\quad y'(0)=1$$

a. Konversi persamaan di atas menjadi bentuk sistem persamaan diferensial biasa orde satu / *Convert the equation above into the form of a first-order system of ordinary differential equations*

b. Hitung matriks fundamental sistem persamaan diferensial berdasarkan hasil dari 4a/

*Compute the fundamental matrix of the system based on the result from 4a.*

c. Hitung solusi total sistem persamaan differensial di atas / *Compute the total solution of the system above.*`,
        'id',
        [refs.ms2102Bab3([51, 52, 53]), refs.ms2102Bab6([31])],
      ),
      sourceNotes: [
        'Berasal dari mata kuliah WF2102 Aljabar Linear dan Persamaan Diferensial (Kurikulum 2024 sampai 2026).',
      ],
      steps: [
        step(
          'wf25f4-s1',
          'Konversi PDB orde dua ke sistem orde satu (Jawaban a)',
          tex`Definisikan variabel keadaan $x_1 = y$ dan $x_2 = \dot{y}$. Maka $\dot{x}_1 = x_2$ dan $\dot{x}_2 = 15x_1 - 2x_2 + 2t$:
$$\begin{bmatrix}\dot{x}_1\\ \dot{x}_2\end{bmatrix} = \begin{bmatrix}0 & 1\\ 15 & -2\end{bmatrix}\begin{bmatrix}x_1\\ x_2\end{bmatrix} + \begin{bmatrix}0\\ 2t\end{bmatrix},\qquad \vec{x}(0) = \begin{bmatrix}0\\ 1\end{bmatrix}.$$`,
          'Setiap PDB orde dua linier ekuivalen dengan sistem dua PDB orde satu dalam bentuk ruang keadaan $\\dot{\\vec{x}} = A\\vec{x} + \\vec{g}(t)$.',
          'Lupa membalik tanda $+2y\' - 15y$ saat memindahkan ke ruas kanan.',
        ),
        step(
          'wf25f4-s2',
          'Hitung pasangan eigen dan matriks fundamental (Jawaban b)',
          tex`Persamaan karakteristik $A$: $\det(A - \lambda I) = \lambda^2 + 2\lambda - 15 = (\lambda - 3)(\lambda + 5) = 0 \implies \lambda_1 = -5,\; \lambda_2 = 3$.
Vektor eigen:
- $\lambda_1 = -5$: $\mathbf{v}_1 = \begin{bmatrix}-1\\ 5\end{bmatrix}$
- $\lambda_2 = 3$: $\mathbf{v}_2 = \begin{bmatrix}1\\ 3\end{bmatrix}$.

Matriks fundamental $\Phi(t)$ dan versi ternormalisasinya $e^{At} = \Phi(t)\Phi^{-1}(0)$:
$$\Phi(t) = \begin{bmatrix}-e^{-5t} & e^{3t}\\ 5e^{-5t} & 3e^{3t}\end{bmatrix},\qquad e^{At} = \frac{1}{8}\begin{bmatrix}5e^{3t} + 3e^{-5t} & e^{3t} - e^{-5t}\\ 15e^{3t} - 15e^{-5t} & 3e^{3t} + 5e^{-5t}\end{bmatrix}.$$`,
          'Kolom-kolom $\\Phi(t)$ adalah dua solusi vektor homogen yang bebas linier, dengan $\\det(\\Phi(0)) = -8 \\neq 0$.',
          'Bila memakai $\\Phi(t)$ langsung pada kondisi awal, selalu gunakan $\\Phi^{-1}(0)$.',
        ),
        step(
          'wf25f4-s3',
          'Hitung solusi total dengan variasi parameter matriks (Jawaban c)',
          tex`Hitung $\Phi^{-1}(t) = \frac{1}{-8e^{-2t}}\begin{bmatrix}3e^{3t} & -e^{3t}\\ -5e^{-5t} & -e^{-5t}\end{bmatrix} = \frac{1}{8}\begin{bmatrix}-3e^{5t} & e^{5t}\\ 5e^{-3t} & e^{-3t}\end{bmatrix}$.
Kalikan dengan $\vec{g}(t) = [0,\; 2t]^T$ lalu integralkan dari $0$ ke $t$:
$$\vec{u}(t) = \int_0^t \Phi^{-1}(\tau)\vec{g}(\tau)\,d\tau = \frac{1}{4}\begin{bmatrix}\int_0^t \tau e^{5\tau}\,d\tau\\ \int_0^t \tau e^{-3\tau}\,d\tau\end{bmatrix} = \frac{1}{4}\begin{bmatrix}\frac{5t-1}{25}e^{5t} + \frac{1}{25}\\ -\frac{3t+1}{9}e^{-3t} + \frac{1}{9}\end{bmatrix}.$$
Solusi total $\vec{x}(t) = e^{At}\vec{x}(0) + \Phi(t)\vec{u}(t)$ menghasilkan:
$$x_1(t) = y(t) = -\frac{2}{15}t - \frac{4}{225} + \frac{11}{72}e^{3t} - \frac{27}{200}e^{-5t}$$
$$x_2(t) = y'(t) = -\frac{2}{15} + \frac{11}{24}e^{3t} + \frac{27}{40}e^{-5t}.$$
Cek syarat awal: $y(0) = -\frac{32 + 243 - 275}{1800} = 0$, $y'(0) = \frac{-16 + 55 + 81}{120} = \frac{120}{120} = 1$.`,
          'Integrasi batas bawah $0$ langsung membuat $\\Phi(t)\\vec{u}(t)$ bernilai nol pada $t=0$, sehingga solusi total langsung merupakan jumlah $e^{At}\\vec{x}(0)$ dan integral khusus tersebut.',
          'Samakan penyebut secara cermat ($\\text{KPK}(225, 72, 200) = 1800$) lalu cek $x_1(0) = 0$ dan $x_2(0) = 1$.',
        ),
      ],
      finalAnswer: tex`(a) $\dot{\vec{x}} = \begin{bmatrix}0 & 1\\ 15 & -2\end{bmatrix}\vec{x} + \begin{bmatrix}0\\ 2t\end{bmatrix}$; (b) $\Phi(t) = \begin{bmatrix}-e^{-5t} & e^{3t}\\ 5e^{-5t} & 3e^{3t}\end{bmatrix}$; (c) $y(t) = -\frac{2}{15}t - \frac{4}{225} + \frac{11}{72}e^{3t} - \frac{27}{200}e^{-5t}$ dan $y'(t) = -\frac{2}{15} + \frac{11}{24}e^{3t} + \frac{27}{40}e^{-5t}$.`,
      takeaway: 'Cek $x_2=\\dot{x}_1$, kedua persamaan sistem, dan syarat awal. Ketiganya harus sesuai agar solusi sistem benar.',
    },
  ],
};
