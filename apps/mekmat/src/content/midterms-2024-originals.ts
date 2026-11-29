import type { ProblemItem } from '@tutor/core';

const R = String.raw;
type ExamOriginal = { original: string; originalLanguage: 'id'; figures: NonNullable<ProblemItem['examFigures']> };

/** The two UTS1 and two UTS2 photo files are separate Drive documents. */
export const midterms2024Originals: Partial<Record<string, ExamOriginal>> = {
  'mm-uts1-2024-1': { original: R`1\. [40%] Struktur rangka yang terhubung dengan engsel seperti yang ditunjukkan pada Gambar menahan beban $P_1=5\,\mathrm{kN}$ dan $P_2=10\,\mathrm{kN}$. Tentukan, untuk sudut $\alpha=0^\circ$:

a) Tegangan normal pada batang $CE$ dengan luas penampang uniform sebesar $15\times10^{-5}\,\mathrm{m^2}$.

b) Tegangan geser pada pin berdiameter 10 mm di $D$ dan $E$ jika keduanya berada dalam keadaan *double shear*.

*[40%] The pin-connected frame shown in Figure supports the loads $P_1=5\,\mathrm{kN}$ and $P_2=10\,\mathrm{kN}$. Determine, for an angle of $\alpha=0^\circ$:*

*a) The normal stress in the bar $CE$ of uniform cross-sectional area $15\times10^{-5}\,\mathrm{m^2}$.*

*b) The shearing stress in the 10-mm-diameter pins at $D$ and $E$ if both are in double shear.*`, originalLanguage: 'id', figures: [{src: '/exam-figures/mm-uts1-2024-1.svg', alt: "Rangka bersendi B, rol terhadap dinding kanan di A, dan batang diagonal CE. Angka dimensi: A–C 2 m, C setinggi 6 m di atas dasar, B–D 2 m, D–E 6 m. P₁ mendorong C ke kanan; P₂ mengarah serong ke bawah di E.", page: 1}] },
  'mm-uts1-2024-2': { original: R`2\. [30%] Sebuah pipa paduan aluminium dengan diameter dalam $d$ dan diameter luar $D$ diisi dengan beton dan beban tekan $P$ diberikan pada tutup kaku seperti yang diilustrasikan dalam Gambar. Berapa maksimum beban yang diizinkan $P_{\mathrm{allow}}$?

Diketahui: $d=300\,\mathrm{mm}$, $D=340\,\mathrm{mm}$, $E_a=70\,\mathrm{MPa}$, $E_c=15\,\mathrm{GPa}$, $(\sigma_a)_{\mathrm{allow}}=90\,\mathrm{MPa}$, $(\sigma_c)_{\mathrm{allow}}=20\,\mathrm{MPa}$.

*[30%] An aluminum alloy pipe of inner diameter $d$ and outer diameter $D$ is filled with concrete and a compressive load $P$ is applied to the rigid cap as illustrated in Figure. What is the maximum allowable load $P_{\mathrm{allow}}$?*

*Given: $d=300\,\mathrm{mm}$, $D=340\,\mathrm{mm}$, $E_a=70\,\mathrm{MPa}$, $E_c=15\,\mathrm{GPa}$, $(\sigma_a)_{\mathrm{allow}}=90\,\mathrm{MPa}$, $(\sigma_c)_{\mathrm{allow}}=20\,\mathrm{MPa}$*

*Note:*

*$E_a$ is the young modulus of aluminum*

*$E_c$ is the young modulus of concrete*

*$(\sigma_a)_{\mathrm{allow}}$ is the allowable stress of aluminum*

*$(\sigma_c)_{\mathrm{allow}}$ is the allowable stress of concrete*`, originalLanguage: 'id', figures: [{src: '/exam-figures/mm-uts1-2024-2.svg', alt: "Beban P menekan tutup kaku. Beton mengisi pipa aluminium; d menandai diameter dalam dan D diameter luar.", page: 1}] },
  'mm-uts1-2024-3': { original: R`3\. [30%] Sebuah poros tubular dengan diameter luar $d=50$ mm dan diameter dalam $d_i=40$ mm menggerakkan turbin angin yang menghasilkan daya sebesar 7 kW. (Asumsikan efisiensi turbin 100%.) Jika tegangan geser yang diizinkan pada poros baja adalah $\tau_{\mathrm{allow}}=50$ MPa, berapa kecepatan maksimum $\omega_{\max}$ di mana bilah-bilah turbin diizinkan untuk berputar? (Abaikan tegangan pada poros selain yang disebabkan langsung oleh torsi.)

*[30%] A tubular shaft of outer diameter $d=50$ mm and inner diameter $d_i=40$ mm drives a wind turbine that is producing 7 kW of power. (Assume 100% efficiency of the turbine.) If the allowable shear stress in the steel shaft is $\tau_{\mathrm{allow}}=50$ MPa, what is the maximum speed, $\omega_{\max}$, at which the blades may be allowed to rotate? (Neglect stresses in the shaft other than ones that are directly due to torsion.)*`, originalLanguage: 'id', figures: [{src: '/exam-figures/mm-uts1-2024-3.svg', alt: "Bilah turbin angin terhubung ke hub dan poros; omega ditunjukkan di sekitar poros.", page: 1}] },
  'mm-uts2-2024-1': { original: R`1\. [40%] Sebuah tangki baja bertekanan dirancang dengan las-lasan heliks yang membentuk sudut $\alpha=55^\circ$ terhadap sumbu longitudinal. Tangki tersebut memiliki jari-jari $r=0{,}6$ m, ketebalan dinding $t=18$ mm, dan tekanan internal $p=2{,}8$ MPa. Selain itu, baja memiliki modulus elastisitas $E=200$ GPa dan rasio Poisson $\nu=0{,}30$. Tentukan besaran-besaran berikut untuk bagian silinder tangki:

a. Tegangan keliling dan tegangan longitudinal.

b. Tegangan normal dan geser yang bekerja pada bidang yang sejajar dan tegak lurus terhadap las-lasan (tunjukkan tegangan-tegangan ini pada elemen tegangan yang diarahkan dengan benar).

*A pressurized steel tank is constructed with a helical weld that makes an angle $\alpha=55^\circ$ with the longitudinal axis. The tank has radius $r=0.6$ m, wall thickness $t=18$ mm, and internal pressure $p=2.8$ MPa. Also, the steel has modulus of elasticity $E=200$ GPa and Poisson’s ratio $\nu=0.30$. Determine the following quantities for the cylindrical part of the tank:*

*a. The circumferential and longitudinal stresses.*

*b. The normal and shear stresses acting on planes parallel and perpendicular to the weld (show these stresses on a properly oriented stress element).*`, originalLanguage: 'id', figures: [{src: '/exam-figures/mm-uts2-2024-1.svg', alt: "Silinder tertutup dalam tampak samping, dengan garis las heliks pada beberapa putaran dan sudut alfa terhadap garis longitudinal.", page: 1}] },
  'mm-uts2-2024-2': { original: R`2\. [60%] Untuk pembebanan gabungan 3D pada gambar di bawah ini, tentukan tempat (titik) dan besar (nilai) tegangan normal tarik maksimum yg terjadi pada penampang a-a. Gambarkan juga elemen tegangan planar dalam kondisi tegangan utama tersebut. Jari-jari penampang adalah $R=20$ mm. Ujung struktur dijepit, dan ujung lainnya diberi beban $F=2$ kN. Dimensi struktur adalah $L_1=200$ mm, $L_2=200$ mm, dan $L_3=300$ mm.

*For a 3D combined loading in figure below, determine the location (point) and the magnitude (value) of the maximum tensile normal stress occurring on cross-section a-a. Draw also the planar stress element in that principal stress condition. The radius of the cross-section is $R=20$ mm. The end of the structure is clamped, and the other end is loaded by $F=2$ kN. The dimensions of the structure are $L_1=200$ mm, $L_2=200$ mm, and $L_3=300$ mm.*`, originalLanguage: 'id', figures: [{src: '/exam-figures/mm-uts2-2024-2.svg', alt: "Batang bulat terjepit di ujung kiri, berbelok di bidang y-z, lalu ke arah x di ujung berbeban F ke atas. Dimensi L₁, L₂, L₃ dan H ditunjukkan. Inset a-a memperlihatkan lingkaran dan sumbu x, z.", page: 1}] },
};
