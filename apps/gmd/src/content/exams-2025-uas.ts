import type { ProblemItem } from '@tutor/core';
import { mechanicsSpec } from '../simulations/spec';
import { R, check, evidence, reference, step } from './helpers-2025';

const offsetBar: ProblemItem = {
  id: '2025-uas-q1', kind: 'problem', slug: '2025-uas-q1', title: 'Respons awal batang dengan pin pada seperempat panjang',
  source: 'UAS 2025 · Soal 1 · 20%', exam: { term: 'UAS', year: 2025, number: 1 }, difficulty: 'menengah', estimatedMinutes: 22,
  statement: R`Batang seragam bermassa $m=3\,\mathrm{kg}$ dan panjang $L=4\,\mathrm m$ memiliki pin pada jarak $L/4$ dari ujung kiri. Peredam $c=6\,\mathrm{N\,s/m}$ menahan ujung kiri; pegas $k=1\,\mathrm{N/m}$ menahan ujung kanan.

**(a)** Gambar FBD dinamik. **(b)** Turunkan persamaan gerak. **(c)** Cari $\theta(t)$ untuk $\theta(0)=0.1\,\mathrm{rad}$ dan $\dot\theta(0)=0$.`,
  given: [R`$m=3\,\mathrm{kg}$, $L=4\,\mathrm m$, $c=6\,\mathrm{N\,s/m}$, $k=1\,\mathrm{N/m}$.`, R`Lengan kiri $L/4=1\,\mathrm m$; lengan kanan $3L/4=3\,\mathrm m$.`, R`$\theta_0=0.1\,\mathrm{rad}$, $\dot\theta_0=0$.`],
  asked: R`Persamaan sudut dan respons terhadap kondisi awal.`,
  assumptions: ['Sudut kecil diukur dari setimbang horizontal; pegas telah menahan berat statik.', 'Batang kaku dan homogen; pin tidak bergesekan; peredam viskos linear.', 'Arah θ positif searah jarum jam, mengikuti gambar.'],
  sourceDetails: evidence('uas', [1], R`[20%] Figure 1 depicts a homogenous rigid bar with mass m=3 kg and length L=4 m is hinged at a point located at 0.25 L from its left end. The left end and the right end are respectively suspended by a damper with damping constant c=6 Ns/m and a spring with stiffness k=1 N/m. Due to a small initial angular displacement, the system vibrates.
a. [5%] Draw the free body diagram of the system under dynamic condition.
b. [5%] Derive the equation of motion.
c. [10%] Derive theta(t) for given initial condition theta(0)=0.1 rad and theta_dot(0)=0.`, [reference('viscous', [2, 3, 5, 7]), reference('energy', [2, 3, 4])]),
  simulation: mechanicsSpec('2025-uas-q1-visual', '2025-uas-q1'),
  steps: [
    step('2025-uas-q1-s1', 'Tandai pin, pusat massa, dan dua lengan', R`Pusat massa batang berada pada $L/2$ dari ujung kiri. Karena pin berada pada $L/4$, jarak pusat massa ke pin adalah $L/4$.

Untuk $\theta>0$, ujung kanan turun dan ujung kiri naik. Besar simpangannya $3L\theta/4$ dan $L\theta/4$. Pada FBD, pegas melawan simpangan kanan; peredam melawan kecepatan kiri. Tambahkan reaksi pin, berat, serta gaya dan kopel inersia.

Jika memakai gaya inersia di pusat massa, gunakan $-m\mathbf a_G$ dan kopel $-J_G\ddot\theta$. Keduanya setara dengan kopel total $-J_O\ddot\theta$ terhadap pin. Jangan menghitung kedua bentuk itu sekaligus.`, { rationale: { whyThisMethod: 'Sumbu putar bukan pusat massa dan bukan ujung. Gambar lengan mencegah pemilihan rumus inersia yang keliru.', commonPitfall: 'Jangan memakai mL²/3 hanya karena batang memiliki pin.' } }),
    step('2025-uas-q1-s2', 'Hitung inersia dan koefisien rotasi', R`Gunakan sumbu sejajar untuk memperoleh:

$$J_O=\frac{mL^2}{12}+m\left(\frac L4\right)^2=\frac{7mL^2}{48}=7\,\mathrm{kg\,m^2}.$$

Koefisien redaman dan kekakuan terhadap sudut adalah:

$$C_\theta=c\left(\frac L4\right)^2=6\,\mathrm{N\,m\,s/rad},\qquad K_\theta=k\left(\frac{3L}{4}\right)^2=9\,\mathrm{N\,m/rad}.$$

Pegas yang lebih jauh dari pin menghasilkan kekakuan rotasi lebih besar melalui kuadrat lengan.`, { rationale: { whyThisMethod: 'Pin berada di antara ujung dan pusat massa. Teorema sumbu sejajar menyesuaikan inersia ke pin yang sebenarnya, lalu kuadrat tiap lengan mengubah pegas dan damper menjadi koefisien rotasi.', commonPitfall: 'Rumus inersia terhadap ujung batang tidak sesuai dengan lokasi pin pada seperempat panjang.' }, checkpoint: check('2025-uas-q1-inertia', 'Berapa jarak pin ke pusat massa?', [R`$L/4$.`, 'Pusat massa berada pada L/2 dari kiri, sedangkan pin pada L/4.'], [[R`$L/2$.`, 'L/2 adalah jarak pusat massa dari ujung, bukan dari pin pada soal ini.', 'wrong-axis-distance'], [R`$3L/4$.`, 'Jarak itu adalah lengan ujung kanan.', 'wrong-center-of-mass']]) }),
    step('2025-uas-q1-s3', 'Susun persamaan gerak', R`Setelah mengurangkan keseimbangan statik, neraca momen D'Alembert adalah:

$$-J_O\ddot\theta-C_\theta\dot\theta-K_\theta\theta=0.$$

Dengan angka soal:

$$7\ddot\theta+6\dot\theta+9\theta=0.$$

Berat tidak menambah suku linear dalam $\theta$ di sekitar posisi horizontal ini. Momen berat berubah menurut $\cos\theta$, yang tidak memiliki suku orde satu di sekitar $\theta=0$. Pengaruh konstannya sudah masuk keseimbangan statik.`, { rationale: { whyThisMethod: 'Koordinat getaran mengukur penyimpangan dari kondisi setimbang, sehingga beban statik tidak menjadi eksitasi baru.', commonPitfall: 'Gravitasi pada batang horizontal berbeda dari pendulum vertikal, yang memang memiliki kekakuan gravitasi linear.' } }),
    step('2025-uas-q1-s4', 'Tentukan jenis respons', R`Laju peluruhan $\alpha=C_\theta/(2J_O)$ dan frekuensi alami adalah:

$$\alpha=\frac37=0.428571\,\mathrm{s^{-1}},\qquad\omega_n=\sqrt{\frac97}=1.133893\,\mathrm{rad/s}.$$

Rasio redaman $\zeta=\alpha/\omega_n=0.377964<1$, sehingga respons masih berosilasi. Frekuensi teredamnya:

$$\omega_d=\sqrt{\omega_n^2-\alpha^2}=\frac{3\sqrt6}{7}=1.049781\,\mathrm{rad/s}.$$

Kita memilih bentuk sinus dan kosinus dengan selubung eksponensial karena akar persamaan karakteristiknya kompleks.`, { rationale: { whyThisMethod: 'Nilai redaman menentukan bentuk solusi waktu yang sah. Perbandingan laju peluruhan dengan frekuensi alami menunjukkan apakah kita memerlukan sinus-kosinus atau hanya eksponensial nyata.' }, hint: 'Periksa ζ sebelum memilih bentuk solusi waktu.' }),
    step('2025-uas-q1-s5', 'Masukkan kedua kondisi awal', R`Tuliskan $\theta(t)=e^{-\alpha t}(A\cos\omega_dt+B\sin\omega_dt)$. Saat $t=0$, $A=\theta_0=0.1$.

Turunan pada $t=0$ adalah $\dot\theta(0)=-\alpha A+\omega_dB$. Supaya kecepatannya nol:

$$B=\frac{\alpha A}{\omega_d}=\frac{0.1}{\sqrt6}=0.04082483.$$

Maka:

$$\theta(t)=e^{-3t/7}\left[0.1\cos\left(\frac{3\sqrt6}{7}t\right)+\frac{0.1}{\sqrt6}\sin\left(\frac{3\sqrt6}{7}t\right)\right].$$

Suku sinus tetap diperlukan walaupun kecepatan awal nol. Suku itu membatalkan turunan selubung eksponensial pada $t=0$.`, { rationale: { whyThisMethod: 'Dua konstanta harus memenuhi dua kondisi awal secara bersamaan.', commonPitfall: 'Memakai θ=0.1e⁻αt cosωdt saja menghasilkan kecepatan awal −0.1α, bukan nol.' } }),
    step('2025-uas-q1-s6', 'Periksa kondisi awal dan energi', R`Pada $t=0$, suku kosinus memberi $0.1$ dan suku sinus nol. Turunan awalnya $-(3/7)(0.1)+(3\sqrt6/7)(0.1/\sqrt6)=0$.

Persamaan awal juga memberi $\ddot\theta(0)=-(9/7)(0.1)=-0.128571\,\mathrm{rad/s^2}$. Tanda negatif mengarah kembali ke setimbang. Energi berkurang menurut $\dot E=-C_\theta\dot\theta^2\le0$, sehingga amplitudo tidak boleh tumbuh.`, { rationale: { whyThisMethod: 'Memasukkan waktu nol memeriksa kedua syarat awal, sedangkan tanda percepatan dan laju energi memeriksa arah pemulih serta sifat damper pasif. Respons harus memenuhi seluruh pemeriksaan ini.' } }),
  ],
  finalAnswer: R`$$\boxed{7\ddot\theta+6\dot\theta+9\theta=0}$$

$$\boxed{\theta(t)=e^{-0.428571t}[0.1\cos(1.049781t)+0.04082483\sin(1.049781t)]\ \mathrm{rad}.}$$

Waktu $t$ dalam detik; hasil memakai model sudut kecil.`,
  takeaway: 'Kecepatan awal nol tidak menghapus suku sinus ketika selubung respons juga berubah terhadap waktu.',
};

const pulley: ProblemItem = {
  id: '2025-uas-q2', kind: 'problem', slug: '2025-uas-q2', title: 'Katrol dua jari-jari dengan gaya harmonik',
  source: 'UAS 2025 · Soal 2 · 30%', exam: { term: 'UAS', year: 2025, number: 2 }, difficulty: 'menengah', estimatedMinutes: 22,
  statement: R`Massa $m$ bergerak vertikal pada kabel yang melilit jari-jari luar katrol $2r$. Katrol memiliki inersia $J_O$ dan pusat tetap. Pegas $k_2$ terhubung pada jari-jari dalam $r$. Pegas $k_1$ dan peredam $c$ menghubungkan massa ke lantai. Gaya $F_0\sin\omega t$ bekerja ke bawah pada massa.

Ambil $x$ positif ke bawah dari setimbang. **(a)** Gambar FBD dinamik. **(b)** Turunkan persamaan gerak. **(c)** Cari respons tunak $x(t)$. **(d)** Cari amplitudo gaya ke lantai melalui $k_1$ dan $c$.`,
  given: [R`Jari-jari kabel massa $2r$; jari-jari pegas samping $r$.`, R`Inersia katrol $J_O$; massa $m$; pegas $k_1,k_2$; peredam $c$.`, R`Gaya harmonik $F(t)=F_0\sin\omega t$.`],
  asked: R`Massa dan kekakuan ekuivalen dalam x, respons tunak, serta gaya melalui k1 dan c.`,
  assumptions: ['Kabel tegang, tidak bermassa, tidak meregang, dan tidak selip pada katrol.', 'Pusat katrol tetap; poros tidak bergesekan. Semua elemen linear.', 'Koordinat mengukur simpangan dari setimbang statik.', 'Gaya yang diminta pada bagian (d) hanya melalui k1 dan c, bukan seluruh tumpuan katrol serta k2.'],
  sourceDetails: evidence('uas', [1, 2], R`[30%] For the vibration system depicted in Figure 2,
a. [5%] Draw the free body diagram under dynamic condition.
b. [5%] Derive the equation of motion.
c. [10%] Calculate x(t), i.e., steady-state vibration response.
d. [10%] Calculate the amplitude of the total force transmitted to the floor through spring k1 & damper c.
[Figure: pulley inertia JO; inner radius r connected to k2, outer radius 2r connected to mass m; k1 and c beneath m; downward F0 sin(omega t), x(t).]`, [reference('equivalent', [2, 3, 4, 5]), reference('harmonic', [3, 4, 5, 6]), reference('isolation', [3, 4])]),
  sourceNotes: ['Tidak ada nilai angka komponen pada soal. Pembahasan memberi solusi simbolik lengkap; angka simulasi hanya contoh.'],
  simulation: mechanicsSpec('2025-uas-q2-visual', '2025-uas-q2'),
  steps: [
    step('2025-uas-q2-s1', 'Hubungkan gerak dua jari-jari', R`Ambil putaran katrol $\psi$ positif searah jarum jam. Kabel massa berada pada jari-jari $2r$, jadi hubungan geraknya:

$$x=2r\psi,\qquad\psi=\frac{x}{2r}.$$

Pegas $k_2$ terhubung pada jari-jari $r$, sehingga perubahan panjangnya $u=r\psi=x/2$. Pegas samping hanya bergerak setengah gerak massa.`, { rationale: { whyThisMethod: 'Kedua kabel mengikuti satu putaran katrol, tetapi jari-jarinya berbeda. Menuliskan panjang busur tiap kabel memberi rasio perpindahan yang diperlukan sebelum menghitung gaya dan inersia ekuivalen.' }, checkpoint: check('2025-uas-q2-radius', 'Massa turun x. Berapa perubahan panjang pegas k2?', [R`$x/2$.`, 'Rasio jari-jari pegas terhadap kabel massa adalah r/(2r).'], [[R`$2x$.`, 'Nilai ini membalik rasio jari-jari.', 'radius-ratio-inverted'], [R`$x$.`, 'Kedua kabel berada pada jari-jari yang berbeda.', 'radius-ignored']]) }),
    step('2025-uas-q2-s2', 'Pisahkan FBD massa dan katrol', R`Pada massa, gaya dinamik ke bawah adalah $F(t)$. Gaya pegas $k_1x$, gaya peredam $c\dot x$, dan tegangan kabel dinamik $T$ melawannya. Tambahkan gaya inersia $-m\ddot x$:

$$F(t)-k_1x-c\dot x-T-m\ddot x=0.$$

Pada katrol, tegangan $T$ memberi torsi $2rT$. Pegas samping memberi torsi lawan $k_2ur$. Tambahkan kopel inersia $-J_O\ddot\psi$:

$$2rT-k_2ur-J_O\ddot\psi=0.$$

Tegangan statik yang menahan berat sudah dikeluarkan dari kedua neraca dinamik.`, { rationale: { whyThisMethod: 'Memisahkan kedua benda membuat tegangan kabel menjadi penghubung yang bisa dihilangkan dengan tepat.', commonPitfall: 'Momen inersia katrol bukan massa tambahan J/r; pembagi akhirnya berupa kuadrat jari-jari.' } }),
    step('2025-uas-q2-s3', 'Hilangkan tegangan kabel', R`Masukkan $u=x/2$ dan $\ddot\psi=\ddot x/(2r)$ pada neraca katrol:

$$T=\frac{k_2}{4}x+\frac{J_O}{4r^2}\ddot x.$$

Substitusi ke persamaan massa menghasilkan:

$$\left(m+\frac{J_O}{4r^2}\right)\ddot x+c\dot x+\left(k_1+\frac{k_2}{4}\right)x=F_0\sin\omega t.$$

Jadi, $m_e=m+J_O/(4r^2)$ dan $k_e=k_1+k_2/4$. Kita dapat memeriksa $k_2/4$ dari energi $\tfrac12k_2(x/2)^2$.`, { rationale: { whyThisMethod: 'Tegangan kabel adalah gaya internal antara massa dan katrol. Mengambilnya dari neraca putar lalu memasukkannya ke neraca massa mempertahankan pengaruh pegas samping serta percepatan katrol.', whyNotAlternative: 'Memakai tegangan statik yang hanya menahan berat akan menghilangkan perubahan tegangan saat sistem bergetar.' }, hint: 'Setelah mendapat T dari katrol, masukkan ke neraca massa.' }),
    step('2025-uas-q2-s4', 'Cari respons tunak', R`Untuk model ekuivalen tersebut, tuliskan:

$$X=\frac{F_0}{\sqrt{(k_e-m_e\omega^2)^2+(c\omega)^2}},\qquad\phi=\operatorname{atan2}(c\omega,k_e-m_e\omega^2).$$

Maka $x_{\mathrm{ss}}(t)=X\sin(\omega t-\phi)$. Definisi ini memberi $X\ge0$ dan menyimpan perubahan tanda respons di dalam fase.

Jika redaman nol tepat pada $\omega=\sqrt{k_e/m_e}$, tidak ada respons tunak terbatas. Solusi saat resonansi perlu memasukkan pertumbuhan amplitudo terhadap waktu.`, { rationale: { whyThisMethod: 'Massa dan pegas ekuivalen sudah mengandung pengaruh katrol, sehingga bentuk satu derajat kebebasan berlaku.', commonPitfall: 'Menggunakan massa m saja mengabaikan percepatan putar katrol.' } }),
    step('2025-uas-q2-s5', 'Hitung gaya pada jalur yang diminta', R`Untuk jalur $k_1$ dan $c$, gaya ke lantai adalah $F_T=k_1x+c\dot x$. Masukkan respons tunak:

$$F_T(t)=k_1X\sin(\omega t-\phi)+c\omega X\cos(\omega t-\phi).$$

Amplitudonya:

$$F_{T,0}=X\sqrt{k_1^2+(c\omega)^2}.$$

Gunakan $k_1$ pada pembilang ini, bukan $k_e$. Pegas $k_2$ menyalurkan beban melalui jangkar samping dan katrol, bukan jalur lantai yang diminta soal.`, { rationale: { whyThisMethod: 'Persamaan respons memakai seluruh sistem; gaya transmisi mengikuti titik atau jalur ukur tertentu.', commonPitfall: 'Mengganti k1 dengan ke menjawab gaya ekuivalen umum, bukan gaya fisik melalui k1 dan c.' } }),
    step('2025-uas-q2-s6', 'Periksa satuan dan dua batas', R`$J_O/(4r^2)$ memiliki satuan kg, sedangkan $k_2/4$ memiliki satuan N/m. Jika katrol tidak bermassa dan pegas samping dilepas, hasil kembali ke $m\ddot x+c\dot x+k_1x=F$.

Jika $\omega\to0$, $X\to F_0/(k_1+k_2/4)$. Gaya melalui $k_1$ hanya sebagian gaya luar karena jalur $k_2$ juga menahan beban. Hasil ini sesuai rangkaian fisiknya.`, { rationale: { whyThisMethod: 'Batas katrol tanpa inersia menguji kontribusi putaran, sedangkan batas frekuensi rendah menguji pembagian beban melalui dua jalur pegas. Keduanya membantu memeriksa respons dan gaya lantai secara terpisah.' } }),
  ],
  finalAnswer: R`$$\boxed{\begin{aligned}m_e&=m+\frac{J_O}{4r^2},\quad k_e=k_1+\frac{k_2}{4},\\m_e\ddot x+c\dot x+k_ex&=F_0\sin\omega t,\\x_{\mathrm{ss}}(t)&=\frac{F_0\sin(\omega t-\phi)}{\sqrt{(k_e-m_e\omega^2)^2+(c\omega)^2}},\\F_{T,0}&=X\sqrt{k_1^2+(c\omega)^2}.\end{aligned}}$$

$\phi=\operatorname{atan2}(c\omega,k_e-m_e\omega^2)$.`,
  takeaway: 'Rasio jari-jari masuk sebagai kuadrat pada massa dan kekakuan ekuivalen. Gaya transmisi tetap mengikuti komponen yang diminta.',
};

const rollingPendulum: ProblemItem = {
  id: '2025-uas-q3', kind: 'problem', slug: '2025-uas-q3', title: 'Silinder menggelinding dengan batang gantung',
  source: 'UAS 2025 · Soal 3 · 50%', exam: { term: 'UAS', year: 2025, number: 3 }, difficulty: 'lanjut', estimatedMinutes: 35,
  statement: R`Silinder pejal bermassa $m_1=10\,\mathrm{kg}$ dan jari-jari $R=0.1\,\mathrm m$ menggelinding tanpa selip di lantai. Sebuah batang seragam bermassa $m_2=5\,\mathrm{kg}$ dan panjang $L=0.5\,\mathrm m$ tergantung pada pin di pusat silinder. Silinder dapat bergerak horizontal, sementara batang berayun sendiri.

Gunakan $x$ positif ke kanan dan $\theta$ positif saat batang menyimpang ke kiri dari vertikal bawah, sesuai gambar. Anggap $|\theta|<0.1\,\mathrm{rad}$.

**(a)** Gambar FBD kedua benda. **(b)** Turunkan persamaan matriks. **(c)** Cari frekuensi alami dalam Hz. **(d)** Cari rasio mode $x/\theta$. **(e)** Tentukan simpul pada tiap mode.`,
  given: [R`$m_1=10\,\mathrm{kg}$, $R=0.1\,\mathrm m$, $J_1=\tfrac12m_1R^2$.`, R`$m_2=5\,\mathrm{kg}$, $L=0.5\,\mathrm m$, $J_{G,2}=m_2L^2/12$.`, R`Ambil $g=9.81\,\mathrm{m/s^2}$ karena soal tidak menetapkan nilainya.`],
  asked: R`Matriks massa dan kekakuan, dua frekuensi, rasio $x/\theta$, serta lokasi simpul pada silinder dan batang.`,
  assumptions: ['Pin menghubungkan batang dengan pusat silinder dan membiarkan keduanya berputar sendiri.', 'Silinder menggelinding tanpa selip; gesekan statik cukup dan tidak membuang energi.', 'Batang homogen dan kaku. Sudut kecil; tidak ada pegas horizontal atau redaman.', 'Simpul dihitung dari simpangan titik bahan pada model linear. Hasil ini mengabaikan gerak berorde dua dan lebih tinggi, baik pada silinder maupun batang.'],
  sourceDetails: evidence('uas', [2], R`[50%] A 2-d.o.f. vibration system shown in Figure 3, consists of a solid cylinder with mass m1=10 kg and radius R=0.1 m that purely rolls on a floor with no slip, as well as a hanging homogenous rigid bar with mass m2=5 kg and length L=0.5 m. The cylinder and the bar vibrate independently, as indicated by x(t) and theta(t), respectively. Assume that theta is always less than 0.1 rad.
a. [10%] Draw the free body diagram of the system under dynamic condition.
b. [10%] Derive the equation of motion in form of matrix.
c. [10%] Find the natural frequencies of the system (in Hz).
d. [10%] Calculate the mode shapes of the system, which is x/theta.
e. [10%] Find the nodes, which is a point that stays at rest at all time. Indicate the nodes on your drawing, for each mode.`, [reference('energy', [2, 3, 4]), reference('modes', [3, 4, 5, 6])]),
  sourceNotes: ['Arah θ pada pembahasan mengikuti gambar, yaitu batang menyimpang ke kiri. Jika θ dipilih ke kanan, kedua suku silang dan tanda x/θ berbalik, sedangkan frekuensi serta lokasi simpul fisik tetap sama.', 'Nilai g tidak tertulis pada soal. Hasil numerik memakai g=9.81 m/s².'],
  simulation: mechanicsSpec('2025-uas-q3-visual', '2025-uas-q3'),
  steps: [
    step('2025-uas-q3-s1', 'Tetapkan gerak pusat massa batang', R`Ambil $a=L/2$. Saat batang menyimpang ke kiri, posisi horizontal pusat massanya menjadi:

$$x_G=x-a\sin\theta\approx x-a\theta,\qquad\dot x_G\approx\dot x-a\dot\theta.$$

Gerak vertikal pusat massa berorde dua pada pendekatan energi kinetik linear. Silinder memiliki kecepatan putar $\dot\psi=\dot x/R$.

Karena titik gantung ikut bergerak, batang tidak dapat diperlakukan sebagai pendulum dengan pin tetap. Perubahan $x$ dan $\theta$ sama-sama memengaruhi kecepatan pusat massanya.`, { rationale: { whyThisMethod: 'Kecepatan pusat massa batang berasal dari gerak pin dan ayunan batang. Menulis posisi pusat massa lebih dahulu menjaga tanda kedua kontribusi sebelum energi atau gaya inersia dihitung.', whyNotAlternative: 'Model pendulum dengan pin tetap mengabaikan gerak silinder yang menjadi salah satu koordinat bebas.' }, checkpoint: check('2025-uas-q3-cross', 'Batang menyimpang ke kiri saat θ positif. Bagaimana posisi horizontal pusat massanya?', [R`$x_G\approx x-(L/2)\theta$.`, 'Gerak silinder ke kanan dan simpangan batang ke kiri berkontribusi dengan tanda berbeda.'], [[R`$x_G=(L/2)\theta$.`, 'Bentuk ini mengabaikan gerak pin dan arah sudut.', 'moving-pivot-ignored'], [R`$x_G=x+(L/2)\theta$.`, 'Tanda tambah berlaku untuk sudut yang dipilih ke kanan.', 'coordinate-sign']]) }),
    step('2025-uas-q3-s2', 'Gambar gaya dan inersia tiap benda', R`Pada silinder, gambar berat, gaya normal, gesekan kontak, serta gaya pin dari batang. Tambahkan gaya inersia $-m_1\ddot x$ dan kopel inersia $-J_1\ddot\psi$. Pada batang, gambar gaya pin berlawanan, berat $m_2g$, gaya inersia $-m_2\mathbf a_G$, dan kopel $-J_{G,2}\ddot\theta$.

Untuk silinder, gabungan translasi dan putaran membuat massa efektif arah $x$ menjadi $m_1+J_1/R^2=3m_1/2$. Untuk batang, percepatan horizontal pusat massanya $\ddot x_G=\ddot x-a\ddot\theta$.

Setelah gaya pin dihilangkan, neraca gaya dan momen D'Alembert dalam koordinat bebas ialah:

$$-A\ddot x+B\ddot\theta=0,\qquad B\ddot x-C\ddot\theta-D\theta=0,$$

dengan $A=3m_1/2+m_2$, $B=m_2L/2$, $C=m_2L^2/3$, dan $D=m_2gL/2$.`, { rationale: { whyThisMethod: 'Gaya pin saling menghapus saat kedua benda digabung, tetapi pengaruh gerak pin tetap hadir pada suku silang percepatan.', commonPitfall: 'Mengambil momen batang terhadap pin yang bergerak tanpa suku percepatan pin akan menghilangkan kopling.' } }),
    step('2025-uas-q3-s3', 'Periksa matriks massa melalui energi', R`Energi kinetik silinder adalah $\tfrac12(m_1+J_1/R^2)\dot x^2$. Energi batang memuat translasi pusat massa dan rotasi terhadap pusat massa:

$$\begin{aligned}T&=\frac12\left(\frac32m_1\right)\dot x^2+\frac12m_2\left(\dot x-\frac L2\dot\theta\right)^2+\frac12\frac{m_2L^2}{12}\dot\theta^2\\&=\frac12A\dot x^2-B\dot x\dot\theta+\frac12C\dot\theta^2.\end{aligned}$$

Energi potensial gravitasi batang:

$$V=m_2g\frac L2(1-\cos\theta)\approx\frac12D\theta^2.$$

Tidak ada energi pemulih yang bergantung pada $x$. Jadi, kita sudah dapat memperkirakan adanya satu mode translasi dengan frekuensi nol.`, { rationale: { whyThisMethod: 'Kuadrat kecepatan pusat massa menghasilkan suku silang yang memasangkan gerak silinder dan batang. Bentuk energi memeriksa hasil neraca gaya tanpa perlu menghitung kembali reaksi pin.' }, hint: 'Buka kuadrat kecepatan pusat massa. Suku silang tidak boleh hilang.' }),
    step('2025-uas-q3-s4', 'Tulis persamaan matriks simbolik dan numerik', R`Persamaan Lagrange atau neraca D'Alembert memberi:

$$\begin{bmatrix}A&-B\\-B&C\end{bmatrix}\begin{bmatrix}\ddot x\\\ddot\theta\end{bmatrix}+\begin{bmatrix}0&0\\0&D\end{bmatrix}\begin{bmatrix}x\\\theta\end{bmatrix}=\mathbf0.$$

Dengan angka soal:

$$\begin{bmatrix}20&-1.25\\-1.25&0.4166667\end{bmatrix}\begin{bmatrix}\ddot x\\\ddot\theta\end{bmatrix}+\begin{bmatrix}0&0\\0&12.2625\end{bmatrix}\begin{bmatrix}x\\\theta\end{bmatrix}=\mathbf0.$$

Elemen matriks membawa satuan sesuai koordinat: $A$ dalam kg, $B$ dalam kg m, $C$ dalam kg m², dan $D$ dalam N m/rad. Baris pertama adalah persamaan gaya; baris kedua persamaan momen.`, { rationale: { whyThisMethod: 'Bentuk simetris mengikuti energi kinetik dan membantu memeriksa tanda kopling.', commonPitfall: 'Matriks dengan koordinat translasi dan rotasi tidak memiliki satu satuan yang sama untuk semua elemennya.' } }),
    step('2025-uas-q3-s5', 'Cari dua frekuensi alami', R`Definisikan $\lambda=\omega^2$. Determinan memberi:

$$\det(\mathbf K-\lambda\mathbf M)=\lambda[(AC-B^2)\lambda-AD]=0.$$

Maka $\lambda_1=0$ dan:

$$\lambda_2=\frac{AD}{AC-B^2}=\frac{D}{C-B^2/A}=36.221538\,\mathrm{s^{-2}}.$$

Jadi, $\omega_2=6.018433\,\mathrm{rad/s}$ dan:

$$f_1=0,\qquad f_2=\frac{\omega_2}{2\pi}=0.957863\,\mathrm{Hz}.$$

Radius $R$ hilang dari hasil karena $J_1/R^2=m_1/2$ untuk silinder pejal. Radius tetap menentukan besar putaran silinder saat pusatnya bergerak.`, { rationale: { whyThisMethod: 'Kekakuan horizontal nol menghasilkan akar nol; akar lainnya berasal dari ayunan yang terhubung ke gerak silinder.', commonPitfall: 'Rumus pendulum pin tetap mengabaikan pengurangan inersia efektif C−B²/A.' } }),
    step('2025-uas-q3-s6', 'Tentukan rasio mode dengan satuannya', R`Untuk $\lambda_1=0$, baris kedua memberi $D\Theta=0$, sehingga $\Theta=0$ dan $X$ bebas. Mode pertama adalah translasi bersama; rasio $X/\Theta$ tidak terdefinisi sebagai bilangan hingga. Kita tulis mode $[1,0]^T$ dengan skala koordinat yang sesuai.

Untuk $\lambda_2>0$, baris pertama memberi $-\lambda_2AX+\lambda_2B\Theta=0$. Jadi:

$$\frac{X}{\Theta}=\frac BA=\frac{1.25}{20}=0.0625\,\mathrm{m/rad}.$$

Pilih $\Theta=1$ sebagai skala bentuk mode, lalu $X=0.0625$. Untuk animasi sudut kecil, perkecil keduanya dengan faktor yang sama.`, { rationale: { whyThisMethod: 'Frekuensi saja belum menunjukkan cara kedua benda bergerak bersama. Persamaan mode memberi rasio translasi terhadap sudut, termasuk satuannya dan kasus sudut nol pada mode translasi.', commonPitfall: 'Memilih sudut satu radian sebagai skala vektor tidak berarti amplitudo fisik animasi boleh melampaui batas sudut kecil.' }, checkpoint: check('2025-uas-q3-ratio', 'Apakah X/Θ pada soal ini tidak bersatuan?', ['Tidak; satuannya m/rad.', 'Kita membandingkan perpindahan linear dengan sudut.'], [['Ya, semua rasio mode tidak bersatuan.', 'Rasio mode hanya tidak bersatuan jika kedua koordinat memiliki satuan yang sama.', 'mixed-coordinate-units'], ['Satuannya Hz.', 'Hz menyatakan frekuensi, bukan rasio perpindahan.', 'mode-frequency-confusion']]) }),
    step('2025-uas-q3-s7', 'Cari simpul pada model linear', R`Titik batang berjarak $s$ ke bawah dari pin memiliki simpangan horizontal $u(s)=x-s\theta$ pada model linear. Pada mode kedua:

$$u(s)=\left(\frac{X}{\Theta}-s\right)\theta.$$

Syarat simpul $u(s)=0$ memberi $s=0.0625\,\mathrm m=6.25\,\mathrm{cm}$ di bawah pin. Karena $s<L$, simpul berada di dalam batang.

Pada mode pertama, $\theta=0$ dan semua titik batang memiliki simpangan yang sama dengan $x$, sehingga **batang tidak memiliki simpul**.

Sekarang periksa silinder. Ambil titik bahan $P$ yang berada tepat di kontak bawah pada posisi acuan. Dengan putaran silinder $\psi=x/R$ searah jarum jam, simpangan orde pertamanya ialah:

$$u_P=x-R\psi=0,\qquad v_P=0.$$

Jadi, **titik bawah acuan silinder merupakan simpul linear pada kedua mode**. Mode kedua juga memiliki simpul batang tadi.

Syarat diam ini berlaku pada pendekatan linear. Pada gerak hingga, lintasan titik bahan tersebut menjadi $x_P=x-R\sin(x/R)$ dan $y_P=R[1-\cos(x/R)]$, yang tidak nol persis. Titik kontak sesaat terus berganti. Simpul batang juga hanya tetap sampai orde pertama; kita harus memakai tingkat pendekatan yang sama pada kedua benda.`, { rationale: { whyThisMethod: 'Simpul muncul saat perpindahan translasi dan rotasi saling meniadakan pada satu titik bahan. Kita memeriksa silinder dan batang dengan pendekatan linear yang sama.', commonPitfall: 'Jangan menerima simpul linear pada batang tetapi menolaknya pada silinder dengan memakai syarat gerak hingga.' } }),
    step('2025-uas-q3-s8', 'Uji simetri, kestabilan, dan tanda', R`Matriks massa simetris dan $AC-B^2=6.770833\,\mathrm{kg^2\,m^2}>0$. Frekuensi nonnol juga positif. Untuk mode kedua, $AX-B\Theta=20(0.0625)-1.25=0$, sehingga baris pertama persamaan mode terpenuhi.

Jika kita memilih $\theta$ positif ke kanan, tanda kopling menjadi positif dan rasio $X/\Theta=-0.0625\,\mathrm{m/rad}$. Geometri simpul tetap sama, yaitu $6.25\,\mathrm{cm}$ di bawah pin. Tanda koordinat boleh berubah; hasil fisiknya harus tetap.`, { rationale: { whyThisMethod: 'Matriks massa yang simetris dan positif memeriksa energi kinetik, sedangkan pembalikan arah sudut menguji konsistensi tanda. Perubahan koordinat harus mempertahankan frekuensi dan letak simpul fisik.' } }),
  ],
  finalAnswer: R`$$\boxed{\mathbf M=\begin{bmatrix}20&-1.25\\-1.25&5/12\end{bmatrix},\qquad\mathbf K=\begin{bmatrix}0&0\\0&12.2625\end{bmatrix}}$$

$$\boxed{f_1=0,\quad f_2\approx0.957863\,\mathrm{Hz},\quad(X/\Theta)_2=0.0625\,\mathrm{m/rad}.}$$

Mode pertama: $\Theta=0$ dan batang tidak memiliki simpul. Mode kedua: simpul batang berjarak $6.25\,\mathrm{cm}$ di bawah pin. Pada kedua mode, titik bawah acuan silinder merupakan simpul linear. Semua simpul memakai pendekatan gerak kecil, bukan syarat diam persis pada gerak hingga. Angka memakai $g=9.81\,\mathrm{m/s^2}$.`,
  takeaway: 'Gerak titik gantung menambah suku silang pada energi kinetik. Periksa mode nol dan satuan rasio sebelum menafsirkan simpul.',
};

export const uasProblems2025 = { viscous: [offsetBar], harmonic: [pulley], modes: [rollingPendulum] };
