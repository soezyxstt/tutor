import type { ProblemItem } from '@tutor/core';
import { mechanicsSpec } from '../simulations/spec';
import { R, check, evidence, reference, step } from './helpers-2025';

const rack: ProblemItem = {
  id: '2025-uts1-q1', kind: 'problem', slug: '2025-uts1-q1',
  title: 'Rak, dua roda gigi, dan batang bertumpu tengah',
  source: 'UTS 1 2025 · Soal 1 · 30%', exam: { term: 'UTS 1', year: 2025, number: 1 },
  difficulty: 'menengah', estimatedMinutes: 20, tags: ['energi', 'massa ekuivalen', 'roda gigi'],
  statement: R`Sebuah rak bermassa $m_1$ bergerak vertikal dan bertaut dengan **dua** roda gigi identik. Setiap roda memiliki jari-jari $r$ dan momen inersia $J_{ro}$. Rak terhubung ke ujung kiri batang seragam bermassa $m_2$ dan panjang $2\ell$. Batang bertumpu pada titik tengah $O$. Pegas $k$ menahan rak, dan pegas $k$ lain menahan ujung kanan batang. Gunakan perpindahan rak $x$ dari posisi setimbang.

**(a)** Turunkan persamaan gerak. **(b)** Tentukan massa dan kekakuan ekuivalen. **(c)** Tentukan frekuensi alami.`,
  given: [R`Massa rak $m_1$; dua roda, masing-masing $(r,J_{ro})$.`, R`Batang panjang $2\ell$, massa $m_2$, dan $J_O=m_2\ell^2/3$.`, R`Dua pegas masing-masing berkekakuan $k$.`],
  asked: R`Persamaan dalam $x$, $m_{\mathrm{eq}}$, $k_{\mathrm{eq}}$, serta $\omega_n$ dan $f_n$.`,
  assumptions: ['Batang kaku; sudut kecil; roda gigi tidak selip pada rak.', 'Tumpuan O tetap di pusat massa batang. Poros roda tetap dan tidak memiliki gesekan.', 'Koordinat x mengukur simpangan dari setimbang statik. Gaya berat dan regangan awal sudah seimbang.', 'Jro pada gambar berlaku untuk setiap roda; gambar menampilkan dua roda.'],
  sourceDetails: evidence('uts1', [1], R`[30%] A rack and gears system is supported by a spring with a stiffness of k, and is connected to a rigid uniform bar m2, as shown in the following figure. The rack has a mass of m1 and translates vertically with generalized coordinate x. The rack meshes with a gear of a radius r and a mass moment of inertia Jro. Meanwhile, the uniform bar m2 has a mass moment of inertia JO with respect to its center of gravity. The bar is supported by a roller pin at point O and a spring k. JO=(1/12)m2(2l)^2=(1/3)m2l^2.
a. [15%] Derive the equation of motion of the system.
b. [10%] Find the equivalent mass meq and equivalent spring stiffness keq of the system.
c. [5%] Find the natural frequency of the system.`, [reference('energy', [2, 3, 4]), reference('equivalent', [3, 4, 5])]),
  sourceNotes: ['Teks menyebut satu gear, tetapi gambar menunjukkan dua gear berlabel Jro. Pembahasan mengikuti dua gear pada gambar. Jika Jro menyatakan inersia gabungan, ganti 2Jro dengan Jro.'],
  simulation: mechanicsSpec('2025-uts1-q1-visual', '2025-uts1-q1'),
  steps: [
    step('2025-uts1-q1-s1', 'Hubungkan semua gerak ke x', R`Ambil $x$ positif ke atas. Ujung kiri batang naik $x$, sedangkan ujung kanan turun $x$. Untuk sudut batang $\phi$, besar hubungannya $|\phi|=|x|/\ell$. Kedua roda berputar berlawanan arah, tetapi besar kecepatan sudutnya sama.

$$y_{\mathrm{kiri}}=x,\qquad y_{\mathrm{kanan}}=-x,\qquad |\dot\phi|=\frac{|\dot x|}{\ell},\qquad |\dot\theta_{1,2}|=\frac{|\dot x|}{r}.$$

Kita cukup memakai **satu derajat kebebasan**, yaitu satu koordinat bebas yang menentukan seluruh gerak.`, { hint: 'Mulai dari gerak ujung batang terhadap tumpuan tengah.', rationale: { whyThisMethod: 'Hubungan gerak menentukan seberapa besar setiap massa dan pegas berkontribusi pada koordinat x.', commonPitfall: 'Arah putar dua gear berbeda, tetapi energi kinetiknya tetap dijumlahkan.' } }),
    step('2025-uts1-q1-s2', 'Gambar gaya dan kopel inersia', R`Isolasi rak, setiap roda, dan batang. Pada rak ada gaya pegas $-kx$, gaya kontak gear, gaya sambungan batang, serta gaya inersia $-m_1\ddot x$. Pada tiap roda, gaya kontak menghasilkan torsi; tambahkan kopel inersia $-J_{ro}\ddot\theta_i$. Pada batang, tampilkan gaya sambungan, reaksi pin, gaya pegas kanan, dan kopel $-J_O\ddot\phi$.

Neraca D'Alembert memakai $\sum F_{\mathrm{nyata}}-ma=0$ dan $\sum M_{\mathrm{nyata}}-J\alpha=0$. Setelah kita ubah seluruh kontribusi ke koordinat $x$, gaya kontak internal saling menghapus. Gaya inersia ekuivalennya menjadi:

$$-\left(m_1+\frac{2J_{ro}}{r^2}+\frac{J_O}{\ell^2}\right)\ddot x.$$

Diagram memperlihatkan benda terpisah agar kontribusi dua gear tetap terbaca.`, { rationale: { whyThisMethod: 'Gaya inersia dan kopel inersia membuat neraca dinamik dapat ditulis dengan ruas kanan nol.', whyNotAlternative: 'Menjumlahkan massa nyata saja mengabaikan energi putar gear dan batang.' } }),
    step('2025-uts1-q1-s3', 'Jumlahkan energi kinetik', R`Rak memiliki energi translasi. Dua gear dan batang memiliki energi rotasi. Masukkan hubungan kecepatan dari langkah pertama:

$$\begin{aligned}T&=\frac12m_1\dot x^2+2\left[\frac12J_{ro}\left(\frac{\dot x}{r}\right)^2\right]+\frac12J_O\left(\frac{\dot x}{\ell}\right)^2\\&=\frac12\left(m_1+\frac{2J_{ro}}{r^2}+\frac{m_2}{3}\right)\dot x^2.\end{aligned}$$

Koefisien di depan $\dot x^2/2$ adalah massa ekuivalen. Batang memberi $m_2/3$, bukan $m_2$, karena kecepatannya berbeda sepanjang batang.`, { rationale: { whyThisMethod: 'Energi translasi rak dan energi putar kedua gear serta batang memakai laju yang berbeda. Menulis semuanya melalui kecepatan rak memberi satu massa ekuivalen yang memuat seluruh inersia.', whyNotAlternative: 'Penjumlahan massa fisik tidak memasukkan pengaruh gear yang berputar dengan pusat tetap.' }, checkpoint: check('2025-uts1-q1-energy', 'Dua gear berputar berlawanan arah. Bagaimana kita menghitung energinya?', ['Jumlahkan kedua energi putar.', 'Energi memuat kuadrat kecepatan, sehingga tanda arah tidak saling menghapus.'], [['Kurangkan energi kedua gear.', 'Arah berlawanan tidak membuat energi kinetik negatif.', 'energy-sign'], ['Abaikan keduanya karena pusatnya diam.', 'Pusat yang diam tidak menghilangkan energi rotasi.', 'rotation-omitted']]) }),
    step('2025-uts1-q1-s4', 'Jumlahkan energi pegas', R`Setiap pegas berubah panjang sebesar $|x|$. Walaupun satu ujung bergerak naik dan satu turun, energi kedua pegas tetap positif.

$$V=\frac12kx^2+\frac12k(-x)^2=\frac12(2k)x^2.$$

Jadi, $k_{\mathrm{eq}}=2k$. Kedua pegas bekerja melalui gerak yang sudah terikat. Kita tidak memakai aturan pegas seri karena tidak ada titik sambungan bebas di antara keduanya.`, { rationale: { whyThisMethod: 'Energi pegas memperhitungkan besar perubahan panjang dan rasio lengan secara langsung.', commonPitfall: 'Tanda minus pada perpindahan kanan hilang setelah dikuadratkan; kekakuan tidak menjadi nol.' } }),
    step('2025-uts1-q1-s5', 'Tulis persamaan dan frekuensi', R`Untuk getaran bebas tanpa redaman, $d(T+V)/dt=0$. Turunan energi memberi persamaan yang sama dengan neraca D'Alembert:

$$-m_{\mathrm{eq}}\ddot x-k_{\mathrm{eq}}x=0\quad\Longleftrightarrow\quad\left(m_1+\frac{2J_{ro}}{r^2}+\frac{m_2}{3}\right)\ddot x+2kx=0.$$

Bandingkan dengan $\ddot x+\omega_n^2x=0$. Kita memperoleh $\omega_n=\sqrt{k_{\mathrm{eq}}/m_{\mathrm{eq}}}$ dan $f_n=\omega_n/(2\pi)$.`, { rationale: { whyThisMethod: 'Tanpa redaman atau gaya luar dinamik, perubahan energi total harus nol. Turunan energi menghasilkan persamaan gerak dalam koordinat x yang sama dengan hasil neraca gaya.', commonPitfall: 'Frekuensi berasal dari perbandingan koefisien kekakuan dan inersia, bukan koefisien x sebelum persamaan dibagi massa ekuivalen.' }, hint: 'Bagi persamaan dengan massa ekuivalen sebelum mengenali frekuensi.' }),
    step('2025-uts1-q1-s6', 'Periksa satuan dan batas', R`Satuan $J_{ro}/r^2$ adalah $\mathrm{kg\,m^2}/\mathrm{m^2}=\mathrm{kg}$, cocok untuk dijumlahkan dengan massa. Satuan $k/m$ adalah $\mathrm{s^{-2}}$.

Jika inersia gear bertambah, frekuensi turun. Jika kedua gear dan batang tidak bermassa, hasilnya menjadi $\omega_n=\sqrt{2k/m_1}$. Batas ini sesuai dua pegas yang menahan gerak rak.`, { rationale: { whyThisMethod: 'Cek satuan menguji kuadrat rasio gerak, sedangkan batas komponen tanpa massa menguji apakah kedua pegas masih terhitung. Keduanya dapat menangkap kesalahan yang tidak tampak dari aljabar saja.' } }),
  ],
  finalAnswer: R`$$\boxed{\begin{aligned}m_{\mathrm{eq}}&=m_1+\frac{2J_{ro}}{r^2}+\frac{m_2}{3},& k_{\mathrm{eq}}&=2k,\\m_{\mathrm{eq}}\ddot x+2kx&=0,&\omega_n&=\sqrt{\frac{2k}{m_1+2J_{ro}/r^2+m_2/3}}\ \mathrm{rad/s}.\end{aligned}}$$

Frekuensi dalam Hz: $f_n=\omega_n/(2\pi)$.`,
  takeaway: 'Tetapkan satu koordinat, lalu kuadratkan rasio gerak saat menghitung massa dan kekakuan ekuivalen.',
};

const bar: ProblemItem = {
  id: '2025-uts1-q2', kind: 'problem', slug: '2025-uts1-q2', title: 'Tentukan redaman dan pegas dari dua puncak sudut',
  source: 'UTS 1 2025 · Soal 2 · 45%', exam: { term: 'UTS 1', year: 2025, number: 2 }, difficulty: 'menengah', estimatedMinutes: 25,
  tags: ['redaman viskos', 'log decrement', 'batang'],
  statement: R`Batang seragam sepanjang $L$ bertumpu pada ujung kanan. Peredam $c$ menempel pada ujung kiri, berjarak $L$ dari pin. Pegas $k$ menempel pada jarak $a$ dari pin. Grafik respons bebas menunjukkan dua puncak positif berurutan: $\theta_0=0.20^\circ$ saat $t=0$, dan $\theta_1=0.11^\circ$ saat $t=0.46\,\mathrm s$.

**(a)** Gambar diagram benda bebas. **(b)** Turunkan persamaan gerak. **(c)** Tentukan rasio redaman. **(d)** Tentukan frekuensi alami tanpa dan dengan redaman. **(e)** Hitung $c$ serta $k$ untuk $m=1\,\mathrm{kg}$, $a=1\,\mathrm m$, dan $L=4\,\mathrm m$.`,
  given: [R`$J_G=mL^2/12$; pin di ujung batang.`, R`$\theta_0=0.20^\circ$, $\theta_1=0.11^\circ$, $T_d=0.46\,\mathrm s$.`, R`$m=1\,\mathrm{kg}$, $a=1\,\mathrm m$, $L=4\,\mathrm m$.`],
  asked: R`FBD, persamaan sudut, $\zeta$, $\omega_d$, $\omega_n$, $c$, dan $k$.`,
  assumptions: ['Sudut kecil di sekitar setimbang horizontal; gaya berat statik sudah diimbangi pegas.', 'Redaman bersifat viskos dan konstan. Dua puncak positif pada grafik berjarak satu periode.', 'Angka grafik dibaca hingga dua desimal, sehingga hasil identifikasi merupakan perkiraan.'],
  sourceDetails: evidence('uts1', [1, 2], R`[45%] A rigid uniform bar with a mass of m and a length of L is pinned at point O, as shown in the figure below. The bar is supported by a damper with a damping coefficient, c, and a spring with a stiffness, k. The following graph shows the system's response after giving an initial condition. [Graph: t 0.00, theta 0.20 degrees; t 0.46, theta 0.11 degrees.]
a. [10%] Draw the free body diagram of the system.
b. [10%] Derive the equation of motion of the system in terms of m, c, k, L, and a. Given that the mass moment of inertia of bar with respect to its center of gravity is J=(1/12)mL^2.
c. [5%] Based on the graph, determine the damping ratio of the system.
d. [10%] Determine the undamped natural frequency, and the damped natural frequency.
e. [10%] Given that bar's mass is m=1 kg, a=1 m, and L=4 m. Calculate the damping coefficient c and the spring's stiffness k.`, [reference('viscous', [2, 5, 7, 8]), reference('decrement', [2, 3, 4])]),
  simulation: mechanicsSpec('2025-uts1-q2-visual', '2025-uts1-q2'),
  steps: [
    step('2025-uts1-q2-s1', 'Bedakan gaya dan momen', R`Untuk besar sudut $\theta$, perpindahan titik peredam sebesar $L\theta$ dan titik pegas sebesar $a\theta$. Peredam melawan kecepatan, sehingga besar gayanya $cL\dot\theta$. Pegas melawan simpangan dengan gaya $ka\theta$.

Pada FBD, tampilkan reaksi pin, berat di pusat massa, kedua gaya tersebut, serta kopel inersia. Setelah keseimbangan statik dikurangkan, momen dinamik terhadap pin menjadi:

$$-cL^2\dot\theta-ka^2\theta-J_O\ddot\theta=0.$$

Setiap lengan muncul dua kali: saat mengubah sudut menjadi perpindahan, lalu saat mengubah gaya menjadi momen.`, { rationale: { whyThisMethod: 'Sudut yang sama menghasilkan perpindahan berbeda pada titik pegas dan damper. Kita perlu mengubah sudut menjadi gaya dahulu, lalu mengalikan gaya dengan lengannya untuk mendapat momen.', commonPitfall: 'Memakai lengan sekali saja menyisakan koefisien gaya, bukan koefisien momen.' }, checkpoint: check('2025-uts1-q2-arm', 'Pegas berjarak a dari pin. Berapa koefisien pemulih pada persamaan sudut?', [R`$ka^2$.`, R`Gaya pegas $ka\theta$ dikali lengan $a$.`], [[R`$ka$.`, 'Nilai ini baru menghubungkan sudut ke gaya, belum ke momen.', 'missing-lever-arm'], [R`$kL^2$.`, 'Pegas menempel pada a, bukan di ujung L.', 'wrong-attachment']]) }),
    step('2025-uts1-q2-s2', 'Pindahkan momen inersia ke pin', R`Soal memberi inersia terhadap pusat massa. Pin berjarak $L/2$ dari pusat massa. Gunakan teorema sumbu sejajar:

$$J_O=J_G+m\left(\frac L2\right)^2=\frac{mL^2}{12}+\frac{mL^2}{4}=\frac{mL^2}{3}.$$

Persamaan sudutnya:

$$\frac{mL^2}{3}\ddot\theta+cL^2\dot\theta+ka^2\theta=0.$$

Definisikan $C_\theta=cL^2$ dan $K_\theta=ka^2$. Keduanya koefisien rotasi, sehingga jangan langsung menyamakannya dengan $c$ dan $k$.`, { rationale: { whyThisMethod: 'Gerak batang berupa rotasi terhadap pin. Inersia terhadap pin harus masuk persamaan momen.', commonPitfall: 'Menggunakan mL²/12 menghasilkan frekuensi dua kali terlalu besar untuk geometri ini.' } }),
    step('2025-uts1-q2-s3', 'Hitung peluruhan per periode', R`Rasio dua puncak searah memberi **logarithmic decrement**, yaitu ukuran penurunan amplitudo dalam satu siklus:

$$\delta=\ln\frac{\theta_0}{\theta_1}=\ln\frac{0.20}{0.11}=0.597837.$$

Rasio derajat terhadap derajat tidak bersatuan. Kita tidak perlu mengubah keduanya ke radian untuk rasio ini. Hubungan eksak dengan rasio redaman:

$$\zeta=\frac{\delta}{\sqrt{4\pi^2+\delta^2}}=0.0947209.$$

Nilai $0<\zeta<1$ cocok dengan grafik yang masih berosilasi.`, { rationale: { whyThisMethod: 'Dua puncak searah memiliki fase yang sama. Perbandingannya menghapus faktor osilasi, sehingga logaritmanya langsung menunjukkan peluruhan dalam satu periode.', commonPitfall: 'Puncak positif dan lembah terdekat tidak terpisah satu periode; pemilihan itu memerlukan faktor setengah siklus.' }, hint: 'Gunakan puncak positif ke puncak positif, bukan puncak ke lembah.' }),
    step('2025-uts1-q2-s4', 'Pisahkan frekuensi teredam dan alami', R`Puncak pada $0$ dan $0.46\,\mathrm s$ berjarak satu periode. Jadi:

$$\omega_d=\frac{2\pi}{0.46}=13.6591\,\mathrm{rad/s},\qquad f_d=\frac1{0.46}=2.17391\,\mathrm{Hz}.$$

Frekuensi alami tanpa redaman sedikit lebih besar:

$$\omega_n=\frac{\omega_d}{\sqrt{1-\zeta^2}}=13.7208\,\mathrm{rad/s},\qquad f_n=2.18373\,\mathrm{Hz}.$$

Grafik mengukur $\omega_d$. Kita memakai koreksi redaman sebelum menghitung kekakuan.`, { rationale: { whyThisMethod: 'Pegas menentukan frekuensi alami bersama inersia; redaman menurunkan frekuensi osilasi yang teramati.', commonPitfall: 'Memakai 1/T sebagai rad/s menghilangkan faktor 2π.' } }),
    step('2025-uts1-q2-s5', 'Pulihkan k dan c', R`Dengan $m=1$ dan $L=4$, $J_O=16/3\,\mathrm{kg\,m^2}$. Dari $K_\theta=J_O\omega_n^2$:

$$k=\frac{J_O\omega_n^2}{a^2}=\frac{(16/3)(13.720789)^2}{1^2}=1004.05\,\mathrm{N/m}.$$

Dari $C_\theta=2\zeta J_O\omega_n$:

$$c=\frac{2\zeta J_O\omega_n}{L^2}=\frac{2(0.0947209)(16/3)(13.720789)}{16}=0.866430\,\mathrm{N\,s/m}.$$

Nilai $c$ tampak kecil karena peredam memiliki lengan empat kali lengan pegas. Kuadrat lengan memperbesar pengaruh redamannya.`, { rationale: { whyThisMethod: 'Koefisien rotasi berasal dari hasil identifikasi; pembagian dengan kuadrat lengan mengembalikannya ke komponen fisik.', commonPitfall: 'Melaporkan Cθ sebagai c memberi satuan dan angka yang salah.' } }),
    step('2025-uts1-q2-s6', 'Uji kembali dua puncak', R`Laju selubung amplitudo adalah $\alpha=\zeta\omega_n=1.299646\,\mathrm{s^{-1}}$. Dalam satu periode:

$$\frac{\theta_1}{\theta_0}=e^{-\alpha T_d}=e^{-(1.299646)(0.46)}=0.55.$$

Hasilnya tepat sama dengan $0.11/0.20$. Untuk animasi, sudut awal $0.20^\circ$ sama dengan $0.00349066\,\mathrm{rad}$; rasio puncak tetap sama setelah konversi.`, { rationale: { whyThisMethod: 'Kita memakai parameter hasil hitung untuk memprediksi kembali rasio puncak yang terukur. Kecocokan ini memeriksa penggunaan periode, logaritma, dan rasio redaman secara bersama.' } }),
  ],
  finalAnswer: R`$$\boxed{\begin{aligned}\frac{mL^2}{3}\ddot\theta+cL^2\dot\theta+ka^2\theta&=0,\\\zeta&\approx0.09472,\\\omega_d&\approx13.6591\,\mathrm{rad/s},\quad\omega_n\approx13.7208\,\mathrm{rad/s},\\c&\approx0.8664\,\mathrm{N\,s/m},\quad k\approx1004.1\,\mathrm{N/m}.\end{aligned}}$$`,
  takeaway: 'Grafik memberi periode dan rasio puncak. Geometri menentukan cara mengubah hasil identifikasi menjadi c dan k.',
};

const practicum: ProblemItem = {
  id: '2025-uts1-q3', kind: 'problem', slug: '2025-uts1-q3', title: 'Massa tambahan dan ukuran pegas heliks',
  source: 'UTS 1 2025 · Soal 3 · 25%', exam: { term: 'UTS 1', year: 2025, number: 3 }, difficulty: 'dasar', estimatedMinutes: 15,
  statement: R`**(a)** Pada metode dinamik, praktikan mengukur periode $T$ dengan stopwatch setelah memberi simpangan awal. Jelaskan pengaruh penambahan massa.

**(b)** Soal memberi rumus $k=Gd^4/(8n_aD^3)$. Tentukan alat untuk mengukur $d$, cara menentukan $D$, dan apakah jumlah lilitan aktif $n_a$ selalu bilangan bulat.`,
  given: [R`$k=Gd^4/(8n_aD^3)$; $G$ modulus geser, $d$ diameter kawat, $D$ diameter rata-rata heliks, $n_a$ jumlah lilitan aktif.`, 'Rumus pada soal merujuk JIS B 2704-1:2018.'],
  asked: 'Hubungan massa dengan periode; cara ukur diameter kawat dan diameter heliks; makna lilitan aktif.',
  assumptions: ['Pegas bekerja dalam rentang linear dan massa bertambah tanpa mengubah kekakuan.', 'Getaran kecil, redaman lemah, dan massa tambahan terikat kaku pada beban.', 'Rumus pegas dipakai sesuai definisi pada persamaan soal, bukan sebagai penetapan prosedur sertifikasi standar.'],
  sourceDetails: evidence('uts1', [2], R`[25%] Practicum Questions
a. [10%] In the dynamic method of a mass-spring system, you measure the oscillation period T with a stopwatch after giving an initial condition. How does adding mass affect the oscillation period of the system? Please elaborate on your answer.
b. [15%] Based on JIS B 2704-1:2018, the stiffness of coil spring can be determined by the equation: k=Gd^4/(8naD^3), where G is the shear modulus, d is the diameter of the coil spring, D is the spring nominal diameter, and na is the number of active coils.
(i) Which measuring instrument would you use to measure d? Briefly explain why do you use it?
(ii) How would you determine D in practicum?
(iii) Is the na always an integer number? Please elaborate on your answer.`, [reference('basics', [3, 4])]),
  sourceNotes: [
    'Pada rumus heliks, d mengacu pada diameter penampang kawat, sedangkan D mengacu pada diameter rata-rata heliks. Keduanya berbeda. [MW Components](https://www.mwcomponents.com/spring-faqs) menjelaskan hubungan diameter kawat, diameter dalam, diameter luar, dan diameter rata-rata.',
    'Jumlah lilitan aktif bergantung pada bentuk ujung pegas. [Institute of Spring Technology, Data Sheet 9](https://ist.org.uk/wp-content/uploads/_pda/2024/02/Data-Sheet-No-9.pdf) memuat aturan menurut bentuk ujung dan contoh jumlah lilitan aktif pecahan. Rujukan ini mendukung geometri pegas; pembahasan tidak mengutip rincian prosedur JIS yang tidak tersedia dalam sumber kuliah.',
  ],
  steps: [
    step('2025-uts1-q3-s1', 'Hubungkan periode dengan massa yang bergerak', R`Untuk pegas yang kekakuannya tetap, massa lebih besar memerlukan waktu lebih lama untuk satu siklus. Persamaan getaran bebas memberi:

$$\omega_n=\sqrt{\frac{k}{m_{\mathrm{ef}}}},\qquad T_n=2\pi\sqrt{\frac{m_{\mathrm{ef}}}{k}}.$$

Jika massa efektif naik empat kali, periode naik dua kali. **Massa efektif** mencakup beban, dudukan yang ikut bergerak, serta kontribusi massa pegas jika perlu. Penambahan massa tidak otomatis mengubah $k$ selama pegas tetap linear.`, { rationale: { whyThisMethod: 'Hubungan periode dengan massa efektif langsung memisahkan pengaruh penambahan beban dari perubahan pegas. Bentuk akar kuadrat menjelaskan besarnya perubahan periode, bukan hanya arah perubahannya.', commonPitfall: 'Hubungan ini tidak berlaku dengan kekakuan tetap jika penambahan beban membawa pegas keluar dari rentang linier.' }, checkpoint: check('2025-uts1-q3-mass', 'Dengan k tetap, bagaimana T berubah saat massa efektif naik empat kali?', ['T naik dua kali.', 'Periode sebanding dengan akar massa.'], [['T naik empat kali.', 'Hubungannya akar kuadrat, bukan linear.', 'period-linear-mass'], ['T turun dua kali.', 'Frekuensi turun; periode justru naik.', 'period-frequency-confusion']]) }),
    step('2025-uts1-q3-s2', 'Ukur beberapa siklus sekaligus', R`Untuk mengurangi pengaruh waktu reaksi, ukur waktu total $t_N$ selama $N$ siklus, lalu hitung $T=t_N/N$. Mulai dan berhenti pada posisi serta arah gerak yang sama.

Saat membandingkan beberapa massa, buat grafik:

$$T^2=\frac{4\pi^2}{k}m_{\mathrm{ef}}.$$

Kemiringan $T^2$ terhadap massa adalah $4\pi^2/k$. Jaga simpangan awal kecil; jangan menekan pegas hingga lilitan saling menempel. Untuk redaman yang tidak lemah, ukur $T_d=2\pi/(\omega_n\sqrt{1-\zeta^2})$ dan koreksi redaman.`, { rationale: { whyThisMethod: 'Mengukur banyak siklus membagi galat waktu reaksi ke lebih banyak periode.', commonPitfall: 'Satu gerak dari titik ekstrem ke titik ekstrem seberangnya hanya setengah siklus.' } }),
    step('2025-uts1-q3-s3', 'Ukur d pada kawat', R`Pilih **mikrometer luar** dengan rentang dan ketelitian yang sesuai diameter kawat. Ukur penampang kawat di beberapa lokasi dan arah. Gunakan gaya ukur yang tetap agar kawat tidak tertekan berlebih.

Diameter kawat penting karena $k\propto d^4$. Untuk galat kecil, kontribusi galat diameternya kira-kira:

$$\frac{\Delta k}{k}\approx4\frac{\Delta d}{d}.$$

Sebagai contoh buatan, galat $1\%$ pada $d$ memberi sekitar $4\%$ galat pada prediksi $k$ jika besaran lain tetap. Jangka sorong bisa dipakai bila ketelitiannya cukup, tetapi mikrometer biasanya lebih sesuai untuk kawat kecil.`, { rationale: { whyThisMethod: 'Diameter kawat berpangkat empat dalam rumus kekakuan. Karena itu, ketelitian pengukuran kawat perlu lebih diperhatikan daripada sekadar membaca ukuran heliks dari luar.', commonPitfall: 'Memilih alat yang teliti belum cukup jika gaya ukur menekan kawat atau pengukuran hanya dilakukan pada satu titik.' }, hint: 'Perhatikan pangkat empat pada d sebelum memilih alat ukur.' }),
    step('2025-uts1-q3-s4', 'Cari diameter rata-rata heliks', R`Ukur diameter luar $D_o$ dengan jangka sorong, lalu kurangi satu diameter kawat:

$$D=D_o-d.$$

Jika diameter dalam $D_i$ juga terukur, kita dapat memakai $D=D_i+d$ atau $D=(D_o+D_i)/2$. Ketiga cara cocok untuk heliks berpenampang kawat bulat yang seragam.

Diameter $D$ mengikuti garis pusat kawat. Memasukkan diameter luar langsung ke rumus membuat penyebut terlalu besar, sehingga prediksi kekakuan terlalu kecil.`, { rationale: { whyThisMethod: 'Rumus pegas menggunakan radius lengan puntir kawat pada garis pusat heliks.', commonPitfall: 'd mengukur tebal kawat; D mengukur lebar heliks pada garis pusat kawat.' } }),
    step('2025-uts1-q3-s5', 'Tentukan lilitan yang ikut berubah bentuk', R`Jumlah lilitan aktif $n_a$ menghitung bagian heliks yang ikut mengalami deformasi saat pegas bekerja. Lilitan ujung yang menempel pada dudukan bisa tidak sepenuhnya aktif.

Nilai $n_a$ **tidak harus bulat**. Bagian lilitan yang aktif dapat berakhir pada sebagian putaran, dan kondisi kontak ujung memengaruhi panjang kawat aktif. Karena itu, periksa bentuk ujung serta bagian yang benar-benar bebas berubah bentuk. Jangan mengurangi dua lilitan dari jumlah total tanpa memeriksa jenis ujungnya.

Jika panjang lintasan aktif diketahui sebagai sudut total $\psi_a$, perkiraan geometrinya $n_a=\psi_a/(2\pi)$. Nilai efektif hasil pengujian dapat berbeda jika kondisi tumpuan berubah.`, { rationale: { whyThisMethod: 'Kekakuan bergantung pada panjang kawat yang menerima puntir, bukan hanya jumlah putaran yang tampak.', commonPitfall: 'Menghitung semua lilitan visual sebagai aktif mengabaikan bagian ujung yang tertahan.' } }),
  ],
  finalAnswer: R`$$\boxed{T\propto\sqrt{m_{\mathrm{ef}}}\quad(k\ \text{tetap}),\qquad D=D_o-d=D_i+d.}$$

Ukur $d$ dengan mikrometer luar yang sesuai. Tentukan $n_a$ dari bagian lilitan yang aktif; nilainya dapat berupa pecahan.`,
  takeaway: 'Rumus yang tersedia tetap memerlukan definisi besaran dan cara ukur yang tepat.',
};

export const uts1Problems2025 = { energy: [rack], viscous: [bar], basics: [practicum] };
