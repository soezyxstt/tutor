import type { MaterialItem } from '@tutor/core';
import { material, mcq, microUnit, tex } from './helpers';

export const materials: Record<'m1' | 'm2' | 'm3' | 'm4' | 'm5' | 'm6' | 'm7' | 'm8', MaterialItem> = {
  m1: material({
    id: 'alpd-m1-material',
    slug: 'ruang-linier-transformasi-linier-dan-matriks',
    title: 'Ruang linier, transformasi linier, dan representasi matriks',
    estimatedMinutes: 18,
    tags: ['ruang linier', 'kebebasan linier', 'basis', 'transformasi linier', 'matriks'],
    examHook: {
      prompt:
        'Pada UTS WF2102 2024 No. 4, kamu diberi tiga vektor di $\\mathbb{R}^3$ lalu diminta membuktikan apakah ketiganya bebas linier dan menentukan basisnya. Bagaimana cara memastikannya tanpa menebak?',
      targetOutcome:
        'Kamu dapat memeriksa kebebasan linier, menentukan basis dan dimensi subruang, serta merepresentasikan transformasi linier dalam bentuk matriks.',
    },
    keyFormula: {
      label: 'Syarat kebebasan linier & transformasi linier',
      latex: tex`c_1\mathbf{v}_1 + c_2\mathbf{v}_2 + \dots + c_k\mathbf{v}_k = \mathbf{0} \implies c_1 = \dots = c_k = 0,\qquad T(\alpha\mathbf{u} + \beta\mathbf{v}) = \alpha T(\mathbf{u}) + \beta T(\mathbf{v})`,
      note: 'Himpunan vektor bebas linier jika satu-satunya kombinasi linier yang menghasilkan vektor nol adalah solusi trivial. Setiap transformasi linier $T: \\mathbb{R}^n \\to \\mathbb{R}^m$ dapat ditulis sebagai $T(\\mathbf{x}) = A\\mathbf{x}$.',
    },
    body: tex`Ruang vektor (ruang linier) $V$ atas $\mathbb{R}$ adalah himpunan vektor yang tertutup terhadap penjumlahan vektor dan perkalian skalar serta memenuhi delapan aksioma ruang vektor. Dalam analisis teknik, vektor bisa berupa titik gaya di $\mathbb{R}^3$, sinyal diskrit, maupun fungsi solusi persamaan diferensial.

Himpunan $\{\mathbf{v}_1,\dots,\mathbf{v}_k\}$ disebut **basis** bagi subruang $W$ bila himpunan tersebut **bebas linier** dan **merentang (span)** seluruh $W$. Jumlah vektor dalam basis disebut **dimensi** ($\dim W$), yang sama dengan **rank** matriks pembentuknya.

### Ringkasan operasi matriks dan transformasi linier

| Konsep | Bentuk Matriks / Syarat | Makna Geometris atau Aljabar |
| --- | --- | --- |
| Perkalian matriks | $C = AB$, ukuran $(m\times p)(p\times n) \to (m\times n)$ | Komposisi dua transformasi linier; umumnya $AB \neq BA$ |
| Transpos & simetris | $(AB)^T = B^T A^T$; simetris jika $A^T = A$ | Matriks simetris selalu memiliki nilai eigen real |
| Rotasi 2D sudut $\theta$ | $R(\theta)=\begin{bmatrix}\cos\theta & -\sin\theta\\ \sin\theta & \cos\theta\end{bmatrix}$ | Memutar vektor berlawanan arah jarum jam tanpa mengubah panjang |
| Basis & rank | Jumlah kolom pivot pada bentuk eselon baris | Menentukan dimensi ruang kolom dan kebebasan linier |

Referensi: [MS2102 Bab 3 Aljabar Linier dan Matriks, hlm. 2 sampai 11, 18, 49 sampai 50](https://drive.google.com/file/d/1t5g_1PViU8FrE-HwGZ5zD_-oVPfWXQDt/view).`,
    microUnits: [
      microUnit(
        'alpd-m1-u1',
        'Uji kebebasan linier melalui matriks dan rank',
        'Alih-alih menebak apakah satu vektor merupakan kelipatan vektor lain, susun semua vektor sebagai kolom (atau baris) matriks lalu reduksi dengan operasi baris elementer.',
        tex`Untuk $\mathbf{v}_1,\dots,\mathbf{v}_k \in \mathbb{R}^n$, bentuk matriks $V = [\mathbf{v}_1\;\dots\;\mathbf{v}_k]$. Himpunan bebas linier jika dan hanya jika $\operatorname{rank}(V) = k$. Khusus untuk $k = n$ (matriks persegi), bebas linier setara dengan $\det(V) \neq 0$.`,
        'Jika jumlah vektor melebihi dimensi ruang ($k > n$), himpunan tersebut pasti bergantung linier tanpa perlu menghitung determinan.',
        mcq(
          'alpd-m1-u1-q',
          'Tiga vektor di $\\mathbb{R}^3$ disusun menjadi kolom matriks $V$ berukuran $3\\times 3$, dan setelah OBE muncul satu baris nol. Apa kesimpulannya?',
          [
            {
              id: 'a',
              label: 'Ketiga vektor bergantung linier dan dimensi rentangannya paling besar 2.',
              feedback: 'Tepat. Baris nol menunjukkan rank kurang dari 3 sehingga ada solusi non-trivial untuk $V\\mathbf{c}=\\mathbf{0}$.',
            },
            {
              id: 'b',
              label: 'Ketiga vektor bebas linier karena jumlah vektor sama dengan dimensi $\\mathbb{R}^3$.',
              feedback: 'Jumlah vektor yang sama dengan dimensi belum menjamin kebebasan linier jika ada kombinasi linier antarvektor.',
              misconceptionTag: 'count-equals-independence',
            },
            {
              id: 'c',
              label: 'Tidak ada basis untuk ruang rentangan ketiga vektor tersebut.',
              feedback: 'Subruang tetap memiliki basis yang dibentuk oleh kolom-kolom pivot (sebanyak $\\operatorname{rank}(V)$ vektor).',
              misconceptionTag: 'no-basis-when-dependent',
            },
          ],
          'a',
          'Satu baris nol pada matriks $3\\times 3$ berarti $\\operatorname{rank}(V) \\le 2 < 3$, sehingga himpunan bergantung linier dan basisnya terdiri dari kolom-kolom pivot.',
        ),
      ),
      microUnit(
        'alpd-m1-u2',
        'Transformasi linier dan matriks representasinya',
        'Transformasi linier menjaga kombinasi linier dan memetakan vektor nol ke vektor nol. Bayangan sebuah garis bisa berupa garis atau satu titik. Cukup mengetahui bayangan vektor basis standar, kita sudah mengetahui seluruh aksi transformasi tersebut.',
        tex`Jika $T: \mathbb{R}^n \to \mathbb{R}^m$ linier, maka $T(\mathbf{0}) = \mathbf{0}$ dan kolom ke-$j$ matriks representasi $A$ adalah $T(\mathbf{e}_j)$: $$A = \begin{bmatrix} T(\mathbf{e}_1) & T(\mathbf{e}_2) & \dots & T(\mathbf{e}_n) \end{bmatrix}.$$`,
        'Pemetaan translasi $T(\\mathbf{x}) = \\mathbf{x} + \\mathbf{b}$ dengan $\\mathbf{b} \\neq \\mathbf{0}$ bukan transformasi linier karena $T(\\mathbf{0}) = \\mathbf{b} \\neq \\mathbf{0}$.',
        mcq(
          'alpd-m1-u2-q',
          'Manakah pemetaan $T: \\mathbb{R}^2 \\to \\mathbb{R}^2$ yang merupakan transformasi linier?',
          [
            {
              id: 'a',
              label: '$T(x_1, x_2) = (2x_1 - x_2,\\; 3x_1 + 4x_2)$',
              feedback: 'Tepat. Pemetaan ini berbentuk $A\\mathbf{x}$, sehingga menjaga penjumlahan dan perkalian skalar serta memenuhi $T(\\mathbf{0}) = \\mathbf{0}$.',
            },
            {
              id: 'b',
              label: '$T(x_1, x_2) = (x_1 + 1,\\; x_2)$',
              feedback: 'Bukan transformasi linier karena $T(0,0) = (1,0) \\neq (0,0)$.',
              misconceptionTag: 'affine-as-linear',
            },
            {
              id: 'c',
              label: '$T(x_1, x_2) = (x_1^2,\\; x_2)$',
              feedback: 'Suku kuadrat melanggar sifat homogenitas $T(\\alpha \\mathbf{x}) = \\alpha T(\\mathbf{x})$.',
              misconceptionTag: 'nonlinear-term',
            },
          ],
          'a',
          'Transformasi linier hanya memuat kombinasi linier variabel tanpa konstanta aditif atau pangkat selain 1.',
        ),
      ),
    ],
    derivations: [
      {
        id: 'alpd-m1-d1',
        title: 'Cara memilih basis dari himpunan yang bergantung linier',
        content: tex`1. Susun vektor-vektor sebagai **kolom** matriks $V$.
2. Lakukan Operasi Baris Elementer hingga bentuk eselon baris tereduksi (RREF).
3. Identifikasi indeks kolom yang memiliki angka utama (pivot).
4. Ambil **vektor asli** pada kolom-kolom pivot tersebut sebagai basis ruang kolom. (Jika vektor disusun sebagai baris, baris tak nol pada bentuk eselon membentuk basis ruang baris yang merentang subruang yang sama.)`,
      },
    ],
    checkpoints: [
      'Saya dapat menguji kebebasan linier himpunan vektor dengan OBE atau determinan.',
      'Saya dapat menentukan basis dan dimensi dari ruang rentangan vektor yang bergantung linier.',
      'Saya dapat membentuk matriks representasi transformasi linier dari bayangan basis standar.',
    ],
  }),

  m2: material({
    id: 'alpd-m2-material',
    slug: 'sistem-persamaan-linier-dan-solusinya',
    title: 'Sistem persamaan linier: OBE, invers, Cramer, dan dekomposisi LU',
    estimatedMinutes: 22,
    tags: ['SPL', 'OBE', 'eliminasi Gauss', 'invers matriks', 'Cramer', 'dekomposisi LU'],
    examHook: {
      prompt:
        'Pada UTS WF2102 2024 No. 1, satu SPL yang sama harus diselesaikan dengan OBE dan Dekomposisi LU, lalu determinannya diambil dari langkah OBE. Bagaimana menghubungkan keempat metode SPL tanpa kerja dua kali?',
      targetOutcome:
        'Kamu dapat menata SPL ke bentuk baku $A\\mathbf{x}=\\mathbf{b}$ lalu memilih dan mengeksekusi OBE, invers matriks, aturan Cramer, atau dekomposisi LU secara tepat.',
    },
    keyFormula: {
      label: 'Bentuk matriks SPL dan faktorisasi LU',
      latex: tex`A\mathbf{x} = \mathbf{b},\qquad A = LU \implies L\mathbf{y} = \mathbf{b},\quad U\mathbf{x} = \mathbf{y}`,
      note: 'Selalu pindahkan seluruh suku variabel ke ruas kiri dan konstanta ke ruas kanan sebelum membentuk matriks koefisien $A$ dan vektor $\\mathbf{b}$.',
    },
    body: tex`Sebelum mencari angka jawabannya, kita cek apakah SPL $A\mathbf{x}=\mathbf{b}$ punya solusi. Bandingkan rank matriks koefisien dengan rank matriks gabungan. Jika ada $n$ variabel, hasilnya punya tiga kemungkinan:

- **Solusi unik:** $\operatorname{rank}(A)=\operatorname{rank}([A\mid\mathbf{b}])=n$.
- **Tak hingga solusi:** kedua rank sama dan lebih kecil dari $n$.
- **Tidak ada solusi:** $\operatorname{rank}(A)<\operatorname{rank}([A\mid\mathbf{b}])$. Ada baris yang menuntut nol sama dengan bilangan tak nol.

### Perbandingan empat metode penyelesaian SPL

| Metode | Syarat Utama | Keunggulan Praktis |
| --- | --- | --- |
| **OBE / Eliminasi Gauss** | Berlaku untuk semua ukuran $m\times n$ | Mendeteksi konsistensi, rank, dan langsung menghasilkan $U$ |
| **Invers Matriks ($\mathbf{x}=A^{-1}\mathbf{b}$)** | $A$ persegi dan $\det(A)\neq 0$ | Jelas secara simbolik untuk sistem kecil $2\times 2$ atau $3\times 3$ |
| **Aturan Cramer ($x_j=\det(A_j)/\det(A)$)** | $A$ persegi dan $\det(A)\neq 0$ | Sangat efisien untuk sistem berparameter (seperti fungsi $s$ pada Laplace) |
| **Dekomposisi LU ($A=LU$)** | Tanpa tukar baris (atau $PA=LU$ dengan pivoting) | Faktor pengali eliminasi Gauss langsung mengisi matriks $L$; hemat saat $\mathbf{b}$ berubah-ubah |

Referensi: [MS2102 Bab 3 Aljabar Linier dan Matriks, hlm. 12 sampai 23, 29 sampai 35](https://drive.google.com/file/d/1t5g_1PViU8FrE-HwGZ5zD_-oVPfWXQDt/view); [MS2201 Algebraic Equation and Matrix, hlm. 3 sampai 12](https://drive.google.com/file/d/1ett5MlMqUNJr_6JzUfO19QpF03r0Q0xl/view).`,
    microUnits: [
      microUnit(
        'alpd-m2-u1',
        'Menata bentuk baku dan membaca faktor pengali LU dari OBE',
        'Saat melakukan eliminasi Gauss maju untuk mengenolkan entri di bawah diagonal, setiap faktor pengali $m_{ij} = a_{ij}/a_{jj}$ yang digunakan untuk operasi $R_i \\leftarrow R_i - m_{ij}R_j$ persis menjadi entri $(i,j)$ pada matriks segitiga bawah $L$ (metode Doolittle, diagonal $L$ bernilai $1$).',
        tex`Jika $A$ direduksi ke matriks segitiga atas $U$ tanpa pertukaran baris melalui operasi $R_i \leftarrow R_i - \ell_{ij}R_j$, maka: $$A = LU,\quad L = \begin{bmatrix}1 & 0 & 0\\ \ell_{21} & 1 & 0\\ \ell_{31} & \ell_{32} & 1\end{bmatrix}.$$`,
        'Jika elemen pivot bernilai nol, wajib dilakukan pertukaran baris (pivoting) sehingga bentuknya menjadi $PA = LU$.',
        mcq(
          'alpd-m2-u1-q',
          'Pada eliminasi Gauss terhadap matriks $A$, baris 2 dikurangi $\\frac{1}{2}$ kali baris 1 ($R_2 \\leftarrow R_2 - \\frac{1}{2}R_1$). Berapakah entri $\\ell_{21}$ pada matriks $L$ Doolittle?',
          [
            {
              id: 'a',
              label: '$\\ell_{21} = +\\frac{1}{2}$',
              feedback: 'Tepat. Operasi $R_2 - \\ell_{21}R_1$ menyimpan $+\\ell_{21}$ pada matriks $L$ agar $LU$ memulihkan baris 2 asli.',
            },
            {
              id: 'b',
              label: '$\\ell_{21} = -\\frac{1}{2}$',
              feedback: 'Tanda terbalik. Karena invers dari pengurangan $\\frac{1}{2}R_1$ adalah penjumlahan $+\\frac{1}{2}R_1$, entri pada $L$ bertanda positif.',
              misconceptionTag: 'lu-multiplier-sign',
            },
            {
              id: 'c',
              label: '$\\ell_{21} = 2$',
              feedback: 'Nilai terbalik; pengali adalah rasio elemen target dibagi pivot, bukan sebaliknya.',
              misconceptionTag: 'lu-multiplier-reciprocal',
            },
          ],
          'a',
          'Pada dekomposisi Doolittle, operasi $R_i \\leftarrow R_i - \\ell_{ij}R_j$ menempatkan $+\\ell_{ij}$ langsung di posisi $(i,j)$ matriks $L$.',
        ),
      ),
      microUnit(
        'alpd-m2-u2',
        'Kapan memilih Aturan Cramer vs Eliminasi Gauss',
        'Aturan Cramer tidak efisien untuk matriks numerik besar ($n \\ge 4$), tetapi sangat bersih untuk SPL $2\\times 2$ atau $3\\times 3$ yang koefisiennya berupa variabel simbolik seperti parameter Laplace $s$.',
        tex`Untuk $A\mathbf{x}=\mathbf{b}$ dengan $\det(A)\neq 0$, komponen ke-$j$ diberikan oleh $$x_j = \frac{\det(A_j)}{\det(A)},$$ dengan $A_j$ diperoleh dengan mengganti kolom ke-$j$ matriks $A$ oleh vektor $\mathbf{b}$.`,
        'Jika $\\det(A) = 0$, aturan Cramer tidak dapat diterapkan dan kamu harus beralih ke OBE untuk membedakan solusi tak hingga atau tidak ada solusi.',
        mcq(
          'alpd-m2-u2-q',
          'Kamu diminta mencari $X_2(s)/F_1(s)$ dari SPL $2\\times 2$ dengan koefisien polinomial $s$ dan $F_2 = 0$. Metode mana yang paling ringkas dan minim kesalahan aljabar?',
          [
            {
              id: 'a',
              label: 'Aturan Cramer untuk $X_2$ saja tanpa perlu menyelesaikan $X_1$.',
              feedback: 'Tepat. Cramer langsung menghasilkan $X_2 = \\det(A_2)/\\det(A)$ dengan dua determinan $2\\times 2$.',
            },
            {
              id: 'b',
              label: 'Mencari matriks invers penuh dengan eliminasi Gauss-Jordan pada polinomial $s$.',
              feedback: 'Gauss-Jordan pada pecahan rasional $s$ jauh lebih panjang dan rawan salah pecahan.',
              misconceptionTag: 'overkill-gauss-jordan',
            },
            {
              id: 'c',
              label: 'Dekomposisi LU dengan substitusi maju dan mundur.',
              feedback: 'LU untuk sistem $2\\times 2$ simbolik juga lebih berbelit dibanding dua determinan $2\\times 2$.',
              misconceptionTag: 'overkill-lu-symbolic',
            },
          ],
          'a',
          'Untuk sistem $2\\times 2$ berparameter simbolik $s$, Aturan Cramer langsung memberikan ekspresi rasional variabel target tanpa menghitung variabel lain.',
        ),
      ),
    ],
    derivations: [
      {
        id: 'alpd-m2-d1',
        title: 'Rumus invers matriks $2\\times 2$ dan metode adjoin (kofaktor)',
        content: tex`Untuk matriks $2\times 2$:
$$A = \begin{bmatrix}a & b\\ c & d\end{bmatrix} \implies A^{-1} = \frac{1}{ad - bc}\begin{bmatrix}d & -b\\ -c & a\end{bmatrix},\quad ad - bc \neq 0.$$
Secara umum untuk $n\times n$ nonsingular, $A^{-1} = \frac{1}{\det(A)}\operatorname{adj}(A) = \frac{1}{\det(A)}C^T$, dengan $C_{ij} = (-1)^{i+j}M_{ij}$ adalah kofaktor matriks $A$.`,
      },
    ],
    checkpoints: [
      'Saya selalu merapikan variabel di ruas kanan ke ruas kiri sebelum menulis matriks $A$.',
      'Saya dapat membentuk $L$ dan $U$ langsung dari faktor pengali OBE tanpa menghitung ulang.',
      'Saya dapat menggunakan Aturan Cramer untuk SPL berparameter $s$.',
    ],
  }),

  m3: material({
    id: 'alpd-m3-material',
    slug: 'fungsi-determinan',
    title: 'Fungsi determinan: ekspansi kofaktor dan sifat reduksi baris',
    estimatedMinutes: 15,
    tags: ['determinan', 'kofaktor', 'minor', 'reduksi baris', 'singularitas'],
    examHook: {
      prompt:
        'UTS WF2102 2024 No. 1(c) meminta determinan matriks koefisien langsung dari langkah OBE pada bagian (a). Bagaimana operasi baris mengubah atau mempertahankan nilai determinan?',
      targetOutcome:
        'Kamu dapat menghitung determinan melalui ekspansi kofaktor maupun reduksi baris (OBE) serta melacak pengaruh setiap operasi baris secara tepat.',
    },
    keyFormula: {
      label: 'Ekspansi kofaktor & determinan matriks segitiga',
      latex: tex`\det(A) = \sum_{k=1}^{n} a_{jk} C_{jk},\qquad \det(U) = \prod_{i=1}^{n} u_{ii}`,
      note: 'Determinan hanya terdefinisi untuk matriks persegi $n\\times n$. Nilai $\\det(A) \\neq 0$ menandakan $A$ nonsingular (punya invers dan solusi SPL unik).',
    },
    body: tex`Determinan memetakan setiap matriks persegi $A \in \mathbb{R}^{n\times n}$ ke sebuah skalar yang mengukur faktor penskalaan volume bertanda oleh transformasi linier $A$. Jika $\det(A) = 0$, transformasi memipihkan ruang ke dimensi lebih rendah sehingga matriks bersifat **singular** (tidak memiliki invers).

### Efek Operasi Baris Elementer terhadap $\det(A)$

| Operasi Baris | Pengaruh pada Determinan | Catatan Audit |
| --- | --- | --- |
| Menukar dua baris ($R_i \leftrightarrow R_j$) | $\det(A_{\text{baru}}) = -\det(A)$ | Hitung jumlah pertukaran baris $p$: faktor $(-1)^p$ |
| Mengalikan satu baris dengan skalar $k \neq 0$ | $\det(A_{\text{baru}}) = k\,\det(A)$ | Untuk kembali ke $\det(A)$, bagi hasil akhir dengan $k$ |
| Menambah kelipatan baris lain ($R_i \leftarrow R_i + cR_j$) | $\det(A_{\text{baru}}) = \det(A)$ | **Tidak mengubah determinan sama sekali** |

Sifat perkalian penting: $\det(AB) = \det(A)\det(B)$, $\det(A^T) = \det(A)$, dan $\det(A^{-1}) = 1/\det(A)$.

Referensi: [MS2102 Bab 3 Aljabar Linier dan Matriks, hlm. 24 sampai 28](https://drive.google.com/file/d/1t5g_1PViU8FrE-HwGZ5zD_-oVPfWXQDt/view).`,
    microUnits: [
      microUnit(
        'alpd-m3-u1',
        'Menghitung determinan dari langkah OBE tanpa mengulang kerja',
        'Jika dalam OBE kamu hanya memakai operasi penggantian baris ($R_i \\leftarrow R_i + cR_j$) sampai matriks menjadi segitiga atas $U$, maka $\\det(A)$ langsung sama dengan hasil kali elemen diagonal utama $U$.',
        tex`Jika dilakukan $p$ pertukaran baris dan penskalaan baris dengan faktor $k_1,\dots,k_r$ hingga mencapai segitiga atas $U$, maka $$\det(A) = \frac{(-1)^p}{k_1\cdots k_r}\prod_{i=1}^{n} u_{ii}.$$`,
        'Perhatikan arah faktor pengali: jika baris dibagi $2$ ($R_1 \\leftarrow \\frac{1}{2}R_1$) untuk membuat pivot bernilai $1$, maka determinan mengecil setengahnya sehingga $\\det(A) = 2\\det(U)$.',
        mcq(
          'alpd-m3-u1-q',
          'Matriks $A$ berukuran $3\\times 3$ direduksi ke segitiga atas $U$ dengan 1 kali tukar baris, 1 kali $R_1 \\leftarrow \\frac{1}{4}R_1$, dan beberapa operasi $R_i \\leftarrow R_i + cR_j$. Jika hasil kali diagonal $U$ adalah $5$, berapakah $\\det(A)$?',
          [
            {
              id: 'a',
              label: '$-20$',
              feedback: 'Tepat. $\\det(U) = (-1)^1 \\cdot \\frac{1}{4} \\det(A) = 5 \\implies \\det(A) = -20$.',
            },
            {
              id: 'b',
              label: '$+20$',
              feedback: 'Lupa tanda negatif dari satu kali pertukaran baris.',
              misconceptionTag: 'row-swap-sign',
            },
            {
              id: 'c',
              label: '$-\\frac{5}{4}$',
              feedback: 'Arah faktor skala terbalik; karena baris 1 dibagi 4, $\\det(A)$ harus dikali 4.',
              misconceptionTag: 'row-scale-direction',
            },
          ],
          'a',
          'Satu tukar baris membalik tanda, dan penskalaan $\\frac{1}{4}$ membagi determinan dengan $4$, sehingga $\\det(A) = -4 \\cdot 5 = -20$.',
        ),
      ),
    ],
    derivations: [
      {
        id: 'alpd-m3-d1',
        title: 'Strategi memilih baris/kolom ekspansi kofaktor',
        content: tex`Pilih baris atau kolom yang memiliki **paling banyak angka nol** agar jumlah minor yang dihitung minimal. Ingat pola tanda kofaktor $(-1)^{i+j}$ berbentuk papan catur mulai dari $+$ di posisi $(1,1)$.`,
      },
    ],
    checkpoints: [
      'Saya dapat menghitung determinan matriks $3\\times 3$ dan $n\\times n$ dengan ekspansi kofaktor.',
      'Saya selalu melacak jumlah tukar baris dan faktor skala saat mengambil $\\det(A)$ dari langkah OBE.',
    ],
  }),

  m4: material({
    id: 'alpd-m4-material',
    slug: 'masalah-eigen',
    title: 'Masalah eigen: persamaan karakteristik, nilai eigen, dan vektor eigen',
    estimatedMinutes: 20,
    tags: ['nilai eigen', 'vektor eigen', 'persamaan karakteristik', 'ruang eigen'],
    examHook: {
      prompt:
        'Baik pada fungsi kuadrat (UTS 2024 No. 2) maupun matriks eksponensial sistem PDB (UAS 2025 No. 3 sampai 4), langkah kuncinya selalu mencari nilai eigen dan vektor eigen. Mengapa vektor nol dilarang menjadi vektor eigen?',
      targetOutcome:
        'Kamu dapat menyusun persamaan karakteristik $\\det(A - \\lambda I) = 0$, menemukan nilai eigen, dan menentukan basis ruang eigen untuk setiap nilai eigen.',
    },
    keyFormula: {
      label: 'Persamaan eigen dan persamaan karakteristik',
      latex: tex`A\mathbf{v} = \lambda\mathbf{v},\quad \mathbf{v}\neq\mathbf{0};\qquad \exists\,\mathbf{v}\neq\mathbf{0}:\ (A-\lambda I)\mathbf{v}=\mathbf{0}\iff\det(A-\lambda I)=0`,
      note: 'Untuk vektor eigen $\\mathbf{v}$, hasil $A\\mathbf{v}$ tetap pada garis yang sama. Nilai $\\lambda<0$ membalik arah, sedangkan $\\lambda=0$ menghasilkan vektor nol.',
    },
    body: tex`Masalah eigen mencari pasangan skalar $\lambda$ (*eigenvalue*) dan vektor tak nol $\mathbf{v}$ (*eigenvector*) yang memenuhi $A\mathbf{v} = \lambda\mathbf{v}$. Karena $\mathbf{v} \neq \mathbf{0}$ mensyaratkan sistem homogen $(A - \lambda I)\mathbf{v} = \mathbf{0}$ memiliki solusi non-trivial, matriks $(A - \lambda I)$ harus singular: $\det(A - \lambda I) = 0$.

### Dua cek cepat anti-salah hitung (Invarian Trace & Determinan)

Setelah memperoleh semua akar karakteristik $\lambda_1, \lambda_2, \dots, \lambda_n$ (termasuk multiplisitasnya), selalu lakukan dua pemeriksaan instan berikut:

1. **Jumlah nilai eigen sama dengan trace matriks:** $\lambda_1 + \lambda_2 + \dots + \lambda_n = \operatorname{tr}(A) = \sum_{i=1}^n a_{ii}$.
2. **Hasil kali nilai eigen sama dengan determinan matriks:** $\lambda_1 \lambda_2 \cdots \lambda_n = \det(A)$.

Khusus untuk matriks **simetris real** ($A^T = A$), seluruh nilai eigennya dijamin **bilangan real**, dan vektor eigen dari nilai eigen yang berbeda pasti **saling ortogonal** ($\mathbf{v}_i^T \mathbf{v}_j = 0$).

Referensi: [MS2102 Bab 3 Aljabar Linier dan Matriks, hlm. 51 sampai 55](https://drive.google.com/file/d/1t5g_1PViU8FrE-HwGZ5zD_-oVPfWXQDt/view).`,
    microUnits: [
      microUnit(
        'alpd-m4-u1',
        'Memanfaatkan sifat trace dan determinan pada polinomial karakteristik kubik',
        'Pada matriks $3\\times 3$ yang salah satu nilai eigennya diberikan (seperti UTS WF2102 2024 No. 2 dengan $\\lambda_1 \\approx -6{,}08$), kamu bisa langsung menurunkan polinomial derajat 3 menjadi kuadratik dengan pembagian sintetis (Horner) lalu cek jumlah akar terhadap $\\operatorname{tr}(A)$.',
        tex`Untuk matriks $2\times 2$, persamaan karakteristik langsung berbentuk $$\lambda^2 - \operatorname{tr}(A)\lambda + \det(A) = 0.$$ Untuk $3\times 3$, faktorkan $(\lambda - \lambda_1)$ untuk memperoleh persamaan kuadrat bagi $\lambda_2, \lambda_3$.`,
        'Vektor eigen tidak pernah tunggal secara panjang: jika $\\mathbf{v}$ vektor eigen, maka $c\\mathbf{v}$ ($c \\neq 0$) juga vektor eigen untuk $\\lambda$ yang sama.',
        mcq(
          'alpd-m4-u1-q',
          'Matriks $A = \\begin{bmatrix}3 & 2\\\\ 2 & 3\\end{bmatrix}$ memiliki $\\operatorname{tr}(A) = 6$ dan $\\det(A) = 5$. Manakah pasangan nilai eigennya?',
          [
            {
              id: 'a',
              label: '$\\lambda_1 = 1$ dan $\\lambda_2 = 5$',
              feedback: 'Tepat. $1 + 5 = 6 = \\operatorname{tr}(A)$ dan $1 \\times 5 = 5 = \\det(A)$.',
            },
            {
              id: 'b',
              label: '$\\lambda_1 = 2$ dan $\\lambda_2 = 3$',
              feedback: 'Jumlahnya $5 \\neq 6$ dan hasil kalinya $6 \\neq 5$.',
              misconceptionTag: 'entries-as-eigenvalues',
            },
            {
              id: 'c',
              label: '$\\lambda_1 = -1$ dan $\\lambda_2 = -5$',
              feedback: 'Hasil kalinya benar $5$, tetapi jumlahnya $-6 \\neq +6$.',
              misconceptionTag: 'charpoly-sign-error',
            },
          ],
          'a',
          'Persamaan karakteristiknya $\\lambda^2 - 6\\lambda + 5 = (\\lambda - 1)(\\lambda - 5) = 0$, sehingga $\\lambda = 1$ dan $\\lambda = 5$.',
        ),
      ),
    ],
    derivations: [
      {
        id: 'alpd-m4-d1',
        title: 'Bukti singkat ortogonalitas vektor eigen matriks simetris',
        content: tex`Misalkan $A^T = A$, $A\mathbf{v}_1 = \lambda_1\mathbf{v}_1$, dan $A\mathbf{v}_2 = \lambda_2\mathbf{v}_2$ dengan $\lambda_1 \neq \lambda_2$. Maka:
$$\lambda_1 (\mathbf{v}_1^T \mathbf{v}_2) = (A\mathbf{v}_1)^T \mathbf{v}_2 = \mathbf{v}_1^T A^T \mathbf{v}_2 = \mathbf{v}_1^T A \mathbf{v}_2 = \lambda_2 (\mathbf{v}_1^T \mathbf{v}_2).$$
Jadi $(\lambda_1 - \lambda_2)(\mathbf{v}_1^T \mathbf{v}_2) = 0$. Karena $\lambda_1 \neq \lambda_2$, wajib berlaku $\mathbf{v}_1^T \mathbf{v}_2 = 0$.`,
      },
    ],
    checkpoints: [
      'Saya dapat menyusun $\\det(A - \\lambda I) = 0$ dan memverifikasi akar dengan trace serta determinan.',
      'Saya dapat menyelesaikan $(A - \\lambda I)\\mathbf{v} = \\mathbf{0}$ untuk memperoleh vektor eigen tak nol.',
    ],
  }),

  m5: material({
    id: 'alpd-m5-material',
    slug: 'diagonalisasi-matriks',
    title: 'Diagonalisasi matriks dan diagonalisasi ortogonal',
    estimatedMinutes: 18,
    tags: ['diagonalisasi', 'matriks modal', 'matriks ortogonal', 'pangkat matriks'],
    examHook: {
      prompt:
        'Menghitung $e^{At}$ secara langsung lewat deret tak hingga sangat melelahkan. Bagaimana diagonalisasi $A = PDP^{-1}$ mengubah perhitungan $e^{At}$ dan $A^k$ menjadi operasi elemen diagonal biasa?',
      targetOutcome:
        'Kamu dapat memeriksa syarat keterdiagonalan matriks, menyusun matriks modal $P$ dan diagonal $D$, serta memanfaatkan diagonalisasi untuk menghitung $A^k$ dan $e^{At}$.',
    },
    keyFormula: {
      label: 'Faktorisasi diagonalisasi dan aplikasinya',
      latex: tex`A = P D P^{-1} \implies A^k = P D^k P^{-1},\qquad e^{At} = P e^{Dt} P^{-1}`,
      note: 'Kolom ke-$j$ matriks $P$ adalah vektor eigen $\\mathbf{v}_j$ yang bersesuaian dengan elemen diagonal ke-$j$ ($\\lambda_j$) pada matriks $D$. Urutan kolom $P$ dan urutan $\\lambda_j$ pada $D$ wajib konsisten.',
    },
    body: tex`Matriks persegi $A \in \mathbb{R}^{n\times n}$ disebut **dapat didiagonalisasi** (*diagonalizable*) jika terdapat matriks invertible $P$ dan matriks diagonal $D$ sehingga $P^{-1}AP = D$, atau setara dengan $A = PDP^{-1}$.

Syarat perlu dan cukup agar $A$ dapat didiagonalisasi adalah $A$ memiliki **$n$ vektor eigen yang bebas linier** (multiplisitas geometri sama dengan multiplisitas aljabar untuk setiap nilai eigen). Secara khusus:
- Jika semua $n$ nilai eigen **real dan berbeda**, $A$ dapat didiagonalisasi atas $\mathbb{R}$. Jika perlu bilangan kompleks, nyatakan bahwa diagonalisasi berlangsung atas $\mathbb{C}$.
- Jika $A$ **simetris real** ($A^T = A$), $A$ selalu dapat didiagonalisasi secara **ortogonal**: pilih vektor eigen satuan yang saling ortogonal sebagai kolom $P$, sehingga $P^{-1} = P^T$ dan $A = PDP^T$.

Referensi: [MS2102 Bab 3 Aljabar Linier dan Matriks, hlm. 51 sampai 55](https://drive.google.com/file/d/1t5g_1PViU8FrE-HwGZ5zD_-oVPfWXQDt/view); [UTS WF2102 2024 No. 2(c)](https://drive.google.com/file/d/1eN2C0S59aMbpu0gds41-Bp4NhH04s-ur/view); [UAS WF2102 2025 No. 3(b)](https://drive.google.com/file/d/1rSqIOSYuWSoVXQizGWJ8-BgErNgzugx-/view).`,
    microUnits: [
      microUnit(
        'alpd-m5-u1',
        'Menjaga konsistensi urutan kolom $P$ dan diagonal $D$',
        'Kesalahan paling umum dalam diagonalisasi adalah menukar urutan $\\lambda_1, \\lambda_2$ di $D$ tanpa ikut menukar kolom vektor eigen di $P$, atau lupa menormalisasi vektor eigen saat ingin memakai $P^{-1} = P^T$.',
        tex`Jika $P = [\mathbf{v}_1\;\mathbf{v}_2\;\dots\;\mathbf{v}_n]$, maka $AP = [\lambda_1\mathbf{v}_1\;\dots\;\lambda_n\mathbf{v}_n] = PD$. Untuk diagonalisasi ortogonal, wajib normalkan $\hat{\mathbf{v}}_j = \mathbf{v}_j / \|\mathbf{v}_j\|$ agar $P^T P = I$.`,
        'Untuk matriks tak simetris, $P^{-1} \\neq P^T$ meskipun vektor eigennya dinormalisasi; hitung $P^{-1}$ secara eksplisit.',
        mcq(
          'alpd-m5-u1-q',
          'Matriks simetris $B = \\begin{bmatrix}3 & 2\\\\ 2 & 3\\end{bmatrix}$ memiliki vektor eigen ortogonal $\\mathbf{v}_1 = [1, 1]^T$ dan $\\mathbf{v}_2 = [-1, 1]^T$. Jika kamu menyusun $P = \\begin{bmatrix}1 & -1\\\\ 1 & 1\\end{bmatrix}$ tanpa normalisasi, apakah $P^T B P = D$ berlaku?',
          [
            {
              id: 'a',
              label: 'Tidak, karena $P^T P = 2I \\neq I$, sehingga $P^{-1} = \\frac{1}{2}P^T$, bukan $P^T$.',
              feedback: 'Tepat. Tanpa normalisasi, $P^T B P = 2D$, bukan $D$. Bagilah tiap kolom dengan $\\sqrt{2}$ agar $P$ ortogonal.',
            },
            {
              id: 'b',
              label: 'Ya, asalkan kedua kolomnya sudah saling tegak lurus.',
              feedback: 'Tegak lurus saja tidak cukup; panjang tiap kolom harus $1$ (ortonormal) agar $P^T = P^{-1}$.',
              misconceptionTag: 'orthogonal-without-unit-norm',
            },
          ],
          'a',
          'Matriks ortogonal mensyaratkan kolom-kolom **ortonormal** ($P^T P = I$), sehingga setiap vektor eigen harus dibagi panjang Euclidean-nya.',
        ),
      ),
    ],
    derivations: [
      {
        id: 'alpd-m5-d1',
        title: 'Mengapa $e^{At} = P e^{Dt} P^{-1}$?',
        content: tex`Dari definisi deret pangkat matriks $e^{At} = \sum_{k=0}^{\infty} \frac{(At)^k}{k!}$, substitusikan $A^k = P D^k P^{-1}$:
$$e^{At} = \sum_{k=0}^{\infty} \frac{t^k}{k!} P D^k P^{-1} = P \left(\sum_{k=0}^{\infty} \frac{(Dt)^k}{k!}\right) P^{-1} = P \operatorname{diag}\!\left(e^{\lambda_1 t},\dots,e^{\lambda_n t}\right) P^{-1}.$$`,
      },
    ],
    checkpoints: [
      'Saya selalu mengecek kecocokan urutan kolom $P$ terhadap elemen diagonal $D$.',
      'Saya menormalisasi vektor eigen matriks simetris agar dapat menggunakan $P^{-1} = P^T$.',
    ],
  }),

  m6: material({
    id: 'alpd-m6-material',
    slug: 'fungsi-kuadrat-dan-bentuk-kanonik',
    title: 'Fungsi kuadrat, simetrisasi matriks, dan reduksi ke sumbu utama',
    estimatedMinutes: 18,
    tags: ['fungsi kuadrat', 'quadratic form', 'simetrisasi', 'sumbu utama', 'definit'],
    examHook: {
      prompt:
        'Pada UTS WF2102 2024 No. 2, matriks $A$ pada $Q(\\mathbf{x}) = \\mathbf{x}^T A \\mathbf{x}$ tidak simetris! Bagaimana cara membentuk matriks simetris $B$ yang menghasilkan fungsi kuadrat yang persis sama, lalu menghilangkan seluruh suku silang $x_i x_j$?',
      targetOutcome:
        'Kamu dapat mengekspansi $Q(\\mathbf{x}) = \\mathbf{x}^T A \\mathbf{x}$, menyimetrisasikan $A$ menjadi $B = \\frac{1}{2}(A + A^T)$, dan mengubah $Q$ ke bentuk diagonal $Q(\\mathbf{y}) = \\mathbf{y}^T D \\mathbf{y}$.',
    },
    keyFormula: {
      label: 'Simetrisasi & diagonalisasi bentuk kuadrat (Teorema Sumbu Utama)',
      latex: tex`B = \frac{1}{2}(A + A^T),\qquad \mathbf{x} = P\mathbf{y} \implies Q(\mathbf{x}) = \mathbf{x}^T B \mathbf{x} = \mathbf{y}^T D \mathbf{y} = \sum_{i=1}^{n} \lambda_i y_i^2`,
      note: 'Matriks $P$ adalah matriks ortogonal ($P^T P = I$) yang kolom-kolomnya berupa vektor eigen satuan dari matriks simetris $B$, sehingga $\\mathbf{y} = P^T \\mathbf{x}$.',
    },
    body: tex`Fungsi kuadrat (bentuk kuadratik) $Q(\mathbf{x}) = \mathbf{x}^T A \mathbf{x} = \sum_{i=1}^n \sum_{j=1}^n a_{ij} x_i x_j$ muncul luas pada energi potensial pegas, energi kinetik sistem multi-derajat kebebasan, dan uji optimasi multivariabel.

Karena suku silang $x_i x_j$ dan $x_j x_i$ identik pada bilangan real, kontribusinya adalah $(a_{ij} + a_{ji}) x_i x_j$. Oleh sebab itu, kita selalu mengganti $A$ tak simetris dengan **matriks simetris unik** $B = \frac{1}{2}(A + A^T)$ sehingga $b_{ii} = a_{ii}$ dan $b_{ij} = b_{ji} = \frac{1}{2}(a_{ij} + a_{ji})$.

### Klasifikasi sifat bentuk kuadrat dari nilai eigen $B$

| Tanda Seluruh Nilai Eigen $\lambda_i$ | Sifat Bentuk Kuadrat $Q(\mathbf{x})$ | Makna Geometris / Energi |
| --- | --- | --- |
| Semua $\lambda_i > 0$ | **Definit positif** ($Q > 0$ untuk $\mathbf{x}\neq\mathbf{0}$) | Minimum ketat di titik asal; $Q=c>0$ membentuk elipsoida |
| Semua $\lambda_i < 0$ | **Definit negatif** ($Q < 0$ untuk $\mathbf{x}\neq\mathbf{0}$) | Maksimum lokal |
| Campuran positif dan negatif | **Tak definit (indefinite)** | Titik pelana (*saddle*) / hiperboloida |
| Semua $\lambda_i \ge 0$ (ada $\lambda_i = 0$) | **Semidefinit positif** | Ada arah dengan nilai kuadrat nol |
| Semua $\lambda_i \le 0$ (ada $\lambda_i = 0$) | **Semidefinit negatif** | Nilainya tidak positif dan ada arah nol |

Referensi: [UTS WF2102 2024 No. 2](https://drive.google.com/file/d/1eN2C0S59aMbpu0gds41-Bp4NhH04s-ur/view); [MS2102 Bab 3 Aljabar Linier dan Matriks, hlm. 10 sampai 11, 51 sampai 55](https://drive.google.com/file/d/1t5g_1PViU8FrE-HwGZ5zD_-oVPfWXQDt/view).`,
    microUnits: [
      microUnit(
        'alpd-m6-u1',
        'Mengapa matriks $A$ harus disimetrisasikan sebelum dicari nilai eigennya',
        'Dua matriks berbeda dapat menghasilkan polinomial $Q(\\mathbf{x})$ yang sama, tetapi hanya matriks simetris $B = \\frac{1}{2}(A + A^T)$ yang menjamin diagonalisasi ortogonal $\\mathbf{x} = P\\mathbf{y}$ dengan $P^T = P^{-1}$.',
        tex`Untuk skalar $Q(\mathbf{x}) = \mathbf{x}^T A \mathbf{x}$, berlaku $Q^T = Q$, sehingga $\mathbf{x}^T A \mathbf{x} = \mathbf{x}^T A^T \mathbf{x} = \mathbf{x}^T \left(\frac{A + A^T}{2}\right)\mathbf{x}$.`,
        'Jangan pernah mengambil nilai eigen langsung dari matriks $A$ yang tidak simetris untuk mereduksi bentuk kuadrat ke bentuk diagonal $\\mathbf{y}^T D \\mathbf{y}$.',
        mcq(
          'alpd-m6-u1-q',
          'Diberikan $A = \\begin{bmatrix}4 & -1\\\\ 5 & -5\\end{bmatrix}$ untuk $Q(\\mathbf{x}) = \\mathbf{x}^T A \\mathbf{x}$. Berapakah entri luar diagonal $b_{12} = b_{21}$ pada matriks simetris $B$?',
          [
            {
              id: 'a',
              label: '$2$',
              feedback: 'Tepat. $b_{12} = \\frac{1}{2}(-1 + 5) = 2$, sesuai dengan suku silang $(-1+5)x_1 x_2 = 4x_1 x_2 = 2(2)x_1 x_2$.',
            },
            {
              id: 'b',
              label: '$4$',
              feedback: 'Lupa membagi dua; $4$ adalah koefisien total $x_1 x_2$, sedangkan pada matriks simetris dibagi rata ke $b_{12}$ dan $b_{21}$.',
              misconceptionTag: 'forgot-half-cross-term',
            },
            {
              id: 'c',
              label: '$-3$',
              feedback: 'Keliru menghitung selisih $\\frac{-1-5}{2}$ alih-alih rata-rata $\\frac{-1+5}{2}$.',
              misconceptionTag: 'skew-symmetric-instead-symmetric',
            },
          ],
          'a',
          'Suku silang total adalah $(a_{12} + a_{21})x_1 x_2 = 4x_1 x_2$, sehingga entri simetrisnya $b_{12} = b_{21} = 4/2 = 2$.',
        ),
      ),
    ],
    derivations: [
      {
        id: 'alpd-m6-d1',
        title: 'Verifikasi kesamaan nilai $Q(\\mathbf{x}) = Q(\\mathbf{y})$',
        content: tex`Karena $B = P D P^T$ dan transformasi variabel baru adalah $\mathbf{x} = P\mathbf{y} \iff \mathbf{y} = P^T \mathbf{x}$, maka untuk sembarang vektor numerik $\mathbf{x}_0$:
$$Q(\mathbf{x}_0) = \mathbf{x}_0^T B \mathbf{x}_0 = (P\mathbf{y}_0)^T (P D P^T) (P\mathbf{y}_0) = \mathbf{y}_0^T D \mathbf{y}_0 = \lambda_1 y_1^2 + \lambda_2 y_2^2 + \dots + \lambda_n y_n^2.$$`,
      },
    ],
    checkpoints: [
      'Saya dapat membentuk matriks simetris $B = \\frac{1}{2}(A + A^T)$ dari $Q(\\mathbf{x}) = \\mathbf{x}^T A \\mathbf{x}$.',
      'Saya dapat mentransformasi $\\mathbf{x} = P\\mathbf{y}$ dengan $P$ ortogonal dan mengecek kesamaan nilai $Q(\\mathbf{x}) = Q(\\mathbf{y})$.',
    ],
  }),

  m7: material({
    id: 'alpd-m7-material',
    slug: 'solusi-persamaan-diferensial-biasa-tunggal',
    title: 'Solusi PDB tunggal: orde satu, orde dua, dan transformasi Laplace',
    estimatedMinutes: 28,
    tags: [
      'PDB orde satu',
      'separable',
      'eksak',
      'faktor integrasi',
      'kandidat solusi',
      'koefisien tak tentu',
      'variasi parameter',
      'transformasi Laplace',
    ],
    examHook: {
      prompt:
        'UAS WF2102 2025 No. 1 sampai 2 menguji lima metode sekaligus: faktor integrasi, koefisien tak tentu, variasi parameter, transformasi Laplace, dan kandidat solusi. Bagaimana memilih metode yang tepat dan menghindari jebakan resonansi akar?',
      targetOutcome:
        'Kamu dapat menyelesaikan PDB orde satu (separable, eksak, faktor integrasi) dan PDB orde dua (kandidat solusi, koefisien tak tentu, variasi parameter, serta transformasi Laplace) dengan tepat.',
    },
    keyFormula: {
      label: 'Struktur solusi total PDB linier & transformasi Laplace turunan',
      latex: tex`y(t) = y_h(t) + y_p(t),\qquad \mathcal{L}\{y''\} = s^2 Y(s) - s\,y(0) - y'(0)`,
      note: 'Untuk PDB linier, kondisi awal selalu disubstitusikan ke solusi **total** $y(t) = y_h(t) + y_p(t)$, bukan ke $y_h(t)$ saja.',
    },
    body: tex`Pemilihan metode penyelesaian Persamaan Diferensial Biasa (PDB) tunggal bergantung pada **orde**, **kelinieran**, dan **bentuk fungsi pemaksa** $g(t)$ di ruas kanan.

### Peta keputusan metode PDB tunggal

| Kelas PDB | Bentuk Baku | Metode Utama |
| --- | --- | --- |
| Orde 1 mampu pisah (*Separable*) | $g(y)\,dy = f(x)\,dx$ | Integrasi langsung kedua ruas |
| Orde 1 eksak (*Exact DE*) | $M(x,y)\,dx + N(x,y)\,dy = 0$, $\frac{\partial M}{\partial y} = \frac{\partial N}{\partial x}$ | Cari fungsi potensial $u(x,y) = C$ |
| Orde 1 linier | $y' + P(t)y = Q(t)$ | **Faktor integrasi** $\mu(t) = e^{\int P(t)\,dt}$ |
| Orde 2 homogen koefisien konstan | $ay'' + by' + cy = 0$ | **Kandidat solusi** $y = e^{rt} \to ar^2 + br + c = 0$ |
| Orde 2 non-homogen ($g(t)$ polinomial, eksponensial, $\sin/\cos$) | $ay'' + by' + cy = g(t)$ | **Koefisien tak tentu** (*undetermined coefficients*; cek aturan modifikasi!) |
| Orde 2 non-homogen umum | $y'' + p(t)y' + q(t)y = g(t)$ | **Variasi parameter** (Lagrange) via Wronskian $W(y_1, y_2)$ |
| Masalah Nilai Awal (MNA) / sinyal tak kontinu | Koefisien konstan + $y(0), y'(0)$ | **Transformasi Laplace** $\to$ aljabar $s \to$ pecahan parsial $\to \mathcal{L}^{-1}$ |

Referensi: [MS2102 Bab 6 PDB, hlm. 6 sampai 31](https://drive.google.com/file/d/1g2Xd_slCb-9HBxwhG02rJ4szuNr0MKxt/view); [MS2102 Bab 7 Transformasi Laplace, hlm. 2 sampai 14](https://drive.google.com/file/d/1Obo6PC8_kA8en6fbjZZ_G8zHwbNdXmqz/view); [UAS WF2102 2025 hlm. 2 (Tabel Laplace)](https://drive.google.com/file/d/1rSqIOSYuWSoVXQizGWJ8-BgErNgzugx-/view).`,
    microUnits: [
      microUnit(
        'alpd-m7-u4',
        'Memisahkan variabel tanpa kehilangan solusi konstan',
        'Kita bisa mengintegralkan tiap ruas saat variabelnya sudah terpisah. Sebelum membagi dengan fungsi yang memuat $y$, cek apakah fungsi itu bisa bernilai nol.',
        tex`Untuk $y'=f(x)g(y)$ dan $g(y)\neq0$, pisahkan menjadi $\frac{dy}{g(y)}=f(x)\,dx$. Jika $g(c)=0$, periksa juga solusi konstan $y=c$ pada persamaan awal.`,
        'Pembagian hanya berlaku pada selang tempat penyebut tidak nol. Solusi konstan yang hilang saat pembagian tetap harus kamu uji.',
        mcq(
          'alpd-m7-u4-q',
          tex`Seorang siswa membagi $y'=2xy$ dengan $y$, lalu menyatakan $y=0$ bukan solusi. Apa yang perlu ia perbaiki?`,
          [
            { id: 'a', label: 'Uji $y=0$ pada persamaan awal; solusi itu sah walau pembagian melarang $y=0$.', feedback: 'Tepat. Kedua ruas persamaan awal bernilai nol saat $y=0$.' },
            { id: 'b', label: 'Buang $y=0$ karena penyebut tidak boleh nol.', feedback: 'Larangan itu berlaku pada langkah pembagian, bukan pada persamaan awal.', misconceptionTag: 'lost-equilibrium-on-division' },
          ],
          'a',
          tex`Untuk $y\neq0$, integrasi memberi $\ln|y|=x^2+C$. Keluarga $y=Ce^{x^2}$ juga memuat solusi $y=0$ saat $C=0$.`,
        ),
      ),
      microUnit(
        'alpd-m7-u5',
        'Mencari fungsi yang turunannya membentuk PDB eksak',
        'Pada PDB eksak, kedua suku berasal dari turunan satu fungsi. Kita mencari fungsi itu, lalu menulis nilainya sebagai konstanta sepanjang solusi.',
        tex`Untuk $M\,dx+N\,dy=0$, cari $F$ dengan $F_x=M$ dan $F_y=N$. Pada daerah terbuka yang terhubung sederhana, turunan parsial kontinu dan $M_y=N_x$ menjamin adanya $F$. Integrasikan $M$ terhadap $x$: $F=\int M\,dx+h(y)$, lalu cocokkan $F_y=N$.`,
        'Saat mengintegralkan terhadap $x$, $y$ tetap konstan. Suku $h(y)$ bisa berupa fungsi $y$, bukan hanya konstanta angka.',
        mcq(
          'alpd-m7-u5-q',
          tex`Untuk $(2xy+3)\,dx+(x^2-4y)\,dy=0$, integrasi terhadap $x$ memberi $F=x^2y+3x+h(y)$. Apa langkah berikutnya?`,
          [
            { id: 'a', label: tex`Cocokkan $F_y=x^2+h'(y)$ dengan $x^2-4y$, sehingga $h'(y)=-4y$.`, feedback: 'Tepat. Pencocokan ini memastikan fungsi $F$ juga menghasilkan suku $dy$ yang benar.' },
            { id: 'b', label: 'Langsung tetapkan $h(y)=0$ karena konstanta integrasi tidak penting.', feedback: 'Suku $h(y)$ memuat bagian yang tidak muncul saat turunan terhadap $x$. Menghapusnya bisa mengubah PDB.', misconceptionTag: 'constant-instead-of-function' },
          ],
          'a',
          tex`Integrasi $h'(y)=-4y$ memberi $h=-2y^2$. Jadi keluarga solusi implisitnya $x^2y+3x-2y^2=C$.`,
        ),
      ),
      microUnit(
        'alpd-m7-u1',
        'Faktor integrasi untuk PDB orde satu',
        'Untuk $y\' + P(t)y = Q(t)$, mengalikan kedua ruas dengan faktor integrasi $\\mu(t) = e^{\\int P(t)\\,dt}$ memaksa ruas kiri menjadi turunan hasil kali tepat $\\frac{d}{dt}[\\mu(t)y]$.',
        tex`$$\frac{d}{dt}\!\big[\mu(t)\,y(t)\big] = \mu(t)\,Q(t) \implies y(t) = \frac{1}{\mu(t)}\left(\int \mu(t)\,Q(t)\,dt + C\right).$$ Untuk $M\,dx+N\,dy=0$ yang belum eksak, jika $R=(M_y-N_x)/N$ hanya memuat $x$, pilih $\mu(x)=e^{\int R(x)\,dx}$ pada daerah $N\neq0$. Jika $S=(N_x-M_y)/M$ hanya memuat $y$, pilih $\mu(y)=e^{\int S(y)\,dy}$ pada daerah $M\neq0$. Cek ulang keeksakan setelah mengalikan seluruh persamaan.`,
        'Pastikan koefisien $y\'$ sudah dinormalisasi menjadi $1$ sebelum membaca $P(t)$ dan $Q(t)$.',
        mcq(
          'alpd-m7-u1-q',
          'Untuk PDB $y\' + 3y = 9t$, apakah faktor integrasi $\\mu(t)$ yang tepat?',
          [
            {
              id: 'a',
              label: '$\\mu(t) = e^{3t}$',
              feedback: 'Tepat. $P(t) = 3 \\implies \\mu(t) = e^{\\int 3\\,dt} = e^{3t}$.',
            },
            {
              id: 'b',
              label: '$\\mu(t) = e^{-3t}$',
              feedback: 'Tanda eksponen terbalik; $P(t) = +3$, bukan $-3$.',
              misconceptionTag: 'integrating-factor-sign',
            },
            {
              id: 'c',
              label: '$\\mu(t) = e^{9t^2/2}$',
              feedback: 'Faktor integrasi dibentuk dari $P(t)$ (koefisien $y$), bukan dari ruas kanan $Q(t)$.',
              misconceptionTag: 'integrating-factor-rhs',
            },
          ],
          'a',
          'Koefisien $y$ adalah $P(t) = 3$, sehingga $\\mu(t) = e^{\\int 3\\,dt} = e^{3t}$.',
        ),
      ),
      microUnit(
        'alpd-m7-u2',
        'Aturan modifikasi koefisien tak tentu & rumus variasi parameter',
        'Jika tebakan dasar $y_p$ sudah muncul di solusi homogen $y_h$, substitusi langsung akan menghasilkan $0 = g(t)$. Kalikan tebakan dengan $t$ (atau $t^2$ bila akar kembar) hingga tidak lagi saling bergantung dengan $y_h$.',
        tex`Untuk variasi parameter pada $y'' + p(t)y' + q(t)y = g(t)$ dengan basis homogen $y_1, y_2$ dan Wronskian $W = y_1 y_2' - y_2 y_1'$: $$y_p(t) = -y_1 \int \frac{y_2 g(t)}{W}\,dt + y_2 \int \frac{y_1 g(t)}{W}\,dt.$$`,
        'Rumus variasi parameter di atas mewajibkan koefisien $y\'\'$ bernilai **$1$**. Jika soal berbentuk $ay\'\' + by\' + cy = f(t)$, bagi seluruh persamaan dengan $a$ terlebih dahulu.',
        mcq(
          'alpd-m7-u2-q',
          'PDB $y\'\' + 5y\' - 14y = e^{2t}$ memiliki persamaan karakteristik $(r + 7)(r - 2) = 0$. Tebakan $y_p$ mana yang benar untuk metode koefisien tak tentu?',
          [
            {
              id: 'a',
              label: '$y_p(t) = A t e^{2t}$',
              feedback: 'Tepat. Karena $e^{2t}$ sudah menjadi bagian $y_h$ dengan multiplisitas 1, tebakan dikalikan $t$.',
            },
            {
              id: 'b',
              label: '$y_p(t) = A e^{2t}$',
              feedback: 'Gagal karena $e^{2t}$ adalah solusi homogen sehingga ruas kiri menjadi nol.',
              misconceptionTag: 'missed-modification-rule',
            },
            {
              id: 'c',
              label: '$y_p(t) = A t^2 e^{2t}$',
              feedback: 'Faktor $t^2$ hanya diperlukan jika $r = 2$ adalah akar kembar (multiplisitas 2).',
              misconceptionTag: 'over-multiplied-t',
            },
          ],
          'a',
          'Karena $r = 2$ adalah akar tunggal persamaan karakteristik, aturan modifikasi mengalikan tebakan dasar $Ae^{2t}$ dengan $t$ menjadi $Ate^{2t}$.',
        ),
      ),
      microUnit(
        'alpd-m7-u3',
        'Transformasi Laplace untuk MNA dan sinyal sepotong-sepotong',
        'Transformasi Laplace mengubah turunan terhadap waktu menjadi perkalian dengan $s$ dan langsung memasukkan kondisi awal $y(0), y\'(0)$ ke dalam persamaan aljabar.',
        tex`$$\mathcal{L}\{f(t)\} = F(s) = \int_0^\infty f(t)e^{-st}\,dt,\qquad \mathcal{L}\{u_s(t - a)g(t - a)\} = e^{-as}G(s).$$`,
        'Ketika melakukan inversi Laplace pada suku kuadrat tak terfaktorkan seperti $(s + a)^2 + b^2$, lengkapi kuadrat sempurna agar cocok dengan pasangan $e^{-at}\\cos(bt)$ dan $e^{-at}\\sin(bt)$.',
        mcq(
          'alpd-m7-u3-q',
          'Pada $\\ddot{x} + 4\\dot{x} + 5x = 8$ dengan $x(0) = 10$ dan $\\dot{x}(0) = 4$, bagaimana bentuk transformasi Laplace ruas kiri?',
          [
            {
              id: 'a',
              label: '$(s^2 + 4s + 5)X(s) - 10s - 44$',
              feedback: 'Tepat. $(s^2 X - 10s - 4) + 4(sX - 10) + 5X = (s^2 + 4s + 5)X(s) - 10s - 44$.',
            },
            {
              id: 'b',
              label: '$(s^2 + 4s + 5)X(s) - 10s - 4$',
              feedback: 'Lupa suku $-4x(0) = -40$ dari transformasi $4\\dot{x}$.',
              misconceptionTag: 'dropped-first-deriv-ic',
            },
            {
              id: 'c',
              label: '$(s^2 + 4s + 5)X(s) - 4s - 10$',
              feedback: 'Posisi $x(0)$ dan $\\dot{x}(0)$ tertukar pada rumus $\\mathcal{L}\\{\\ddot{x}\\} = s^2 X - s x(0) - \\dot{x}(0)$.',
              misconceptionTag: 'swapped-initial-conditions',
            },
          ],
          'a',
          'Gabungkan semua suku kondisi awal: $-sx(0) - \\dot{x}(0) - 4x(0) = -10s - 4 - 40 = -10s - 44$.',
        ),
      ),
    ],
    derivations: [
      {
        id: 'alpd-m7-d2',
        title: 'Contoh lengkap: PDB mampu pisah dengan kondisi awal',
        content: tex`**Contoh latihan:** selesaikan $y'=2xy$ dengan $y(0)=3$. Contoh ini memakai angka latihan, bukan soal ujian tambahan.

1. Karena kondisi awal bukan nol, kita mulai pada selang tempat $y\neq0$. Pisahkan $dy/y=2x\,dx$.
2. Integralkan kedua ruas: $\ln|y|=x^2+C_1$, sehingga $y=Ce^{x^2}$.
3. Masukkan $y(0)=3$ untuk mendapat $C=3$. Jadi $\boxed{y(x)=3e^{x^2}}$.
4. Cek turunan: $y'=6xe^{x^2}=2xy$. Cek juga kondisi awalnya. Solusi konstan $y=0$ memenuhi PDB, tetapi tidak memenuhi $y(0)=3$.

Metode ini memakai pemisahan variabel dan integrasi langsung; kita tidak perlu faktor integrasi untuk bentuk ini.`,
      },
      {
        id: 'alpd-m7-d3',
        title: 'Contoh lengkap: PDB eksak dengan solusi implisit',
        content: tex`**Contoh latihan:** selesaikan $(2xy+3)\,dx+(x^2-4y)\,dy=0$ dengan $y(0)=1$.

1. Ambil $M=2xy+3$ dan $N=x^2-4y$. Karena $M_y=N_x=2x$, persamaan ini eksak pada $\mathbb{R}^2$.
2. Integralkan $M$ terhadap $x$: $F=x^2y+3x+h(y)$. Kita menahan $y$ tetap saat langkah ini.
3. Turunkan terhadap $y$ dan cocokkan dengan $N$: $x^2+h'(y)=x^2-4y$. Jadi $h=-2y^2$.
4. Tulis $F=C$. Kondisi awal memberi $C=-2$, sehingga $\boxed{x^2y+3x-2y^2=-2}$.
5. Turunan total hasil itu kembali memberi $M\,dx+N\,dy=0$. Di $(0,1)$, $F_y=-4\neq0$, sehingga hasil implisit menentukan cabang $y(x)$ di dekat kondisi awal.

Kita cukup menyimpan bentuk implisit; tidak perlu memilih akar kuadrat sebelum cabangnya jelas.`,
      },
      {
        id: 'alpd-m7-d1',
        title: 'Tiga kasus kandidat solusi PDB orde dua homogen $ay\'\' + by\' + cy = 0$',
        content: tex`Substitusi $y = e^{rt}$ menghasilkan $ar^2 + br + c = 0$ dengan diskriminan $\Delta = b^2 - 4ac$:
1. **Akar real berbeda ($r_1 \neq r_2$):** $y_h(t) = C_1 e^{r_1 t} + C_2 e^{r_2 t}$.
2. **Akar real kembar ($r_1 = r_2 = r$):** $y_h(t) = (C_1 + C_2 t)e^{rt}$.
3. **Akar kompleks konjugat ($r = \alpha \pm i\beta$):** $y_h(t) = e^{\alpha t}\big(C_1\cos(\beta t) + C_2\sin(\beta t)\big)$.`,
      },
    ],
    checkpoints: [
      'Saya dapat mengidentifikasi metode tercepat (separable, eksak, faktor integrasi, koefisien tak tentu, variasi parameter, atau Laplace).',
      'Saya selalu mengecek benturan akar pada metode koefisien tak tentu dan mensubstitusi kondisi awal ke solusi total.',
    ],
  }),

  m8: material({
    id: 'alpd-m8-material',
    slug: 'solusi-sistem-persamaan-diferensial-biasa',
    title: 'Solusi sistem PDB: matriks fundamental, eksponensial $e^{At}$, dan variasi parameter',
    estimatedMinutes: 24,
    tags: ['sistem PDB', 'ruang keadaan', 'matriks fundamental', 'matriks eksponensial', 'variasi parameter'],
    examHook: {
      prompt:
        'UAS WF2102 2025 No. 3 sampai 4 menguji pembentukan $e^{At}$ via diagonalisasi serta konversi PDB orde dua ke sistem orde satu lalu menghitung matriks fundamental dan solusi total. Bagaimana seluruh konsep aljabar linear (Bab 1 sampai 5) menyatu di sini?',
      targetOutcome:
        'Kamu dapat mengubah PDB orde tinggi ke sistem PDB orde satu $\\dot{\\mathbf{x}} = A\\mathbf{x} + \\mathbf{g}(t)$, membentuk matriks fundamental $\\Phi(t)$ dan $e^{At}$, serta menghitung solusi totalnya.',
    },
    keyFormula: {
      label: 'Solusi total sistem PDB linier via matriks eksponensial / variasi parameter',
      latex: tex`\mathbf{x}(t) = e^{At}\mathbf{x}(0) + \int_0^t e^{A(t-\tau)}\mathbf{g}(\tau)\,d\tau = \Phi(t)\mathbf{c} + \Phi(t)\int \Phi^{-1}(t)\mathbf{g}(t)\,dt`,
      note: 'Matriks eksponensial $e^{At} = \\Phi(t)\\Phi^{-1}(0)$ merupakan matriks fundamental ternormalisasi yang memenuhi $e^{A\\cdot 0} = I$.',
    },
    body: tex`Untuk PDB linier dengan koefisien konstan, kita bisa menyusun sistem orde satu dengan matriks $A$ tetap. Sistem ini memuat fungsi beserta turunannya dalam satu vektor keadaan:
$$\dot{\mathbf{x}}(t) = A\mathbf{x}(t) + \mathbf{g}(t).$$

Untuk PDB orde dua $y'' + a_1 y' + a_0 y = f(t)$, pilih variabel keadaan $x_1 = y$ dan $x_2 = y'$, sehingga diperoleh $\dot{x}_1 = x_2$ dan $\dot{x}_2 = -a_0 x_1 - a_1 x_2 + f(t)$.

### Dua jalur setara untuk solusi sistem PDB koefisien konstan

1. **Jalur Matriks Eksponensial (Faktor Integrasi Matriks):** Kalikan $\dot{\mathbf{x}} - A\mathbf{x} = \mathbf{g}(t)$ dengan $e^{-At}$ sehingga $\frac{d}{dt}[e^{-At}\mathbf{x}] = e^{-At}\mathbf{g}(t)$. Integrasi dari $0$ ke $t$ langsung memberikan $\mathbf{x}(t) = e^{At}\mathbf{x}(0) + \int_0^t e^{A(t-\tau)}\mathbf{g}(\tau)\,d\tau$.
2. **Jalur Matriks Fundamental & Variasi Parameter:** Jika $A$ memiliki $n$ vektor eigen bebas linier, bentuk $\Phi(t) = \begin{bmatrix}\mathbf{v}_1 e^{\lambda_1 t} & \dots & \mathbf{v}_n e^{\lambda_n t}\end{bmatrix}$, cari $\mathbf{x}_p(t) = \Phi(t)\int \Phi^{-1}(t)\mathbf{g}(t)\,dt$, lalu tentukan vektor konstanta $\mathbf{c}$ dari kondisi awal $\mathbf{x}(0)$.

Untuk $A$ yang tidak dapat didiagonalisasi, matriks eksponensial tetap ada melalui deret pangkat. Untuk koefisien yang berubah terhadap waktu, gunakan matriks fundamental $\Phi(t)$ yang memenuhi $\Phi'(t)=A(t)\Phi(t)$. Rumus variasi parameter tetap berlaku, tetapi $e^{A(t)t}$ umumnya bukan matriks fundamental.

Referensi: [UAS WF2102 2025 No. 3 sampai 4](https://drive.google.com/file/d/1rSqIOSYuWSoVXQizGWJ8-BgErNgzugx-/view); [MS2202 Dinamika Sistem (Kurikulum 2019) UTS 2 2024 No. 5](https://drive.google.com/file/d/1xt3_ekLgoxyhuTozzqbKs1zie8PfybPY/view); [UAS 2024 No. 2](https://drive.google.com/file/d/1xrzvsxZnBxqN6htRJNuIXys3ZQCKjyVO/view).`,
    microUnits: [
      microUnit(
        'alpd-m8-u1',
        'Membedakan matriks fundamental $\\Phi(t)$ dan matriks eksponensial $e^{At}$',
        'Matriks fundamental $\\Phi(t)$ cukup berisi $n$ vektor solusi homogen yang bebas linier sebagai kolomnya (sehingga $\\Phi(0) = P$ belum tentu $I$). Matriks eksponensial $e^{At}$ adalah versi khususnya yang bernilai $I$ pada $t = 0$.',
        tex`Jika $A = P D P^{-1}$, maka $\Phi(t) = P e^{Dt}$ adalah salah satu matriks fundamental, sedangkan $$e^{At} = \Phi(t)\Phi^{-1}(0) = P e^{Dt} P^{-1}.$$`,
        'Jangan langsung mengalikan $\\Phi(t)\\mathbf{x}(0)$ sebagai solusi homogen! Tanpa mengalikan $\\Phi^{-1}(0)$, hasil pada $t=0$ adalah $P\\mathbf{x}(0) \\neq \\mathbf{x}(0)$.',
        mcq(
          'alpd-m8-u1-q',
          'Diketahui $\\Phi(t) = P e^{Dt}$ adalah matriks fundamental sistem $\\dot{\\mathbf{x}} = A\\mathbf{x}$. Manakah rumus yang benar untuk solusi homogen $\\mathbf{x}_h(t)$ yang memenuhi $\\mathbf{x}_h(0) = \\mathbf{x}_0$?',
          [
            {
              id: 'a',
              label: '$\\mathbf{x}_h(t) = \\Phi(t)\\Phi^{-1}(0)\\mathbf{x}_0 = e^{At}\\mathbf{x}_0$',
              feedback: 'Tepat. Pada $t=0$, $\\Phi(0)\\Phi^{-1}(0)\\mathbf{x}_0 = I\\mathbf{x}_0 = \\mathbf{x}_0$.',
            },
            {
              id: 'b',
              label: '$\\mathbf{x}_h(t) = \\Phi(t)\\mathbf{x}_0$',
              feedback: 'Salah karena pada $t=0$ menghasilkan $P\\mathbf{x}_0$, bukan $\\mathbf{x}_0$.',
              misconceptionTag: 'unnormalized-fundamental-matrix',
            },
            {
              id: 'c',
              label: '$\\mathbf{x}_h(t) = e^{Dt}\\mathbf{x}_0$',
              feedback: 'Lupa transformasi balik basis eigen $P$ dan $P^{-1}$.',
              misconceptionTag: 'forgot-modal-basis',
            },
          ],
          'a',
          'Konstanta $\\mathbf{c}$ pada $\\mathbf{x}_h(t) = \\Phi(t)\\mathbf{c}$ memenuhi $\\Phi(0)\\mathbf{c} = \\mathbf{x}_0 \\implies \\mathbf{c} = \\Phi^{-1}(0)\\mathbf{x}_0$.',
        ),
      ),
    ],
    derivations: [
      {
        id: 'alpd-m8-d1',
        title: 'Penurunan faktor integrasi matriks untuk sistem PDB',
        content: tex`Mulai dari $\dot{\mathbf{x}} - A\mathbf{x} = \mathbf{g}(t)$. Kalikan kiri dengan $e^{-At}$ (yang komutatif dengan $A$):
$$e^{-At}\dot{\mathbf{x}} - e^{-At}A\mathbf{x} = \frac{d}{dt}\!\left(e^{-At}\mathbf{x}(t)\right) = e^{-At}\mathbf{g}(t).$$
Integrasikan dari $0$ hingga $t$, lalu kalikan kiri dengan $e^{At}$:
$$e^{-At}\mathbf{x}(t) - \mathbf{x}(0) = \int_0^t e^{-A\tau}\mathbf{g}(\tau)\,d\tau \implies \mathbf{x}(t) = e^{At}\mathbf{x}(0) + \int_0^t e^{A(t-\tau)}\mathbf{g}(\tau)\,d\tau.$$`,
      },
    ],
    checkpoints: [
      'Saya dapat mengonversi PDB orde dua ke sistem orde satu $\\dot{\\mathbf{x}} = A\\mathbf{x} + \\mathbf{g}(t)$.',
      'Saya dapat menyusun $\\Phi(t)$, menghitung $e^{At} = P e^{Dt} P^{-1}$, dan menyelesaikan integral variasi parameter.',
    ],
  }),
};
