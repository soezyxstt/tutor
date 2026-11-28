import type { ProblemItem } from '@tutor/core';
import { mechanicsSpec } from '../simulations/spec';
import { R, check, evidence, reference, step } from './helpers-2025';

const rotorBeam: ProblemItem = {
  id: '2025-uts2-q1', kind: 'problem', slug: '2025-uts2-q1', title: 'Rotor tak seimbang pada batang bertumpu ujung',
  source: 'UTS 2 2025 · Soal 1 · 40%', exam: { term: 'UTS 2', year: 2025, number: 1 }, difficulty: 'lanjut', estimatedMinutes: 25,
  statement: R`Mesin bermassa total $M=500\,\mathrm{kg}$ berada di ujung batang kaku seragam sepanjang $L$ dan bermassa $m_1$. Batang bertumpu pada ujung kiri. Pegas $k$ menahan titik $L/2$ dan peredam $c$ menahan titik $L/4$. Rotor di dalam mesin memiliki massa tak seimbang $m$, eksentrisitas $r_1$, dan kecepatan putar tetap $\omega$.

**(a)** Gambar FBD. **(b)** Turunkan persamaan gerak sudut kecil. **(c)** Tentukan respons tunak $\theta(t)$. **(d)** Tentukan amplitudo total gaya vertikal ke lantai **melalui pegas dan peredam**.`,
  given: [R`$M=500\,\mathrm{kg}$ mencakup massa rotor; massa rumah mesin pada gambar $(M-m)$.`, R`$J_G=m_1L^2/12$; pegas di $L/2$ dan peredam di $L/4$.`, R`Komponen gaya rotor: $F(t)=mr_1\omega^2\sin\omega t$.`],
  asked: R`Persamaan rotasi, amplitudo serta fase $\theta(t)$, dan amplitudo gaya ke lantai lewat $k$ serta $c$.`,
  assumptions: ['Sudut kecil di sekitar setimbang horizontal; batang kaku dan pin tanpa gesekan.', 'Massa mesin dianggap terpusat di ujung batang. M mencakup rotor, sehingga massa rotor tidak ditambahkan lagi.', 'Putaran rotor konstan; model memakai komponen eksitasi vertikal pada geometri setimbang.', 'Respons tunak dihitung setelah komponen transien meluruh. Bagian (d) tidak mencakup reaksi dinamik pada engsel.'],
  sourceDetails: evidence('uts2', [1], R`A machine with total mass M=500 kg is supported using a uniform rigid beam with mass m1 as depicted in Figure 1. Right in the middle of the beam, a spring with stiffness k suspends the beam. Other than that, there is a damper with damping constant c installed at 0.25 L from the hinge. Due to a rotating unbalance with mass m and eccentricity r1 within the machine, the machine and its support vibrate with small dynamic angle theta.
a. [10%] Draw free body diagram of the system.
b. [10%] Derive the equation of motion.
c. [10%] Find theta(t) under steady-state condition.
d. [10%] Calculate the amplitude of the total force transmitted vertically to the floor through the spring and the damper.`, [reference('unbalance', [2, 3, 4]), reference('isolation', [3, 4, 5])]),
  sourceNotes: ['Soal memberi M=500 kg, tetapi tidak memberi angka m1, L, k, c, m, r1, dan ω. Karena itu, jawaban lengkap berbentuk simbolik. Nilai contoh pada simulasi hanya untuk eksplorasi.'],
  simulation: mechanicsSpec('2025-uts2-q1-visual', '2025-uts2-q1'),
  steps: [
    step('2025-uts2-q1-s1', 'Hubungkan sudut dengan gerak setiap titik', R`Ambil sudut $\theta$ positif saat ujung kanan naik. Untuk sudut kecil, titik berjarak $s$ dari engsel bergerak sebesar $s\theta$.

$$y_M=L\theta,\qquad y_k=\frac L2\theta,\qquad y_c=\frac L4\theta.$$

Gaya pegas dinamik adalah $-k(L/2)\theta$, sedangkan gaya peredam $-c(L/4)\dot\theta$. Gaya rotor vertikal bekerja di ujung, sehingga momennya $mr_1\omega^2L\sin\omega t$.`, { rationale: { whyThisMethod: 'Pegas, damper, dan mesin berada pada tiga jarak berbeda dari engsel. Hubungan gerak tiap titik menentukan regangan, kecepatan, dan momen yang masuk ke persamaan sudut.', commonPitfall: 'Menggunakan perpindahan ujung mesin untuk damper akan memperbesar kontribusi redaman secara keliru.' }, hint: 'Tandai tiga lengan yang berbeda sebelum menjumlahkan momen.' }),
    step('2025-uts2-q1-s2', 'Susun FBD dan inersia rotasi', R`FBD batang dan mesin memuat gaya rotor, gaya pegas, gaya peredam, berat, serta reaksi pin. Pada FBD D'Alembert, tambahkan gaya inersia mesin $-ML\ddot\theta$ di ujung. Batang menyumbang kopel ekuivalen terhadap pin $-(m_1L^2/3)\ddot\theta$.

Inersia batang terhadap pin dan inersia totalnya:

$$J_{O,\mathrm{batang}}=\frac{m_1L^2}{12}+m_1\left(\frac L2\right)^2=\frac{m_1L^2}{3},\qquad I=\left(M+\frac{m_1}{3}\right)L^2.$$

Kita memakai $M$, bukan $M+m$. Nilai $M$ sudah memuat massa rotor yang ikut bergerak bersama mesin.`, { rationale: { whyThisMethod: 'Momen terhadap pin menghilangkan reaksi pin dari persamaan sudut.', commonPitfall: 'Menjumlahkan M+m menghitung massa rotor dua kali.' } }),
    step('2025-uts2-q1-s3', 'Tulis neraca momen bertanda nol', R`Kurangkan keadaan statik, lalu jumlahkan momen dinamik:

$$mr_1\omega^2L\sin\omega t-\frac{kL^2}{4}\theta-\frac{cL^2}{16}\dot\theta-I\ddot\theta=0.$$

Dengan $C=cL^2/16$, $K=kL^2/4$, dan $Q_0=mr_1\omega^2L$, bentuk standarnya adalah:

$$I\ddot\theta+C\dot\theta+K\theta=Q_0\sin\omega t.$$

Perhatikan $L^2/16$ pada redaman. Peredam berada pada seperempat panjang, sehingga pengaruh redamannya terhadap rotasi mengikuti kuadrat $1/4$.`, { rationale: { whyThisMethod: 'Neraca momen menggabungkan gaya rotor dan semua elemen penahan pada satu koordinat sudut. Bentuk standarnya membuat inersia, redaman, kekakuan, dan amplitudo momen masukan dapat dikenali terpisah.' }, checkpoint: check('2025-uts2-q1-c', 'Jika peredam dipindah dari L/4 ke L/2 dengan c tetap, bagaimana C berubah?', ['C menjadi empat kali semula.', 'Lengan menjadi dua kali, sehingga kuadrat lengan menjadi empat kali.'], [['C menjadi dua kali.', 'Gaya dan lengan momen sama-sama berubah.', 'lever-not-squared'], ['C tetap.', 'Lokasi pemasangan menentukan redaman ekuivalen terhadap sudut.', 'geometry-ignored']]) }),
    step('2025-uts2-q1-s4', 'Hitung amplitudo dan fase tunak', R`Coba solusi tunak $\theta(t)=\Theta\sin(\omega t-\phi)$. Besar hambatan dinamik berasal dari selisih kekakuan dan inersia, serta redaman:

$$\Theta=\frac{Q_0}{\sqrt{(K-I\omega^2)^2+(C\omega)^2}},\qquad \phi=\operatorname{atan2}(C\omega,K-I\omega^2).$$

Jadi, $\theta(t)=\Theta\sin(\omega t-\phi)$. Fungsi $\operatorname{atan2}$ menjaga kuadran fase saat $\omega$ melewati frekuensi alami. Jika $c=0$ tepat pada resonansi, rumus amplitudo tunak tidak memiliki nilai hingga.`, { rationale: { whyThisMethod: 'Solusi sinus memiliki frekuensi yang sama dengan gaya setelah transien meluruh.', whyNotAlternative: 'Rumus getaran bebas tidak memasukkan gaya rotor yang terus bekerja.', commonPitfall: 'Arctan satu argumen bisa memberi fase negatif ketika penyebut berubah tanda.' } }),
    step('2025-uts2-q1-s5', 'Jumlahkan gaya ke lantai menurut fase', R`Gaya ke lantai lewat kedua elemen adalah:

$$F_{T,k}=\frac{kL}{2}\Theta\sin(\omega t-\phi),\qquad F_{T,c}=\frac{cL\omega}{4}\Theta\cos(\omega t-\phi).$$

Kedua gaya berbeda fase $90^\circ$, karena gaya peredam mengikuti kecepatan. Karena itu, amplitudo total bukan penjumlahan langsung amplitudo masing-masing:

$$F_{T,0}=\Theta\sqrt{\left(\frac{kL}{2}\right)^2+\left(\frac{cL\omega}{4}\right)^2}.$$

Nilai $K\Theta$ dan $C\omega\Theta$ adalah **momen**, bukan gaya. Kita memakai satu lengan pada ekspresi gaya di langkah ini.`, { rationale: { whyThisMethod: 'Penjumlahan sinus dan kosinus memberi akar jumlah kuadrat untuk amplitudo resultannya.', commonPitfall: 'Memakai √(K²+(Cω)²)Θ menghasilkan satuan N m, padahal soal meminta N.' } }),
    step('2025-uts2-q1-s6', 'Periksa besaran yang diminta', R`Satuan $Q_0$ dan $K\Theta$ adalah $\mathrm{N\,m}$; satuan $F_{T,0}$ adalah $\mathrm N$. Jika $c=0$, gaya lantai lewat kedua elemen menjadi $kL\Theta/2$.

Engsel juga dapat menyalurkan gaya dinamik. Namun, bagian (d) secara khusus meminta jalur pegas dan peredam. Kita tidak menambahkan reaksi engsel ke jawaban itu. Karena data komponen belum lengkap, angka gaya tidak dapat ditentukan hanya dari $M=500\,\mathrm{kg}$.`, { rationale: { whyThisMethod: 'Jalur yang disebut soal menentukan gaya mana yang perlu dihitung. Pemeriksaan satuan memisahkan gaya lantai dari momen ekuivalen, lalu batas tanpa damper memeriksa hasilnya.', whyNotAlternative: 'Menambahkan reaksi engsel akan menjawab total gaya pada semua tumpuan, bukan gaya melalui pegas dan damper yang diminta.' } }),
  ],
  finalAnswer: R`$$\boxed{\begin{aligned}I&=(500+m_1/3)L^2,\quad C=cL^2/16,\quad K=kL^2/4,\\I\ddot\theta+C\dot\theta+K\theta&=mr_1\omega^2L\sin\omega t,\\\theta_{\mathrm{ss}}(t)&=\frac{mr_1\omega^2L\sin(\omega t-\phi)}{\sqrt{(K-I\omega^2)^2+(C\omega)^2}},\\F_{T,0}&=\Theta\sqrt{(kL/2)^2+(cL\omega/4)^2}.\end{aligned}}$$

$\phi=\operatorname{atan2}(C\omega,K-I\omega^2)$. Gaya terakhir hanya melalui pegas dan peredam.`,
  takeaway: 'Kuadrat lengan muncul pada persamaan momen. Saat mencari gaya tumpuan, kembali ke gaya setiap elemen dan fasenya.',
};

const rolling: ProblemItem = {
  id: '2025-uts2-q2', kind: 'problem', slug: '2025-uts2-q2', title: 'Silinder menggelinding dan massa gantung',
  source: 'UTS 2 2025 · Soal 2 · 20%', exam: { term: 'UTS 2', year: 2025, number: 2 }, difficulty: 'lanjut', estimatedMinutes: 22,
  statement: R`Silinder pejal bermassa $m_1$ dan jari-jari $R$ menggelinding tanpa selip pada bidang miring $30^\circ$. Pegas $k_1$ terhubung ke pusat silinder di sisi bawah. Pegas $k_2$ terhubung ke sisi luar atas silinder, lalu ke massa gantung $m_2$ melalui kabel dan katrol tetap.

Pilih $x_1$ positif ke atas bidang dan $x_2$ positif ke bawah. **(a)** Gambar FBD kedua benda. **(b)** Turunkan persamaan gerak dalam bentuk matriks.`,
  given: [R`$J_G=\tfrac12m_1R^2$; silinder pejal, tanpa selip.`, R`$k_1$ bekerja melalui pusat; $k_2$ bekerja pada garis singgung sisi atas.`, R`$x_1$ searah naik bidang; $x_2$ searah turun. Sudut bidang $30^\circ$.`],
  asked: R`Matriks massa $\mathbf M$ dan kekakuan $\mathbf K$ pada $\mathbf M\ddot{\mathbf x}+\mathbf K\mathbf x=0$.`,
  assumptions: ['Koordinat diukur dari setimbang statik; pegas dan kabel tetap tegang.', 'Kontak kabel dengan sisi silinder tidak selip. Katrol serta kabel dianggap tidak bermassa dan tanpa gesekan.', 'Simpangan kecil; arah gaya pegas tetap sejajar bidang miring.', 'Gesekan statik cukup untuk menjaga gelinding; gesekan statik tidak membuang energi pada kontak ideal.'],
  sourceDetails: evidence('uts2', [1, 2], R`A two degree of freedom vibration system consists of a solid cylinder with mass m1 and mass moment inertia JG=0.5mR^2. The cylinder lies on a plane with inclination 30°. A spring with stiffness k1 suspends the cylinder on the left-hand side, while another spring with stiffness k2 connects the outest side of the cylinder and a hanging mass m2 through a pulley. Due to initial disturbance the system vibrates. During the vibration, the cylinder rolls with no slip.
a. [10%] Draw the free body diagram. Choose x1 and x2 as the coordinate systems representing oscillatory motion of the cylinder center and of the hanging mass, respectively.
b. [10%] Derive the equation of motion in form of matrix.`, [reference('energy', [2, 3, 4]), reference('modes', [3, 4])]),
  sourceNotes: ['Faktor 2 berasal dari sambungan pada garis singgung atas dalam gambar. Sambungan ke pusat silinder akan menghasilkan matriks kekakuan yang berbeda.'],
  simulation: mechanicsSpec('2025-uts2-q2-visual', '2025-uts2-q2'),
  steps: [
    step('2025-uts2-q2-s1', 'Cari perpindahan titik singgung', R`Saat pusat silinder maju $x_1$, putaran tanpa selip memberi $R\psi=x_1$. Titik singgung atas bergerak karena translasi pusat dan rotasi. Kedua kontribusinya searah:

$$u_{\mathrm{atas}}=x_1+R\psi=2x_1.$$

Massa yang turun sebesar $x_2$ menarik ujung kabel atas sejauh $x_2$. Maka perubahan panjang kedua pegas adalah:

$$\Delta\ell_1=x_1,\qquad \Delta\ell_2=x_2-2x_1.$$

Tanda selisih berasal dari gerak relatif dua ujung pegas.`, { rationale: { whyThisMethod: 'Pegas kedua mengikuti kabel pada titik singgung atas, bukan pusat silinder. Menjumlahkan gerak translasi dan rotasi pada titik itu menentukan perubahan panjang pegas yang benar.', commonPitfall: 'Titik bawah yang sesaat diam terhadap lantai tidak boleh disamakan dengan titik singgung atas.' }, checkpoint: check('2025-uts2-q2-top', 'Pusat silinder maju x1. Berapa gerak kabel pada titik singgung atas?', [R`$2x_1$.`, 'Translasi pusat dan gerak keliling di titik atas sama besar dan searah.'], [[R`$x_1$.`, 'Nilai ini berlaku pada pusat, bukan titik singgung atas.', 'rolling-center-top'], [R`$0$.`, 'Kecepatan nol berlaku pada titik kontak bawah terhadap lantai.', 'rolling-contact-top']]) }),
    step('2025-uts2-q2-s2', 'Tulis FBD setiap benda', R`Pada silinder, tampilkan berat $m_1g$, gaya normal $N$, gesekan statik $f$, gaya pegas pusat, dan tarikan pegas atas $T$. Tambahkan gaya inersia $-m_1\ddot x_1$ di pusat serta kopel inersia $-J_G\ddot\psi$.

Untuk bagian dinamik, ambil $f$ positif ke atas bidang dan $\psi$ positif searah gelinding naik. Neracanya:

$$-k_1x_1+T+f-m_1\ddot x_1=0,\qquad TR-fR-J_G\ddot\psi=0.$$

Pada massa gantung, berat sudah seimbang oleh tarikan statik. Neraca dinamiknya $-T-m_2\ddot x_2=0$, dengan $T=k_2(x_2-2x_1)$.`, { rationale: { whyThisMethod: 'Dua neraca silinder menjaga pengaruh translasi dan rotasi, lalu menghilangkan gaya gesek yang belum diketahui.', commonPitfall: 'Tanpa selip tidak berarti gaya gesek nol.' } }),
    step('2025-uts2-q2-s3', 'Hilangkan gaya kontak', R`Dari neraca putar dan $\ddot\psi=\ddot x_1/R$, kita peroleh $f=T-(J_G/R^2)\ddot x_1$. Masukkan ke neraca translasi:

$$\left(m_1+\frac{J_G}{R^2}\right)\ddot x_1+k_1x_1-2T=0.$$

Karena $J_G=m_1R^2/2$, massa ekuivalen silinder adalah $3m_1/2$. Setelah memasukkan $T$:

$$\frac32m_1\ddot x_1+(k_1+4k_2)x_1-2k_2x_2=0.$$

Untuk massa gantung: $m_2\ddot x_2-2k_2x_1+k_2x_2=0$.`, { rationale: { whyThisMethod: 'Gesekan adalah gaya kontak yang belum diketahui, tetapi dua neraca silinder cukup untuk menghilangkannya. Pengaruh putaran tetap tersimpan dalam inersia ekuivalen setelah gaya kontak hilang.', whyNotAlternative: 'Menetapkan gesekan nol untuk menyederhanakan hitungan menghapus syarat gaya yang menjaga gelinding tanpa selip.' } }),
    step('2025-uts2-q2-s4', 'Susun kedua persamaan sebagai matriks', R`Urutan koordinatnya $\mathbf x=[x_1\;x_2]^T$. Koefisien percepatan membentuk matriks massa; koefisien simpangan membentuk matriks kekakuan.

$$\begin{bmatrix}\frac32m_1&0\\0&m_2\end{bmatrix}\begin{bmatrix}\ddot x_1\\\ddot x_2\end{bmatrix}+\begin{bmatrix}k_1+4k_2&-2k_2\\-2k_2&k_2\end{bmatrix}\begin{bmatrix}x_1\\x_2\end{bmatrix}=\begin{bmatrix}0\\0\end{bmatrix}.$$

Sudut bidang memengaruhi regangan statik dan kebutuhan gesekan. Pada model linear ini, gaya berat konstan hilang setelah kita memakai koordinat dari setimbang statik.`, { rationale: { whyThisMethod: 'Matriks mengumpulkan dua persamaan tanpa mengubah maknanya.', commonPitfall: 'Mengisi gaya berat lagi pada persamaan simpangan berarti menghitung keseimbangan statik dua kali.' } }),
    step('2025-uts2-q2-s5', 'Cek melalui energi dan simetri', R`Periksa secara terpisah:

$$T_{\mathrm{kin}}=\frac12\left(\frac32m_1\right)\dot x_1^2+\frac12m_2\dot x_2^2,\qquad V=\frac12k_1x_1^2+\frac12k_2(x_2-2x_1)^2.$$

Turunan $V$ memberi koefisien $4k_2$ dan $-2k_2$ yang sama. Matriks $\mathbf K$ simetris, dan $\det\mathbf K=k_1k_2>0$ jika kedua pegas positif. Cek ini membantu menemukan faktor dua yang hilang.`, { rationale: { whyThisMethod: 'Energi pegas memakai perubahan panjang yang sama tanpa perlu menghitung gaya kontak. Turunannya memberi pemeriksaan terpisah atas faktor dua, faktor empat, dan kesamaan kedua koefisien silang.' } }),
  ],
  finalAnswer: R`$$\boxed{\mathbf M=\begin{bmatrix}3m_1/2&0\\0&m_2\end{bmatrix},\qquad\mathbf K=\begin{bmatrix}k_1+4k_2&-2k_2\\-2k_2&k_2\end{bmatrix}.}$$

Gunakan $\mathbf M\ddot{\mathbf x}+\mathbf K\mathbf x=0$ untuk simpangan dari setimbang.`,
  takeaway: 'Perpindahan pusat dan perpindahan titik singgung berbeda. Tentukan hubungan gerak sebelum menulis gaya pegas.',
};

const torsion: ProblemItem = {
  id: '2025-uts2-q3', kind: 'problem', slug: '2025-uts2-q3', title: 'Dua cakram bebas dengan poros puntir',
  source: 'UTS 2 2025 · Soal 3 · 20%', exam: { term: 'UTS 2', year: 2025, number: 3 }, difficulty: 'menengah', estimatedMinutes: 20,
  statement: R`Dua cakram memiliki inersia $J_1=1$ dan $J_2=2\,\mathrm{kg\,m^2}$. Poros sepanjang $L=0.8\,\mathrm m$ menghubungkannya dengan kekakuan puntir $k_T=4\,\mathrm{N\,m/rad}$. Tumpuan poros membiarkan kedua cakram berputar.

$$\begin{bmatrix}1&0\\0&2\end{bmatrix}\ddot{\boldsymbol\theta}+\begin{bmatrix}4&-4\\-4&4\end{bmatrix}\boldsymbol\theta=\mathbf0.$$

**(a)** Cari kedua frekuensi alami dan rasio mode $\theta_1/\theta_2$. **(b)** Cari lokasi simpul setiap mode.`,
  given: [R`$J_1=1$, $J_2=2\,\mathrm{kg\,m^2}$; $k_T=4\,\mathrm{N\,m/rad}$; $L=0.8\,\mathrm m$.`, 'Tidak ada pegas puntir yang mengikat cakram ke tanah.'],
  asked: R`$\omega_{n1}$, $\omega_{n2}$, rasio sudut setiap mode, dan posisi simpul sepanjang poros.`,
  assumptions: ['Poros seragam, elastik linear, dan inersia poros diabaikan.', 'Kedua sudut memakai arah positif yang sama. Tumpuan tidak menahan rotasi poros.', 'Bentuk sudut sepanjang poros dianggap linear untuk menentukan simpul.'],
  sourceDetails: evidence('uts2', [2], R`The vibration system depicted in Fig 3 consists of two disks with mass moment inertia J1=1 kg.m² and J2=2 kg.m². Both disks are connected to each other with a torsional beam with length L=0.8 m and stiffness kT=4 Nm/rad. Thus, the equation of motion is expressed as: diag(1,2) theta_ddot + [[4,-4],[-4,4]] theta = [0,0].
a. [10%] Calculate the natural frequencies, i.e., omega_n1 and omega_n2 and the mode shapes theta1/theta2.
b. [10%] Find the location of nodes for each mode shape. Note: Nodes are points that stay at rest at all time.`, [reference('modes', [3, 4, 5, 6])]),
  simulation: mechanicsSpec('2025-uts2-q3-visual', '2025-uts2-q3'),
  steps: [
    step('2025-uts2-q3-s1', 'Kenali gerak yang tidak memuntir poros', R`Torsi poros bergantung pada beda sudut $\theta_1-\theta_2$. Bila kedua cakram berputar dengan sudut yang sama, poros tidak terpuntir dan tidak memberi momen pemulih.

FBD D'Alembert kedua cakram memberi:

$$-k_T(\theta_1-\theta_2)-J_1\ddot\theta_1=0,\qquad k_T(\theta_1-\theta_2)-J_2\ddot\theta_2=0.$$

Karena tidak ada kekakuan terhadap putaran bersama, kita mengharapkan satu frekuensi alami nol.`, { rationale: { whyThisMethod: 'Pemeriksaan fisik memberi perkiraan hasil sebelum determinan dihitung.', commonPitfall: 'Bantalan penopang poros tidak sama dengan ujung poros yang dijepit.' } }),
    step('2025-uts2-q3-s2', 'Cari akar persamaan karakteristik', R`Untuk mode berosilasi, ambil $\boldsymbol\theta=\boldsymbol\Phi\cos\omega t$ dan definisikan $\lambda=\omega^2$. Solusi selain nol memerlukan:

$$\det(\mathbf K-\lambda\mathbf M)=(4-\lambda)(4-2\lambda)-16=2\lambda(\lambda-6)=0.$$

Maka $\lambda_1=0$ dan $\lambda_2=6\,\mathrm{s^{-2}}$. Frekuensinya:

$$\omega_{n1}=0,\qquad\omega_{n2}=\sqrt6=2.44949\,\mathrm{rad/s},\qquad f_{n2}=0.389848\,\mathrm{Hz}.$$

Mode nol tidak berosilasi dengan periode hingga. Koordinat modenya dapat berupa konstanta atau putaran seragam.`, { rationale: { whyThisMethod: 'Determinan nol memungkinkan kedua cakram memiliki amplitudo bukan nol tanpa gaya luar. Menyelesaikan persamaan dalam kuadrat frekuensi mempertahankan mode rotasi bersama dan mode puntir elastik.', commonPitfall: 'Membagi dengan nilai eigen sebelum mencatat akar nol akan menghilangkan mode rotasi benda tegar.' }, hint: 'Jangan membagi persamaan karakteristik dengan λ sebelum mencatat akar λ=0.' }),
    step('2025-uts2-q3-s3', 'Tentukan rasio kedua sudut', R`Untuk $\lambda_1=0$, baris pertama memberi $4\Phi_1-4\Phi_2=0$, sehingga $\Phi_1/\Phi_2=1$.

Untuk $\lambda_2=6$, baris pertama menjadi $-2\Phi_1-4\Phi_2=0$, sehingga:

$$\frac{\Phi_1}{\Phi_2}=-2.$$

Kita boleh memilih vektor mode $[1\;1]^T$ dan $[-2\;1]^T$. Tanda minus menunjukkan putaran berlawanan. Cakram dengan inersia lebih kecil memiliki amplitudo dua kali lebih besar.`, { rationale: { whyThisMethod: 'Setiap nilai eigen memberi hubungan sudut yang berbeda melalui baris persamaan mode. Substitusi satu per satu memasangkan frekuensi dengan arah dan besar relatif putaran yang tepat.', commonPitfall: 'Rasio sudut menyatakan bentuk gerak pada satu frekuensi, bukan rasio frekuensi kedua cakram.' }, checkpoint: check('2025-uts2-q3-mode', 'Rasio θ1/θ2 = −2 berarti apa?', ['Arah berlawanan, amplitudo cakram 1 dua kali cakram 2.', 'Tanda memberi hubungan fase; besar rasio memberi perbandingan amplitudo.'], [['Kedua frekuensi berbeda dengan rasio 2.', 'Dalam satu mode, semua koordinat memiliki frekuensi yang sama.', 'mode-frequency-ratio'], ['Sudut cakram 1 selalu −2 rad.', 'Mode hanya menentukan rasio, bukan amplitudo mutlak.', 'mode-fixed-amplitude']]) }),
    step('2025-uts2-q3-s4', 'Temukan simpul mode elastik', R`Ambil $s$ sebagai jarak dari cakram 1. Sudut berubah linear sepanjang poros seragam:

$$\Phi(s)=\Phi_1+(\Phi_2-\Phi_1)\frac{s}{L}.$$

Dengan $[\Phi_1,\Phi_2]=[-2,1]$, simpul memenuhi $-2+3s/L=0$. Jadi:

$$s=\frac{2L}{3}=0.533333\,\mathrm m\quad\text{dari cakram 1}.$$

Jarak dari cakram 2 adalah $L/3=0.266667\,\mathrm m$. Simpul lebih dekat ke cakram yang amplitudonya lebih kecil.`, { rationale: { whyThisMethod: 'Poros tanpa inersia dengan kekakuan seragam memiliki perubahan sudut yang linear.', commonPitfall: 'Titik tengah hanya menjadi simpul jika amplitudo kedua ujung sama besar dan berlawanan.' } }),
    step('2025-uts2-q3-s5', 'Tafsirkan simpul pada mode nol', R`Pada mode $[1,1]^T$, sudut setiap penampang sama. Tidak ada titik khusus dengan amplitudo sudut nol di sepanjang poros, sehingga **tidak ada simpul modal**.

Jika amplitudo seluruh mode dipilih nol, seluruh sistem tentu diam; keadaan trivial itu bukan lokasi simpul suatu bentuk mode. Pemeriksaan lain: untuk mode elastik, $J_1\Phi_1+J_2\Phi_2=1(-2)+2(1)=0$, sesuai momentum sudut total nol.`, { rationale: { whyThisMethod: 'Simpul harus berasal dari bentuk gerak yang memiliki amplitudo bukan nol. Pada rotasi bersama, semua penampang mempunyai sudut yang sama, sehingga tidak ada lokasi khusus yang tetap pada sudut nol.', commonPitfall: 'Keadaan seluruh sistem diam tidak menentukan simpul pada bentuk mode yang sedang dibahas.' } }),
  ],
  finalAnswer: R`$$\boxed{\begin{aligned}\omega_{n1}&=0, & (\theta_1/\theta_2)_1&=1,\\\omega_{n2}&=2.44949\,\mathrm{rad/s}, &(\theta_1/\theta_2)_2&=-2,\\s_{\mathrm{simpul},2}&=0.533333\,\mathrm m\ \text{dari cakram 1}.\end{aligned}}$$

Mode pertama merupakan rotasi benda tegar dan tidak memiliki simpul modal.`,
  takeaway: 'Frekuensi nol dapat menjadi hasil fisik yang benar ketika tidak ada kekakuan terhadap gerak bersama.',
};

const bump: ProblemItem = {
  id: '2025-uts2-q4', kind: 'problem', slug: '2025-uts2-q4', title: 'Baca dua periode dan fase di atas resonansi',
  source: 'UTS 2 2025 · Soal 4 · 20%', exam: { term: 'UTS 2', year: 2025, number: 4 }, difficulty: 'dasar', estimatedMinutes: 15,
  statement: R`Grafik uji ketuk memperlihatkan respons yang meluruh. Panah $67\,\mathrm{ms}$ membentang dari satu puncak positif ke puncak positif kedua setelahnya, sehingga mencakup **dua periode**.

**(a)** Perkirakan frekuensi alami teredam dalam Hz untuk redaman sangat kecil. **(b)** Hitung putaran kritis motor dalam rpm. **(c)** Jelaskan fase perpindahan terhadap gaya saat frekuensi operasi melebihi frekuensi alami.`,
  given: [R`$2T_d=67\,\mathrm{ms}=0.067\,\mathrm s$.`, 'Redaman sangat kecil; gaya eksitasi satu kali setiap putaran motor.'],
  asked: R`$f_d$, putaran kritis, serta batas dan arti beda fase di atas frekuensi alami.`,
  assumptions: ['Satu putaran rotor menghasilkan satu siklus gaya tak seimbang.', 'Model satu derajat kebebasan linear; redaman positif sangat kecil.', 'Pembacaan 67 ms mengikuti dua interval puncak pada gambar, bukan satu.'],
  sourceDetails: evidence('uts2', [2, 3], R`Fig. 4 depicts the system response as a bump test is applied to the vibration system in practicum.
a. [5%] Estimate the damped natural frequency of the system in Hz. Assume the damping ratio is very small.
b. [5%] Calculate the critical speed (RPM) of the motor at which resonance occurs.
c. [10%] How much is the theoretical phase angle when the system is operated at any frequency above its natural frequency? What does this physically mean? You may complete your answer with graphical illustration.
[Figure 4 marks 67 ms between a positive peak and the second following positive peak.]`, [reference('viscous', [7, 8]), reference('harmonic', [4, 5, 6, 7])]),
  sourceNotes: ['Untuk redaman hingga, fase di atas frekuensi alami tidak tepat 180° pada setiap frekuensi. Nilai 180° adalah batas model tanpa redaman atau pendekatan jauh di atas resonansi.'],
  simulation: mechanicsSpec('2025-uts2-q4-visual', '2025-uts2-q4-trace'),
  simulations: [mechanicsSpec('2025-uts2-q4-phase-visual', '2025-uts2-q4')],
  steps: [
    step('2025-uts2-q4-s1', 'Hitung interval puncak', R`Di antara dua puncak bertanda, masih ada satu puncak positif. Artinya, panah mencakup dua perjalanan dari puncak ke puncak.

$$2T_d=67\,\mathrm{ms}\quad\Rightarrow\quad T_d=33.5\,\mathrm{ms}=0.0335\,\mathrm s.$$

Kita menghitung **selang**, bukan jumlah puncak. Tiga puncak searah membatasi dua selang periode.`, { rationale: { whyThisMethod: 'Periode mengukur waktu untuk kembali ke fase yang sama. Menghitung selang antara puncak searah memastikan panjang panah tidak keliru dianggap satu siklus.' }, checkpoint: check('2025-uts2-q4-period', 'Panah mencakup tiga puncak positif, termasuk kedua ujung. Berapa periode di dalamnya?', ['Dua periode.', 'Selang antarpuncak berjumlah dua.'], [['Tiga periode.', 'Jumlah puncak dan jumlah selangnya berbeda.', 'peak-interval-count'], ['Satu periode.', 'Masih ada satu puncak searah di tengah.', 'span-one-period']]) }),
    step('2025-uts2-q4-s2', 'Ubah periode menjadi Hz dan rpm', R`Frekuensi dalam Hz menghitung siklus tiap detik:

$$f_d=\frac1{T_d}=\frac2{0.067}=29.8507\,\mathrm{Hz}.$$

Karena redaman sangat kecil, $f_n\approx f_d$. Untuk satu siklus gaya per putaran motor:

$$n_{\mathrm{kritis}}\approx60f_n=60(29.8507)=1791.04\,\mathrm{rpm}.$$

Laporkan sekitar $29.9\,\mathrm{Hz}$ dan $1790\,\mathrm{rpm}$ sesuai ketelitian grafik. Puncak amplitudo untuk redaman hingga dapat sedikit bergeser dari frekuensi alami.`, { rationale: { whyThisMethod: 'Satu menit berisi 60 detik; faktor 60 mengubah putaran per detik ke putaran per menit.', commonPitfall: 'Menggunakan 67 ms sebagai satu periode menghasilkan frekuensi dan rpm setengah dari nilai yang benar.' } }),
    step('2025-uts2-q4-s3', 'Pertahankan kuadran fase', R`Untuk gaya $F_0\sin\omega t$, respons tunaknya $x=X\sin(\omega t-\phi)$. Dengan $r=\omega/\omega_n$:

$$\phi=\operatorname{atan2}(2\zeta r,1-r^2).$$

Jika $r>1$ dan $\zeta>0$, penyebut $1-r^2$ negatif, sehingga $90^\circ<\phi<180^\circ$. Saat $r=1$, fase tepat $90^\circ$. Jika $\zeta\to0$ untuk $r>1$ tetap, fase mendekati $180^\circ$.

Jadi, jawaban pendek ujian adalah **sekitar 180° untuk pendekatan redaman nol**, dengan batas penting bahwa dekat resonansi dan redaman hingga nilainya belum 180°.`, { rationale: { whyThisMethod: 'Atan2 memperhitungkan tanda kedua komponen hambatan dinamik.', whyNotAlternative: 'Arctan dari rasio saja dapat memilih kuadran yang salah ketika r>1.', commonPitfall: 'Redaman sangat kecil tetap dapat memengaruhi fase ketika r sangat dekat dengan 1.' } }),
    step('2025-uts2-q4-s4', 'Hubungkan fase dengan arah gerak', R`Pada batas $\phi=180^\circ$, $x(t)=-X\sin\omega t$. Saat gaya mencapai puncak positif, perpindahan mencapai puncak negatif. **Perpindahan berlawanan fase dengan gaya**.

Kondisi ini tidak berarti massa selalu bergerak melawan gaya. Kecepatan dan percepatan berbeda fase dari perpindahan. Jauh di atas resonansi, inersia mendominasi: $m\ddot x\approx F$, sehingga percepatan mendekati sefase dengan gaya dan perpindahan berlawanan fase.`, { rationale: { whyThisMethod: 'Beda fase yang dihitung menghubungkan gaya dengan perpindahan. Menurunkan perpindahan menjadi kecepatan dan percepatan mencegah arti fase disamakan dengan arah gerak pada setiap saat.', commonPitfall: 'Perpindahan yang berlawanan fase dengan gaya tidak berarti percepatan juga berlawanan fase.' } }),
  ],
  finalAnswer: R`$$\boxed{T_d=0.0335\,\mathrm s,\quad f_d\approx29.8507\,\mathrm{Hz},\quad n_{\mathrm{kritis}}\approx1791\,\mathrm{rpm}.}$$

Untuk redaman positif dan $r>1$, $90^\circ<\phi<180^\circ$. Pendekatan tanpa redaman memberi $\phi=180^\circ$, sehingga perpindahan berlawanan fase dengan gaya.`,
  takeaway: 'Hitung selang puncak dengan teliti. Fase mendekati 180° di atas resonansi, tetapi pendekatan itu perlu syarat.',
};

export const uts2Problems2025 = { unbalance: [rotorBeam], modes: [rolling, torsion], harmonic: [bump] };
