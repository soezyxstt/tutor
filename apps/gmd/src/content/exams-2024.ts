import type { ProblemItem } from '@tutor/core';
import { tex, sourceFile, step, decision, refs } from './helpers-exams';
import { mechanicsSpec } from '../simulations/spec';

export const uts1_2024_1: ProblemItem = {
  id: 'gmd-2024-uts1-1', slug: '2024-uts1-identifikasi-silinder', kind: 'problem', title: 'Tentukan k dan c dari peluruhan sudut',
  source: 'UTS 1 2024 · Soal 1', exam: { term: 'UTS 1', year: 2024, number: 1 }, difficulty: 'menengah', estimatedMinutes: 23,
  sourceDetails: { ...sourceFile('1hocYU6SjWCFIZG9BPr-GBB69gG5JvGTU', 'UTS1 MS3104 Sem 1 20242025.pdf', [1], tex`1. [30%] A cylinder with a mass moment of inertia $J=1$ kg.m² is suspended by a spring ($k$) and a damper ($c$), as shown in the following figure. The cylinder has a radius of $r=0.3$ m.
The figure below shows the system's response after an initial condition is applied.
a. [7%] Draw the free body diagram of the system.
b. [7%] Based on the response, calculate the damping ratio $\zeta$ of the system.
c. [8%] Determine the undamped natural frequency $\omega_n$ and the damped natural frequency $\omega_d$.
d. [8%] Determine the values of the spring stiffness $k$ and damping constant $c$.`), references: [refs.viscous, refs.decrement] },
  statement: tex`Silinder berporos tetap punya $J=1\,\text{kg m}^2$ dan $r=0.3\,\text{m}$. Pegas menyinggung sisi atas; peredam menyinggung sisi bawah. Grafik memuat puncak sudut $0.126$ pada $0.23\,\text{s}$, $0.0461$ pada $1.23\,\text{s}$, dan $0.0168$ pada $2.23\,\text{s}$. Gunakan data itu untuk menemukan redaman, frekuensi, $k$, dan $c$.`,
  given: [tex`$J=1\,\text{kg m}^2,\quad r=0.3\,\text{m}$.`, tex`$(t,\Theta)=(0.23,0.126),(1.23,0.0461),(2.23,0.0168)$, waktu dalam s dan sudut dalam rad.`],
  asked: '(a) Diagram gaya. (b) Rasio redaman. (c) Frekuensi alami tanpa redaman dan teredam. (d) k dan c linear.',
  assumptions: ['Poros tetap dan gesekannya diabaikan; hubungan tangensial x=rθ berlaku.', 'Getaran bebas dengan redaman viskos; puncak grafik merupakan nilai baca yang dibulatkan.'],
  sourceNotes: ['Gunakan puncak pertama dan ketiga untuk merata-ratakan peluruhan selama dua siklus. Hasil dari satu pasang puncak sedikit berbeda karena pembulatan grafik.', 'Foto JPG memuat soal dan data yang sama dengan bobot 35%, sedangkan PDF memberi 30%. Foto juga meminta persamaan gerak pada bagian (a); pembahasan ini mencakupnya.'],
  steps: [
    step('gmd24u1q1-s1', 'Ubah gaya tangensial menjadi momen', tex`Ambil $\theta$ searah jarum jam. Pegas dan peredam sama-sama menahan gerak: momen pegas $-kr^2\theta$, momen redaman $-cr^2\dot\theta$. Tambahkan kopel inersia $-J\ddot\theta$.

$$-kr^2\theta-cr^2\dot\theta-J\ddot\theta=0.$$

Jadi, model putarnya

$$\boxed{J\ddot\theta+cr^2\dot\theta+kr^2\theta=0}.$$

Berat dan reaksi poros lewat pusat, sehingga tidak memberi momen terhadap pusat.`, 'Faktor radius masuk saat mengubah sudut ke gerak tangensial dan saat mengubah gaya ke momen.'),
    step('gmd24u1q1-s2', 'Baca periode dan penurunan puncak', tex`Tiga puncak yang ditandai berada pada sisi yang sama. Dari puncak pertama ke ketiga ada **dua** siklus:

$$T_d=\frac{2.23-0.23}{2}=1.000\,\text{s},\qquad\omega_d=\frac{2\pi}{T_d}=6.28319\,\text{rad/s}.$$

$$\delta=\frac12\ln\frac{0.126}{0.0168}=1.0074515.$$

Puncak tengah memberi pemeriksaan: $0.126e^{-\delta}\approx0.04601\,\text{rad}$, dekat nilai grafik $0.0461\,\text{rad}$.`, 'Pasangan yang lebih jauh mengurangi pengaruh pembulatan satu puncak.', 'Jangan menganggap tiga puncak berarti tiga periode.'),
    step('gmd24u1q1-s3', 'Cari rasio redaman dan frekuensi alami', tex`Balikkan hubungan penurunan logaritmik:

$$\zeta=\frac{\delta}{\sqrt{4\pi^2+\delta^2}}=0.158319.$$

Frekuensi alami tanpa redaman lebih tinggi daripada frekuensi terukur:

$$\omega_n=\frac{\omega_d}{\sqrt{1-\zeta^2}}=6.36344\,\text{rad/s}.$$

Nilai $\zeta<1$ cocok dengan grafik yang masih melewati posisi setimbang berulang kali.`, 'Grafik langsung memberi frekuensi teredam; kita perlu koreksi untuk memperoleh frekuensi alami.'),
    step('gmd24u1q1-s4', 'Kembalikan koefisien ke pegas dan peredam', tex`Model putar memberi $K=J\omega_n^2$ dan $C=2\zeta J\omega_n$. Karena $K=kr^2$ dan $C=cr^2$,

$$\boxed{k=\frac{J\omega_n^2}{r^2}=449.926\,\text{N/m}}.$$

$$\boxed{c=\frac{2\zeta J\omega_n}{r^2}=22.3878\,\text{N s/m}}.$$

Periksa satuan: $J\omega_n^2/r^2$ memberi kg/s², sama dengan N/m. Radius tidak boleh hilang saat mengubah kembali hasil putar ke elemen linear.`, 'Pertanyaan meminta k dan c pada elemen linear, bukan kekakuan dan redaman putar.'),
  ],
  finalAnswer: tex`$$\boxed{\begin{aligned}\zeta&\approx0.158319,\quad \omega_d\approx6.28319\,\text{rad/s},\\\omega_n&\approx6.36344\,\text{rad/s},\\k&\approx449.926\,\text{N/m},\quad c\approx22.3878\,\text{N s/m}.\end{aligned}}$$`,
  takeaway: 'Pisahkan tiga tahap: baca grafik, kenali model putar, lalu ubah hasil ke parameter pegas dan peredam.',
};

export const uts1_2024_2: ProblemItem = {
  id: 'gmd-2024-uts1-2', slug: '2024-uts1-batang-tegak', kind: 'problem', title: 'Batang tegak, kestabilan, dan redaman berlebih',
  source: 'UTS 1 2024 · Soal 2', exam: { term: 'UTS 1', year: 2024, number: 2 }, difficulty: 'lanjut', estimatedMinutes: 28,
  sourceDetails: { ...sourceFile('1hocYU6SjWCFIZG9BPr-GBB69gG5JvGTU', 'UTS1 MS3104 Sem 1 20242025.pdf', [2], tex`2. [45%] A vertical beam is supported by a hinge at point O and is suspended by two springs and a damper, as illustrated in the accompanying figure. The beam has a mass of m, a mass moment of inertia of $J_G$ with respect to its center of gravity (point G), and a length of L. The value of $J_G$ is $\frac1{12}mL^2$.
a. [10%] Draw the free body diagram of the system.
b. [10%] Derive the equation of motion of the system in terms of m,c,k, and L.
c. If m=3 kg, c=3 Ns/m, k=5 N/m, and L=4 m,
i. [10%] Determine whether the system is stable or unstable after applying an initial condition. Provide a reason for your answer.
ii. [5%] Calculate the damping ratio of the system.
iii. [10%] If the initial conditions $\theta(0)=0.1$ rad and $\dot\theta(0)=0$ rad/s, find the solution $\theta(t)$.`), references: [refs.viscous, refs.energy] },
  statement: tex`Batang tegak homogen panjang $L$ berengsel pada $O$, sejauh $L/4$ dari ujung bawah. Pegas $k$ dan peredam $c$ bekerja di ujung atas; pegas $2k$ bekerja di ujung bawah. Pusat massa $G$ berada $L/4$ di atas engsel. Cari persamaan gerak, kestabilan, rasio redaman, serta respons dari $\theta(0)=0.1\,\text{rad}$ dan kecepatan awal nol.`,
  given: [tex`$m=3\,\text{kg},\ c=3\,\text{N s/m},\ k=5\,\text{N/m},\ L=4\,\text{m}$.`, tex`$J_G=mL^2/12$; jarak $OG=L/4$.`, tex`Nilai numerik memakai $g=9.81\,\text{m/s}^2$ karena sumber tidak menetapkan g.`],
  asked: '(a) FBD. (b) Persamaan gerak. (c-i) Kestabilan. (c-ii) Rasio redaman. (c-iii) Respons waktu.',
  assumptions: ['Sudut kecil dari posisi tegak; batang kaku homogen.', 'Pegas linear dan peredam viskos; tidak ada gesekan engsel.'],
  sourceNotes: ['Nilai g=9.81 menghasilkan redaman berlebih yang dekat dengan redaman kritis. Dengan g=10, klasifikasi tetap sama, tetapi angka berubah.', 'Foto JPG memberi bobot soal 40%, sedangkan PDF memberi 45%. Susunan sistem, data, dan pertanyaan fisiknya sama.'],
  steps: [
    step('gmd24u1q2-s1', 'Tentukan arah momen gravitasi', tex`Ambil $\theta$ positif saat ujung atas bergerak ke kanan. Pegas atas dan bawah menahan gerak; peredam menahan kecepatan. Namun, pusat massa berada **di atas engsel**. Ketika batang miring, berat justru memperbesar kemiringannya.

Momen pegas atas adalah $-k(3L/4)^2\theta$; momen pegas bawah $-2k(L/4)^2\theta$; momen redaman $-c(3L/4)^2\dot\theta$; momen berat $+mg(L/4)\theta$.

Tambahkan kopel inersia $-J_O\ddot\theta$. Semua momen tersebut menjumlah menjadi nol.`, 'Letak pusat massa terhadap engsel menentukan apakah gravitasi memulihkan atau menjauhkan.', 'Mengambil tanda gravitasi sama seperti bandul tergantung memberi kekakuan yang terlalu tinggi.', decision('Apa peran gravitasi saat pusat massa berada di atas engsel?', 'Mengurangi kekakuan pemulih.', 'Menambah kekakuan pemulih.', 'Berat mendorong batang makin miring ketika pusat massanya di atas engsel.')),
    step('gmd24u1q2-s2', 'Pindahkan inersia ke engsel', tex`Momen inersia sumber dihitung terhadap $G$, bukan $O$. Gunakan teorema sumbu sejajar:

$$J_O=J_G+m(OG)^2=\frac{mL^2}{12}+m\left(\frac L4\right)^2=\frac7{48}mL^2.$$

Koefisien lainnya:

$$C=\frac9{16}cL^2,\qquad K=\frac{11}{16}kL^2-\frac14mgL.$$

Jadi,

$$\boxed{\frac7{48}mL^2\ddot\theta+\frac9{16}cL^2\dot\theta+\left(\frac{11}{16}kL^2-\frac14mgL\right)\theta=0}.$$

Kita bisa memeriksa tanda gravitasi lewat energi potensial $mg(L/4)\cos\theta$, yang turun saat sudut bertambah dari nol.`, 'Inersia harus mengacu pada poros yang dipakai dalam persamaan momen.'),
    step('gmd24u1q2-s3', 'Uji kestabilan dan jenis redaman', tex`Dengan angka soal dan $g=9.81$:

$$J_O=7,\quad C=27,\quad K=55-29.43=25.57.$$

Persamaan menjadi $7\ddot\theta+27\dot\theta+25.57\theta=0$. Karena inersia, redaman, dan kekakuan efektif positif, sistem kembali menuju setimbang.

$$\omega_n=\sqrt{25.57/7}=1.91124\,\text{rad/s},\qquad\zeta=\frac{27}{2\sqrt{7(25.57)}}=1.00907.$$

Jadi, sistem **stabil dengan redaman berlebih**. Nilainya sedikit lebih besar dari satu, sehingga respons tidak berosilasi. Batas kestabilan umumnya adalah $k>4mg/(11L)$.`, 'Periksa tanda kekakuan sebelum memakai rumus rasio redaman.'),
    step('gmd24u1q2-s4', 'Pakai dua akar riil', tex`Karena $\zeta>1$, kita tidak memakai bentuk sinus teredam. Cari akar karakteristik:

$$s_{1,2}=\frac{-27\pm\sqrt{27^2-4(7)(25.57)}}{14}.$$

Hasilnya $s_1=-1.670636\,\text{s}^{-1}$ dan $s_2=-2.186507\,\text{s}^{-1}$. Tulis

$$\theta(t)=Ae^{s_1t}+Be^{s_2t}.$$

Kondisi awal memberi $A+B=0.1$ dan $s_1A+s_2B=0$. Penyelesaiannya $A=0.4238479$ dan $B=-0.3238479$.`, 'Dua akar riil negatif mewakili dua laju peluruhan tanpa osilasi.'),
    step('gmd24u1q2-s5', 'Periksa respons dan pilihan g', tex`Respons dalam radian:

$$\boxed{\theta(t)=0.4238479e^{-1.670636t}-0.3238479e^{-2.186507t}}.$$

Saat $t=0$, kedua suku memberi $0.1$ rad. Turunannya memberi nol. Saat $t\to\infty$, kedua suku menuju nol.

Jika kelas memakai $g=10\,\text{m/s}^2$, maka $K=25$, $\zeta=1.02050$, dan

$$\theta(t)=0.3006887e^{-1.543917t}-0.2006887e^{-2.313226t}.$$

Kedua pilihan tetap memberi respons stabil dengan redaman berlebih.`, 'Kondisi awal dan limit waktu memberi pemeriksaan langsung terhadap konstanta solusi.'),
  ],
  finalAnswer: tex`Untuk $g=9.81\,\text{m/s}^2$: $$\boxed{\zeta=1.00907,\quad \theta(t)=0.4238479e^{-1.670636t}-0.3238479e^{-2.186507t}\,\text{rad}}$$ Sistem stabil dengan redaman berlebih.`,
  takeaway: 'Gravitasi tidak selalu menambah kekakuan. Posisi pusat massa terhadap engsel menentukan tandanya.',
};

export const uts1_2024_3: ProblemItem = {
  id: 'gmd-2024-uts1-3', slug: '2024-uts1-metode-praktikum', kind: 'problem', title: 'Menilai hasil uji pegas dan redaman',
  source: 'UTS 1 2024 · Soal 3', exam: { term: 'UTS 1', year: 2024, number: 3 }, difficulty: 'menengah', estimatedMinutes: 18,
  sourceDetails: { ...sourceFile('1hocYU6SjWCFIZG9BPr-GBB69gG5JvGTU', 'UTS1 MS3104 Sem 1 20242025.pdf', [2], `3. [25%] Theoretical Question
a. [10%] Based on the practicum, explain four methods to determine the stiffness of a linear coil spring.
b. [8%] How can you determine, based on the system’s response, whether the damping is viscous or Coulomb?
c. [7%] Based on the practicum, does the initial condition affect the natural frequency of a mass-spring system? Provide a reason for your answer.`), originalStatus: 'verified', references: [refs.free, refs.viscous, refs.decrement, refs.harmonic] },
  statement: 'Jelaskan empat cara menentukan kekakuan pegas, cara membedakan redaman viskos dari gesekan Coulomb lewat respons, dan pengaruh kondisi awal terhadap frekuensi alami.',
  given: ['Pegas bekerja dalam daerah linear.', 'Panduan praktikum rinci tidak ada dalam folder materi yang diberikan.'],
  asked: '(a) Empat metode uji/perhitungan kekakuan. (b) Ciri respons dua model redaman. (c) Peran kondisi awal.',
  assumptions: ['Metode berikut adalah empat pendekatan yang sah secara mekanika, bukan klaim urutan praktikum tertentu.', 'Kesimpulan frekuensi pada bagian (c) memakai model linear dengan m dan k tetap.'],
  sourceNotes: ['Sumber soal merujuk pada praktikum, tetapi folder materi tidak memuat panduan praktikum. Cocokkan nama prosedur dengan catatan kelas.', 'Rumus geometri pegas memakai pendekatan kawat bulat dengan sudut heliks kecil; rujukan tambahan diberikan pada langkah kedua.'],
  steps: [
    step('gmd24u1q3-s1', 'Ukur kekakuan dari beban dan getaran bebas', tex`**Cara 1, uji statis.** Tambahkan beberapa beban yang diketahui, ukur perubahan panjang, lalu cari kemiringan garis gaya terhadap defleksi:

$$k=\frac{\Delta F}{\Delta x}.$$

Pakai beberapa titik agar gaya awal atau salah titik nol tidak langsung mengubah hasil.

**Cara 2, uji getaran bebas.** Pasang massa efektif $m_{\mathrm{eq}}$ yang diketahui. Dari periode dan peluruhan, hitung $\omega_d$ serta $\zeta$, lalu

$$k=m_{\mathrm{eq}}\omega_n^2=\frac{m_{\mathrm{eq}}\omega_d^2}{1-\zeta^2}.$$

Jika redaman sangat kecil, pendekatannya $k\approx4\pi^2m_{\mathrm{eq}}/T_d^2$. Massa dudukan dan kontribusi massa pegas dapat memengaruhi $m_{\mathrm{eq}}$.`, 'Dua jenis pengukuran ini memakai data berbeda: respons statis dan waktu getaran.'),
    step('gmd24u1q3-s2', 'Gunakan respons paksa dan geometri', tex`**Cara 3, uji gaya harmonik.** Beri gaya sinus yang amplitudonya diketahui dan pindai frekuensi. Cocokkan kurva $X/F_0$ dengan model getaran paksa. Jika memakai puncak respons gaya tetap, koreksi redaman:

$$\omega_{\mathrm{res}}=\omega_n\sqrt{1-2\zeta^2},\qquad k=\frac{m_{\mathrm{eq}}\omega_{\mathrm{res}}^2}{1-2\zeta^2}.$$

Rumus puncak ini memerlukan $\zeta<1/\sqrt2$ dan amplitudo gaya yang tetap.

**Cara 4, hitung dari geometri dan bahan.** Untuk pegas heliks rapat dengan kawat bulat,

$$k\approx\frac{Gd^4}{8D^3N_a}.$$

$G$ adalah modulus geser, $d$ diameter kawat, $D$ diameter rata-rata lilitan, dan $N_a$ jumlah lilitan aktif. Jangan memakai diameter luar sebagai $D$.

Rujukan tambahan: [Applied Mechanics, bagian Springs, Jönköping University](https://mechanics.ju.se/MachineElements/springs.html).`, 'Cara dinamis dan geometri menjadi pemeriksaan silang terhadap hasil uji statis.'),
    step('gmd24u1q3-s3', 'Baca bentuk peluruhan amplitudo', tex`Pada **redaman viskos**, gaya redaman sebanding dengan kecepatan. Puncak pada sisi sama mengikuti

$$X_n=X_0e^{-n\delta}.$$

Rasio $X_n/X_{n+1}$ hampir tetap. Grafik logaritma amplitudo terhadap nomor siklus mendekati garis lurus.

Pada **redaman Coulomb**, besar gaya gesek ideal hampir tetap dan arahnya melawan kecepatan. Selama benda masih meluncur, amplitudo berkurang sekitar $4F_c/k$ setiap satu siklus penuh. Selisih puncaknya hampir tetap, dan benda dapat berhenti dalam waktu terbatas.

Ukur beberapa puncak. Data nyata bisa memuat campuran kedua redaman, bukan satu model murni.`, 'Bandingkan rasio dan selisih puncak untuk membedakan bentuk peluruhan.', 'Penurunan 2Fc/k berlaku untuk setengah siklus, bukan satu siklus penuh.'),
    step('gmd24u1q3-s4', 'Pisahkan sifat sistem dari cara melepasnya', tex`Untuk sistem linear tanpa redaman, $\omega_n=\sqrt{k/m}$. Kondisi awal menentukan amplitudo dan fase, bukan frekuensi alami.

Misalnya, massa yang sama dilepas dari $1$ cm atau $2$ cm. Jika pegas tetap linear, kedua gerak punya periode sama, tetapi amplitudonya berbeda.

Jika frekuensi berubah saat amplitudo awal membesar, periksa asumsi: pegas bisa tidak linear, kontak bisa berubah, atau sudut gerak sudah terlalu besar. Pada redaman viskos linear, $\omega_d$ juga tetap ketika $m,k,c$ tetap.`, 'Kondisi awal memilih solusi dari model yang sama; kondisi awal tidak mengubah koefisien model.'),
  ],
  finalAnswer: 'Empat pendekatan: uji statis, getaran bebas, gaya harmonik, dan geometri bahan. Viskos memberi rasio puncak tetap; Coulomb ideal memberi selisih puncak tetap selama meluncur. Kondisi awal tidak mengubah frekuensi alami model linear.',
  takeaway: 'Sebutkan data yang diukur dan asumsi setiap metode. Nama metode saja belum menjelaskan cara mendapat kekakuan.',
};

export const uts2_2024_1: ProblemItem = {
  id: 'gmd-2024-uts2-1', slug: '2024-uts2-suspensi-jalan', kind: 'problem', title: 'Merancang suspensi untuk jalan sinus',
  source: 'UTS 2 2024 · Soal 1', exam: { term: 'UTS 2', year: 2024, number: 1 }, difficulty: 'menengah', estimatedMinutes: 25,
  sourceDetails: { ...sourceFile('1lJUkxGVZ-lvyp1gece5pWKGWhCoG-8RV', 'UTS2 (1)_Getmek_2024.jpg', [1], tex`1. Forced Vibration
A carbody with a mass of m=1,500 kg travels on a road with a sinusoidal surface profile y(t). The road profile has an amplitude of 10 cm and a wavelength of λ=20 m. The carbody is equipped with a suspension system consisting of a spring (k) and a damper (c). The carbody travels at a constant speed of v=72 km/h.
a. [5%] Draw a free body diagram of the carbody.
b. [10%] Derive the equation of motion of the carbody.
c. [10%] If the damping coefficient c=0, calculate the maximum spring stiffness k required to ensure that the vertical vibration amplitude of the carbody is less than 1 cm.
d. [10%] Calculate the static deflection (delta) of the spring. Is this value can be applied practically? Use a gravity constant of g=10 m/s².
e. [5%] Calculate the critical speed of the carbody (in km/h) at which the vertical vibration amplitude is highest.`), references: [refs.harmonic] },
  statement: tex`Mobil bermassa $1500\,\text{kg}$ bergerak pada jalan sinus beramplitudo $Y=0.10\,\text{m}$ dan panjang gelombang $\lambda=20\,\text{m}$. Kecepatannya $72\,\text{km/jam}$. Gunakan model massa di atas pegas dan peredam untuk menentukan batas kekakuan tanpa redaman agar amplitudo mobil kurang dari $1\,\text{cm}$. Lalu nilai defleksi statis dan kecepatan resonansinya.`,
  given: [tex`$m=1500\,\text{kg},\ Y=0.10\,\text{m},\ \lambda=20\,\text{m},\ v=72\,\text{km/jam}$.`, tex`Bagian (c-e): $c=0,\ g=10\,\text{m/s}^2,\ X<0.01\,\text{m}$.`],
  asked: '(a) FBD. (b) Persamaan gerak. (c) Batas atas k. (d) Defleksi statis dan kelayakannya. (e) Kecepatan kritis.',
  assumptions: ['Koordinat x dan y dihitung dari keseimbangan statis.', 'Roda mengikuti jalan tanpa kehilangan kontak; massa roda tidak dimodelkan.', 'Bagian desain memakai respons tunak tanpa redaman.'],
  steps: [
    step('gmd24u2q1-s1', 'Ubah gelombang jalan menjadi frekuensi waktu', tex`Kecepatan mobil dalam SI adalah $v=72/3.6=20\,\text{m/s}$. Mobil melewati satu gelombang jalan setiap $\lambda/v=1$ s, sehingga

$$f=\frac v\lambda=1\,\text{Hz},\qquad\omega=2\pi\frac v\lambda=2\pi\,\text{rad/s}.$$

Kita dapat memilih asal waktu sehingga $y(t)=Y\sin\omega t$. Panjang gelombang jalan menentukan jarak, sedangkan kecepatan mengubah jarak itu menjadi waktu.`, 'Frekuensi eksitasi berasal dari kecepatan kendaraan dan panjang gelombang, bukan dari pegas.'),
    step('gmd24u2q1-s2', 'Gunakan gaya relatif pegas dan peredam', tex`Pegas merasakan selisih posisi $x-y$, dan peredam merasakan selisih kecepatan $\dot x-\dot y$. Pada FBD di sekitar setimbang, tulis kedua gaya dinamis serta gaya inersia $-m\ddot x$:

$$-k(x-y)-c(\dot x-\dot y)-m\ddot x=0.$$

Jadi,

$$\boxed{m\ddot x+c\dot x+kx=c\dot y+ky}.$$

Berat dan gaya pegas awal saling meniadakan pada keseimbangan statis. Berat tetap diperlukan saat menghitung defleksi statis nanti.`, 'Gerak alas mengubah panjang pegas melalui selisih gerak kedua ujungnya.', 'Memakai gaya pegas -kx akan menghilangkan masukan jalan.'),
    step('gmd24u2q1-s3', 'Cari batas kekakuan', tex`Untuk $c=0$, rasio amplitudo absolut mobil terhadap jalan adalah

$$\frac XY=\frac1{|1-r^2|},\qquad r^2=\frac{m\omega^2}{k}.$$

Targetnya $X/Y<0.01/0.10=0.1$. Karena $r^2\ge0$, satu-satunya wilayah yang memenuhi adalah $r^2>11$.

$$\boxed{0<k<\frac{m\omega^2}{11}=5383.42\,\text{N/m}}.$$

Angka $5383.42$ adalah **batas atas**, bukan nilai maksimum yang memenuhi pertidaksamaan ketat. Tepat pada batas, $X=1$ cm; pilih $k$ sedikit lebih kecil untuk $X<1$ cm.`, 'Persyaratan kurang dari harus tetap berupa pertidaksamaan ketat.'),
    step('gmd24u2q1-s4', 'Periksa defleksi statis', tex`Defleksi akibat berat adalah $\Delta=mg/k$. Pada batas kekakuan:

$$\Delta_{\mathrm{batas}}=\frac{1500(10)}{5383.42}=2.78633\,\text{m}.$$

Untuk $k$ yang benar-benar memenuhi target, $\Delta>2.78633$ m. Defleksi hampir tiga meter tidak sesuai ruang kerja suspensi mobil biasa.

Jadi, model menunjukkan konflik desain: pegas sangat lunak mengurangi gerak absolut pada frekuensi kerja, tetapi membuat penurunan statis terlalu besar. Kita perlu mengubah rancangan atau target, bukan mengabaikan defleksi ini.`, 'Hasil dinamis harus dinilai bersama kebutuhan menahan beban statis.'),
    step('gmd24u2q1-s5', 'Hitung kecepatan resonansi', tex`Tanpa redaman, resonansi terjadi saat frekuensi jalan sama dengan frekuensi alami:

$$\frac{2\pi v_{\mathrm{kritis}}}{\lambda}=\sqrt{\frac{k}{m}}.$$

Untuk kekakuan pada batas,

$$\boxed{v_{\mathrm{kritis}}=\frac{\lambda}{2\pi}\sqrt{\frac{k}{m}}=\frac{72}{\sqrt{11}}=21.7088\,\text{km/jam}}.$$

Jika $k$ dipilih lebih kecil, kecepatan kritis juga lebih kecil. Model tanpa redaman tidak punya amplitudo tunak hingga tepat di resonansi; amplitudo ideal tumbuh terhadap waktu.`, 'Kecepatan mengatur frekuensi jalan yang diterima mobil.'),
  ],
  finalAnswer: tex`$$\boxed{k<5383.42\,\text{N/m},\qquad\Delta>2.78633\,\text{m}}$$ Pada batas kekakuan, $v_{\mathrm{kritis}}=21.7088\,\text{km/jam}$. Defleksi statis membuat rancangan tanpa redaman ini tidak praktis.`,
  takeaway: 'Keberhasilan isolasi pada satu kecepatan belum berarti suspensi layak untuk menahan beban dan melewati resonansi.',
};

export const uts2_2024_2: ProblemItem = {
  id: 'gmd-2024-uts2-2', slug: '2024-uts2-batang-dua-massa', kind: 'problem', title: 'Gerak naik-turun dan putar pada batang dua massa',
  source: 'UTS 2 2024 · Soal 2', exam: { term: 'UTS 2', year: 2024, number: 2 }, difficulty: 'lanjut', estimatedMinutes: 28,
  sourceDetails: { ...sourceFile('1lJUkxGVZ-lvyp1gece5pWKGWhCoG-8RV', 'UTS2 (1)_Getmek_2024.jpg', [1], tex`2. A 2-DoF Vibration System
A mechanical system consists of a massless rigid rod and two masses, m and 2m. This system is suspended by two springs, each with a spring stiffness k, as shown in the figure below. This system undergoes vibrations with 2 degrees of freedom. Using coordinates y and θ as illustrated in the figure below, please answer the following questions.
a. [5%] Draw a free body diagram of the system.
b. [10%] Derive the equations of motion of the system in matrix form.
c. [10%] Determine the natural frequencies of the system, i.e., ωn1 and ωn2.
d. [10%] Determine the mode shapes of the system, i.e., Y/Θ.`), additionalPapers: [{ url: 'https://drive.google.com/file/d/1tvaCvoMe5ChtGfRvPGSMZm7OWvzrVv2E/view', file: 'UTS2 (2)_Getmek_2024.jpg.jpg', pages: [2] }], references: [refs.modes, { url: 'https://drive.google.com/file/d/1tvaCvoMe5ChtGfRvPGSMZm7OWvzrVv2E/view', title: 'Gambar batang dan koordinat, UTS 2 2024 halaman 2', pages: [2] }] },
  statement: tex`Batang tak bermassa memiliki panjang $3l$. Pegas $k$ menopang kedua ujungnya. Massa $m$ berada pada jarak $l$ dari ujung kiri dan massa $2m$ pada jarak $2l$. Koordinat $y$ positif ke atas di ujung kiri; sudut kecil $\theta$ positif berlawanan arah jarum jam. Cari matriks, frekuensi, dan rasio ragam dengan kedua koordinat itu.`,
  given: [tex`Posisi sepanjang batang: pegas kiri 0, massa m di l, massa 2m di 2l, pegas kanan di 3l.`, 'Batang kaku, tak bermassa; kedua pegas bernilai k.'],
  asked: tex`(a) FBD. (b) Matriks $\mathbf M$ dan $\mathbf K$ untuk $\mathbf q=[y,\theta]^T$. (c) $\omega_{n1},\omega_{n2}$. (d) $Y/\Theta$ setiap ragam.`,
  assumptions: ['Sudut kecil, gerak vertikal dari keseimbangan statis, tanpa redaman.', 'Koordinat y berada di ujung kiri, bukan pusat massa.'],
  steps: [
    step('gmd24u2q2-s1', 'Tulis perpindahan tiap titik', tex`Pada batang kaku, titik berjarak $s$ dari ujung kiri bergerak vertikal sebesar $y+s\theta$. Maka,

$$x_m=y+l\theta,\quad x_{2m}=y+2l\theta,\quad e_{k1}=y,\quad e_{k2}=y+3l\theta.$$

FBD memuat gaya pegas $-ky$ di kiri dan $-k(y+3l\theta)$ di kanan. Tambahkan gaya inersia $-m(\ddot y+l\ddot\theta)$ dan $-2m(\ddot y+2l\ddot\theta)$ di lokasi kedua massa.

Berat dan gaya pegas statis sudah saling menyeimbangkan; kita menulis gaya dinamis tambahannya.`, 'Satu hubungan geometri menghasilkan perpindahan, kecepatan, dan percepatan tiap titik.'),
    step('gmd24u2q2-s2', 'Susun neraca gaya dan momen', tex`Neraca gaya vertikal bertanda nol:

$$-ky-k(y+3l\theta)-m(\ddot y+l\ddot\theta)-2m(\ddot y+2l\ddot\theta)=0.$$

Neraca momen D’Alembert terhadap ujung kiri:

$$-3kl(y+3l\theta)-ml(\ddot y+l\ddot\theta)-4ml(\ddot y+2l\ddot\theta)=0.$$

Keduanya memberi

$$\boxed{\begin{bmatrix}3m&5ml\\5ml&9ml^2\end{bmatrix}\begin{bmatrix}\ddot y\\\ddot\theta\end{bmatrix}+\begin{bmatrix}2k&3kl\\3kl&9kl^2\end{bmatrix}\begin{bmatrix}y\\\theta\end{bmatrix}=\mathbf0}.$$

Matriks massa tidak diagonal karena koordinat translasi berada di ujung, bukan pusat massa.`, 'Metode D’Alembert tetap sah untuk titik acuan bergerak saat semua gaya inersia tiap massa ikut dihitung.'),
    step('gmd24u2q2-s3', 'Sederhanakan persamaan karakteristik', tex`Supaya kedua koordinat punya satuan panjang, gunakan amplitudo $[Y,l\Theta]$. Definisikan $\lambda=m\omega^2/k$. Persamaan amplitudo menjadi

$$\begin{bmatrix}2-3\lambda&3-5\lambda\\3-5\lambda&9-9\lambda\end{bmatrix}\begin{bmatrix}Y\\l\Theta\end{bmatrix}=\mathbf0.$$

Determinan nol memberi

$$2\lambda^2-15\lambda+9=0,\qquad\lambda_{1,2}=\frac{15\mp3\sqrt{17}}4.$$

Kedua akar positif: $\lambda_1=0.657671$ dan $\lambda_2=6.842329$.`, 'Skala panjang l menghilangkan campuran satuan saat mencari akar.'),
    step('gmd24u2q2-s4', 'Hitung frekuensi dan rasio ragam', tex`Frekuensinya adalah

$$\boxed{\omega_{n1}=\sqrt{0.657671\,\frac{k}{m}},\qquad\omega_{n2}=\sqrt{6.842329\,\frac{k}{m}}}.$$

Dari baris pertama,

$$\frac{Y}{l\Theta}=-\frac{3-5\lambda}{2-3\lambda}.$$

Masukkan tiap akar:

$$\boxed{\left(\frac Y\Theta\right)_1=\frac{9+3\sqrt{17}}2l=10.684658l},$$
$$\boxed{\left(\frac Y\Theta\right)_2=\frac{9-3\sqrt{17}}2l=-1.684658l}.$$

Rasio $Y/\Theta$ bukan bilangan tanpa satuan; faktor panjang $l$ harus tetap ada.`, 'Frekuensi menentukan rasio gerak melalui persamaan matriks yang sama.'),
    step('gmd24u2q2-s5', 'Lihat gerak kedua massa', tex`Pada ragam pertama, pilih $l\Theta=1$. Ujung kiri memiliki $Y=10.684658$, sehingga gerak massa sebanding dengan $11.684658$ dan $12.684658$. Kedua massa bergerak searah.

Pada ragam kedua, $Y=-1.684658$. Gerak massa sebanding dengan $-0.684658$ dan $0.315342$. Kedua massa bergerak berlawanan.

Nilai ini menunjukkan pola relatif saja. Kamu boleh mengalikan semua komponen satu ragam dengan konstanta yang sama tanpa mengubah pola fisiknya.`, 'Periksa ragam pada titik massa, bukan hanya pada koordinat ujung batang.'),
  ],
  finalAnswer: tex`$$\boxed{\begin{aligned}\omega_{n1,2}^2&=\frac{k}{m}\frac{15\mp3\sqrt{17}}4,\\(Y/\Theta)_{1,2}&=\frac{9\pm3\sqrt{17}}2\,l.\end{aligned}}$$`,
  takeaway: 'Koordinat yang tidak berada di pusat massa menimbulkan suku silang pada matriks massa. Suku itu punya makna fisik.',
};

export const uts2_2024_3: ProblemItem = {
  id: 'gmd-2024-uts2-3', slug: '2024-uts2-data-rotor', kind: 'problem', title: 'Baca kecepatan dan fase dari data rotor',
  source: 'UTS 2 2024 · Soal 3', exam: { term: 'UTS 2', year: 2024, number: 3 }, difficulty: 'menengah', estimatedMinutes: 22,
  sourceDetails: { ...sourceFile('1tvaCvoMe5ChtGfRvPGSMZm7OWvzrVv2E', 'UTS2 (2)_Getmek_2024.jpg.jpg', [2], `3. Practicum Questions
a. [10%] The following figure shows the results of proximity probe and vibration measurements.
i. Estimate the rotational speed of the rotor.
ii. Estimate the phase angle of the vibration.
b. [10%] Based on the unbalance case, draw a graph showing the relationship between the unbalance force and rotor speed. Also, draw a graph between vibration amplitude and rotor speed. Provide comments on both graphs based on your understanding.
c. [5%] How do you determine the natural frequency of the system based on the practicum you did.`), references: [refs.rotor, refs.harmonic] },
  statement: tex`Sinyal acuan putaran memberi waktu $0.180$ dan $0.207\,\text{s}$ pada dua kejadian berurutan. Kurva percepatan memiliki lembah pada $0.184\,\text{s}$. Cari putaran dan selisih fase yang dapat dibaca dari grafik. Lalu jelaskan bentuk kurva gaya ketakseimbangan serta amplitudo terhadap kecepatan, dan cara mengukur frekuensi alami.`,
  given: [tex`Dua penanda putaran: $t_1=0.180\,\text{s}$ dan $t_2=0.207\,\text{s}$.`, tex`Lembah percepatan: $t_a=0.184\,\text{s}$, $a\approx-11.8146\,\text{m/s}^2$.`],
  asked: '(a-i) Putaran rotor. (a-ii) Selisih fase. (b) Dua grafik dan maknanya. (c) Cara mendapatkan frekuensi alami.',
  assumptions: ['Sinyal acuan memberi satu kejadian per putaran.', 'Penanda waktu merupakan nilai baca yang dibulatkan.', 'Grafik amplitudo memakai model satu derajat kebebasan dengan massa tak seimbang dan redaman viskos.'],
  sourceNotes: ['Grafik bawah mengukur percepatan. Nilai fase 53.3° menyatakan selisih waktu dari penanda putaran ke lembah percepatan. Fase perpindahan absolut memerlukan arah sensor, polaritas, dan definisi acuan.'],
  steps: [
    step('gmd24u2q3-s1', 'Hitung lama satu putaran', tex`Satu selang kejadian pada probe berarti satu putaran:

$$T=0.207-0.180=0.027\,\text{s}.$$

$$f=\frac1T=37.0370\,\text{Hz},\quad n=60f=2222.22\,\text{rpm},\quad\omega=2\pi f=232.711\,\text{rad/s}.$$

Hasil merupakan perkiraan dari label grafik. Jika probe memberi lebih dari satu pulsa per putaran, jumlah pulsa itu harus masuk pembagi.`, 'Frekuensi pulsa menjadi frekuensi putar hanya setelah jumlah pulsa per putaran diketahui.'),
    step('gmd24u2q3-s2', 'Ubah jeda waktu menjadi sudut fase', tex`Lembah percepatan datang $\Delta t=0.184-0.180=0.004$ s setelah kejadian acuan.

$$\boxed{\Delta\phi=360^\circ\frac{\Delta t}{T}=360^\circ\frac{0.004}{0.027}=53.33^\circ}.$$

Pernyataan yang langsung didukung grafik: **lembah percepatan tertinggal sekitar 53.3° dari penanda putaran**.

Untuk gerak harmonik, $a=-\omega^2x$. Jadi, percepatan dan perpindahan berbeda fase $180^\circ$. Kita tidak boleh langsung menamai angka tadi sebagai fase perpindahan terhadap gaya tanpa definisi acuan tambahan.`, 'Sudut fase harus menyebut dua kejadian atau dua sinyal yang dibandingkan.'),
    step('gmd24u2q3-s3', 'Gambar gaya ketakseimbangan', tex`Massa tak seimbang $m_u$ pada eksentrisitas $e$ memberi amplitudo gaya

$$F_0=m_ue\omega^2.$$

Kurva terhadap $\omega$ berupa parabola yang mulai dari nol. Jika putaran menjadi dua kali, gaya menjadi empat kali. Gaya ini terus naik; tidak ada puncak resonansi pada **gaya sumber**.

Dalam grafik tak berdimensi dengan $r=\omega/\omega_n$, nilai $F_0/(m_ue\omega_n^2)=r^2$.`, 'Pisahkan gaya yang dibangkitkan rotor dari respons struktur terhadap gaya itu.'),
    step('gmd24u2q3-s4', 'Gambar respons amplitudo mesin', tex`Untuk massa total $M$, respons tunak memiliki amplitudo

$$X=\frac{m_ue}{M}\frac{r^2}{\sqrt{(1-r^2)^2+(2\zeta r)^2}}.$$

Saat $r\to0$, amplitudo menuju nol. Di dekat frekuensi alami, amplitudo dapat memuncak. Saat $r\to\infty$, $X\to m_ue/M$.

Untuk $\zeta<1/\sqrt2$, puncak kurva ketakseimbangan terjadi pada $r=1/\sqrt{1-2\zeta^2}$, sedikit **di atas** satu. Hasil ini berbeda dari gaya harmonik beramplitudo tetap, yang puncaknya sedikit di bawah satu.

Pada $\zeta=0$, model tidak memiliki respons tunak hingga di $r=1$.`, 'Gaya ketakseimbangan ikut membesar ketika putaran naik, sehingga lokasi puncaknya berubah.'),
    step('gmd24u2q3-s5', 'Ukur frekuensi alami dengan acuan yang tepat', tex`Pada uji bebas, beri gangguan kecil lalu rekam respons setelah gangguan berhenti. Ukur $T_d$ dari beberapa siklus dan $\zeta$ dari peluruhan puncak:

$$\omega_n=\frac{2\pi}{T_d\sqrt{1-\zeta^2}}.$$

Pada uji rotor, ubah putaran perlahan dan cocokkan kurva amplitudo dengan model ketakseimbangan. Jangan langsung menyamakan putaran puncak dengan $\omega_n$ jika redaman tidak kecil.

Sumber materi tidak memuat prosedur praktikum rinci. Kedua cara ini menjelaskan dasar pengukuran; gunakan prosedur dan kalibrasi alat yang benar-benar dipakai di kelas.`, 'Frekuensi puncak uji paksa dan frekuensi alami perlu dibedakan.'),
  ],
  finalAnswer: tex`$$\boxed{n\approx2222\,\text{rpm},\qquad\Delta\phi\approx53.3^\circ}$$ Fase itu membandingkan penanda putaran dengan lembah percepatan. Gaya ketakseimbangan naik sebagai $\omega^2$; amplitudo mesin dapat memuncak lalu mendekati $m_ue/M$.`,
  takeaway: 'Grafik harus menjelaskan besaran sumbu dan acuan fase. Kurva gaya sumber tidak sama dengan kurva respons.',
};

const uasNotes = ['Arsip berada di folder 2024 untuk tahun akademik 2024/2025; naskah bertanggal 14 Januari 2025.', 'Foto tersedia untuk halaman 1, 2, dan 3 dari naskah berlabel empat halaman. Ketiga soal bernilai total 100% terbaca; halaman 4 tidak tersedia.'];

export const uas_2024_1: ProblemItem = {
  id: 'gmd-2024-uas-1', slug: '2024-uas-balok-respons', kind: 'problem', title: 'Identifikasi pegas dan redaman pada balok berengsel',
  source: 'UAS 2024/2025 · Soal 1', exam: { term: 'UAS', year: 2024, number: 1 }, difficulty: 'lanjut', estimatedMinutes: 28,
  sourceDetails: { ...sourceFile('1J7Xke6sgAvYocp58_qsSHnxwp5F76OQH', 'UAS (1)_Getmek_2024.jpg', [1], tex`1. [35%] 1-DoF Free Vibration
A uniform beam with a mass m and length L is suspended by a hinge at point O, and connected to a damper c and a spring k, as shown in Figure 1. The center of gravity G of the beam is located at its midpoint. Figure 2 shows the system's response after an initial condition is applied to the beam. The given parameters are as follows: m=4 kg, L=1 m, a=20 cm, b=80 cm, d=1 cm, $J_G=\frac1{12}mL^2$.
a. [10%] Draw a free body diagram of the beam.
b. [10%] Derive the equation of motion of the beam.
c. [5%] Based on the response, calculate the damping ratio ζ of the system.
d. [5%] Calculate the spring stiffness, k.
e. [5%] Calculate the damping constant, c.`), additionalPapers: [{ url: 'https://drive.google.com/file/d/14BnVC6Gwx7csBN_9NL18ku44t6xc7_Gt/view', file: 'UAS (2)_Getmek_2024.jpg', pages: [2] }], references: [refs.viscous, refs.decrement, { url: 'https://drive.google.com/file/d/14BnVC6Gwx7csBN_9NL18ku44t6xc7_Gt/view', title: 'Lanjutan perintah soal 1, UAS 2024/2025 halaman 2', pages: [2] }] },
  statement: tex`Balok homogen bermassa $4\,\text{kg}$ dan panjang $1\,\text{m}$ berengsel $d=1$ cm dari ujung kiri. Peredam berjarak $a=20$ cm dari engsel, pegas berjarak $b=80$ cm. Grafik memberi puncak $0.0289305\,\text{rad}$ pada $1.010$ s dan $0.0144972\,\text{rad}$ pada $3.622$ s. Di antara kedua puncak ada 11 siklus. Cari persamaan gerak, rasio redaman, $k$, dan $c$.`,
  given: [tex`$m=4\,\text{kg},\ L=1\,\text{m},\ d=0.01\,\text{m},\ a=0.20\,\text{m},\ b=0.80\,\text{m}$.`, tex`$(t_1,\Theta_1)=(1.010,0.0289305)$ dan $(t_2,\Theta_2)=(3.622,0.0144972)$.`, 'Grafik menunjukkan 11 selang puncak searah di antara dua penanda.'],
  asked: '(a) FBD. (b) Model sudut kecil. (c) ζ. (d) k. (e) c.',
  assumptions: ['Gerak kecil sekitar keseimbangan horizontal.', 'Dimensi a dan b pada gambar diukur dari engsel, sedangkan d dari ujung kiri ke engsel.', 'Nilai baca grafik memiliki pembulatan; hasil parameter merupakan estimasi.'],
  sourceNotes: uasNotes,
  steps: [
    step('gmd24uasq1-s1', 'Tentukan inersia dan titik gaya', tex`Pusat massa berada di tengah balok, tetapi engsel bergeser $d$ dari ujung kiri. Jadi, jarak $OG=L/2-d=0.49$ m.

$$J_O=\frac{mL^2}{12}+m\left(\frac L2-d\right)^2=\frac4{12}+4(0.49)^2=1.293733\,\text{kg m}^2.$$

Pada FBD, gambar berat di $G$, reaksi engsel, gaya pegas pada $b$, gaya redaman pada $a$, dan kopel inersia $-J_O\ddot\theta$. Berat dan gaya pegas awal menyeimbangkan momen statis.`, 'Engsel yang dekat ujung tetap berbeda dari engsel tepat di ujung.'),
    step('gmd24uasq1-s2', 'Susun persamaan gerak kecil', tex`Titik peredam bergerak vertikal $a\theta$ dan titik pegas $b\theta$. Momen dinamis bertanda nol:

$$-ca^2\dot\theta-kb^2\theta-J_O\ddot\theta=0.$$

Jadi,

$$\boxed{J_O\ddot\theta+ca^2\dot\theta+kb^2\theta=0}.$$

Pada keseimbangan horizontal, perubahan momen berat tidak memiliki suku linear dalam $\theta$. Karena itu, berat tidak menambah kekakuan sudut linear pada model ini.`, 'Pisahkan momen statis dari perubahan momen yang menimbulkan getaran.', 'Jangan memasukkan mgL/2 sebagai kekakuan seperti pada bandul tegak.'),
    step('gmd24uasq1-s3', 'Hitung periode dari 11 siklus', tex`Selisih waktu penanda adalah $\Delta t=3.622-1.010=2.612$ s. Grafik memuat 11 siklus, bukan satu:

$$T_d=\frac{2.612}{11}=0.237455\,\text{s},\qquad\omega_d=\frac{2\pi(11)}{2.612}=26.46058\,\text{rad/s}.$$

$$\delta=\frac1{11}\ln\frac{0.0289305}{0.0144972}=0.06281281.$$

Pemilihan jumlah siklus sangat penting: salah satu siklus langsung mengubah frekuensi dan hasil kekakuan.`, 'Gunakan jumlah selang puncak searah yang benar-benar tampak di grafik.'),
    step('gmd24uasq1-s4', 'Ubah peluruhan menjadi parameter modal', tex`Dari penurunan logaritmik,

$$\zeta=\frac{\delta}{\sqrt{4\pi^2+\delta^2}}=0.00999647.$$

$$\omega_n=\frac{\omega_d}{\sqrt{1-\zeta^2}}=26.46190\,\text{rad/s}.$$

Kita juga bisa memperoleh laju selubung langsung:

$$\alpha=\zeta\omega_n=\frac{\ln(0.0289305/0.0144972)}{2.612}\approx0.264526\,\text{s}^{-1}.$$

Redamannya kecil, sehingga $\omega_n$ hampir sama dengan $\omega_d$, sesuai banyaknya siklus sebelum amplitudo turun banyak.`, 'Laju peluruhan dan frekuensi osilasi mengukur dua sifat yang berbeda.'),
    step('gmd24uasq1-s5', 'Kembalikan hasil ke elemen linear', tex`Dari model putar, $kb^2=J_O\omega_n^2$ dan $ca^2=2J_O\alpha$. Maka,

$$\boxed{k=\frac{1.293733(26.46190)^2}{0.80^2}=1415.49\,\text{N/m}}.$$

$$\boxed{c=\frac{2(1.293733)(0.264526)}{0.20^2}=17.1113\,\text{N s/m}}.$$

Periksa rasio dua puncak dengan $e^{-\alpha\Delta t}\approx0.5011$. Nilai ini cocok dengan $0.0144972/0.0289305$.`, 'Pegas dan peredam terpasang pada lengan berbeda, jadi faktor b² dan a² tidak boleh tertukar.'),
  ],
  finalAnswer: tex`$$\boxed{\zeta\approx0.00999647,\qquad k\approx1415.49\,\text{N/m},\qquad c\approx17.1113\,\text{N s/m}}$$ Nilai ini memakai 11 siklus pada grafik dan inersia terhadap engsel yang bergeser 1 cm.`,
  takeaway: 'Ketelitian membaca grafik dan geometri engsel sama pentingnya dengan rumus peluruhan.',
};

export const uas_2024_2: ProblemItem = {
  id: 'gmd-2024-uas-2', slug: '2024-uas-dua-rotor', kind: 'problem', title: 'Dua rotor berlawanan arah dan gaya lantai',
  source: 'UAS 2024/2025 · Soal 2', exam: { term: 'UAS', year: 2024, number: 2 }, difficulty: 'menengah', estimatedMinutes: 25,
  sourceDetails: { ...sourceFile('14BnVC6Gwx7csBN_9NL18ku44t6xc7_Gt', 'UAS (2)_Getmek_2024.jpg', [2], tex`2. [30%] 1-DoF Forced Vibration
A machine with a total mass M is suspended by two springs and a damper, as illustrated in Figure 3. The machine contains two rotating parts, each with an unbalanced mass m and radius r, rotating at a rotational speed n. The given parameters are as follows: M=100 kg, m=0.05 kg, r=0.3 m, n=900 rpm, k=4×10⁵ N/m, c=1000 Ns/m.
a. [10%] Derive a free body diagram of the machine.
b. [5%] Derive the equation of motion of the machine.
c. [5%] Calculate the total centrifugal force and its direction.
d. [5%] Calculate the vibration amplitude of the machine.
e. [5%] Calculate the resultant force acting to the floor.`), references: [refs.rotor, refs.harmonic] },
  statement: tex`Mesin bermassa total $M=100$ kg memiliki dua rotor dengan massa tak seimbang $m=0.05$ kg pada radius $r=0.3$ m. Keduanya berputar berlawanan arah pada $900$ rpm dengan fase cermin seperti gambar. Dua pegas masing-masing $k/2$ dan satu peredam menopang mesin; $k=4\times10^5$ N/m dan $c=1000$ N s/m. Cari gaya eksitasi, amplitudo mesin, dan gaya dinamis ke lantai.`,
  given: [tex`$M=100\,\text{kg},\ m=0.05\,\text{kg}$ per rotor, $r=0.3\,\text{m},\ n=900\,\text{rpm}$.`, tex`Kekakuan total $k=4\times10^5\,\text{N/m}$; $c=1000\,\text{N s/m}$.`],
  asked: '(a) FBD. (b) Persamaan gerak. (c) Besar dan arah gaya rotor total. (d) Amplitudo mesin. (e) Gaya lantai.',
  assumptions: ['Kedua rotor sinkron dan bercermin, sehingga gaya mendatar saling meniadakan.', 'M adalah massa total yang bergerak; tidak menambah 2m lagi.', 'Gerak vertikal sekitar keseimbangan statis; gaya lantai yang dihitung adalah komponen dinamis.'],
  sourceNotes: [...uasNotes, 'Setiap pegas pada gambar bernilai k/2, sehingga kekakuan totalnya k. Nilai k pada daftar data bukan kekakuan setiap pegas.'],
  steps: [
    step('gmd24uasq2-s1', 'Gabungkan kedua gaya rotor', tex`Ubah putaran menjadi rad/s:

$$\omega=\frac{2\pi n}{60}=30\pi=94.24778\,\text{rad/s}.$$

Setiap massa tak seimbang memberi amplitudo gaya $mr\omega^2$. Pada pasangan bercermin, komponen mendatar berlawanan dan komponen vertikal searah.

$$F_y(t)=2mr\omega^2\sin\omega t,\qquad F_x(t)=0.$$

Amplitudo vertikal total:

$$\boxed{F_0=2(0.05)(0.3)(94.24778)^2=266.479\,\text{N}}.$$

Gaya vertikal berganti arah setiap setengah putaran; resultannya bukan gaya tetap ke atas.`, 'Arah dan fase kedua rotor menentukan apakah gaya saling menambah atau meniadakan.'),
    step('gmd24uasq2-s2', 'Susun diagram dan persamaan mesin', tex`Pada FBD dinamis, dua pegas memberi gaya total $-kx$, peredam $-c\dot x$, rotor memberi $F_y(t)$, dan inersia memberi $-M\ddot x$.

$$F_0\sin\omega t-kx-c\dot x-M\ddot x=0.$$

Jadi,

$$\boxed{100\ddot x+1000\dot x+400000x=266.479\sin(94.24778t)}.$$

Berat dan gaya pegas awal sudah seimbang. Gaya rotor masuk sebagai eksitasi harmonik terhadap koordinat vertikal mesin.`, 'Jumlahkan dua pegas paralel, tetapi gunakan massa total satu kali.'),
    step('gmd24uasq2-s3', 'Hitung amplitudo dan fase mesin', tex`Amplitudo respons tunak adalah

$$X=\frac{F_0}{\sqrt{(k-M\omega^2)^2+(c\omega)^2}}.$$

Masukkan $k-M\omega^2\approx-488264.396\,\text{N/m}$ dan $c\omega\approx94247.780\,\text{N/m}$:

$$\boxed{X=0.000535877\,\text{m}=0.535877\,\text{mm}}.$$

Fase perpindahan tertinggal sebesar

$$\phi=\operatorname{atan2}(c\omega,k-M\omega^2)\approx169.08^\circ.$$

Frekuensi kerja melampaui frekuensi alami $\sqrt{k/M}=63.2456\,\text{rad/s}$, sehingga fase sudah mendekati berlawanan.`, 'Gunakan kekakuan dinamis k−Mω² dan kontribusi redaman dalam kuadrat.'),
    step('gmd24uasq2-s4', 'Hitung gaya dinamis ke lantai', tex`Gaya yang diteruskan melalui pegas dan peredam adalah $F_T(t)=kx+c\dot x$. Kedua komponennya berselisih fase $90^\circ$:

$$F_{T,0}=X\sqrt{k^2+(c\omega)^2}.$$

$$\boxed{F_{T,0}=220.220\,\text{N}}.$$

Rasio transmisinya $F_{T,0}/F_0\approx0.8264$. Nilai ini lebih kecil dari satu, tetapi tidak nol. Jika yang diminta gaya lantai total sesaat, tambahkan beban statis $Mg$ dengan konvensi arah yang sama.`, 'Gaya ke lantai bukan langsung gaya rotor; respons massa mengubah besarnya.', 'Jangan menjumlah kX dan cωX secara biasa.'),
  ],
  finalAnswer: tex`$$\boxed{F_0=266.479\,\text{N}\ \text{(vertikal)},\quad X=0.535877\,\text{mm},\quad F_{T,0}=220.220\,\text{N}}$$`,
  takeaway: 'Periksa fase rotor, nilai setiap pegas, dan arti massa total sebelum memasukkan angka.',
};

export const uas_2024_3: ProblemItem = {
  id: 'gmd-2024-uas-3', slug: '2024-uas-aksial-dua-massa', kind: 'problem', title: 'Pendekatan dua massa untuk getaran aksial batang',
  source: 'UAS 2024/2025 · Soal 3', exam: { term: 'UAS', year: 2024, number: 3 }, difficulty: 'menengah', estimatedMinutes: 25,
  sourceDetails: { ...sourceFile('1nL9JLzBVIBkNF5M9qTFJbJ8R4eTBvuYJ', 'UAS (3)_Getmek_2024.jpg', [3], tex`3. [35%] 2-DoF Free Vibration
A cantilever beam with a mass m, Young's modulus E, cross-sectional area A, and length L is divided into two segments, as depicted in Figure 4(a). Each segment is then divided into two-lumped mass connected by a spring, resulting in a cantilever beam modeled as a 2-degree-of-freedom (DoF) system, as shown in Figure 4(c). This modeling aims to determine the natural frequencies of the beam in the axial direction. Spring stiffness is given as $k=AE/(L/2)=2AE/L$. The given parameters are as follows: m=4 kg, E=207 GPa, A=10 mm², L=1 m.
a. [10%] Draw a free body diagram of the system.
b. [10%] Derive the equation of motion of the system in a matrix form.
c. [10%] Calculate the natural frequencies of the system.
d. [5%] Calculate the mode shapes of the system.`), references: [refs.modes] },
  statement: tex`Batang dengan $m=4$ kg, $E=207$ GPa, $A=10\,\text{mm}^2$, dan $L=1$ m dipakai untuk getaran **aksial**. Model sumber memiliki massa bergerak $m/2$ dan $m/4$: dinding tetap, pegas $k$, massa $m/2$, pegas $k$, lalu massa $m/4$. Kekakuan tiap segmen $k=2EA/L$. Cari matriks, dua frekuensi alami, dan ragam.`,
  given: [tex`$m_1=m/2=2\,\text{kg},\ m_2=m/4=1\,\text{kg}$.`, tex`$E=207\times10^9\,\text{Pa},\ A=10\times10^{-6}\,\text{m}^2,\ L=1\,\text{m}$.`],
  asked: '(a) FBD tiap massa. (b) Matriks gerak. (c) Dua frekuensi alami. (d) Vektor ragam.',
  assumptions: ['Getaran aksial linear dan tanpa redaman; bukan lentur balok.', 'Gunakan pembagian massa yang ditetapkan sumber. Massa m/4 di simpul dinding tidak bergerak.'],
  sourceNotes: uasNotes,
  steps: [
    step('gmd24uasq3-s1', 'Periksa satuan luas dan kekakuan', tex`Luas penampang memakai satuan kuadrat:

$$10\,\text{mm}^2=10\times10^{-6}\,\text{m}^2.$$

Panjang tiap segmen adalah $L/2$, sehingga

$$\boxed{k=\frac{EA}{L/2}=\frac{2(207\times10^9)(10\times10^{-6})}{1}=4.14\times10^6\,\text{N/m}}.$$

Sumber membagi massa menjadi $m/4$ di dinding, $m/2$ di tengah, dan $m/4$ di ujung bebas. Hanya dua simpul terakhir yang bergerak.`, 'Gunakan model massa sumber dan perubahan panjang aksial tiap segmen.', 'Rumus EI untuk lentur tidak sesuai karena soal meminta arah aksial.'),
    step('gmd24uasq3-s2', 'Gambar gaya tiap massa', tex`Ambil $x_1$ dan $x_2$ positif ke kanan. Pegas pertama berubah panjang $x_1$; pegas kedua $x_2-x_1$.

Pada massa pertama, gaya pegas total adalah $-kx_1+k(x_2-x_1)$. Pada massa kedua, gaya penghubung adalah $-k(x_2-x_1)$.

Dengan gaya inersia, neraca menjadi

$$-kx_1+k(x_2-x_1)-\frac m2\ddot x_1=0,$$
$$-k(x_2-x_1)-\frac m4\ddot x_2=0.$$

Gaya pegas penghubung pada kedua benda sama besar dan berlawanan arah.`, 'Tulis perubahan panjang terlebih dahulu agar tanda gaya antarmassa tetap konsisten.'),
    step('gmd24uasq3-s3', 'Bentuk matriks dan cari akar', tex`Matriks geraknya:

$$\boxed{\begin{bmatrix}m/2&0\\0&m/4\end{bmatrix}\ddot{\mathbf x}+k\begin{bmatrix}2&-1\\-1&1\end{bmatrix}\mathbf x=\mathbf0}.$$

Determinan $\det(\mathbf K-\omega^2\mathbf M)=0$ memberi

$$k^2-km\omega^2+\frac{m^2\omega^4}{8}=0.$$

Dengan $\lambda=m\omega^2/k$, kita memperoleh $\lambda^2-8\lambda+8=0$, sehingga

$$\boxed{\omega_{n1,2}^2=\frac{k}{m}(4\mp2\sqrt2)}.$$

Kedua frekuensi positif karena ujung dinding menahan gerak benda tegar.`, 'Persamaan karakteristik memilih frekuensi yang memungkinkan kedua massa bergerak bersama dalam satu ragam.'),
    step('gmd24uasq3-s4', 'Hitung angka dan bentuk ragam', tex`Masukkan $k=4.14\times10^6$ N/m dan $m=4$ kg:

$$\boxed{\omega_{n1}=1101.171\,\text{rad/s},\qquad\omega_{n2}=2658.462\,\text{rad/s}}.$$

Dalam hertz, $f_{n1}=175.257$ Hz dan $f_{n2}=423.107$ Hz.

Baris pertama matriks amplitudo memberi

$$\frac{X_2}{X_1}=2-\frac{m\omega^2}{2k}.$$

Jadi,

$$\boxed{\boldsymbol\phi_1\propto\begin{bmatrix}1\\\sqrt2\end{bmatrix},\qquad\boldsymbol\phi_2\propto\begin{bmatrix}1\\-\sqrt2\end{bmatrix}}.$$

Ragam pertama searah; ragam kedua berlawanan. Nilai ini merupakan hasil pendekatan dua massa, bukan solusi eksak batang kontinu.`, 'Rasio ragam menjelaskan gerak relatif, sedangkan frekuensi memberi laju pengulangannya.'),
  ],
  finalAnswer: tex`$$\boxed{\begin{aligned}f_{n1}&=175.257\,\text{Hz},&\boldsymbol\phi_1&\propto[1,\sqrt2]^T,\\f_{n2}&=423.107\,\text{Hz},&\boldsymbol\phi_2&\propto[1,-\sqrt2]^T.\end{aligned}}$$`,
  takeaway: 'Model kontinu dan model massa terpusat berbeda. Jawab model yang diberikan sebelum menilai ketelitiannya.',
};

export const examProblems2024: Record<string, ProblemItem[]> = {
  'gmd-viscous': [uts1_2024_1, uts1_2024_2, uas_2024_1], 'gmd-friction': [uts1_2024_3],
  'gmd-isolation': [uts2_2024_1], 'gmd-two-dof': [uts2_2024_2, uas_2024_3],
  'gmd-measurement': [uts2_2024_3], 'gmd-unbalance': [uas_2024_2],
};

uts1_2024_1.simulation = mechanicsSpec('gmd24u1q1-mechanics', '2024-uts1-q1');
uts1_2024_2.simulation = mechanicsSpec('gmd24u1q2-mechanics', '2024-uts1-q2');
uts1_2024_3.simulation = mechanicsSpec('gmd24u1q3-coulomb', 'coulomb');
uts2_2024_1.simulation = mechanicsSpec('gmd24u2q1-mechanics', '2024-uts2-q1');
uts2_2024_2.simulation = mechanicsSpec('gmd24u2q2-mechanics', '2024-uts2-q2');
uts2_2024_3.simulation = mechanicsSpec('gmd24u2q3-unbalance', 'unbalance');
uas_2024_1.simulation = mechanicsSpec('gmd24uasq1-mechanics', '2024-uas-q1');
uas_2024_2.simulation = mechanicsSpec('gmd24uasq2-mechanics', '2024-uas-q2');
uas_2024_3.simulation = mechanicsSpec('gmd24uasq3-mechanics', '2024-uas-q3');
