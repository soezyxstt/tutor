import type { FormulaSource, ProblemItem } from '@tutor/core';
import { driveFileUrl, tex } from './helpers';

// PDF pages are one-based. The exam photo has a single page.
// A source note distinguishes printed formulas/data from our own derivations.
const files = {
  bab3: ['1t5g_1PViU8FrE-HwGZ5zD_-oVPfWXQDt', 'MS2102 Analisis Teknik Dasar (Kurikulum 2019): Bab 3 Aljabar Linier dan Matriks', 'MS2102 Basic Engineering Analysis (2019 Curriculum): Chapter 3 Linear Algebra and Matrices'],
  bab6: ['1g2Xd_slCb-9HBxwhG02rJ4szuNr0MKxt', 'MS2102 Analisis Teknik Dasar (Kurikulum 2019): Bab 6 Persamaan Diferensial Biasa', 'MS2102 Basic Engineering Analysis (2019 Curriculum): Chapter 6 Ordinary Differential Equations'],
  bab7: ['1Obo6PC8_kA8en6fbjZZ_G8zHwbNdXmqz', 'MS2102 Analisis Teknik Dasar (Kurikulum 2019): Bab 7 Transformasi Laplace', 'MS2102 Basic Engineering Analysis (2019 Curriculum): Chapter 7 Laplace Transforms'],
  anum: ['1ett5MlMqUNJr_6JzUfO19QpF03r0Q0xl', 'MS2201 Analisis Numerik (Kurikulum 2019): Persamaan Aljabar dan Matriks', 'MS2201 Numerical Analysis (2019 Curriculum): Algebraic Equation and Matrix'],
  wfUts24: ['1eN2C0S59aMbpu0gds41-Bp4NhH04s-ur', 'WF2102 Aljabar Linear dan Persamaan Diferensial: Foto UTS 2024 (tajuk cetak WF2101)', 'WF2102 Linear Algebra and Differential Equations: Midterm 2024 Photo (printed header WF2101)'],
  wfUas25: ['1rSqIOSYuWSoVXQizGWJ8-BgErNgzugx-', 'WF2102 Aljabar Linear dan Persamaan Diferensial: UAS 2025 dan Tabel Laplace', 'WF2102 Linear Algebra and Differential Equations: Final 2025 and Laplace Tables'],
  msUts23: ['1trJJeQUc9zkRjQDeJ5bJcjlHnM5ae4Hx', 'MS2102 Analisis Teknik Dasar (Kurikulum 2019): UTS 2023', 'MS2102 Basic Engineering Analysis (2019 Curriculum): Midterm 2023'],
  msUas23: ['1epAmpMkPbFAehI_1QB8EkM4UJlic0eH_', 'MS2102 Analisis Teknik Dasar (Kurikulum 2019): UAS 2023', 'MS2102 Basic Engineering Analysis (2019 Curriculum): Final 2023'],
  dsUts1: ['1xsC1Lyqnf3lJ_bwbAY6qi7nThK8Wn3qu', 'MS2202 Dinamika Sistem (Kurikulum 2019): UTS 1 2024', 'MS2202 System Dynamics (2019 Curriculum): Midterm 1 2024'],
  dsUts2: ['1xt3_ekLgoxyhuTozzqbKs1zie8PfybPY', 'MS2202 Dinamika Sistem (Kurikulum 2019): UTS 2 2024', 'MS2202 System Dynamics (2019 Curriculum): Midterm 2 2024'],
  dsUas: ['1xrzvsxZnBxqN6htRJNuIXys3ZQCKjyVO', 'MS2202 Dinamika Sistem (Kurikulum 2019): UAS 2024', 'MS2202 System Dynamics (2019 Curriculum): Final 2024'],
} as const;

interface LocalizedFormulaSource {
  key: keyof typeof files;
  pages: number[];
  id: string;
  en: string;
}

const src = (key: keyof typeof files, pages: number[], id: string, en: string): LocalizedFormulaSource => ({
  key, pages, id, en,
});

// Keep both languages in one entry so source URLs, page locators, and ordering agree.
const localizedSourcesByStep: Record<string, LocalizedFormulaSource[]> = {
  // WF2102 UTS 2024
  'wf24u4-s1': [
    src('wfUts24', [1], 'Soal No. 4 memberi tiga vektor yang kita susun sebagai kolom.', 'Problem 4 gives the three vectors that we arrange as columns.'),
    src('bab3', [18], 'Halaman ini menjelaskan rank lewat baris bebas linier. Kita menerapkannya pada matriks vektor soal.', 'This page explains rank using independent rows. We apply that idea to the matrix of exam vectors.'),
  ],
  'wf24u4-s2': [src('bab3', [18, 24], 'Sumber membahas rank dan kegunaan determinan. Kita menurunkan relasi antarvektor dari OBE, lalu mengeceknya dengan substitusi.', 'The source covers rank and uses of determinants. We derive the vector relation from row operations and check it by substitution.')],
  'wf24u4-s3': [src('bab3', [18], 'Kita memakai konsep rank dari halaman ini. Basis kolom asli mengikuti hasil OBE kita; halaman ini tidak memberi aturan pemilihan basis.', 'We use the rank concept from this page. The original-column basis follows from our row operations; this page does not give a basis-selection rule.')],

  'wf24u1-s1': [
    src('wfUts24', [1], 'Soal No. 1 memuat suku variabel di ruas kanan.', 'Problem 1 includes variable terms on the right-hand side.'),
    src('bab3', [12, 13], 'Sumber memberi bentuk matriks koefisien dan matriks diperbesar.', 'The source gives the coefficient-matrix form and the augmented matrix.'),
  ],
  'wf24u1-s2': [
    src('bab3', [14, 15, 16, 17], 'Contoh eliminasi Gauss menunjukkan operasi baris dan pertukaran baris.', 'The Gaussian-elimination example shows row operations and row swaps.'),
    src('anum', [3, 4], 'Sumber memberi langkah eliminasi maju, faktor pengali, dan substitusi mundur.', 'The source gives forward elimination, elimination multipliers, and back substitution.'),
  ],
  'wf24u1-s3': [src('anum', [3, 4], tex`Kita menyusun $L$ dari faktor pengali eliminasi pada sumber, lalu mengecek $A=LU$. Faktorisasi ini merupakan penurunan kita.`, tex`We build $L$ from the elimination multipliers in the source, then check $A=LU$. This factorization is our derivation.`)],
  'wf24u1-s4': [src('bab3', [27, 28], 'Sumber menjelaskan determinan melalui eliminasi Gauss dan perubahan determinan saat OBE.', 'The source explains determinants through Gaussian elimination and how row operations affect them.')],

  'wf24u3-s1': [
    src('wfUts24', [1], tex`Soal No. 3 memberi SPL dengan parameter $s$.`, tex`Problem 3 gives the linear system with parameter $s$.`),
    src('bab3', [25], tex`Sumber memberi rumus determinan matriks $2\times2$.`, tex`The source gives the determinant formula for a $2\times2$ matrix.`),
  ],
  'wf24u3-s2': [src('bab3', [29], 'Sumber menjelaskan aturan Cramer untuk menyelesaikan SPL dengan determinan.', "The source explains Cramer's rule for solving a linear system with determinants.")],
  'wf24u3-s3': [src('wfUts24', [1], tex`Soal No. 3(b) meminta $X_2/F_1$. Kita menyatakan asumsi $F_2=0$ untuk menafsirkan rasio sebagai fungsi transfer satu masukan.`, tex`Problem 3(b) asks for $X_2/F_1$. We state $F_2=0$ to interpret this ratio as a single-input transfer function.`)],

  'wf24u2-s1': [
    src('wfUts24', [1], tex`Soal No. 2 memberi $A$ dan $Q(\mathbf{x})=\mathbf{x}^TA\mathbf{x}$.`, tex`Problem 2 gives $A$ and $Q(\mathbf{x})=\mathbf{x}^TA\mathbf{x}$.`),
    src('bab3', [10, 11], tex`Sumber mendefinisikan transpos dan matriks simetris. Kita menurunkan $B=(A+A^T)/2$ dari kesamaan bentuk kuadrat.`, tex`The source defines transpose and symmetric matrices. We derive $B=(A+A^T)/2$ from equality of the quadratic forms.`),
  ],
  'wf24u2-s2': [src('bab3', [51, 52, 53], tex`Sumber memberi persamaan karakteristik $\det(B-\lambda I)=0$.`, tex`The source gives the characteristic equation $\det(B-\lambda I)=0$.`)],
  'wf24u2-s3': [src('bab3', [54, 55], 'Sumber menunjukkan cara mencari nilai dan vektor eigen. Kita menormalisasi vektor dan memeriksa diagonalisasi ortogonal; halaman ini tidak menyajikan rumus diagonalisasi.', 'The source shows how to find eigenvalues and eigenvectors. We normalize the vectors and check orthogonal diagonalization; these pages do not present the diagonalization formula.')],
  'wf24u2-s4': [src('wfUts24', [1], tex`Soal No. 2(d) meminta evaluasi pada $\mathbf{x}=[3,0,-1]^T$.`, tex`Problem 2(d) asks for evaluation at $\mathbf{x}=[3,0,-1]^T$.`)],

  // WF2102 UAS 2025
  'wf25f1-s1': [
    src('wfUas25', [1], 'Soal No. 1(a) memberi persamaan dan syarat awal.', 'Problem 1(a) gives the equation and initial condition.'),
    src('bab6', [10, 11], 'Sumber memberi faktor integrasi untuk PDB linier orde satu.', 'The source gives the integrating factor for a first-order linear ODE.'),
  ],
  'wf25f1-s2': [
    src('wfUas25', [1], 'Soal No. 1(b) memberi persamaan dan syarat awal.', 'Problem 1(b) gives the equation and initial conditions.'),
    src('bab6', [22, 23, 28, 29], 'Sumber memberi persamaan karakteristik dan aturan modifikasi pada metode koefisien tak tentu.', 'The source gives the characteristic equation and the modification rule for undetermined coefficients.'),
  ],
  'wf25f1-s3': [
    src('wfUas25', [1], 'Soal No. 1(c) memberi persamaan dan syarat awal.', 'Problem 1(c) gives the equation and initial conditions.'),
    src('bab6', [31], 'Sumber memberi rumus variasi parameter dengan Wronskian (metode Lagrange).', 'The source gives variation of parameters using the Wronskian (the Lagrange method).'),
  ],

  'wf25f2-s1': [
    src('wfUas25', [1, 2], 'Soal No. 2(a) memberi data. Tabel 3.3.2 memberi sifat transformasi Laplace untuk turunan.', 'Problem 2(a) gives the data. Table 3.3.2 gives the Laplace-transform rules for derivatives.'),
    src('bab7', [8, 9, 14], 'Sumber menjelaskan linearitas, transformasi turunan, dan penerapannya pada PDB.', 'The source explains linearity, derivative transforms, and their use in ODEs.'),
  ],
  'wf25f2-s2': [
    src('wfUas25', [2], 'Tabel 3.3.1 memberi pasangan invers Laplace No. 3, 10, dan 11.', 'Table 3.3.1 gives inverse Laplace pairs 3, 10, and 11.'),
    src('bab7', [12, 13], 'Sumber memuat tabel pasangan transformasi Laplace.', 'The source contains a table of Laplace-transform pairs.'),
  ],
  'wf25f2-s3': [
    src('wfUas25', [1], 'Soal No. 2(b) memberi persamaan dan syarat awal.', 'Problem 2(b) gives the equation and initial conditions.'),
    src('bab6', [22, 23, 28], 'Kita memakai bentuk solusi akar kompleks konjugat dan menambah solusi khusus konstan.', 'We use the complex-conjugate root solution form and add a constant particular solution.'),
  ],

  'wf25f3-s1': [src('wfUas25', [1], 'Soal No. 3 memberi sistem PDB terkopel dan syarat awal.', 'Problem 3 gives the coupled ODE system and initial conditions.')],
  'wf25f3-s2': [src('bab3', [51, 52, 53, 54, 55], tex`Sumber membahas nilai dan vektor eigen. Kita menurunkan $e^{At}=Pe^{Dt}P^{-1}$ dari $A=PDP^{-1}$; rumus eksponensial tidak tercantum pada halaman ini.`, tex`The source covers eigenvalues and eigenvectors. We derive $e^{At}=Pe^{Dt}P^{-1}$ from $A=PDP^{-1}$; these pages do not state the exponential formula.`)],
  'wf25f3-s3': [src('wfUas25', [1], tex`Soal No. 3 memberi $\mathbf{x}(0)=[-1,1]^T$ dan meminta solusi homogen pada bagian (c).`, tex`Problem 3 gives $\mathbf{x}(0)=[-1,1]^T$ and asks for the homogeneous solution in part (c).`)],

  'wf25f4-s1': [src('wfUas25', [1], 'Soal No. 4 memberi PDB orde dua dan syarat awal. Kita menurunkan sistem orde satu dari definisi variabel keadaan.', 'Problem 4 gives the second-order ODE and initial conditions. We derive the first-order system from the state-variable definitions.')],
  'wf25f4-s2': [src('bab3', [51, 52, 53, 54, 55], tex`Sumber memberi dasar nilai dan vektor eigen. Kita menyusun kolom $\Phi(t)$ dari solusi $\mathbf{v}e^{\lambda t}$ dan mengecek $\Phi'=A\Phi$.`, tex`The source gives the eigenvalue and eigenvector method. We build the columns of $\Phi(t)$ from $\mathbf{v}e^{\lambda t}$ and check $\Phi'=A\Phi$.`)],
  'wf25f4-s3': [src('bab6', [31], tex`Sumber memberi variasi parameter untuk PDB tunggal. Kita memperluasnya ke sistem dengan substitusi $\mathbf{x}=\Phi\mathbf{u}$, lalu menurunkan $\mathbf{u}'=\Phi^{-1}\mathbf{g}$.`, tex`The source gives variation of parameters for a scalar ODE. We extend it to the system by substituting $\mathbf{x}=\Phi\mathbf{u}$, then deriving $\mathbf{u}'=\Phi^{-1}\mathbf{g}$.`)],

  // Legacy courses, 2019 Curriculum
  'ms23u1-s1': [
    src('msUts23', [1], tex`Soal No. 1 memberi SPL untuk tegangan $T_1,T_2,T_3$.`, tex`Problem 1 gives the linear system for stresses $T_1,T_2,T_3$.`),
    src('bab3', [12, 13, 16], 'Sumber menunjukkan matriks diperbesar dan pertukaran baris.', 'The source shows augmented matrices and row swaps.'),
  ],
  'ms23u1-s2': [src('bab3', [14, 15, 17], 'Sumber menunjukkan eliminasi Gauss pada kolom pertama dan kedua.', 'The source shows Gaussian elimination in the first and second columns.')],
  'ms23u1-s3': [src('anum', [3, 4], 'Sumber memberi rumus substitusi mundur. Kita mengecek hasil dengan memasukkannya kembali ke SPL soal.', 'The source gives the back-substitution formula. We check the result in the original exam equations.')],

  'ms23f1-s1': [
    src('msUas23', [1], 'Soal No. 1 memberi PDB dan syarat awal.', 'Problem 1 gives the ODE and initial conditions.'),
    src('bab6', [22, 23, 24], 'Sumber memberi solusi homogen PDB orde dua dengan akar kembar.', 'The source gives the homogeneous solution for a second-order ODE with a repeated root.'),
  ],
  'ms23f1-s2': [src('bab6', [28, 29], 'Sumber memberi aturan modifikasi koefisien tak tentu ketika tebakan bertumpang tindih dengan solusi homogen.', 'The source gives the modification rule when an undetermined-coefficients guess overlaps the homogeneous solution.')],
  'ms23f1-s3': [src('msUas23', [1], tex`Kita menerapkan syarat awal $x(0)=x'(0)=0$ dari soal.`, tex`We apply the exam's initial conditions $x(0)=x'(0)=0$.`)],

  'ms23f2-s1': [
    src('msUas23', [1], tex`Grafik No. 2(a) menunjukkan $x(t)$ dari $(0,5)$ sampai $(5,10)$, lalu nol sesudahnya.`, tex`The graph in 2(a) shows $x(t)$ from $(0,5)$ to $(5,10)$, then zero afterwards.`),
    src('bab7', [3, 11], 'Sumber memberi definisi integral Laplace dan aturan pergeseran waktu.', 'The source gives the Laplace-integral definition and the time-shift rule.'),
  ],
  'ms23f2-s2': [
    src('msUas23', [1], 'Soal No. 2(b) memberi PDB orde satu dan syarat awal.', 'Problem 2(b) gives the first-order ODE and initial condition.'),
    src('bab7', [9, 12, 13], 'Sumber memberi transformasi turunan dan tabel pasangan invers Laplace.', 'The source gives derivative transforms and a table of inverse Laplace pairs.'),
  ],

  'ds24u1q2-s1': [
    src('dsUts1', [1], 'Soal No. 2 memberi PDB yang harus selesai tanpa Laplace.', 'Problem 2 gives the ODE and requires a solution without Laplace transforms.'),
    src('bab6', [22, 23, 24], 'Sumber memberi bentuk solusi untuk akar karakteristik kembar.', 'The source gives the solution form for repeated characteristic roots.'),
  ],
  'ds24u1q2-s2': [src('bab6', [28, 29, 30], 'Sumber menjelaskan koefisien tak tentu. Kita memilih suku sinus dan kosinus untuk pemaksa sinusoidal.', 'The source explains undetermined coefficients. We choose sine and cosine terms for the sinusoidal forcing.')],
  'ds24u1q2-s3': [src('bab6', [28], tex`Sumber menjumlahkan solusi homogen dan khusus: $x=x_h+x_p$.`, tex`The source adds the homogeneous and particular solutions: $x=x_h+x_p$.`)],

  'ds24u1q3-s1': [
    src('dsUts1', [1], 'Soal No. 3 memberi persamaan gerak dan meminta fungsi transfer.', 'Problem 3 gives the equation of motion and asks for a transfer function.'),
    src('bab7', [8, 9], 'Kita menerapkan sifat transformasi turunan dari sumber dengan syarat awal nol untuk memperoleh fungsi transfer.', 'We apply the derivative-transform rules with zero initial conditions to obtain the transfer function.'),
  ],
  'ds24u1q3-s2': [
    src('wfUas25', [2], 'Tabel memberi sifat dan pasangan invers transformasi Laplace.', 'The tables give Laplace-transform properties and inverse-transform pairs.'),
    src('bab7', [12, 13, 14], 'Sumber memberi tabel transformasi dan contoh pecahan parsial untuk menyelesaikan PDB.', 'The source gives transform tables and a partial-fraction example for solving an ODE.'),
  ],

  'ds24u2q5-s1': [
    src('dsUts2', [2], 'Soal No. 5 memberi persamaan gerak dengan turunan masukan.', 'Problem 5 gives the equation of motion with an input derivative.'),
    src('bab7', [8, 9], 'Kita menerapkan sifat transformasi turunan untuk menurunkan fungsi transfer pada syarat awal nol.', 'We apply the derivative-transform rules to derive the transfer function with zero initial conditions.'),
  ],
  'ds24u2q5-s2': [src('dsUts2', [2], tex`Soal meminta matriks $A,B,C,D$. Kita menurunkannya dengan variabel bantu; naskah ini memberi soal, bukan rumus penyelesaiannya.`, tex`The exam asks for $A,B,C,D$. We derive them using an auxiliary variable; the exam provides the question, not the solution formula.`)],

  'ds24f2-s1': [
    src('dsUas', [1], 'Soal No. 2 memberi persamaan gerak dan meminta fungsi transfer serta matriks ruang keadaan.', 'Problem 2 gives the equation of motion and asks for a transfer function and state-space matrices.'),
    src('bab7', [8, 9], 'Sumber memberi sifat transformasi turunan. Kita menurunkan fungsi transfer dan sistem orde satu; halaman ini tidak memberi bentuk ruang keadaan.', 'The source gives derivative-transform rules. We derive the transfer function and first-order system; these pages do not give the state-space form.'),
  ],
  'ds24f2-s2': [
    src('dsUas', [1], tex`Soal memberi $x(0)=0$, $x'(0)=1$, $y(0)=0$, dan masukan tangga satuan. Naskah tidak membedakan $0^-$ dan $0^+$.`, tex`The exam gives $x(0)=0$, $x'(0)=1$, $y(0)=0$, and a unit-step input. It does not distinguish $0^-$ from $0^+$.`),
    src('wfUas25', [2], 'Tabel 3.3.1 dan 3.3.2 memberi pasangan transformasi Laplace serta aturan turunan.', 'Tables 3.3.1 and 3.3.2 give Laplace-transform pairs and derivative rules.'),
  ],
};

const sourcesForLanguage = (language: 'id' | 'en'): Record<string, FormulaSource[]> =>
  Object.fromEntries(Object.entries(localizedSourcesByStep).map(([stepId, sources]) => [
    stepId,
    sources.map(({ key, pages, ...notes }) => ({
      label: files[key][language === 'id' ? 1 : 2],
      url: driveFileUrl(files[key][0]),
      pages,
      note: notes[language],
    })),
  ]));

export const formulaSourcesByStep: Record<string, FormulaSource[]> = sourcesForLanguage('id');
export const englishFormulaSourcesByStep: Record<string, FormulaSource[]> = sourcesForLanguage('en');

export function withFormulaSources(problem: ProblemItem): ProblemItem {
  return {
    ...problem,
    steps: problem.steps.map((s) => ({
      ...s,
      formulaSources: s.formulaSources ?? formulaSourcesByStep[s.id],
    })),
  };
}
