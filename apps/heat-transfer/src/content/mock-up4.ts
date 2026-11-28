import type { FormulaSource, MockExam, ProblemItem, RubricCriterion } from '@tutor/core';

type Locale = 'id' | 'en';
const tex = String.raw;

/** A single bilingual definition keeps the mock data, keys and physics identical. */
export function buildUp4Content(locale: Locale): { exams: MockExam[]; solutions: ProblemItem[] } {
  const t = (id: string, en: string) => locale === 'id' ? id : en;
  const source = (label: string, file: string, pages: number[], id: string, en: string): FormulaSource => ({
    label, url: `https://drive.google.com/file/d/${file}/view`, pages, note: t(id, en),
  });
  const rad = (pages: number[], id: string, en: string) => source(
    'MS3103_PindahPanasMassa-15-2024.pdf', '1cHx4c4Ti8ahE2w0trnNAy92Cf8durxJj', pages, id, en,
  );
  const band = source('MS3103_PindahPanasMassa-14-2024.pdf', '1Km_DDAlEDRP2WwcxUHOIftPFiUJlKuUi', [16, 17],
    'Slide 32 dan 34: hukum Stefan-Boltzmann dan selisih fraksi pancaran pada suatu rentang panjang gelombang.',
    'Slides 32 and 34: Stefan-Boltzmann law and the difference of cumulative band-emission fractions.');
  const mass = (pages: number[], id: string, en: string) => source(
    'MS3103_PindahPanasMassa-16-2024.pdf', '1jb_8w4QL0gUcRJodIUKzNkx6dGmulSXf', pages, id, en,
  );
  const historical2024 = source('UP4 (1)_Perpan_Essay_2024.jpg', '1I6eSs2KatMxC8Ah1-aRM6_4Sl2B6eagg', [1],
    'Acuan bentuk dan tingkat soal: dua esai masing-masing 30 menit, radiasi silinder dan difusi transien. Angka mock-up ini baru.',
    'Format and difficulty reference: two 30-minute essays on cylindrical radiation and transient diffusion. This mock uses new data.');
  const historical2025 = source('UP 4 MS3103 Sem 1 20252026.pdf', '1tzEa3DepbzytZP6xLnTQtyXOTFxh-cHA', [1, 2],
    'Acuan bentuk dan tingkat soal: radiasi 40 menit dan difusi dengan reaksi 30 menit. Mock-up memberi syarat batas yang lengkap.',
    'Format and difficulty reference: 40 minutes for radiation and 30 minutes for diffusion with reaction. This mock supplies complete boundary conditions.');
  const cylinderLaw = rad([18, 19],
    'Slide 35 sampai 38 memuat hambatan permukaan, hambatan ruang, dan persamaan dua silinder panjang sepusat. Hasil angka berasal dari data mock-up.',
    'Slides 35 through 38 give surface resistance, space resistance, and the relation for long concentric cylinders. Numerical results use the mock data.');
  const reciprocalLaw = rad([7, 8, 9],
    'Slide 14 sampai 18: hubungan timbal balik, aturan jumlah, serta permukaan cembung dan cekung.',
    'Slides 14 through 18: reciprocity, summation, and convex versus concave surfaces.');
  const transientLaw = mass([27, 30],
    'Slide 53, 54, dan 60: persamaan difusi transien serta padanan solusi benda semi-tak hingga. Bentuk erfc juga tercetak pada lembar UP4 2024 halaman 1.',
    'Slides 53, 54, and 60: transient diffusion and the semi-infinite heat/mass analogy. The erfc form also appears on page 1 of UP4 2024.');
  const filmLaw = mass([17, 23],
    'Slide 33, 34, dan 46: difusi tunak satu dimensi dan neraca spesies pada permukaan reaktif. Bentuk dua hambatan diturunkan dari kedua hubungan ini.',
    'Slides 33, 34, and 46: steady one-dimensional diffusion and species balance at a reacting surface. The two-resistance form is derived from these relations.');
  const enclosureLaw = rad([18, 20],
    'Slide 35, 36, dan 40: radiositas permukaan abu-abu dan dinding yang memancarkan kembali dengan kalor bersih nol. Penggabungan dinding memakai radiositas seragam.',
    'Slides 35, 36, and 40: gray-surface radiosity and a reradiating wall with zero net heat. Grouped walls use a uniform-radiosity approximation.');

  const cylinderPrompt = t(tex`Pipa panjang berdiameter luar $D_1=80\,\mathrm{mm}$ berada di dalam selubung sepusat berdiameter dalam $D_2=120\,\mathrm{mm}$. Suhu sisi luar pipa $T_1=140^\circ\mathrm C$ dan suhu sisi dalam selubung $T_2=40^\circ\mathrm C$ tetap. Kedua permukaan bersifat difus, abu-abu, dan tidak tembus radiasi. Emisivitasnya $\varepsilon_1=0.75$ dan $\varepsilon_2=0.12$.

1. Gambar sistem dan rangkaian radiasinya. Tentukan $F_{12}$ dan $F_{21}$.
2. Hitung laju kalor **radiasi bersih per panjang**, $q'$, dalam $\mathrm{W/m}$.
3. Jika permukaan selubung berubah menjadi $\varepsilon_2=0.80$, hitung $q'$ yang baru. Jelaskan pilihan permukaan yang lebih baik untuk menekan radiasi.

Abaikan pengaruh ujung dan partisipasi gas dalam radiasi. Soal hanya meminta komponen radiasi. Gunakan $\sigma=5.67\times10^{-8}\,\mathrm{W/(m^2K^4)}$.`, tex`A long pipe with outside diameter $D_1=80\,\mathrm{mm}$ sits inside a concentric shield with inside diameter $D_2=120\,\mathrm{mm}$. The pipe's outer surface stays at $T_1=140^\circ\mathrm C$ and the shield's inner surface at $T_2=40^\circ\mathrm C$. Both surfaces are diffuse, gray, and opaque. Their emissivities are $\varepsilon_1=0.75$ and $\varepsilon_2=0.12$.

1. Draw the system and radiation network. Find $F_{12}$ and $F_{21}$.
2. Calculate the **net radiation rate per unit length**, $q'$, in $\mathrm{W/m}$.
3. If the shield surface changes to $\varepsilon_2=0.80$, calculate the new $q'$. Explain which surface better limits radiation.

Neglect end effects and gas participation in radiation. Only the radiation component is required. Use $\sigma=5.67\times10^{-8}\,\mathrm{W/(m^2K^4)}$.`);

  const transientPrompt = t(tex`Baja tebal $20\,\mathrm{mm}$ mula-mula mengandung karbon seragam sebesar $0.10\%$ massa. Pada $t=0$, proses karburisasi mempertahankan kandungan karbon pada satu permukaan sebesar $0.90\%$ massa. Difusivitas karbon tetap, $D_{AB}=1.2\times10^{-11}\,\mathrm{m^2/s}$. Suhu baja seragam dan tetap; abaikan reaksi di dalam baja.

1. Tulis kondisi awal dan kondisi batas untuk model semi-tak hingga.
2. Cari waktu agar kandungan karbon pada kedalaman $x=0.60\,\mathrm{mm}$ mencapai $0.30\%$ massa.
3. Perkirakan waktu untuk mencapai kandungan yang sama pada kedalaman $1.20\,\mathrm{mm}$. Jelaskan mengapa waktu tidak bertambah dua kali saja.
4. Periksa apakah bagian belakang baja cukup jauh untuk kedua waktu tersebut.

Untuk membantu hitungan, $\operatorname{erfc}(0.81342)=0.25000$. Angka persen memakai basis massa yang sama.`, tex`A $20\,\mathrm{mm}$ thick steel part initially contains a uniform carbon mass content of $0.10\%$. At $t=0$, carburizing holds one surface at $0.90\%$ carbon by mass. Carbon diffusivity is constant, $D_{AB}=1.2\times10^{-11}\,\mathrm{m^2/s}$. The steel temperature is uniform and fixed; neglect reactions inside the steel.

1. Write the initial and boundary conditions for a semi-infinite model.
2. Find the time for carbon content at depth $x=0.60\,\mathrm{mm}$ to reach $0.30\%$ by mass.
3. Estimate the time to reach the same content at depth $1.20\,\mathrm{mm}$. Explain why doubling depth does not just double time.
4. Check whether the rear face is far enough away at both times.

For calculation, $\operatorname{erfc}(0.81342)=0.25000$. All percentages use the same mass basis.`);

  const enclosurePrompt = t(tex`Sumber radiasi difus abu-abu, permukaan 1, memiliki luas $A_1=0.040\,\mathrm{m^2}$, suhu $T_1=1000\,\mathrm K$, dan emisivitas $\varepsilon_1=0.90$. Sumber menghadap bukaan, permukaan 2, dengan luas $A_2=0.040\,\mathrm{m^2}$. Modelkan bukaan sebagai permukaan hitam pada $T_2=300\,\mathrm K$.

Gabungkan seluruh dinding samping menjadi satu permukaan $w$ seluas $A_w=0.240\,\mathrm{m^2}$ dengan radiositas seragam. Gunakan $F_{12}=F_{21}=0.12$, $F_{1w}=F_{2w}=0.88$, serta hubungan timbal balik untuk faktor lain. Radiasi dari sumber dan bukaan tidak mengenai permukaannya sendiri.

1. Hitung **pancaran sumber** dalam rentang $3$ sampai $6\,\mu\mathrm m$. Tabel memberi $F_{0\to\lambda}(3000\,\mu\mathrm{m\,K})=0.273232$ dan $F_{0\to\lambda}(6000\,\mu\mathrm{m\,K})=0.737818$.
2. Jika dinding memancarkan kembali seluruh kalor yang diterimanya, sehingga $q_w=0$, hitung kalor bersih yang keluar melalui bukaan. Tentukan juga suhu dinding pada model ini.
3. Kini pendingin mempertahankan dinding pada $300\,\mathrm K$. Dinding tetap difus abu-abu dengan reflektivitas $\rho_w=0.95$, sehingga $\varepsilon_w=0.05$. Hitung kalor bersih melalui bukaan dan kalor yang diambil pendingin dinding.

Gunakan $\sigma=5.67\times10^{-8}\,\mathrm{W/(m^2K^4)}$. Gas tidak menyerap atau memancarkan radiasi. Bagian (1) meminta pancaran sumber, sedangkan bagian (2) dan (3) meminta perpindahan **bersih**.`, tex`A diffuse gray radiation source, surface 1, has area $A_1=0.040\,\mathrm{m^2}$, temperature $T_1=1000\,\mathrm K$, and emissivity $\varepsilon_1=0.90$. It faces an opening, surface 2, of area $A_2=0.040\,\mathrm{m^2}$. Model the opening as a black surface at $T_2=300\,\mathrm K$.

Group the side walls as one surface $w$ with area $A_w=0.240\,\mathrm{m^2}$ and uniform radiosity. Use $F_{12}=F_{21}=0.12$, $F_{1w}=F_{2w}=0.88$, and reciprocity for the other factors. The source and opening cannot see themselves.

1. Calculate **source emission** in the $3$ to $6\,\mu\mathrm m$ band. The table gives $F_{0\to\lambda}(3000\,\mu\mathrm{m\,K})=0.273232$ and $F_{0\to\lambda}(6000\,\mu\mathrm{m\,K})=0.737818$.
2. If the walls reradiate all heat received, so $q_w=0$, calculate net heat leaving through the opening. Also find the wall temperature under this model.
3. A cooling system now holds the walls at $300\,\mathrm K$. The walls remain diffuse and gray with reflectivity $\rho_w=0.95$, giving $\varepsilon_w=0.05$. Find net heat through the opening and heat removed by wall cooling.

Use $\sigma=5.67\times10^{-8}\,\mathrm{W/(m^2K^4)}$. The gas does not absorb or emit radiation. Part (1) asks for source emission; parts (2) and (3) ask for **net** transfer.`);

  const reactionPrompt = t(tex`Gas pembawa membawa spesies encer A ke permukaan reaktif. Sebuah lapisan gas datar setebal $\delta=1.50\,\mathrm{mm}$ memisahkan gas curah dari permukaan. Konsentrasi curah $C_{A,b}=0.160\,\mathrm{mol/m^3}$ dan difusivitas $D_{AB}=1.80\times10^{-5}\,\mathrm{m^2/s}$. Laju konsumsi permukaan mengikuti $r_s=k_sC_{A,s}$, dengan $k_s=0.0180\,\mathrm{m/s}$.

Asumsikan keadaan tunak, sifat tetap, dan perpindahan satu dimensi. Spesies A cukup encer sehingga gerak total akibat difusi dapat diabaikan. Tidak ada reaksi di dalam lapisan gas.

1. Susun profil konsentrasi dan neraca spesies di permukaan.
2. Cari $C_{A,s}$ dan fluks molar menuju permukaan $N_A''$.
3. Bandingkan hambatan difusi dengan hambatan reaksi. Apakah kita boleh langsung menetapkan $C_{A,s}=0$?
4. Jika katalis baru menggandakan $k_s$ tanpa mengubah data lain, hitung fluks baru dan kenaikannya dalam persen.`, tex`A carrier gas supplies dilute species A to a reacting surface. A flat gas film of thickness $\delta=1.50\,\mathrm{mm}$ separates the bulk gas from the surface. Bulk concentration is $C_{A,b}=0.160\,\mathrm{mol/m^3}$ and diffusivity is $D_{AB}=1.80\times10^{-5}\,\mathrm{m^2/s}$. Surface consumption follows $r_s=k_sC_{A,s}$ with $k_s=0.0180\,\mathrm{m/s}$.

Assume steady, one-dimensional transfer and constant properties. Species A is dilute enough to neglect bulk motion caused by diffusion. No reaction occurs within the gas film.

1. Set up the concentration profile and surface species balance.
2. Find $C_{A,s}$ and molar flux toward the surface, $N_A''$.
3. Compare diffusion and reaction resistances. Can we directly set $C_{A,s}=0$?
4. A new catalyst doubles $k_s$ without changing other data. Calculate the new flux and its percentage increase.`);

  const criterion = (id: string, weight: number, labelId: string, labelEn: string, fullId: string, fullEn: string, partialId: string, partialEn: string): RubricCriterion => ({
    id, weight, label: t(labelId, labelEn), fullCredit: t(fullId, fullEn), commonPartialError: t(partialId, partialEn),
  });
  const cylinderRubric = [
    criterion('geometry', 25, 'Skema dan faktor pandang', 'Schematic and view factors', tex`Tunjukkan kedua permukaan, arah $q'$, $F_{12}=1$ dan $F_{21}=2/3$.`, tex`Show both surfaces, the direction of $q'$, $F_{12}=1$, and $F_{21}=2/3$.`, 'Menyamakan kedua faktor pandang tanpa memeriksa luas.', 'Setting both view factors equal without checking areas.'),
    criterion('network', 30, 'Model dan rangkaian', 'Model and network', 'Susun dua hambatan permukaan serta satu hambatan ruang; gunakan suhu dalam kelvin.', 'Include two surface resistances and one space resistance; use temperatures in kelvin.', 'Mengabaikan hambatan selubung yang emisivitasnya rendah.', 'Omitting the low-emissivity shield resistance.'),
    criterion('calculation', 25, 'Laju kalor per panjang', 'Heat rate per length', tex`Dapatkan $q'=44.70\,\mathrm{W/m}$ dengan satuan dan arah yang benar.`, tex`Obtain $q'=44.70\,\mathrm{W/m}$ with the correct units and direction.`, 'Memakai rasio diameter kuadrat atau suhu Celsius berpangkat empat.', 'Using a squared diameter ratio or raising Celsius temperatures to the fourth power.'),
    criterion('comparison', 20, 'Bandingkan kedua permukaan', 'Compare the two surfaces', tex`Dapatkan $185.44\,\mathrm{W/m}$ saat $\varepsilon_2=0.80$ dan jelaskan mengapa emisivitas rendah menekan radiasi.`, tex`Obtain $185.44\,\mathrm{W/m}$ at $\varepsilon_2=0.80$ and explain why low emissivity limits radiation.`, 'Menyebut hasil radiasi sebagai seluruh kehilangan kalor.', 'Calling the radiation result the total heat loss.'),
  ];
  const transientRubric = [
    criterion('conditions', 25, 'Kondisi awal dan batas', 'Initial and boundary conditions', tex`Tulis $w(x,0)=0.001$, $w(0,t)=0.009$, dan $w(\infty,t)=0.001$.`, tex`Write $w(x,0)=0.001$, $w(0,t)=0.009$, and $w(\infty,t)=0.001$.`, 'Mencampur persen dengan fraksi massa.', 'Mixing percentage values and mass fractions.'),
    criterion('ratio', 25, 'Pilih solusi dan rasio', 'Choose the solution and ratio', tex`Gunakan solusi erfc; rasio $(w-w_i)/(w_s-w_i)=0.25$ memberi $z=0.81342$.`, tex`Use the erfc solution; ratio $(w-w_i)/(w_s-w_i)=0.25$ gives $z=0.81342$.`, 'Menggunakan erf langsung untuk rasio erfc.', 'Using erf directly for the erfc ratio.'),
    criterion('time', 25, 'Hitung waktu', 'Calculate time', tex`Dapatkan $t=1.1335\times10^4\,\mathrm s=3.149\,\mathrm h$ dan $t_2=4t$.`, tex`Obtain $t=1.1335\times10^4\,\mathrm s=3.149\,\mathrm h$ and $t_2=4t$.`, 'Menggunakan milimeter bersama difusivitas dalam m²/s.', 'Using millimetres with diffusivity in m²/s.'),
    criterion('validity', 25, 'Periksa batas model', 'Check model limits', 'Bandingkan panjang difusi dengan tebal 20 mm; tunjukkan bagian belakang belum berubah berarti.', 'Compare diffusion length with the 20 mm thickness; show that the rear face remains essentially unchanged.', 'Menyatakan semi-tak hingga hanya karena soal memintanya.', 'Calling the body semi-infinite only because the question suggests it.'),
  ];
  const enclosureRubric = [
    criterion('band', 20, 'Pancaran dalam rentang', 'Band emission', tex`Kurangi fraksi kumulatif dan dapatkan $948.31\,\mathrm W$; bedakan pancaran dari kalor bersih.`, tex`Subtract cumulative fractions and obtain $948.31\,\mathrm W$; distinguish emission from net heat.`, 'Mengalikan pancaran dengan satu nilai fraksi saja.', 'Multiplying emission by only one cumulative fraction.'),
    criterion('factors', 15, 'Faktor pandang dan model', 'View factors and model', tex`Dapatkan $F_{w1}=F_{w2}=0.146667$ dan $F_{ww}=0.706667$; gunakan model dinding seragam.`, tex`Obtain $F_{w1}=F_{w2}=0.146667$ and $F_{ww}=0.706667$; use the uniform-wall model.`, 'Menetapkan faktor pandang diri dinding cekung sama dengan nol.', 'Setting a concave wall self-view factor to zero.'),
    criterion('reradiating', 30, 'Dinding tanpa kalor bersih', 'Wall with zero net heat', tex`Gunakan $q_w=0$ dan hambatan sumber; dapatkan $q_{out}=1186.00\,\mathrm W$ dan $T_w=830.18\,\mathrm K$.`, tex`Use $q_w=0$ and source resistance; obtain $q_{out}=1186.00\,\mathrm W$ and $T_w=830.18\,\mathrm K$.`, 'Menganggap semua pancaran sumber pasti keluar tanpa ada yang kembali terserap.', 'Assuming all source emission exits without any returning to the source.'),
    criterion('cooled', 25, 'Dinding dengan pendingin', 'Cooled walls', tex`Susun dua persamaan radiositas, lalu dapatkan $q_{out}=1036.97\,\mathrm W$ dan $q_{cool}=281.55\,\mathrm W$.`, tex`Set up two radiosity equations, then obtain $q_{out}=1036.97\,\mathrm W$ and $q_{cool}=281.55\,\mathrm W$.`, 'Menyamakan dinding dingin dengan dinding yang memancarkan kembali tanpa rugi.', 'Treating cold walls as reradiating walls with no net heat removal.'),
    criterion('balance', 10, 'Neraca dan arah', 'Balance and direction', tex`Periksa $1318.53=1036.97+281.55\,\mathrm W$ dan jelaskan cakupan model.`, tex`Check $1318.53=1036.97+281.55\,\mathrm W$ and explain the model scope.`, 'Tidak memeriksa keseimbangan energi pada model kedua.', 'Not checking energy balance for the second model.'),
  ];
  const reactionRubric = [
    criterion('balance', 25, 'Profil dan neraca permukaan', 'Profile and surface balance', tex`Tulis profil linear dan $k_m(C_{A,b}-C_{A,s})=k_sC_{A,s}$.`, tex`Write a linear profile and $k_m(C_{A,b}-C_{A,s})=k_sC_{A,s}$.`, 'Memakai konsentrasi curah langsung dalam hukum reaksi.', 'Using bulk concentration directly in the reaction law.'),
    criterion('flux', 30, 'Konsentrasi dan fluks', 'Concentration and flux', tex`Dapatkan $k_m=0.0120\,\mathrm{m/s}$, $C_{A,s}=0.0640\,\mathrm{mol/m^3}$, dan $N_A''=1.152\times10^{-3}\,\mathrm{mol/(m^2s)}$.`, tex`Obtain $k_m=0.0120\,\mathrm{m/s}$, $C_{A,s}=0.0640\,\mathrm{mol/m^3}$, and $N_A''=1.152\times10^{-3}\,\mathrm{mol/(m^2s)}$.`, 'Menambah dua laju atau memakai tebal dalam milimeter.', 'Adding two rates or using film thickness in millimetres.'),
    criterion('resistance', 25, 'Bandingkan hambatan', 'Compare resistances', tex`Dapatkan $R_d=83.33\,\mathrm{s/m}$ dan $R_r=55.56\,\mathrm{s/m}$; jangan abaikan salah satu.`, tex`Obtain $R_d=83.33\,\mathrm{s/m}$ and $R_r=55.56\,\mathrm{s/m}$; retain both.`, 'Memaksa konsentrasi permukaan nol tanpa batas reaksi sangat cepat.', 'Forcing zero surface concentration without a very-fast-reaction limit.'),
    criterion('catalyst', 20, 'Uji perubahan katalis', 'Test the catalyst change', tex`Fluks baru $1.440\times10^{-3}\,\mathrm{mol/(m^2s)}$, naik $25\%$, bukan $100\%$.`, tex`New flux is $1.440\times10^{-3}\,\mathrm{mol/(m^2s)}$, a $25\%$ rise, not $100\%$.`, 'Menggandakan fluks tanpa menghitung hambatan difusi.', 'Doubling flux without including diffusion resistance.'),
  ];

  const solutions: ProblemItem[] = [
    {
      id: 'ht-up4-a-radiation', kind: 'problem', slug: 'mock-up4-a-radiation',
      title: t('Mock-up A · Radiasi pipa dan selubung', 'Mock A · Pipe and shield radiation'),
      source: t('Mock-up UP-4/UAS A · Soal 1, pola ujian 2024', 'UP-4/UAS Mock A · Question 1, 2024 exam pattern'),
      analysisFormat: 'thermal-fluid', difficulty: 'menengah', estimatedMinutes: 30,
      tags: [t('Radiasi', 'Radiation'), t('Mock-up UP-4', 'UP-4 mock')],
      statement: cylinderPrompt,
      known: t('Uap menjaga pipa tetap panas. Selubung yang lebih dingin mengelilingi pipa dan menerima radiasi bersih. Kita menghitung pertukaran antara sisi luar pipa dan sisi dalam selubung.', 'Steam keeps the pipe hot. The cooler surrounding shield receives net radiation. We calculate exchange between the pipe exterior and the shield interior.'),
      given: [
        tex`$D_1=0.080\,\mathrm m$, $D_2=0.120\,\mathrm m$.`,
        tex`$T_1=140^\circ\mathrm C=413.15\,\mathrm K$, $T_2=40^\circ\mathrm C=313.15\,\mathrm K$.`,
        t(tex`$\varepsilon_1=0.75$, $\varepsilon_2=0.12$; kasus pembanding: $\varepsilon_2=0.80$.`, tex`$\varepsilon_1=0.75$, $\varepsilon_2=0.12$; comparison case: $\varepsilon_2=0.80$.`),
        t(tex`Konstanta soal: $\sigma=5.67\times10^{-8}\,\mathrm{W/(m^2K^4)}$. Kita pilih panjang acuan $L=1\,\mathrm m$.`, tex`Given constant: $\sigma=5.67\times10^{-8}\,\mathrm{W/(m^2K^4)}$. Choose reference length $L=1\,\mathrm m$.`),
      ],
      asked: t('Faktor pandang, rangkaian radiasi, kalor bersih per panjang, serta pengaruh perubahan emisivitas selubung.', 'View factors, radiation network, net heat per unit length, and the effect of changing shield emissivity.'),
      assumptions: [
        t('Silinder panjang dan sepusat: abaikan pelepasan radiasi melalui ujung, sehingga seluruh radiasi pipa mengenai selubung.', 'Long concentric cylinders: neglect radiation escaping through the ends, so all radiation leaving the pipe reaches the shield.'),
        t('Permukaan difus abu-abu dan suhunya seragam: satu radiositas mewakili tiap permukaan.', 'Diffuse gray surfaces with uniform temperatures: one radiosity represents each surface.'),
        t('Gas tidak berperan dalam radiasi. Hasil ini hanya komponen radiasi; udara dalam celah dapat menghantar kalor secara terpisah.', 'The gas does not participate in radiation. The result covers radiation only; air in the gap can transfer heat by other modes.'),
      ],
      simulation: { id: 'ht-up4-a-radiation-diagram', type: 'heat-transfer-diagram', title: t('Dua permukaan yang bertukar radiasi', 'The two radiating surfaces'), caption: t('Lihat arah kalor dari pipa panas ke selubung. Gambar menunjukkan penampang; panjang acuan 1 m.', 'Heat flows from the hot pipe to the shield. The diagram is a cross-section with a 1 m reference length.'), playback: false, params: [], data: { model: 'radiation-shield', D1: 0.08, D2: 0.12, T1: 413.15, T2: 313.15, epsilon1: 0.75, epsilon2: 0.12 } },
      sourceNotes: [t('Soal latihan baru mengikuti model UP4 2024. Selubung adalah permukaan kedua, bukan lapisan ketiga di antara dua permukaan lain.', 'This new practice problem follows the UP4 2024 model. The shield is the second surface, not a third layer between two other surfaces.')],
      steps: [
        {
          id: 'view-factors', title: t('Tentukan permukaan yang saling melihat', 'Identify which surfaces see each other'),
          hint: t('Sisi luar pipa cembung. Sisi dalam selubung cekung.', 'The pipe exterior is convex. The shield interior is concave.'),
          content: t(tex`Radiasi yang meninggalkan pipa pasti mengenai selubung jika kita mengabaikan ujung. Jadi $F_{12}=1$. Luas kedua permukaan berbeda, sehingga faktor arah balik perlu kita hitung.

$$A_1F_{12}=A_2F_{21},\qquad A_i=\pi D_iL.$$

$$F_{21}=\frac{D_1}{D_2}=\frac{0.080}{0.120}=\frac23.$$

Sisa radiasi selubung mengenai selubung sendiri: $F_{22}=1/3$. Kita memakai luas selimut, sehingga rasio luas mengikuti diameter, bukan diameter kuadrat.`, tex`With end effects neglected, all radiation leaving the pipe reaches the shield. Thus $F_{12}=1$. The surfaces have different areas, so we must calculate the reverse factor.

$$A_1F_{12}=A_2F_{21},\qquad A_i=\pi D_iL.$$

$$F_{21}=\frac{D_1}{D_2}=\frac{0.080}{0.120}=\frac23.$$

The remaining shield radiation strikes the shield itself: $F_{22}=1/3$. We use cylindrical side areas, so their ratio follows diameter, not diameter squared.`),
          checkpoint: { prompt: t('Mengapa faktor arah balik bukan 1?', 'Why is the reverse factor not 1?'), options: [{ id: 'area', label: t('Luas selubung lebih besar dan selubung dapat melihat dirinya.', 'The shield is larger and can see itself.'), feedback: t('Ya. Hubungan timbal balik memakai luas masing-masing permukaan.', 'Yes. Reciprocity includes each surface area.') }, { id: 'temperature', label: t('Suhu selubung lebih rendah.', 'Because the shield is cooler.'), feedback: t('Suhu mengubah pancaran, tetapi faktor pandang ditentukan oleh geometri.', 'Temperature changes emission, but geometry determines view factors.'), misconceptionTag: 'view-factor-temperature' }], correctOptionId: 'area' },
          formulaSources: [reciprocalLaw],
        },
        {
          id: 'network', title: t('Susun tiga hambatan radiasi', 'Build the three radiation resistances'),
          content: t(tex`Kita hubungkan daya pancar benda hitam $E_{b,1}$ ke $E_{b,2}$ melalui dua radiositas, $J_1$ dan $J_2$. **Radiositas** berarti seluruh radiasi yang meninggalkan permukaan, termasuk pantulan.

$$R_{s1}=\frac{1-\varepsilon_1}{\varepsilon_1A_1},\quad R_{12}=\frac1{A_1F_{12}},\quad R_{s2}=\frac{1-\varepsilon_2}{\varepsilon_2A_2}.$$

Ketiganya tersusun seri. Tidak ada simpul yang menampung energi pada keadaan tunak, sehingga laju kalor sama di setiap bagian rangkaian.

$$q=\frac{\sigma(T_1^4-T_2^4)}{R_{s1}+R_{12}+R_{s2}}.$$

Hambatan ini bersatuan $\mathrm{m^{-2}}$. Beda potensialnya memakai $\mathrm{W/m^2}$, sehingga hasil pembagian memberi watt.`, tex`We connect blackbody emissive power $E_{b,1}$ to $E_{b,2}$ through radiosities $J_1$ and $J_2$. **Radiosity** means all radiation leaving a surface, including reflected radiation.

$$R_{s1}=\frac{1-\varepsilon_1}{\varepsilon_1A_1},\quad R_{12}=\frac1{A_1F_{12}},\quad R_{s2}=\frac{1-\varepsilon_2}{\varepsilon_2A_2}.$$

The three resistances are in series. No node stores energy at steady state, so the same heat rate crosses each part of the network.

$$q=\frac{\sigma(T_1^4-T_2^4)}{R_{s1}+R_{12}+R_{s2}}.$$

These resistances have units of $\mathrm{m^{-2}}$. Their driving potential has units of $\mathrm{W/m^2}$, so the quotient gives watts.`),
          rationale: { whyThisMethod: t('Rangkaian memasukkan pantulan dari kedua permukaan. Emisivitas selubung rendah, sehingga hambatannya tidak boleh kita abaikan.', 'The network includes reflections from both surfaces. The shield has low emissivity, so its resistance matters.'), commonPitfall: t('Rumus benda kecil dalam lingkungan hitam besar tidak cocok untuk dua silinder berukuran sebanding.', 'The shortcut for a small object in large black surroundings does not fit two similarly sized cylinders.') },
          formulaSources: [cylinderLaw],
        },
        {
          id: 'heat-rate', title: t('Hitung kalor per panjang', 'Calculate heat per unit length'),
          content: t(tex`Masukkan $A_i=\pi D_iL$ dan $F_{12}=1$, lalu bagi laju kalor dengan $L$. Kita mendapat bentuk khusus silinder:

$$q'=\frac{\sigma\pi D_1(T_1^4-T_2^4)}{1/\varepsilon_1+(D_1/D_2)(1/\varepsilon_2-1)}.$$

$$q'=\frac{(5.67\times10^{-8})\pi(0.080)(413.15^4-313.15^4)}{1/0.75+(0.080/0.120)(1/0.12-1)}.$$

$$q'=44.7045\,\mathrm{W/m}.$$

Tanda positif berarti kalor bersih keluar dari pipa. Suhu wajib memakai kelvin. Selisih dua pangkat empat juga tidak sama dengan pangkat empat selisih suhu.`, tex`Insert $A_i=\pi D_iL$ and $F_{12}=1$, then divide the heat rate by $L$. The result gives the cylinder-specific form:

$$q'=\frac{\sigma\pi D_1(T_1^4-T_2^4)}{1/\varepsilon_1+(D_1/D_2)(1/\varepsilon_2-1)}.$$

$$q'=\frac{(5.67\times10^{-8})\pi(0.080)(413.15^4-313.15^4)}{1/0.75+(0.080/0.120)(1/0.12-1)}.$$

$$q'=44.7045\,\mathrm{W/m}.$$

The positive sign means net heat leaves the pipe. Use kelvin temperatures. A difference of fourth powers is also not the fourth power of a temperature difference.`),
          formulaSources: [cylinderLaw],
        },
        {
          id: 'compare', title: t('Ubah emisivitas dan periksa hasil', 'Change emissivity and check the result'),
          content: t(tex`Untuk permukaan selubung baru, kita hanya mengubah $\varepsilon_2$ menjadi $0.80$:

$$q'_{new}=185.4409\,\mathrm{W/m}.$$

Kalor naik sekitar $4.15$ kali. Sebaliknya, permukaan dengan $\varepsilon_2=0.12$ menurunkan komponen radiasi sekitar $75.9\%$ terhadap permukaan dengan emisivitas $0.80$.

Emisivitas rendah membuat hambatan permukaan lebih besar. Periksa batasnya: jika $T_1=T_2$, pembilang nol. Jika kedua permukaan hitam, hambatan permukaan hilang. Kedua batas itu sesuai fisika model.`, tex`For the new shield surface, change only $\varepsilon_2$ to $0.80$:

$$q'_{new}=185.4409\,\mathrm{W/m}.$$

The radiation rate increases by about $4.15$ times. Equivalently, the $\varepsilon_2=0.12$ surface reduces radiation by about $75.9\%$ relative to the $0.80$ surface.

Low emissivity creates greater surface resistance. Check the limits: when $T_1=T_2$, the numerator is zero. For two black surfaces, both surface resistances vanish. Both limits fit the model physics.`),
          formulaSources: [cylinderLaw],
        },
      ],
      finalAnswer: t(tex`$F_{12}=1$, $F_{21}=2/3$. Kalor radiasi dari pipa ke selubung $q'=44.70\,\mathrm{W/m}$. Saat $\varepsilon_2=0.80$, $q'=185.44\,\mathrm{W/m}$. Selubung beremisivitas rendah menekan komponen radiasi.`, tex`$F_{12}=1$, $F_{21}=2/3$. Radiation from pipe to shield is $q'=44.70\,\mathrm{W/m}$. At $\varepsilon_2=0.80$, $q'=185.44\,\mathrm{W/m}$. Low shield emissivity limits the radiation component.`),
      takeaway: t('Geometri menentukan faktor pandang; suhu dan emisivitas menentukan pertukaran bersih. Pisahkan kedua peran itu sebelum menghitung.', 'Geometry sets view factors; temperature and emissivity set net exchange. Separate those roles before calculating.'),
    },
    {
      id: 'ht-up4-a-diffusion', kind: 'problem', slug: 'mock-up4-a-diffusion',
      title: t('Mock-up A · Lama karburisasi baja', 'Mock A · Steel carburizing time'),
      source: t('Mock-up UP-4/UAS A · Soal 2, pola ujian 2024', 'UP-4/UAS Mock A · Question 2, 2024 exam pattern'),
      analysisFormat: 'thermal-fluid', difficulty: 'menengah', estimatedMinutes: 30,
      tags: [t('Difusi transien', 'Transient diffusion'), t('Mock-up UP-4', 'UP-4 mock')],
      statement: transientPrompt,
      known: t('Karbon masuk dari satu permukaan baja. Kandungan permukaan tetap, sedangkan kandungan di bagian dalam berubah seiring waktu. Kita mencari saat lokasi tertentu mencapai target.', 'Carbon enters through one steel surface. Surface content stays fixed while interior content changes with time. We seek the time at which a chosen location reaches its target.'),
      given: [
        t(tex`Data soal: $w_i=0.10\%=0.001$, $w_s=0.90\%=0.009$, $w_*=0.30\%=0.003$.`, tex`Given mass fractions: $w_i=0.10\%=0.001$, $w_s=0.90\%=0.009$, $w_*=0.30\%=0.003$.`),
        tex`$x_1=0.00060\,\mathrm m$, $x_2=0.00120\,\mathrm m$, $D_{AB}=1.2\times10^{-11}\,\mathrm{m^2/s}$.`,
        t(tex`Tebal baja $L=0.020\,\mathrm m$; data tabel soal $\operatorname{erfc}(0.81342)=0.25000$.`, tex`Steel thickness $L=0.020\,\mathrm m$; the supplied table value is $\operatorname{erfc}(0.81342)=0.25000$.`),
      ],
      asked: t('Kondisi model, waktu pada dua kedalaman, hubungan waktu dengan kedalaman, serta cek batas semi-tak hingga.', 'Model conditions, times at two depths, depth-time scaling, and a check of the semi-infinite limit.'),
      assumptions: [
        t('Difusi satu dimensi dari permukaan datar, dengan difusivitas dan massa jenis tetap.', 'One-dimensional diffusion from a flat surface, with constant diffusivity and density.'),
        t('Tidak ada reaksi atau aliran di dalam baja; perubahan kandungan hanya datang dari difusi.', 'No reaction or bulk flow inside the steel; diffusion alone changes carbon content.'),
        t('Kandungan permukaan segera mencapai nilai tetap. Batas belakang tidak memengaruhi daerah dekat permukaan selama waktu yang diperiksa.', 'Surface content instantly reaches its fixed value. The rear boundary does not affect the near-surface region during the times checked.'),
      ],
      simulation: { id: 'ht-up4-a-diffusion-diagram', type: 'heat-transfer-diagram', title: t('Karbon masuk dari permukaan', 'Carbon enters from the surface'), caption: t('Koordinat x masuk ke dalam baja. Profil konsentrasi turun dari nilai permukaan menuju nilai awal di bagian dalam.', 'Coordinate x points into the steel. Concentration falls from the surface value toward the initial interior value.'), playback: false, params: [], data: { model: 'diffusion-transient', x: 0.0006, D: 1.2e-11, wi: 0.001, ws: 0.009, wTarget: 0.003 } },
      sourceNotes: [t('Angka mock-up baru. Semua kandungan karbon memakai persen massa yang sama; ubah semuanya menjadi fraksi sebelum memasukkan data.', 'The mock uses new data. All carbon contents share the same mass-percentage basis; convert them all to fractions before substitution.')],
      steps: [
        {
          id: 'conditions', title: t('Nyatakan kondisi sebelum mencari rumus', 'State the conditions before choosing a formula'),
          content: t(tex`Kita ambil $x=0$ pada permukaan dan $x>0$ masuk ke baja. Sebelum proses mulai, semua titik memiliki kandungan yang sama:

$$w(x,0)=w_i.$$

Setelah proses mulai, permukaan tetap kaya karbon dan bagian yang sangat jauh belum berubah:

$$w(0,t)=w_s,\qquad w(\infty,t)=w_i.$$

Tanpa reaksi, neraca massa memberi $\partial w/\partial t=D_{AB}\,\partial^2w/\partial x^2$. Kondisi batas inilah yang memilih solusi semi-tak hingga dengan permukaan tetap.`, tex`Set $x=0$ at the surface and let $x>0$ point into the steel. Before the process starts, all points have the same carbon content:

$$w(x,0)=w_i.$$

After the process starts, the surface stays carbon-rich while the far interior remains unchanged:

$$w(0,t)=w_s,\qquad w(\infty,t)=w_i.$$

With no reaction, mass balance gives $\partial w/\partial t=D_{AB}\,\partial^2w/\partial x^2$. These boundary conditions select the constant-surface semi-infinite solution.`),
          formulaSources: [transientLaw],
        },
        {
          id: 'ratio', title: t('Ubah target menjadi rasio konsentrasi', 'Turn the target into a concentration ratio'),
          hint: t('Gunakan selisih terhadap kandungan awal pada pembilang dan penyebut.', 'Use differences from the initial content in both numerator and denominator.'),
          content: t(tex`Nah, kita sudah punya kondisi batas. Solusi yang memenuhi kondisi itu adalah

$$\frac{w(x,t)-w_i}{w_s-w_i}=\operatorname{erfc}\!\left(\frac{x}{2\sqrt{D_{AB}t}}\right).$$

Untuk target kita,

$$\frac{0.003-0.001}{0.009-0.001}=0.25.$$

Jadi argumen fungsi erfc harus bernilai $z=0.81342$, sesuai data tabel. Jika kamu memakai tabel erf, cari $\operatorname{erf}(z)=1-0.25=0.75$. Jangan langsung mencari erf bernilai $0.25$.`, tex`Now we have the boundary conditions. The solution that fits them is

$$\frac{w(x,t)-w_i}{w_s-w_i}=\operatorname{erfc}\!\left(\frac{x}{2\sqrt{D_{AB}t}}\right).$$

For our target,

$$\frac{0.003-0.001}{0.009-0.001}=0.25.$$

The erfc argument must therefore be $z=0.81342$, using the supplied table value. If you use an erf table, find $\operatorname{erf}(z)=1-0.25=0.75$. Do not look up erf equal to $0.25$.`),
          checkpoint: { prompt: t('Rasio yang harus kita masukkan ke erfc adalah ...', 'The ratio to use with erfc is ...'), options: [{ id: 'increment', label: tex`$(w_*-w_i)/(w_s-w_i)$`, feedback: t('Benar. Rasio ini nol pada kondisi awal dan satu di permukaan.', 'Correct. This ratio is zero initially and one at the surface.') }, { id: 'absolute', label: tex`$w_*/w_s$`, feedback: t('Rasio tersebut mengabaikan karbon yang sudah ada sejak awal.', 'That ratio ignores carbon already present initially.'), misconceptionTag: 'ignore-initial-concentration' }], correctOptionId: 'increment' },
          formulaSources: [transientLaw, historical2024],
        },
        {
          id: 'time', title: t('Pisahkan waktu dan periksa satuannya', 'Isolate time and check its units'),
          content: t(tex`Dari $z=x/(2\sqrt{D_{AB}t})$, kuadratkan kedua ruas dan pisahkan $t$:

$$t=\frac{x^2}{4D_{AB}z^2}.$$

$$t_1=\frac{(0.00060)^2}{4(1.2\times10^{-11})(0.81342)^2}=1.1335\times10^4\,\mathrm s.$$

$$t_1=3.149\,\mathrm h.$$

Pembilang bersatuan $\mathrm{m^2}$ dan penyebut $\mathrm{m^2/s}$, sehingga hasilnya detik. Kandungan target juga berada di antara kandungan awal dan permukaan, sesuai proses karbon masuk.`, tex`Starting from $z=x/(2\sqrt{D_{AB}t})$, square both sides and isolate $t$:

$$t=\frac{x^2}{4D_{AB}z^2}.$$

$$t_1=\frac{(0.00060)^2}{4(1.2\times10^{-11})(0.81342)^2}=1.1335\times10^4\,\mathrm s.$$

$$t_1=3.149\,\mathrm h.$$

The numerator has units of $\mathrm{m^2}$ and the denominator $\mathrm{m^2/s}$, giving seconds. The target also lies between initial and surface contents, as expected for inward carbon diffusion.`),
          formulaSources: [transientLaw],
        },
        {
          id: 'depth', title: t('Bandingkan dua kedalaman', 'Compare the two depths'),
          content: t(tex`Target kandungan dan kondisi permukaan tetap sama, sehingga $z$ tetap. Nilai $D_{AB}$ juga tetap. Dari persamaan waktu,

$$\frac{t_2}{t_1}=\left(\frac{x_2}{x_1}\right)^2=2^2=4.$$

$$t_2=4.5341\times10^4\,\mathrm s=12.595\,\mathrm h.$$

Jarak khas yang tercapai oleh difusi sebanding dengan $\sqrt{t}$. Karena itu, menjangkau kedalaman dua kali memerlukan waktu empat kali pada model yang sama.`, tex`The target and surface conditions are unchanged, so $z$ stays fixed. Diffusivity also stays fixed. From the time relation,

$$\frac{t_2}{t_1}=\left(\frac{x_2}{x_1}\right)^2=2^2=4.$$

$$t_2=4.5341\times10^4\,\mathrm s=12.595\,\mathrm h.$$

The characteristic distance reached by diffusion scales with $\sqrt{t}$. Reaching twice the depth therefore takes four times as long under the same model.`),
          formulaSources: [transientLaw],
        },
        {
          id: 'validity', title: t('Periksa apakah batas belakang ikut berubah', 'Check whether the rear face changes'),
          content: t(tex`Pada waktu pertama, $2\sqrt{D_{AB}t_1}=0.738\,\mathrm{mm}$. Pada waktu kedua, nilainya $1.475\,\mathrm{mm}$. Kedua panjang itu jauh di bawah tebal baja $20\,\mathrm{mm}$.

Untuk cek yang lebih langsung, pakai waktu yang paling lama pada bagian belakang:

$$z_{back}=\frac{20}{1.475}\approx13.56.$$

Nilai $\operatorname{erfc}(13.56)$ sangat dekat nol. Jadi kenaikan kandungan pada sisi belakang dapat kita abaikan. Model semi-tak hingga masih sesuai untuk kedua target, tetapi bukan untuk semua waktu pemanasan.`, tex`At the first time, $2\sqrt{D_{AB}t_1}=0.738\,\mathrm{mm}$. At the second time, it is $1.475\,\mathrm{mm}$. Both are much smaller than the $20\,\mathrm{mm}$ steel thickness.

For a direct check, use the longer time at the rear face:

$$z_{back}=\frac{20}{1.475}\approx13.56.$$

The value of $\operatorname{erfc}(13.56)$ is nearly zero. We can therefore neglect the rise in carbon content at the rear face. The semi-infinite model suits both targets, but not every possible treatment time.`),
          formulaSources: [transientLaw],
        },
      ],
      finalAnswer: t(tex`Pada kedalaman $0.60\,\mathrm{mm}$: $t=3.149\,\mathrm h$. Pada $1.20\,\mathrm{mm}$: $t=12.595\,\mathrm h$. Kedua waktu masih sesuai model semi-tak hingga untuk baja setebal $20\,\mathrm{mm}$.`, tex`At depth $0.60\,\mathrm{mm}$: $t=3.149\,\mathrm h$. At $1.20\,\mathrm{mm}$: $t=12.595\,\mathrm h$. Both times remain compatible with a semi-infinite model for the $20\,\mathrm{mm}$ thick steel.`),
      takeaway: t('Mulai dari kondisi batas dan rasio kandungan. Hubungan waktu dengan kuadrat kedalaman baru berlaku saat target dan kondisi lain tetap.', 'Start with boundary conditions and the content ratio. Time scales with depth squared only when the target and other conditions stay fixed.'),
    },
    {
      id: 'ht-up4-b-enclosure', kind: 'problem', slug: 'mock-up4-b-enclosure',
      title: t('Mock-up B · Radiasi sumber, dinding, dan bukaan', 'Mock B · Source, wall, and opening radiation'),
      source: t('Mock-up UP-4/UAS B · Soal 1, pola ujian 2025', 'UP-4/UAS Mock B · Question 1, 2025 exam pattern'),
      analysisFormat: 'thermal-fluid', difficulty: 'lanjut', estimatedMinutes: 40,
      tags: [t('Radiasi ruang tertutup', 'Enclosure radiation'), t('Mock-up UP-4', 'UP-4 mock')],
      statement: enclosurePrompt,
      known: t('Sumber panas memancarkan radiasi ke bukaan dan dinding samping. Radiasi dapat kembali ke sumber setelah memantul. Kita membandingkan dinding tanpa kalor bersih dengan dinding yang memakai pendingin.', 'A hot source radiates toward an opening and side walls. Reflected radiation can return to the source. We compare a wall with zero net heat to a wall held cold by cooling.'),
      given: [
        tex`$A_1=A_2=0.040\,\mathrm{m^2}$, $A_w=0.240\,\mathrm{m^2}$.`,
        tex`$T_1=1000\,\mathrm K$, $T_2=300\,\mathrm K$, $\varepsilon_1=0.90$, $\varepsilon_2=1$.`,
        tex`$F_{12}=F_{21}=0.12$, $F_{1w}=F_{2w}=0.88$, $F_{11}=F_{22}=0$.`,
        t(tex`Kasus dinding pertama: $q_w=0$. Kasus kedua: $T_w=300\,\mathrm K$, $\rho_w=0.95$, $\varepsilon_w=0.05$.`, tex`First wall case: $q_w=0$. Second case: $T_w=300\,\mathrm K$, $\rho_w=0.95$, $\varepsilon_w=0.05$.`),
        tex`$F(3000)=0.273232$, $F(6000)=0.737818$ ${t('untuk', 'for')} $\lambda T$ ${t('dalam', 'in')} $\mu\mathrm{m\,K}$; $\sigma=5.67\times10^{-8}\,\mathrm{W/(m^2K^4)}$.`,
      ],
      asked: t('Pancaran sumber pada 3 sampai 6 μm, kalor bersih bukaan untuk kedua kondisi dinding, suhu dinding tanpa rugi bersih, dan beban pendingin dinding.', 'Source emission from 3 to 6 μm, net opening heat for both wall conditions, reradiating wall temperature, and wall cooling load.'),
      assumptions: [
        t('Semua permukaan difus, abu-abu, dan tidak tembus radiasi. Emisivitas sumber sama untuk seluruh rentang yang dihitung.', 'All surfaces are diffuse, gray, and opaque. Source emissivity is constant across the spectral band used.'),
        t('Gabungan dinding memakai satu suhu dan satu radiositas. Pendekatan ini mengikuti model tiga permukaan, bukan solusi rinci setiap titik dinding.', 'The grouped walls use one temperature and one radiosity. This grouped model uses three surfaces, so it does not resolve each point on a wall.'),
        t('Bukaan bertindak sebagai permukaan hitam pada 300 K. Kalor keluar bersih harus mengurangi radiasi yang masuk dari lingkungan.', 'The opening acts as a black surface at 300 K. Net outward heat must subtract incoming environmental radiation.'),
        t('Keadaan tunak; gas tidak berperan dalam radiasi. Pendingin dinding hanya ada pada kasus kedua.', 'Steady state with no gas radiation. Wall cooling acts only in the second case.'),
      ],
      simulation: { id: 'ht-up4-b-enclosure-diagram', type: 'heat-transfer-diagram', title: t('Sumber, dinding, dan bukaan', 'Source, walls, and opening'), caption: t('Permukaan 1 adalah sumber; 2 adalah bukaan; w menggabungkan dinding samping. Semua faktor pandang mengikuti data soal.', 'Surface 1 is the source; 2 is the opening; w groups the side walls. All view factors follow the supplied data.'), playback: false, params: [], data: { model: 'radiation-enclosure', A1: 0.04, A2: 0.04, Aw: 0.24, T1: 1000, T2: 300, F12: 0.12, epsilon1: 0.9 } },
      sourceNotes: [t('Mock-up ini mengikuti pola UP4 2025 dengan data baru. Panjang gelombang, jenis pantulan, suhu lingkungan, dan kondisi dinding tertulis jelas untuk menghindari ambiguitas naskah sumber.', 'This mock follows the UP4 2025 pattern with new data. Wavelength units, reflection type, surroundings, and wall conditions are explicit to avoid ambiguities in the source paper.')],
      steps: [
        {
          id: 'band', title: t('Hitung pancaran sumber dalam rentang', 'Calculate source emission in the band'),
          content: t(tex`Kita mulai dari pancaran sumber saja. Rentang $3$ sampai $6\,\mu\mathrm m$ pada $1000\,\mathrm K$ memberi $\lambda T=3000$ sampai $6000\,\mu\mathrm{m\,K}$.

$$F_{3\to6}=0.737818-0.273232=0.464586.$$

$$q_{3\to6}=A_1\varepsilon_1\sigma T_1^4F_{3\to6}$$

$$=(0.040)(0.90)(56700)(0.464586)=948.31\,\mathrm W.$$

Nilai ini belum mengurangi radiasi yang kembali ke sumber. Karena itu, jangan pakai hasil pancaran ini sebagai kalor bersih melalui bukaan.`, tex`Start with source emission alone. The $3$ to $6\,\mu\mathrm m$ band at $1000\,\mathrm K$ gives $\lambda T=3000$ to $6000\,\mu\mathrm{m\,K}$.

$$F_{3\to6}=0.737818-0.273232=0.464586.$$

$$q_{3\to6}=A_1\varepsilon_1\sigma T_1^4F_{3\to6}$$

$$=(0.040)(0.90)(56700)(0.464586)=948.31\,\mathrm W.$$

This value does not subtract radiation returning to the source. Do not use source emission as the net heat rate through the opening.`),
          formulaSources: [band, historical2025],
        },
        {
          id: 'factors', title: t('Lengkapi faktor pandang dan radiositas', 'Complete the view factors and radiosity model'),
          content: t(tex`Kedua bidang ujung mempunyai luas yang sama. Dari hubungan timbal balik,

$$F_{w1}=F_{w2}=\frac{0.040}{0.240}(0.88)=0.146667.$$

Aturan jumlah memberi $F_{ww}=1-2(0.146667)=0.706667$. Dinding cekung dapat melihat dirinya sendiri.

Untuk permukaan abu-abu,

$$J_i=\varepsilon_iE_{b,i}+(1-\varepsilon_i)G_i,\quad G_i=\sum_jF_{ij}J_j.$$

Sumber memiliki $E_{b,1}=56700\,\mathrm{W/m^2}$. Bukaan hitam memiliki $J_2=E_{b,2}=459.27\,\mathrm{W/m^2}$. Kita perlu mencari $J_1$ dan $J_w$.`, tex`The end surfaces have equal areas. Reciprocity gives

$$F_{w1}=F_{w2}=\frac{0.040}{0.240}(0.88)=0.146667.$$

The summation rule gives $F_{ww}=1-2(0.146667)=0.706667$. The concave wall can see itself.

For a gray surface,

$$J_i=\varepsilon_iE_{b,i}+(1-\varepsilon_i)G_i,\quad G_i=\sum_jF_{ij}J_j.$$

The source has $E_{b,1}=56700\,\mathrm{W/m^2}$. The black opening has $J_2=E_{b,2}=459.27\,\mathrm{W/m^2}$. We still need $J_1$ and $J_w$.`),
          formulaSources: [reciprocalLaw, enclosureLaw],
        },
        {
          id: 'reradiating', title: t('Gunakan neraca dinding tanpa kalor bersih', 'Use the zero-net-heat wall balance'),
          hint: t('Kalor bersih nol memberi Jw sama dengan radiasi yang datang. Dua sambungan ke dinding punya luas-faktor yang sama.', 'Zero net heat makes Jw equal to irradiation. Both wall connections have the same area-factor product.'),
          content: t(tex`Saat $q_w=0$, dinding tidak mengambil energi bersih. Neraca pada dinding memberi

$$J_w=G_w,\qquad J_w=\frac{J_1+J_2}{2}.$$

Ada lintasan langsung dari sumber ke bukaan dan lintasan melalui dinding. Konduktansi ruang gabungannya adalah

$$K=A_1F_{12}+\frac{A_1F_{1w}}2=0.0224\,\mathrm{m^2}.$$

Sumber masih punya hambatan permukaan $R_{s1}=(1-0.90)/(0.90\times0.040)=2.77778\,\mathrm{m^{-2}}$.

$$q_{out}=\frac{E_{b,1}-J_2}{R_{s1}+1/K}=1186.00\,\mathrm W.$$

Seluruh kalor **bersih** sumber keluar melalui bukaan, karena tidak ada pengambilan kalor pada dinding.`, tex`When $q_w=0$, the wall removes no net energy. Its balance gives

$$J_w=G_w,\qquad J_w=\frac{J_1+J_2}{2}.$$

Heat travels directly from source to opening and indirectly through the wall. Their combined space conductance is

$$K=A_1F_{12}+\frac{A_1F_{1w}}2=0.0224\,\mathrm{m^2}.$$

The source still has surface resistance $R_{s1}=(1-0.90)/(0.90\times0.040)=2.77778\,\mathrm{m^{-2}}$.

$$q_{out}=\frac{E_{b,1}-J_2}{R_{s1}+1/K}=1186.00\,\mathrm W.$$

All **net** source heat leaves through the opening because the wall removes no net heat.`),
          rationale: { whyThisMethod: t('Neraca dinding menghilangkan satu peubah. Kita tetap memasukkan radiasi yang kembali ke sumber.', 'The wall balance removes one unknown while retaining radiation that returns to the source.'), commonPitfall: t('Kalor dinding nol tidak berarti radiositas dinding nol.', 'Zero wall heat does not mean zero wall radiosity.') },
          formulaSources: [enclosureLaw],
        },
        {
          id: 'wall-temperature', title: t('Cari suhu dinding yang memancarkan kembali', 'Find the reradiating wall temperature'),
          content: t(tex`Nah, sekarang kita dapat menghitung radiositas sumber dari penurunan pada hambatan permukaannya:

$$J_1=E_{b,1}-q_{out}R_{s1}=53405.56\,\mathrm{W/m^2}.$$

$$J_w=\frac{53405.56+459.27}{2}=26932.42\,\mathrm{W/m^2}.$$

Dinding yang memancarkan kembali pada keadaan tunak memenuhi $E_{b,w}=J_w$ untuk emisivitas tidak nol. Maka

$$T_w=\left(\frac{J_w}{\sigma}\right)^{1/4}=830.18\,\mathrm K.$$

Suhu dinding berada di antara suhu lingkungan dan sumber. Dinding ini jelas berbeda dari dinding yang dipaksa tetap pada $300\,\mathrm K$.`, tex`Now we can obtain source radiosity from the drop across its surface resistance:

$$J_1=E_{b,1}-q_{out}R_{s1}=53405.56\,\mathrm{W/m^2}.$$

$$J_w=\frac{53405.56+459.27}{2}=26932.42\,\mathrm{W/m^2}.$$

A steady reradiating wall with nonzero emissivity satisfies $E_{b,w}=J_w$. Thus

$$T_w=\left(\frac{J_w}{\sigma}\right)^{1/4}=830.18\,\mathrm K.$$

The wall temperature lies between the surroundings and source temperatures. This wall differs from one held at $300\,\mathrm K$.`),
          checkpoint: { prompt: t('Apakah kita boleh mempertahankan Tw = 300 K sambil tetap memakai qw = 0?', 'Can we keep Tw = 300 K while still using qw = 0?'), options: [{ id: 'no', label: t('Tidak; kedua kondisi dinding itu menentukan neraca yang berbeda.', 'No; the two wall conditions define different balances.'), feedback: t('Benar. Pendingin harus mengambil energi agar dinding tetap dingin.', 'Correct. Cooling must remove energy to keep the walls cold.') }, { id: 'yes', label: t('Ya; pantulan 95% berarti dinding selalu tanpa kalor bersih.', 'Yes; 95% reflection always means zero net wall heat.'), feedback: t('Pantulan tidak menetapkan suhu atau neraca energi dinding.', 'Reflectivity does not set wall temperature or energy balance.'), misconceptionTag: 'reflector-is-reradiating' }], correctOptionId: 'no' },
          formulaSources: [enclosureLaw],
        },
        {
          id: 'cooled-wall', title: t('Susun ulang persamaan untuk dinding dingin', 'Rebuild the equations for cold walls'),
          content: t(tex`Pada kasus kedua, $E_{b,w}=J_2=459.27\,\mathrm{W/m^2}$ dan $\varepsilon_w=0.05$. Kita tidak lagi menetapkan $q_w=0$.

$$J_1=0.90(56700)+0.10(0.12J_2+0.88J_w),$$

$$J_w=0.05(459.27)+0.95\left(0.146667J_1+0.146667J_2+0.706667J_w\right).$$

Gunakan faktor pandang tanpa pembulatan saat menghitung. Kumpulkan suku $J_1$ dan $J_w$, lalu selesaikan dua persamaan linear:

$$J_1=53037.42,\qquad J_w=22748.99\quad\mathrm{W/m^2}.$$

Radiositas dinding masih jauh di atas pancaran sendiri. Sebagian besar radiasi yang keluar dari dinding berasal dari pantulan.`, tex`For the second case, $E_{b,w}=J_2=459.27\,\mathrm{W/m^2}$ and $\varepsilon_w=0.05$. We no longer impose $q_w=0$.

$$J_1=0.90(56700)+0.10(0.12J_2+0.88J_w),$$

$$J_w=0.05(459.27)+0.95\left(0.146667J_1+0.146667J_2+0.706667J_w\right).$$

Keep unrounded view factors during calculation. Collect the $J_1$ and $J_w$ terms and solve the two linear equations:

$$J_1=53037.42,\qquad J_w=22748.99\quad\mathrm{W/m^2}.$$

Wall radiosity is still much larger than its own emission. Most radiation leaving the wall comes from reflection.`),
          formulaSources: [enclosureLaw],
        },
        {
          id: 'conservation', title: t('Hitung keluaran dan tutup neraca energi', 'Calculate output and close the energy balance'),
          content: t(tex`Bukaan menerima radiasi dari sumber dan dinding, lalu mengirim radiasi lingkungan ke dalam. Kalor keluar bersih adalah

$$q_{out}=A_2(0.12J_1+0.88J_w-J_2)=1036.97\,\mathrm W.$$

Pendingin mengambil kalor yang diserap dinding secara bersih:

$$q_{cool}=\frac{A_w\varepsilon_w}{1-\varepsilon_w}(J_w-E_{b,w})=281.55\,\mathrm W.$$

Kalor bersih sumber adalah $q_1=A_1[J_1-(0.12J_2+0.88J_w)]=1318.53\,\mathrm W$. Cek akhirnya:

$$1318.53=1036.97+281.55\quad\mathrm W.$$

Selisih kecil berasal dari pembulatan. Dinding dingin menurunkan kalor yang keluar melalui bukaan karena pendingin mengambil sebagian energi.`, tex`The opening receives radiation from the source and walls, then sends environmental radiation inward. Net outward heat is

$$q_{out}=A_2(0.12J_1+0.88J_w-J_2)=1036.97\,\mathrm W.$$

Cooling removes the net heat absorbed by the walls:

$$q_{cool}=\frac{A_w\varepsilon_w}{1-\varepsilon_w}(J_w-E_{b,w})=281.55\,\mathrm W.$$

Net source heat is $q_1=A_1[J_1-(0.12J_2+0.88J_w)]=1318.53\,\mathrm W$. The final check is

$$1318.53=1036.97+281.55\quad\mathrm W.$$

The small difference comes from rounding. Cold walls reduce heat leaving through the opening because wall cooling removes some of the energy.`),
          formulaSources: [enclosureLaw],
        },
      ],
      finalAnswer: t(tex`Pancaran sumber pada $3$ sampai $6\,\mu\mathrm m$: $948.31\,\mathrm W$. Dinding tanpa kalor bersih: $q_{out}=1186.00\,\mathrm W$, $T_w=830.18\,\mathrm K$. Dinding pada $300\,\mathrm K$: $q_{out}=1036.97\,\mathrm W$ dan $q_{cool}=281.55\,\mathrm W$.`, tex`Source emission from $3$ to $6\,\mu\mathrm m$: $948.31\,\mathrm W$. Reradiating walls: $q_{out}=1186.00\,\mathrm W$, $T_w=830.18\,\mathrm K$. Walls held at $300\,\mathrm K$: $q_{out}=1036.97\,\mathrm W$ and $q_{cool}=281.55\,\mathrm W$.`),
      takeaway: t('Reflektivitas belum menentukan neraca dinding. Tulis suhu atau syarat kalor bersih terlebih dahulu, lalu bedakan pancaran sumber dari keluaran bersih.', 'Reflectivity alone does not set the wall balance. State its temperature or net-heat condition first, then distinguish source emission from net output.'),
    },
    {
      id: 'ht-up4-b-reaction', kind: 'problem', slug: 'mock-up4-b-reaction',
      title: t('Mock-up B · Difusi dan reaksi permukaan', 'Mock B · Diffusion and surface reaction'),
      source: t('Mock-up UP-4/UAS B · Soal 2, pola ujian 2025', 'UP-4/UAS Mock B · Question 2, 2025 exam pattern'),
      analysisFormat: 'thermal-fluid', difficulty: 'menengah', estimatedMinutes: 30,
      tags: [t('Difusi tunak', 'Steady diffusion'), t('Mock-up UP-4', 'UP-4 mock')],
      statement: reactionPrompt,
      known: t('Spesies A melewati lapisan gas lalu bereaksi pada permukaan. Kedua proses berlangsung berurutan. Konsentrasi permukaan belum kita ketahui karena reaksi tidak seketika.', 'Species A crosses a gas film and then reacts at the surface. The processes act in sequence. Surface concentration is unknown because reaction is not instantaneous.'),
      given: [
        tex`$\delta=0.00150\,\mathrm m$, $D_{AB}=1.80\times10^{-5}\,\mathrm{m^2/s}$.`,
        tex`$C_{A,b}=0.160\,\mathrm{mol/m^3}$, $k_s=0.0180\,\mathrm{m/s}$.`,
        t(tex`Hukum konsumsi: $r_s=k_sC_{A,s}$. Kasus katalis baru: $k_{s,new}=0.0360\,\mathrm{m/s}$.`, tex`Consumption law: $r_s=k_sC_{A,s}$. New-catalyst case: $k_{s,new}=0.0360\,\mathrm{m/s}$.`),
      ],
      asked: t('Profil konsentrasi, konsentrasi permukaan, fluks, perbandingan dua hambatan, serta pengaruh katalis baru.', 'Concentration profile, surface concentration, flux, resistance comparison, and the effect of the new catalyst.'),
      assumptions: [
        t('Keadaan tunak: permukaan tidak menumpuk spesies A, sehingga laju difusi masuk sama dengan laju reaksi.', 'Steady state: species A does not accumulate at the surface, so incoming diffusion equals reaction consumption.'),
        t('Lapisan datar satu dimensi dengan difusivitas tetap dan tanpa reaksi di gas: profil konsentrasi linear.', 'A flat one-dimensional film with constant diffusivity and no gas reaction gives a linear concentration profile.'),
        t('Spesies A encer, sesuai soal. Kita mengabaikan aliran total akibat transfer massa dan memakai fluks Fick sebagai fluks total.', 'Species A is dilute as stated. Neglect mass-transfer-induced bulk motion and use Fick diffusion as the total flux.'),
      ],
      simulation: { id: 'ht-up4-b-reaction-diagram', type: 'heat-transfer-diagram', title: t('Lapisan gas dan permukaan reaktif', 'Gas film and reacting surface'), caption: t('Arah x dan fluks positif menuju permukaan. Konsentrasi turun dari gas curah ke permukaan, lalu reaksi mengonsumsi A.', 'Positive x and flux point toward the surface. Concentration falls from bulk gas to surface, where reaction consumes A.'), playback: false, params: [], data: { model: 'diffusion-reaction', delta: 0.0015, D: 1.8e-5, Cb: 0.16, ks: 0.018 } },
      sourceNotes: [t('Soal baru mengikuti bentuk difusi-reaksi UP4 2025. Satuan difusivitas, koefisien reaksi, dan syarat gas encer tertulis jelas pada mock-up.', 'This new problem follows the UP4 2025 diffusion-reaction format. The mock explicitly states diffusivity units, reaction-coefficient units, and the dilute-gas condition.')],
      steps: [
        {
          id: 'profile', title: t('Tentukan profil dan arah fluks', 'Set the profile and flux direction'),
          content: t(tex`Ambil $x=0$ pada gas curah dan $x=\delta$ pada permukaan. Tanpa reaksi di gas, keadaan tunak membuat fluks sama di seluruh lapisan. Hukum Fick memberi

$$N_A''=-D_{AB}\frac{dC_A}{dx}.$$

Dengan difusivitas tetap, konsentrasi berubah linear:

$$C_A(x)=C_{A,b}-\frac{C_{A,b}-C_{A,s}}{\delta}x.$$

Maka $N_A''=k_m(C_{A,b}-C_{A,s})$, dengan $k_m=D_{AB}/\delta=0.0120\,\mathrm{m/s}$. Konsentrasi turun saat $x$ naik; tanda minus pada hukum Fick membuat fluks menuju permukaan positif.`, tex`Set $x=0$ in the bulk gas and $x=\delta$ at the surface. With no gas reaction, steady state makes flux constant across the film. Fick's law gives

$$N_A''=-D_{AB}\frac{dC_A}{dx}.$$

Constant diffusivity makes the concentration profile linear:

$$C_A(x)=C_{A,b}-\frac{C_{A,b}-C_{A,s}}{\delta}x.$$

Thus $N_A''=k_m(C_{A,b}-C_{A,s})$, where $k_m=D_{AB}/\delta=0.0120\,\mathrm{m/s}$. Concentration falls as $x$ increases; Fick's minus sign makes flux toward the surface positive.`),
          formulaSources: [filmLaw],
        },
        {
          id: 'surface-balance', title: t('Samakan laju datang dan laju konsumsi', 'Match arrival and consumption rates'),
          content: t(tex`Tidak ada penumpukan di permukaan. Karena itu, semua A yang tiba harus habis melalui reaksi:

$$k_m(C_{A,b}-C_{A,s})=k_sC_{A,s}.$$

Kumpulkan suku konsentrasi permukaan:

$$C_{A,s}=\frac{k_m}{k_m+k_s}C_{A,b}=\frac{0.0120}{0.0120+0.0180}(0.160).$$

$$C_{A,s}=0.0640\,\mathrm{mol/m^3}.$$

Nilainya lebih rendah dari gas curah, tetapi tidak nol. Jika kita memaksa konsentrasi permukaan nol pada reaksi berkecepatan terbatas, laju reaksinya juga nol.`, tex`There is no surface accumulation. Every mole of A arriving must therefore react:

$$k_m(C_{A,b}-C_{A,s})=k_sC_{A,s}.$$

Collect the surface-concentration terms:

$$C_{A,s}=\frac{k_m}{k_m+k_s}C_{A,b}=\frac{0.0120}{0.0120+0.0180}(0.160).$$

$$C_{A,s}=0.0640\,\mathrm{mol/m^3}.$$

The value is below the bulk concentration, but not zero. Forcing surface concentration to zero with a finite reaction coefficient would also force the reaction rate to zero.`),
          checkpoint: { prompt: t('Konsentrasi mana yang masuk hukum reaksi?', 'Which concentration belongs in the reaction law?'), options: [{ id: 'surface', label: t(tex`Konsentrasi tepat pada permukaan, $C_{A,s}$.`, tex`The local surface concentration, $C_{A,s}$.`), feedback: t('Benar. Reaksi mengonsumsi spesies yang sudah mencapai permukaan.', 'Correct. Reaction consumes species that has reached the surface.') }, { id: 'bulk', label: t(tex`Konsentrasi gas curah, $C_{A,b}$, tanpa koreksi.`, tex`The bulk concentration, $C_{A,b}$, without adjustment.`), feedback: t('Gas curah tidak langsung menyentuh permukaan karena ada hambatan difusi.', 'The gas film creates a concentration drop before species reaches the surface.'), misconceptionTag: 'bulk-equals-surface-concentration' }], correctOptionId: 'surface' },
          formulaSources: [filmLaw],
        },
        {
          id: 'flux', title: t('Hitung fluks dari kedua sisi', 'Calculate flux from both sides'),
          content: t(tex`Dari sisi reaksi,

$$N_A''=k_sC_{A,s}=(0.0180)(0.0640)=1.152\times10^{-3}\,\mathrm{mol/(m^2s)}.$$

Dari sisi gas,

$$N_A''=0.0120(0.160-0.0640)=1.152\times10^{-3}\,\mathrm{mol/(m^2s)}.$$

Kedua hasil sama, sehingga neraca permukaan terpenuhi. Satuan $\mathrm{m/s}$ dikali $\mathrm{mol/m^3}$ memberi $\mathrm{mol/(m^2s)}$. Kita menghitung fluks, jadi luas permukaan tidak diperlukan.`, tex`From the reaction side,

$$N_A''=k_sC_{A,s}=(0.0180)(0.0640)=1.152\times10^{-3}\,\mathrm{mol/(m^2s)}.$$

From the gas side,

$$N_A''=0.0120(0.160-0.0640)=1.152\times10^{-3}\,\mathrm{mol/(m^2s)}.$$

The results match, so the surface balance holds. Units of $\mathrm{m/s}$ times $\mathrm{mol/m^3}$ give $\mathrm{mol/(m^2s)}$. We don't need surface area because the requested result is flux.`),
          formulaSources: [filmLaw],
        },
        {
          id: 'resistances', title: t('Bandingkan dua hambatan', 'Compare the two resistances'),
          content: t(tex`Hilangkan $C_{A,s}$ dari kedua hubungan untuk memperoleh

$$N_A''=\frac{C_{A,b}}{\delta/D_{AB}+1/k_s}.$$

Hambatan per luas pada bentuk ini adalah

$$R_d=\frac{\delta}{D_{AB}}=83.33\,\mathrm{s/m},\qquad R_r=\frac1{k_s}=55.56\,\mathrm{s/m}.$$

Difusi menyumbang $60\%$ dari hambatan total. Reaksi menyumbang $40\%$, sehingga kita belum boleh mengabaikannya. Konsentrasi permukaan masih $40\%$ dari konsentrasi curah; pendekatan $C_{A,s}\approx0$ terlalu kasar untuk kasus ini.`, tex`Eliminate $C_{A,s}$ from the two relations to obtain

$$N_A''=\frac{C_{A,b}}{\delta/D_{AB}+1/k_s}.$$

The unit-area resistances in this form are

$$R_d=\frac{\delta}{D_{AB}}=83.33\,\mathrm{s/m},\qquad R_r=\frac1{k_s}=55.56\,\mathrm{s/m}.$$

Diffusion contributes $60\%$ of total resistance. Reaction contributes $40\%$, so we can't neglect it. Surface concentration is still $40\%$ of the bulk value; taking $C_{A,s}\approx0$ is too crude here.`),
          formulaSources: [filmLaw],
        },
        {
          id: 'catalyst', title: t('Uji apakah katalis menggandakan fluks', 'Check whether the catalyst doubles flux'),
          content: t(tex`Katalis baru menggandakan $k_s$ menjadi $0.0360\,\mathrm{m/s}$. Hambatan reaksi turun setengah, tetapi hambatan difusi tetap:

$$N_{A,new}''=\frac{0.160}{83.3333+1/0.0360}=1.440\times10^{-3}\,\mathrm{mol/(m^2s)}.$$

$$\frac{N_{A,new}''-N_A''}{N_A''}\times100\%=25\%.$$

Kenaikannya hanya $25\%$. Bahkan saat reaksi sangat cepat, fluks dibatasi difusi sebesar $k_mC_{A,b}=1.920\times10^{-3}\,\mathrm{mol/(m^2s)}$. Hasil baru masih di bawah batas itu.`, tex`Now, the new catalyst doubles $k_s$ to $0.0360\,\mathrm{m/s}$. Reaction resistance halves, but diffusion resistance stays unchanged:

$$N_{A,new}''=\frac{0.160}{83.3333+1/0.0360}=1.440\times10^{-3}\,\mathrm{mol/(m^2s)}.$$

$$\frac{N_{A,new}''-N_A''}{N_A''}\times100\%=25\%.$$

The increase is only $25\%$. Even infinitely fast reaction would leave the diffusion limit $k_mC_{A,b}=1.920\times10^{-3}\,\mathrm{mol/(m^2s)}$. The new result remains below that limit.`),
          formulaSources: [filmLaw],
        },
      ],
      finalAnswer: t(tex`$C_{A,s}=0.0640\,\mathrm{mol/m^3}$ dan $N_A''=1.152\times10^{-3}\,\mathrm{mol/(m^2s)}$. Hambatan difusi lebih besar, tetapi reaksi masih berarti. Katalis baru memberi fluks $1.440\times10^{-3}\,\mathrm{mol/(m^2s)}$, naik $25\%$.`, tex`$C_{A,s}=0.0640\,\mathrm{mol/m^3}$ and $N_A''=1.152\times10^{-3}\,\mathrm{mol/(m^2s)}$. Diffusion resistance is larger, but reaction still matters. The new catalyst gives $1.440\times10^{-3}\,\mathrm{mol/(m^2s)}$, a $25\%$ increase.`),
      takeaway: t('Tentukan konsentrasi permukaan dari neraca. Reaksi lebih cepat tidak menghapus waktu yang diperlukan spesies untuk melewati lapisan gas.', 'Find surface concentration from the balance. Faster reaction does not remove the resistance to crossing the gas film.'),
    },
  ];

  const instructions = [
    t('Kerjakan dengan urutan KNOWN, FIND, SCHEMATIC, GIVEN DATA, ENGINEERING MODELS, lalu ANALYSIS.', 'Work in this order: KNOWN, FIND, SCHEMATIC, GIVEN DATA, ENGINEERING MODELS, then ANALYSIS.'),
    t('Gunakan lembar rumus di bawah dan kalkulator. Tunjukkan model, arah, satuan, dan cek hasil.', 'Use the formula sheet below and a calculator. Show the model, direction, units, and result checks.'),
    t('Tulis jawabanmu sebelum membuka pembahasan. Rubrik memberi nilai untuk alur berpikir dan hasil.', 'Write your answer before opening the solution. The rubric credits reasoning as well as results.'),
    t('Soal latihan ini memakai data baru dan bukan naskah resmi atau prediksi ujian. UP-4 dan UAS merujuk ujian yang sama.', 'These practice questions use new data and are not an official paper or an exam prediction. UP-4 and UAS refer to the same exam.'),
  ];
  const exams: MockExam[] = [
    {
      id: 'ht-mock-up4-a', title: t('UP-4 / UAS A · Radiasi dan difusi transien', 'UP-4 / UAS A · Radiation and transient diffusion'), term: 'UP-4', aliases: ['UAS'], revision: 1, durationMinutes: 60,
      description: t('Dua esai mengikuti pola UP4 2024: pipa dengan selubung radiasi dan lama karburisasi. Waktu anjuran 30 menit tiap soal.', 'Two essays follow the UP4 2024 pattern: a pipe with a radiation shield and carburizing time. Allow 30 minutes per question.'),
      instructions, sources: [historical2024, cylinderLaw, transientLaw],
      formulaSheet: t(tex`### Rumus yang boleh digunakan

$$E_b=\sigma T^4,\quad A_iF_{ij}=A_jF_{ji},\quad\sum_jF_{ij}=1.$$

$$q_{12}=\frac{\sigma(T_1^4-T_2^4)}{(1-\varepsilon_1)/(\varepsilon_1A_1)+1/(A_1F_{12})+(1-\varepsilon_2)/(\varepsilon_2A_2)}.$$

$$\frac{w-w_i}{w_s-w_i}=\operatorname{erfc}\!\left(\frac{x}{2\sqrt{D_{AB}t}}\right),\quad\operatorname{erfc}(z)=1-\operatorname{erf}(z).$$

$\sigma=5.67\times10^{-8}\,\mathrm{W/(m^2K^4)}$ dan $T[\mathrm K]=T[^\circ\mathrm C]+273.15$. Gunakan $\operatorname{erfc}(0.81342)=0.25000$. Nyatakan syarat model sebelum memakai rumus.`, tex`### Permitted formulas

$$E_b=\sigma T^4,\quad A_iF_{ij}=A_jF_{ji},\quad\sum_jF_{ij}=1.$$

$$q_{12}=\frac{\sigma(T_1^4-T_2^4)}{(1-\varepsilon_1)/(\varepsilon_1A_1)+1/(A_1F_{12})+(1-\varepsilon_2)/(\varepsilon_2A_2)}.$$

$$\frac{w-w_i}{w_s-w_i}=\operatorname{erfc}\!\left(\frac{x}{2\sqrt{D_{AB}t}}\right),\quad\operatorname{erfc}(z)=1-\operatorname{erf}(z).$$

$\sigma=5.67\times10^{-8}\,\mathrm{W/(m^2K^4)}$ and $T[\mathrm K]=T[^\circ\mathrm C]+273.15$. Use $\operatorname{erfc}(0.81342)=0.25000$. State model conditions before using a formula.`),
      questions: [
        { kind: 'essay', id: 'ht-up4-a-q1', title: t('Pipa dengan selubung radiasi', 'Pipe with a radiation shield'), prompt: cylinderPrompt, points: 50, topic: t('Radiasi dua permukaan', 'Two-surface radiation'), difficulty: 'menengah', rubric: cylinderRubric, solutionId: 'ht-up4-a-radiation', sources: [historical2024, cylinderLaw] },
        { kind: 'essay', id: 'ht-up4-a-q2', title: t('Lama karburisasi baja', 'Steel carburizing time'), prompt: transientPrompt, points: 50, topic: t('Difusi massa transien', 'Transient mass diffusion'), difficulty: 'menengah', rubric: transientRubric, solutionId: 'ht-up4-a-diffusion', sources: [historical2024, transientLaw] },
      ],
    },
    {
      id: 'ht-mock-up4-b', title: t('UP-4 / UAS B · Ruang radiasi dan reaksi', 'UP-4 / UAS B · Radiation enclosure and reaction'), term: 'UP-4', aliases: ['UAS'], revision: 1, durationMinutes: 70,
      description: t('Dua esai mengikuti pola UP4 2025: radiasi dalam rentang dan ruang tiga permukaan, lalu difusi dengan reaksi. Waktu anjuran 40 dan 30 menit.', 'Two essays follow the UP4 2025 pattern: band emission and a three-surface enclosure, then diffusion with reaction. Allow 40 and 30 minutes.'),
      instructions, sources: [historical2025, band, enclosureLaw, filmLaw],
      formulaSheet: t(tex`### Rumus yang boleh digunakan

$$E_b=\sigma T^4,\quad F_{\lambda_1\to\lambda_2}=F_{0\to\lambda_2}-F_{0\to\lambda_1}.$$

$$A_iF_{ij}=A_jF_{ji},\quad\sum_jF_{ij}=1,\quad G_i=\sum_jF_{ij}J_j.$$

$$J_i=\varepsilon_iE_{b,i}+(1-\varepsilon_i)G_i,\quad q_i=A_i(J_i-G_i).$$

Untuk $0<\varepsilon_i<1$, $q_i=A_i\varepsilon_i(E_{b,i}-J_i)/(1-\varepsilon_i)$. Dinding yang memancarkan kembali memenuhi $q_w=0$. Bukaan hitam memenuhi $J_2=E_{b,2}$.

$$N_A''=-D_{AB}\frac{dC_A}{dx},\quad r_s=k_sC_{A,s}.$$

$\sigma=5.67\times10^{-8}\,\mathrm{W/(m^2K^4)}$. Gunakan nilai fraksi pancaran dan sifat yang tertera pada soal. Jaga arah positif saat menyusun neraca.`, tex`### Permitted formulas

$$E_b=\sigma T^4,\quad F_{\lambda_1\to\lambda_2}=F_{0\to\lambda_2}-F_{0\to\lambda_1}.$$

$$A_iF_{ij}=A_jF_{ji},\quad\sum_jF_{ij}=1,\quad G_i=\sum_jF_{ij}J_j.$$

$$J_i=\varepsilon_iE_{b,i}+(1-\varepsilon_i)G_i,\quad q_i=A_i(J_i-G_i).$$

For $0<\varepsilon_i<1$, $q_i=A_i\varepsilon_i(E_{b,i}-J_i)/(1-\varepsilon_i)$. A reradiating wall satisfies $q_w=0$. A black opening satisfies $J_2=E_{b,2}$.

$$N_A''=-D_{AB}\frac{dC_A}{dx},\quad r_s=k_sC_{A,s}.$$

$\sigma=5.67\times10^{-8}\,\mathrm{W/(m^2K^4)}$. Use the band fractions and properties given in each question. Keep a consistent positive direction in every balance.`),
      questions: [
        { kind: 'essay', id: 'ht-up4-b-q1', title: t('Sumber, dinding, dan bukaan', 'Source, walls, and opening'), prompt: enclosurePrompt, points: 60, topic: t('Pancaran spektral dan radiositas', 'Band emission and radiosity'), difficulty: 'lanjut', rubric: enclosureRubric, solutionId: 'ht-up4-b-enclosure', sources: [historical2025, band, enclosureLaw] },
        { kind: 'essay', id: 'ht-up4-b-q2', title: t('Lapisan difusi dan reaksi permukaan', 'Diffusion film and surface reaction'), prompt: reactionPrompt, points: 40, topic: t('Difusi dan reaksi', 'Diffusion and reaction'), difficulty: 'menengah', rubric: reactionRubric, solutionId: 'ht-up4-b-reaction', sources: [historical2025, filmLaw] },
      ],
    },
  ];
  return { exams, solutions };
}

const content = buildUp4Content('id');
export const up4MockExams = content.exams;
export const up4Solutions = content.solutions;
