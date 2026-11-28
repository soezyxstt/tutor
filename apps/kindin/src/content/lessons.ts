import type { MaterialItem, PracticeItem, PracticeQuestion } from '@tutor/core';

type Pair = readonly [string, string];
export type Topic = {
  key: string; title: Pair; hook: Pair; idea: Pair; formula: string; limits: Pair;
  prompt: Pair; right: Pair; wrong: Pair; why: Pair; example: Pair; task: Pair; refs: number[];
};
const R = String.raw;
export const topics: Topic[] = [
  {
    key: 'particle', title: ['Gerak dan dinamika partikel', 'Particle motion and dynamics'],
    hook: ['Mobil berbelok dengan kelajuan tetap. Mengapa tetap perlu gaya?', 'A car turns at constant speed. Why is a force still needed?'],
    idea: ['Kecepatan adalah vektor. Kalaupun panjang vektornya tetap, perubahan arah tetap menghasilkan percepatan. Pilih sumbu tangensial dan normal saat lintasan diketahui; untuk gerak dengan koordinat kartesius, turunkan setiap komponen secara terpisah.', 'Velocity is a vector. Even if its magnitude stays fixed, a change in its direction produces acceleration. Use tangent and normal axes when the path is known; in Cartesian coordinates, differentiate each component separately.'],
    formula: R`\mathbf a=\dot v\,\mathbf e_t+\frac{v^2}{\rho}\,\mathbf e_n`,
    limits: ['Arah normal menuju pusat kelengkungan setempat. Pada lintasan lurus, suku normal nol. Terapkan neraca gaya setelah mengisolasi benda fisiknya.', 'The normal points toward the local center of curvature. On a straight path, the normal term is zero. Apply force balance after isolating the physical body.'],
    prompt: ['Jika kelajuan tetap, bagian percepatan mana yang dapat tetap tidak nol?', 'At constant speed, which part of acceleration can still be nonzero?'],
    right: ['Komponen normal.', 'The normal component.'], wrong: ['Komponen tangensial saja.', 'Only the tangential component.'],
    why: ['Kelajuan tetap berarti turunan kelajuan nol, bukan turunan vektor kecepatan nol.', 'Constant speed means that the derivative of speed is zero, not that the derivative of velocity is zero.'],
    example: [R`Untuk $v=6\,\mathrm{m/s}$ dan $\rho=12\,\mathrm m$, percepatan normalnya $3\,\mathrm{m/s^2}$. Jika massa $2\,\mathrm{kg}$, resultan normalnya $6\,\mathrm N$ ke pusat. Pada FBD, masukkan gaya kontak dan berat yang nyata, bukan penambahan gaya sentripetal.`, R`For $v=6\,\mathrm{m/s}$ and $\rho=12\,\mathrm m$, normal acceleration is $3\,\mathrm{m/s^2}$. If the mass is $2\,\mathrm{kg}$, the net normal force is $6\,\mathrm N$ inward. Put real contact forces and weight on the FBD; don't add an extra centripetal force.`],
    task: ['Kelajuan naik dua kali pada tikungan yang sama. Jelaskan perubahan arah percepatan normal dan besar resultan normal untuk massa tetap.', 'Speed doubles on the same turn. Explain what happens to the direction of normal acceleration and the magnitude of the normal resultant for fixed mass.'], refs: [1],
  },
  {
    key: 'rigid-motion', title: ['Kinematika benda tegar', 'Rigid-body kinematics'],
    hook: ['Sebuah roda menggelinding tanpa slip. Apakah titik yang menyentuh lantai memiliki percepatan nol?', 'A wheel rolls without slipping. Does the point touching the ground have zero acceleration?'],
    idea: ['Untuk dua titik pada satu benda tegar, gerak titik acuan ditambah kontribusi rotasi memberi gerak titik kedua. Percepatan rotasinya punya suku tangensial dari percepatan sudut dan suku normal dari kecepatan sudut.', 'For two points on the same rigid body, motion at the reference point plus the rotational contribution gives motion at the second point. Rotational acceleration has a tangential term from angular acceleration and a normal term from angular speed.'],
    formula: R`\mathbf a_B=\mathbf a_A+\boldsymbol\alpha\times\mathbf r_{B/A}+\boldsymbol\omega\times(\boldsymbol\omega\times\mathbf r_{B/A})`,
    limits: ['Rumus ini untuk kedua titik yang tetap pada benda yang sama. Jika ada gerak relatif pada alur yang ikut berotasi, tambahkan percepatan relatif dan Coriolis.', 'This form is for points fixed to the same body. If a point can slide along a rotating slot, include relative and Coriolis acceleration.'],
    prompt: ['Pusat kecepatan sesaat memberi informasi langsung tentang besaran apa?', 'What does the instantaneous center directly tell you about?'],
    right: ['Kecepatan pada saat itu.', 'Velocity at that instant.'], wrong: ['Percepatan nol di titik tersebut.', 'Zero acceleration at that point.'],
    why: ['Pusat kecepatan sesaat tidak harus merupakan engsel tetap. Jangan menggunakannya sebagai pusat percepatan tanpa bukti tambahan.', 'An instantaneous center need not be a fixed hinge. Do not assume it is also a center of zero acceleration.'],
    example: [R`Untuk roda berjari-jari $0{,}20\,\mathrm m$ dengan $\omega=5\,\mathrm{rad/s}$, pusatnya bergerak $1\,\mathrm{m/s}$. Kecepatan titik terbawah nol sesaat. Jika pusat berkecepatan tetap di lantai datar, titik terbawah tetap berpercepatan $5\,\mathrm{m/s^2}$ ke atas.`, R`For a wheel of radius $0.20\,\mathrm m$ at $\omega=5\,\mathrm{rad/s}$, the center moves at $1\,\mathrm{m/s}$. The lowest point is instantaneously at rest. If the center moves at constant velocity on level ground, the lowest point still accelerates upward at $5\,\mathrm{m/s^2}$.`],
    task: ['Gambar vektor kecepatan pusat, titik atas, dan titik bawah roda yang menggelinding. Jelaskan mengapa percepatan dan kecepatan perlu dibedakan.', 'Draw velocity vectors at the center, top and bottom of a rolling wheel. Explain why velocity and acceleration must be treated separately.'], refs: [2],
  },
  {
    key: 'mechanism', title: ['Mekanisme dan derajat kebebasan', 'Mechanisms and mobility'],
    hook: ['Pada mekanisme engkol dan peluncur, mengapa satu sudut engkol cukup untuk menentukan konfigurasi lokal?', 'Why can one crank angle determine the local configuration of a slider-crank mechanism?'],
    idea: ['Ubah sketsa mesin menjadi diagram sambungan. Satu benda tegar planar bebas memiliki dua translasi dan satu rotasi. Engsel ideal membuang dua kebebasan translasi relatif; sambungan prismatik ideal membuang rotasi relatif dan translasi tegak lurus rel.', 'Reduce the machine sketch to a joint diagram. A free planar rigid body has two translations and one rotation. An ideal revolute joint removes two relative translations; an ideal prismatic joint removes relative rotation and translation across the guide.'],
    formula: R`M=3(N-1)-2J_1-J_2`,
    limits: ['Hitung rangka tetap dalam N. Rumus hitung ini menganggap kendala independen; pada susunan khusus, hitung peringkat kendala.', 'Include the ground in N. The counting formula assumes independent constraints; check constraint rank in special configurations.'],
    prompt: ['Dalam hitungan mobilitas, apakah rangka tetap dihitung sebagai satu link?', 'Does the ground count as one link in a mobility calculation?'],
    right: ['Ya, lalu dikurangi satu dalam suku jumlah benda bergerak.', 'Yes, then subtract one to count only moving bodies.'], wrong: ['Tidak, rangka tidak pernah dihitung.', 'No, the ground is never counted.'],
    why: ['Kalau rangka sudah dikeluarkan sebelum memakai N − 1, kebebasan tiga koordinat akan terhitung kurang dua kali.', 'If you leave out the ground before applying N − 1, you remove three coordinates twice.'],
    example: [R`Engkol, batang penghubung, peluncur, dan rangka memberi $N=4$. Ada tiga engsel dan satu sambungan prismatik, jadi $M=3(4-1)-2(4)=1$. Satu masukan tidak menghilangkan kemungkinan cabang rakitan; cek cabang dari gambar.`, R`The crank, connecting rod, slider and ground give $N=4$. Three revolute joints and one prismatic joint give $M=3(4-1)-2(4)=1$. One input does not eliminate assembly branches; check the branch shown in the diagram.`],
    task: ['Buat diagram yang membedakan sambungan engsel dan prismatik pada slider-crank. Jelaskan satu kesalahan hitung yang mengubah hasil mobilitas.', 'Sketch the slider-crank, distinguishing revolute and prismatic joints. Explain one counting error that changes the mobility result.'], refs: [3],
  },
  {
    key: 'computational', title: ['Kendala dan kinematika komputasional', 'Constraints and computational kinematics'],
    hook: ['Mengapa solver posisi bisa melompat ke rakitan lain meski panjang batang tetap benar?', 'Why can a position solver jump to a different assembly even when every link length is correct?'],
    idea: ['Persamaan kendala mengatakan apa yang tidak boleh berubah: dua pin berimpit, batang tetap panjangnya, dan peluncur tetap di rel. Selesaikan posisi dahulu, lalu turunkan kendala untuk kecepatan serta percepatan. Gunakan solusi sebelumnya sebagai tebakan awal langkah berikutnya.', 'Constraints describe what cannot change: pins coincide, links keep their length, and the slider stays on its guide. Solve position first, then differentiate the constraints for velocity and acceleration. Use the previous solution as the next initial guess.'],
    formula: R`\Phi(\mathbf q,t)=\mathbf 0,\qquad \Phi_{\mathbf q}\dot{\mathbf q}=-\Phi_t`,
    limits: ['Kendala harus cocok jumlahnya dengan koordinat dan masukan. Dekat konfigurasi singular, Jacobian kehilangan peringkat dan penyelesaian numerik perlu diperiksa.', 'Match constraints to coordinates and prescribed inputs. Near a singular configuration the Jacobian loses rank, so check the numerical solution carefully.'],
    prompt: ['Apa yang perlu dicek selain residual kendala yang kecil?', 'What should you check in addition to a small constraint residual?'],
    right: ['Cabang rakitan dan kondisi Jacobian.', 'Assembly branch and Jacobian conditioning.'], wrong: ['Tidak perlu cek lain karena residual kecil sudah unik.', 'Nothing else; a small residual guarantees uniqueness.'],
    why: ['Beberapa konfigurasi bisa memenuhi kendala yang sama. Perubahan posisi harus tetap kontinu pada cabang yang dipilih.', 'Several configurations may satisfy the same constraints. Position should remain continuous on the chosen assembly branch.'],
    example: [R`Untuk engkol $r$, batang $l$ dan peluncur pada sumbu horizontal, kendalanya $(x-r\cos\theta)^2+r^2\sin^2\theta=l^2$. Tanda akar positif memilih peluncur di kanan pin engkol. Pada $r=0{,}08\,\mathrm m$, $l=0{,}24\,\mathrm m$, dan $\theta=0$, hasil cabang kanan $x=0{,}32\,\mathrm m$.`, R`For crank radius $r$, rod length $l$ and a horizontal slider, the constraint is $(x-r\cos\theta)^2+r^2\sin^2\theta=l^2$. The positive square root selects the slider to the right of the crank pin. At $r=0.08\,\mathrm m$, $l=0.24\,\mathrm m$, and $\theta=0$, the right-branch solution is $x=0.32\,\mathrm m$.`],
    task: ['Tuliskan kendala posisi slider-crank, pilih cabang akar sesuai sketsa, lalu periksa hasil pada dua posisi ekstrem engkol.', 'Write the slider-crank constraint, select the root matching your sketch, then check the result at both crank dead centers.'], refs: [4, 5],
  },
  {
    key: 'force', title: ['Gaya dan percepatan benda tegar', 'Rigid-body force and acceleration'],
    hook: ['Dua gaya sama besar mendorong benda di titik yang berbeda. Apa yang berubah jika garis kerjanya tidak melalui pusat massa?', 'Two equal forces push at different points. What changes when a line of action misses the center of mass?'],
    idea: ['Pisahkan benda dan tunjukkan semua gaya nyata pada FBD. Gunakan resultan gaya untuk translasi pusat massa dan momen terhadap pusat massa untuk rotasi. Pada bentuk D’Alembert, suku inersia ditunjukkan terpisah dengan tanda berlawanan.', 'Isolate the body and show all real forces on its FBD. Use the resultant force for center-of-mass translation and the moment about the center of mass for rotation. In D’Alembert form, show inertia terms separately with the opposite sign.'],
    formula: R`\sum \mathbf F=m\mathbf a_G,\qquad \sum M_G=I_G\alpha`,
    limits: ['Bentuk momen skalar ini untuk gerak planar. Jika mengambil momen terhadap titik lain, sertakan pengaruh translasi pusat massa bila diperlukan.', 'This scalar moment equation is for planar motion. About another point, account for center-of-mass translation when necessary.'],
    prompt: ['Pada FBD bentuk Newton, apakah gaya inersia ditambahkan sebagai gaya nyata?', 'Is the inertia force an extra real force on a Newtonian FBD?'],
    right: ['Tidak. Suku inersia ada di ruas kanan.', 'No. Inertia appears on the right-hand side.'], wrong: ['Ya, lalu tetap pakai ruas kanan ma_G.', 'Yes, then keep ma_G on the right-hand side.'],
    why: ['Itu menghitung inersia dua kali. Pindahkan suku inersia ke ruas kiri hanya jika neracanya ditulis sama dengan nol.', 'That counts inertia twice. Move the inertia term to the left only when you set the balance equal to zero.'],
    example: [R`Suatu benda $m=3\,\mathrm{kg}$ di bidang licin didorong $12\,\mathrm N$ ke kanan pada jarak tegak lurus $0{,}25\,\mathrm m$ di atas $G$. Maka $a_{Gx}=4\,\mathrm{m/s^2}$ dan momen terhadap $G$ sebesar $3\,\mathrm{N\,m}$ searah jarum jam.`, R`A $3\,\mathrm{kg}$ body on a frictionless surface receives a $12\,\mathrm N$ force to the right at a perpendicular offset $0.25\,\mathrm m$ above $G$. Thus $a_{Gx}=4\,\mathrm{m/s^2}$ and the moment about $G$ is $3\,\mathrm{N\,m}$ clockwise.`],
    task: ['Gambarkan FBD dan jelaskan apa yang berubah jika dorongan contoh digeser hingga melalui pusat massa.', 'Draw the FBD and explain what changes if the example force is moved so that it passes through the center of mass.'], refs: [6],
  },
  {
    key: 'energy', title: ['Kerja, energi, dan kendala gerak', 'Work, energy, and motion constraints'],
    hook: ['Sebuah batang berengsel jatuh. Bagaimana mendapat kelajuan tanpa menghitung sejarah gaya tumpuan?', 'A hinged rod falls. How can you find its speed without calculating the support forces over time?'],
    idea: ['Perubahan energi kinetik sama dengan kerja total. Bila gaya konservatif sudah masuk energi potensial, jangan hitung kerjanya lagi. Untuk benda tegar planar, energi kinetik memuat translasi pusat massa dan rotasi relatif terhadapnya.', 'The change in kinetic energy equals total work. If you include a conservative force through potential energy, do not also count its work. A planar rigid body has center-of-mass translation and rotation about its center.'],
    formula: R`T=\tfrac12m v_G^2+\tfrac12I_G\omega^2,\qquad T_1+V_1+W_{1\to2}^{\rm nc}=T_2+V_2`,
    limits: ['Periksa kecepatan titik tempat gaya bekerja. Tumpuan tetap ideal tidak melakukan kerja; kontak pada permukaan yang bergerak tidak otomatis begitu jika hanya satu benda dipilih.', 'Check the velocity at the point of application. An ideal fixed hinge does no work; contact with a moving surface does not automatically do zero work on either body alone.'],
    prompt: ['Gaya tumpuan di engsel tetap ideal tidak melakukan kerja karena apa?', 'Why does the reaction at an ideal fixed hinge do no work?'],
    right: ['Titik tempat gaya bekerja tidak berpindah.', 'Its point of application does not move.'], wrong: ['Karena reaksi engsel selalu nol.', 'Because the reaction is always zero.'],
    why: ['Gaya bisa tidak nol meskipun kerjanya nol. Untuk kerja, yang penting adalah perpindahan searah komponen gaya.', 'A force can be nonzero even when its work is zero. Work depends on displacement along the force.'],
    example: [R`Batang seragam panjang $L$ dilepas dari horizontal dan turun ke vertikal pada engsel tepi. Pusat massa turun $L/2$. Jadi $mgL/2=(1/2)(mL^2/3)\omega^2$ dan $\omega=\sqrt{3g/L}$.`, R`A uniform rod of length $L$ is released horizontally and falls to vertical about an end hinge. Its center drops $L/2$. Thus $mgL/2=(1/2)(mL^2/3)\omega^2$ and $\omega=\sqrt{3g/L}$.`],
    task: ['Pilih sistem dan titik referensi energi potensial untuk batang berengsel. Sebutkan gaya yang bekerja, lalu jelaskan mana yang masuk persamaan energi.', 'Choose the system and potential-energy datum for the hinged rod. Identify the forces and explain which enter the energy equation.'], refs: [7],
  },
  {
    key: 'impulse', title: ['Impuls dan momentum', 'Impulse and momentum'],
    hook: ['Gaya dorong bekerja hanya sebentar. Kapan kita dapat menghubungkan perubahan momentum tanpa mengetahui posisi setiap saat?', 'A push acts for a short time. When can we relate momentum change without knowing the position at every instant?'],
    idea: ['Impuls adalah luas di bawah kurva gaya terhadap waktu. Pilih sistem lebih dulu: gaya kontak antarbenda menjadi internal untuk sistem gabungan, tetapi tetap eksternal untuk tiap benda.', 'Impulse is the area under the force–time curve. Choose the system first: contact forces are internal to a combined system but external to either body alone.'],
    formula: R`\mathbf p_2-\mathbf p_1=\int_{t_1}^{t_2}\sum\mathbf F_{\rm ext}\,\mathrm dt`,
    limits: ['Momentum pada satu komponen hanya kekal bila impuls eksternal pada komponen itu nol. Untuk momentum sudut, periksa impuls momen terhadap titik yang dipilih.', 'Momentum in a component is conserved only if its external impulse is zero. For angular momentum, check the angular impulse about the chosen point.'],
    prompt: ['Mengapa momentum kereta dan silinder tidak kekal mendatar selama didorong dari luar?', 'Why is the horizontal momentum of cart and cylinder not conserved while an external push acts?'],
    right: ['Ada impuls eksternal mendatar.', 'There is an external horizontal impulse.'], wrong: ['Karena semua gaya gesek antarbenda menjadi eksternal.', 'Because all contact friction between the bodies is external.'],
    why: ['Gesekan antarbenda saling meniadakan pada neraca sistem gabungan. Impuls dari dorongan luar tidak hilang.', 'Internal friction cancels in the combined-system balance. The impulse from the external push does not cancel.'],
    example: [R`Gaya luar tetap $15\,\mathrm N$ selama $1{,}2\,\mathrm s$ memberi impuls $18\,\mathrm{N\,s}$. Untuk memisahkan kecepatan kereta dan silinder, kita masih perlu syarat tanpa slip dan neraca momen silinder.`, R`A constant external $15\,\mathrm N$ force for $1.2\,\mathrm s$ delivers $18\,\mathrm{N\,s}$ of impulse. To separate cart and cylinder speeds, we still need the no-slip constraint and the angular balance of the cylinder.`],
    task: ['Pisahkan sistem gabungan menjadi kereta dan silinder. Jelaskan bagaimana perubahan sistem mengubah status gaya gesek dan persamaan momentum.', 'Separate the combined system into the cart and the cylinder. Explain how changing the system changes the role of friction and the momentum equations.'], refs: [6, 8],
  },
  {
    key: 'lagrange', title: ['Kerja virtual dan persamaan Lagrange', 'Virtual work and Lagrange’s equations'],
    hook: ['Jika sebuah kendala ideal menimbulkan gaya yang tidak diketahui, bagaimana menyusun persamaan tanpa menyelesaikan setiap gaya reaksi?', 'If an ideal constraint introduces unknown forces, how can we write the motion equation without first solving for each reaction?'],
    idea: ['Gunakan koordinat bebas yang sudah memenuhi kendala. Kerja virtual memakai perpindahan kecil yang kompatibel pada waktu tetap. Untuk model konservatif, bentuk Lagrangian dari energi kinetik dikurangi energi potensial, lalu turunkan terhadap koordinat dan kecepatannya.', 'Use independent coordinates that already satisfy the constraints. Virtual work uses small compatible displacements at fixed time. For a conservative model, form the Lagrangian from kinetic minus potential energy, then differentiate with respect to coordinates and their velocities.'],
    formula: R`\frac{\mathrm d}{\mathrm dt}\frac{\partial L}{\partial \dot q_i}-\frac{\partial L}{\partial q_i}=Q_i^{\rm nc},\qquad L=T-V`,
    limits: ['Jangan gunakan prinsip kerja virtual statik sebagai persamaan dinamik tanpa suku inersia. Bila energi sudah memuat gravitasi atau pegas, jangan masukkan gaya itu lagi pada gaya umum luar.', 'Do not use the static virtual-work rule as a dynamics equation without inertia. If gravity or springs are included in potential energy, do not count them again as nonconservative generalized forces.'],
    prompt: ['Apakah perpindahan virtual sama dengan lintasan aktual sesaat berikutnya?', 'Is a virtual displacement the same as the next bit of the actual trajectory?'],
    right: ['Tidak. Perpindahan virtual adalah perubahan konfigurasi bayangan yang cocok dengan kendala.', 'No. A virtual displacement is a hypothetical configuration change compatible with the constraints.'], wrong: ['Ya, karena selalu dihitung dari kecepatan aktual dikali waktu.', 'Yes, it is always actual velocity times a time increment.'],
    why: ['Waktu ditahan tetap saat mengambil variasi virtual. Gerak aktual tetap harus memenuhi persamaan dinamik.', 'Time is held fixed during the variation. The actual motion must still satisfy the dynamics equation.'],
    example: [R`Untuk bandul titik, ambil $q=\theta$ dari vertikal ke bawah. $T=m\ell^2\dot\theta^2/2$ dan $V=mg\ell(1-\cos\theta)$. Lagrange memberi $m\ell^2\ddot\theta+mg\ell\sin\theta=0$. Sudut kecil baru boleh dipakai pada langkah linearisasi.`, R`For a point pendulum, take $q=\theta$ from downward vertical. $T=m\ell^2\dot\theta^2/2$ and $V=mg\ell(1-\cos\theta)$. Lagrange's equation gives $m\ell^2\ddot\theta+mg\ell\sin\theta=0$. Make the small-angle approximation only when linearizing.`],
    task: ['Susun persamaan bandul dari Lagrange, lalu cek tanda momen pemulih untuk sudut positif kecil.', 'Derive the pendulum equation with Lagrange’s method, then check the restoring moment for a small positive angle.'], refs: [9, 10],
  },
];

const source: Record<number, [string, string]> = {
  1: ['1GcvWbD0ueuOhjglsY9kcznam9cd2nmN5', '02 Review Dinamika Partikel'],
  2: ['1pc8_ITkJil6TLrnQcffwUWD6SH1FBtKv', '04 Rigid Body Kinematics'],
  3: ['1u4yMRaRR9dfKwfEdiUt3RAmCvqcrWUtZ', '06 Mechanism and Kinematics'],
  4: ['1ZBiiRVG-GV2jdmoLzZ_iTMVK_8huQBg9', '07 Computational Kinematics'],
  5: ['1UWSaOAzbkqgxKHBv0EcivtB3VnC0IXji', '07b Computational Approach'],
  6: ['1jA25Q6J-RnuQaTizSktigmhlRahLF-cU', '09a Force and Acceleration'],
  7: ['10ZrW7e14qQu8PhXNQ7BgqJkmi9TYVj9-', '09b Work and Energy'],
  8: ['1uEPiTF6x8XZIZxZrjjKLBhHA0RvHbSwi', '09c Impulse and Momentum'],
  9: ['1obOUrNerC8VFgiOWidjNeZjiDSw-KCaL', 'MIT Virtual Work'],
  10: ['1iQO-_VIShh1DoQTcxXp00laKrib_7SQN', '10 Lagrangian Dynamics'],
  11: ['1kjf7lhGtbbxTIBDBQvmPRVWFEtQSn3V1', '01 Introduction MS2105'],
};
function links(ids: number[]) {
  return ids.map((n) => { const [id, label] = source[n]; return `[${label}](https://drive.google.com/file/d/${id}/view)`; }).join(' · ');
}
function question(topic: Topic, l: 0 | 1, id: string): PracticeQuestion {
  const right = { id: id + '-right', label: topic.right[l], feedback: topic.why[l] };
  const wrong = { id: id + '-wrong', label: topic.wrong[l], feedback: topic.why[l], misconceptionTag: topic.key };
  return { id, prompt: topic.prompt[l], options: topics.indexOf(topic) % 2 ? [wrong, right] : [right, wrong], correctOptionId: right.id, explanation: topic.why[l] };
}
export function lesson(topic: Topic, l: 0 | 1): MaterialItem {
  const key = 'kd-' + topic.key;
  return {
    id: key + '-lesson', slug: topic.key + '-materi', kind: 'material', title: topic.title[l], estimatedMinutes: 12,
    examHook: { prompt: topic.hook[l], targetOutcome: l ? 'Choose the model before substituting numbers.' : 'Pilih model sebelum memasukkan angka.' },
    body: (l ? '## Worked example\n\n' : '## Contoh pembahasan\n\n') + topic.example[l] + (l ? '\n\nReference: ' : '\n\nRujukan: ') + links(topic.refs) + '.',
    microUnits: [{ id: key + '-theory', title: l ? 'Model and limits' : 'Model dan batasnya', intuition: topic.idea[l], formal: '$$' + topic.formula + '$$', validityBounds: topic.limits[l], decisionCheck: question(topic, l, key + '-check') }],
    keyFormula: { label: l ? 'Equation to carry forward' : 'Persamaan yang akan dipakai', latex: topic.formula, note: topic.limits[l] },
  };
}
const outlines: Record<string, Pair> = {
  particle: [R`Pusat kelengkungan dan jari-jarinya tidak berubah. Karena $a_n=v^2/\rho$, kelajuan dua kali membuat $a_n$ dan resultan normal $m a_n$ empat kali lipat, tetap menuju pusat kelengkungan.`, R`The curvature center and radius do not change. Since $a_n=v^2/\rho$, doubling speed quadruples both $a_n$ and $m a_n$, still toward the center of curvature.`],
  'rigid-motion': [R`Ambil kanan positif. Pusat memiliki $v_G=R\omega$ dengan $\omega$ besar kecepatan sudut searah jarum jam. Titik atas memiliki $2v_G$ ke kanan, titik bawah nol. Untuk $v_G$ tetap, titik bawah punya percepatan $R\omega^2$ ke atas karena suku normal rotasi.`, R`Take right as positive. The center has $v_G=R\omega$, with $\omega$ the clockwise angular speed. The top has $2v_G$ to the right and the bottom has zero velocity. For constant $v_G$, the bottom still accelerates upward at $R\omega^2$ from the normal rotational term.`],
  mechanism: [R`Tandai rangka, engkol, batang, dan peluncur. Engsel ada di rangka–engkol, engkol–batang, dan batang–peluncur. Sambungan prismatik ada di peluncur–rangka. $M=3(4-1)-2(4)=1$. Menghilangkan sambungan terakhir menyisakan dua kebebasan palsu.`, R`Label ground, crank, connecting rod and slider. Revolute joints connect ground–crank, crank–rod and rod–slider, and a prismatic joint connects slider–ground. $M=3(4-1)-2(4)=1$. Omitting the prismatic constraint leaves two spurious degrees of freedom.`],
  computational: [R`Ambil $x=r\cos\theta+\sqrt{l^2-r^2\sin^2\theta}$. Tanda positif menjaga peluncur di kanan pin. Pada $\theta=0$ dan $\pi$, hasilnya $0{,}32$ dan $0{,}16\,\mathrm m$; pada keduanya $\mathrm dx/\mathrm d\theta=0$.`, R`Use $x=r\cos\theta+\sqrt{l^2-r^2\sin^2\theta}$. The positive root keeps the slider right of the pin. At $\theta=0$ and $\pi$, the positions are $0.32$ and $0.16\,\mathrm m$, with $\mathrm dx/\mathrm d\theta=0$ at both.`],
  force: [R`Gambar berat dan normal saling meniadakan pada arah vertikal; dorongan tetap $12\,\mathrm N$ ke kanan. Translasi masih $4\,\mathrm{m/s^2}$. Saat garis kerja lewat $G$, lengan momen nol sehingga dorongan tidak menghasilkan percepatan sudut.`, R`Draw weight and normal canceling vertically, with the unchanged $12\,\mathrm N$ horizontal push. Translation is still $4\,\mathrm{m/s^2}$. Moving the line of action through $G$ makes its moment arm zero, so the push produces no angular acceleration.`],
  energy: [R`Pilih batang sebagai sistem dan posisi pusat pada vertikal sebagai acuan $V=0$. Berat masuk melalui perubahan $V$ sebesar $-mgL/2$, sedangkan kedua komponen reaksi engsel tidak bekerja karena pin tetap. Energi putar dihitung terhadap engsel dengan $I_A=mL^2/3$.`, R`Choose the rod as the system and its vertical center-of-mass position as $V=0$. Weight contributes through $\Delta V=-mgL/2$. The two hinge reactions do no work because the pin does not move. Compute rotation about the hinge with $I_A=mL^2/3$.`],
  impulse: [R`Pada silinder, impuls mendatar $\int(P-f)\,\mathrm dt$ mengubah $m_Av_A$. Pada kereta hanya $\int f\,\mathrm dt$ mengubah $m_Bv_B$. Jumlah kedua persamaan menghilangkan impuls gesek; tambahkan satu neraca lagi dari momen pada silinder dan gunakan kendala tanpa slip.`, R`For the cylinder, horizontal impulse $\int(P-f)\,\mathrm dt$ changes $m_A v_A$. For the cart, $\int f\,\mathrm dt$ changes $m_Bv_B$. Adding cancels the friction impulse; obtain another balance from the cylinder’s moment and use the no-slip constraint.`],
  lagrange: [R`Dengan $L=T-V$, kita punya $\mathrm d(\partial L/\partial\dot\theta)/\mathrm dt=m\ell^2\ddot\theta$ dan $\partial L/\partial\theta=-mg\ell\sin\theta$. Untuk $\theta>0$ kecil, $\ddot\theta<0$, sehingga gravitasi memulihkan bandul ke titik terendah.`, R`From $L=T-V$, $\mathrm d(\partial L/\partial\dot\theta)/\mathrm dt=m\ell^2\ddot\theta$ and $\partial L/\partial\theta=-mg\ell\sin\theta$. At small positive $\theta$, $\ddot\theta<0$, so gravity restores the pendulum toward its lowest point.`],
};
export function practice(topic: Topic, l: 0 | 1): PracticeItem {
  const key = 'kd-' + topic.key;
  const framing = l ? 'Draw the system and establish conventions before writing the equation.' : 'Gambar sistem dan tetapkan konvensi sebelum menulis persamaan.';
  return {
    id: key + '-practice', slug: topic.key + '-latihan', kind: 'practice', title: (l ? 'Practice: ' : 'Latihan: ') + topic.title[l], difficulty: 'menengah', estimatedMinutes: 15,
    questions: [question(topic, l, key + '-decision')],
    guidedTasks: [{
      id: key + '-guided', mode: 'spot-the-error', title: l ? 'Spot the hidden assumption' : 'Temukan asumsi yang keliru',
      prompt: l ? 'A classmate makes the following choice. Check the assumption behind it.' : 'Seorang teman memilih jawaban berikut. Periksa asumsi di baliknya.',
      workSample: topic.wrong[l], question: question(topic, l, key + '-repair'),
    }],
    essayTasks: [{
      id: key + '-essay', title: l ? 'Explain your reasoning' : 'Jelaskan alur berpikirmu', prompt: topic.task[l],
      sections: l ? ['Diagram and conventions', 'Equation and reasoning', 'Check'] : ['Diagram dan konvensi', 'Persamaan dan alasan', 'Pemeriksaan'],
      hints: [framing, topic.idea[l], topic.limits[l]],
      rubric: Array.of(
        { id: key + '-model', label: l ? 'Physical model' : 'Model fisik', weight: 40, fullCredit: framing },
        { id: key + '-analysis', label: l ? 'Analysis' : 'Analisis', weight: 40, fullCredit: topic.idea[l] },
        { id: key + '-check-work', label: l ? 'Check' : 'Pemeriksaan', weight: 20, fullCredit: topic.limits[l] },
      ),
      verifiedOutline: outlines[topic.key][l],
    }],
  };
}
export const introReference = links([11]);
