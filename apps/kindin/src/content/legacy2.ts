import type { ProblemItem, FormulaSource } from '@tutor/core';
const R=String.raw;
const paper='https://drive.google.com/file/d/1ndE20Qa0q4EqqTomArBn-4kswEca06Bo/view';
const kinematics:FormulaSource={label:'04 · Rigid-body kinematics',url:'https://drive.google.com/file/d/1pc8_ITkJil6TLrnQcffwUWD6SH1FBtKv/view'};
const newton:FormulaSource={label:'09a · Force and acceleration',url:'https://drive.google.com/file/d/1jA25Q6J-RnuQaTizSktigmhlRahLF-cU/view',pages:[2,3,4]};
const id='ms2111-2023-uts2-q2';
function make(en:boolean):ProblemItem{
 const t=(a:string,b:string)=>en?b:a;
 return {id,slug:id,kind:'problem',analysisFormat:'mechanics',difficulty:'lanjut',estimatedMinutes:20,
 title:t('Tambahan MS2111: gaya pin dan torsi engkol–torak','MS2111 supplement: pin forces and slider-crank torque'),
 source:'MS2111 · UTS 2 · 2023 · No. 2',exam:{term:'Adaptasi UTS 2 · MS2111',year:2023,number:2},
 sourceDetails:{
  url:paper, file:'MS2111 · UTS 2 · 30 November 2023', pages:[1],
  originalLanguage:'id', originalStatus:'verified',figureAvailability:'missing', originalFormat:'markdown',
  original:R`2. [30%] Gambar 2 menunjukkan sebuah mekanisme batang-torak. Engkol 2 berputar searah jarum jam dengan kecepatan konstan 200 rad/s. Massa batang 2 dapat diabaikan, massa batang-penghubung, $m_3$ = 1,2 kg, dan massa torak, $m_4$ = 0,8 kg. Momen inersia massa batang 3, $I_{g3}$ = 0,00075 kg.m². Panjang engkol, $AB$ = 37,5 mm, Panjang batang-penghubung, $BC$ = 100 mm, dan jarak $BG_3$ = 50 mm. Pusat massa torak 4, $G_4$, berimpi dengan titik $C$. Untuk posisi seperti ditunjukkan apda Gambar 2, tentukanlah:

a. Percepatan linear batang 4, $A_4$, dan percepatan pusat massa batang 3, $A_{G3}$,

b. Percepatan sudut batang 3, $\omega_3$

c. Gaya dan Torsi inersia batang penghubung 3,

d. Gaya pada pin $B$ dan $C$, dan

e. Torsi yang dibutuhkan untuk menggerakkan mekanisme pada posisi ini.

*[30%] Figure 2 shows a slider-crank mechanism. Link 2 rotates clockwise at a constant speed of 200 rad/s. The mass of link 2 is negligible, link 3 is, $m_3$ = 1.2 kg, and link 4, $m_4$ = 0.8 kg. The mass moment of inertia of link 3, $I_{g3}$ = 0.00075 kg.m². The length of the crank, $AB$ = 37.5 mm, coupler $BC$ = 100 mm, and $BG_3$ = 50 mm, and $G_4$ is located at $C$. For the position shown in the Figure, determine the following:*

*a. The linear accelerations of link 4, $A_4$, and the center of gravity of link 3, $A_{G3}$,*

*b. The angular acceleration of link 3, $\omega_3$,*

*c. The inertial force and torque of the coupler link 3,*

*d. The pin forces at $B$ and $C$, and*

*e. The torque to drive the mechanism in this position*`,
 },
 statement:t('Engkol AB berputar searah jarum jam dengan laju tetap. Cari gerak torak dan pusat batang, percepatan sudut batang, gaya dan kopel inersia, gaya di kedua pin, serta torsi penggerak.','Crank AB rotates clockwise at constant speed. Find the piston and rod-centre motion, rod angular acceleration, inertia force and couple, both pin forces, and drive torque.'),
 given:[R`$r=AB=37.5\,\mathrm{mm},\;l=BC=100\,\mathrm{mm},\;BG_3=l/2$`,R`$\dot\theta=-200\,\mathrm{rad/s},\;m_3=1.2\,\mathrm{kg},\;m_4=0.8\,\mathrm{kg},\;I_{G_3}=0.00075\,\mathrm{kg\,m^2}$`],
 asked:t('Nyatakan semua hasil sebagai fungsi sudut engkol, tanpa menebak posisi pada naskah.','Express all results as functions of crank angle without guessing the missing pose.'),
 sourceNotes:[t(R`Gambar 2 tidak ada pada pindai. Pembahasan tambahan ini memakai model torak segaris cabang kanan; bukan kunci angka posisi resmi. Notasi $\omega$ di subsoal (b) tidak konsisten dengan “percepatan sudut”, sehingga solusi memuat $\omega$ dan $\alpha$.`,R`Figure 2 is missing from the scan. This supplement assumes an in-line, right-hand slider and is not the numerical answer to the missing pose. Part (b) labels angular acceleration with $\omega$; both $\omega$ and $\alpha$ are supplied here.`)],
 assumptions:[t('Model tambahan di bidang vertikal: rel horizontal melalui A, ke kanan dan atas positif, sudut positif berlawanan jarum jam; rel licin, hanya gravitasi dan torsi luar yang membebani mekanisme.','Supplemental vertical-plane model: slider on a horizontal guide through A, axes right and up, angles counterclockwise; frictionless guide, no external load other than gravity and the drive torque.')],
 simulation:{id:id+'-fbd',type:'kindin-legacy2-fbd',title:t('Diagram benda bebas','Free-body diagram'),playback:false,params:[]},
 steps:[
 {id:id+'-1',title:t('Tutup geometri sebelum mencari gaya','Close the geometry before solving forces'),formulaSources:[kinematics],content:t('Gunakan posisi $B$ dari engkol dan posisi $C$ pada cabang di kanan $B$. $d$ adalah proyeksi horizontal batang, bukan panjang penuh.','Use crank geometry for $B$ and the root that puts $C$ to its right. $d$ is the horizontal projection, not the full rod length.')+'\n\n'+R`$$\begin{aligned}x_B&=r\cos\theta,\quad y_B=r\sin\theta,\\d&=\sqrt{l^2-y_B^2},\quad x_C=x_B+d,\\\beta&=-\arcsin(y_B/l).\end{aligned}$$`},
 {id:id+'-2',title:t('Turunkan posisi untuk memperoleh percepatan','Differentiate position to obtain accelerations'),formulaSources:[kinematics],content:t(R`Karena laju engkol konstan, turunan waktu kedua sama dengan turunan sudut kedua dikalikan kuadrat laju. Pusat batang adalah rata-rata posisi kedua pin. Aksen menunjukkan turunan terhadap $\theta$.`,R`Because crank speed is constant, second time derivatives equal second angle derivatives times squared crank speed. The rod centre is the mean of the pin positions. Primes denote differentiation with respect to $\theta$.`)+'\n\n'+R`$$\begin{aligned}d''&=(y_B^2-(y_B')^2)/d-y_B^2(y_B')^2/d^3,\\\mathbf a_4&=\dot\theta^2(-x_B+d'',0),\\\mathbf a_B&=-\dot\theta^2(x_B,y_B),\\\mathbf a_G&=(\mathbf a_B+\mathbf a_4)/2,\\\omega_3&=-\dot\theta y_B'/d,\qquad \alpha_3=\dot\theta^2(y_B/d-y_B(y_B')^2/d^3).\end{aligned}$$`},
 {id:id+'-3',title:t('Isolasi torak dan batang penghubung','Isolate the slider and connecting rod'),formulaSources:[newton],content:t('B dan C berikut adalah gaya pin pada batang. Torak menerima gaya C dengan tanda terbalik. Tuliskan berat dan normal rel pada FBD torak; keduanya tidak masuk neraca horizontal. Pada batang, berat bekerja di G. Gaya dan kopel inersia hanya dipakai bila neraca ditulis sebagai bentuk D’Alembert; jangan masukkan lagi ke neraca Newton ini.','B and C now denote pin forces on the rod. The slider receives the opposite of C. Weight and guide normal appear in its free-body diagram but not its horizontal balance. Rod weight acts at G. Inertia force and couple belong to the equivalent D’Alembert balance; do not also add them to the Newton equations.')+'\n\n'+R`$$\begin{aligned}C_x&=-m_4 a_{4x},\\\mathbf H&=m_3(\mathbf a_G+g\,\hat{\mathbf y}),\\\mathbf B&=\mathbf H-\mathbf C,\\C_y&=\big[2I_G\alpha_3+dH_y+y_BH_x-2y_BC_x\big]/(2d),\\\mathbf F_{\rm in}&=-m_3\mathbf a_G,\\M_{\rm in}&=-I_G\alpha_3.\end{aligned}$$`},
 {id:id+'-4',title:t('Ambil momen engkol tentang A','Take crank moments about A'),formulaSources:[newton],content:t(R`Gaya batang pada engkol adalah $-\mathbf B$. Engkol tanpa massa tidak memiliki suku inersia, dan reaksi A tidak bermomen terhadap A. Torsi negatif berarti motor bekerja searah jarum jam.`,R`The rod applies $-\mathbf B$ to the crank. A massless crank contributes no inertia and the reaction at A has zero moment about A. Negative drive torque means clockwise.`)+'\n\n'+R`$$T_2=x_BB_y-y_BB_x.$$`},
 ],
 finalAnswer:t(R`Langkah 2 memberi $\mathbf a_4$, $\mathbf a_G$, $\omega_3$, dan $\alpha_3$. Langkah 3 memberi gaya pin dan inersia, lalu langkah 4 memberi torsi $T_2$. Semua hasil bergantung pada $\theta$. Tanpa Gambar 2, posisi pada naskah tidak dapat ditentukan.`,R`Step 2 gives $\mathbf a_4$, $\mathbf a_G$, $\omega_3$, and $\alpha_3$. Step 3 gives pin and inertia loads, then step 4 gives the torque $T_2$. Every result depends on $\theta$. Without Figure 2, the original pose cannot be determined.`),
 takeaway:t('Urutkan geometri, percepatan, FBD, lalu torsi.','Work in the order geometry, accelerations, free-body diagrams, then torque.')
 };
}
export const legacy2Id=[make(false)];
export const legacy2En=[make(true)];
