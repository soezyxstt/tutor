import type { PracticeItem } from '@tutor/core';
import { mcq, tex } from './helpers';

export const practices: Record<'m1' | 'm2' | 'm3' | 'm4' | 'm5' | 'm6' | 'm7' | 'm8', PracticeItem> = {
  m1: {
    id: 'alpd-m1-practice',
    kind: 'practice',
    slug: 'latihan-ruang-linier-dan-transformasi',
    title: 'Latihan 3 tingkat: ruang linier, basis, dan transformasi linier',
    difficulty: 'dasar',
    estimatedMinutes: 15,
    tags: ['ruang linier', 'kebebasan linier', 'basis', 'transformasi linier'],
    intro: 'Uji ketajamanmu memeriksa kebebasan linier, menemukan kesalahan penentuan basis, dan menyusun matriks transformasi linier.',
    questions: [
      mcq(
        'alpd-m1-p1',
        'Diketahui empat vektor tak nol berada di $\\mathbb{R}^3$. Tanpa menghitung entri angkanya, pernyataan mana yang pasti benar?',
        [
          {
            id: 'a',
            label: 'Keempat vektor pasti bergantung linier.',
            feedback: 'Tepat. Di $\\mathbb{R}^3$ maksimal hanya ada 3 vektor yang bebas linier.',
          },
          {
            id: 'b',
            label: 'Keempat vektor pasti merentang seluruh $\\mathbb{R}^3$.',
            feedback: 'Belum tentu; keempatnya bisa saja terletak pada satu bidang atau satu garis yang sama.',
            misconceptionTag: 'four-vectors-always-span',
          },
          {
            id: 'c',
            label: 'Salah satu vektor pasti merupakan vektor nol.',
            feedback: 'Bergantung linier tidak mewajibkan adanya vektor nol.',
            misconceptionTag: 'dependent-requires-zero',
          },
        ],
        'a',
        'Jumlah vektor $k = 4$ melebihi dimensi ruang $n = 3$, sehingga sistem homogen $V\\mathbf{c}=\\mathbf{0}$ pasti memiliki variabel bebas.',
      ),
      mcq(
        'alpd-m1-p2',
        'Transformasi linier $T:\\mathbb{R}^2\\to\\mathbb{R}^2$ memetakan $\\mathbf{e}_1=(1,0)^T$ ke $(2,5)^T$ dan $\\mathbf{e}_2=(0,1)^T$ ke $(-1,3)^T$. Berapakah $T(1, -2)^T$?',
        [
          {
            id: 'a',
            label: '$(4, -1)^T$',
            feedback: 'Tepat. $T(1,-2)^T = 1(2,5)^T - 2(-1,3)^T = (4, -1)^T$.',
          },
          {
            id: 'b',
            label: '$(0, 11)^T$',
            feedback: 'Tanda minus pada komponen kedua terlewat saat mengombinasikan kolom matriks.',
            misconceptionTag: 'sign-combination-error',
          },
          {
            id: 'c',
            label: '$(-8, 7)^T$',
            feedback: 'Baris dan kolom matriks representasi tertukar.',
            misconceptionTag: 'transposed-transformation-matrix',
          },
        ],
        'a',
        'Matriks representasi adalah $A = \\begin{bmatrix}2 & -1\\\\ 5 & 3\\end{bmatrix}$, sehingga $A\\begin{bmatrix}1\\\\ -2\\end{bmatrix} = \\begin{bmatrix}4\\\\ -1\\end{bmatrix}$.',
      ),
    ],
    guidedTasks: [
      {
        id: 'alpd-m1-g1',
        mode: 'spot-the-error',
        title: 'Temukan kekeliruan saat memilih basis dari matriks RREF',
        prompt: 'Periksa langkah seorang mahasiswa yang menentukan basis himpunan kolom matriks $V = [\\mathbf{v}_1\\;\\mathbf{v}_2\\;\\mathbf{v}_3]$ berikut.',
        workSample: tex`Setelah OBE pada $V = \begin{bmatrix}6 & 1 & 5\\ -2 & 0 & -1\\ 4 & -2 & -2\end{bmatrix}$, diperoleh bentuk RREF:
$$R = \begin{bmatrix}1 & 0 & 1/2\\ 0 & 1 & 2\\ 0 & 0 & 0\end{bmatrix}.$$
Mahasiswa menyimpulkan: *"Karena pivot berada pada kolom 1 dan 2, maka basis ruang kolom $V$ adalah dua kolom pertama matriks $R$, yaitu $(1,0,0)^T$ dan $(0,1,0)^T$."*`,
        question: mcq(
          'alpd-m1-g1-q',
          'Apa yang salah pada kesimpulan mahasiswa tersebut?',
          [
            {
              id: 'a',
              label: 'OBE mengubah ruang kolom, sehingga basis harus diambil dari kolom pivot matriks **asli** $V$, bukan dari $R$.',
              feedback: 'Tepat. Kolom 1 dan 2 pada $V$: yaitu $(6,-2,4)^T$ dan $(1,0,-2)^T$: adalah basis ruang kolom, bukan $(1,0,0)^T$ dan $(0,1,0)^T$.',
            },
            {
              id: 'b',
              label: 'Seharusnya mahasiswa mengambil kolom 3 pada $R$ karena memuat angka pecahan.',
              feedback: 'Kolom 3 adalah kolom non-pivot sehingga bergantung linier pada kolom 1 dan 2.',
              misconceptionTag: 'non-pivot-as-basis',
            },
          ],
          'a',
          'Operasi baris mempertahankan hubungan ketergantungan antarkolom, tetapi mengubah ruang kolom itu sendiri. Selalu ambil vektor asli di kolom pivot.',
        ),
      },
    ],
    essayTasks: [
      {
        id: 'alpd-m1-e1',
        title: 'Uji kebebasan linier dan tentukan basis ruang rentangan',
        prompt: tex`Diberikan himpunan vektor $S = \{(2, -1, 3), (4, -2, 6), (1, 1, 0)\}$ di $\mathbb{R}^3$. Buktikan apakah $S$ bebas linier atau bergantung linier, lalu tentukan satu basis beserta dimensi subruang yang direntang oleh $S$.`,
        sections: ['Susunan Matriks', 'Reduksi Baris (OBE)', 'Kesimpulan Kebebasan', 'Basis & Dimensi'],
        hints: [
          'Susun ketiga vektor sebagai kolom matriks $3\\times 3$ lalu cari rank-nya dengan OBE.',
          'Amati langsung hubungan antara vektor pertama dan kedua sebelum atau saat eliminasi baris.',
          'Tentukan jumlah kolom pivot untuk dimensi, lalu ambil vektor-vektor asli pada kolom pivot sebagai basis.',
        ],
        rubric: [
          {
            id: 'r1',
            label: 'Penyusunan sistem homogen / matriks',
            weight: 25,
            fullCredit: 'Menulis kombinasi linier $c_1\\mathbf{v}_1 + c_2\\mathbf{v}_2 + c_3\\mathbf{v}_3 = \\mathbf{0}$ atau matriks kolom dengan benar.',
          },
          {
            id: 'r2',
            label: 'Bukti rank atau kebebasan basis',
            weight: 35,
            fullCredit: 'Menunjukkan rank 2 melalui OBE, atau membuktikan dua vektor yang dipilih bebas linier dan merentang semua vektor semula.',
          },
          {
            id: 'r3',
            label: 'Kesimpulan kebebasan, basis, dan dimensi',
            weight: 40,
            fullCredit: 'Menyatakan $S$ bergantung linier ($\\mathbf{v}_2 = 2\\mathbf{v}_1$), dimensi = 2, dan basis $\\{(2,-1,3), (1,1,0)\\}$ atau basis lain yang merentang subruang yang sama.',
            commonPartialError: 'Mengambil kolom matriks eselon akhir sebagai basis ruang kolom.',
          },
        ],
        verifiedOutline: tex`1. Susun $V = \begin{bmatrix}2 & 4 & 1\\ -1 & -2 & 1\\ 3 & 6 & 0\end{bmatrix}$. Terlihat $\mathbf{v}_2 = 2\mathbf{v}_1$.
2. OBE menghasilkan dua kolom pivot (kolom 1 dan kolom 3) sehingga $\operatorname{rank}(V) = 2 < 3$.
3. Kesimpulan: $S$ **bergantung linier**, $\dim(\operatorname{span}(S)) = 2$, dan satu basis valid adalah $\{(2, -1, 3), (1, 1, 0)\}$.`,
      },
    ],
  },

  m2: {
    id: 'alpd-m2-practice',
    kind: 'practice',
    slug: 'latihan-sistem-persamaan-linier',
    title: 'Latihan 3 tingkat: OBE, invers, Cramer, dan dekomposisi LU',
    difficulty: 'menengah',
    estimatedMinutes: 18,
    tags: ['SPL', 'OBE', 'dekomposisi LU', 'Cramer', 'invers'],
    intro: 'Latih ketelitian menata matriks koefisien, melakukan faktorisasi LU, dan memilih metode SPL paling efektif.',
    questions: [
      mcq(
        'alpd-m2-p1',
        'Suatu SPL berbentuk $2x_1 - 3x_2 = 5 - x_1$ dan $x_1 + 4x_2 = 2 + 2x_2$. Berapakah matriks koefisien $A$ pada bentuk baku $A\\mathbf{x} = \\mathbf{b}$?',
        [
          {
            id: 'a',
            label: '$\\begin{bmatrix}3 & -3\\\\ 1 & 2\\end{bmatrix}$',
            feedback: 'Tepat. Setelah memindahkan $-x_1$ dan $2x_2$ ke ruas kiri, diperoleh $3x_1 - 3x_2 = 5$ dan $x_1 + 2x_2 = 2$.',
          },
          {
            id: 'b',
            label: '$\\begin{bmatrix}2 & -3\\\\ 1 & 4\\end{bmatrix}$',
            feedback: 'Variabel di ruas kanan belum dipindahkan ke ruas kiri.',
            misconceptionTag: 'unmoved-rhs-variables',
          },
          {
            id: 'c',
            label: '$\\begin{bmatrix}1 & -3\\\\ 1 & 6\\end{bmatrix}$',
            feedback: 'Tanda saat memindah ruas keliru ($+x_1$ justru dikurangkan, $-2x_2$ justru ditambahkan).',
            misconceptionTag: 'move-term-sign-error',
          },
        ],
        'a',
        'Pindahkan seluruh suku bervariabel ke ruas kiri: $(2+1)x_1 - 3x_2 = 5$ dan $x_1 + (4-2)x_2 = 2$.',
      ),
      mcq(
        'alpd-m2-p2',
        'Dalam dekomposisi $A = LU$, langkah apa yang dikerjakan terlebih dahulu setelah $L$ dan $U$ diperoleh?',
        [
          {
            id: 'a',
            label: 'Substitusi maju pada $L\\mathbf{y} = \\mathbf{b}$, lalu substitusi mundur pada $U\\mathbf{x} = \\mathbf{y}$.',
            feedback: 'Tepat. Karena $LU\\mathbf{x} = \\mathbf{b}$, definisikan $\\mathbf{y} = U\\mathbf{x}$ sehingga $L\\mathbf{y} = \\mathbf{b}$.',
          },
          {
            id: 'b',
            label: 'Substitusi mundur pada $U\\mathbf{y} = \\mathbf{b}$, lalu substitusi maju pada $L\\mathbf{x} = \\mathbf{y}$.',
            feedback: 'Urutan perkalian matriks terbalik ($LU\\mathbf{x} \\neq UL\\mathbf{x}$).',
            misconceptionTag: 'reversed-lu-order',
          },
        ],
        'a',
        'Dari $L(U\\mathbf{x}) = \\mathbf{b}$, selesaikan $L\\mathbf{y} = \\mathbf{b}$ secara maju terlebih dahulu, lalu $U\\mathbf{x} = \\mathbf{y}$ secara mundur.',
      ),
    ],
    guidedTasks: [
      {
        id: 'alpd-m2-g1',
        mode: 'complete-the-bridge',
        title: 'Lengkapi jembatan dekomposisi LU dari hasil OBE',
        prompt: 'Diketahui $A = \\begin{bmatrix}4 & -6 & 2\\\\ 2 & -4 & 4\\\\ 1 & 2 & -5\\end{bmatrix}$ direduksi dengan $R_2 \\leftarrow R_2 - \\frac{1}{2}R_1$, $R_3 \\leftarrow R_3 - \\frac{1}{4}R_1$, lalu $R_3 \\leftarrow R_3 + \\frac{7}{2}R_2$ hingga menghasilkan $U = \\begin{bmatrix}4 & -6 & 2\\\\ 0 & -1 & 3\\\\ 0 & 0 & 5\\end{bmatrix}$.',
        workSample: tex`$$L = \begin{bmatrix}1 & 0 & 0\\ \frac{1}{2} & 1 & 0\\ \frac{1}{4} & \boxed{?} & 1\end{bmatrix}$$`,
        question: mcq(
          'alpd-m2-g1-q',
          'Nilai manakah yang tepat untuk mengisi kotak $\\ell_{32}$ pada matriks $L$?',
          [
            {
              id: 'a',
              label: '$-\\frac{7}{2}$',
              feedback: 'Tepat. Operasi $R_3 \\leftarrow R_3 + \\frac{7}{2}R_2$ setara dengan $R_3 - (-\\frac{7}{2})R_2$, sehingga $\\ell_{32} = -\\frac{7}{2}$.',
            },
            {
              id: 'b',
              label: '$+\\frac{7}{2}$',
              feedback: 'Jika $+\\frac{7}{2}$ dimasukkan, entri $(3,2)$ dari $LU$ akan menjadi $\\frac{1}{4}(-6) + \\frac{7}{2}(-1) = -5 \\neq 2$.',
              misconceptionTag: 'lu-sign-confusion',
            },
          ],
          'a',
          'Cek perkalian baris 3 matriks $L$ dengan kolom 2 matriks $U$: $\\frac{1}{4}(-6) + (-\\frac{7}{2})(-1) + 1(0) = -1{,}5 + 3{,}5 = 2 = a_{32}$.',
        ),
      },
    ],
    essayTasks: [
      {
        id: 'alpd-m2-e1',
        title: 'Selesaikan SPL $3\\times 3$ dengan Dekomposisi LU Doolittle',
        prompt: tex`Gunakan dekomposisi LU (Doolittle) untuk menyelesaikan $2x_1 + x_2 + x_3 = 5$, $4x_1 + 3x_2 + 3x_3 = 13$, dan $-2x_1 + x_2 + 2x_3 = 4$. Verifikasi hasil dengan substitusi balik.`,
        sections: ['Matriks A dan b', 'Faktorisasi A = LU', 'Substitusi Maju Ly = b', 'Substitusi Mundur Ux = y & Cek'],
        hints: [
          'Lakukan eliminasi maju pada kolom 1 ($\\ell_{21}=2, \\ell_{31}=-1$) lalu kolom 2 ($\\ell_{32}=2$).',
          'Pastikan $L U = A$ sebelum melanjutkan ke substitusi maju $L\\mathbf{y} = \\mathbf{b}$.',
          'Selesaikan $U\\mathbf{x} = \\mathbf{y}$ dari baris terbawah ($x_3$) ke atas ($x_1$).',
        ],
        rubric: [
          { id: 'r1', label: 'Faktorisasi L dan U benar', weight: 40, fullCredit: 'Diperoleh $L$ dan $U$ yang memenuhi $LU = A$.' },
          { id: 'r2', label: 'Substitusi maju $L\\mathbf{y}=\\mathbf{b}$', weight: 25, fullCredit: 'Menemukan $\\mathbf{y} = (5, 3, 3)^T$ dengan benar.' },
          { id: 'r3', label: 'Substitusi mundur dan verifikasi', weight: 35, fullCredit: 'Menemukan $x_3=3, x_2=0, x_1=1$ dan mengecek ketiga persamaan awal.' },
        ],
        verifiedOutline: tex`$L = \begin{bmatrix}1 & 0 & 0\\ 2 & 1 & 0\\ -1 & 2 & 1\end{bmatrix}$, $U = \begin{bmatrix}2 & 1 & 1\\ 0 & 1 & 1\\ 0 & 0 & 1\end{bmatrix}$. Dari $L\mathbf{y}=\mathbf{b}$ didapat $y_1=5, y_2=3, y_3=3$. Dari $U\mathbf{x}=\mathbf{y}$ didapat $x_3=3, x_2=0, x_1=1$. (Cek: $2(1)+0+3=5$, $4+0+9=13$, $-2+0+6=4$.)`,
      },
    ],
  },

  m3: {
    id: 'alpd-m3-practice',
    kind: 'practice',
    slug: 'latihan-fungsi-determinan',
    title: 'Latihan 3 tingkat: determinan, sifat operasi baris, dan singularitas',
    difficulty: 'dasar',
    estimatedMinutes: 14,
    tags: ['determinan', 'kofaktor', 'sifat determinan'],
    intro: 'Asah intuisi sifat determinan agar perhitungan cepat dan bebas kesalahan tanda.',
    questions: [
      mcq(
        'alpd-m3-p1',
        'Jika matriks $A$ berukuran $3\\times 3$ memiliki $\\det(A) = 4$, berapakah $\\det(2A)$?',
        [
          {
            id: 'a',
            label: '$32$',
            feedback: 'Tepat. Setiap satu dari 3 baris dikalikan $2$, sehingga $\\det(2A) = 2^3 \\det(A) = 8 \\times 4 = 32$.',
          },
          {
            id: 'b',
            label: '$8$',
            feedback: 'Keliru menggunakan $2\\det(A)$ alih-alih $2^n\\det(A)$.',
            misconceptionTag: 'linear-scaling-det',
          },
          {
            id: 'c',
            label: '$16$',
            feedback: 'Pangkat skalar mengikuti ukuran matriks $n = 3$, bukan $2$.',
            misconceptionTag: 'wrong-dimension-power',
          },
        ],
        'a',
        'Untuk matriks $n\\times n$, $\\det(kA) = k^n \\det(A)$. Dengan $n = 3$ dan $k = 2$, $\\det(2A) = 8(4) = 32$.',
      ),
      mcq(
        'alpd-m3-p2',
        'Nilai real parameter $s$ manakah yang membuat matriks $M(s) = \\begin{bmatrix}s+2 & 2s\\\\ s^2-4 & -6\\end{bmatrix}$ singular?',
        [
          {
            id: 'a',
            label: '$s = -2$ (satu-satunya akar real)',
            feedback: 'Tepat. $\\det(M) = -2(s+2)(s^2-2s+3)$, dan faktor kuadrat $s^2-2s+3$ berdiskriminan $-8 < 0$ (tidak punya akar real).',
          },
          {
            id: 'b',
            label: '$s = 2$ dan $s = -2$',
            feedback: 'Pada $s = 2$, $M(2) = \\begin{bmatrix}4 & 4\\\\ 0 & -6\\end{bmatrix}$ memiliki determinan $-24 \\neq 0$.',
            misconceptionTag: 'zero-entry-as-singular',
          },
        ],
        'a',
        'Faktorkan $\\det(M) = -6(s+2) - 2s(s-2)(s+2) = -2(s+2)(s^2 - 2s + 3) = 0$.',
      ),
    ],
    guidedTasks: [
      {
        id: 'alpd-m3-g1',
        mode: 'spot-the-error',
        title: 'Audit kesalahan tanda pada ekspansi kofaktor',
        prompt: 'Periksa ekspansi kofaktor terhadap baris kedua pada matriks $A = \\begin{bmatrix}1 & 2 & 3\\\\ 0 & 4 & 0\\\\ 5 & 1 & 2\\end{bmatrix}$.',
        workSample: tex`Mahasiswa memilih baris 2 (karena ada dua nol) lalu menulis:
$$\det(A) = -4 \cdot \det\begin{bmatrix}1 & 3\\ 5 & 2\end{bmatrix} = -4(2 - 15) = +52.$$`,
        question: mcq(
          'alpd-m3-g1-q',
          'Apakah langkah mahasiswa tersebut benar?',
          [
            {
              id: 'a',
              label: 'Salah pada tanda kofaktor: posisi $(2,2)$ memiliki tanda $(-1)^{2+2} = +1$, sehingga $\\det(A) = -52$.',
              feedback: 'Tepat. Entri diagonal $(2,2)$ selalu bertanda positif dalam pola kofaktor.',
            },
            {
              id: 'b',
              label: 'Benar, karena baris 2 selalu dimulai dengan tanda negatif.',
              feedback: 'Baris 2 memang dimulai dengan negatif di $(2,1)$, tetapi berganti menjadi positif di $(2,2)$.',
              misconceptionTag: 'row-constant-sign',
            },
          ],
          'a',
          'Pola tanda baris 2 adalah $(-, +, -)$, sehingga kofaktor $C_{22} = +M_{22} = +(2-15) = -13$ dan $\\det(A) = 4(-13) = -52$.',
        ),
      },
    ],
    essayTasks: [
      {
        id: 'alpd-m3-e1',
        title: 'Bandingkan determinan lewat OBE dan ekspansi kofaktor',
        prompt: tex`Hitung determinan $A = \begin{bmatrix}2 & -1 & 0\\ 4 & 1 & 3\\ -2 & 5 & 1\end{bmatrix}$ dengan dua cara: (a) reduksi baris ke matriks segitiga atas, dan (b) ekspansi kofaktor pada baris pertama.`,
        sections: ['Reduksi Baris (OBE)', 'Determinan dari Diagonal U', 'Ekspansi Kofaktor', 'Rekonsiliasi Hasil'],
        hints: [
          'Gunakan $R_2 \\leftarrow R_2 - 2R_1$ dan $R_3 \\leftarrow R_3 + R_1$ (keduanya tidak mengubah determinan).',
          'Hilangkan entri $(3,2)$ dengan $R_3 \\leftarrow R_3 - \\frac{4}{3}R_2$.',
          'Pastikan hasil kali diagonal $U$ persis sama dengan hasil ekspansi kofaktor baris 1.',
        ],
        rubric: [
          { id: 'r1', label: 'Langkah OBE dan pelacakan sifat', weight: 45, fullCredit: 'Mereduksi ke $U$ tanpa salah hitung dan mencatat tidak ada perubahan tanda/skala.' },
          { id: 'r2', label: 'Ekspansi kofaktor baris 1', weight: 40, fullCredit: 'Menghitung $2(1-15) - (-1)(4+6) = -28 + 10 = -18$.' },
          { id: 'r3', label: 'Verifikasi konsistensi kedua metode', weight: 15, fullCredit: 'Menunjukkan kedua metode menghasilkan $-18$.' },
        ],
        verifiedOutline: tex`OBE: $R_2-2R_1 \to [0, 3, 3]$, $R_3+R_1 \to [0, 4, 1]$, lalu $R_3 - \frac{4}{3}R_2 \to [0, 0, -3]$. $\det(A) = 2 \cdot 3 \cdot (-3) = -18$. Kofaktor: $2(1 - 15) + 1(4 - (-6)) = -28 + 10 = -18$.`,
      },
    ],
  },

  m4: {
    id: 'alpd-m4-practice',
    kind: 'practice',
    slug: 'latihan-masalah-eigen',
    title: 'Latihan 3 tingkat: nilai eigen, vektor eigen, dan cek invarian',
    difficulty: 'menengah',
    estimatedMinutes: 16,
    tags: ['nilai eigen', 'vektor eigen', 'persamaan karakteristik'],
    intro: 'Latih ketepatan membentuk persamaan karakteristik, mencari basis ruang eigen, dan memverifikasi hasil dengan trace dan determinan.',
    questions: [
      mcq(
        'alpd-m4-p1',
        'Matriks $A = \\begin{bmatrix}0 & 1\\\\ 15 & -2\\end{bmatrix}$ memiliki nilai eigen $\\lambda_1 = 3$ dan $\\lambda_2 = -5$. Manakah vektor eigen untuk $\\lambda_1 = 3$?',
        [
          {
            id: 'a',
            label: '$[1,\\; 3]^T$',
            feedback: 'Tepat. $A[1,3]^T = [3, 9]^T = 3[1,3]^T$.',
          },
          {
            id: 'b',
            label: '$[3,\\; 1]^T$',
            feedback: '$A[3,1]^T = [1, 43]^T$, bukan kelipatan $[3,1]^T$.',
            misconceptionTag: 'swapped-eigenvector-components',
          },
          {
            id: 'c',
            label: '$[-1,\\; 5]^T$',
            feedback: 'Vektor ini adalah vektor eigen untuk $\\lambda_2 = -5$, bukan $\\lambda_1 = 3$.',
            misconceptionTag: 'matched-wrong-eigenvalue',
          },
        ],
        'a',
        'Dari $(A - 3I)\\mathbf{v} = \\begin{bmatrix}-3 & 1\\\\ 15 & -5\\end{bmatrix}\\mathbf{v} = \\mathbf{0}$, diperoleh $v_2 = 3v_1$, sehingga $\\mathbf{v}_1 = [1, 3]^T$.',
      ),
      mcq(
        'alpd-m4-p2',
        'Jika $\\lambda = 0$ adalah salah satu nilai eigen matriks $A$, sifat apa yang pasti dimiliki $A$?',
        [
          {
            id: 'a',
            label: '$A$ singular ($\\det(A) = 0$) dan tidak memiliki invers.',
            feedback: 'Tepat. $\\det(A) = \\prod \\lambda_i = 0$.',
          },
          {
            id: 'b',
            label: '$A$ pasti matriks nol.',
            feedback: 'Matriks tak nol seperti $\\begin{bmatrix}1 & 1\\\\ 1 & 1\\end{bmatrix}$ memiliki nilai eigen $2$ dan $0$.',
            misconceptionTag: 'zero-eigenvalue-means-zero-matrix',
          },
        ],
        'a',
        'Karena $\\det(A)$ sama dengan hasil kali seluruh nilai eigen, adanya $\\lambda = 0$ langsung memastikan $\\det(A) = 0$.',
      ),
    ],
    guidedTasks: [
      {
        id: 'alpd-m4-g1',
        mode: 'spot-the-error',
        title: 'Cek kesalahan pada perhitungan vektor eigen',
        prompt: 'Seorang siswa menghitung nilai eigen dan vektor eigen $A = \\begin{bmatrix}4 & 2\\\\ 1 & 3\\end{bmatrix}$.',
        workSample: tex`Persamaan karakteristik: $(4-\lambda)(3-\lambda) - 2 = \lambda^2 - 7\lambda + 10 = (\lambda - 5)(\lambda - 2) = 0$.
Untuk $\lambda = 5$: $(A - 5I)\mathbf{v} = \begin{bmatrix}-1 & 2\\ 1 & -2\end{bmatrix}\begin{bmatrix}v_1\\ v_2\end{bmatrix} = \mathbf{0} \implies -v_1 + 2v_2 = 0 \implies \mathbf{v} = \begin{bmatrix}1\\ 2\end{bmatrix}$.`,
        question: mcq(
          'alpd-m4-g1-q',
          'Kesalahan apa yang terjadi pada baris terakhir?',
          [
            {
              id: 'a',
              label: 'Dari $-v_1 + 2v_2 = 0$ diperoleh $v_1 = 2v_2$, sehingga $\\mathbf{v} = [2, 1]^T$, bukan $[1, 2]^T$.',
              feedback: 'Tepat. Selalu uji balik $A\\mathbf{v} = \\lambda\\mathbf{v}$: $A[2,1]^T = [10,5]^T = 5[2,1]^T$.',
            },
            {
              id: 'b',
              label: 'Persamaan karakteristiknya salah; seharusnya $\\lambda^2 + 7\\lambda + 10 = 0$.',
              feedback: 'Persamaan karakteristiknya sudah benar ($\\operatorname{tr}(A) = 7$, $\\det(A) = 10$).',
              misconceptionTag: 'wrong-trace-sign',
            },
          ],
          'a',
          'Menukar rasio komponen adalah kesalahan paling sering; uji balik $A\\mathbf{v} = \\lambda\\mathbf{v}$ langsung menunjukkan salah rasio komponen.',
        ),
      },
    ],
    essayTasks: [
      {
        id: 'alpd-m4-e1',
        title: 'Tentukan nilai eigen dan vektor eigen matriks simetris $3\\times 3$',
        prompt: tex`Hitung seluruh nilai eigen dan vektor eigen dari $A = \begin{bmatrix}2 & 1 & 0\\ 1 & 2 & 0\\ 0 & 0 & 5\end{bmatrix}$, lalu buktikan bahwa ketiga vektor eigen saling ortogonal.`,
        sections: ['Persamaan Karakteristik', 'Nilai Eigen & Cek Trace/Det', 'Vektor Eigen', 'Uji Ortogonalitas'],
        hints: [
          'Manfaatkan struktur blok diagonal matriks $A$ saat menghitung $\\det(A - \\lambda I)$.',
          'Cek bahwa jumlah ketiga nilai eigen sama dengan $2+2+5 = 9$.',
          'Hitung hasil kali titik $\\mathbf{v}_i^T \\mathbf{v}_j$ untuk ketiga pasangan vektor eigen.',
        ],
        rubric: [
          { id: 'r1', label: 'Persamaan karakteristik dan nilai eigen', weight: 35, fullCredit: 'Menemukan $\\lambda_1 = 1, \\lambda_2 = 3, \\lambda_3 = 5$ dan mengecek trace/det.' },
          { id: 'r2', label: 'Penentuan tiga vektor eigen', weight: 40, fullCredit: 'Memperoleh $(-1,1,0)^T$, $(1,1,0)^T$, dan $(0,0,1)^T$, atau kelipatan tak nol yang sesuai dengan tiap nilai eigen.' },
          { id: 'r3', label: 'Bukti ortogonalitas berpasangan', weight: 25, fullCredit: 'Menunjukkan semua $\\mathbf{v}_i^T \\mathbf{v}_j = 0$ untuk $i \\neq j$.' },
        ],
        verifiedOutline: tex`$\det(A-\lambda I) = (5-\lambda)[(2-\lambda)^2 - 1] = (5-\lambda)(1-\lambda)(3-\lambda) = 0 \implies \lambda \in \{1, 3, 5\}$. Vektor eigen: $\mathbf{v}_1=(-1,1,0)^T$, $\mathbf{v}_2=(1,1,0)^T$, $\mathbf{v}_3=(0,0,1)^T$. Semua hasil kali titik berpasangan sama dengan $0$.`,
      },
    ],
  },

  m5: {
    id: 'alpd-m5-practice',
    kind: 'practice',
    slug: 'latihan-diagonalisasi-matriks',
    title: 'Latihan 3 tingkat: diagonalisasi dan eksponensial matriks',
    difficulty: 'menengah',
    estimatedMinutes: 16,
    tags: ['diagonalisasi', 'matriks ortogonal', 'matriks eksponensial'],
    intro: 'Pastikan kamu mahir menyusun $P$, $D$, dan $P^{-1}$ serta menggunakannya untuk $A^k$ dan $e^{At}$.',
    questions: [
      mcq(
        'alpd-m5-p1',
        'Manakah matriks berikut yang **tidak** dapat didiagonalisasi atas $\\mathbb{R}$?',
        [
          {
            id: 'a',
            label: '$\\begin{bmatrix}2 & 1\\\\ 0 & 2\\end{bmatrix}$',
            feedback: 'Tepat. Nilai eigen kembar $\\lambda = 2$ hanya memiliki satu vektor eigen bebas linier $(1,0)^T$.',
          },
          {
            id: 'b',
            label: '$\\begin{bmatrix}2 & 0\\\\ 0 & 2\\end{bmatrix}$',
            feedback: 'Matriks ini sudah berbentuk diagonal (punya dua vektor eigen bebas linier).',
            misconceptionTag: 'repeated-eigenvalue-always-defective',
          },
          {
            id: 'c',
            label: '$\\begin{bmatrix}3 & 2\\\\ 2 & 3\\end{bmatrix}$',
            feedback: 'Matriks simetris real selalu dapat didiagonalisasi secara ortogonal.',
            misconceptionTag: 'symmetric-not-diagonalizable',
          },
        ],
        'a',
        'Nilai eigen kembar $\\lambda = 2$ pada blok Jordan $\\begin{bmatrix}2 & 1\\\\ 0 & 2\\end{bmatrix}$ menghasilkan $\\operatorname{rank}(A-2I)=1$, sehingga dimensi ruang eigen hanya $1 < 2$.',
      ),
      mcq(
        'alpd-m5-p2',
        'Jika $A = P D P^{-1}$ dengan $D = \\operatorname{diag}(1, 5)$, bagaimanakah bentuk $e^{Dt}$?',
        [
          {
            id: 'a',
            label: '$\\begin{bmatrix}e^{t} & 0\\\\ 0 & e^{5t}\\end{bmatrix}$',
            feedback: 'Tepat. Eksponensial matriks diagonal mengeksponensialkan elemen diagonalnya saja; elemen nol tetap $0$.',
          },
          {
            id: 'b',
            label: '$\\begin{bmatrix}e^{t} & 1\\\\ 1 & e^{5t}\\end{bmatrix}$',
            feedback: 'Jangan mengira $e^0 = 1$ berlaku untuk elemen luar diagonal pada eksponensial matriks!',
            misconceptionTag: 'elementwise-matrix-exp',
          },
        ],
        'a',
        'Pada deret pangkat $e^{Dt} = I + Dt + \\frac{1}{2}D^2 t^2 + \\dots$, semua suku tetap diagonal sehingga entri luar diagonal selalu $0$.',
      ),
    ],
    guidedTasks: [
      {
        id: 'alpd-m5-g1',
        mode: 'complete-the-bridge',
        title: 'Lengkapi perhitungan $e^{At} = P e^{Dt} P^{-1}$',
        prompt: 'Untuk $A = \\begin{bmatrix}3 & 2\\\\ 2 & 3\\end{bmatrix}$, kita punya $P = \\begin{bmatrix}-1 & 1\\\\ 1 & 1\\end{bmatrix}$ dan $D = \\begin{bmatrix}1 & 0\\\\ 0 & 5\\end{bmatrix}$.',
        workSample: tex`$$P^{-1} = \frac{1}{-2}\begin{bmatrix}1 & -1\\ -1 & -1\end{bmatrix} = \frac{1}{2}\begin{bmatrix}-1 & 1\\ 1 & 1\end{bmatrix}.$$
Maka $e^{At} = P e^{Dt} P^{-1} = \frac{1}{2}\begin{bmatrix}-e^t & e^{5t}\\ e^t & e^{5t}\end{bmatrix}\begin{bmatrix}-1 & 1\\ 1 & 1\end{bmatrix}$.`,
        question: mcq(
          'alpd-m5-g1-q',
          'Apakah hasil perkalian matriks akhir untuk $e^{At}$?',
          [
            {
              id: 'a',
              label: '$\\frac{1}{2}\\begin{bmatrix}e^t + e^{5t} & e^{5t} - e^t\\\\ e^{5t} - e^t & e^t + e^{5t}\\end{bmatrix}$',
              feedback: 'Tepat. Cek cepat pada $t=0$: $\\frac{1}{2}\\begin{bmatrix}2 & 0\\\\ 0 & 2\\end{bmatrix} = I$.',
            },
            {
              id: 'b',
              label: '$\\frac{1}{2}\\begin{bmatrix}e^{5t} - e^t & e^t + e^{5t}\\\\ e^t + e^{5t} & e^{5t} - e^t\\end{bmatrix}$',
              feedback: 'Pada $t=0$ matriks ini bernilai $\\begin{bmatrix}0 & 1\\\\ 1 & 0\\end{bmatrix} \\neq I$.',
              misconceptionTag: 'failed-t0-identity-check',
            },
          ],
          'a',
          'Selalu uji $e^{A\\cdot 0} = I$ dan $\\left.\\frac{d}{dt}e^{At}\\right|_{t=0} = A$ untuk memverifikasi eksponensial matriks.',
        ),
      },
    ],
    essayTasks: [
      {
        id: 'alpd-m5-e1',
        title: 'Diagonalisasi matriks dan hitung $A^4$',
        prompt: tex`Diagonalisasi matriks $A = \begin{bmatrix}1 & 2\\ 0 & 3\end{bmatrix}$ menjadi $P D P^{-1}$, lalu gunakan hasilnya untuk menghitung $A^4$.`,
        sections: ['Nilai Eigen', 'Vektor Eigen & Matriks P', 'Invers P', 'Perhitungan A^4'],
        hints: [
          'Matriks segitiga atas langsung menampilkan nilai eigen pada diagonal utamanya: $\\lambda_1 = 1, \\lambda_2 = 3$.',
          'Cari vektor eigen untuk masing-masing nilai eigen dan susun menjadi kolom $P$.',
          'Hitung $A^4 = P \\operatorname{diag}(1^4, 3^4) P^{-1}$ lalu cek pada $A^2$.',
        ],
        rubric: [
          { id: 'r1', label: 'Nilai eigen dan vektor eigen', weight: 35, fullCredit: 'Menemukan $\\lambda=1 \\to (1,0)^T$ dan $\\lambda=3 \\to (1,1)^T$.' },
          { id: 'r2', label: 'Penyusunan $P, D, P^{-1}$ konsisten', weight: 35, fullCredit: 'Menulis $P=\\begin{bmatrix}1 & 1\\\\ 0 & 1\\end{bmatrix}$, $P^{-1}=\\begin{bmatrix}1 & -1\\\\ 0 & 1\\end{bmatrix}$, $D=\\operatorname{diag}(1,3)$.' },
          { id: 'r3', label: 'Hasil akhir $A^4$', weight: 30, fullCredit: 'Memperoleh $A^4 = \\begin{bmatrix}1 & 80\\\\ 0 & 81\\end{bmatrix}$.' },
        ],
        verifiedOutline: tex`$P = \begin{bmatrix}1 & 1\\ 0 & 1\end{bmatrix}$, $D = \begin{bmatrix}1 & 0\\ 0 & 3\end{bmatrix}$, $P^{-1} = \begin{bmatrix}1 & -1\\ 0 & 1\end{bmatrix}$. Maka $A^4 = P\begin{bmatrix}1 & 0\\ 0 & 81\end{bmatrix}P^{-1} = \begin{bmatrix}1 & 80\\ 0 & 81\end{bmatrix}$.`,
      },
    ],
  },

  m6: {
    id: 'alpd-m6-practice',
    kind: 'practice',
    slug: 'latihan-fungsi-kuadrat',
    title: 'Latihan 3 tingkat: bentuk kuadrat, simetrisasi, dan sumbu utama',
    difficulty: 'menengah',
    estimatedMinutes: 16,
    tags: ['fungsi kuadrat', 'simetrisasi', 'diagonalisasi ortogonal'],
    intro: 'Latih konversi polinomial kuadrat ke matriks simetris, diagonalisasi ortogonal, dan verifikasi nilai $Q(\\mathbf{x}) = Q(\\mathbf{y})$.',
    questions: [
      mcq(
        'alpd-m6-p1',
        'Fungsi kuadrat $Q(x_1, x_2) = 5x_1^2 - 6x_1 x_2 + 5x_2^2$ dinyatakan sebagai $\\mathbf{x}^T B \\mathbf{x}$ dengan $B$ simetris. Bagaimanakah bentuk diagonal $Q(\\mathbf{y})$?',
        [
          {
            id: 'a',
            label: '$2y_1^2 + 8y_2^2$ (definit positif)',
            feedback: 'Tepat. $B = \\begin{bmatrix}5 & -3\\\\ -3 & 5\\end{bmatrix}$ memiliki nilai eigen $5 \\pm 3$, yaitu $2$ dan $8$.',
          },
          {
            id: 'b',
            label: '$-y_1^2 + 11y_2^2$ (tak definit)',
            feedback: 'Koefisien suku silang $-6$ tidak dibagi dua menjadi $-3$ pada entri luar diagonal.',
            misconceptionTag: 'unhalved-off-diagonal',
          },
        ],
        'a',
        'Matriks simetrisnya $B = \\begin{bmatrix}5 & -3\\\\ -3 & 5\\end{bmatrix}$ dengan $\\lambda_1 = 2 > 0$ dan $\\lambda_2 = 8 > 0$.',
      ),
      mcq(
        'alpd-m6-p2',
        'Bentuk kuadrat $Q(\\mathbf{y}) = -6{,}08 y_1^2 + 4{,}32 y_2^2 + 7{,}77 y_3^2$ tergolong jenis apa?',
        [
          {
            id: 'a',
            label: 'Tak definit (*indefinite*)',
            feedback: 'Tepat. Ada nilai eigen negatif ($-6{,}08$) dan positif ($4{,}32$ serta $7{,}77$), sehingga $Q$ dapat bernilai positif maupun negatif.',
          },
          {
            id: 'b',
            label: 'Definit positif karena dua dari tiga nilai eigennya positif.',
            feedback: 'Definit positif mewajibkan **seluruh** nilai eigen bertanda positif.',
            misconceptionTag: 'majority-positive-definite',
          },
        ],
        'a',
        'Keberadaan tanda positif dan negatif secara bersamaan menjadikan bentuk kuadrat bersifat tak definit.',
      ),
    ],
    guidedTasks: [
      {
        id: 'alpd-m6-g1',
        mode: 'spot-the-error',
        title: 'Periksa transformasi variabel $\\mathbf{y}$ saat menguji $Q(\\mathbf{x}) = Q(\\mathbf{y})$',
        prompt: 'Untuk bentuk kuadrat dengan $\\mathbf{x} = P\\mathbf{y}$ ($P$ ortogonal), mahasiswa ingin menghitung nilai $Q(\\mathbf{y})$ pada titik $\\mathbf{x}_0 = [3, 0, -1]^T$.',
        workSample: tex`Mahasiswa menghitung $\mathbf{y}_0 = P \mathbf{x}_0$, lalu mensubstitusikan hasilnya ke $Q(\mathbf{y}_0) = \lambda_1 y_1^2 + \lambda_2 y_2^2 + \lambda_3 y_3^2$, namun nilainya berbeda dari $Q(\mathbf{x}_0) = 43$.`,
        question: mcq(
          'alpd-m6-g1-q',
          'Mengapa nilai $Q(\\mathbf{y}_0)$ tidak sama dengan $Q(\\mathbf{x}_0)$?',
          [
            {
              id: 'a',
              label: 'Karena $\\mathbf{x} = P\\mathbf{y}$ berarti $\\mathbf{y}_0 = P^{-1}\\mathbf{x}_0 = P^T \\mathbf{x}_0$, bukan $P\\mathbf{x}_0$.',
              feedback: 'Tepat. $P$ umumnya tidak simetris, sehingga $P\\mathbf{x}_0 \\neq P^T \\mathbf{x}_0$.',
            },
            {
              id: 'b',
              label: 'Bentuk kuadrat tidak mempertahankan nilainya saat koordinat diputar.',
              feedback: 'Bentuk kuadrat adalah skalar invarian; nilainya harus persis sama pada titik geometris yang sama.',
              misconceptionTag: 'quadratic-form-not-invariant',
            },
          ],
          'a',
          'Dari $\\mathbf{x} = P\\mathbf{y}$ dan $P^{-1} = P^T$, invers transformasinya adalah $\\mathbf{y} = P^T \\mathbf{x}$.',
        ),
      },
    ],
    essayTasks: [
      {
        id: 'alpd-m6-e1',
        title: 'Reduksi bentuk kuadrat $2\\times 2$ ke sumbu utama',
        prompt: tex`Diberikan $Q(\mathbf{x}) = \mathbf{x}^T \begin{bmatrix}3 & 4\\ 0 & 3\end{bmatrix}\mathbf{x}$. (a) Tulis polinomial $Q(x_1, x_2)$ dan matriks simetris $B$, (b) diagonalisasi $B$ secara ortogonal untuk mendapatkan $Q(\mathbf{y})$, dan (c) verifikasi pada $\mathbf{x} = (2, -1)^T$.`,
        sections: ['Ekspansi & Matriks Simetris B', 'Eigen & Matriks Ortogonal P', 'Bentuk Diagonal Q(y)', 'Verifikasi Numerik'],
        hints: [
          'Bentuk $B = \\frac{1}{2}(A + A^T) = \\begin{bmatrix}3 & 2\\\\ 2 & 3\\end{bmatrix}$.',
          'Cari nilai eigen ($1$ dan $5$) serta vektor eigen satuan (bagi panjang dengan $\\sqrt{2}$).',
          'Hitung $\\mathbf{y} = P^T \\mathbf{x}$ lalu bandingkan $Q(\\mathbf{x})$ dan $Q(\\mathbf{y})$.',
        ],
        rubric: [
          { id: 'r1', label: 'Polinomial dan matriks simetris B', weight: 25, fullCredit: 'Menulis $Q = 3x_1^2 + 4x_1 x_2 + 3x_2^2$ dan $B = \\begin{bmatrix}3 & 2\\\\ 2 & 3\\end{bmatrix}$.' },
          { id: 'r2', label: 'Diagonalisasi ortogonal P dan D', weight: 45, fullCredit: 'Menemukan $\\lambda=1, 5$ dan $P = \\frac{1}{\\sqrt{2}}\\begin{bmatrix}-1 & 1\\\\ 1 & 1\\end{bmatrix}$, $Q(\\mathbf{y}) = y_1^2 + 5y_2^2$.' },
          { id: 'r3', label: 'Verifikasi di $\\mathbf{x} = (2, -1)^T$', weight: 30, fullCredit: 'Menunjukkan $Q(\\mathbf{x}) = 12 - 8 + 3 = 7$ dan $Q(\\mathbf{y}) = (-3/\\sqrt{2})^2 + 5(1/\\sqrt{2})^2 = 9/2 + 5/2 = 7$.' },
        ],
        verifiedOutline: tex`$Q(\mathbf{x}) = 3x_1^2 + 4x_1 x_2 + 3x_2^2$, $B = \begin{bmatrix}3 & 2\\ 2 & 3\end{bmatrix}$, $\lambda_1 = 1, \lambda_2 = 5$, $P = \frac{1}{\sqrt{2}}\begin{bmatrix}-1 & 1\\ 1 & 1\end{bmatrix}$, $Q(\mathbf{y}) = y_1^2 + 5y_2^2$. Pada $\mathbf{x}=[2,-1]^T$: $Q(\mathbf{x})=7$ dan $\mathbf{y}=P^T\mathbf{x}=\frac{1}{\sqrt{2}}[-3, 1]^T \implies Q(\mathbf{y}) = 9/2 + 5/2 = 7$.`,
      },
    ],
  },

  m7: {
    id: 'alpd-m7-practice',
    kind: 'practice',
    slug: 'latihan-pdb-tunggal',
    title: 'Latihan 3 tingkat: PDB orde satu, orde dua, dan transformasi Laplace',
    difficulty: 'menengah',
    estimatedMinutes: 20,
    tags: ['PDB tunggal', 'faktor integrasi', 'koefisien tak tentu', 'variasi parameter', 'Laplace'],
    intro: 'Uji pemilihan metode PDB tunggal, aturan modifikasi akar kembar, dan ketelitian inversi Laplace.',
    questions: [
      mcq(
        'alpd-m7-p1',
        'Diberikan PDB $(2xy + 3)\\,dx + (x^2 - 4y)\\,dy = 0$. Apakah persamaan ini eksak?',
        [
          {
            id: 'a',
            label: 'Ya, karena $\\frac{\\partial M}{\\partial y} = 2x = \\frac{\\partial N}{\\partial x}$.',
            feedback: 'Tepat. Syarat eksak $M_y = N_x$ terpenuhi, sehingga ada fungsi potensial $u(x,y) = x^2 y + 3x - 2y^2 = C$.',
          },
          {
            id: 'b',
            label: 'Tidak, karena memuat suku perkalian $2xy$.',
            feedback: 'Suku perkalian $xy$ tidak menghalangi keeksakan; cukup uji $M_y = N_x$.',
            misconceptionTag: 'cross-term-means-nonexact',
          },
        ],
        'a',
        'Dengan $M = 2xy + 3$ dan $N = x^2 - 4y$, diperoleh $\\partial M/\\partial y = 2x$ dan $\\partial N/\\partial x = 2x$.',
      ),
      mcq(
        'alpd-m7-p2',
        'Untuk MNA $\\ddot{x} + 6\\dot{x} + 9x = 4e^{-3t}$ dengan $x(0) = \\dot{x}(0) = 0$, manakah bentuk tebakan $x_p(t)$ yang tepat?',
        [
          {
            id: 'a',
            label: '$x_p(t) = A t^2 e^{-3t}$',
            feedback: 'Tepat. Persamaan karakteristik $(r+3)^2 = 0$ memiliki akar kembar $r = -3$, sehingga $e^{-3t}$ dan $te^{-3t}$ sudah ada di $x_h$.',
          },
          {
            id: 'b',
            label: '$x_p(t) = A t e^{-3t}$',
            feedback: '$te^{-3t}$ juga merupakan solusi homogen karena $r = -3$ adalah akar kembar.',
            misconceptionTag: 'single-t-for-double-root',
          },
          {
            id: 'c',
            label: '$x_p(t) = A e^{-3t}$',
            feedback: '$e^{-3t}$ sudah ada di solusi homogen.',
            misconceptionTag: 'no-t-modification',
          },
        ],
        'a',
        'Akar kembar $r = -3$ membuat solusi homogen $(C_1 + C_2 t)e^{-3t}$, sehingga tebakan khusus harus dikali $t^2$.',
      ),
    ],
    guidedTasks: [
      {
        id: 'alpd-m7-g1',
        mode: 'spot-the-error',
        title: 'Temukan kesalahan waktu substitusi kondisi awal pada PDB non-homogen',
        prompt: 'Periksa langkah penyelesaian $\\ddot{x} + 4\\dot{x} + 3x = 1$ dengan $x(0) = 1, \\dot{x}(0) = 0$.',
        workSample: tex`1. Solusi homogen: $x_h(t) = C_1 e^{-t} + C_2 e^{-3t}$.
2. Mahasiswa langsung memasukkan $x_h(0) = 1, \dot{x}_h(0) = 0$ untuk mencari $C_1 = 3/2, C_2 = -1/2$.
3. Baru setelah itu mahasiswa menambahkan solusi khusus $x_p = 1/3$ sehingga $x(t) = \frac{3}{2}e^{-t} - \frac{1}{2}e^{-3t} + \frac{1}{3}$.`,
        question: mcq(
          'alpd-m7-g1-q',
          'Mengapa hasil akhir mahasiswa salah?',
          [
            {
              id: 'a',
              label: 'Kondisi awal harus dimasukkan ke solusi **total** $x_h + x_p$, bukan ke $x_h$ saja (di sini $x(0)$ justru menjadi $4/3 \\neq 1$).',
              feedback: 'Tepat. Solusi yang benar adalah $x(t) = \\frac{1}{3} + e^{-t} - \\frac{1}{3}e^{-3t}$.',
            },
            {
              id: 'b',
              label: 'Solusi khususnya salah; seharusnya $x_p = 1$.',
              feedback: 'Substitusi $x_p = 1/3$ ke $3x = 1$ sudah tepat.',
              misconceptionTag: 'wrong-particular-constant',
            },
          ],
          'a',
          'Kondisi awal berlaku bagi solusi lengkap $x(t) = x_h(t) + x_p(t)$. Selalu jumlahkan dulu sebelum mencari $C_1$ dan $C_2$.',
        ),
      },
    ],
    essayTasks: [
      {
        id: 'alpd-m7-e1',
        title: 'Selesaikan MNA orde dua dengan Transformasi Laplace',
        prompt: tex`Gunakan transformasi Laplace untuk menyelesaikan $\ddot{x} + 4\dot{x} + 3x = 1$ dengan $x(0) = 1$ dan $\dot{x}(0) = 0$.`,
        sections: ['Transformasi Kedua Ruas', 'Ekspresi X(s)', 'Dekomposisi Pecahan Parsial', 'Inversi Laplace & Cek MNA'],
        hints: [
          'Gunakan $\\mathcal{L}\\{\\ddot{x}\\} = s^2 X(s) - s(1) - 0$ dan $\\mathcal{L}\\{1\\} = 1/s$.',
          'Faktorkan penyebut menjadi $s(s+1)(s+3)$ lalu pecah menjadi $\\frac{A}{s} + \\frac{B}{s+1} + \\frac{C}{s+3}$.',
          'Setelah mendapatkan $x(t)$, cek $x(0)=1$ dan $\\dot{x}(0)=0$.',
        ],
        rubric: [
          { id: 'r1', label: 'Transformasi Laplace dan pengumpulan X(s)', weight: 30, fullCredit: 'Memperoleh $X(s) = \\frac{s^2 + 4s + 1}{s(s+1)(s+3)}$.' },
          { id: 'r2', label: 'Pecahan parsial', weight: 40, fullCredit: 'Mendapatkan $A = 1/3, B = 1, C = -1/3$.' },
          { id: 'r3', label: 'Inversi Laplace dan verifikasi syarat awal', weight: 30, fullCredit: 'Menulis $x(t) = \\frac{1}{3} + e^{-t} - \\frac{1}{3}e^{-3t}$ dan mengecek $x(0)=1, \\dot{x}(0)=0$.' },
        ],
        verifiedOutline: tex`$(s^2+4s+3)X(s) - s - 4 = 1/s \implies X(s) = \frac{s^2+4s+1}{s(s+1)(s+3)} = \frac{1/3}{s} + \frac{1}{s+1} - \frac{1/3}{s+3} \implies x(t) = \frac{1}{3} + e^{-t} - \frac{1}{3}e^{-3t}$.`,
      },
    ],
  },

  m8: {
    id: 'alpd-m8-practice',
    kind: 'practice',
    slug: 'latihan-sistem-pdb',
    title: 'Latihan 3 tingkat: sistem PDB orde satu, matriks fundamental, dan variasi parameter',
    difficulty: 'lanjut',
    estimatedMinutes: 20,
    tags: ['sistem PDB', 'matriks fundamental', 'matriks eksponensial', 'variasi parameter'],
    intro: 'Latih konversi PDB orde dua ke sistem orde satu, pembentukan matriks fundamental, dan perhitungan solusi total.',
    questions: [
      mcq(
        'alpd-m8-p1',
        'PDB $y\'\' + 2y\' - 15y = 2t$ dikonversi ke sistem orde satu dengan $x_1 = y$ dan $x_2 = y\'$. Bagaimanakah matriks $A$ pada $\\dot{\\mathbf{x}} = A\\mathbf{x} + \\mathbf{g}(t)$?',
        [
          {
            id: 'a',
            label: '$A = \\begin{bmatrix}0 & 1\\\\ 15 & -2\\end{bmatrix}$',
            feedback: 'Tepat. $\\dot{x}_1 = x_2$ dan $\\dot{x}_2 = 15x_1 - 2x_2 + 2t$.',
          },
          {
            id: 'b',
            label: '$A = \\begin{bmatrix}0 & 1\\\\ -15 & 2\\end{bmatrix}$',
            feedback: 'Lupa membalik tanda saat memindahkan $2y\' - 15y$ ke ruas kanan.',
            misconceptionTag: 'state-space-sign-flip',
          },
        ],
        'a',
        'Pindahkan suku selain $y\'\'$ ke ruas kanan: $\\dot{x}_2 = y\'\' = 15y - 2y\' + 2t = 15x_1 - 2x_2 + 2t$.',
      ),
      mcq(
        'alpd-m8-p2',
        'Pada sistem $\\dot{x}_1 - 3x_1 - 4x_2 = e^{2t}(3 - 2e^{-2t}x_2)$, bagaimana bentuk baku setelah disederhanakan?',
        [
          {
            id: 'a',
            label: '$\\dot{x}_1 = 3x_1 + 2x_2 + 3e^{2t}$',
            feedback: 'Tepat. $e^{2t}(-2e^{-2t}x_2) = -2x_2$, lalu dijumlahkan dengan $+4x_2$ di ruas kanan menjadi $+2x_2$.',
          },
          {
            id: 'b',
            label: '$\\dot{x}_1 = 3x_1 + 4x_2 + 3e^{2t} - 2e^{-2t}x_2$',
            feedback: 'Lupa mengalikan faktor $e^{2t}$ ke suku kedua di dalam kurung.',
            misconceptionTag: 'missed-exponential-cancellation',
          },
        ],
        'a',
        'Jabarkan ruas kanan: $e^{2t}\\cdot 3 - 2 e^{2t}e^{-2t}x_2 = 3e^{2t} - 2x_2$, sehingga $\\dot{x}_1 = 3x_1 + (4 - 2)x_2 + 3e^{2t}$.',
      ),
    ],
    guidedTasks: [
      {
        id: 'alpd-m8-g1',
        mode: 'complete-the-bridge',
        title: 'Uji validitas matriks eksponensial $e^{At}$',
        prompt: 'Untuk $A = \\begin{bmatrix}0 & 1\\\\ 15 & -2\\end{bmatrix}$, diperoleh calon matriks eksponensial $e^{At} = \\frac{1}{8}\\begin{bmatrix}5e^{3t} + 3e^{-5t} & e^{3t} - e^{-5t}\\\\ 15e^{3t} - 15e^{-5t} & 3e^{3t} + 5e^{-5t}\\end{bmatrix}$.',
        workSample: tex`Uji dua syarat identitas matriks eksponensial:
1. $e^{A\cdot 0} = \frac{1}{8}\begin{bmatrix}8 & 0\\ 0 & 8\end{bmatrix} = I$.
2. $\left.\frac{d}{dt}e^{At}\right|_{t=0} = \frac{1}{8}\begin{bmatrix}15 - 15 & 3 - (-5)\\ 45 - (-75) & 9 - 25\end{bmatrix} = \boxed{?}$.`,
        question: mcq(
          'alpd-m8-g1-q',
          'Apakah hasil turunan pada $t=0$ cocok dengan matriks $A$?',
          [
            {
              id: 'a',
              label: 'Cocok: hasilnya $\\frac{1}{8}\\begin{bmatrix}0 & 8\\\\ 120 & -16\\end{bmatrix} = \\begin{bmatrix}0 & 1\\\\ 15 & -2\\end{bmatrix} = A$.',
              feedback: 'Tepat. Kedua uji ($e^{A\\cdot 0}=I$ dan $\\left.\\frac{d}{dt}e^{At}\\right|_{t=0}=A$) lulus sempurna.',
            },
            {
              id: 'b',
              label: 'Tidak cocok karena entri $(2,1)$ bernilai $120$, bukan $15$.',
              feedback: 'Jangan lupa faktor $\\frac{1}{8}$ di depan matriks: $120/8 = 15$.',
              misconceptionTag: 'forgot-outer-scalar',
            },
          ],
          'a',
          tex`Kedua cek awal mendeteksi salah tanda dan urutan. Untuk membuktikan calon $E(t)$ benar, pastikan juga $E'(t)=AE(t)$ untuk seluruh $t$.`,
        ),
      },
    ],
    essayTasks: [
      {
        id: 'alpd-m8-e1',
        title: 'Hitung solusi homogen sistem PDB $2\\times 2$ lewat $e^{At}$',
        prompt: tex`Diberikan sistem homogen $\dot{\mathbf{x}} = \begin{bmatrix}1 & 2\\ 2 & 1\end{bmatrix}\mathbf{x}$ dengan $\mathbf{x}(0) = [2, 0]^T$. Hitung $e^{At}$ menggunakan diagonalisasi dan tentukan $\mathbf{x}(t)$.`,
        sections: ['Eigen & Diagonalisasi', 'Matriks Eksponensial e^{At}', 'Solusi Homogen x(t)', 'Verifikasi Syarat Awal'],
        hints: [
          'Nilai eigennya $\\lambda_1 = -1$ dan $\\lambda_2 = 3$ dengan vektor eigen $[-1,1]^T$ dan $(1,1)^T$.',
          'Hitung $e^{At} = P e^{Dt} P^{-1}$ dan pastikan $e^{A\\cdot 0} = I$.',
          'Kalikan $\\mathbf{x}(t) = e^{At}\\mathbf{x}(0)$ lalu cek $\\mathbf{x}(0) = [2, 0]^T$.',
        ],
        rubric: [
          { id: 'r1', label: 'Nilai eigen dan vektor eigen', weight: 30, fullCredit: 'Menemukan $\\lambda=-1, 3$ dan matriks $P$.' },
          { id: 'r2', label: 'Pembentukan $e^{At}$', weight: 40, fullCredit: 'Memperoleh $e^{At} = \\frac{1}{2}\\begin{bmatrix}e^{-t}+e^{3t} & e^{3t}-e^{-t}\\\\ e^{3t}-e^{-t} & e^{-t}+e^{3t}\\end{bmatrix}$.' },
          { id: 'r3', label: 'Solusi $\\mathbf{x}(t)$ dan cek $t=0$', weight: 30, fullCredit: 'Memperoleh $\\mathbf{x}(t) = (e^{-t}+e^{3t},\\; e^{3t}-e^{-t})^T$ dan mengecek $\\mathbf{x}(0)=(2,0)^T$.' },
        ],
        verifiedOutline: tex`$e^{At} = \frac{1}{2}\begin{bmatrix}e^{-t}+e^{3t} & e^{3t}-e^{-t}\\ e^{3t}-e^{-t} & e^{-t}+e^{3t}\end{bmatrix}$, sehingga $\mathbf{x}(t) = e^{At}\begin{bmatrix}2\\ 0\end{bmatrix} = \begin{bmatrix}e^{-t} + e^{3t}\\ e^{3t} - e^{-t}\end{bmatrix}$.`,
      },
    ],
  },
};
