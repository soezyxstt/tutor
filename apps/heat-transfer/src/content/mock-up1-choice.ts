import { choice as o, tex, earlyChoiceExports, type EarlyChoiceSeed } from './mock-up12-shared';

export const up1ChoiceSeeds: EarlyChoiceSeed[] = [
  {
    number: 1, module: 1, pattern: 'ht-2024-mc1-q26', demand: 'reasoning',
    title: ['Arah kalor dalam pelat', 'Heat direction in a plate'],
    known: ['Suhu pelat turun saat koordinat x bertambah.', 'Plate temperature falls as the x coordinate increases.'],
    given: [tex`Bahan isotropik memiliki $k>0$ dan $dT/dx<0$.`, tex`The isotropic material has $k>0$ and $dT/dx<0$.`],
    find: ['Ke mana fluks konduksi mengarah?', 'Which way does the conduction heat flux point?'],
    model: ['Hukum Fourier lokal berlaku pada bahan isotropik.', 'The local Fourier law applies to an isotropic material.'],
    options: [
      o('Ke arah +x.', 'In the +x direction.', tex`Dari $q_x''=-k\,dT/dx$, gradien negatif memberi fluks positif. Kalor menuju suhu yang lebih rendah.`, tex`From $q_x''=-k\,dT/dx$, a negative gradient gives positive flux. Heat travels toward lower temperature.`),
      o('Ke arah -x.', 'In the -x direction.', 'Arah ini menaikkan suhu sepanjang lintasan kalor dan mengabaikan tanda minus hukum Fourier.', 'That direction follows increasing temperature and drops the minus sign in Fourier’s law.'),
      o('Tidak ada fluks karena k positif.', 'No flux because k is positive.', 'Konduktivitas positif memungkinkan konduksi; fluks nol memerlukan gradien suhu nol.', 'Positive conductivity permits conduction; zero flux requires a zero temperature gradient.'),
      o('Arah tidak dapat ditentukan tanpa luas pelat.', 'The direction needs the plate area.', 'Luas mengubah laju kalor total. Tanda gradien sudah cukup untuk menentukan arah fluks.', 'Area changes the total heat rate. The gradient sign already fixes the flux direction.'),
    ],
    analysis: [tex`Kita pisahkan arah dan besar. Hukum Fourier memberi $q_x''=-k\,dT/dx$. Karena $k>0$ dan gradien negatif, $q_x''>0$. Jadi kalor mengalir ke arah +x. Luas baru diperlukan saat mengubah fluks menjadi laju, $q_x=q_x''A$.`, tex`We can separate direction from magnitude. Fourier’s law gives $q_x''=-k\,dT/dx$. With $k>0$ and a negative gradient, $q_x''>0$. Heat therefore flows in +x. Area is needed when converting flux to rate, $q_x=q_x''A$.`],
    diagram: { kind: 'wall' }, reviewVisual: true,
  },
  {
    number: 2, module: 1, pattern: 'ht-2024-mc1-q12', demand: 'reasoning',
    title: ['Hukum yang cocok dengan data', 'Match the law to the data'],
    known: ['Permukaan padat bertukar kalor dengan aliran udara.', 'A solid surface exchanges heat with an air stream.'],
    given: [tex`Koefisien rata-rata $\bar h$, luas $A_s$, suhu permukaan seragam $T_s$, dan suhu udara $T_\infty$ sudah diketahui.`, tex`The mean coefficient $\bar h$, area $A_s$, uniform surface temperature $T_s$, and air temperature $T_\infty$ are known.`],
    find: ['Hubungan mana langsung memberi laju konveksi?', 'Which relation directly gives the convection rate?'],
    model: ['Gunakan koefisien rata-rata untuk seluruh permukaan dan beda suhu seragam.', 'Use the mean coefficient over the surface and a uniform temperature difference.'],
    options: [
      o(tex`$q=\bar h A_s(T_s-T_\infty)$`, tex`$q=\bar h A_s(T_s-T_\infty)$`, 'Hubungan ini memakai koefisien konveksi dan beda suhu permukaan terhadap aliran.', 'This relation uses the convection coefficient and the surface-to-stream temperature difference.'),
      o(tex`$q=\bar h(T_s-T_\infty)$`, tex`$q=\bar h(T_s-T_\infty)$`, 'Hasilnya W/m², yaitu fluks. Laju total masih memerlukan luas.', 'The result has units W/m², a flux. Total rate still requires area.'),
      o(tex`$q=k_sA_s(T_s-T_\infty)/L$`, tex`$q=k_sA_s(T_s-T_\infty)/L$`, 'Rumus dinding padat memerlukan lintasan konduksi dan tebal L. Udara luar bukan dinding padat setebal L.', 'The solid-wall law needs a conduction path and thickness L. The external stream is not that solid wall.'),
      o(tex`$q=\sigma A_sT_s^4$`, tex`$q=\sigma A_sT_s^4$`, 'Rumus ini menyatakan emisi benda hitam, bukan konveksi atau radiasi bersih.', 'This relation describes blackbody emission, not convection or net radiation.'),
    ],
    analysis: [tex`Hukum pendinginan Newton memakai beda suhu permukaan dan fluida. Kita cek satuannya: $[\bar h A_s\Delta T]=[\mathrm{W/(m^2K)}][\mathrm{m^2}][\mathrm K]=[\mathrm W]$. Konduksi tetap terjadi di lapisan fluida dekat dinding, tetapi pengaruh aliran sudah masuk ke $\bar h$.`, tex`Newton’s cooling law uses the surface-to-fluid temperature difference. Check the units: $[\bar h A_s\Delta T]=[\mathrm{W/(m^2K)}][\mathrm{m^2}][\mathrm K]=[\mathrm W]$. Conduction still occurs in the fluid next to the wall, while $\bar h$ includes the flow’s effect.`],
    diagramType: 'heat-transfer-diagram', diagram: { model: 'convection' },
  },
  {
    number: 3, module: 1, pattern: 'ht-2024-mc1-q18', demand: 'reasoning',
    title: ['Kalor pada celah vakum', 'Heat across a vacuum gap'],
    known: ['Dua permukaan padat bersuhu berbeda berhadapan dalam vakum ideal.', 'Two solid surfaces at different temperatures face each other across an ideal vacuum.'],
    given: ['Tidak ada penyangga padat di antara kedua permukaan. Keduanya memiliki emisivitas lebih dari nol.', 'No solid support bridges the surfaces. Both surfaces have nonzero emissivity.'],
    find: ['Mekanisme mana dapat memindahkan kalor melintasi celah?', 'Which mechanism can carry heat across the gap?'],
    model: ['Vakum ideal tidak menyediakan fluida atau lintasan padat untuk perpindahan melintasi celah.', 'An ideal vacuum supplies neither fluid nor a solid conduction path across the gap.'],
    options: [
      o('Radiasi.', 'Radiation.', 'Gelombang elektromagnetik dapat membawa energi melalui vakum; materi perantara tidak wajib.', 'Electromagnetic waves can carry energy through a vacuum; a material medium is not required.'),
      o('Konveksi alami.', 'Natural convection.', 'Gaya apung memerlukan fluida. Vakum ideal tidak menyediakan fluida yang dapat bergerak.', 'Buoyancy requires fluid. An ideal vacuum supplies no fluid to move.'),
      o('Konduksi melalui celah.', 'Conduction across the gap.', 'Soal menghapus gas dan jembatan padat; keduanya merupakan lintasan konduksi yang biasa ada.', 'The question removes gas and solid bridges, the usual conduction paths.'),
      o('Tidak ada mekanisme apa pun.', 'No mechanism at all.', 'Menghapus konduksi dan konveksi tidak menghapus pertukaran radiasi.', 'Removing conduction and convection does not remove radiation exchange.'),
    ],
    analysis: ['Mulai dari media yang tersedia. Konduksi melintasi celah memerlukan partikel, dan konveksi memerlukan gerak fluida. Vakum ideal menghapus keduanya. Radiasi tetap mungkin karena energi berpindah lewat gelombang elektromagnetik. Besar kalor bersih selanjutnya bergantung pada suhu, sifat permukaan, dan geometri.', 'Start with the available medium. Conduction across the gap needs particles, and convection needs fluid motion. An ideal vacuum removes both. Radiation remains possible because electromagnetic waves carry energy. The net rate then depends on temperatures, surface properties, and geometry.'],
    diagramType: 'heat-transfer-diagram', diagram: { model: 'radiation' },
  },
  {
    number: 4, module: 1, pattern: 'ht-2024-mc1-q37', demand: 'model',
    title: ['Neraca permukaan tanpa simpanan', 'Surface balance without storage'],
    known: ['Sebuah permukaan tipis menerima kalor dari konduksi dan melepas kalor ke lingkungan.', 'A thin surface receives heat by conduction and loses heat to its surroundings.'],
    given: [tex`Anggap permukaan tidak menyimpan energi. Definisikan $q_{\mathrm{cond,in}}>0$, serta $q_{\mathrm{conv,out}},q_{\mathrm{rad,out}}>0$ untuk kalor keluar.`, tex`The surface stores no energy. Define $q_{\mathrm{cond,in}}>0$ and positive outward rates $q_{\mathrm{conv,out}},q_{\mathrm{rad,out}}$.`],
    find: ['Neraca mana konsisten dengan tanda tersebut?', 'Which balance follows these sign definitions?'],
    model: ['Batas permukaan tidak memiliki massa atau pembangkitan; laju masuk sama dengan jumlah laju keluar.', 'The surface boundary has no mass or generation; incoming rate equals the sum of outgoing rates.'],
    options: [
      o(tex`$q_{\mathrm{cond,in}}=q_{\mathrm{conv,out}}+q_{\mathrm{rad,out}}$`, tex`$q_{\mathrm{cond,in}}=q_{\mathrm{conv,out}}+q_{\mathrm{rad,out}}$`, 'Kalor datang harus meninggalkan permukaan melalui dua mekanisme yang bekerja bersamaan.', 'Incoming heat must leave the surface through the two simultaneous mechanisms.'),
      o(tex`$q_{\mathrm{cond,in}}+q_{\mathrm{conv,out}}+q_{\mathrm{rad,out}}=0$`, tex`$q_{\mathrm{cond,in}}+q_{\mathrm{conv,out}}+q_{\mathrm{rad,out}}=0$`, 'Ketiga besar positif tidak memakai tanda masuk-keluar yang sama. Suku keluar harus dikurangkan.', 'The three positive magnitudes do not share an inward sign convention. Outward terms must be subtracted.'),
      o(tex`$q_{\mathrm{cond,in}}=q_{\mathrm{conv,out}}=q_{\mathrm{rad,out}}$`, tex`$q_{\mathrm{cond,in}}=q_{\mathrm{conv,out}}=q_{\mathrm{rad,out}}$`, 'Konveksi dan radiasi merupakan jalur paralel. Masing-masing dapat membawa bagian berbeda dari kalor datang.', 'Convection and radiation are parallel paths. Each may carry a different part of the incoming heat.'),
      o(tex`$q_{\mathrm{cond,in}}-q_{\mathrm{conv,out}}=mc_p\,dT/dt$ tanpa radiasi.`, tex`$q_{\mathrm{cond,in}}-q_{\mathrm{conv,out}}=mc_p\,dT/dt$ with no radiation.`, 'Suku simpanan bertentangan dengan model permukaan tanpa massa, dan radiasi yang ada justru hilang.', 'The storage term conflicts with the massless-surface model, while the present radiation path disappears.'),
    ],
    analysis: [tex`Tuliskan neraca umum: laju masuk dikurangi laju keluar sama dengan laju simpanan. Soal menetapkan simpanan nol, sehingga

$$
0=q_{\mathrm{cond,in}}-q_{\mathrm{conv,out}}-q_{\mathrm{rad,out}}.
$$

Kita tidak menyamakan kedua laju keluar. Luas yang sama tidak berarti konveksi dan radiasi membawa kalor yang sama.`, tex`Write the balance: incoming rate minus outgoing rate equals storage rate. Storage is zero here, so

$$
0=q_{\mathrm{cond,in}}-q_{\mathrm{conv,out}}-q_{\mathrm{rad,out}}.
$$

We do not equate the two outgoing rates. Sharing an area does not mean convection and radiation carry equal heat.`],
    diagram: { kind: 'surface-balance' }, reviewVisual: true,
  },
  {
    number: 5, module: 1, pattern: 'ht-2024-mc1-q6', demand: 'calculation',
    title: ['Suhu permukaan pemanas', 'Heater surface temperature'],
    known: ['Pemanas mencapai keadaan tunak dan melepas seluruh dayanya lewat satu muka.', 'A heater reaches steady state and releases all its power through one face.'],
    given: [tex`Daya $q=120\,\mathrm W$, luas muka $A=0.040\,\mathrm{m^2}$, $h=50\,\mathrm{W/(m^2K)}$, dan $T_\infty=25^\circ\mathrm C$. Abaikan radiasi.`, tex`Power $q=120\,\mathrm W$, face area $A=0.040\,\mathrm{m^2}$, $h=50\,\mathrm{W/(m^2K)}$, and $T_\infty=25^\circ\mathrm C$. Neglect radiation.`],
    find: ['Berapa suhu muka pemanas?', 'What is the heater face temperature?'],
    model: ['Satu muka konveksi, suhu muka seragam, h tetap, dan tidak ada simpanan atau rugi lain.', 'One convecting face, uniform face temperature, constant h, and no storage or other losses.'],
    options: [
      o(tex`$85^\circ\mathrm C$`, tex`$85^\circ\mathrm C$`, tex`$hA=2\,\mathrm{W/K}$, sehingga $T_s=25+120/2=85^\circ\mathrm C$.`, tex`$hA=2\,\mathrm{W/K}$, so $T_s=25+120/2=85^\circ\mathrm C$.`),
      o(tex`$60^\circ\mathrm C$`, tex`$60^\circ\mathrm C$`, '60 K adalah kenaikan di atas suhu udara. Suhu udara 25°C masih perlu ditambahkan.', '60 K is the rise above air temperature. You still need to add the 25°C ambient temperature.'),
      o(tex`$27.4^\circ\mathrm C$`, tex`$27.4^\circ\mathrm C$`, tex`Hasil ini memakai $q/h$ sebagai beda suhu dan menghilangkan luas. $q/h$ memiliki satuan $\mathrm{m^2K}$.`, tex`This result uses $q/h$ as a temperature difference and omits area. The units of $q/h$ are $\mathrm{m^2K}$.`),
      o(tex`$55^\circ\mathrm C$`, tex`$55^\circ\mathrm C$`, 'Hasil ini menggandakan luas menjadi dua muka. Soal menyatakan hanya satu muka yang melepas kalor.', 'This result doubles the area to two faces. The question specifies one heat-losing face.'),
    ],
    analysis: [tex`Pada keadaan tunak, seluruh daya masuk menjadi konveksi keluar:

$$
120=hA(T_s-T_\infty)=50(0.040)(T_s-25).
$$

Maka $T_s-T_\infty=60\,\mathrm K$ dan $T_s=85^\circ\mathrm C$. Cek balik: $q''=120/0.040=3000\,\mathrm{W/m^2}$, sama dengan $h(85-25)$. Selisih 60 K juga setara selisih 60°C.`, tex`At steady state, all input power leaves by convection:

$$
120=hA(T_s-T_\infty)=50(0.040)(T_s-25).
$$

Thus $T_s-T_\infty=60\,\mathrm K$ and $T_s=85^\circ\mathrm C$. Check: $q''=120/0.040=3000\,\mathrm{W/m^2}$, matching $h(85-25)$. A 60 K difference is also a 60°C difference.`],
    diagram: { kind: 'surface-balance', radiation: 0 },
  },
  {
    number: 6, module: 1, supportingModules: [8], pattern: 'ht-2024-mc1-q16', demand: 'reasoning',
    title: ['Kalor di batas padat dan fluida', 'Heat at a solid-fluid boundary'],
    known: ['Udara mengalir di atas dinding panas tanpa slip atau penembusan dinding.', 'Air flows over a hot wall with no slip or wall penetration.'],
    given: ['Periksa pernyataan: (1) kecepatan fluida tepat di dinding nol; (2) kalor masih dapat melewati dinding; (3) nol kecepatan berarti nol gradien suhu.', 'Check the statements: (1) fluid velocity at the wall is zero; (2) heat can still cross the wall; (3) zero velocity means zero temperature gradient.'],
    find: ['Kombinasi mana benar?', 'Which combination is correct?'],
    model: ['Fluida kontinu dengan kondisi tanpa slip; konduksi molekuler membawa kalor tepat di batas.', 'Continuum fluid with no slip; molecular conduction carries heat at the boundary.'],
    options: [
      o('(1) dan (2).', '(1) and (2).', 'Tanpa slip menentukan kecepatan. Gradien suhu tetap dapat menyebabkan konduksi di lapisan fluida dekat dinding.', 'No slip sets velocity. A temperature gradient can still drive conduction in the fluid next to the wall.'),
      o('(1) dan (3).', '(1) and (3).', 'Pernyataan (3) mencampur kondisi kecepatan dengan kondisi suhu; keduanya tidak sama.', 'Statement (3) confuses a velocity boundary condition with a thermal one; they are independent.'),
      o('(2) dan (3).', '(2) and (3).', 'Pernyataan (3) salah, sedangkan (1) wajib mengikuti kondisi tanpa slip pada soal.', 'Statement (3) is false, while (1) follows the stated no-slip condition.'),
      o('Hanya (1).', 'Only (1).', 'Nol kecepatan tidak menutup konduksi molekuler, sehingga pernyataan (2) juga benar.', 'Zero velocity does not prevent molecular conduction, so statement (2) is also true.'),
    ],
    analysis: [tex`Di dinding, $u=v=0$ menyatakan batas gerak. Batas kalor memakai $q_w''=-k_f(\partial T/\partial y)_w$. Gradien suhu dapat bernilai bukan nol walau kecepatannya nol. Aliran di luar dinding memengaruhi bentuk profil suhu dan akhirnya koefisien konveksi.`, tex`At the wall, $u=v=0$ specifies motion. Heat uses $q_w''=-k_f(\partial T/\partial y)_w$. The temperature gradient can be nonzero even when velocity is zero. Flow away from the wall changes the temperature profile and therefore the convection coefficient.`],
    diagramType: 'heat-transfer-diagram', diagram: { model: 'convection' },
  },
  {
    number: 7, module: 3, pattern: 'ht-2024-mc1-q10', demand: 'reasoning',
    title: ['Membandingkan dua pelat', 'Compare two plates'],
    known: ['Dua pelat memiliki tebal, luas, dan suhu batas yang sama.', 'Two plates have equal thickness, area, and boundary temperatures.'],
    given: [tex`Konduksi tunak 1D tanpa pembangkitan. Konduktivitas pelat B dua kali pelat A: $k_B=2k_A$.`, tex`Steady 1D conduction without generation. Plate B has twice plate A’s conductivity: $k_B=2k_A$.`],
    find: ['Bagaimana laju kalor kedua pelat dibandingkan?', 'How do their heat rates compare?'],
    model: ['Sifat konstan dan beda suhu kedua pelat sama, bukan daya masuk yang sama.', 'Constant properties and equal temperature differences, rather than equal input power.'],
    options: [
      o(tex`$q_B=2q_A$.`, tex`$q_B=2q_A$.`, tex`Pada $A,L,\Delta T$ tetap, $q=kA\Delta T/L$ sebanding dengan k.`, tex`At fixed $A,L,\Delta T$, $q=kA\Delta T/L$ is proportional to k.`),
      o(tex`$q_B=q_A/2$.`, tex`$q_B=q_A/2$.`, 'Tahanan memang menjadi setengah, tetapi laju kalor berbanding terbalik dengan tahanan.', 'Resistance halves, but heat rate is inversely proportional to resistance.'),
      o(tex`$q_B=q_A$.`, tex`$q_B=q_A$.`, 'Suhu batas sama tidak memaksa laju kalor sama bila konduktivitas berbeda.', 'Equal boundary temperatures do not force equal heat rates when conductivities differ.'),
      o(tex`$q_B=4q_A$.`, tex`$q_B=4q_A$.`, 'Hukum konduksi dinding memuat k berpangkat satu, bukan kuadrat.', 'The wall conduction law contains k to the first power, not its square.'),
    ],
    analysis: [tex`Gunakan perbandingan agar besaran yang sama saling hilang:

$$
\frac{q_B}{q_A}=\frac{k_BA\Delta T/L}{k_AA\Delta T/L}=\frac{k_B}{k_A}=2.
$$

Kita menahan suhu batas tetap. Jika justru daya pemanas tetap, perubahan k akan mengubah beda suhu, bukan menggandakan daya.`, tex`Use a ratio so the common quantities cancel:

$$
\frac{q_B}{q_A}=\frac{k_BA\Delta T/L}{k_AA\Delta T/L}=\frac{k_B}{k_A}=2.
$$

We hold boundary temperatures fixed. With fixed heater power instead, changing k would change the temperature drop rather than double the power.`],
    diagram: { kind: 'wall' },
  },
  {
    number: 8, module: 1, supportingModules: [14], pattern: 'ht-2024-mc1-q22', demand: 'reasoning',
    title: ['Permukaan opak menerima radiasi', 'An opaque surface receives radiation'],
    known: ['Permukaan opak menerima radiasi dari lingkungan.', 'An opaque surface receives radiation from its surroundings.'],
    given: [tex`Absorptivitas $\alpha$, reflektivitas $\rho$, dan transmisivitas $\tau$. Periksa: (1) $\tau=0$; (2) $\alpha+\rho=1$; (3) $\alpha=1$ untuk setiap permukaan opak.`, tex`Absorptivity $\alpha$, reflectivity $\rho$, and transmissivity $\tau$. Check: (1) $\tau=0$; (2) $\alpha+\rho=1$; (3) $\alpha=1$ for every opaque surface.`],
    find: ['Kombinasi mana benar?', 'Which combination is correct?'],
    model: ['Sifat mengacu pada radiasi datang yang sama; neraca energi berlaku pada pembagian serap, pantul, dan tembus.', 'Properties refer to the same incident radiation; the balance partitions absorption, reflection, and transmission.'],
    options: [
      o('(1) dan (2).', '(1) and (2).', 'Opak berarti tidak tembus. Bagian datang yang tidak diserap dapat dipantulkan.', 'Opaque means no transmission. The incident portion not absorbed may be reflected.'),
      o('(1) dan (3).', '(1) and (3).', 'Pernyataan (3) hanya cocok untuk penyerap sempurna. Permukaan opak dapat memiliki reflektivitas besar.', 'Statement (3) needs a perfect absorber. An opaque surface can have high reflectivity.'),
      o('(2) dan (3).', '(2) and (3).', 'Pernyataan (3) terlalu kuat, dan (1) justru merupakan syarat opak.', 'Statement (3) is too strong, and (1) is precisely the opaque condition.'),
      o('(1), (2), dan (3).', '(1), (2), and (3).', 'Satu pernyataan salah: opak tidak menjamin semua radiasi terserap.', 'One statement fails: opacity does not ensure complete absorption.'),
    ],
    analysis: [tex`Neraca radiasi datang memberi $\alpha+\rho+\tau=1$. Karena permukaan opak, $\tau=0$ dan $\alpha+\rho=1$. Nilai $\alpha$ masih bisa kurang dari satu. Jangan menukar syarat opak dengan benda hitam, yang menyerap seluruh radiasi datang.`, tex`Incident-radiation conservation gives $\alpha+\rho+\tau=1$. Opacity sets $\tau=0$, leaving $\alpha+\rho=1$. Absorptivity may still be below one. Do not confuse opacity with a blackbody, which absorbs all incident radiation.`],
    diagramType: 'heat-transfer-diagram', diagram: { model: 'radiation' },
  },
  {
    number: 9, module: 1, pattern: 'ht-2024-mc1-q9', demand: 'reasoning',
    title: ['Tanda simpanan energi', 'Sign of energy storage'],
    known: ['Sebuah benda padat menerima daya tetap saat suhunya naik.', 'A solid receives constant power while its temperature rises.'],
    given: [tex`Tidak ada kerja atau aliran massa. Daya masuk $P$ lebih besar daripada laju kalor keluar $q_{\rm out}$.`, tex`There is no work or mass flow. Input power $P$ exceeds the outgoing heat rate $q_{\rm out}$.`],
    find: ['Apa yang dinyatakan neraca energi?', 'What does the energy balance imply?'],
    model: ['Volume kendali meliputi seluruh benda; energi masuk yang belum keluar menambah energi benda.', 'The control volume contains the whole body; input energy not leaving increases stored energy.'],
    options: [
      o(tex`$dU/dt=P-q_{\rm out}>0$.`, tex`$dU/dt=P-q_{\rm out}>0$.`, 'Selisih daya menjadi laju kenaikan energi internal, sesuai pemanasan benda.', 'The power difference raises internal energy, consistent with heating.'),
      o(tex`$dU/dt=0$ karena P tetap.`, tex`$dU/dt=0$ because P is constant.`, 'Masukan tetap tidak berarti keadaan tunak. Suhu baru berhenti berubah bila kalor keluar menyamai daya masuk.', 'Constant input does not imply steady state. Temperature stops changing only when output matches input.'),
      o(tex`$dU/dt=q_{\rm out}-P<0$.`, tex`$dU/dt=q_{\rm out}-P<0$.`, 'Tanda ini membalik arah masuk dan keluar, sehingga memprediksi pendinginan saat energi bertambah.', 'This sign reverses input and output, predicting cooling while energy accumulates.'),
      o(tex`$q_{\rm out}=P$ pada setiap saat.`, tex`$q_{\rm out}=P$ at every instant.`, 'Kesamaan ini hanya berlaku setelah simpanan energi nol; soal memberi kondisi transien.', 'That equality requires zero storage; the question describes a transient.'),
    ],
    analysis: [tex`Neraca seluruh benda memberi $dU/dt=P-q_{\rm out}$. Suhu naik karena energi internal bertambah. Jika suhu benda seragam dan $c_p$ tetap, hubungan itu menjadi $mc_p\,dT/dt=P-q_{\rm out}$. Kita tidak perlu asumsi suhu seragam untuk menentukan tanda $dU/dt$.`, tex`The whole-body balance is $dU/dt=P-q_{\rm out}$. Temperature rises because internal energy increases. For uniform temperature and constant $c_p$, this becomes $mc_p\,dT/dt=P-q_{\rm out}$. We do not need uniform temperature just to determine the sign of $dU/dt$.`],
    diagram: { kind: 'energy-balance' },
  },
  {
    number: 10, module: 3, pattern: 'ht-2024-mc1-q20', demand: 'reasoning',
    title: ['Membedakan laju dan fluks', 'Distinguish heat rate and heat flux'],
    known: ['Laju kalor yang sama melintasi dua penampang dengan luas berbeda.', 'The same heat rate crosses two sections with different areas.'],
    given: [tex`Laju $q$ tetap dan $A_2=2A_1$. Fluks rata-rata didefinisikan $q''=q/A$.`, tex`The rate $q$ is fixed and $A_2=2A_1$. Mean flux is $q''=q/A$.`],
    find: ['Pernyataan mana benar?', 'Which statement is correct?'],
    model: ['Bandingkan fluks rata-rata pada tiap penampang; tidak ada sumber atau simpanan di antaranya.', 'Compare mean flux at each section; no source or storage lies between them.'],
    options: [
      o(tex`$q_2''=q_1''/2$, dengan satuan W/m².`, tex`$q_2''=q_1''/2$, in W/m².`, 'Energi per detik yang sama tersebar pada luas dua kali lebih besar.', 'The same energy per second crosses twice the area.'),
      o(tex`$q_2''=2q_1''$, dengan satuan W/m².`, tex`$q_2''=2q_1''$, in W/m².`, 'Fluks berbanding terbalik dengan luas pada laju tetap, bukan sebanding.', 'Flux is inversely proportional to area at fixed heat rate, not directly proportional.'),
      o(tex`$q_2''=q_1''$, karena q tetap.`, tex`$q_2''=q_1''$, because q is fixed.`, 'Laju yang tetap tidak menjamin fluks tetap bila luas berubah.', 'A fixed heat rate does not imply fixed flux when area changes.'),
      o(tex`$q_2''=q_1''/2$, dengan satuan W.`, tex`$q_2''=q_1''/2$, in W.`, 'Rasionya benar, tetapi W menyatakan laju kalor, bukan fluks.', 'The ratio is correct, but W measures heat rate rather than flux.'),
    ],
    analysis: [tex`Bagi kedua definisi: $q_2''/q_1''=(q/A_2)/(q/A_1)=A_1/A_2=1/2$. Perbedaan ini penting pada silinder dan bola: laju radial dapat tetap saat fluks turun karena luas membesar.`, tex`Divide the definitions: $q_2''/q_1''=(q/A_2)/(q/A_1)=A_1/A_2=1/2$. This distinction matters for cylinders and spheres: radial heat rate can remain constant while flux falls as area grows.`],
    diagram: { kind: 'variable-area' }, reviewVisual: true,
  },
  {
    number: 11, module: 2, pattern: 'ht-2024-mc1-q23', demand: 'reasoning',
    title: ['Makna konduksi tunak', 'Meaning of steady conduction'],
    known: ['Dinding mempertahankan suhu batas panas dan dingin sepanjang waktu.', 'A wall maintains hot and cold boundary temperatures over time.'],
    given: [tex`Periksa: (1) $\partial T/\partial t=0$ saat tunak; (2) semua titik harus memiliki suhu sama; (3) kalor masih dapat mengalir pada keadaan tunak.`, tex`Check: (1) $\partial T/\partial t=0$ at steady state; (2) all points must have equal temperature; (3) heat can still flow at steady state.`],
    find: ['Kombinasi mana benar?', 'Which combination is correct?'],
    model: ['Tunak membatasi perubahan terhadap waktu, bukan perubahan terhadap posisi.', 'Steady state restricts change with time, not change with position.'],
    options: [
      o('(1) dan (3).', '(1) and (3).', 'Profil suhu dapat tetap terhadap waktu sambil mempertahankan gradien ruang yang membawa kalor.', 'A temperature profile can stay fixed in time while retaining a spatial gradient that carries heat.'),
      o('(1) dan (2).', '(1) and (2).', 'Pernyataan (2) menyatakan suhu seragam, yang tidak mengikuti syarat tunak.', 'Statement (2) describes uniform temperature, which does not follow from steady state.'),
      o('Hanya (2).', 'Only (2).', 'Dua batas berbeda suhu justru membuat seluruh dinding tidak mungkin bersuhu sama.', 'Different boundary temperatures prevent the entire wall from having one uniform temperature.'),
      o('(1), (2), dan (3).', '(1), (2), and (3).', 'Pernyataan (2) salah. Jangan menghapus gradien ruang saat menghapus turunan waktu.', 'Statement (2) is false. Do not remove the spatial gradient when removing the time derivative.'),
    ],
    analysis: [tex`Kita perlu membedakan $T(x,t)$ dari $T(x)$. Saat tunak, profil tidak berubah terhadap waktu. Namun, $dT/dx$ dapat tetap bukan nol dan $q_x''=-k\,dT/dx$ tetap mengalir. Benda berada pada neraca laju energi, bukan harus pada suhu seragam.`, tex`Distinguish $T(x,t)$ from $T(x)$. At steady state the profile stops changing with time. Yet $dT/dx$ may remain nonzero, so $q_x''=-k\,dT/dx$ still flows. Energy rates balance; temperature need not be uniform.`],
    diagram: { kind: 'wall' },
  },
  {
    number: 12, module: 2, pattern: 'ht-2024-mc1-q23', demand: 'model',
    title: ['Kapan profil suhu lurus?', 'When is the temperature profile linear?'],
    known: ['Sebuah dinding memiliki luas penampang tetap dan konduksi satu dimensi.', 'A wall has constant cross-sectional area and one-dimensional conduction.'],
    given: [tex`Periksa syarat untuk menjamin $d^2T/dx^2=0$: (1) tunak; (2) tidak ada pembangkitan; (3) k konstan.`, tex`Check the conditions that guarantee $d^2T/dx^2=0$: (1) steady state; (2) no generation; (3) constant k.`],
    find: ['Syarat mana harus dipakai bersama?', 'Which conditions must be used together?'],
    model: ['Turunkan bentuk profil dari persamaan energi, tanpa menganggap k tetap secara diam-diam.', 'Derive the profile from the energy equation without silently assuming constant k.'],
    options: [
      o('(1), (2), dan (3).', '(1), (2), and (3).', tex`Ketiganya mengubah $d(k\,dT/dx)/dx+\dot q_v=\rho c_p\partial T/\partial t$ menjadi $k\,d^2T/dx^2=0$.`, tex`Together they reduce $d(k\,dT/dx)/dx+\dot q_v=\rho c_p\partial T/\partial t$ to $k\,d^2T/dx^2=0$.`),
      o('Hanya (1).', 'Only (1).', 'Keadaan tunak masih dapat memiliki sumber kalor atau k yang berubah terhadap suhu.', 'Steady conduction may still include heat generation or temperature-dependent k.'),
      o('(1) dan (2), tanpa perlu (3).', '(1) and (2), without (3).', tex`Jika k berubah, yang konstan adalah $k\,dT/dx$, bukan selalu gradiennya.`, tex`When k varies, $k\,dT/dx$ is constant, but the gradient need not be.`),
      o('(2) dan (3), tanpa perlu (1).', '(2) and (3), without (1).', 'Simpanan energi transien dapat membuat turunan kedua ruang bukan nol walau tidak ada pembangkitan.', 'Transient storage can require nonzero spatial curvature even without generation.'),
    ],
    analysis: [tex`Mulai dari neraca 1D. Syarat tunak menghapus simpanan, lalu tanpa pembangkitan memberi $d(k\,dT/dx)/dx=0$. Baru setelah k konstan kita memperoleh $d^2T/dx^2=0$ dan $T=C_1x+C_2$. Urutan ini mencegah kita memakai garis lurus pada bahan yang konduktivitasnya berubah kuat.`, tex`Start with the 1D balance. Steady state removes storage; no generation then gives $d(k\,dT/dx)/dx=0$. Only constant k lets us conclude $d^2T/dx^2=0$ and $T=C_1x+C_2$. This sequence prevents a linear-profile assumption for strongly variable conductivity.`],
    diagram: { kind: 'wall' },
  },
  {
    number: 13, module: 2, pattern: 'ht-2024-mc1-q11', demand: 'reasoning',
    title: ['Kelengkungan profil dengan sumber kalor', 'Profile curvature with heat generation'],
    known: ['Dinding datar menghasilkan kalor seragam di dalam volumenya.', 'A plane wall generates heat uniformly within its volume.'],
    given: [tex`Tunak, satu dimensi, $k>0$ konstan, dan $\dot q_v>0$.`, tex`Steady, one-dimensional conditions, constant $k>0$, and $\dot q_v>0$.`],
    find: ['Bagaimana tanda kelengkungan profil suhu?', 'What is the sign of temperature-profile curvature?'],
    model: ['Neraca energi memuat sumber per volume; suhu batas menentukan konstanta, bukan tanda kelengkungan.', 'The energy balance includes volumetric generation; boundary temperatures set constants rather than the curvature sign.'],
    options: [
      o(tex`$d^2T/dx^2=-\dot q_v/k<0$.`, tex`$d^2T/dx^2=-\dot q_v/k<0$.`, 'Sumber positif membuat kurva cekung ke bawah untuk sumbu suhu ke atas.', 'Positive generation makes the curve concave down when temperature points upward.'),
      o(tex`$d^2T/dx^2=+\dot q_v/k>0$.`, tex`$d^2T/dx^2=+\dot q_v/k>0$.`, 'Tanda sumber salah. Persamaan tunak adalah k kali kelengkungan ditambah sumber sama dengan nol.', 'The source sign is reversed. Steady conduction sets k times curvature plus generation equal to zero.'),
      o(tex`$d^2T/dx^2=0$.`, tex`$d^2T/dx^2=0$.`, 'Profil lurus akan menghapus sumber kalor yang justru dinyatakan positif.', 'A linear profile would remove the explicitly positive heat source.'),
      o('Tandanya bergantung pada arah sumbu x.', 'Its sign depends on the x-axis direction.', 'Membalik x mengubah tanda turunan pertama, tetapi tidak mengubah turunan kedua.', 'Reversing x changes the first derivative’s sign but not the second derivative.'),
    ],
    analysis: [tex`Neraca pada elemen kecil memberi $k\,d^2T/dx^2+\dot q_v=0$. Maka kelengkungan negatif dan profil berbentuk parabola. Kita belum boleh menyebut pusat sebagai titik terpanas tanpa syarat batas yang simetris; suhu batas berbeda dapat menggeser maksimum.`, tex`An element balance gives $k\,d^2T/dx^2+\dot q_v=0$. Curvature is negative, giving a parabolic profile. We cannot call the center the hottest point without symmetric boundary conditions; unequal boundary temperatures can shift the maximum.`],
    diagram: { kind: 'generation-wall' }, reviewVisual: true,
  },
  {
    number: 14, module: 3, pattern: 'ht-2024-mc1-q14', demand: 'calculation',
    title: ['Fluks pada dua lapisan', 'Flux through two layers'],
    known: ['Dua lapisan datar tersusun seri dengan kontak sempurna.', 'Two plane layers are in series with perfect contact.'],
    given: [tex`$L_1=0.020\,\mathrm m$, $k_1=0.50\,\mathrm{W/(mK)}$, $L_2=0.030\,\mathrm m$, $k_2=0.15\,\mathrm{W/(mK)}$. Suhu muka luar 100°C dan 28°C.`, tex`$L_1=0.020\,\mathrm m$, $k_1=0.50\,\mathrm{W/(mK)}$, $L_2=0.030\,\mathrm m$, $k_2=0.15\,\mathrm{W/(mK)}$. Outer-face temperatures are 100°C and 28°C.`],
    find: ['Berapa fluks kalor tunak dari panas ke dingin?', 'What is the steady heat flux from hot to cold?'],
    model: ['Konduksi 1D, luas sama, tanpa pembangkitan; suhu muka sudah diberikan sehingga tidak perlu tahanan konveksi tambahan.', 'One-dimensional conduction, equal area, no generation; prescribed face temperatures need no extra convection resistance.'],
    options: [
      o(tex`$300\,\mathrm{W/m^2}$`, tex`$300\,\mathrm{W/m^2}$`, tex`Tahanan per luas $0.020/0.50+0.030/0.15=0.24\,\mathrm{m^2K/W}$, sehingga $q''=72/0.24=300$.`, tex`Area-based resistance is $0.020/0.50+0.030/0.15=0.24\,\mathrm{m^2K/W}$, so $q''=72/0.24=300$.`),
      o(tex`$360\,\mathrm{W/m^2}$`, tex`$360\,\mathrm{W/m^2}$`, 'Nilai ini mengabaikan tahanan lapisan 1 dan hanya membagi 72 K dengan 0.20 m²K/W.', 'This value omits layer 1 and divides 72 K by only 0.20 m²K/W.'),
      o(tex`$1800\,\mathrm{W/m^2}$`, tex`$1800\,\mathrm{W/m^2}$`, 'Nilai ini mengabaikan lapisan 2, yang justru memiliki tahanan terbesar.', 'This value ignores layer 2, which has the largest resistance.'),
      o(tex`$468\,\mathrm{W/m^2}$`, tex`$468\,\mathrm{W/m^2}$`, 'Merata-ratakan k secara aritmetika lalu memakai tebal total tidak mewakili dua tahanan seri.', 'Taking the arithmetic mean of k and using total thickness does not represent series resistances.'),
    ],
    analysis: [tex`Laju dan fluks sama pada kedua lapisan karena tidak ada sumber atau simpanan. Jumlahkan tahanan per luas:

$$
R''_{\rm tot}=\frac{0.020}{0.50}+\frac{0.030}{0.15}=0.24\,\mathrm{m^2K/W},\qquad q''=\frac{100-28}{0.24}=300\,\mathrm{W/m^2}.
$$

Cek suhu kontak: $T_{12}=100-300(0.04)=88^\circ\mathrm C$. Lapisan kedua turun 60 K, sehingga muka dingin kembali 28°C.`, tex`Rate and flux are equal in both layers because there is no generation or storage. Add area-based resistances:

$$
R''_{\rm tot}=\frac{0.020}{0.50}+\frac{0.030}{0.15}=0.24\,\mathrm{m^2K/W},\qquad q''=\frac{100-28}{0.24}=300\,\mathrm{W/m^2}.
$$

Check the interface: $T_{12}=100-300(0.04)=88^\circ\mathrm C$. Layer 2 drops another 60 K, recovering the 28°C cold face.`],
    diagram: { kind: 'composite-wall' }, reviewVisual: true,
  },
  {
    number: 15, module: 3, pattern: 'ht-2024-mc1-q14', demand: 'reasoning',
    title: ['Syarat pada kontak sempurna', 'Perfect-contact conditions'],
    known: ['Dua bahan berbeda bertemu pada bidang datar tanpa tahanan kontak.', 'Two different materials meet at a plane interface without contact resistance.'],
    given: [tex`Tunak, tanpa sumber pada bidang kontak, luas kedua sisi sama. Periksa: (1) suhu kontinu; (2) fluks normal kontinu; (3) gradien suhu selalu sama walau $k_1\ne k_2$.`, tex`Steady state, no interfacial source, equal areas. Check: (1) temperature is continuous; (2) normal flux is continuous; (3) gradients are always equal even if $k_1\ne k_2$.`],
    find: ['Kombinasi mana benar?', 'Which combination is correct?'],
    model: ['Kontak sempurna memberi satu suhu antarmuka; neraca antarmuka memberi fluks kontinu.', 'Perfect contact gives a single interface temperature; its energy balance gives continuous flux.'],
    options: [
      o('(1) dan (2).', '(1) and (2).', 'Suhu dan fluks kontinu, tetapi gradien menyesuaikan k agar fluks pada kedua sisi cocok.', 'Temperature and flux are continuous, but gradients adjust to k so both fluxes match.'),
      o('(1) dan (3).', '(1) and (3).', 'Gradien sama dengan k berbeda biasanya memberi fluks berbeda dan melanggar neraca kontak.', 'Equal gradients with unequal k generally produce unequal fluxes and violate the interface balance.'),
      o('(2) dan (3).', '(2) and (3).', 'Pernyataan (3) salah; pernyataan (1) justru merupakan akibat kontak sempurna.', 'Statement (3) is false; statement (1) follows directly from perfect contact.'),
      o('Hanya (2).', 'Only (2).', 'Loncatan suhu memerlukan tahanan kontak atau model antarmuka lain, yang soal ini hapus.', 'A temperature jump requires contact resistance or another interface model, which the question excludes.'),
    ],
    analysis: [tex`Dengan satu arah normal yang sama, $-k_1(dT/dx)_1=-k_2(dT/dx)_2$. Karena itu, gradien pada bahan yang k-nya lebih kecil memiliki besar lebih tinggi untuk fluks yang sama. Tahanan kontak nol juga memberi $T_{1,\rm int}=T_{2,\rm int}$. Garis suhu dapat berubah kemiringan tanpa meloncat.`, tex`Using the same normal direction, $-k_1(dT/dx)_1=-k_2(dT/dx)_2$. The lower-k material therefore needs a larger gradient magnitude to carry the same flux. Zero contact resistance also gives $T_{1,\rm int}=T_{2,\rm int}$. The profile can change slope without jumping.`],
    diagram: { kind: 'composite-wall' },
  },
  {
    number: 16, module: 2, pattern: 'ht-2024-mc1-q15', demand: 'model',
    title: ['Menyederhanakan konduksi silinder', 'Simplify cylindrical conduction'],
    known: ['Silinder berongga panjang memiliki bahan, suhu awal, dan suhu batas yang seragam sepanjang sumbu dan keliling.', 'A long hollow cylinder has material, initial temperature, and boundary temperatures uniform along its axis and circumference.'],
    given: ['Periksa tiga pernyataan berikut.\n\n(1) Jauh dari ujung, model radial 1D masuk akal.\n\n(2) Ketergantungan terhadap sudut boleh dihapus.\n\n(3) Sifat tunak otomatis mengikuti geometri panjang.', 'Check these three statements.\n\n(1) Far from the ends, radial 1D conduction is reasonable.\n\n(2) Angular dependence can be removed.\n\n(3) Long geometry automatically implies steady state.'],
    find: ['Kombinasi mana benar?', 'Which combination is correct?'],
    model: ['Geometri dan kondisi batas menghapus variasi aksial dan sudut; keadaan tunak memerlukan informasi waktu tersendiri.', 'Geometry and boundary conditions remove axial and angular variations; steady state needs separate time information.'],
    options: [
      o('(1) dan (2).', '(1) and (2).', 'Keseragaman sepanjang sumbu dan sudut mendukung model radial, tanpa menentukan apakah suhu masih berubah terhadap waktu.', 'Axial and angular uniformity support a radial model without deciding whether temperature still changes in time.'),
      o('(1), (2), dan (3).', '(1), (2), and (3).', 'Silinder panjang tetap dapat mengalami pemanasan transien; panjang tidak menghapus simpanan energi.', 'A long cylinder can still heat transiently; length does not remove energy storage.'),
      o('Hanya (3).', 'Only (3).', 'Geometri memberi petunjuk dimensi ruang, bukan bukti suhu tidak berubah terhadap waktu.', 'Geometry guides spatial dimensions, not whether temperature stops changing with time.'),
      o('Hanya (1).', 'Only (1).', 'Suhu batas seragam di keliling juga mendukung penghapusan variasi sudut pada bahan seragam.', 'Circumferentially uniform boundaries also justify removing angular variation in a uniform material.'),
    ],
    analysis: [tex`Dengan bahan dan kondisi awal yang juga seragam di arah sumbu serta sudut, kita dapat memakai $T=T(r,t)$. Untuk memperoleh $T=T(r)$, masih perlu keadaan tunak. Memisahkan kedua keputusan ini membantu memilih persamaan sebelum membuang suku.`, tex`With material and initial conditions also uniform axially and angularly, we may use $T=T(r,t)$. Reaching $T=T(r)$ still needs steady state. Keeping these decisions separate helps us choose the equation before dropping terms.`],
    diagram: { kind: 'cylinder' },
  },
  {
    number: 17, module: 2, pattern: 'ht-2024-mc1-q27', demand: 'model',
    title: ['Kondisi batas konveksi di sisi kanan', 'Convection boundary on the right face'],
    known: ['Dinding menempati 0 ≤ x ≤ L dan melepas kalor dari sisi kanannya.', 'A wall occupies 0 ≤ x ≤ L and loses heat from its right face.'],
    given: [tex`Arah +x keluar dari benda di $x=L$. Fluida bersuhu $T_\infty<T(L)$, dengan koefisien h.`, tex`The +x direction points outward at $x=L$. The fluid has $T_\infty<T(L)$ and coefficient h.`],
    find: ['Kondisi batas mana memakai arah yang benar?', 'Which boundary condition uses the correct direction?'],
    model: ['Fluks konduksi keluar sama dengan fluks konveksi keluar pada permukaan tanpa simpanan.', 'Outward conduction flux equals outward convection flux at a surface without storage.'],
    options: [
      o(tex`$-kT'(L)=h[T(L)-T_\infty]$`, tex`$-kT'(L)=h[T(L)-T_\infty]$`, 'Sisi kanan kedua persamaan positif untuk permukaan panas; gradien di sisi kanan bernilai negatif.', 'The right side is positive for a hot surface; the right-face temperature gradient is negative.'),
      o(tex`$kT'(L)=h[T(L)-T_\infty]$`, tex`$kT'(L)=h[T(L)-T_\infty]$`, 'Tanda minus Fourier hilang, sehingga arah kalor menjadi salah pada muka kanan.', 'The Fourier minus sign is missing, reversing the heat direction at the right face.'),
      o(tex`$T(L)=T_\infty$ untuk setiap h hingga.`, tex`$T(L)=T_\infty$ for every finite h.`, 'Pada h hingga, beda suhu diperlukan untuk fluks konveksi bukan nol.', 'A finite h needs a temperature difference for nonzero convection flux.'),
      o(tex`$T'(L)=0$ karena dinding tidak ditembus fluida.`, tex`$T'(L)=0$ because fluid cannot penetrate the wall.`, 'Tidak tembus massa tidak sama dengan adiabatik; kalor masih dapat melewati batas.', 'No mass penetration is not an adiabatic condition; heat can still cross the boundary.'),
    ],
    analysis: [tex`Tentukan normal keluar sebelum menulis tanda. Di muka kanan, normal keluar sama dengan +x, sehingga $q_{\rm out}''=-kT'(L)$. Hukum Newton memberi $q_{\rm out}''=h[T(L)-T_\infty]$. Samakan kedua fluks karena permukaan tidak menyimpan energi.`, tex`Choose the outward normal before assigning signs. At the right face it is +x, so $q_{\rm out}''=-kT'(L)$. Newton’s law gives $q_{\rm out}''=h[T(L)-T_\infty]$. Equate the fluxes because the surface stores no energy.`],
    diagram: { kind: 'convective-wall' }, reviewVisual: true,
  },
  {
    number: 18, module: 2, pattern: 'ht-2024-mc1-q32', demand: 'reasoning',
    title: ['Batas pada bidang tengah', 'Condition at the midplane'],
    known: ['Dinding setebal 2L berada pada keadaan tunak dengan sifat, sumber kalor, dan kondisi batas yang simetris.', 'A wall of thickness 2L is at steady state with symmetric properties, generation, and boundary conditions.'],
    given: ['Koordinat x = 0 berada di bidang tengah. Tidak ada sumber kalor berupa lembaran tepat di bidang itu.', 'Coordinate x = 0 lies at the midplane. There is no sheet heat source at that plane.'],
    find: ['Kondisi apa berlaku di bidang tengah?', 'What condition holds at the midplane?'],
    model: ['Simetri membuat profil suhu genap terhadap x; turunan normal di bidang tengah nol.', 'Symmetry makes the temperature profile even in x; its midplane normal derivative is zero.'],
    options: [
      o(tex`$dT/dx=0$ pada $x=0$.`, tex`$dT/dx=0$ at $x=0$.`, 'Gradien nol memberi fluks melintasi bidang simetri nol; kalor dapat keluar ke kedua sisi.', 'Zero gradient gives zero flux across the symmetry plane; heat can still leave both outer faces.'),
      o(tex`$T(0)=0^\circ\mathrm C$.`, tex`$T(0)=0^\circ\mathrm C$.`, 'Simetri tidak menentukan nilai suhu mutlak. Nilainya mengikuti sumber dan kondisi batas luar.', 'Symmetry does not set an absolute temperature. Sources and outer boundaries determine it.'),
      o(tex`$T(0)=T_\infty$.`, tex`$T(0)=T_\infty$.`, 'Bidang tengah tidak harus setimbang dengan fluida luar; pada pembangkitan positif biasanya lebih panas.', 'The midplane need not match the external fluid; with positive generation it is usually hotter.'),
      o('Tidak ada kalor yang keluar dari dinding.', 'No heat leaves the wall.', 'Fluks nol hanya berlaku melintasi bidang tengah, bukan pada dua permukaan luar.', 'Zero flux applies across the midplane, not at the two outer surfaces.'),
    ],
    analysis: [tex`Simetri berarti $T(x)=T(-x)$. Di pusat profil yang halus, kemiringan harus nol: $T'(0)=0$. Hukum Fourier kemudian memberi $q_x''(0)=0$. Kita tetap perlu kondisi batas pada $x=L$ untuk menentukan suhu.`, tex`Symmetry means $T(x)=T(-x)$. A smooth symmetric profile has zero central slope: $T'(0)=0$. Fourier’s law then gives $q_x''(0)=0$. We still need the boundary condition at $x=L$ to determine temperature.`],
    diagram: { kind: 'generation-wall', symmetric: 1 },
  },
  {
    number: 19, module: 2, pattern: 'ht-2024-mc1-q39', demand: 'reasoning',
    title: ['Letak suhu maksimum', 'Location of maximum temperature'],
    known: ['Dinding berpembangkit seragam memiliki suhu muka kiri dan kanan yang berbeda.', 'A uniformly generating wall has unequal left and right face temperatures.'],
    given: [tex`Tunak, k konstan, $0\le x\le L$, $T(0)=T_1$, $T(L)=T_2>T_1$, dan $\dot q_v>0$.`, tex`Steady state, constant k, $0\le x\le L$, $T(0)=T_1$, $T(L)=T_2>T_1$, and $\dot q_v>0$.`],
    find: ['Pernyataan mana selalu tepat?', 'Which statement is always valid?'],
    model: ['Periksa titik stasioner dan batas domain; sumber positif tidak menjamin maksimum berada di pusat atau di dalam.', 'Check the stationary point and domain boundaries; positive generation does not guarantee a central or interior maximum.'],
    options: [
      o('Cari titik gradien nol, lalu periksa apakah titiknya berada di dalam dinding.', 'Find the zero-gradient point, then check whether it lies inside the wall.', 'Akar gradien dapat berada di luar domain. Jika demikian, maksimum terjadi pada salah satu batas.', 'The gradient root may lie outside the domain. In that case a boundary holds the maximum.'),
      o('Maksimum selalu berada pada x = L/2.', 'The maximum is always at x = L/2.', 'Suhu batas yang tidak sama mematahkan simetri; posisi maksimum dapat bergeser.', 'Unequal boundary temperatures break symmetry, so the maximum can shift.'),
      o('Maksimum selalu tepat di muka kanan.', 'The maximum is always at the right face.', 'Pembangkitan cukup kuat dapat membuat bagian dalam lebih panas daripada kedua muka.', 'Sufficiently strong generation can make the interior hotter than both faces.'),
      o('Maksimum tidak mungkin lebih tinggi daripada T₂.', 'The maximum cannot exceed T₂.', 'Kesimpulan itu cocok untuk dinding tanpa sumber; sumber internal dapat menaikkan suhu di atas kedua batas.', 'That conclusion fits a source-free wall; internal generation can raise the temperature above both boundaries.'),
    ],
    analysis: [tex`Integrasi persamaan dinding memberi

$$
T(x)=T_1+\frac{T_2-T_1}{L}x+\frac{\dot q_v}{2k}x(L-x).
$$

Dari $T'(x_*)=0$, kita dapatkan $x_*=L/2+k(T_2-T_1)/(\dot q_vL)$. Maksimum bergeser ke arah muka yang lebih panas. Jika $x_*>L$, profil terus naik dalam domain dan maksimum berada di $x=L$.`, tex`Integrating the wall equation gives

$$
T(x)=T_1+\frac{T_2-T_1}{L}x+\frac{\dot q_v}{2k}x(L-x).
$$

Setting $T'(x_*)=0$ gives $x_*=L/2+k(T_2-T_1)/(\dot q_vL)$. The maximum shifts toward the warmer face. If $x_*>L$, the profile rises throughout the domain and the maximum lies at $x=L$.`],
    diagram: { kind: 'generation-wall', asymmetric: 1 }, reviewVisual: true,
  },
  {
    number: 20, module: 2, pattern: 'ht-2024-mc1-q25', demand: 'model',
    title: ['Tahanan dan sumber di dalam dinding', 'Resistance with internal generation'],
    known: ['Dinding datar menghasilkan kalor seragam dan melepas kalor melalui kedua muka.', 'A plane wall generates heat uniformly and loses heat through both faces.'],
    given: [tex`Tunak, k konstan, dan $\dot q_v>0$. Seseorang memakai satu laju konstan $q=kA(T_1-T_2)/L$ untuk seluruh dinding.`, tex`Steady state, constant k, and $\dot q_v>0$. A calculation uses one constant rate $q=kA(T_1-T_2)/L$ throughout the wall.`],
    find: ['Apa masalah utama pendekatan itu?', 'What is the main problem with that approach?'],
    model: ['Sumber internal harus masuk neraca setiap bagian; laju konduksi dapat berubah terhadap posisi.', 'Internal generation must enter each local balance; conduction rate can vary with position.'],
    options: [
      o('Satu laju seri menghapus tambahan kalor dari sumber internal.', 'A single series rate omits heat added by the internal source.', tex`Neraca memberi $dq_x/dx=\dot q_vA$, sehingga q bukan konstanta.`, tex`The balance gives $dq_x/dx=\dot q_vA$, so q is not constant.`),
      o('Tahanan termal tidak boleh memiliki satuan K/W.', 'Thermal resistance cannot have units K/W.', 'K/W justru satuan benar. Masalahnya berasal dari model sumber, bukan satuan tahanan.', 'K/W is the correct unit. The problem is source modeling, not resistance units.'),
      o('Hukum Fourier tidak berlaku bila ada pembangkitan.', 'Fourier’s law fails whenever generation exists.', 'Hukum Fourier lokal tetap berlaku; bentuk profil dan laju lokal harus mengikuti sumber.', 'The local Fourier law still applies; the profile and local rate must include generation.'),
      o('Suhu kedua muka harus sama karena tunak.', 'Both face temperatures must match at steady state.', 'Tunak hanya menghapus perubahan waktu. Kedua muka dapat tetap berbeda suhu.', 'Steady state removes time variation only. The face temperatures can remain different.'),
    ],
    analysis: [tex`Pada elemen setebal dx, $q_x(x)-q_x(x+dx)+\dot q_vA\,dx=0$. Maka $dq_x/dx=\dot q_vA$. Kita boleh memakai rangkaian yang memuat sumber dengan benar, tetapi satu tahanan tanpa sumber tidak mewakili seluruh dinding. Untuk batas simetris, bahkan arah laju ke kiri dan kanan berbeda.`, tex`For an element of thickness dx, $q_x(x)-q_x(x+dx)+\dot q_vA\,dx=0$. Thus $dq_x/dx=\dot q_vA$. A network can include a source explicitly, but one source-free resistance does not represent the full wall. With symmetric boundaries, heat even travels in opposite directions on each side.`],
    diagram: { kind: 'generation-wall' },
  },
  {
    number: 21, module: 3, pattern: 'ht-2024-mc1-q20', demand: 'calculation',
    title: ['Tebal yang setara tahanan kontak', 'Thickness equivalent to contact resistance'],
    known: ['Tahanan kontak ingin dibandingkan dengan satu lapisan padat yang memiliki luas sama.', 'A contact resistance is compared with a solid layer of the same area.'],
    given: [tex`Tahanan kontak per luas $R_c''=2.0\times10^{-4}\,\mathrm{m^2K/W}$ dan $k=0.25\,\mathrm{W/(mK)}$.`, tex`Area-based contact resistance $R_c''=2.0\times10^{-4}\,\mathrm{m^2K/W}$ and $k=0.25\,\mathrm{W/(mK)}$.`],
    find: ['Berapa tebal lapisan setaranya?', 'What is the equivalent layer thickness?'],
    model: ['Samakan tahanan per luas lapisan L/k dengan tahanan kontak; tebal setara tidak berarti kontak benar-benar berisi bahan ini.', 'Equate the layer’s area-based resistance L/k to contact resistance; equivalent thickness does not imply this material is actually present.'],
    options: [
      o(tex`$0.050\,\mathrm{mm}$`, tex`$0.050\,\mathrm{mm}$`, tex`$L=kR_c''=5.0\times10^{-5}\,\mathrm m=0.050\,\mathrm{mm}$.`, tex`$L=kR_c''=5.0\times10^{-5}\,\mathrm m=0.050\,\mathrm{mm}$.`),
      o(tex`$0.80\,\mathrm{mm}$`, tex`$0.80\,\mathrm{mm}$`, tex`Membagi $R_c''$ dengan k membalik hubungan $R''=L/k$ dan juga merusak satuan.`, tex`Dividing $R_c''$ by k reverses $R''=L/k$ and gives the wrong units.`),
      o(tex`$0.000050\,\mathrm{mm}$`, tex`$0.000050\,\mathrm{mm}$`, 'Nilai dalam meter belum dikalikan 1000 saat diubah ke milimeter.', 'The value in meters has not been multiplied by 1000 to convert to millimeters.'),
      o(tex`$50\,\mathrm{mm}$`, tex`$50\,\mathrm{mm}$`, 'Konversi meter ke milimeter kelebihan faktor 1000; hasil sebenarnya 0.050 mm.', 'The meter-to-millimeter conversion has an extra factor of 1000; the result is 0.050 mm.'),
    ],
    analysis: [tex`Tahanan per luas lapisan adalah $R''=L/k$. Kita balik hubungan itu:

$$
L=kR_c''=(0.25)(2.0\times10^{-4})=5.0\times10^{-5}\,\mathrm m=0.050\,\mathrm{mm}.
$$

Satuan memberi $(\mathrm{W/(mK)})(\mathrm{m^2K/W})=\mathrm m$. Cek ini juga menolak pilihan yang membagi tahanan dengan k.`, tex`A layer’s area-based resistance is $R''=L/k$. Rearranging gives

$$
L=kR_c''=(0.25)(2.0\times10^{-4})=5.0\times10^{-5}\,\mathrm m=0.050\,\mathrm{mm}.
$$

The units give $(\mathrm{W/(mK)})(\mathrm{m^2K/W})=\mathrm m$. This check also rejects dividing resistance by k.`],
    diagram: { kind: 'contact' },
  },
  {
    number: 22, module: 3, pattern: 'ht-2024-mc1-q24', demand: 'reasoning',
    title: ['Mengubah urutan lapisan', 'Reorder wall layers'],
    known: ['Dua lapisan datar ditukar urutannya di antara dua muka bersuhu tetap. Bandingkan keadaan tunak sebelum dan sesudah pertukaran.', 'Two plane layers exchange positions between fixed-temperature outer faces. Compare the steady states before and after the change.'],
    given: [tex`Luas A sama; $L_1,L_2,k_1,k_2$ tetap; k tidak bergantung suhu; kontak sempurna; tidak ada sumber.`, tex`Equal area A; fixed $L_1,L_2,k_1,k_2$; temperature-independent k; perfect contact; no generation.`],
    find: ['Apa yang terjadi pada laju kalor total?', 'What happens to the total heat rate?'],
    model: ['Dua tahanan seri ideal hanya dijumlahkan; sifat yang bergantung suhu atau kontak tidak masuk model.', 'The two ideal series resistances add; temperature-dependent properties and contact changes are excluded.'],
    options: [
      o('Tetap sama.', 'It stays the same.', tex`Jumlah $L_1/(k_1A)+L_2/(k_2A)$ tidak berubah saat urutan ditukar.`, tex`The sum $L_1/(k_1A)+L_2/(k_2A)$ is unchanged when order reverses.`),
      o('Selalu turun bila k kecil berada di sisi panas.', 'It always falls when the lower-k layer is on the hot side.', 'Pada k tetap, posisi lapisan tidak mengubah jumlah tahanan seri.', 'At constant k, layer position does not change the sum of series resistances.'),
      o('Selalu naik bila lapisan tebal berada di sisi panas.', 'It always rises when the thicker layer is on the hot side.', 'Tebal masuk sebagai tahanan, tetapi urutannya tidak mengubah jumlahnya.', 'Thickness enters resistance, but ordering does not change the sum.'),
      o('Menjadi nol karena kedua lapisan saling menahan.', 'It becomes zero because the layers oppose each other.', 'Tahanan positif menambah besar hambatan, bukan menghapus beda suhu penggerak.', 'Positive resistances increase opposition without removing the driving temperature difference.'),
    ],
    analysis: [tex`Kita gunakan $q=\Delta T/[L_1/(k_1A)+L_2/(k_2A)]$. Penjumlahan tahanan tidak bergantung urutan. Suhu pada antarmuka dapat berubah karena penurunan suhu lapisan pertama berubah. Kesimpulan laju tetap memerlukan semua batas model yang soal nyatakan.`, tex`Use $q=\Delta T/[L_1/(k_1A)+L_2/(k_2A)]$. The resistance sum does not depend on order. Interface temperature can change because the first layer’s temperature drop changes. Equal heat rate requires the assumptions stated in the question.`],
    diagram: { kind: 'composite-wall' },
  },
  {
    number: 23, module: 3, pattern: 'ht-2024-mc1-q5', demand: 'reasoning',
    title: ['Profil radial silinder', 'Radial cylindrical profile'],
    known: ['Kalor mengalir radial melalui dinding silinder berongga.', 'Heat flows radially through a hollow cylindrical wall.'],
    given: [tex`Tunak, k konstan, tanpa pembangkitan, panjang L tetap, $r_o>r_i>0$.`, tex`Steady state, constant k, no generation, fixed length L, and $r_o>r_i>0$.`],
    find: ['Bentuk mana sesuai untuk tahanan konduksi?', 'Which expression gives conduction resistance?'],
    model: ['Luas radial berubah sebagai 2πrL, sehingga integrasi memakai dr/r.', 'Radial area varies as 2πrL, so integration involves dr/r.'],
    options: [
      o(tex`$R=\ln(r_o/r_i)/(2\pi kL)$`, tex`$R=\ln(r_o/r_i)/(2\pi kL)$`, 'Logaritma mengikuti perubahan luas sepanjang radius; argumennya rasio tanpa satuan.', 'The logarithm follows the radial area change; its argument is dimensionless.'),
      o(tex`$R=(r_o-r_i)/(k\,2\pi r_iL)$ sebagai hasil tepat.`, tex`$R=(r_o-r_i)/(k\,2\pi r_iL)$ as an exact result.`, 'Memakai luas dalam tetap hanya pendekatan dinding tipis, bukan hasil tepat untuk tebal bebas.', 'Using constant inner area is only a thin-wall approximation, not an exact general result.'),
      o(tex`$R=\ln(r_i/r_o)/(2\pi kL)$`, tex`$R=\ln(r_i/r_o)/(2\pi kL)$`, 'Rasio terbalik membuat tahanan negatif, padahal r luar lebih besar dari r dalam.', 'Reversing the ratio makes resistance negative although the outer radius is larger.'),
      o(tex`$R=2\pi kL/\ln(r_o/r_i)$`, tex`$R=2\pi kL/\ln(r_o/r_i)$`, 'Ekspresi ini konduktansi dengan satuan W/K, kebalikan tahanan.', 'This expression gives conductance in W/K, the reciprocal of resistance.'),
    ],
    analysis: [tex`Hukum Fourier radial memberi $q=-k(2\pi rL)\,dT/dr$. Pada laju q tetap, integrasi dari $r_i$ ke $r_o$ memberi $T_i-T_o=q\ln(r_o/r_i)/(2\pi kL)$. Jadi profil suhu berbentuk logaritmik, bukan lurus terhadap r.`, tex`Radial Fourier conduction gives $q=-k(2\pi rL)\,dT/dr$. At constant q, integrating from $r_i$ to $r_o$ yields $T_i-T_o=q\ln(r_o/r_i)/(2\pi kL)$. The temperature profile is logarithmic rather than linear in r.`],
    diagram: { kind: 'cylinder' },
  },
  {
    number: 24, module: 4, pattern: 'ht-2024-mc1-q5', demand: 'reasoning',
    title: ['Menambah insulasi pada silinder kecil', 'Add insulation to a small cylinder'],
    known: ['Pipa panas kecil mulai diberi insulasi, sementara suhu permukaan dalam tetap. Bandingkan keadaan tunak pada tiap ketebalan.', 'A small hot pipe receives insulation while its inner-surface temperature stays fixed. Compare steady states at each thickness.'],
    given: [tex`Konduktivitas insulasi k dan h luar tetap. Radius luar awal masih lebih kecil daripada $k/h$. Abaikan radiasi.`, tex`Insulation conductivity k and external h remain fixed. The initial outer radius is below $k/h$. Neglect radiation.`],
    find: ['Apa dampak penambahan tipis insulasi terhadap kalor keluar?', 'How does a small insulation addition affect heat loss?'],
    model: ['Beda suhu penggerak tetap; perubahan tahanan konduksi dan konveksi harus dihitung bersama.', 'The driving temperature difference is fixed; conduction and convection resistance changes must be considered together.'],
    options: [
      o('Kalor keluar bertambah.', 'Heat loss increases.', 'Di bawah radius kritis, penurunan tahanan konveksi lebih besar daripada kenaikan tahanan konduksi.', 'Below the critical radius, convection resistance falls more than conduction resistance rises.'),
      o('Kalor keluar pasti berkurang.', 'Heat loss must decrease.', 'Kesimpulan ini mengabaikan luas konveksi yang membesar pada silinder kecil.', 'This conclusion ignores the increasing convection area of the small cylinder.'),
      o('Kalor keluar tidak berubah.', 'Heat loss stays constant.', 'Soal menetapkan suhu, bukan daya tetap. Perubahan tahanan mengubah laju kalor.', 'The question fixes temperature, not power. A resistance change alters heat rate.'),
      o('Kalor berubah arah menuju pipa.', 'Heat reverses direction toward the pipe.', 'Penambahan insulasi tidak membalik beda suhu antara pipa panas dan lingkungan dingin.', 'Adding insulation does not reverse the temperature difference between the hot pipe and cooler surroundings.'),
    ],
    analysis: [tex`Tahanan total berubah menurut

$$
\frac{dR}{dr_o}=\frac{1}{2\pi Lr_o}\left(\frac1k-\frac1{hr_o}\right).
$$

Untuk $r_o<k/h$, turunan negatif. Tahanan turun dan, pada beda suhu tetap, $q=\Delta T/R$ naik. Pernyataan ini berlaku untuk kenaikan radius yang masih di bawah radius kritis.`, tex`Total resistance varies as

$$
\frac{dR}{dr_o}=\frac{1}{2\pi Lr_o}\left(\frac1k-\frac1{hr_o}\right).
$$

For $r_o<k/h$, the derivative is negative. Resistance falls, so $q=\Delta T/R$ rises at fixed temperature difference. This trend applies while the increased radius remains below the critical radius.`],
    diagram: { kind: 'cylinder' }, reviewVisual: true,
  },
  {
    number: 25, module: 4, pattern: 'ht-2024-mc1-q38', demand: 'reasoning',
    title: ['Radius kritis pada daya tetap', 'Critical radius at fixed power'],
    known: ['Kawat panjang menghasilkan daya listrik tetap dan mencapai keadaan tunak.', 'A long wire generates fixed electrical power and reaches steady state.'],
    given: [tex`Seluruh daya keluar melalui insulasi dan konveksi. k, h, dan suhu udara tetap. Radius luar dinaikkan menuju $r_{\rm cr}=k/h$ dari bawah.`, tex`All power leaves through insulation and convection. k, h, and air temperature stay fixed. Outer radius increases toward $r_{\rm cr}=k/h$ from below.`],
    find: ['Besaran mana turun?', 'Which quantity decreases?'],
    model: ['Daya tetap menentukan kalor total; tahanan menentukan kenaikan suhu kawat terhadap udara.', 'Fixed power sets total heat rate; resistance sets the wire-to-air temperature rise.'],
    options: [
      o('Suhu permukaan logam relatif terhadap udara.', 'The metal-surface temperature above ambient.', tex`Tahanan turun, sehingga $T_i-T_\infty=P R_{\rm tot}$ turun pada P tetap.`, tex`Resistance falls, so $T_i-T_\infty=P R_{\rm tot}$ falls at fixed P.`),
      o('Daya kalor total yang keluar.', 'The total outgoing heat rate.', 'Pada keadaan tunak, kalor keluar tetap sama dengan daya listrik yang diberikan.', 'At steady state, outgoing heat still equals the specified electrical power.'),
      o('Radius kritis k/h.', 'The critical radius k/h.', 'k dan h tetap, sehingga radius kritis tidak berubah saat ketebalan diubah.', 'k and h are fixed, so critical radius does not change when thickness changes.'),
      o('Suhu udara luar.', 'The external air temperature.', 'Suhu udara merupakan kondisi batas tetap, bukan hasil dari perhitungan kawat.', 'Air temperature is a fixed boundary condition rather than a wire-calculation result.'),
    ],
    analysis: [tex`Hati-hati membedakan kendali suhu dan kendali daya. Untuk kawat ini, $q=P$ mengikuti neraca energi. Pada radius di bawah $k/h$, penambahan insulasi menurunkan tahanan total. Akibatnya, beda suhu yang diperlukan untuk melepas P ikut turun. Klaim “kalor bertambah” hanya cocok bila suhu logam tetap.`, tex`Watch the difference between fixed temperature and fixed power. Here the energy balance fixes $q=P$. Below $k/h$, adding insulation lowers total resistance. The temperature difference needed to reject P therefore falls. An increase in heat rate would require fixed metal temperature instead.`],
    diagramType: 'heat-transfer-diagram', diagram: { model: 'wire3d' }, reviewVisual: true,
  },
  {
    number: 26, module: 2, pattern: 'ht-2025-e1-q1', demand: 'reasoning',
    title: ['Pengaruh ukuran bola berpembangkit', 'Size effect in a generating sphere'],
    known: ['Bola pejal menghasilkan kalor seragam dan memiliki suhu permukaan tetap.', 'A solid sphere generates heat uniformly at fixed surface temperature.'],
    given: [tex`Tunak, k dan $\dot q_v$ tetap. Selisih pusat terhadap permukaan adalah $\Delta T_c=\dot q_vR^2/(6k)$. Radius baru menjadi 2R.`, tex`Steady state, fixed k and $\dot q_v$. The center-to-surface rise is $\Delta T_c=\dot q_vR^2/(6k)$. The new radius is 2R.`],
    find: ['Bagaimana selisih suhu pusat dan permukaan berubah?', 'How does the center-to-surface temperature rise change?'],
    model: ['Bandingkan selisih terhadap permukaan pada pembangkitan per volume tetap, bukan daya total tetap.', 'Compare the rise above the surface at fixed volumetric generation, not fixed total power.'],
    options: [
      o('Menjadi empat kali.', 'It becomes four times as large.', 'Selisih suhu mengikuti kuadrat radius saat pembangkitan per volume dan k tetap.', 'The rise scales with radius squared at fixed volumetric generation and k.'),
      o('Menjadi dua kali.', 'It doubles.', 'Faktor dua hanya mengikuti radius berpangkat satu; hubungan yang diberikan memuat R².', 'A factor of two follows a first-power radius relation; the given expression contains R².'),
      o('Tetap sama karena suhu permukaan tetap.', 'It stays fixed because surface temperature is fixed.', 'Suhu permukaan tetap tidak menetapkan gradien atau suhu pusat saat ukuran berubah.', 'Fixed surface temperature does not fix the gradient or center temperature when size changes.'),
      o('Menjadi delapan kali.', 'It becomes eight times as large.', 'Daya total mengikuti volume R³, tetapi selisih suhu pusat mengikuti R².', 'Total power scales with volume R³, but the center temperature rise scales with R².'),
    ],
    analysis: [tex`Kita bandingkan selisih, bukan suhu Celsius mutlak: $\Delta T_{c,\rm baru}/\Delta T_{c,\rm awal}=(2R)^2/R^2=4$. Daya total memang naik delapan kali karena volume membesar. Luas pelepasan juga berubah, sehingga faktor daya itu tidak langsung menjadi faktor kenaikan suhu pusat.`, tex`Compare temperature rises, not absolute Celsius readings: $\Delta T_{c,\rm new}/\Delta T_{c,\rm old}=(2R)^2/R^2=4$. Total power rises eightfold because volume grows. Heat-transfer area also changes, so the power factor is not the center-temperature-rise factor.`],
    diagramType: 'heat-transfer-diagram', diagram: { model: 'sphere3d' },
  },
  {
    number: 27, module: 4, pattern: 'ht-2024-mc1-q7', demand: 'reasoning',
    title: ['Efisiensi dan manfaat sirip', 'Fin efficiency and usefulness'],
    known: ['Sirip pasif berada pada keadaan tunak dengan suhu pangkal lebih tinggi daripada udara.', 'A passive fin is at steady state with its base warmer than the air.'],
    given: [tex`Periksa: (1) $\eta_f=q_f/[hA_f(T_b-T_\infty)]\le1$; (2) efektivitas membandingkan q sirip dengan q pangkal tanpa sirip; (3) $\eta_f=0.7$ berarti sirip pasti tidak berguna.`, tex`Check: (1) $\eta_f=q_f/[hA_f(T_b-T_\infty)]\le1$; (2) effectiveness compares fin heat with the bare base area’s heat; (3) $\eta_f=0.7$ means the fin is necessarily useless.`],
    find: ['Kombinasi mana benar?', 'Which combination is correct?'],
    model: ['Sirip tanpa pembangkitan, h seragam, dan tidak lebih panas daripada pangkal; luas pangkal terpakai berbeda dari luas sirip.', 'No generation, uniform h, and fin temperature no higher than its base; covered base area differs from fin area.'],
    options: [
      o('(1) dan (2).', '(1) and (2).', 'Efisiensi membandingkan dengan sirip ideal bersuhu pangkal; efektivitas menilai manfaat terhadap permukaan tanpa sirip.', 'Efficiency compares with an isothermal ideal fin; effectiveness measures benefit over the bare surface.'),
      o('(1) dan (3).', '(1) and (3).', 'Efisiensi 0.7 masih dapat memberi efektivitas di atas satu bila luas sirip jauh lebih besar dari pangkalnya.', 'An efficiency of 0.7 can still yield effectiveness above one if fin area greatly exceeds its base area.'),
      o('(2) dan (3).', '(2) and (3).', 'Pernyataan (3) salah; efisiensi saja belum memuat pembanding luas pangkal.', 'Statement (3) is false; efficiency alone lacks the bare-base area comparison.'),
      o('Hanya (2).', 'Only (2).', 'Sirip pasif pada kondisi ini tidak melampaui laju ideal saat seluruh sirip bersuhu pangkal; (1) juga benar.', 'Under these conditions a passive fin cannot exceed its isothermal-base-temperature ideal, so (1) is also true.'),
    ],
    analysis: [tex`Dua ukuran memakai pembagi berbeda. Efisiensi memakai luas sirip $A_f$, sedangkan efektivitas memakai luas pangkal tertutup $A_b$:

$$
\varepsilon_f=\frac{q_f}{hA_b(T_b-T_\infty)}=\eta_f\frac{A_f}{A_b}.
$$

Karena $A_f/A_b$ dapat besar, efisiensi di bawah satu masih dapat menghasilkan manfaat besar.`, tex`The two measures use different denominators. Efficiency uses fin area $A_f$; effectiveness uses covered base area $A_b$:

$$
\varepsilon_f=\frac{q_f}{hA_b(T_b-T_\infty)}=\eta_f\frac{A_f}{A_b}.
$$

Since $A_f/A_b$ can be large, efficiency below one can still provide substantial benefit.`],
    diagram: { kind: 'fin' }, reviewVisual: true,
  },
  {
    number: 28, module: 4, pattern: 'ht-2024-mc1-q13', demand: 'reasoning',
    title: ['Efisiensi seluruh permukaan bersirip', 'Overall finned-surface efficiency'],
    known: ['Sebuah pangkal memiliki sirip identik dan sebagian permukaan pangkal tetap terbuka.', 'A base carries identical fins and retains some exposed base area.'],
    given: [tex`$A_t$ mencakup luas sirip total $NA_f$ dan luas pangkal terbuka. h sama di seluruh permukaan.`, tex`$A_t$ includes total fin area $NA_f$ and exposed base area. h is uniform over the entire surface.`],
    find: ['Hubungan mana benar?', 'Which relation is correct?'],
    model: ['Pangkal isotermal; bagian pangkal terbuka memiliki efisiensi satu, sementara setiap sirip memiliki efisiensi ηf.', 'An isothermal base; its exposed area has efficiency one, while each fin has efficiency ηf.'],
    options: [
      o(tex`$\eta_o=1-\frac{NA_f}{A_t}(1-\eta_f)$`, tex`$\eta_o=1-\frac{NA_f}{A_t}(1-\eta_f)$`, 'Kerugian dari keadaan ideal hanya berasal dari luas sirip yang suhunya turun dari pangkal.', 'Only the fins’ temperature drop below the base reduces heat below the ideal.'),
      o(tex`$\eta_o=\eta_f$ untuk semua geometri.`, tex`$\eta_o=\eta_f$ for every geometry.`, 'Pangkal terbuka ikut melepas kalor pada suhu pangkal dan membuat rata-rata tidak sama dengan efisiensi sirip saja.', 'The exposed base also rejects heat at base temperature, so the overall value is not just fin efficiency.'),
      o(tex`$\eta_o=1+\frac{NA_f}{A_t}(1-\eta_f)$`, tex`$\eta_o=1+\frac{NA_f}{A_t}(1-\eta_f)$`, 'Tanda tambah memprediksi laju melebihi seluruh permukaan ideal bersuhu pangkal.', 'The plus sign predicts heat above the ideal with the whole surface at base temperature.'),
      o(tex`$\eta_o=NA_f/A_t$, tanpa memakai $\eta_f$.`, tex`$\eta_o=NA_f/A_t$, without $\eta_f$.`, 'Fraksi luas saja tidak menjelaskan pengaruh penurunan suhu pada sirip.', 'Area fraction alone does not capture the fins’ temperature drop.'),
    ],
    analysis: [tex`Jumlahkan kalor sirip dan pangkal terbuka:

$$
q=h(T_b-T_\infty)[N\eta_fA_f+(A_t-NA_f)].
$$

Bagi dengan laju ideal $hA_t(T_b-T_\infty)$. Hasilnya rumus pilihan benar. Cek batas: jika $\eta_f=1$, seluruh permukaan ideal dan $\eta_o=1$.`, tex`Add heat from the fins and exposed base:

$$
q=h(T_b-T_\infty)[N\eta_fA_f+(A_t-NA_f)].
$$

Divide by the ideal rate $hA_t(T_b-T_\infty)$ to obtain the correct expression. Check the limit: if $\eta_f=1$, the whole surface is ideal and $\eta_o=1$.`],
    diagram: { kind: 'fin-array' }, reviewVisual: true,
  },
  {
    number: 29, module: 4, pattern: 'ht-2024-mc1-q36', demand: 'reasoning',
    title: ['Memanjangkan sirip', 'Lengthen a fin'],
    known: ['Sirip lurus berpenampang tetap memiliki ujung adiabatik.', 'A straight constant-area fin has an adiabatic tip.'],
    given: [tex`k, h, perimeter P, luas penampang $A_c$, dan suhu pangkal tetap. $q_f=\sqrt{hPkA_c}(T_b-T_\infty)\tanh(mL)$, dengan $m^2=hP/(kA_c)$.`, tex`k, h, perimeter P, cross-sectional area $A_c$, and base temperature are fixed. $q_f=\sqrt{hPkA_c}(T_b-T_\infty)\tanh(mL)$, with $m^2=hP/(kA_c)$.`],
    find: ['Apa yang terjadi saat panjang L terus ditambah?', 'What happens as length L keeps increasing?'],
    model: ['Ujung adiabatik, suhu pangkal tetap, dan konveksi hanya dari sisi sirip sesuai rumus.', 'Adiabatic tip, fixed base temperature, and side convection as in the stated relation.'],
    options: [
      o('Kalor naik dan mendekati batas hingga.', 'Heat rises toward a finite limit.', tex`$\tanh(mL)$ bertambah menuju 1, sehingga penambahan panjang makin kecil manfaatnya.`, tex`$\tanh(mL)$ rises toward 1, so added length provides progressively smaller gains.`),
      o('Kalor naik tanpa batas secara linear.', 'Heat rises linearly without limit.', 'Ujung sirip panjang makin dekat suhu fluida; luas tambahan tidak bekerja pada beda suhu pangkal penuh.', 'A long fin approaches fluid temperature near its tip; added area does not see the full base temperature difference.'),
      o('Kalor turun karena efisiensi turun.', 'Heat falls because efficiency falls.', 'Efisiensi yang turun tidak otomatis berarti q turun; luas bertambah dan rumus q tetap naik.', 'Falling efficiency does not force q to fall; area increases and the given heat-rate expression still rises.'),
      o('Kalor tetap untuk setiap L.', 'Heat is constant for every L.', 'Batas sirip tak hingga hanya pendekatan saat mL cukup besar, bukan untuk setiap panjang.', 'The infinite-fin limit approximates sufficiently large mL, not every length.'),
    ],
    analysis: [tex`Kita lihat bagian yang berubah, yaitu $\tanh(mL)$. Nilainya naik dari 0 menuju 1. Maka $q_f$ mendekati $\sqrt{hPkA_c}(T_b-T_\infty)$. Efisiensi $\eta_f=\tanh(mL)/(mL)$ dapat turun sementara kalor total naik; kedua besaran memakai pembanding berbeda.`, tex`Focus on the changing factor, $\tanh(mL)$. It rises from 0 toward 1. Thus $q_f$ approaches $\sqrt{hPkA_c}(T_b-T_\infty)$. Efficiency $\eta_f=\tanh(mL)/(mL)$ can fall while total heat rises; the two quantities use different reference measures.`],
    diagram: { kind: 'fin' },
  },
  {
    number: 30, module: 4, pattern: 'ht-2024-mc1-q30', demand: 'calculation',
    title: ['Tebal insulasi pada radius kritis', 'Insulation thickness at critical radius'],
    known: ['Kawat silindris akan diberi lapisan insulasi sampai radius kritis.', 'A cylindrical wire receives insulation up to the critical radius.'],
    given: [tex`Radius kawat $r_i=2.0\,\mathrm{mm}$, $k=0.060\,\mathrm{W/(mK)}$, $h=12\,\mathrm{W/(m^2K)}$.`, tex`Wire radius $r_i=2.0\,\mathrm{mm}$, $k=0.060\,\mathrm{W/(mK)}$, $h=12\,\mathrm{W/(m^2K)}$.`],
    find: ['Berapa tebal radial insulasi pada titik kritis?', 'What radial insulation thickness reaches the critical radius?'],
    model: ['Model silinder panjang dengan h tetap dan tanpa radiasi; radius kritis diukur dari sumbu kawat.', 'A long-cylinder model with constant h and no radiation; critical radius is measured from the wire axis.'],
    options: [
      o(tex`$3.0\,\mathrm{mm}$`, tex`$3.0\,\mathrm{mm}$`, tex`$r_{\rm cr}=k/h=5.0\,\mathrm{mm}$ dan tebalnya $r_{\rm cr}-r_i=3.0\,\mathrm{mm}$.`, tex`$r_{\rm cr}=k/h=5.0\,\mathrm{mm}$ and thickness is $r_{\rm cr}-r_i=3.0\,\mathrm{mm}$.`),
      o(tex`$5.0\,\mathrm{mm}$`, tex`$5.0\,\mathrm{mm}$`, 'Nilai 5 mm merupakan radius luar dari sumbu, bukan tebal lapisan.', '5 mm is the outer radius from the axis, not layer thickness.'),
      o(tex`$8.0\,\mathrm{mm}$`, tex`$8.0\,\mathrm{mm}$`, 'Nilai ini memakai radius kritis bola 2k/h lalu mengurangi radius kawat. Geometri soal adalah silinder.', 'This uses the spherical critical radius 2k/h and subtracts the wire radius. The question concerns a cylinder.'),
      o(tex`$1.5\,\mathrm{mm}$`, tex`$1.5\,\mathrm{mm}$`, 'Selisih dua radius sudah merupakan tebal radial; membaginya lagi dengan dua tidak perlu.', 'The difference between radii already gives radial thickness; dividing by two again is incorrect.'),
    ],
    analysis: [tex`Radius kritis silinder adalah $r_{\rm cr}=k/h=0.060/12=0.005\,\mathrm m$. Ubah ke 5.0 mm, lalu kurangi radius logam 2.0 mm. Tebal insulasi yang dicari menjadi 3.0 mm. Cek geometri: $2.0+3.0=5.0$ mm dari sumbu sampai permukaan luar.`, tex`The cylindrical critical radius is $r_{\rm cr}=k/h=0.060/12=0.005\,\mathrm m$. Convert to 5.0 mm, then subtract the 2.0 mm metal radius. The required insulation thickness is 3.0 mm. Check the geometry: $2.0+3.0=5.0$ mm from axis to outer surface.`],
    diagram: { kind: 'cylinder' },
  },
  {
    number: 31, module: 5, pattern: 'ht-2024-mc1-q17', demand: 'reasoning',
    title: ['Satuan faktor bentuk', 'Shape-factor units'],
    known: ['Konduksi dua dimensi dihitung dengan faktor bentuk S.', 'Two-dimensional conduction uses a shape factor S.'],
    given: [tex`Hubungan $q=kS(T_1-T_2)$ memakai q dalam W dan k dalam W/(m K).`, tex`The relation $q=kS(T_1-T_2)$ uses q in W and k in W/(m K).`],
    find: ['Apa satuan S untuk laju kalor total?', 'What are the units of S for total heat rate?'],
    model: ['Hubungan mengacu pada laju total untuk geometri tiga dimensi dengan panjang yang sudah tercakup.', 'The relation refers to total rate for a geometry whose length is already included.'], theoryOnly: true,
    options: [
      o('m', 'm', 'S harus berdimensi panjang agar kSΔT bersatuan W.', 'S must have length units so kSΔT has units W.'),
      o('m²', 'm²', 'S bukan luas permukaan. Memakai m² menghasilkan W m.', 'S is not surface area. Square meters would give W m.'),
      o('Tanpa satuan.', 'Dimensionless.', 'S/L dapat tanpa satuan pada geometri panjang; S dalam laju total ini tetap berdimensi panjang.', 'S/L can be dimensionless for a long geometry; S in this total-rate formula has length units.'),
      o('K/W', 'K/W', 'K/W adalah satuan tahanan termal 1/(kS), bukan satuan S.', 'K/W measures thermal resistance 1/(kS), not S.'),
    ],
    analysis: [tex`Pisahkan faktor bentuk dari tahanan: $S=q/(k\Delta T)$, sehingga $[S]=\mathrm{W}/[\mathrm{W/(mK)}\,\mathrm K]=\mathrm m$. Jika perhitungan memakai laju per panjang $q'$, bentuk yang muncul adalah $S/L$. Mencampur q dan q' menyebabkan salah satuan.`, tex`Separate shape factor from resistance: $S=q/(k\Delta T)$ gives $[S]=\mathrm{W}/[\mathrm{W/(mK)}\,\mathrm K]=\mathrm m$. A heat rate per length $q'$ uses $S/L$ instead. Mixing q and q' causes a unit error.`],
  },
  {
    number: 32, module: 5, pattern: 'ht-2024-e1-q2', demand: 'reasoning',
    title: ['Kedalaman pipa tertanam', 'Buried-pipe depth'],
    known: ['Pipa panas panjang berada di tanah seragam di bawah permukaan isotermal. Konduksi telah mencapai keadaan tunak.', 'A long hot pipe lies in uniform soil below an isothermal ground surface. Conduction has reached steady state.'],
    given: [tex`Diameter D tetap. Kedalaman pusat z memenuhi $z>D/2$. Faktor bentuk per panjang $S/L=2\pi/\operatorname{acosh}(2z/D)$. Suhu pipa dan tanah tetap.`, tex`Diameter D is fixed. Center depth satisfies $z>D/2$. The shape factor per length is $S/L=2\pi/\operatorname{acosh}(2z/D)$. Pipe and ground temperatures stay fixed.`],
    find: ['Apa dampak memperbesar z dalam model ini?', 'What happens when z increases in this model?'],
    model: ['Tanah luas, konduksi tunak, tanpa air tanah bergerak; hanya kedalaman berubah.', 'Extensive soil, steady conduction, no groundwater flow; only depth changes.'],
    options: [
      o('Kalor hilang per panjang turun.', 'Heat loss per length decreases.', 'acosh bertambah saat argumennya bertambah, sehingga S/L dan q per panjang turun.', 'acosh grows with its argument, reducing S/L and heat loss per length.'),
      o('Kalor hilang per panjang naik.', 'Heat loss per length increases.', 'Lintasan ke permukaan bertambah dan faktor bentuk justru turun dalam rumus yang diberikan.', 'The path to the surface grows and the given shape factor decreases.'),
      o('Kalor tidak berubah karena diameter tetap.', 'Heat loss stays fixed because diameter is fixed.', 'Faktor bentuk bergantung pada rasio kedalaman terhadap diameter, bukan diameter saja.', 'The shape factor depends on depth-to-diameter ratio, not diameter alone.'),
      o('Kalor menjadi nol untuk setiap z > D.', 'Heat loss becomes zero whenever z > D.', 'Kedalaman hingga memberi tahanan hingga dan kalor bukan nol selama beda suhu tetap ada.', 'Finite depth gives finite resistance and nonzero heat while the temperature difference persists.'),
    ],
    analysis: [tex`Gunakan $q'=k(S/L)(T_p-T_g)$. Semua faktor tetap kecuali $S/L$. Saat z naik, $\operatorname{acosh}(2z/D)$ naik, sehingga q' turun. Kesimpulan ini memerlukan suhu permukaan tanah tetap; tanah musiman atau air tanah memerlukan model tambahan.`, tex`Use $q'=k(S/L)(T_p-T_g)$. Only $S/L$ changes. Increasing z increases $\operatorname{acosh}(2z/D)$, so q' decreases. This conclusion assumes fixed ground-surface temperature; seasonal ground or groundwater needs a richer model.`],
    diagramType: 'heat-transfer-diagram', diagram: { model: 'buried-pipe' },
  },
  {
    number: 33, module: 5, pattern: 'ht-2024-mc1-q31', demand: 'reasoning',
    title: ['Suhu node interior', 'Interior-node temperature'],
    known: ['Node P berada di dalam dinding pada kisi persegi yang seragam.', 'Node P lies inside a wall on a uniform square grid.'],
    given: [tex`Tetangganya W, E, N, S. k konstan; tunak; tidak ada pembangkitan. Semua jarak antarnode sama.`, tex`Its neighbors are W, E, N, S. Constant k; steady state; no generation. All neighbor spacings are equal.`],
    find: ['Hubungan mana menjaga neraca energi node?', 'Which relation preserves the node energy balance?'],
    model: ['Volume kendali penuh memiliki empat muka dengan tahanan sama.', 'The full control volume has four faces with equal resistances.'],
    options: [
      o(tex`$T_P=(T_W+T_E+T_N+T_S)/4$`, tex`$T_P=(T_W+T_E+T_N+T_S)/4$`, 'Jumlah empat laju masuk nol memberi suhu P sebagai rata-rata empat tetangga.', 'Zero net incoming heat makes P the average of its four neighbors.'),
      o(tex`$T_P=T_W+T_E+T_N+T_S$`, tex`$T_P=T_W+T_E+T_N+T_S$`, 'Empat suku yang memuat suhu P harus memberi 4T_P; faktor empat tidak boleh hilang.', 'The four terms containing P add to 4T_P; the factor four cannot disappear.'),
      o(tex`$T_P=(T_W+T_E)/2$ untuk semua keadaan.`, tex`$T_P=(T_W+T_E)/2$ in all cases.`, 'Rumus ini mengabaikan aliran dari arah utara dan selatan tanpa alasan simetri atau adiabatik.', 'This ignores north-south heat flow without symmetry or insulation conditions.'),
      o(tex`$T_P$ selalu lebih besar daripada semua tetangga.`, tex`$T_P$ always exceeds every neighbor.`, 'Maksimum interior semacam itu perlu sumber atau kondisi lain; rata-rata tidak melampaui semua tetangga.', 'Such an interior maximum needs generation or another condition; an average cannot exceed every neighbor.'),
    ],
    analysis: [tex`Tiap sisi memberi laju sebanding dengan $T_{\mathrm{tetangga}}-T_P$. Karena luas dan jaraknya sama, faktor k saling hilang:

$$
(T_W-T_P)+(T_E-T_P)+(T_N-T_P)+(T_S-T_P)=0.
$$

Jadi $4T_P=T_W+T_E+T_N+T_S$. Cek batas maksimum membantu mendeteksi salah tanda.`, tex`Each face contributes a rate proportional to $T_{\rm neighbor}-T_P$. Equal areas and distances let k cancel:

$$
(T_W-T_P)+(T_E-T_P)+(T_N-T_P)+(T_S-T_P)=0.
$$

Thus $4T_P=T_W+T_E+T_N+T_S$. The maximum-temperature bound helps catch sign errors.`],
    diagram: { kind: 'node' }, reviewVisual: true,
  },
  {
    number: 34, module: 5, pattern: 'ht-2024-mc1-q33', demand: 'model',
    title: ['Kisi dengan jarak berbeda', 'A grid with unequal spacing'],
    known: ['Node interior memakai jarak Δx ke timur-barat dan Δy ke utara-selatan.', 'An interior node has spacing Δx east-west and Δy north-south.'],
    given: [tex`$\Delta x\ne\Delta y$, k konstan, tunak tanpa sumber. Neraca memakai laju per satuan kedalaman.`, tex`$\Delta x\ne\Delta y$, constant k, steady state without sources. Use a heat-rate balance per unit depth.`],
    find: ['Koefisien mana mengalikan (T_E − T_P) dalam neraca laju kalor per kedalaman?', 'Which coefficient multiplies (T_E − T_P) in the heat-rate balance per unit depth?'],
    model: ['Konduktansi muka sama dengan k kali luas muka dibagi jarak antarnode.', 'Face conductance equals k times face area divided by node spacing.'],
    options: [
      o(tex`$k\Delta y/\Delta x$`, tex`$k\Delta y/\Delta x$`, 'Muka timur memiliki tinggi Δy dan jarak konduksi Δx. Per satuan kedalaman, koefisiennya kΔy/Δx.', 'The east face has height Δy and conduction distance Δx, giving kΔy/Δx per unit depth.'),
      o(tex`$k\Delta x/\Delta y$`, tex`$k\Delta x/\Delta y$`, 'Koefisien ini milik muka utara atau selatan, yang luas dan jaraknya tertukar.', 'This coefficient belongs to the north or south face, with the other area and distance.'),
      o(tex`$k\Delta x\Delta y$`, tex`$k\Delta x\Delta y$`, 'Hasil kali dua jarak berkaitan dengan volume, bukan luas muka dibagi panjang lintasan.', 'The product of spacings relates to volume, not face area divided by path length.'),
      o(tex`$k/4$`, tex`$k/4$`, 'Jumlah empat tetangga tidak membagi k menjadi empat; setiap muka memiliki geometri sendiri.', 'Having four neighbors does not divide k by four; each face retains its own geometry.'),
    ],
    analysis: [tex`Tulis laju sisi timur per kedalaman: $q_{E\to P}^\prime=k\Delta y(T_E-T_P)/\Delta x$. Koefisiennya $k\Delta y/\Delta x$, dengan satuan W/(m K). Kita tidak boleh memakai rata-rata sederhana empat suhu pada kisi persegi panjang yang jaraknya berbeda.`, tex`Write the east-face rate per depth: $q_{E\to P}^\prime=k\Delta y(T_E-T_P)/\Delta x$. Its coefficient is $k\Delta y/\Delta x$, in W/(m K). A rectangular grid with unequal spacings does not permit a simple four-temperature average.`],
    diagram: { kind: 'node', rectangular: 1 },
  },
  {
    number: 35, module: 5, pattern: 'ht-2024-mc1-q21', demand: 'model',
    title: ['Data batas domain persegi panjang', 'Rectangular-domain boundary data'],
    known: ['Kita mencari suhu tunak dua dimensi dalam domain persegi panjang.', 'We seek a steady two-dimensional temperature field in a rectangular domain.'],
    given: [tex`Persamaan $\partial^2T/\partial x^2+\partial^2T/\partial y^2=0$. Hanya suhu sisi kiri dan kanan yang sudah diketahui.`, tex`The equation is $\partial^2T/\partial x^2+\partial^2T/\partial y^2=0$. Only left and right boundary temperatures are known.`],
    find: ['Data apa masih diperlukan untuk menetapkan masalah batas?', 'What data are still needed to specify the boundary problem?'],
    model: ['Dua dimensi ruang tetap aktif; tidak boleh menganggap sisi atas dan bawah adiabatik tanpa informasi.', 'Both spatial dimensions remain active; top and bottom cannot be silently assumed adiabatic.'],
    options: [
      o('Kondisi termal di sisi atas dan bawah.', 'Thermal conditions on top and bottom.', 'Seluruh batas domain harus memiliki kondisi suhu, fluks, atau konveksi yang sesuai.', 'The complete domain boundary needs appropriate temperature, flux, or convection conditions.'),
      o('Suhu pada satu titik interior saja.', 'Temperature at just one interior point.', 'Satu nilai interior tidak menggantikan kondisi sepanjang dua sisi yang belum ditentukan.', 'One interior value does not replace conditions along two unspecified edges.'),
      o('Tidak ada, karena persamaan berorde dua.', 'None, because the equation is second order.', 'Menghitung dua konstanta seperti ODE mengabaikan kondisi batas menurut kedua arah ruang.', 'Counting two constants as in an ODE ignores boundaries in both spatial directions.'),
      o('Suhu awal saja.', 'Only the initial temperature.', 'Soal tunak tidak memerlukan kondisi awal untuk menentukan solusi akhir; batas ruang masih kurang.', 'A steady solution does not need an initial temperature, but its spatial boundary data are still incomplete.'),
    ],
    analysis: ['Persamaan Laplace menghubungkan suhu di dalam dengan seluruh batas domain. Suhu di kiri dan kanan belum menjelaskan apakah kalor bisa masuk atau keluar melalui atas dan bawah. Kita perlu menentukan kedua sisi itu, misalnya adiabatik, bersuhu tetap, atau konveksi. Menetapkan salah satunya tanpa data mengubah soal.', 'Laplace’s equation links the interior field to the whole boundary. Left and right temperatures do not specify whether heat enters or leaves through the top and bottom. Those sides need conditions such as insulation, fixed temperature, or convection. Choosing them without data changes the problem.'],
    diagram: { kind: 'domain' },
  },
  {
    number: 36, module: 5, pattern: 'ht-2024-mc1-q40', demand: 'reasoning',
    title: ['Sumber kalor pada node sudut luar', 'Generation at an outer-corner node'],
    known: ['Node P berada di sudut kanan atas benda pada kisi persegi berjarak Δ.', 'Node P lies at the top-right corner of a body on a square grid of spacing Δ.'],
    given: [tex`Volume kendali menempati seperempat sel, dengan kedalaman b. Pembangkitan seragam $\dot q_v$. Dua muka luar terkena konveksi.`, tex`The control volume occupies a quarter cell of depth b. Generation is uniform at $\dot q_v$. Two outer faces convect.`],
    find: ['Berapa suku pembangkitan dalam neraca laju kalor node?', 'What is the generation term in the node heat-rate balance?'],
    model: ['Sumber per volume harus dikalikan volume aktual node; muka konveksi dihitung terpisah.', 'Volumetric generation multiplies the actual nodal volume; convection faces are treated separately.'],
    options: [
      o(tex`$\dot q_v\,b\Delta^2/4$`, tex`$\dot q_v\,b\Delta^2/4$`, 'Dua panjang volume kendali masing-masing Δ/2, sehingga volumenya bΔ²/4.', 'Both control-volume side lengths are Δ/2, giving volume bΔ²/4.'),
      o(tex`$\dot q_v\,b\Delta^2$`, tex`$\dot q_v\,b\Delta^2$`, 'Nilai ini memakai satu sel penuh dan membesarkan pembangkitan empat kali.', 'This uses a full cell and overestimates generation by a factor of four.'),
      o(tex`$\dot q_v\,b\Delta/2$`, tex`$\dot q_v\,b\Delta/2$`, 'Besaran ini memakai luas muka, bukan volume; satuan hasilnya bukan W.', 'This uses a face area rather than volume; the result does not have units W.'),
      o(tex`$2\dot q_v\,b\Delta^2/4$`, tex`$2\dot q_v\,b\Delta^2/4$`, 'Dua muka konveksi tidak menggandakan sumber di dalam satu volume kendali.', 'Two convecting faces do not double generation within one control volume.'),
    ],
    analysis: [tex`Pisahkan tiga jenis suku: konduksi memakai luas muka/jarak, konveksi memakai luas muka, dan pembangkitan memakai volume. Di sudut luar, $V=(\Delta/2)(\Delta/2)b$. Maka $q_{\rm gen}=\dot q_vV=\dot q_vb\Delta^2/4$. Kedua muka luar masing-masing memiliki luas $b\Delta/2$.`, tex`Separate the three terms: conduction uses face area/distance, convection uses face area, and generation uses volume. At an outer corner, $V=(\Delta/2)(\Delta/2)b$. Thus $q_{\rm gen}=\dot q_vV=\dot q_vb\Delta^2/4$. Each outer face separately has area $b\Delta/2$.`],
    diagram: { kind: 'corner' }, reviewVisual: true,
  },
  {
    number: 37, module: 5, pattern: 'ht-2024-mc1-q19', demand: 'model',
    title: ['Arah garis kalor dan isoterm', 'Heat-flow lines and isotherms'],
    known: ['Suhu berubah di dalam benda yang homogen dan isotropik.', 'Temperature varies inside a homogeneous isotropic body.'],
    given: [tex`k skalar positif. Periksa: (1) gradien suhu tegak lurus isoterm; (2) fluks kalor berlawanan arah gradien; (3) fluks sejajar isoterm.`, tex`k is a positive scalar. Check: (1) the temperature gradient is normal to isotherms; (2) heat flux opposes the gradient; (3) heat flux is tangent to isotherms.`],
    find: ['Kombinasi mana benar?', 'Which combination is correct?'],
    model: ['Hukum Fourier vektor memakai k skalar; kesimpulan arah tidak otomatis berlaku untuk bahan anisotropik.', 'The vector Fourier law uses scalar k; the directional conclusion does not automatically hold for anisotropic materials.'],
    options: [
      o('(1) dan (2).', '(1) and (2).', 'Gradien menunjuk kenaikan suhu tercepat; fluks bergerak normal ke isoterm menuju suhu lebih rendah.', 'The gradient points toward fastest temperature increase; flux crosses isotherms toward lower temperature.'),
      o('(1) dan (3).', '(1) and (3).', 'Fluks tidak sejajar isoterm pada bahan isotropik dengan gradien bukan nol.', 'Flux is not tangent to isotherms in an isotropic material with nonzero gradient.'),
      o('(2) dan (3).', '(2) and (3).', 'Pernyataan (3) bertentangan dengan fluks yang normal terhadap isoterm.', 'Statement (3) contradicts flux being normal to isotherms.'),
      o('Hanya (3).', 'Only (3).', 'Bergerak sepanjang isoterm tidak mengubah suhu; arah itu bukan arah gradien pendorong konduksi.', 'Moving along an isotherm does not change temperature; it is not the conduction-driving gradient direction.'),
    ],
    analysis: [tex`Untuk $k>0$, hukum Fourier vektor memberi $\mathbf q''=-k\nabla T$. Vektor $\nabla T$ tegak lurus kurva atau bidang bersuhu tetap. Tanda minus mengarahkan kalor ke sisi yang lebih dingin. Syarat isotropik penting karena k berbentuk tensor dapat mengubah hubungan arah tersebut.`, tex`For $k>0$, vector Fourier conduction gives $\mathbf q''=-k\nabla T$. The gradient is normal to constant-temperature curves or surfaces. The minus sign points heat toward the cooler side. Isotropy matters because a conductivity tensor can change that directional relationship.`],
    diagram: { kind: 'isotherms' },
  },
  {
    number: 38, module: 3, pattern: 'ht-2024-mc1-q35', demand: 'model',
    title: ['Dua lintasan kalor paralel', 'Two parallel heat paths'],
    known: ['Sebagian dinding berupa bata dan sebagian lain berupa panel kaca yang berdampingan.', 'A wall contains side-by-side brick and glass sections.'],
    given: [tex`Kedua bagian menghubungkan suhu muka yang sama $T_h,T_c$. Model tiap bagian 1D; abaikan aliran lateral pada batas kedua bahan.`, tex`Both sections connect the same face temperatures $T_h,T_c$. Treat each as 1D and neglect lateral flow at their interface.`],
    find: ['Bagaimana menyusun dua tahanannya?', 'How should the two resistances be connected?'],
    model: ['Dua lintasan mengalami beda suhu sama, dan laju total merupakan jumlah laju pada setiap bagian.', 'Both paths see the same temperature difference, and total heat is the sum through the two sections.'],
    options: [
      o(tex`Paralel: $q_{\rm tot}=(T_h-T_c)(1/R_b+1/R_g)$.`, tex`Parallel: $q_{\rm tot}=(T_h-T_c)(1/R_b+1/R_g)$.`, 'Kalor memilih dua lintasan berdampingan; konduktansi kedua bagian dijumlahkan.', 'Heat crosses two side-by-side paths; their conductances add.'),
      o(tex`Seri: $q_{\rm tot}=(T_h-T_c)/(R_b+R_g)$.`, tex`Series: $q_{\rm tot}=(T_h-T_c)/(R_b+R_g)$.`, 'Kalor tidak harus melewati bata lalu kaca. Model seri akan mewakili lapisan yang bertumpuk.', 'Heat need not cross brick then glass. A series model would represent stacked layers.'),
      o(tex`$q_b=q_g$ karena beda suhu sama.`, tex`$q_b=q_g$ because the temperature difference matches.`, 'Beda suhu sama memberi laju sama hanya jika tahanannya juga sama.', 'Equal temperature difference gives equal rates only if resistances also match.'),
      o(tex`Gunakan $(R_b+R_g)/2$ tanpa memperhatikan luas.`, tex`Use $(R_b+R_g)/2$ without considering area.`, 'Rata-rata tahanan tidak mewakili penjumlahan dua laju; luas harus masuk pada setiap R.', 'Averaging resistances does not represent adding two rates; each R must include its own area.'),
    ],
    analysis: [tex`Tuliskan masing-masing jalur: $q_b=\Delta T/R_b$ dan $q_g=\Delta T/R_g$. Neraca total memberi $q_{\rm tot}=q_b+q_g$. Jadi $1/R_{\rm eq}=1/R_b+1/R_g$. Cek batas: menambah jalur konduksi positif harus menurunkan tahanan ekuivalen, bukan menaikkannya.`, tex`Write each path: $q_b=\Delta T/R_b$ and $q_g=\Delta T/R_g$. The total balance gives $q_{\rm tot}=q_b+q_g$, so $1/R_{\rm eq}=1/R_b+1/R_g$. Check the limit: adding a positive conduction path must reduce equivalent resistance, not increase it.`],
    diagram: { kind: 'parallel-wall' }, reviewVisual: true,
  },
  {
    number: 39, module: 2, supportingModules: [3], pattern: 'ht-2024-mc1-q38', demand: 'model',
    title: ['Data untuk suhu maksimum kawat', 'Data needed for peak wire temperature'],
    known: ['Kawat berada pada keadaan tunak. Daya total, ukuran kawat, sifat insulasi, h, dan suhu udara sudah diketahui.', 'The wire is at steady state. Total power, wire dimensions, insulation properties, h, and air temperature are known.'],
    given: [tex`Kawat pejal membangkitkan kalor seragam. Tahanan kontak dan radiasi nol. Konduktivitas logam $k_w$ belum diketahui.`, tex`The solid wire generates heat uniformly. Contact resistance and radiation are zero. Metal conductivity $k_w$ is unknown.`],
    find: ['Hasil mana belum dapat ditentukan secara numerik?', 'Which result cannot yet be determined numerically?'],
    model: ['Tunak radial; daya menentukan kalor luar, sedangkan kenaikan suhu dalam logam memerlukan konduktivitas logam.', 'Steady radial conduction; power sets external heat flow, while the internal metal temperature rise needs metal conductivity.'],
    options: [
      o('Suhu maksimum pada sumbu logam.', 'The maximum temperature at the metal axis.', tex`$T_{\max}-T_i=\dot q_vr_i^2/(4k_w)$ masih memuat $k_w$ yang belum tersedia.`, tex`$T_{\max}-T_i=\dot q_vr_i^2/(4k_w)$ still contains the missing $k_w$.`),
      o('Laju kalor total keluar.', 'The total outgoing heat rate.', 'Pada keadaan tunak tanpa rugi lain, laju ini sama dengan daya listrik yang sudah diketahui.', 'At steady state with no other losses, this rate equals the known electrical power.'),
      o('Suhu permukaan luar insulasi.', 'The insulation outer-surface temperature.', 'Daya, luas luar, h, dan suhu udara sudah cukup lewat hukum konveksi.', 'Power, outer area, h, and air temperature suffice through the convection law.'),
      o('Suhu antarmuka logam dan insulasi.', 'The metal-insulation interface temperature.', 'Tahanan insulasi dan konveksi dapat dihitung tanpa k logam bila daya total sudah diketahui.', 'Insulation and convection resistances can be calculated without metal k when total power is known.'),
    ],
    analysis: [tex`Dari luar ke dalam, kita dapat menghitung $T_o=T_\infty+P/(hA_o)$ dan $T_i=T_o+P R_{\rm ins}$. Untuk mencapai sumbu logam, model pembangkitan menambah $\dot q_vr_i^2/(4k_w)$. Jadi jangan menganggap suhu antarmuka sama dengan suhu maksimum tanpa dasar bahwa logam mendekati isotermal.`, tex`Working inward, we can calculate $T_o=T_\infty+P/(hA_o)$ and $T_i=T_o+P R_{\rm ins}$. Reaching the metal axis adds the generation term $\dot q_vr_i^2/(4k_w)$. Do not equate interface and peak temperatures without evidence that the metal is nearly isothermal.`],
    diagramType: 'heat-transfer-diagram', diagram: { model: 'wire3d' },
  },
  {
    number: 40, module: 2, pattern: 'ht-2024-mc1-q8', demand: 'reasoning',
    title: ['Mengurangi suhu pusat bola', 'Reduce a sphere’s center temperature'],
    known: ['Bola pejal membangkitkan kalor seragam dan membuang kalor melalui konveksi.', 'A solid sphere generates heat uniformly and rejects heat by convection.'],
    given: [tex`Tunak, radius R, pembangkitan per volume tetap, $T_\infty$ tetap. Periksa: (1) memperbesar k mengurangi beda pusat-permukaan; (2) memperbesar h menurunkan suhu permukaan; (3) memperbesar k selalu menurunkan daya kalor total.`, tex`Steady state, radius R, fixed volumetric generation and $T_\infty$. Check: (1) increasing k reduces the center-surface rise; (2) increasing h lowers surface temperature; (3) increasing k always reduces total heat output.`],
    find: ['Kombinasi mana benar?', 'Which combination is correct?'],
    model: ['Daya total mengikuti volume dan pembangkitan; k dan h mengatur dua penurunan suhu yang berbeda.', 'Total power follows volume and generation; k and h control two separate temperature drops.'],
    options: [
      o('(1) dan (2).', '(1) and (2).', 'k mengatur penurunan suhu dalam benda; h mengatur beda permukaan terhadap fluida. Daya sumber tetap.', 'k controls the internal temperature drop; h controls the surface-fluid difference. Source power is fixed.'),
      o('(1) dan (3).', '(1) and (3).', 'Pernyataan (3) melanggar neraca tunak: kalor total tetap sama dengan pembangkitan yang tidak berubah.', 'Statement (3) violates the steady balance: total heat still equals unchanged generation.'),
      o('(2) dan (3).', '(2) and (3).', 'Pernyataan (3) salah, dan perubahan k memang mengubah beda pusat-permukaan dalam (1).', 'Statement (3) is false, while changing k does change the center-surface rise in (1).'),
      o('(1), (2), dan (3).', '(1), (2), and (3).', 'Dua perubahan suhu benar, tetapi mengubah tahanan tidak mengubah daya sumber yang ditetapkan.', 'The two temperature changes are valid, but changing resistance does not change specified source power.'),
    ],
    analysis: [tex`Neraca seluruh bola memberi $q=\dot q_v(4\pi R^3/3)$. Dari konveksi, $T_s-T_\infty=\dot q_vR/(3h)$. Solusi radial memberi $T_c-T_s=\dot q_vR^2/(6k)$. Jadi memperbesar h mengurangi beda luar, dan memperbesar k mengurangi beda dalam. Keduanya tidak mengubah q saat sumber dan ukuran tetap.`, tex`The whole-sphere balance gives $q=\dot q_v(4\pi R^3/3)$. Convection gives $T_s-T_\infty=\dot q_vR/(3h)$, while radial conduction gives $T_c-T_s=\dot q_vR^2/(6k)$. Increasing h reduces the external drop, and increasing k reduces the internal drop. Neither changes q at fixed source and size.`],
    diagramType: 'heat-transfer-diagram', diagram: { model: 'sphere3d' }, reviewVisual: true,
  },
];

const built = earlyChoiceExports(1, up1ChoiceSeeds);
export const up1ChoiceMock = built.exam;
export const up1ChoiceTranslation = built.translation;
export const up1ChoiceSolutions = built.solutions;
export const up1ChoiceSolutionTranslations = built.solutionTranslations;
