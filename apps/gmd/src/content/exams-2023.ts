import type { ProblemItem } from '@tutor/core';
import { tex, sourceFile, step, decision, refs } from './helpers-exams';
import { mechanicsSpec } from '../simulations/spec';

export const uts1_2023_1: ProblemItem = {
  id: 'gmd-2023-uts1-1', slug: '2023-uts1-konsep', kind: 'problem', title: 'Periode, defleksi statis, dan energi',
  source: 'UTS 1 2023 · Soal 1', exam: { term: 'UTS 1', year: 2023, number: 1 }, difficulty: 'dasar', estimatedMinutes: 18,
  sourceDetails: { ...sourceFile('1p-kouVq9WnIZLlpGVMobvX0MZSI7eXbO', 'UTS 1 GMD 2023.pdf', [1], tex`1. [30%] Conceptual Questions
a. [10%] Consider a system with the equation of motion: $m\ddot x+c\dot x+kx=0$. If $m=1$ kg, $c=1$ Ns/m and $k=16$ N/m, calculate the oscillation period of $x(t)$, i.e. $T_d$.
b. [10%] For a simple mass-spring system, prove that the natural frequency of the system is $\omega_n=\sqrt{k/m}=\sqrt{g/\Delta}$, where $g$ represents the gravitational constant and $\Delta$ is the static deflection.
c. [10%] In a damped vibration system, why can't energy method be used to determine the equation of motion?`), references: [refs.free, refs.viscous] },
  statement: tex`Kerjakan tiga bagian berikut.

- **(a)** Cari periode osilasi untuk $m=1\,\text{kg}$, $c=1\,\text{N s/m}$, dan $k=16\,\text{N/m}$.
- **(b)** Buktikan hubungan frekuensi alami dengan defleksi statis pegas vertikal.
- **(c)** Jelaskan batas metode kekekalan energi pada sistem teredam.`,
  given: [tex`$m=1\,\text{kg},\quad c=1\,\text{N s/m},\quad k=16\,\text{N/m}$.`, tex`Defleksi statis pegas vertikal: $\Delta$.`],
  asked: tex`Tentukan $T_d$, buktikan $\omega_n=\sqrt{g/\Delta}$, lalu jelaskan peran energi yang hilang.`,
  assumptions: ['Pegas linear, massa pegas diabaikan, dan redaman viskos.', 'Defleksi statis pada bagian (b) berasal dari berat massa yang sama.'],
  sourceNotes: ['Bagian (c) merujuk pada kekekalan energi mekanik. Neraca energi yang memasukkan disipasi tetap sah.'],
  steps: [
    step('gmd23u1q1-s1', 'Bedakan dua frekuensi', tex`Kita mencari selang waktu antara dua puncak berurutan pada sisi yang sama. Redaman membuat frekuensi osilasi sedikit lebih rendah dari frekuensi alami tanpa redaman.

$$\omega_n=\sqrt{\frac{k}{m}}=\sqrt{\frac{16}{1}}=4\,\text{rad/s},\qquad c_c=2\sqrt{km}=8\,\text{N s/m}.$$

$$\zeta=\frac{c}{c_c}=0.125<1.$$

Nilai $\zeta<1$ memastikan sistem masih berosilasi.`, 'Periksa jenis redaman sebelum memakai rumus periode.', 'Sistem kritis atau redaman berlebih tidak punya periode osilasi.', decision('Frekuensi mana yang menentukan jarak waktu antarpuncak?', tex`$\omega_d$`, tex`$\omega_n$ selalu`, 'Puncak respons teredam mengikuti frekuensi osilasi teredam.')),
    step('gmd23u1q1-s2', 'Hitung periode teredam', tex`Masukkan rasio redaman ke frekuensi teredam:

$$\omega_d=\omega_n\sqrt{1-\zeta^2}=4\sqrt{1-0.125^2}=3.96863\,\text{rad/s}.$$

Satu putaran fase berisi $2\pi$ radian. Jadi,

$$\boxed{T_d=\frac{2\pi}{\omega_d}=1.58321\,\text{s}}.$$

Hasilnya sedikit lebih lama daripada $T_n=1.57080\,\text{s}$, sesuai pengaruh redaman.`, 'Ubah kecepatan fase menjadi waktu untuk satu siklus.'),
    step('gmd23u1q1-s3', 'Gunakan keseimbangan statis', tex`Saat massa diam, gaya pegas menahan beratnya:

$$k\Delta=mg\quad\Rightarrow\quad \frac{k}{m}=\frac{g}{\Delta}.$$

Substitusi ke definisi frekuensi alami memberi

$$\boxed{\omega_n=\sqrt{\frac{k}{m}}=\sqrt{\frac{g}{\Delta}}}.$$

Hubungan ini memakai **defleksi statis akibat berat**, bukan amplitudo getaran. Satuan $g/\Delta$ adalah $\text{s}^{-2}$.`, 'Keseimbangan statis menghubungkan rasio k/m dengan besaran yang bisa diukur.', 'Jangan memasukkan amplitudo awal sebagai defleksi statis.'),
    step('gmd23u1q1-s4', 'Masukkan energi yang hilang', tex`Pada sistem tanpa redaman, $E=T+V$ tetap. Pada redaman viskos, peredam membuang energi dengan laju $c\dot x^2$:

$$E=\tfrac12m\dot x^2+\tfrac12kx^2,\qquad \frac{dE}{dt}=-c\dot x^2.$$

Neraca ini menghasilkan

$$\dot x\,(m\ddot x+c\dot x+kx)=0.$$

Persamaan gerak tetap $m\ddot x+c\dot x+kx=0$. Bentuk neraca daya berlaku sepanjang gerak; jangan membagi oleh $\dot x$ tepat di titik balik.

Jadi, yang gagal adalah anggapan **energi mekanik tetap**, bukan semua metode berbasis energi. Persamaan Lagrange dengan fungsi disipasi $\mathcal D=\tfrac12c\dot x^2$ juga sah.`, 'Pisahkan kekekalan energi dari neraca energi dengan kehilangan.', 'Mengatakan metode energi sama sekali tidak bisa dipakai membuat klaim terlalu luas.'),
  ],
  finalAnswer: tex`$$\boxed{T_d=1.58321\,\text{s},\qquad \omega_n=\sqrt{g/\Delta}}$$ Energi mekanik turun saat redaman bekerja: $\dot E=-c\dot x^2$. Kita harus memasukkan kehilangan energi.`,
  takeaway: 'Tentukan dahulu frekuensi yang ditanya, arti defleksi, dan apakah energi mekanik tetap.',
};

export const uts1_2023_2: ProblemItem = {
  id: 'gmd-2023-uts1-2', slug: '2023-uts1-bola-tuas', kind: 'problem', title: 'Bola menggelinding dan tuas siku',
  source: 'UTS 1 2023 · Soal 2', exam: { term: 'UTS 1', year: 2023, number: 2 }, difficulty: 'lanjut', estimatedMinutes: 25,
  sourceDetails: { ...sourceFile('1p-kouVq9WnIZLlpGVMobvX0MZSI7eXbO', 'UTS 1 GMD 2023.pdf', [1], tex`2. [30%] Undamped Vibration System
A mechanical system consists of a sphere, a bell crank lever and springs as shown in the following figure. The sphere rolls on the floor with no slip. It has mass moment of inertia of $J_1$ around its center of gravity, mass of $m_1$ and radius of $r$. The bell crank lever, which has mass moment of inertia $J_0$, is connected to a sphere using a massless wire that is maintained tense all time.
a. [15%] Derive the equation of motion of the system.
b. [15%] Find the equivalent mass and equivalent spring stiffness of the system.`), references: [refs.energy, refs.equivalent] },
  statement: tex`Bola bermassa $m_1$ dan inersia $J_1$ menggelinding tanpa selip. Pegas $k_1$ terhubung ke pusat bola. Tali dari puncak bola menarik ujung atas tuas siku, yang punya inersia $J_0$ terhadap $O$. Panjang lengan tegak $l_1$ dan lengan mendatar $l_2$; pegas $k_2$ bekerja di ujung kanan. Gunakan perpindahan ujung kanan ke atas, $x$, untuk mencari persamaan gerak, massa ekuivalen, dan kekakuan ekuivalen.`,
  given: [tex`Bola: $m_1,J_1,r$; tuas: $J_0,l_1,l_2$; pegas: $k_1,k_2$.`, 'Tali tampak menyinggung puncak bola pada gambar sumber.'],
  asked: tex`(a) Persamaan gerak dalam $x$. (b) $m_{\mathrm{eq}}$ dan $k_{\mathrm{eq}}$.`,
  assumptions: ['Sudut tuas kecil; tali tetap tegang, tidak mulur, dan tidak selip di puncak bola.', 'Bola menggelinding tanpa selip di lantai.', 'Kontribusi kekakuan gravitasi tuas diabaikan. Sumber hanya memberi inersia tuas, tanpa massa atau letak pusat massanya.'],
  sourceNotes: ['Diagram menunjukkan tali di puncak bola. Dengan kontak tanpa selip, perpindahan tali dua kali perpindahan pusat bola.', 'Pembahasan tulisan tangan pendamping memakai perpindahan tali sama dengan perpindahan pusat bola. Faktor itu tidak cocok untuk tafsir tali menyinggung puncak tanpa selip.', 'Jika maksud soal ternyata tali terhubung ke pusat bola, pakai hasil alternatif pada langkah akhir.'],
  steps: [
    step('gmd23u1q2-s1', 'Hubungkan gerak tuas dan bola', tex`Ambil $\theta$ positif berlawanan arah jarum jam. Ujung kanan naik sebesar $x=l_2\theta$; ujung atas bergeser ke kiri sebesar $l_1\theta$.

Beri nama $u$ untuk perpindahan pusat bola ke kiri. Pada bola menggelinding, kecepatan titik puncak adalah jumlah gerak pusat dan gerak akibat rotasi:

$$v_{\mathrm{puncak}}=\dot u+r\dot\varphi=2\dot u,\qquad \dot\varphi=\frac{\dot u}{r}.$$

Karena tali tidak selip,

$$2u=l_1\theta,\quad \boxed{u=\frac{l_1}{2l_2}x},\quad \varphi=\frac{u}{r}.$$

Faktor dua ini memengaruhi massa dan kekakuan yang dilihat dari ujung tuas.`, 'Tentukan hubungan gerak sebelum mengubah massa dan pegas ke koordinat yang sama.', 'Menyamakan gerak tali dengan pusat bola melewatkan gerak rotasi di titik puncak.', decision('Jika pusat bola bergeser u, berapa perpindahan tali di puncak?', tex`$2u$`, tex`$u$`, 'Gerak translasi dan rotasi memberi kecepatan yang searah di puncak bola.')),
    step('gmd23u1q2-s2', 'Susun diagram gaya dan neraca', tex`Pada bola, gambar tegangan tali $T$ di puncak, gaya pegas $k_1u$ di pusat, gesekan statis $f$ di bawah, berat, dan gaya normal. Tambahkan gaya inersia $-m_1\ddot u$ dan kopel inersia $-J_1\ddot\varphi$.

Dengan gaya mendatar ke kiri dan putaran berlawanan jarum jam positif:

$$-T-k_1u+f-m_1\ddot u=0,$$
$$-Tr-fr-J_1\ddot\varphi=0.$$

Gabungkan kedua neraca dengan $\ddot\varphi=\ddot u/r$:

$$\left(m_1+\frac{J_1}{r^2}\right)\ddot u+k_1u+2T=0.$$

Pada tuas, tegangan memberi momen $Tl_1$; pegas dan inersia melawannya:

$$Tl_1-k_2xl_2-J_0\ddot\theta=0.$$

Gesekan statis menjaga syarat menggelinding; jangan menambah energi hilang dari gesekan ideal ini.`, 'Neraca D’Alembert memperlihatkan gaya nyata serta inersia pada setiap benda.', 'Tegangan tali bekerja pada radius r dan memberi momen pada bola.'),
    step('gmd23u1q2-s3', 'Hitung energi kinetik', tex`Sekarang cek hasil lewat energi. Bola punya energi translasi dan rotasi; tuas punya energi rotasi.

$$T=\frac12m_1\dot u^2+\frac12J_1\left(\frac{\dot u}{r}\right)^2+\frac12J_0\left(\frac{\dot x}{l_2}\right)^2.$$

Masukkan $u=l_1x/(2l_2)$, lalu kumpulkan faktor $\tfrac12\dot x^2$:

$$T=\frac12\left[\frac{J_0}{l_2^2}+\left(m_1+\frac{J_1}{r^2}\right)\frac{l_1^2}{4l_2^2}\right]\dot x^2.$$

Koefisien di dalam kurung adalah massa ekuivalen terhadap $x$, dengan satuan kg.`, 'Energi mengubah inersia tiap benda ke satu koordinat tanpa harus menyelesaikan gaya kontak.'),
    step('gmd23u1q2-s4', 'Hitung energi pegas dan persamaan', tex`Pegas pertama berubah panjang sebesar $u$, sedangkan pegas kedua sebesar $x$:

$$V=\frac12k_1u^2+\frac12k_2x^2=\frac12\left(k_2+\frac{k_1l_1^2}{4l_2^2}\right)x^2.$$

Persamaan Lagrange, $\frac{d}{dt}(\partial T/\partial\dot x)+\partial V/\partial x=0$, memberi

$$\boxed{m_{\mathrm{eq}}\ddot x+k_{\mathrm{eq}}x=0}.$$

Hasil yang sama muncul setelah kita menghilangkan $T$ dari dua neraca benda. Kedua koefisien positif untuk parameter fisik positif.`, 'Energi pegas bergantung pada perpindahan titik sambung, bukan langsung pada x untuk semua pegas.'),
    step('gmd23u1q2-s5', 'Periksa tafsir tali dan batas model', tex`Untuk tali yang menyinggung puncak tanpa selip:

$$\boxed{\begin{aligned}m_{\mathrm{eq}}&=\frac{J_0}{l_2^2}+\frac{l_1^2}{4l_2^2}\left(m_1+\frac{J_1}{r^2}\right),\\k_{\mathrm{eq}}&=k_2+\frac{k_1l_1^2}{4l_2^2}.\end{aligned}}$$

Jika tali sebenarnya terhubung ke pusat bola, hubungan geraknya berubah menjadi $u=l_1x/l_2$. Pada tafsir itu, kedua faktor $1/4$ berubah menjadi $1$.

Massa dan letak pusat massa tuas diperlukan jika kita ingin menghitung pengaruh gravitasi tuas. Data inersia $J_0$ saja belum cukup.`, 'Nyatakan tafsir geometri dan data yang dibutuhkan agar hasil tidak terlihat lebih pasti daripada sumbernya.'),
  ],
  finalAnswer: tex`$$\boxed{\left[\frac{J_0}{l_2^2}+\frac{l_1^2}{4l_2^2}\left(m_1+\frac{J_1}{r^2}\right)\right]\ddot x+\left[k_2+\frac{k_1l_1^2}{4l_2^2}\right]x=0}$$ Hasil ini memakai tali tangensial tanpa selip dan mengabaikan kekakuan gravitasi tuas.`,
  takeaway: 'Lihat titik sambung tali. Gerak pusat bola dan titik puncak berbeda meski keduanya berada pada benda yang sama.',
};

export const uts1_2023_3: ProblemItem = {
  id: 'gmd-2023-uts1-3', slug: '2023-uts1-bandul-teredam', kind: 'problem', title: 'Bandul dengan pegas dan peredam',
  source: 'UTS 1 2023 · Soal 3', exam: { term: 'UTS 1', year: 2023, number: 3 }, difficulty: 'menengah', estimatedMinutes: 25,
  sourceDetails: { ...sourceFile('1p-kouVq9WnIZLlpGVMobvX0MZSI7eXbO', 'UTS 1 GMD 2023.pdf', [2], tex`3. [40%] Damped Vibration System
A pendulum with mass of $m$ is supported by a spring and a damper. The pendulum oscillates around its equilibrium position with small angle $\theta$.
a. [10%] Using free body diagram, derive the equation of motion.
b. [10%] Find natural frequency $\omega_n$, critical damping $c_c$ and damping ratio $\zeta$ in term of $m,k,c,l,a$ and $g$.
c. [10%] For $m=1$ kg, $c=2$ Ns/m, $k=24$ N/m, $l=1$ m, $a=0.5$ m and $g=10$ m/s², calculate the values of $\omega_n$, $\zeta$ and damped natural frequency $\omega_d$.
d. [5%] Calculate the value of the logarithmic decrement $\delta$.
e. [5%] If the pendulum is released from initial position with $\theta(0)=\Theta_0=5°$, without initial velocity, calculate the fourth amplitude of oscillation $\Theta_3$.`), references: [refs.viscous, refs.decrement] },
  statement: tex`Bandul bermassa titik $m$ berada pada jarak $l$ dari engsel. Pegas $k$ dan peredam $c$ terpasang pada jarak $a$. Turunkan model sudut kecil, cari parameter redaman, lalu hitung puncak keempat pada sisi yang sama setelah bandul dilepas dari $5^\circ$.`,
  given: [tex`$m=1\,\text{kg},\ l=1\,\text{m},\ a=0.5\,\text{m},\ k=24\,\text{N/m},\ c=2\,\text{N s/m}$.`, tex`$g=10\,\text{m/s}^2,\ \theta(0)=5^\circ,\ \dot\theta(0)=0$.`],
  asked: tex`(a) Persamaan gerak. (b) $\omega_n,c_c,\zeta$. (c) Nilai $\omega_n,\zeta,\omega_d$. (d) $\delta$. (e) $\Theta_3$.`,
  assumptions: ['Batang tidak bermassa; massa m menjadi massa titik pada ujung.', 'Sudut kecil, pegas linear, peredam viskos, dan simpangan dihitung dari posisi setimbang.'],
  sourceNotes: ['Puncak keempat berarti puncak pada sisi yang sama: Θ0, Θ1, Θ2, Θ3. Jika menghitung ekstrem yang berganti sisi, jarak antarekstrem hanya setengah periode.'],
  steps: [
    step('gmd23u1q3-s1', 'Gambar gaya dan momen terhadap engsel', tex`Saat $\theta>0$ ke kanan, titik pegas bergeser $a\theta$ dan bergerak dengan kecepatan $a\dot\theta$. Gaya pegas adalah $-ka\theta$; gaya redaman adalah $-ca\dot\theta$. Berat menghasilkan momen pemulih $-mgl\theta$.

Tambahkan gaya inersia tangensial $-ml\ddot\theta$ pada massa. Neraca momen D’Alembert terhadap engsel:

$$-ka^2\theta-ca^2\dot\theta-mgl\theta-ml^2\ddot\theta=0.$$

Jadi,

$$\boxed{ml^2\ddot\theta+ca^2\dot\theta+(ka^2+mgl)\theta=0}.$$

Gaya reaksi engsel tidak memberi momen terhadap engsel.`, 'Pilih titik momen di engsel agar gaya reaksi tidak masuk persamaan.', 'Faktor a muncul dua kali: sekali dari perpindahan, sekali dari lengan momen.'),
    step('gmd23u1q3-s2', 'Pisahkan redaman putar dan redaman linear', tex`Kenali tiga koefisien putar:

$$I=ml^2,\quad C=ca^2,\quad K=ka^2+mgl.$$

Parameter model putar adalah

$$\omega_n=\sqrt{\frac{K}{I}},\quad C_c=2\sqrt{IK},\quad \zeta=\frac{C}{C_c}.$$

Soal meminta konstanta kritis peredam **linear**. Karena $C_c=c_ca^2$,

$$\boxed{c_c=\frac{2\sqrt{ml^2(ka^2+mgl)}}{a^2}},\qquad \zeta=\frac{ca^2}{2\sqrt{ml^2(ka^2+mgl)}}.$$

$C_c$ bersatuan $\text{N m s/rad}$; $c_c$ bersatuan $\text{N s/m}$.`, 'Bandingkan redaman yang punya koordinat dan satuan sama.', 'Jangan menyebut 8 N m s/rad sebagai konstanta kritis linear c_c.'),
    step('gmd23u1q3-s3', 'Masukkan angka dengan lengan yang benar', tex`Kita dapat $I=1$, $C=2(0.5)^2=0.5$, dan $K=24(0.5)^2+1(10)(1)=16$ dalam satuan putar yang sesuai.

$$\omega_n=4\,\text{rad/s},\quad C_c=8\,\text{N m s/rad},\quad c_c=32\,\text{N s/m}.$$

$$\zeta=\frac{0.5}{8}=0.0625,\qquad \omega_d=4\sqrt{1-0.0625^2}=3.99218\,\text{rad/s}.$$

Pegas dan gravitasi sama-sama memulihkan bandul menuju posisi bawah. Jadi, suku kekakuannya dijumlahkan.`, 'Gravitasi memberi kekakuan tambahan untuk bandul yang tergantung di bawah engsel.'),
    step('gmd23u1q3-s4', 'Ukur penurunan satu siklus', tex`Puncak pada sisi yang sama terpisah satu periode teredam. Rasio dua puncak mengikuti **penurunan logaritmik**:

$$\delta=\ln\frac{\Theta_j}{\Theta_{j+1}}=\frac{2\pi\zeta}{\sqrt{1-\zeta^2}}=0.393468.$$

Setiap satu siklus, amplitudo dikali $e^{-\delta}\approx0.6747$. Nilai $\delta$ tidak memiliki satuan.`, 'Pilih puncak dengan fase yang sama agar satu siklus benar-benar terukur.', 'Puncak positif dan lembah negatif terpisah setengah siklus.'),
    step('gmd23u1q3-s5', 'Hitung puncak keempat', tex`Puncak awal adalah $\Theta_0=5^\circ$. Puncak keempat pada sisi sama adalah $\Theta_3$, sehingga ada tiga selang siklus:

$$\boxed{\Theta_3=\Theta_0e^{-3\delta}=5e^{-3(0.393468)}=1.53577^\circ}.$$

Kondisi kecepatan awal nol memberi respons

$$\theta(t)=\theta_0e^{-0.25t}\left[\cos(3.99218t)+\frac{0.25}{3.99218}\sin(3.99218t)\right].$$

Pada $t=3(2\pi/\omega_d)$, suku sinus nol. Respons ini memeriksa hasil puncak secara langsung.`, 'Hitung jumlah selang, bukan jumlah puncak.', 'Empat puncak dari indeks nol berarti tiga periode.'),
  ],
  finalAnswer: tex`$$\boxed{\begin{aligned}\omega_n&=4\,\text{rad/s},&\zeta&=0.0625,\\\omega_d&=3.99218\,\text{rad/s},&c_c&=32\,\text{N s/m},\\\delta&=0.393468,&\Theta_3&=1.53577^\circ.\end{aligned}}$$`,
  takeaway: 'Lengan pemasangan mengubah redaman linear menjadi redaman putar melalui kuadrat panjang.',
};

export const uts2_2023_1: ProblemItem = {
  id: 'gmd-2023-uts2-1', slug: '2023-uts2-bandul-paksa', kind: 'problem', title: 'Bandul paksa dan gaya ke dinding',
  source: 'UTS 2 2023 · Soal 1', exam: { term: 'UTS 2', year: 2023, number: 1 }, difficulty: 'lanjut', estimatedMinutes: 30,
  sourceDetails: { ...sourceFile('1qjQ_e4cS4mWUUSFYjOBpZouoaWcrDnM7', 'UTS 2 GMD 2023.pdf', [1], tex`1. [35%] A single DOF vibration system consists of a mass $m=0.1$ kg hanging on a rigid massless bar with length $L=0.5$ meter. The bar is suspended by a damper with damping constant $c=0.2$ Ns/meter located at $0.25L$ below the hinge point, and a spring with stiffness of $k=0.8$ N/meter located at $0.50L$ below the hinge point. The system is excited by an external force $f(t)=F_0\sin(\omega t)$ working at a point at which the damper is attached. Assume that $\theta(t)<0.1$ rad, thus $\sin\theta\approx\theta$.
a. [5%] Draw the free body diagram of the system.
b. [10%] Derive the equation of motion of the system.
c. [10%] Find steady-state solution of the equation, i.e. $\theta(t)$.
d. [5%] Please find resonance frequency $\omega_{res}$, which is the excitation frequency which causes maximum amplitude of vibration.
e. [5%] If the value of $F_0=10$ N and $\omega=10$ rad/s, calculate the amplitude of resultant force acting on the wall, $F_T$, which is the amplitude of resultant force transmitted through the damper and the spring.`), references: [refs.harmonic] },
  statement: tex`Massa $0.1\,\text{kg}$ menggantung pada batang tak bermassa sepanjang $0.5\,\text{m}$. Peredam $c=0.2\,\text{N s/m}$ dan gaya harmonik bekerja pada $L/4$; pegas $k=0.8\,\text{N/m}$ bekerja pada $L/2$. Cari respons tunak, frekuensi puncak amplitudo, dan gaya gabungan pegas serta peredam ke dinding.`,
  given: [tex`$m=0.1\,\text{kg},\ L=0.5\,\text{m},\ c=0.2\,\text{N s/m},\ k=0.8\,\text{N/m}$.`, tex`Untuk bagian (e): $F_0=10\,\text{N},\ \omega=10\,\text{rad/s}$.`, tex`Batas sumber: $|\theta|<0.1\,\text{rad}$. Nilai numerik memakai $g=9.81\,\text{m/s}^2$.`],
  asked: tex`(a) FBD. (b) Persamaan gerak. (c) Respons tunak. (d) $\omega_{\mathrm{res}}$. (e) Amplitudo $F_T$.`,
  assumptions: ['Batang kaku tak bermassa, sudut kecil, redaman viskos.', 'Gaya ke dinding pada bagian (e) hanya menjumlah gaya pegas dan peredam, sesuai teks soal; gaya reaksi engsel tidak termasuk.'],
  sourceNotes: ['Sumber tidak menetapkan g. Angka memakai 9.81 m/s² dan menampilkan pengaruh pilihan g=10.', 'Data gaya bagian (e) menghasilkan sudut linear sekitar 0.638 rad, melebihi batas 0.1 rad. Hasil angka merupakan hasil formal model linear, bukan prediksi yang memenuhi seluruh asumsi.'],
  steps: [
    step('gmd23u2q1-s1', 'Susun momen setiap gaya', tex`Ambil sudut ke kanan positif. Pegas bergeser $(L/2)\theta$; peredam bergerak dengan kecepatan $(L/4)\dot\theta$. Gambar gaya pegas dan redaman ke kiri, berat ke bawah, reaksi engsel, serta gaya inersia tangensial $-mL\ddot\theta$.

Neraca momen bertanda nol:

$$F_0\frac L4\sin\omega t-c\left(\frac L4\right)^2\dot\theta-k\left(\frac L2\right)^2\theta-mgL\theta-mL^2\ddot\theta=0.$$

Definisikan $I=mL^2$, $C=cL^2/16$, $K=kL^2/4+mgL$, dan $M_0=F_0L/4$.`, 'Gaya dan momen adalah besaran berbeda; setiap gaya perlu lengan momennya.'),
    step('gmd23u2q1-s2', 'Kenali model putar', tex`Persamaannya menjadi

$$I\ddot\theta+C\dot\theta+K\theta=M_0\sin\omega t.$$

Dengan $g=9.81\,\text{m/s}^2$:

$$I=0.025\,\text{kg m}^2,\quad C=0.003125\,\text{N m s/rad},\quad K=0.5405\,\text{N m/rad}.$$

$$\omega_n=\sqrt{K/I}=4.64973\,\text{rad/s},\qquad\zeta=\frac{C}{2\sqrt{IK}}=0.0134416.$$

Suku gravitasi $mgL=0.4905$ lebih besar daripada suku pegas $0.05$. Menghilangkan gravitasi akan mengubah hasil dengan besar.`, 'Gunakan tiga koefisien putar untuk memasukkan geometri secara konsisten.'),
    step('gmd23u2q1-s3', 'Cari respons tunak dan fase', tex`Respons tunak punya frekuensi sama dengan gaya, tetapi amplitudo dan fasenya berbeda:

$$\boxed{\theta_{\mathrm{ss}}(t)=\Theta\sin(\omega t-\phi)}.$$

$$\Theta=\frac{M_0}{\sqrt{(K-I\omega^2)^2+(C\omega)^2}},\qquad \phi=\operatorname{atan2}(C\omega,K-I\omega^2).$$

Fungsi $\operatorname{atan2}$ menjaga fase pada kuadran yang benar. Respons lengkap juga memuat gerak transien, tetapi bagian (c) hanya meminta keadaan tunak.`, 'Pakai bentuk harmonik karena model linear menerima gaya sinus tunggal.', 'Arctan biasa bisa memberi fase negatif yang salah saat frekuensi gaya melampaui frekuensi alami.'),
    step('gmd23u2q1-s4', 'Cari frekuensi puncak amplitudo', tex`Untuk amplitudo gaya $F_0$ yang tetap, maksimalkan $\Theta$ dengan meminimalkan penyebutnya. Turunkan $(K-I\omega^2)^2+C^2\omega^2$ terhadap $\omega$.

$$-4I\omega(K-I\omega^2)+2C^2\omega=0.$$

Akar positif memberi

$$\boxed{\omega_{\mathrm{res}}=\sqrt{\frac KI-\frac{C^2}{2I^2}}=\omega_n\sqrt{1-2\zeta^2}=4.64889\,\text{rad/s}}.$$

Puncak pada frekuensi positif ada jika $\zeta<1/\sqrt2$, dan syarat itu terpenuhi.`, 'Frekuensi puncak amplitudo bukan persis frekuensi alami ketika redaman ada.'),
    step('gmd23u2q1-s5', 'Jumlahkan gaya dinding sebagai fasor', tex`Pada bagian (e), $M_0=10(0.5/4)=1.25\,\text{N m}$, sehingga

$$\Theta=\frac{1.25}{\sqrt{(0.5405-0.025\cdot10^2)^2+(0.003125\cdot10)^2}}=0.637837\,\text{rad}.$$

Amplitudo gaya pegas adalah $k(L/2)\Theta$; amplitudo gaya peredam adalah $c(L/4)\omega\Theta$. Keduanya berbeda fase $90^\circ$:

$$\boxed{F_T=\Theta\sqrt{\left(k\frac L2\right)^2+\left(c\omega\frac L4\right)^2}=0.204207\,\text{N}}.$$

Kita menjumlah gaya, bukan momen. Lengan $L/2$ dan $L/4$ dalam rumus ini hanya berasal dari perpindahan titik sambung.`, 'Gaya pegas mengikuti posisi, sedangkan gaya redaman mengikuti kecepatan.', 'Jangan menjumlah amplitudo kedua gaya secara biasa; puncaknya tidak terjadi bersama.'),
    step('gmd23u2q1-s6', 'Periksa batas sudut sumber', tex`Sudut hasil model adalah $0.637837\,\text{rad}\approx36.55^\circ$, sedangkan soal mensyaratkan kurang dari $0.1\,\text{rad}$. Jadi, angka bagian (e) **tidak memenuhi asumsi sudut kecil**.

Pada frekuensi yang sama, model linear memenuhi batas jika amplitudo gaya kurang dari sekitar

$$F_{0,\max}=10\frac{0.1}{0.637837}\approx1.56780\,\text{N}.$$

Jika memakai $g=10\,\text{m/s}^2$, hasil formal menjadi $\Theta=0.640943\,\text{rad}$ dan $F_T=0.205202\,\text{N}$; masalah batas model tetap ada.`, 'Hasil hitungan harus diperiksa terhadap asumsi awal, bukan hanya satuan.'),
  ],
  finalAnswer: tex`$$\boxed{\omega_{\mathrm{res}}=4.64889\,\text{rad/s},\qquad F_T=0.204207\,\text{N}}$$ Angka memakai $g=9.81\,\text{m/s}^2$. Hasil bagian (e) hanya formal: $\Theta=0.637837\,\text{rad}$ melampaui batas sudut sumber.`,
  takeaway: 'Geometri mengubah koefisien momen; pemeriksaan sudut menentukan apakah angka model masih bisa dipercaya.',
};

export const uts2_2023_2: ProblemItem = {
  id: 'gmd-2023-uts2-2', slug: '2023-uts2-silinder-massa', kind: 'problem', title: 'Silinder putar yang terhubung ke massa geser',
  source: 'UTS 2 2023 · Soal 2', exam: { term: 'UTS 2', year: 2023, number: 2 }, difficulty: 'menengah', estimatedMinutes: 25,
  sourceDetails: { ...sourceFile('1qjQ_e4cS4mWUUSFYjOBpZouoaWcrDnM7', 'UTS 2 GMD 2023.pdf', [1, 2], tex`2. [35%] A two DOF vibration system is depicted in Figure 2. It consists of a sliding mass $m$ and a rotating cylinder with mass moment of inertia $J_G=mR^2$. There are two linear springs with stiffness of $k$ and $2k$. Other than that, there is a torsional spring with stiffness of $k_T=kR^2$. It supports the cylinder.
a. [5%] Draw free body diagram of the system.
b. [10%] Derive the equation of motion in form of matrix.
c. [10%] Find natural frequencies of the system.
d. [10%] Find mode shapes of the system, i.e. $X/\Theta$.`), references: [refs.modes] },
  statement: tex`Massa geser $m$ bergerak ke kanan dengan koordinat $x$. Silinder berpusat tetap berputar searah jarum jam dengan sudut $\theta$ dan inersia $J_G=mR^2$. Pegas $2k$ menghubungkan titik atas silinder dengan massa; pegas $k$ menghubungkan massa dengan dinding kanan. Pegas torsi $k_T=kR^2$ menahan silinder. Cari matriks gerak, frekuensi alami, dan rasio ragam $X/\Theta$.`,
  given: [tex`$J_G=mR^2,\quad k_T=kR^2$.`, tex`Pegas penghubung $2k$; pegas massa ke dinding $k$.`],
  asked: '(a) FBD tiap benda. (b) Matriks gerak. (c) Dua frekuensi alami. (d) Rasio gerak massa dan sudut tiap ragam.',
  assumptions: ['Getaran kecil; tidak ada redaman; pusat silinder tetap.', 'Sudut positif mengikuti gambar: titik atas silinder bergerak ke kanan saat sudut positif.'],
  steps: [
    step('gmd23u2q2-s1', 'Tulis perubahan panjang penghubung', tex`Ujung pegas pada silinder bergeser $R\theta$ ke kanan. Ujung pada massa bergeser $x$. Jadi, pertambahan panjang pegas penghubung adalah

$$e=x-R\theta.$$

Pada massa, pegas penghubung memberi gaya $-2ke$ dan pegas dinding memberi $-kx$. Pada silinder, pegas penghubung memberi momen $+2keR$; pegas torsi memberi $-k_T\theta$.`, 'Pegas penghubung merasakan beda gerak kedua ujungnya.', 'Memakai x saja sebagai regangan pegas penghubung akan menghilangkan kopling.', decision('Jika x=Rθ, apa yang terjadi pada pegas penghubung?', 'Panjang pegas tidak berubah.', 'Pegas meregang sebesar x.', 'Kedua ujung pegas bergeser sama besar ke arah yang sama.')),
    step('gmd23u2q2-s2', 'Tambahkan inersia dan bentuk matriks', tex`Tambahkan gaya inersia $-m\ddot x$ pada massa dan kopel $-J_G\ddot\theta$ pada silinder. Neraca D’Alembert:

$$-kx-2k(x-R\theta)-m\ddot x=0,$$
$$2k(x-R\theta)R-kR^2\theta-mR^2\ddot\theta=0.$$

Maka,

$$\boxed{\begin{bmatrix}m&0\\0&mR^2\end{bmatrix}\begin{bmatrix}\ddot x\\\ddot\theta\end{bmatrix}+\begin{bmatrix}3k&-2kR\\-2kR&3kR^2\end{bmatrix}\begin{bmatrix}x\\\theta\end{bmatrix}=\mathbf0}.$$

Matriks kekakuan simetris, sesuai pegas konservatif dan koordinat yang konsisten.`, 'Neraca pada masing-masing benda menjaga tanda gaya penghubung.'),
    step('gmd23u2q2-s3', 'Cari frekuensi dari determinan', tex`Ambil $[x,\theta]^T=[X,\Theta]^T\sin\omega t$. Solusi bukan nol memerlukan

$$\det(\mathbf K-\omega^2\mathbf M)=0.$$

Setelah mengeluarkan faktor $R^2$:

$$R^2\big[(3k-m\omega^2)^2-4k^2\big]=0.$$

Dua akar memberi $3k-m\omega^2=\pm2k$, sehingga

$$\boxed{\omega_{n1}=\sqrt{\frac{k}{m}},\qquad\omega_{n2}=\sqrt{\frac{5k}{m}}}.$$

Nilai $R$ hilang dari frekuensi karena inersia dan kekakuan torsi sama-sama memuat $R^2$.`, 'Frekuensi alami membuat persamaan amplitudo memiliki solusi tak nol.'),
    step('gmd23u2q2-s4', 'Temukan rasio ragam dan cek fisiknya', tex`Baris pertama memberi $(3k-m\omega^2)X-2kR\Theta=0$.

Untuk ragam pertama, $m\omega^2=k$:

$$\boxed{\frac X\Theta=R},\qquad x=R\theta.$$

Pegas penghubung tidak berubah panjang. Untuk ragam kedua, $m\omega^2=5k$:

$$\boxed{\frac X\Theta=-R},\qquad x=-R\theta.$$

Massa dan titik atas silinder bergerak berlawanan; pegas penghubung meregang lebih besar. Inilah sebab frekuensi kedua lebih tinggi.

Rasio $X/\Theta$ punya satuan panjang per radian. Dalam koordinat $[x,R\theta]$, vektor ragam sebanding dengan $[1,1]$ dan $[1,-1]$.`, 'Masukkan setiap frekuensi kembali ke matriks untuk memperoleh arah relatif gerak.'),
  ],
  finalAnswer: tex`$$\boxed{\omega_{n1}=\sqrt{k/m},\quad (X/\Theta)_1=R;\qquad \omega_{n2}=\sqrt{5k/m},\quad (X/\Theta)_2=-R}$$`,
  takeaway: 'Ragam menjelaskan gerak relatif. Besarnya vektor ragam bebas, tetapi rasio komponen dan satuannya harus konsisten.',
};

export const uts2_2023_3: ProblemItem = {
  id: 'gmd-2023-uts2-3', slug: '2023-uts2-isolasi-sensor-ragam', kind: 'problem', title: 'Isolasi, sensor, dan pilihan koordinat',
  source: 'UTS 2 2023 · Soal 3', exam: { term: 'UTS 2', year: 2023, number: 3 }, difficulty: 'menengah', estimatedMinutes: 22,
  sourceDetails: { ...sourceFile('1qjQ_e4cS4mWUUSFYjOBpZouoaWcrDnM7', 'UTS 2 GMD 2023.pdf', [2], tex`3. [30%] Theoretical Questions
a. [10%] In a dynamic vibration isolation of a machine, how do we minimize transmissibility? What is the meaning of transmissibility?
b. [10%] Explain the difference between an accelerometer and seismometer in term of frequency range design. Please distinguish the designs clearly.
c. [10%] A two-DOF vibration system is analyzed based on two coordinates systems, which are $x_1$ and $x_2$. It yields natural frequency $f_{n1}=1$ Hz with mode shape $(x_1/x_2)_1=0.5$ and another natural frequency $f_{n2}=5$ Hz with mode shape $(x_1/x_2)_2=-1$. Are the natural frequencies and mode shapes the same if the system is analyzed using different coordinates systems $x_3$ and $x_4$? Elaborate your answer.`), references: [refs.harmonic, refs.modes] },
  statement: tex`Kerjakan tiga pertanyaan konsep.

- **(a)** Jelaskan arti dan cara menurunkan transmisibilitas mesin.
- **(b)** Bandingkan rentang kerja akselerometer dan seismometer.
- **(c)** Jelaskan apa yang berubah saat sistem dua derajat kebebasan memakai koordinat baru.

Frekuensi sumber adalah $1$ dan $5\,\text{Hz}$, dengan rasio ragam $0.5$ dan $-1$.`,
  given: [tex`$f_{n1}=1\,\text{Hz},\ (X_1/X_2)_1=0.5$.`, tex`$f_{n2}=5\,\text{Hz},\ (X_1/X_2)_2=-1$.`],
  asked: 'Hubungkan rancangan isolator, rentang sensor, dan makna fisik ragam dengan modelnya.',
  assumptions: ['Model isolator dan sensor satu derajat kebebasan, linear, dengan redaman viskos.', 'Perubahan koordinat pada bagian (c) tetap, linear, dan dapat dibalik. Tidak ada derajat kebebasan yang dibuang.'],
  steps: [
    step('gmd23u2q3-s1', 'Definisikan besaran yang diteruskan', tex`**Transmisibilitas** membandingkan amplitudo yang diteruskan dengan amplitudo masukan. Untuk gaya mesin, $T_F=F_T/F_0$; untuk gerak alas, $T_X=X/Y$.

Pada model massa, pegas, dan peredam yang sama:

$$T_F=T_X=\frac{\sqrt{1+(2\zeta r)^2}}{\sqrt{(1-r^2)^2+(2\zeta r)^2}},\qquad r=\frac\omega{\omega_n}.$$

Persamaan bentuknya sama, tetapi pembilang fisiknya berbeda. Sebutkan dulu apakah kamu membandingkan gaya atau simpangan.`, 'Rasio tanpa satuan baru bermakna jika besaran masukan dan keluarannya jelas.'),
    step('gmd23u2q3-s2', 'Pilih wilayah isolasi', tex`Syarat amplitudo yang diteruskan lebih kecil dari masukan adalah $T<1$. Kuadratkan kedua sisi dan sederhanakan:

$$1+(2\zeta r)^2<(1-r^2)^2+(2\zeta r)^2\quad\Rightarrow\quad r>\sqrt2.$$

Untuk frekuensi kerja tertentu, turunkan $\omega_n=\sqrt{k/m}$ dengan pegas yang lebih lunak atau massa yang lebih besar. Pada wilayah isolasi, redaman yang lebih kecil memberi transmisibilitas lebih rendah.

Namun, mesin melewati resonansi ketika mulai atau berhenti. Redaman membantu membatasi puncak itu. Pilih redaman dengan mempertimbangkan fase operasi, defleksi statis, dan ruang gerak yang tersedia.`, 'Menambah redaman membantu di dekat resonansi, tetapi tidak selalu membantu pada frekuensi kerja tinggi.'),
    step('gmd23u2q3-s3', 'Bedakan rentang dua sensor', tex`Misalkan $y$ gerak rumah sensor dan $z=x-y$ gerak relatif massa sensor. Persamaannya

$$m\ddot z+c\dot z+kz=-m\ddot y.$$

**Akselerometer** memakai frekuensi kerja jauh di bawah frekuensi alaminya, $r\ll1$. Suku pegas dominan, sehingga $z\approx-\ddot y/\omega_n^2$. Gerak relatif mewakili percepatan. Rancang $\omega_n$ tinggi dibanding rentang ukur.

**Seismometer perpindahan** memakai frekuensi kerja jauh di atas frekuensi alaminya, $r\gg1$. Massa hampir diam secara absolut, sehingga $z\approx-y$. Rancang $\omega_n$ rendah dibanding rentang ukur.

Keduanya memerlukan kalibrasi dan rentang jauh dari resonansi; redaman menjaga respons dekat batas rentang.`, 'Sensor yang sama secara bentuk dapat mengukur besaran berbeda melalui pemilihan rentang frekuensi.'),
    step('gmd23u2q3-s4', 'Pisahkan frekuensi fisik dan angka koordinat', tex`Misalkan koordinat lama $\mathbf x=\mathbf A\mathbf q$, dengan $\mathbf A$ tetap dan dapat dibalik. Matriks baru menjadi

$$\mathbf M_q=\mathbf A^T\mathbf M\mathbf A,\qquad\mathbf K_q=\mathbf A^T\mathbf K\mathbf A.$$

Determinannya berubah dengan faktor $\det(\mathbf A)^2$, sehingga akar frekuensinya tetap. Jadi, frekuensi masih $1$ dan $5\,\text{Hz}$.

Vektor ragam berubah menurut $\boldsymbol\phi_q=\mathbf A^{-1}\boldsymbol\phi_x$. Pola gerak fisik tetap, tetapi rasio angka komponen umumnya berubah.`, 'Koordinat mengubah cara menulis gerak, bukan sifat fisik sistem.'),
    step('gmd23u2q3-s5', 'Beri contoh perubahan rasio', tex`Ambil koordinat baru $x_3=x_1+x_2$ dan $x_4=x_2$. Rasio baru adalah

$$\frac{X_3}{X_4}=\frac{X_1+X_2}{X_2}=\frac{X_1}{X_2}+1.$$

Maka, rasio ragam pertama berubah dari $0.5$ menjadi $1.5$; rasio kedua berubah dari $-1$ menjadi $0$. Frekuensinya tetap $1$ dan $5\,\text{Hz}$.

Tanpa definisi koordinat baru, kita tidak dapat memberi rasio $X_3/X_4$ yang unik.`, 'Contoh transformasi memperlihatkan mengapa rasio angka tidak harus tetap.'),
  ],
  finalAnswer: tex`Isolasi terjadi pada $r>\sqrt2$. Akselerometer bekerja pada $r\ll1$; seismometer perpindahan pada $r\gg1$. Pergantian koordinat yang sah mempertahankan frekuensi $1$ dan $5\,\text{Hz}$ serta pola gerak fisik, tetapi mengubah angka komponen ragam.`,
  takeaway: 'Besaran fisik dan angka yang mewakilinya perlu dibedakan: koordinat, fase, dan rasio masukan menentukan arti jawaban.',
};

export const examProblems2023: Record<string, ProblemItem[]> = {
  'gmd-basics': [uts1_2023_1], 'gmd-energy': [uts1_2023_2], 'gmd-viscous': [uts1_2023_3],
  'gmd-harmonic': [uts2_2023_1], 'gmd-two-dof': [uts2_2023_2], 'gmd-isolation': [uts2_2023_3],
};

uts1_2023_1.simulation = mechanicsSpec('gmd23u1q1-response', 'damped');
uts1_2023_2.simulation = mechanicsSpec('gmd23u1q2-mechanics', '2023-uts1-q2');
uts1_2023_3.simulation = mechanicsSpec('gmd23u1q3-mechanics', '2023-uts1-q3');
uts2_2023_1.simulation = mechanicsSpec('gmd23u2q1-mechanics', '2023-uts2-q1');
uts2_2023_2.simulation = mechanicsSpec('gmd23u2q2-mechanics', '2023-uts2-q2');
uts2_2023_3.simulations = [mechanicsSpec('gmd23u2q3-isolation', 'base'), mechanicsSpec('gmd23u2q3-sensor', 'measurement')];
