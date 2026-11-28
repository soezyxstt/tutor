import type { FormulaSource, ProblemItem, SolutionStep } from '@tutor/core';

type Pair = readonly [string, string];
type Lang = 0 | 1;
type Ref = readonly [id: string, label: string, pages: number[]];
type Step = readonly [title: Pair, content: Pair, math?: string, ref?: Ref];
type Item = {
  year: 2024 | 2025;
  n: number;
  title: Pair;
  statement: Pair;
  given: Pair[];
  asked: Pair;
  models: Pair[];
  steps: Step[];
  result: Pair;
  takeaway: Pair;
};
const R = String.raw;
const refs = {
  straight: ['1GcvWbD0ueuOhjglsY9kcznam9cd2nmN5', '02-Review-Dinamika-Partikel', [4]],
  curve: ['1GcvWbD0ueuOhjglsY9kcznam9cd2nmN5', '02-Review-Dinamika-Partikel', [5, 14]],
  relative: ['1pc8_ITkJil6TLrnQcffwUWD6SH1FBtKv', '04-Rigid-Body-Kinematics', [13, 14]],
  rotate: ['1pc8_ITkJil6TLrnQcffwUWD6SH1FBtKv', '04-Rigid-Body-Kinematics', [4, 23]],
  energy: ['10ZrW7e14qQu8PhXNQ7BgqJkmi9TYVj9-', '09b-Analytical-Rigid-Body-Kinetics (Work–Energy)', [3, 4, 7]],
  joints: ['1u4yMRaRR9dfKwfEdiUt3RAmCvqcrWUtZ', '06-Mechanism-and-Kinematics', [7, 9, 23]],
  sol: ['1PXavaSY3p3JZajWVu_1M6rMtCdleQ9PC', 'Solusi UTS 1 no. 1', [1, 2, 3]],
} satisfies Record<string, Ref>;

const examExcerpts: Record<string, string> = {
  '2024-1': 'Pesawat A dan B terbang pada ketinggian yang sama dan melacak pusat badai C.',
  '2024-2': 'Dengan metode konsep kerja – energi, tentukan kecepatan balok, v, setelah menempuh jarak 100 mm.',
  '2024-3': 'Tentukan kecepatan titik D pada saat posisi yang ditunjukkan pada Gambar 3.',
  '2024-4': 'Tentukan percepatan pinggul H dan percepatan sudut paha HK pada saat ini.',
  '2025-1': 'Pertanyaan konsep:',
  '2025-2': 'Tentukan kecepatan relatif dan percepatan relatif mobil B terhadap A pada saat ini.',
  '2025-3': 'Tentukan kecepatan dan percepatan titik A pada cakram tersebut.',
  '2025-4': 'Gambarkan diagram kinematik dari mekanisme tersebut.',
};
const items: Item[] = [
  {
    year: 2024, n: 1, title: ['Kecepatan relatif dua pesawat', 'Relative velocity of two aircraft'],
    statement: ['Pesawat A dan B terbang pada ketinggian yang sama dan melacak pusat badai C. Masing-masing mengukur gerak C dari kerangkanya sendiri.', 'Aircraft A and B fly at the same altitude while tracking the eye of storm C. Each observes C in its own frame.'],
    given: [[R`$v_{C/A}=350\,\text{km/jam}$, $75^\circ$ ke selatan dari barat.`, R`$v_{C/A}=350\,\text{km/h}$, $75^\circ$ south of west.`], [R`$v_{C/B}=400\,\text{km/jam}$, $40^\circ$ ke selatan dari timur.`, R`$v_{C/B}=400\,\text{km/h}$, $40^\circ$ south of east.`], [R`Radar darat membaca $\mathbf v_C=30\mathbf j\,\text{km/jam}$.`, R`Ground radar measures $\mathbf v_C=30\mathbf j\,\text{km/h}$.`]],
    asked: [R`(a) $\mathbf v_{B/A}$, (b) $\mathbf v_A$ terhadap tanah. Nyatakan besar dan arah kedua vektor.`, R`(a) $\mathbf v_{B/A}$ and (b) ground velocity $\mathbf v_A$. Give the magnitude and direction of each.`],
    models: [[R`$+\mathbf i$ ke timur dan $+\mathbf j$ ke utara. Kita menganalisis satu cuplikan kinematika, bukan menebak gaya aerodinamika atau percepatan.`, R`$+\mathbf i$ points east and $+\mathbf j$ north. This is a kinematic snapshot, not a determination of aerodynamic forces or acceleration.`]],
    steps: [
      [['Uraikan kedua pengukuran', 'Resolve the two measurements'], ['Cek kuadran lebih dulu: keduanya mengarah ke selatan, tetapi arah mendatarnya berlawanan.', 'Check the quadrants first: both vectors point south, but their horizontal components have opposite signs.'], R`\mathbf v_{C/A}=-90.59\mathbf i-338.07\mathbf j,\qquad \mathbf v_{C/B}=306.42\mathbf i-257.12\mathbf j`, refs.sol],
      [['(a) Hilangkan kecepatan badai', '(a) Eliminate the storm velocity'], ['Susun dua persamaan yang berakhir pada C, lalu kurangkan. Karena kedua komponen hasil negatif, B bergerak ke barat daya relatif terhadap A.', 'Write the two velocity equations that end at C, then subtract. Both result components are negative, so B moves southwest relative to A.'], R`\mathbf v_{B/A}=\mathbf v_{C/A}-\mathbf v_{C/B}=-397.00\mathbf i-80.96\mathbf j`, refs.sol],
      [['(b) Gunakan pengukuran radar', '(b) Use the ground radar reading'], ['Balik vektor pengamatan dari A, lalu tambahkan vektor C terhadap tanah. Besar vektor dihitung dengan Pitagoras dan arah dari rasio komponen.', 'Reverse the observation from A and add the ground velocity of C. Use the component norm for speed and their ratio for direction.'], R`\mathbf v_A=\mathbf v_C-\mathbf v_{C/A}=90.59\mathbf i+368.07\mathbf j`, refs.sol],
    ],
    result: [R`(a) $405.18\,\text{km/jam}$, $11.53^\circ$ ke selatan dari barat. (b) $379.06\,\text{km/jam}$, $13.83^\circ$ ke timur dari utara.`, R`(a) $405.18\,\text{km/h}$, $11.53^\circ$ south of west. (b) $379.06\,\text{km/h}$, $13.83^\circ$ east of north.`],
    takeaway: ['Urutan indeks menentukan tanda: B terhadap A berarti kurangi gerak A dari gerak B.', 'The order of the subscripts determines the sign: B relative to A means subtract the motion of A from B.'],
  },
  {
    year: 2024, n: 2, title: ['Balok, katrol bergerak, dan pegas', 'Block, moving pulley, and spring'],
    statement: ['Balok menuruni bidang kasar sambil menarik sistem kabel dan pegas. Satu katrol ikut bergerak bersama balok, sementara katrol atas tetap.', 'A block slides down a rough incline and drives a cable-and-spring system. One pulley moves with the block; the upper pulley is fixed.'],
    given: [[R`$m=10\,\text{kg}$, $\theta=50^\circ$, $\mu_k=0.15$, $k=200\,\text{N/m}$.`, R`$m=10\,\text{kg}$, $\theta=50^\circ$, $\mu_k=0.15$, $k=200\,\text{N/m}$.`], [R`$v_1=0.30\,\text{m/s}$ menurun, $x_1=25\,\text{mm}$, $s=100\,\text{mm}$.`, R`$v_1=0.30\,\text{m/s}$ downhill, $x_1=25\,\text{mm}$, $s=100\,\text{mm}$.`]],
    asked: ['Tentukan kecepatan setelah perpindahan tersebut dengan konsep kerja–energi.', 'Find the velocity after this displacement using work and energy.'],
    models: [['Kabel tegang dan tak mulur, katrol serta kabel ideal, bidang diam, dan pegas linier. Ambil arah menurun sebagai positif.', 'The cable stays taut and inextensible, cable and pulleys are ideal, the incline is fixed, and the spring is linear. Take downhill as positive.']],
    steps: [
      [['Hitung perubahan panjang pegas', 'Find the change in spring length'], ['Dua ruas sejajar bidang masing-masing bertambah sepanjang perpindahan balok. Ruas vertikal menyusut sebesar jumlahnya, sehingga ujung atas pegas naik.', 'Both reaches along the incline lengthen by the block displacement. The vertical reach shortens by their sum, raising the top of the spring.'], R`x_2=x_1+2s=0.025+2(0.100)=0.225\,\mathrm m`],
      [['Proyeksikan gaya pada balok', 'Resolve the block forces'], ['Berat bekerja ke bawah, normal tegak lurus bidang, dan gesekan kinetik ke atas bidang. Dua tarikan kabel pada katrol bergerak ekuivalen dengan gaya ke atas sebesar dua kali tegangan pada rakitan balok.', 'Weight is downward, the normal force is perpendicular to the incline, and kinetic friction points uphill. The two cable pulls on the moving pulley give an uphill force equal to twice the tension on the block assembly.'], R`N=mg\cos 50^\circ,\qquad f_k=\mu_kN`],
      [['Tutup neraca kerja–energi', 'Close the work–energy balance'], ['Pada sistem balok dan pegas, kerja kabel internal tidak dihitung lagi. Gravitasi menambah energi; gesekan dan pertambahan energi pegas mengurangi energi kinetik. Jumlah bersihnya 1,569 J, jadi balok lebih cepat.', 'With block and spring in the system, do not count internal cable work again. Gravity adds energy; friction and rising spring energy reduce the gain in kinetic energy. The net gain is 1.569 J, so the block speeds up.'], R`\tfrac12m(v_2^2-v_1^2)=mgs(\sin50^\circ-\mu_k\cos50^\circ)-\tfrac12k(x_2^2-x_1^2)`, refs.energy],
    ],
    result: [R`$v_2=0.635\,\text{m/s}$ menuruni bidang.`, R`$v_2=0.635\,\text{m/s}$ down the incline.`],
    takeaway: ['Hitung perubahan panjang dari semua ruas yang berubah, bukan dari perpindahan balok saja.', 'Count all cable reaches that change length, not just the block displacement.'],
  },
  {
    year: 2024, n: 3, title: ['Kecepatan batang pompa minyak', 'Velocity of the oil-pump rod'],
    statement: ['Engkol OA memutar batang AB dan membuat balok BCE berosilasi terhadap poros C. Titik D mengikuti gerak tali vertikal pada ujung kepala pompa.', 'Crank OA drives link AB and makes beam BCE rock about fixed pivot C. Point D follows the vertical cable at the pump head.'],
    given: [[R`$OA=0.6\,\mathrm m$, $BC=3.0\,\mathrm m$, lengan kabel $=3.3\,\mathrm m$.`, R`$OA=0.6\,\mathrm m$, $BC=3.0\,\mathrm m$, cable lever arm $=3.3\,\mathrm m$.`], [R`$\omega_{OA}=20\,\mathrm{rpm}$ searah jarum jam; OA dan BCE mendatar pada posisi ini.`, R`$\omega_{OA}=20\,\mathrm{rpm}$ clockwise; OA and BCE are horizontal at this instant.`]],
    asked: ['Tentukan besar dan arah kecepatan D pada konfigurasi gambar.', 'Find the speed and direction of D in the shown configuration.'],
    models: [['Sendi putar ideal dan panjang batang tetap. Model tali tidak selip pada kepala pompa.', 'Assume ideal pins, fixed link lengths, and no slip between cable and pump head.']],
    steps: [
      [['Tentukan arah A dan B', 'Find the directions of A and B'], ['A ada di kiri O. Putaran searah jarum jam membuat titik kiri bergerak ke atas. B juga berkecepatan vertikal karena BC mendatar dan C tetap.', 'A lies left of O. Clockwise rotation moves that leftmost point upward. B also moves vertically because BC is horizontal and C is fixed.'], R`v_A=(20\cdot2\pi/60)(0.6)=1.257\,\mathrm{m/s}`, refs.rotate],
      [['Terapkan panjang tetap AB', 'Apply the fixed length of AB'], ['Komponen kecepatan relatif sepanjang AB harus nol. Karena vektor selisih vertikal dan AB memiliki komponen vertikal, kecepatan B sama dengan kecepatan A.', 'Relative velocity along AB must vanish. The velocity difference is vertical and AB has a vertical component, so B and A have equal velocities.'], R`(\mathbf v_B-\mathbf v_A)\cdot\mathbf r_{B/A}=0,\qquad \omega_{BCE}=-1.257/3.0=-0.419\,\mathrm{rad/s}`, refs.relative],
      [['Teruskan ke tali vertikal', 'Transfer the motion to the cable'], ['Sisi kanan balok bergerak ke bawah saat sisi kiri naik. Gunakan lengan kabel 3,3 m, bukan jarak AB atau jarak vertikal ke ujung tali.', 'The right side of the beam moves down as the left side moves up. Use the 3.3 m cable lever arm, not AB or the vertical cable length.'], R`v_{D,y}=(-0.419)(3.3)=-1.38\,\mathrm{m/s}`, refs.rotate],
    ],
    result: [R`$1.38\,\mathrm{m/s}$ ke bawah.`, R`$1.38\,\mathrm{m/s}$ downward.`],
    takeaway: ['Periksa arah kecepatan dari putaran, baru hubungkan benda dengan kendala panjang atau kabel.', 'Determine velocity directions from rotation before connecting bodies through a rigid link or cable.'],
  },
  {
    year: 2024, n: 4, title: ['Percepatan pinggul atlet dayung', 'Acceleration of a rower’s hip'],
    statement: ['Pergelangan A diam. Betis menghubungkan A ke lutut K; paha menghubungkan K ke pinggul H yang meluncur mendatar.', 'Ankle A is fixed. The shank connects A to knee K; the thigh connects K to hip H, which slides horizontally.'],
    given: [[R`$AK=375\,\mathrm{mm}$, $HK=442\,\mathrm{mm}$, $y_H-y_A=310\,\mathrm{mm}$, $\theta=75^\circ$.`, R`$AK=375\,\mathrm{mm}$, $HK=442\,\mathrm{mm}$, $y_H-y_A=310\,\mathrm{mm}$, $\theta=75^\circ$.`], [R`$\omega_{AK}=1\,\mathrm{rad/s}$, $\alpha_{AK}=1.5\,\mathrm{rad/s^2}$, keduanya berlawanan jarum jam; $v_H=598.07\,\mathrm{mm/s}$ ke kiri; $\omega_{HK}=4.52\,\mathrm{rad/s}$ searah jarum jam.`, R`$\omega_{AK}=1\,\mathrm{rad/s}$ and $\alpha_{AK}=1.5\,\mathrm{rad/s^2}$, both counterclockwise; $v_H=598.07\,\mathrm{mm/s}$ leftward; $\omega_{HK}=4.52\,\mathrm{rad/s}$ clockwise.`]],
    asked: [R`Cari $\mathbf a_H$ dan $\alpha_{HK}$.`, R`Find $\mathbf a_H$ and $\alpha_{HK}$.`],
    models: [['Batang tegar dan slider ideal. Ambil kanan, atas, serta putar berlawanan arah jarum jam sebagai positif.', 'Assume rigid links and an ideal slider. Take right, up, and counterclockwise as positive.']],
    steps: [
      [['Bentuk vektor posisi K', 'Build the two position vectors'], ['Dari A, K terletak di kiri atas. Dari H, tinggi K berkurang 310 mm dibandingkan terhadap A; gunakan panjang HK untuk mencari proyeksi mendatarnya.', 'From A, K lies up and left. The vertical rise from H to K is 310 mm less than from A; use the thigh length to obtain the horizontal component.'], R`\mathbf r_{K/A}=(-97.057,362.222)\,\mathrm{mm},\qquad\mathbf r_{K/H}=(438.904,52.222)\,\mathrm{mm}`],
      [['Hitung percepatan K dari betis', 'Compute knee acceleration from the shank'], ['Suku tangen tegak lurus AK. Suku normal menuju A. Keduanya perlu ditambahkan meski A tidak bergerak.', 'The tangential term is perpendicular to AK. The normal term points toward A. Both are needed even though A is stationary.'], R`\mathbf a_K=\alpha_{AK}\mathbf k\times\mathbf r_{K/A}-\omega_{AK}^2\mathbf r_{K/A}=(-446.28,-507.81)\,\mathrm{mm/s^2}`, refs.rotate],
      [['Selesaikan komponen vertikal, lalu mendatar', 'Solve vertical, then horizontal'], ['Slider membuat percepatan H vertikal nol. Persamaan vertikal hanya memuat percepatan sudut paha; setelah didapat, masukkan ke persamaan mendatar. Percepatan H ke kanan meski kecepatannya ke kiri.', 'The slider makes vertical hip acceleration zero. Solve the vertical equation for thigh angular acceleration, then substitute in the horizontal equation. The hip accelerates right even though it is moving left.'], R`-507.81=438.904\alpha_{HK}-4.52^2(52.222),\qquad -446.28=a_{H,x}-52.222\alpha_{HK}-4.52^2(438.904)`, refs.rotate],
    ],
    result: [R`$a_H=8.59\,\mathrm{m/s^2}$ ke kanan; $\alpha_{HK}=1.27\,\mathrm{rad/s^2}$ berlawanan arah jarum jam.`, R`$a_H=8.59\,\mathrm{m/s^2}$ rightward; $\alpha_{HK}=1.27\,\mathrm{rad/s^2}$ counterclockwise.`],
    takeaway: ['Arah percepatan tidak harus mengikuti arah kecepatan.', 'Acceleration does not have to point in the direction of motion.'],
  },
  {
    year: 2025, n: 1, title: ['Integrasi gerak, lintasan melingkar, dan batang', 'Motion integration, circular motion, and a rod'],
    statement: ['Tiga kasus menguji hubungan posisi dan percepatan: partikel di garis lurus, partikel pada lingkaran, dan batang yang berputar sambil berpindah.', 'Three cases connect position to acceleration: a particle on a line, a particle on a circle, and a rotating rod with a translating end.'],
    given: [[R`(a) $a(t)=6t-2\,\mathrm{m/s^2}$ (dengan $t$ dalam sekon), $v(0)=3\,\mathrm{m/s}$, $x(0)=0$.`, R`(a) $a(t)=6t-2\,\mathrm{m/s^2}$ (with $t$ in seconds), $v(0)=3\,\mathrm{m/s}$, $x(0)=0$.`], [R`(b) $r=2\,\mathrm m$, $\theta(t)=\pi t^2\,\mathrm{rad}$.`, R`(b) $r=2\,\mathrm m$, $\theta(t)=\pi t^2\,\mathrm{rad}$.`], [R`(c) $AB=2\,\mathrm m$ mendatar, $\omega=5\,\mathrm{rad/s}$ berlawanan arah jarum jam dan konstan; $\mathbf v_A=2\mathbf i\,\mathrm{m/s}$.`, R`(c) $AB=2\,\mathrm m$ horizontal, constant $\omega=5\,\mathrm{rad/s}$ counterclockwise; $\mathbf v_A=2\mathbf i\,\mathrm{m/s}$.`]],
    asked: [R`(a) $x(4\,\mathrm{s})$; (b) $\omega$, $\alpha$, $\mathbf v$, dan $\mathbf a$ saat 1 s; (c) $\mathbf v_B$ dan $\mathbf a_B$.`, R`(a) $x(4\,\mathrm{s})$; (b) $\omega$, $\alpha$, $\mathbf v$, and $\mathbf a$ at 1 s; (c) $\mathbf v_B$ and $\mathbf a_B$.`],
    models: [[R`Gunakan sumbu $+x$ ke kanan dan $+y$ ke atas; sudut positif berlawanan arah jarum jam dari $+x$. Gaya individual tidak diberikan; diagram partikel hanya dapat menunjukkan resultannya bila percepatan diketahui.`, R`Take $+x$ to the right and $+y$ upward; positive angles are counterclockwise from $+x$. Individual loads are unspecified, so the particle diagrams show only resultants where acceleration is known.`]],
    steps: [
      [['(a) Integrasikan dua kali', '(a) Integrate twice'], ['Percepatan berubah terhadap waktu. Integral pertama memberi kecepatan; syarat awal 3 m/s menetapkan konstantanya. Integral kedua memakai posisi awal nol.', 'Acceleration varies with time. The first integral gives velocity; 3 m/s fixes its constant. The second integral uses the zero initial position.'], R`v(t)=3+3t^2-2t,\qquad x(t)=3t+t^3-t^2,\qquad x(4)=60\,\mathrm m`, refs.straight],
      [['(b) Pisahkan tangen dan normal', '(b) Separate tangential and normal components'], [R`Pada $t=1\,\mathrm{s}$, partikel di sisi kiri lingkaran ($\theta=\pi$). Arah tangen positif ke bawah; arah normal ke pusat, yaitu ke kanan. Perubahan besar kecepatan memberi suku tangen, perubahan arah memberi suku normal.`, R`At $t=1\,\mathrm{s}$ the particle is at the left of the circle ($\theta=\pi$). The positive tangent points down and the inward normal points right. Changing speed supplies the tangential term; changing direction supplies the normal term.`], R`\omega=2\pi\,\mathrm{rad/s},\quad\alpha=2\pi\,\mathrm{rad/s^2},\quad\mathbf v=-4\pi\mathbf j\,\mathrm{m/s},\quad \mathbf a=(8\pi^2\mathbf i-4\pi\mathbf j)\,\mathrm{m/s^2}`, refs.curve],
      [['(c) Gunakan A sebagai titik acuan', '(c) Use A as the reference point'], [R`Tambahkan translasi A dan kecepatan putar B terhadap A. Percepatan sudut nol, tetapi suku normal tetap ada. Jika $\mathbf v_A=2\mathbf i$ dimaksudkan konstan, $\mathbf a_A=0$; jika hanya nilai sesaat, bagian translasi percepatan belum terukur.`, R`Add the translation of A and the rotational velocity of B relative to A. Angular acceleration is zero, but the normal term remains. If $\mathbf v_A=2\mathbf i$ is constant, $\mathbf a_A=0$; if it is only instantaneous, the translational acceleration remains unknown.`], R`\mathbf v_B=(2\mathbf i+10\mathbf j)\,\mathrm{m/s},\qquad \mathbf a_B=\mathbf a_A-50\mathbf i\,\mathrm{m/s^2}`, refs.rotate],
    ],
    result: [R`(a) $60\,\mathrm m$. (b) $\omega=2\pi\,\mathrm{rad/s}$, $\alpha=2\pi\,\mathrm{rad/s^2}$, $\mathbf v=-4\pi\mathbf j\,\mathrm{m/s}$, $\mathbf a=(8\pi^2\mathbf i-4\pi\mathbf j)\,\mathrm{m/s^2}$. (c) $\mathbf v_B=(2\mathbf i+10\mathbf j)\,\mathrm{m/s}$ dan $\mathbf a_B=-50\mathbf i\,\mathrm{m/s^2}$ jika A berkecepatan konstan.`, R`(a) $60\,\mathrm m$. (b) $\omega=2\pi\,\mathrm{rad/s}$, $\alpha=2\pi\,\mathrm{rad/s^2}$, $\mathbf v=-4\pi\mathbf j\,\mathrm{m/s}$, $\mathbf a=(8\pi^2\mathbf i-4\pi\mathbf j)\,\mathrm{m/s^2}$. (c) $\mathbf v_B=(2\mathbf i+10\mathbf j)\,\mathrm{m/s}$ and $\mathbf a_B=-50\mathbf i\,\mathrm{m/s^2}$ if A has constant velocity.`],
    takeaway: ['Kecepatan sudut konstan tidak membuat percepatan nol: arah kecepatan linier tetap berubah.', 'Constant angular velocity does not imply zero acceleration: the direction of the linear velocity is still changing.'],
  },
  {
    year: 2025, n: 2, title: ['Gerak relatif di jalan layang', 'Relative motion on an interchange'],
    statement: ['Mobil A bergerak ke kanan di jalan lurus. Mobil B berada di jalur melengkung dan melaju ke kanan atas sambil melambat.', 'Car A moves right along a straight road. Car B moves up and right along a curve while slowing down.'],
    given: [[R`$v_A=30\,\mathrm{m/s}$; $a_A=2\,\mathrm{m/s^2}$ ke kanan.`, R`$v_A=30\,\mathrm{m/s}$; $a_A=2\,\mathrm{m/s^2}$ rightward.`], [R`$v_B=15\,\mathrm{m/s}$, $\dot v_B=-0.8\,\mathrm{m/s^2}$, $\rho_B=250\,\mathrm m$, tangen $60^\circ$ di atas $+x$.`, R`$v_B=15\,\mathrm{m/s}$, $\dot v_B=-0.8\,\mathrm{m/s^2}$, $\rho_B=250\,\mathrm m$, tangent $60^\circ$ above $+x$.`]],
    asked: [R`Cari $\mathbf v_{B/A}$ dan $\mathbf a_{B/A}$ pada cuplikan gambar.`, R`Find $\mathbf v_{B/A}$ and $\mathbf a_{B/A}$ at the shown instant.`],
    models: [['Representasikan mobil sebagai partikel dan gunakan sumbu pengamat bumi. Massa tidak diberikan, sehingga hanya arah gaya resultan yang dapat disimpulkan.', 'Treat both cars as particles in ground-fixed axes. Masses are not supplied, so only the direction of each resultant force is determined.']],
    steps: [
      [['Ambil tangen dan normal dari gambar', 'Read the tangent and normal from the diagram'], ['Tangen B searah dengan kecepatan. Normal menuju pusat kelengkungan di kanan bawah; putar tangen 90° searah jarum jam untuk mendapatkannya.', 'The tangent follows the velocity. The normal points to the center of curvature down and right; rotate the tangent clockwise by 90° to find it.'], R`\mathbf e_t=(0.5,0.8660),\qquad\mathbf e_n=(0.8660,-0.5)`, refs.curve],
      [['Kurangkan kecepatan A', 'Subtract the velocity of A'], ['Kali vektor satuan tangen dengan kelajuan B, lalu kurangkan vektor A. Jangan kurangkan kelajuan sebelum memproyeksikan.', 'Multiply the tangent unit vector by B’s speed, then subtract A’s vector. Do not subtract scalar speeds before resolving them.'], R`\mathbf v_{B/A}=15\mathbf e_t-30\mathbf i=(-22.50,12.99)\,\mathrm{m/s}`, refs.relative],
      [['Jumlahkan percepatan B lalu kurangkan A', 'Assemble B’s acceleration, then subtract A'], ['Karena B melambat, kontribusi tangen berlawanan arah gerak. Kontribusi normal tetap menuju pusat kelengkungan, sebesar 0,9 m/s².', 'B is slowing down, so its tangential contribution opposes the motion. The normal contribution still points toward the center of curvature and has magnitude 0.9 m/s².'], R`\mathbf a_{B/A}=-0.8\mathbf e_t+\frac{15^2}{250}\mathbf e_n-2\mathbf i=(-1.621,-1.143)\,\mathrm{m/s^2}`, refs.curve],
    ],
    result: [R`$\mathbf v_{B/A}=(-22.50\mathbf i+12.99\mathbf j)\,\mathrm{m/s}$; $\mathbf a_{B/A}=(-1.621\mathbf i-1.143\mathbf j)\,\mathrm{m/s^2}$.`, R`$\mathbf v_{B/A}=(-22.50\mathbf i+12.99\mathbf j)\,\mathrm{m/s}$; $\mathbf a_{B/A}=(-1.621\mathbf i-1.143\mathbf j)\,\mathrm{m/s^2}$.`],
    takeaway: ['Tanda percepatan tangen ditentukan perubahan kelajuan; arah normal ditentukan geometri lintasan.', 'The speed change sets the sign of tangential acceleration; the path geometry sets the normal direction.'],
  },
  {
    year: 2025, n: 3, title: ['Cakram menggelinding dan batang berslider', 'Rolling disk and slider link'],
    statement: ['Cakram menggelinding tanpa slip. B adalah pin yang menghubungkan cakram ke batang AB. Gambar menempatkan A di ujung kiri batang, bukan pada cakram, meskipun teks menyebut A pada cakram.', 'A disk rolls without slip. B is the pin connecting the disk to link AB. The diagram places A at the left end of the link rather than on the disk, despite the wording.'],
    given: [[R`$R=0.200\,\mathrm m$, $BG=0.160\,\mathrm m$, $AB=0.800\,\mathrm m$; B di kiri G dan sama tinggi.`, R`$R=0.200\,\mathrm m$, $BG=0.160\,\mathrm m$, $AB=0.800\,\mathrm m$; B is left of G at the same height.`], [R`$\omega_D=+8\,\mathrm{rad/s}$, $\alpha_D=-2\,\mathrm{rad/s^2}$, positif berlawanan arah jarum jam.`, R`$\omega_D=+8\,\mathrm{rad/s}$, $\alpha_D=-2\,\mathrm{rad/s^2}$, counterclockwise positive.`]],
    asked: [R`Cari $\mathbf v_A$ dan $\mathbf a_A$ untuk titik A pada gambar.`, R`Find $\mathbf v_A$ and $\mathbf a_A$ for the point A in the figure.`],
    models: [[R`Cakram dan AB tegar, permukaan datar dan diam. A dipandu mendatar pada ketinggian nol. Jika A dimaksudkan sebagai titik lain pada cakram, posisinya tidak diberikan dan solusi berbeda.`, R`The disk and AB are rigid, the flat ground is stationary, and A is constrained to move horizontally at ground level. If A denotes a different point on the disk, its position is not specified and the solution changes.`]],
    steps: [
      [['Gunakan syarat gelinding di pusat G', 'Apply the rolling constraint at the center'], [R`Kecepatan material cakram di kontak sesaat nol. Hubungan translasi terhadap putaran berlaku sepanjang lintasan, jadi turunkan hubungan itu untuk pusat G. Jangan menganggap percepatan material di kontak juga nol.`, R`The disk material point in contact has zero instantaneous velocity. The translation–rotation relation holds along the path, so differentiate it for center G. Do not assume the material contact point also has zero acceleration.`], R`v_{G,x}=-R\omega_D=-1.600\,\mathrm{m/s},\qquad a_{G,x}=-R\alpha_D=0.400\,\mathrm{m/s^2}`, refs.rotate],
      [['Hitung gerak pin B', 'Compute pin B motion'], ['Pin berada di kiri G: kontribusi kecepatan putar mengarah ke bawah; percepatan normalnya mengarah ke kanan, dan percepatan tangennya ke atas.', 'The pin is left of G: its rotational velocity points down; its normal acceleration points right and its tangential acceleration points up.'], R`\mathbf v_B=(-1.600,-1.280)\,\mathrm{m/s},\qquad\mathbf a_B=(0.400+8^2(0.160),\,0.320)=(10.640,0.320)\,\mathrm{m/s^2}`, refs.rotate],
      [['Hubungkan B ke slider A', 'Link B to slider A'], [R`Geometri memberi $\mathbf r_{B/A}=(\sqrt{0.800^2-0.200^2},0.200)=(0.77460,0.200)\,\mathrm m$. Karena $v_{A,y}=0$, komponen vertikal memberi $\omega_{AB}=-1.6525\,\mathrm{rad/s}$. Persamaan mendatar kemudian memberi $v_{A,x}$.`, R`Geometry gives $\mathbf r_{B/A}=(\sqrt{0.800^2-0.200^2},0.200)=(0.77460,0.200)\,\mathrm m$. Since $v_{A,y}=0$, the vertical equation gives $\omega_{AB}=-1.6525\,\mathrm{rad/s}$. The horizontal equation then gives $v_{A,x}$.`], R`v_{A,x}=v_{B,x}+0.200\omega_{AB}=-1.9305\,\mathrm{m/s}`, refs.relative],
      [['Selesaikan percepatan slider', 'Solve for slider acceleration'], [R`Dari komponen vertikal, $0.320=0.77460\alpha_{AB}-0.200\omega_{AB}^2$, sehingga $\alpha_{AB}=+1.1182\,\mathrm{rad/s^2}$. Geser dua suku relatif ke ruas lain dalam persamaan mendatar.`, R`From the vertical component, $0.320=0.77460\alpha_{AB}-0.200\omega_{AB}^2$, so $\alpha_{AB}=+1.1182\,\mathrm{rad/s^2}$. Rearrange the horizontal equation to isolate slider acceleration.`], R`a_{A,x}=10.640+0.200\alpha_{AB}+0.77460\omega_{AB}^2=12.979\,\mathrm{m/s^2}`, refs.rotate],
    ],
    result: [R`$\mathbf v_A=-1.9305\mathbf i\,\mathrm{m/s}$ dan $\mathbf a_A=+12.979\mathbf i\,\mathrm{m/s^2}$.`, R`$\mathbf v_A=-1.9305\mathbf i\,\mathrm{m/s}$ and $\mathbf a_A=+12.979\mathbf i\,\mathrm{m/s^2}$.`],
    takeaway: ['Titik kontak sesaat mempermudah analisis kecepatan, bukan pusat tetap untuk analisis percepatan.', 'The instantaneous contact point is useful for velocity, but it is not a fixed center for acceleration analysis.'],
  },
  {
    year: 2025, n: 4, title: ['Mekanisme jendela dan derajat kebebasan', 'Window linkage and mobility'],
    statement: ['Engsel jendela memakai beberapa batang dan sebuah slider di rel rangka. Buat diagram kinematik satu sisi sebelum menghitung derajat kebebasannya.', 'The window hinge uses links and a slider constrained by a guide on the frame. Draw a side-view kinematic diagram before counting degrees of freedom.'],
    given: [['Gambar menunjukkan rangka tetap, penopang jendela, lengan pendek atas, penyangga tengah, rocker bawah, dan slider pada rangka.', 'The figure shows a fixed frame, sash support, upper short coupler, middle brace, lower rocker, and a frame slider.']],
    asked: ['Tunjukkan sambungan pada diagram, hitung jumlah batang dan sambungan, lalu cari derajat kebebasan.', 'Show the joints in the diagram, count links and joints, and find the mobility.'],
    models: [['Analisis satu sisi sebagai mekanisme bidang. Gambar ditafsirkan sebagai satu slider yang berbagi pin dengan lengan pendek dan penyangga tengah. Gesekan, kelonggaran, serta kunci jendela tidak dimodelkan.', 'Model one side as a planar mechanism. The figure is interpreted as one slider sharing a pin with the short coupler and middle brace. Friction, play, and the window latch are outside this model.']],
    steps: [
      [['Pisahkan batang dari rangka', 'Separate the links from the frame'], ['Hitung rangka sebagai batang tetap. Penopang jendela, lengan pendek, penyangga tengah, rocker bawah dan slider masing-masing merupakan benda berbeda yang dapat bergerak relatif.', 'Count the frame as the fixed link. The sash support, short coupler, brace, lower rocker, and slider are distinct bodies that can move relative to one another.'], R`L=1+5=6`, refs.joints],
      [['Baca pasangan sambungan, bukan hanya jumlah pin', 'Count joint pairs, not just visible pins'], [R`$P_1$: penopang–lengan pendek; $P_2$: penopang–rocker; $P_3$: penyangga–rocker; $P_5$: rocker–rangka. Di $P_4$, lengan pendek dan penyangga sama-sama terhubung ke slider: pin tiga batang itu memberi dua pasangan putar. Slider–rangka menambah satu pasangan geser.`, R`$P_1$: sash–short coupler; $P_2$: sash–rocker; $P_3$: brace–rocker; $P_5$: rocker–frame. At $P_4$, the short coupler and brace both connect to the slider: that ternary pin counts as two revolute pairs. The slider–frame connection adds one prismatic pair.`], R`J_R=4+2=6,\qquad J_P=1,\qquad J_1=7`, refs.joints],
      [['Hitung mobilitas', 'Compute mobility'], ['Ambil tiga kebebasan bidang per batang bergerak. Setiap sambungan putar atau geser menghapus dua kebebasan relatif. Pada konfigurasi biasa, satu masukan cukup untuk mengatur bukaan.', 'Start with three planar freedoms per moving link. Each revolute or prismatic pair removes two relative freedoms. Away from special configurations, a single input sets the opening.'], R`M=3(L-1)-2J_1-J_2=3(6-1)-2(7)-0=1`, refs.joints],
    ],
    result: ['6 batang termasuk rangka; 5 pin fisik mewakili 6 pasangan putar, ditambah 1 pasangan geser; 1 derajat kebebasan.', '6 links including the frame; 5 physical pins represent 6 revolute pairs, plus 1 prismatic pair; 1 degree of freedom.'],
    takeaway: ['Pin yang menghubungkan tiga batang memberi dua pasangan putar. Jumlah pin fisik bukan jumlah pasangan dalam rumus mobilitas.', 'One pin connecting three links counts as two revolute pairs. Physical pin count is not the pair count in the mobility equation.'],
  },
];

function refLink(id: string) { return `https://drive.google.com/file/d/${id}/view`; }
function toProblem(item: Item, lang: Lang): ProblemItem {
  const { year, n } = item;
  const id = `uts1-${year}-${n}`;
  const examFile = year === 2024 ? 'UTS 1_MS2105.pdf' : 'UTS 1 MS2105 Sem 1 20252026.pdf';
  const examUrl = refLink(year === 2024 ? '1tX4LW6BB4YdjNvwv1DjDAUwDUqKpcl2h' : '1euCwFpLTjyFQp02EJgRk1yck_Rk0zbid');
  const examPage = n <= 2 ? 1 : 2;
  const steps: SolutionStep[] = item.steps.map(([title, content, math, ref], i) => {
    const formulaSources: FormulaSource[] = ref
      ? [{ label: ref[1], url: refLink(ref[0]), pages: ref[2], note: ['Hubungan dasar atau model yang dipakai untuk penurunan ini.', 'Underlying equation or model used in this derivation.'][lang] }]
      : [{ label: examFile, url: examUrl, pages: [examPage], note: ['Data, geometri, atau kendala dari lembar soal; hasil diturunkan di atas.', 'Source data, geometry, or constraints; the result is derived above.'][lang] }];
    return {
      id: `s${i+1}`,
      title: title[lang],
      content: content[lang] + (math ? '\n\n$$\n' + math + '\n$$' : ''),
      formulaSources,
    };
  });
  return {
    id, slug: id, kind: 'problem',
    exam: { term: 'UTS 1', year, number: n },
    title: item.title[lang],
    analysisFormat: 'mechanics',
    source: `UTS 1 ${year} ·  ${lang ? 'p.' : 'hal.'} ${examPage}`,
    sourceDetails: {
      url: examUrl, file: examFile, pages: [examPage],
      original: examExcerpts[`${year}-${n}`]!, originalLanguage: 'id',
    },
    sourceNotes: [lang ? 'This is a short excerpt; open the linked paper for the complete question and figure.' : 'Bagian ini hanya memuat kutipan singkat. Buka tautan naskah untuk soal dan gambar lengkap.'],
    statement: item.statement[lang],
    known: item.statement[lang],
    assumptions: item.models.map(x => x[lang]),
    given: item.given.map(x => x[lang]),
    asked: item.asked[lang],
    difficulty: n === 1 ? 'dasar' : n === 3 ? 'lanjut' : 'menengah',
    estimatedMinutes: n === 3 ? 18 : 12,
    simulation: {
      id: `${id}-fbd`,
      type: 'kindin-uts1-fbd',
      title: ['Skema dan diagram benda bebas', 'Schematic and free-body diagram'][lang],
      caption: ['Panah gaya yang tidak diberikan menunjukkan arah acuan, bukan data besaran. Diagram tidak berskala.', 'Arrows for unspecified forces indicate reference directions, not measured values. Diagram not to scale.'][lang],
      playback: false, params: [], data: { scene: `${year}-${n}` },
    },
    ...(year === 2025 && n === 4 ? {
      simulations: [{
        id: 'uts125-q4-window',
        type: 'kindin-window-linkage',
        title: ['Engsel jendela satu derajat kebebasan', 'One-degree-of-freedom window linkage'][lang],
        caption: ['Bentuk mengikuti topologi soal; dimensi ilustratif. Geser sudut untuk mengikuti hubungan antarbatang.', 'The geometry follows the source topology with illustrative dimensions. Scrub the angle to inspect how the links move together.'][lang],
        params: [{ key: 'angle', label: ['Sudut batang bawah', 'Lower rocker angle'][lang], unit: '°', min: 45, max: 78, step: 1, defaultValue: 55 }],
        playback: false,
      }],
    } : {}),
    steps,
    finalAnswer: item.result[lang],
    takeaway: item.takeaway[lang],
  };
}
export const uts1Id: ProblemItem[] = items.map(x => toProblem(x, 0));
export const uts1En: ProblemItem[] = items.map(x => toProblem(x, 1));
