import type { FormulaSource, LessonTranslation, MockExam, MockExamTranslation, ProblemItem, RubricCriterion, SimulationSpec, SolutionStep } from '@tutor/core';
import { historicalPattern, tex } from './mock-up12-shared';

const bookUrl = 'https://drive.google.com/file/d/10-OLP5SNf4Lv32YZLL8rs3QK_CDYubKX/view';
const book = (pages: number[], id: string, en: string, english: boolean): FormulaSource => ({
  label: 'Fundamentals of Heat and Mass Transfer, 7th ed.',
  url: bookUrl, pages, note: english ? en : id,
});

export function buildEarlyEssays(en = false): { exams: MockExam[]; solutions: ProblemItem[] } {
  const t = (id: string, english: string) => en ? english : id;
  const refs = {
    sphere: book([113], 'Pers. (2.28) dan (2.29), koordinat bola. Profil pada pembahasan diturunkan dari neraca radial; angka berasal dari latihan ini.', 'Eqs. (2.28) and (2.29), spherical coordinates. The profile here is derived from the radial balance; values belong to this practice.', en),
    convection: book([141], 'Pers. (3.8) dan (3.9), konveksi dan tahanannya. Gunakan luas permukaan yang sesuai.', 'Eqs. (3.8) and (3.9), convection and resistance. Use the matching surface area.', en),
    shape: book([261,262], 'Pers. (4.20) dan (4.21), serta Tabel 4.1 kasus pipa horizontal tertanam. z mengukur kedalaman pusat.', 'Eqs. (4.20) and (4.21), and Table 4.1 for a buried horizontal pipe. z is center depth.', en),
    flow: book([545], 'Pers. (8.1) sampai (8.5), Reynolds, laju massa, dan skala panjang masuk kecepatan.', 'Eqs. (8.1) to (8.5), Reynolds, mass flow, and hydrodynamic entry-length scale.', en),
    sensible: book([737], 'Pers. (11.6b), neraca kalor sensibel aliran. Pembahasan menurunkannya untuk satu aliran tanpa kerja.', 'Eq. (11.6b), sensible-flow heat balance. The solution derives it for one stream without work.', en),
    whitaker: book([491], 'Pers. (7.56), korelasi Whitaker dan batas berlakunya; sifat utama pada suhu aliran bebas, kecuali viskositas permukaan.', 'Eq. (7.56), Whitaker correlation and limits; main properties at free-stream temperature except surface viscosity.', en),
    biot: book([310], 'Pers. (5.10), uji kapasitas terpusat memakai Lc = V/As.', 'Eq. (5.10), lumped-capacitance test using Lc = V/As.', en),
    lumped: book([308], 'Pers. (5.5) sampai (5.7), respons eksponensial dan konstanta waktu dari neraca energi benda.', 'Eqs. (5.5) to (5.7), exponential response and time constant from the body energy balance.', en),
    entry: book([550], 'Pers. (8.23), skala panjang masuk termal aliran laminar.', 'Eq. (8.23), laminar thermal-entry length scale.', en),
    hausen: book([569], 'Pers. (8.57), korelasi rata-rata Hausen untuk pipa bundar, suhu dinding tetap, dan kecepatan sudah berkembang penuh.', 'Eq. (8.57), mean Hausen correlation for a circular tube at constant wall temperature with developed velocity.', en),
    outlet: book([560], 'Pers. (8.42) sampai (8.44), suhu keluar dan beda suhu rata-rata logaritmik pada dinding bersuhu tetap.', 'Eqs. (8.42) to (8.44), outlet temperature and log-mean temperature difference at fixed wall temperature.', en),
  };
  const step = (id: string, title: string, content: string, formulaSources: FormulaSource[], whyThisMethod?: string): SolutionStep => ({
    id, title, content, formulaSources, ...(whyThisMethod ? { rationale: { whyThisMethod } } : {}),
  });
  const schematic = (id: string, model: string, data: SimulationSpec['data'] = {}): SimulationSpec => ({
    id, type: 'heat-transfer-diagram', title: t('Skema sistem', 'System schematic'),
    caption: t('Gambar menunjukkan batas sistem dan arah kalor. Ukuran tidak berskala; nilai lengkap ada pada data soal.', 'The schematic shows system boundaries and heat direction. Geometry is not to scale; full values are in the question data.'),
    params: [], playback: false, data: { model, ...data },
  });
  const criterion = (id: string, label: string, weight: number, fullCredit: string, commonPartialError: string): RubricCriterion => ({ id, label, weight, fullCredit, commonPartialError });

  const sphereKnown = t(
    'Sebuah bola pejal menghasilkan kalor merata dan telah mencapai keadaan tunak. Seluruh permukaan melepas kalor ke fluida yang lebih dingin.',
    'A solid sphere generates heat uniformly and has reached steady state. Its entire surface rejects heat to a cooler fluid.');
  const sphereData = t(tex`| Besaran | Nilai latihan |
| --- | --- |
| Radius R | 0.040 m |
| Pembangkitan per volume $\dot q_v$ | $1.80\times10^5\,\mathrm{W/m^3}$ |
| Konduktivitas k | $12\,\mathrm{W/(mK)}$ |
| Koefisien konveksi h | $60\,\mathrm{W/(m^2K)}$ |
| Suhu fluida $T_\infty$ | 25°C |
| Batas suhu pusat untuk bagian (e) | 60°C |

Abaikan radiasi dan gunakan sifat konstan. Tidak ada sumber berbentuk titik di pusat.`, tex`| Quantity | Practice value |
| --- | --- |
| Radius R | 0.040 m |
| Volumetric generation $\dot q_v$ | $1.80\times10^5\,\mathrm{W/m^3}$ |
| Conductivity k | $12\,\mathrm{W/(mK)}$ |
| Convection coefficient h | $60\,\mathrm{W/(m^2K)}$ |
| Fluid temperature $T_\infty$ | 25°C |
| Center-temperature limit in part (e) | 60°C |

Neglect radiation and use constant properties. There is no point source at the center.`);
  const sphereFind = t(tex`(a) Turunkan fluks radial $q_r''(r)$ dan profil $T(r)$ dari neraca energi serta kondisi batas.

(b) Hitung daya total dan suhu permukaan.

(c) Cari letak dan besar suhu maksimum.

(d) Tunjukkan bahwa fluks permukaan dari konduksi cocok dengan konveksi.

(e) Berapa h minimum agar suhu pusat tidak melebihi 60°C, jika R, k, pembangkitan, dan suhu fluida tetap?`, tex`(a) Derive radial flux $q_r''(r)$ and $T(r)$ from energy conservation and boundary conditions.

(b) Find total power and surface temperature.

(c) Find the location and value of maximum temperature.

(d) Show that surface conduction flux matches convection.

(e) Find the minimum h keeping the center at or below 60°C, with R, k, generation, and fluid temperature unchanged.`);
  const spherePrompt = [sphereKnown, sphereData, sphereFind].join('\n\n');
  const sphereRubric = [
    criterion('balance', t('Neraca dan syarat pusat', 'Balance and center condition'), 20,
      t('Menurunkan q(r) dari pembangkitan volume dan menolak suku singular di pusat.', 'Derives q(r) from generated volume and excludes a singular center term.'),
      t('Memakai luas dinding datar atau menerima fluks tak hingga di pusat.', 'Uses plane-wall area or permits infinite center flux.')),
    criterion('profile', t('Profil suhu dan batas konveksi', 'Temperature profile and convection boundary'), 25,
      t('Mengintegrasikan Fourier radial dan menghubungkan Ts dengan T∞ melalui konveksi.', 'Integrates radial Fourier conduction and connects Ts to T∞ through convection.'),
      t('Menggunakan faktor 4 milik silinder pada rumus bola yang memerlukan 6.', 'Uses the cylindrical factor 4 where the sphere needs 6.')),
    criterion('values', t('Daya dan suhu maksimum', 'Power and peak temperature'), 25,
      t('Mendapat q = 48.25 W, Ts = 65°C, dan Tmaks = 69°C pada r = 0.', 'Obtains q = 48.25 W, Ts = 65°C, and Tmax = 69°C at r = 0.'),
      t('Menyebut suhu permukaan sebagai suhu maksimum atau salah mengubah radius.', 'Calls surface temperature the maximum or mis-converts radius.')),
    criterion('design', t('Cek fluks dan batas h', 'Flux check and limiting h'), 30,
      t('Memeriksa fluks 2400 W/m² dari kedua hukum dan memperoleh h minimum 77.42 W/(m² K).', 'Checks 2400 W/m² from both laws and obtains minimum h of 77.42 W/(m² K).'),
      t('Menghapus beda suhu internal saat menentukan h minimum.', 'Drops the internal temperature rise when finding minimum h.')),
  ];
  const sphere: ProblemItem = {
    id: 'ht-up1-es01', kind: 'problem', slug: 'ht-up1-es01', title: t('Bola berpembangkit dengan batas konveksi', 'Generating sphere with a convective boundary'),
    source: t('Mock-up UP-1 · Esai 1', 'UP-1 mock · Essay 1'), sourceNotes: [
      t('Soal baru dengan data lengkap. Pola penurunan radial mengikuti esai UP-1 2025 nomor 1; batas konveksi dan batas rancangan merupakan pengembangan latihan.', 'New question with complete data. The radial derivation follows UP-1 2025 essay 1; convection and a design limit extend the practice.'),
      '[UP 1 MS3103 Sem 1 20252026.pdf, p. 1](https://drive.google.com/file/d/1uoZEBtg_B7RgQiviyGVS5TVTiTfHPuWY/view)',
    ],
    analysisFormat: 'thermal-fluid', difficulty: 'menengah', estimatedMinutes: 30, tags: ['m02', 'Mock-up UP-1'],
    statement: spherePrompt, known: sphereKnown, given: [sphereData], asked: sphereFind,
    assumptions: [
      t('Tunak dan simetri bola: suhu hanya bergantung pada r. Energi tidak tersimpan, dan tidak ada variasi sudut.', 'Steady spherical symmetry: temperature depends only on r. There is no storage or angular variation.'),
      t('Pembangkitan dan k seragam. Tidak ada sumber titik di pusat, sehingga suhu serta fluks tetap hingga.', 'Uniform generation and k. No point source exists at the center, so temperature and flux remain finite.'),
      t('Konveksi seragam pada seluruh permukaan. h dan T∞ tetap; radiasi tidak masuk model latihan.', 'Uniform convection over the whole surface. h and T∞ are fixed; radiation is outside the practice model.'),
    ],
    simulation: {
      ...schematic('ht-up1-es01-schematic', 'sphere3d'),
      type: 'heat-transfer-up12-diagram', data: { kind: 'generating-sphere' },
    },
    simulations: [{
      id: 'ht-up1-es01-spatial', type: 'heat-transfer-spatial', playback: false,
      title: t('3D: suhu dari pusat ke permukaan', '3D: center-to-surface temperature'),
      caption: t(
        'Visual memakai hasil kasus awal: R = 40 mm, Ts = 65°C, pembangkitan 180000 W/m³, dan k = 12 W/(m K). Probe menelusuri profil 65 sampai 69°C. Warna tetap 25 sampai 75°C. Visual ini tidak mengganti kondisi h pada bagian rancangan.',
        'The visual uses the initial case: R = 40 mm, Ts = 65°C, generation 180000 W/m³, and k = 12 W/(m K). The probe follows the 65 to 69°C profile. Color limits stay at 25 to 75°C. This visual does not change h for the design subpart.'),
      params: [{ key: 'probe', label: t('Posisi probe pada radius', 'Probe position along the radius'), unit: '%', min: 0, max: 100, step: 1, defaultValue: 40 }],
      data: { model: 'sphere', radius: .04, generation: 180000, conductivity: 12, surfaceTemperature: 65, temperatureMin: 25, temperatureMax: 75 },
    }],
    steps: [
      step('sphere-balance', t('Terapkan neraca pada bola berjari-jari r', 'Balance a sphere of radius r'), t(tex`Ambil volume kendali dari pusat sampai r. Karena tunak, seluruh pembangkitan di volume itu keluar melalui permukaan r:

$$
q(r)=\dot q_v\frac{4\pi r^3}{3},\qquad
q_r''(r)=\frac{q(r)}{4\pi r^2}=\frac{\dot q_v r}{3}.
$$

Fluks menuju luar dan naik linear terhadap radius. Saat r mendekati nol, fluks mendekati nol. Syarat pusat ini mencegah solusi singular yang tidak memiliki sumber fisik.`, tex`Take a control volume from the center to r. At steady state, all generation within it exits across radius r:

$$
q(r)=\dot q_v\frac{4\pi r^3}{3},\qquad
q_r''(r)=\frac{q(r)}{4\pi r^2}=\frac{\dot q_v r}{3}.
$$

Flux points outward and rises linearly with radius. It tends to zero as r approaches zero. This center condition excludes a singular solution with no physical source.`), [refs.sphere]),
      step('sphere-profile', t('Hubungkan fluks dengan profil suhu', 'Connect flux to temperature'), t(tex`Hukum Fourier memberi $-k\,dT/dr=q_r''$. Masukkan hasil neraca:

$$
\frac{dT}{dr}=-\frac{\dot q_vr}{3k}.
$$

Integrasikan dari permukaan R yang bersuhu $T_s$ ke posisi r:

$$
T(r)-T_s=\frac{\dot q_v}{6k}(R^2-r^2).
$$

Faktor 6 berasal dari geometri bola dan integral r. Kita tidak boleh memakai faktor 4 dari silinder.`, tex`Fourier’s law gives $-k\,dT/dr=q_r''$. Insert the balance result:

$$
\frac{dT}{dr}=-\frac{\dot q_vr}{3k}.
$$

Integrate from surface R at $T_s$ to position r:

$$
T(r)-T_s=\frac{\dot q_v}{6k}(R^2-r^2).
$$

The factor 6 follows from spherical geometry and integrating r. The cylindrical factor 4 does not apply.`), [refs.sphere]),
      step('sphere-surface', t('Hitung daya dan suhu permukaan', 'Calculate power and surface temperature'), t(tex`Pada permukaan, neraca konveksi memberi $h(T_s-T_\infty)=\dot q_vR/3$. Maka

$$
q=(1.80\times10^5)\frac{4\pi(0.040)^3}{3}=48.2549\,\mathrm W,
$$

$$
T_s=25+\frac{(1.80\times10^5)(0.040)}{3(60)}=65.00^\circ\mathrm C.
$$

Daya total berbanding dengan volume. Pembagian daya dengan luas permukaan memberi fluks, bukan suhu; h masih diperlukan untuk memperoleh beda suhu.`, tex`At the surface, convection requires $h(T_s-T_\infty)=\dot q_vR/3$. Thus

$$
q=(1.80\times10^5)\frac{4\pi(0.040)^3}{3}=48.2549\,\mathrm W,
$$

$$
T_s=25+\frac{(1.80\times10^5)(0.040)}{3(60)}=65.00^\circ\mathrm C.
$$

Total power scales with volume. Dividing power by surface area gives flux rather than temperature; h is still needed for the temperature difference.`), [refs.sphere, refs.convection]),
      step('sphere-maximum', t('Cari maksimum dan periksa profil', 'Find the maximum and check the profile'), t(tex`Untuk r > 0, gradien suhu negatif. Jadi suhu maksimum berada di pusat:

$$
T_{\max}=T(0)=65+\frac{(1.80\times10^5)(0.040)^2}{6(12)}
=69.00^\circ\mathrm C.
$$

Profil lengkapnya, dengan r dalam meter, adalah $T(r)=65+2500(0.040^2-r^2)$ dalam °C. Pemeriksaan: pada r = R, suku terakhir nol; pada pusat, kemiringan nol dan kenaikan di atas permukaan 4 K.`, tex`For r > 0 the temperature gradient is negative, so the maximum lies at the center:

$$
T_{\max}=T(0)=65+\frac{(1.80\times10^5)(0.040)^2}{6(12)}
=69.00^\circ\mathrm C.
$$

With r in meters, the full profile is $T(r)=65+2500(0.040^2-r^2)$ in °C. Check: at r = R the last term vanishes; at the center the slope is zero and the rise above the surface is 4 K.`), [refs.sphere]),
      step('sphere-flux', t('Periksa fluks melalui dua hukum', 'Check flux using both laws'), t(tex`Dari neraca volume dan Fourier,

$$
q_s''=\frac{\dot q_vR}{3}=2400\,\mathrm{W/m^2}.
$$

Dari konveksi, $q_s''=60(65-25)=2400\,\mathrm{W/m^2}$. Hasil cocok. Kalikan dengan $4\pi R^2=0.0201062\,\mathrm{m^2}$ untuk kembali ke daya 48.2549 W.`, tex`From the volume balance and Fourier conduction,

$$
q_s''=\frac{\dot q_vR}{3}=2400\,\mathrm{W/m^2}.
$$

Convection gives $q_s''=60(65-25)=2400\,\mathrm{W/m^2}$, matching it. Multiplying by $4\pi R^2=0.0201062\,\mathrm{m^2}$ recovers 48.2549 W.`), [refs.sphere, refs.convection]),
      step('sphere-design', t('Tentukan h minimum untuk batas pusat', 'Find the minimum h for the center limit'), t(tex`Pisahkan dua beda suhu pada pusat:

$$
T_{\max}=T_\infty+\frac{\dot q_vR}{3h}+\frac{\dot q_vR^2}{6k}.
$$

Beda internal tetap 4 K. Batas pusat 60°C menyisakan $60-25-4=31$ K untuk konveksi. Maka

$$
h\ge\frac{\dot q_vR}{3(31)}
=\frac{2400}{31}=77.4194\,\mathrm{W/(m^2K)}.
$$

Pada h minimum, $T_s=56^\circ\mathrm C$ dan pusat 60°C. Daya total tetap 48.2549 W; yang berubah adalah beda suhu untuk melepas daya itu.`, tex`Separate the two center-temperature rises:

$$
T_{\max}=T_\infty+\frac{\dot q_vR}{3h}+\frac{\dot q_vR^2}{6k}.
$$

The internal rise remains 4 K. A 60°C center limit leaves $60-25-4=31$ K for convection. Therefore

$$
h\ge\frac{\dot q_vR}{3(31)}
=\frac{2400}{31}=77.4194\,\mathrm{W/(m^2K)}.
$$

At minimum h, $T_s=56^\circ\mathrm C$ and the center is 60°C. Total power stays 48.2549 W; the temperature difference needed to reject it changes.`), [refs.sphere, refs.convection], t('Memisahkan penurunan internal dan konveksi menunjukkan bagian suhu yang dapat diubah oleh h.', 'Separating internal and convection drops shows which part of the temperature can change with h.')),
    ],
    finalAnswer: t(tex`$q=48.25\,\mathrm W$, $T_s=65.00^\circ\mathrm C$, dan $T_{\max}=69.00^\circ\mathrm C$ pada r = 0.

$$
q_r''(r)=\frac{\dot q_vr}{3},\qquad
T(r)=T_\infty+\frac{\dot q_vR}{3h}+\frac{\dot q_v(R^2-r^2)}{6k}.
$$

Fluks permukaan 2400 W/m². Batas pusat 60°C memerlukan $h\ge77.42\,\mathrm{W/(m^2K)}$.`, tex`$q=48.25\,\mathrm W$, $T_s=65.00^\circ\mathrm C$, and $T_{\max}=69.00^\circ\mathrm C$ at r = 0.

$$
q_r''(r)=\frac{\dot q_vr}{3},\qquad
T(r)=T_\infty+\frac{\dot q_vR}{3h}+\frac{\dot q_v(R^2-r^2)}{6k}.
$$

Surface flux is 2400 W/m². A 60°C center limit requires $h\ge77.42\,\mathrm{W/(m^2K)}$.`),
    takeaway: t('Sumber menentukan daya. Konduktivitas dan konveksi menentukan suhu yang diperlukan untuk melepas daya itu.', 'The source sets power. Conductivity and convection set the temperatures needed to reject it.'),
  };

  const buriedKnown = t('Pipa minyak panjang berada di bawah permukaan tanah yang bersuhu tetap. Konduksi tanah telah mencapai keadaan tunak. Kita memperkirakan kehilangan kalor sepanjang satu ruas pipa.',
    'A long oil pipe lies below ground held at a fixed surface temperature. Ground conduction has reached steady state. We estimate heat loss over one pipe section.');
  const buriedData = t(tex`| Besaran | Nilai latihan |
| --- | --- |
| Diameter dalam dan luar, dinding sangat tipis | $D=0.160\,\mathrm m$ |
| Kedalaman pusat pipa z | 1.20 m |
| Panjang ruas L | 120 m |
| Konduktivitas tanah $k_g$ | $0.750\,\mathrm{W/(mK)}$ |
| Suhu minyak masuk dan pendekatan suhu pipa | 80.0°C |
| Suhu permukaan tanah $T_g$ | 15.0°C |
| Kecepatan rata-rata minyak u | 0.800 m/s |
| Massa jenis dan kalor jenis minyak | $\rho=850\,\mathrm{kg/m^3}$; $c_p=2100\,\mathrm{J/(kgK)}$ |

Untuk pipa panjang di tanah luas, gunakan
$$
\frac SL=\frac{2\pi}{\operatorname{acosh}(2z/D)},\quad
q=k_gS(T_p-T_g),\quad
\operatorname{acosh}(x)=\ln(x+\sqrt{x^2-1}).
$$
Abaikan tahanan dinding, tahanan konveksi dalam, serta aliran air tanah. Anggap suhu pipa mendekati 80°C untuk hitungan kehilangan pertama.`, tex`| Quantity | Practice value |
| --- | --- |
| Inner and outer diameter, very thin wall | $D=0.160\,\mathrm m$ |
| Pipe-center depth z | 1.20 m |
| Section length L | 120 m |
| Soil conductivity $k_g$ | $0.750\,\mathrm{W/(mK)}$ |
| Oil inlet and approximate pipe temperature | 80.0°C |
| Ground-surface temperature $T_g$ | 15.0°C |
| Mean oil speed u | 0.800 m/s |
| Oil density and specific heat | $\rho=850\,\mathrm{kg/m^3}$; $c_p=2100\,\mathrm{J/(kgK)}$ |

For a long pipe in extensive soil, use
$$
\frac SL=\frac{2\pi}{\operatorname{acosh}(2z/D)},\quad
q=k_gS(T_p-T_g),\quad
\operatorname{acosh}(x)=\ln(x+\sqrt{x^2-1}).
$$
Neglect wall and internal-convection resistances and groundwater flow. Approximate pipe temperature as 80°C for the first heat-loss estimate.`);
  const buriedFind = t(tex`(a) Jelaskan mengapa faktor bentuk lebih sesuai daripada model dinding datar, lalu hitung kehilangan kalor per meter.

(b) Hitung laju massa, kalor total sepanjang 120 m, dan suhu minyak keluar.

(c) Periksa apakah pendekatan suhu pipa tetap 80°C konsisten dengan penurunan suhu hasil hitung.

(d) Bandingkan dua perubahan terpisah: memperbesar kedalaman z dan menggandakan kecepatan minyak. Pada pendekatan suhu pipa tetap, mana yang menurunkan kehilangan kalor tanah dan mana yang terutama menurunkan perubahan suhu minyak?`, tex`(a) Explain why a shape factor fits better than a plane-wall model, then calculate heat loss per meter.

(b) Find mass flow, total heat loss over 120 m, and outlet oil temperature.

(c) Check whether the 80°C pipe-temperature approximation is consistent with the calculated temperature drop.

(d) Compare two separate changes: increasing depth z and doubling oil speed. At approximately fixed pipe temperature, which reduces ground heat loss and which mainly reduces the oil temperature change?`);
  const buriedPrompt = [buriedKnown, buriedData, buriedFind].join('\n\n');
  const buriedRubric = [
    criterion('geometry', t('Geometri dan faktor bentuk', 'Geometry and shape factor'), 25,
      t('Memakai kedalaman pusat, acosh(15), dan S/L = 1.84795; menjelaskan penyebaran kalor dua dimensi.', 'Uses center depth, acosh(15), and S/L = 1.84795; explains two-dimensional spreading.'),
      t('Menggunakan z sebagai tebal dinding datar atau menganggap acosh = 1/cosh.', 'Uses z as plane-wall thickness or treats acosh as 1/cosh.')),
    criterion('heat', t('Laju kalor dan laju massa', 'Heat rate and mass flow'), 25,
      t('Mendapat 90.09 W/m, 10.81 kW, dan 13.672 kg/s dengan luas penampang aliran yang tepat.', 'Obtains 90.09 W/m, 10.81 kW, and 13.672 kg/s using the correct flow area.'),
      t('Memakai luas selimut pipa untuk menghitung laju massa.', 'Uses pipe lateral area to calculate mass flow.')),
    criterion('energy', t('Suhu keluar dan pemeriksaan', 'Outlet temperature and check'), 25,
      t('Menggunakan neraca aliran untuk memperoleh penurunan 0.3765 K dan keluar 79.6235°C; menilai rasio terhadap 65 K.', 'Uses the flow balance for a 0.3765 K drop and 79.6235°C outlet; checks its ratio to 65 K.'),
      t('Memakai suhu tanah sebagai suhu akhir minyak tanpa menghitung laju energi.', 'Uses ground temperature as the oil outlet without an energy-rate balance.')),
    criterion('changes', t('Dua perubahan rancangan', 'Two design changes'), 25,
      t('Membedakan kedalaman yang mengurangi q′ dari kecepatan yang menaikkan kapasitas aliran dan mengurangi ΔT minyak.', 'Distinguishes depth reducing q′ from speed increasing flow heat capacity and reducing oil ΔT.'),
      t('Menganggap penurunan suhu lebih kecil selalu berarti kehilangan kalor lebih kecil.', 'Assumes a smaller fluid temperature drop always means smaller heat loss.')),
  ];
  const buried: ProblemItem = {
    id: 'ht-up1-es02', kind: 'problem', slug: 'ht-up1-es02', title: t('Kehilangan kalor pipa minyak tertanam', 'Heat loss from a buried oil pipe'),
    source: t('Mock-up UP-1 · Esai 2', 'UP-1 mock · Essay 2'), sourceNotes: [
      t('Soal baru mengadaptasi faktor bentuk dan neraca aliran pada UP-1 2024 esai 2. Semua ukuran, sifat, dan suhu di sini merupakan data latihan.', 'New practice adapts the shape-factor and flow-balance task in UP-1 2024 essay 2. All dimensions, properties, and temperatures here are practice data.'),
      '[UP1_Perpan_Essay_2024.pdf, p. 1](https://drive.google.com/file/d/1-__nPL9OKePWbNCXRnbbiiZZh-ZpgYDj/view)',
    ],
    analysisFormat: 'thermal-fluid', difficulty: 'menengah', estimatedMinutes: 30, tags: ['m05', 'Mock-up UP-1'],
    statement: buriedPrompt, known: buriedKnown, given: [buriedData], asked: buriedFind,
    assumptions: [
      t('Tanah homogen pada keadaan tunak dan cukup luas. Kalor menyebar dari permukaan silinder ke bidang tanah isotermal.', 'Homogeneous soil at steady state, with distant side boundaries. Heat spreads from the cylindrical surface to an isothermal ground plane.'),
      t('Pipa panjang dan dinding tipis: diameter yang sama dapat dipakai untuk faktor bentuk dan penampang aliran; efek ujung diabaikan.', 'A long thin-wall pipe: the same diameter applies to shape factor and flow area; end effects are neglected.'),
      t('Suhu pipa mendekati suhu minyak dan hampir tetap sepanjang ruas. Kita periksa syarat ini setelah menghitung penurunan suhu.', 'Pipe temperature approximates the oil temperature and changes little over the section. We check this after calculating the temperature drop.'),
      t('Minyak satu fase dengan sifat tetap, tanpa kerja atau perubahan energi gerak dan potensial yang berarti.', 'Single-phase oil at constant properties, with no work or significant kinetic and potential energy changes.'),
    ],
    simulation: schematic('ht-up1-es02-schematic', 'buried-pipe', { D: .16, z: 1.2, k: .75, Tp: 80, Tg: 15, length: 120 }),
    steps: [
      step('buried-shape', t('Pilih geometri dan hitung faktor bentuk', 'Select the geometry and shape factor'), t(tex`Kalor menyebar dari silinder ke bidang tanah. Luas lintasannya berubah, sehingga rumus $kA\Delta T/z$ tidak mewakili geometri ini.

$$
\frac{2z}{D}=\frac{2(1.20)}{0.160}=15,\qquad
\frac SL=\frac{2\pi}{\operatorname{acosh}(15)}=1.8479498.
$$

S/L tanpa satuan, sedangkan S sendiri berdimensi panjang. Kita memakai z sampai pusat pipa, bukan sampai permukaan atas pipa.`, tex`Heat spreads from a cylinder to the ground plane. The path area changes, so $kA\Delta T/z$ does not represent this geometry.

$$
\frac{2z}{D}=\frac{2(1.20)}{0.160}=15,\qquad
\frac SL=\frac{2\pi}{\operatorname{acosh}(15)}=1.8479498.
$$

S/L is dimensionless, while S has length units. z reaches the pipe center rather than the top of the pipe.`), [refs.shape]),
      step('buried-rate', t('Hitung laju per panjang dan laju total', 'Find heat per length and total rate'), t(tex`Beda suhu pipa terhadap permukaan tanah adalah 65 K. Maka

$$
q'=k_g\frac SL(T_p-T_g)
=(0.750)(1.8479498)(65)=90.0876\,\mathrm{W/m}.
$$

Sepanjang 120 m, $q_L=q'L=10810.5\,\mathrm W=10.8105\,\mathrm{kW}$. Nilai q′ adalah kalor dari setiap meter pipa panjang, bukan dari benda pipa pendek dengan efek ujung.`, tex`The pipe-to-ground temperature difference is 65 K. Thus

$$
q'=k_g\frac SL(T_p-T_g)
=(0.750)(1.8479498)(65)=90.0876\,\mathrm{W/m}.
$$

Over 120 m, $q_L=q'L=10810.5\,\mathrm W=10.8105\,\mathrm{kW}$. q′ describes each meter of a long pipe rather than a short isolated pipe with end effects.`), [refs.shape]),
      step('buried-mass', t('Hitung kapasitas aliran membawa kalor', 'Find the flow heat capacity'), t(tex`Luas aliran menggunakan penampang lingkaran:

$$
A_c=\frac{\pi(0.160)^2}{4}=0.0201062\,\mathrm{m^2},
$$
$$
\dot m=\rho uA_c=(850)(0.800)(0.0201062)=13.6722\,\mathrm{kg/s}.
$$

Kapasitas aliran $\dot m c_p=28711.6\,\mathrm{W/K}$. Luas selimut $\pi DL$ tidak boleh dipakai untuk laju massa karena arahnya sejajar, bukan tegak lurus aliran.`, tex`Flow area uses the circular cross-section:

$$
A_c=\frac{\pi(0.160)^2}{4}=0.0201062\,\mathrm{m^2},
$$
$$
\dot m=\rho uA_c=(850)(0.800)(0.0201062)=13.6722\,\mathrm{kg/s}.
$$

Flow heat capacity is $\dot m c_p=28711.6\,\mathrm{W/K}$. Lateral area $\pi DL$ does not belong in mass flow because it is parallel rather than normal to the flow.`), [refs.flow]),
      step('buried-energy', t('Terapkan neraca energi minyak', 'Apply the oil energy balance'), t(tex`Kalor yang keluar mengurangi energi aliran:

$$
q_L=\dot m c_p(T_{\rm in}-T_{\rm out}).
$$

Jadi $\Delta T_{\rm oil}=10810.5/28711.6=0.37652$ K dan $T_{\rm out}=80.0-0.37652=79.62348^\circ\mathrm C$. Tanda penurunan sesuai minyak yang melepas kalor.`, tex`Outgoing heat reduces the flow energy:

$$
q_L=\dot m c_p(T_{\rm in}-T_{\rm out}).
$$

Thus $\Delta T_{\rm oil}=10810.5/28711.6=0.37652$ K and $T_{\rm out}=80.0-0.37652=79.62348^\circ\mathrm C$. The temperature decrease agrees with heat loss.`), [refs.sensible]),
      step('buried-check', t('Periksa suhu tetap dan dua perubahan', 'Check fixed temperature and both changes'), t(tex`Penurunan minyak hanya $0.37652/65=0.00579$, sekitar 0.58% dari beda penggerak. Jadi pendekatan q′ hampir tetap cukup konsisten untuk estimasi ini. Hasilnya tetap perkiraan, bukan suhu pipa tepat sama di setiap posisi.

Memperbesar z menaikkan $\operatorname{acosh}(2z/D)$, lalu menurunkan S/L dan q′. Menggandakan u pada suhu pipa yang hampir tetap tidak mengubah q′ secara langsung. Laju massa menjadi dua kali, sehingga penurunan suhu minyak menjadi sekitar 0.18826 K. Penurunan suhu kecil tidak selalu berarti kalor hilang kecil.`, tex`The oil drop is only $0.37652/65=0.00579$, about 0.58% of the driving difference. Nearly constant q′ is therefore consistent for this estimate. The result remains an approximation rather than an exactly constant pipe temperature.

Increasing z raises $\operatorname{acosh}(2z/D)$, reducing S/L and q′. Doubling u at approximately fixed pipe temperature does not directly change q′. Mass flow doubles, so the oil drop becomes about 0.18826 K. A small fluid temperature drop does not necessarily mean small heat loss.`), [refs.shape, refs.sensible]),
    ],
    finalAnswer: t(tex`$q'=90.09\,\mathrm{W/m}$; $q_{120\,m}=10.81\,\mathrm{kW}$; $\dot m=13.672\,\mathrm{kg/s}$.

Penurunan suhu minyak sekitar 0.3765 K, sehingga $T_{\rm out}\approx79.6235^\circ\mathrm C$. Pendekatan suhu pipa hampir tetap didukung oleh rasio penurunan 0.58% terhadap beda penggerak.

Kedalaman lebih besar menurunkan kehilangan tanah. Kecepatan dua kali terutama membagi dua penurunan suhu minyak pada pendekatan suhu pipa tetap.`, tex`$q'=90.09\,\mathrm{W/m}$; $q_{120\,m}=10.81\,\mathrm{kW}$; $\dot m=13.672\,\mathrm{kg/s}$.

The oil temperature drop is about 0.3765 K, so $T_{\rm out}\approx79.6235^\circ\mathrm C$. The near-constant pipe-temperature approximation is supported by the 0.58% drop relative to the driving difference.

Greater depth reduces ground heat loss. Doubling speed mainly halves the oil temperature drop at approximately fixed pipe temperature.`),
    takeaway: t('Pisahkan laju kalor yang menembus tanah dari perubahan suhu aliran yang membawa kalor.', 'Separate heat crossing the soil from the temperature change of the flow carrying that heat.'),
  };

  const heatingKnown = t('Bola logam mula-mula bersuhu seragam, lalu aliran udara panas memanaskannya. Kita mencari waktu sampai suhu bola mencapai target.',
    'A metal sphere starts at a uniform temperature and is then heated by a hot air stream. We seek the time to reach a target sphere temperature.');
  const heatingData = t(tex`| Besaran | Nilai latihan |
| --- | --- |
| Diameter bola D | 0.0120 m |
| Sifat bola | $\rho_s=7800\,\mathrm{kg/m^3}$; $c_{p,s}=480\,\mathrm{J/(kgK)}$; $k_s=45.0\,\mathrm{W/(mK)}$ |
| Suhu awal, target, dan udara | $T_i=25^\circ\mathrm C$; $T_t=140^\circ\mathrm C$; $T_\infty=180^\circ\mathrm C$ |
| Kecepatan udara | 4.00 m/s |
| Sifat udara pada aliran bebas | $\rho_f=0.780\,\mathrm{kg/m^3}$; $\mu_\infty=2.50\times10^{-5}\,\mathrm{Pa\,s}$; $k_f=0.0360\,\mathrm{W/(mK)}$; $Pr=0.720$ |
| Viskositas udara pada suhu permukaan wakil | $\mu_s=2.10\times10^{-5}\,\mathrm{Pa\,s}$ |

Gunakan nilai sifat tersebut sebagai konstan untuk estimasi h rata-rata. Abaikan radiasi dan pembangkitan internal. Korelasi Whitaker:
$$
Nu_D=2+(0.4Re_D^{1/2}+0.06Re_D^{2/3})Pr^{0.4}
\left(\frac{\mu_\infty}{\mu_s}\right)^{1/4}.
$$
Batas yang dipakai: $3.5\le Re_D\le7.6\times10^4$, $0.71\le Pr\le380$, dan $1\le\mu_\infty/\mu_s\le3.2$.`, tex`| Quantity | Practice value |
| --- | --- |
| Sphere diameter D | 0.0120 m |
| Solid properties | $\rho_s=7800\,\mathrm{kg/m^3}$; $c_{p,s}=480\,\mathrm{J/(kgK)}$; $k_s=45.0\,\mathrm{W/(mK)}$ |
| Initial, target, and air temperatures | $T_i=25^\circ\mathrm C$; $T_t=140^\circ\mathrm C$; $T_\infty=180^\circ\mathrm C$ |
| Air speed | 4.00 m/s |
| Free-stream air properties | $\rho_f=0.780\,\mathrm{kg/m^3}$; $\mu_\infty=2.50\times10^{-5}\,\mathrm{Pa\,s}$; $k_f=0.0360\,\mathrm{W/(mK)}$; $Pr=0.720$ |
| Air viscosity at a representative surface temperature | $\mu_s=2.10\times10^{-5}\,\mathrm{Pa\,s}$ |

Treat these properties as constant for a mean-h estimate. Neglect radiation and internal generation. Use Whitaker:
$$
Nu_D=2+(0.4Re_D^{1/2}+0.06Re_D^{2/3})Pr^{0.4}
\left(\frac{\mu_\infty}{\mu_s}\right)^{1/4}.
$$
Adopt limits $3.5\le Re_D\le7.6\times10^4$, $0.71\le Pr\le380$, and $1\le\mu_\infty/\mu_s\le3.2$.`);
  const heatingFind = t(tex`(a) Hitung Re, Nu, dan h; periksa batas korelasi.

(b) Periksa apakah suhu bola boleh dianggap seragam.

(c) Turunkan neraca energi dan hitung waktu menuju 140°C dalam detik dan menit.

(d) Hitung kalor total yang diterima bola. Jelaskan mengapa membagi kalor itu dengan laju pemanasan awal tidak memberi waktu yang tepat.`, tex`(a) Calculate Re, Nu, and h; check correlation limits.

(b) Check whether the sphere may be treated as having uniform temperature.

(c) Derive the energy balance and calculate time to 140°C in seconds and minutes.

(d) Calculate total heat absorbed. Explain why dividing that heat by the initial heating rate does not give the correct time.`);
  const heatingPrompt = [heatingKnown, heatingData, heatingFind].join('\n\n');
  const heatingRubric = [
    criterion('convection', t('Korelasi konveksi dan sifat', 'Convection correlation and properties'), 25,
      t('Mendapat Re = 1497.6, Nu = 23.3718, dan h = 70.115 W/(m² K), dengan rasio viskositas yang benar dan batas lolos.', 'Obtains Re = 1497.6, Nu = 23.3718, and h = 70.115 W/(m² K), with the correct viscosity ratio and valid limits.'),
      t('Memakai k logam untuk menghitung h atau membalik rasio viskositas.', 'Uses solid conductivity for h or reverses the viscosity ratio.')),
    criterion('validity', t('Biot dan pemilihan model', 'Biot and model choice'), 20,
      t('Menggunakan Lc = D/6 = 0.002 m dan Bi = 0.003116, lalu memilih model lumped.', 'Uses Lc = D/6 = 0.002 m and Bi = 0.003116, then selects lumped capacitance.'),
      t('Menganggap logam selalu isotermal tanpa uji atau memakai k fluida dalam Biot.', 'Assumes every metal is isothermal without a check or uses fluid conductivity in Biot.')),
    criterion('time', t('Neraca dan waktu', 'Balance and time'), 35,
      t('Menurunkan respons eksponensial, mendapat τ = 106.795 s dan t = 144.659 s = 2.411 min.', 'Derives exponential response and obtains τ = 106.795 s and t = 144.659 s = 2.411 min.'),
      t('Menggunakan rasio suhu Celsius langsung atau logaritma dengan tanda terbalik.', 'Uses a raw Celsius-temperature ratio or reverses the logarithm sign.')),
    criterion('energy', t('Energi dan pemeriksaan laju', 'Energy and rate check'), 20,
      t('Mendapat Q = 389.56 J dan menjelaskan laju kalor turun saat beda suhu terhadap udara mengecil.', 'Obtains Q = 389.56 J and explains the falling heat rate as the air-to-sphere difference decreases.'),
      t('Menganggap laju kalor awal berlaku sepanjang pemanasan.', 'Assumes the initial heat rate applies throughout heating.')),
  ];
  const heating: ProblemItem = {
    id: 'ht-up2-es01', kind: 'problem', slug: 'ht-up2-es01', title: t('Waktu pemanasan bola logam', 'Heating time of a metal sphere'),
    source: t('Mock-up UP-2 · Esai 1', 'UP-2 mock · Essay 1'), sourceNotes: [
      t('Soal baru mengikuti urutan korelasi aliran luar, uji Biot, dan waktu pemanasan pada UP-2 2024 esai 1. Nilai latihan dan target suhu berbeda.', 'New practice follows the external-flow correlation, Biot check, and heating-time sequence in UP-2 2024 essay 1. Practice values and target temperature differ.'),
      '[UP2_Perpan_Essay_2024.pdf, p. 1](https://drive.google.com/file/d/1nO0AJk0A_97xeoXEI4ZjU9Ee8H8en3CA/view)',
    ],
    analysisFormat: 'thermal-fluid', difficulty: 'menengah', estimatedMinutes: 30, tags: ['m06', 'Mock-up UP-2'],
    statement: heatingPrompt, known: heatingKnown, given: [heatingData], asked: heatingFind,
    assumptions: [
      t('Aliran udara paksa dan sifat yang diberikan tetap; koreksi viskositas memakai suhu permukaan wakil sehingga h menjadi pendekatan rata-rata tetap.', 'Forced airflow with the supplied fixed properties; the representative surface-viscosity correction gives an approximate constant mean h.'),
      t('Bola homogen, tanpa radiasi, sumber internal, atau perubahan fase. Energi masuk hanya melalui konveksi.', 'Homogeneous sphere without radiation, generation, or phase change. Energy enters only by convection.'),
      t('Suhu awal seragam sesuai soal. Keseragaman selama pemanasan perlu lolos uji Biot.', 'Initial uniformity is given. Uniform temperature during heating must be justified by the Biot check.'),
    ],
    simulation: schematic('ht-up2-es01-schematic', 'lumped', { D: .012, Ti: 25, Tinf: 180, mode: 'heating' }),
    steps: [
      step('heating-convection', t('Hitung aliran luar dan koefisien konveksi', 'Find external-flow and convection values'), t(tex`Pakai diameter untuk Reynolds aliran luar bola:

$$
Re_D=\frac{\rho_fu_\infty D}{\mu_\infty}
=\frac{(0.780)(4.00)(0.0120)}{2.50\times10^{-5}}=1497.6.
$$

Rasio viskositas $2.50/2.10=1.19048$. Bersama Pr = 0.720, ketiga nilai masuk rentang korelasi. Substitusi memberi $Nu_D=23.37178$. Lalu

$$
h=\frac{Nu_Dk_f}{D}
=\frac{(23.37178)(0.0360)}{0.0120}
=70.1153\,\mathrm{W/(m^2K)}.
$$

Konduktivitas di sini milik udara, bukan logam.`, tex`Use diameter for the sphere’s external-flow Reynolds number:

$$
Re_D=\frac{\rho_fu_\infty D}{\mu_\infty}
=\frac{(0.780)(4.00)(0.0120)}{2.50\times10^{-5}}=1497.6.
$$

The viscosity ratio is $2.50/2.10=1.19048$. With Pr = 0.720, all three values satisfy the correlation limits. Substitution gives $Nu_D=23.37178$. Then

$$
h=\frac{Nu_Dk_f}{D}
=\frac{(23.37178)(0.0360)}{0.0120}
=70.1153\,\mathrm{W/(m^2K)}.
$$

This conductivity belongs to air rather than metal.`), [refs.whitaker]),
      step('heating-biot', t('Periksa beda suhu di dalam bola', 'Check the internal temperature difference'), t(tex`Untuk uji suhu seragam, gunakan $L_c=V/A_s=D/6=0.00200$ m. Maka

$$
Bi=\frac{hL_c}{k_s}=\frac{(70.1153)(0.00200)}{45.0}=0.003116<0.1.
$$

Hambatan internal kecil dibanding konveksi, sehingga satu suhu bola merupakan pendekatan yang baik dalam model ini. Diameter untuk Reynolds dan panjang V/A untuk Biot memiliki fungsi berbeda.`, tex`For the uniform-temperature check, use $L_c=V/A_s=D/6=0.00200$ m. Thus

$$
Bi=\frac{hL_c}{k_s}=\frac{(70.1153)(0.00200)}{45.0}=0.003116<0.1.
$$

Internal resistance is small relative to convection, so one sphere temperature is a good approximation in this model. Reynolds diameter and Biot V/A length serve different purposes.`), [refs.biot]),
      step('heating-balance', t('Turunkan respons suhu dari neraca energi', 'Derive the temperature response'), t(tex`Kalor konveksi masuk menambah energi bola:

$$
\rho_sVc_{p,s}\frac{dT}{dt}=hA_s(T_\infty-T).
$$

Definisikan $\theta=T-T_\infty$ dan $\tau=\rho_sVc_{p,s}/(hA_s)$. Karena suhu udara tetap, persamaan menjadi $d\theta/dt=-\theta/\tau$. Integrasi dengan T(0) = Ti memberi

$$
\frac{T-T_\infty}{T_i-T_\infty}=e^{-t/\tau}.
$$

Kedua selisih suhu negatif selama pemanasan, sehingga rasionya tetap positif.`, tex`Incoming convection heat raises the sphere’s energy:

$$
\rho_sVc_{p,s}\frac{dT}{dt}=hA_s(T_\infty-T).
$$

Define $\theta=T-T_\infty$ and $\tau=\rho_sVc_{p,s}/(hA_s)$. Fixed air temperature gives $d\theta/dt=-\theta/\tau$. Integrating with T(0) = Ti yields

$$
\frac{T-T_\infty}{T_i-T_\infty}=e^{-t/\tau}.
$$

Both temperature differences are negative during heating, so the ratio remains positive.`), [refs.lumped]),
      step('heating-time', t('Hitung waktu mencapai target', 'Find the target time'), t(tex`Untuk bola, konstanta waktunya

$$
\tau=\frac{\rho_sc_{p,s}D}{6h}
=\frac{(7800)(480)(0.0120)}{6(70.1153)}
=106.7955\,\mathrm s.
$$

Target menyisakan beda udara-bola 40 K dari awal 155 K. Maka

$$
t=\tau\ln\frac{180-25}{180-140}
=(106.7955)\ln(3.875)
=144.6593\,\mathrm s=2.4110\,\mathrm{min}.
$$

Rasio target $40/155=0.25806$ lebih kecil dari $e^{-1}$, sehingga waktunya lebih besar dari satu τ, sesuai hasil.`, tex`For a sphere the time constant is

$$
\tau=\frac{\rho_sc_{p,s}D}{6h}
=\frac{(7800)(480)(0.0120)}{6(70.1153)}
=106.7955\,\mathrm s.
$$

The target leaves a 40 K air-to-sphere difference from an initial 155 K. Therefore

$$
t=\tau\ln\frac{180-25}{180-140}
=(106.7955)\ln(3.875)
=144.6593\,\mathrm s=2.4110\,\mathrm{min}.
$$

The target ratio $40/155=0.25806$ is below $e^{-1}$, so time exceeds one τ, as the result shows.`), [refs.lumped]),
      step('heating-energy', t('Hitung energi dan tolak laju awal konstan', 'Find energy and reject a constant initial rate'), t(tex`Massa bola adalah $m=\rho_s\pi D^3/6=0.00705727$ kg. Energi yang diterima:

$$
Q=mc_{p,s}(T_t-T_i)
=(0.00705727)(480)(140-25)=389.5615\,\mathrm J.
$$

Laju kalor berubah sebagai $hA_s[T_\infty-T(t)]$. Rasio laju di target terhadap laju awal adalah $40/155=0.25806$. Jadi laju akhir hanya sekitar 25.8% dari laju awal. Memakai laju awal terus-menerus membesarkan energi per detik dan memberi waktu terlalu pendek.`, tex`Sphere mass is $m=\rho_s\pi D^3/6=0.00705727$ kg. Absorbed energy is

$$
Q=mc_{p,s}(T_t-T_i)
=(0.00705727)(480)(140-25)=389.5615\,\mathrm J.
$$

Heat rate varies as $hA_s[T_\infty-T(t)]$. Its target-to-initial ratio is $40/155=0.25806$. The final rate is therefore only about 25.8% of the initial rate. Holding the initial rate throughout overestimates energy per second and predicts too short a time.`), [refs.lumped, refs.convection]),
    ],
    finalAnswer: t(tex`$Re_D=1497.6$, $Nu_D=23.3718$, $h=70.115\,\mathrm{W/(m^2K)}$.

$Bi=0.003116$, sehingga model lumped layak. $\tau=106.795\,\mathrm s$ dan waktu menuju 140°C adalah **144.659 s = 2.411 min**.

Kalor yang diterima bola **389.56 J**. Waktu dari kalor dibagi laju awal terlalu pendek karena laju pemanasan terus turun.`, tex`$Re_D=1497.6$, $Nu_D=23.3718$, $h=70.115\,\mathrm{W/(m^2K)}$.

$Bi=0.003116$, supporting the lumped model. $\tau=106.795\,\mathrm s$ and time to 140°C is **144.659 s = 2.411 min**.

The sphere absorbs **389.56 J**. Dividing heat by the initial rate predicts too short a time because heating rate keeps decreasing.`),
    takeaway: t('Pilih korelasi h dahulu, uji gradien internal dengan Biot, lalu gunakan neraca transien.', 'Choose h first, check internal gradients with Biot, then use the transient balance.'),
  };

  const pipeKnown = t('Minyak mengalir tunak ke ruas pipa bundar yang dindingnya dijaga panas. Ruas hulu yang panjang telah membentuk profil kecepatan penuh sebelum pemanasan mulai.',
    'Oil flows steadily into a circular tube section held at a hot wall temperature. A long upstream section has already established the velocity profile before heating starts.');
  const pipeData = t(tex`| Besaran | Nilai latihan |
| --- | --- |
| Diameter dalam D dan panjang panas L | 0.0250 m; 10.0 m |
| Laju massa $\dot m$ | 0.0400 kg/s |
| Suhu minyak masuk $T_{m,i}$ | 40.0°C |
| Suhu dinding tetap $T_s$ | 140.0°C |
| Sifat minyak konstan | $\mu=0.0200\,\mathrm{Pa\,s}$; $k_f=0.160\,\mathrm{W/(mK)}$; $c_p=2000\,\mathrm{J/(kgK)}$; $Pr=250$ |

Abaikan konduksi aksial, disipasi viskos, radiasi, dan perubahan sifat. Gunakan
$$
Re_D=\frac{4\dot m}{\pi D\mu},\qquad
L_h\approx0.05Re_DD,\qquad L_t\approx0.05Re_DPrD.
$$

Suhu dinding tetap dan kecepatan sudah berkembang penuh. Gunakan korelasi rata-rata Hausen berikut:
$$
Gz=Re_DPr\frac DL,\qquad
\overline{Nu}_D=3.66+\frac{0.0668Gz}{1+0.04Gz^{2/3}}.
$$
Tidak ada faktor koreksi viskositas tambahan dalam model sifat tetap ini.`, tex`| Quantity | Practice value |
| --- | --- |
| Inner diameter D and heated length L | 0.0250 m; 10.0 m |
| Mass flow $\dot m$ | 0.0400 kg/s |
| Oil inlet temperature $T_{m,i}$ | 40.0°C |
| Fixed wall temperature $T_s$ | 140.0°C |
| Constant oil properties | $\mu=0.0200\,\mathrm{Pa\,s}$; $k_f=0.160\,\mathrm{W/(mK)}$; $c_p=2000\,\mathrm{J/(kgK)}$; $Pr=250$ |

Neglect axial conduction, viscous dissipation, radiation, and property changes. Use
$$
Re_D=\frac{4\dot m}{\pi D\mu},\qquad
L_h\approx0.05Re_DD,\qquad L_t\approx0.05Re_DPrD.
$$

For fixed wall temperature and developed velocity, use the mean Hausen correlation
$$
Gz=Re_DPr\frac DL,\qquad
\overline{Nu}_D=3.66+\frac{0.0668Gz}{1+0.04Gz^{2/3}}.
$$
No additional viscosity correction belongs to this constant-property model.`);
  const pipeFind = t(tex`(a) Tentukan jenis aliran dan hitung dua panjang masuk. Jelaskan mengapa Nu = 3.66 belum cukup untuk seluruh ruas panas.

(b) Hitung Nusselt dan koefisien konveksi rata-rata.

(c) Turunkan hubungan suhu keluar dari neraca ruas kecil, lalu hitung suhu keluar dan laju kalor total.

(d) Hitung beda suhu rata-rata logaritmik dan verifikasi laju kalor dari sisi perpindahan panas.

(e) Apakah data $\bar h$ saja cukup untuk menyatakan fluks lokal tepat di ujung keluar? Jelaskan batasnya.`, tex`(a) Identify the flow regime and calculate both entrance lengths. Explain why Nu = 3.66 is not enough for the whole heated section.

(b) Calculate mean Nusselt number and convection coefficient.

(c) Derive the outlet-temperature relation from a short-segment balance, then calculate outlet temperature and total heat rate.

(d) Calculate the log-mean temperature difference and verify the heat rate from the transfer side.

(e) Is mean $\bar h$ alone enough to state the local heat flux at the outlet? Explain the limitation.`);
  const pipePrompt = [pipeKnown, pipeData, pipeFind].join('\n\n');
  const pipeRubric = [
    criterion('regime', t('Jenis aliran dan daerah masuk', 'Regime and entrance lengths'), 20,
      t('Mendapat Re = 101.86, Lh = 0.1273 m, Lt = 31.831 m; memilih laminar dengan perkembangan termal.', 'Obtains Re = 101.86, Lh = 0.1273 m, Lt = 31.831 m; selects laminar thermally developing flow.'),
      t('Menganggap profil termal penuh hanya karena profil kecepatan sudah penuh.', 'Assumes thermal development is complete because velocity is developed.')),
    criterion('coefficient', t('Koefisien rata-rata', 'Mean coefficient'), 20,
      t('Menggunakan Gz = 63.662 untuk memperoleh Nu = 6.25663 dan h rata-rata = 40.0424 W/(m² K).', 'Uses Gz = 63.662 to obtain Nu = 6.25663 and mean h = 40.0424 W/(m² K).'),
      t('Memakai korelasi turbulen atau menambah koreksi sifat yang tidak diminta.', 'Uses a turbulent correlation or adds an unsupported property correction.')),
    criterion('balance', t('Neraca, suhu keluar, dan kalor', 'Balance, outlet temperature, and heat'), 30,
      t('Menurunkan bentuk eksponensial dan memperoleh Tout = 72.5049°C serta q = 2.6004 kW.', 'Derives the exponential relation and obtains Tout = 72.5049°C and q = 2.6004 kW.'),
      t('Menggunakan beda suhu masuk untuk seluruh panjang, sehingga kalor terlalu besar.', 'Uses the inlet temperature difference across the full length and overestimates heat.')),
    criterion('checks', t('LMTD dan batas nilai lokal', 'LMTD and local-value limitation'), 30,
      t('Mendapat LMTD = 82.6854 K dan q yang sama; membedakan h rata-rata dari h lokal di keluar.', 'Obtains LMTD = 82.6854 K and matching q; distinguishes mean h from outlet-local h.'),
      t('Memakai h rata-rata sebagai h lokal tanpa menyatakan pendekatan tambahan.', 'Treats mean h as local h without stating an added approximation.')),
  ];
  const pipe: ProblemItem = {
    id: 'ht-up2-es02', kind: 'problem', slug: 'ht-up2-es02', title: t('Pemanasan minyak pada daerah masuk termal', 'Oil heating in a thermal entrance region'),
    source: t('Mock-up UP-2 · Esai 2', 'UP-2 mock · Essay 2'), sourceNotes: [
      t('Soal baru mengikuti pola aliran dalam, pemeriksaan daerah masuk, dan LMTD pada UP-2 2024 esai 2. Data latihan memasok seluruh sifat dan korelasi.', 'New practice follows the internal-flow, entrance-region, and LMTD pattern in UP-2 2024 essay 2. All properties and correlations are supplied.'),
      '[UP2_Perpan_Essay_2024.pdf, p. 1](https://drive.google.com/file/d/1nO0AJk0A_97xeoXEI4ZjU9Ee8H8en3CA/view)',
    ],
    analysisFormat: 'thermal-fluid', difficulty: 'lanjut', estimatedMinutes: 30, tags: ['m10', 'Mock-up UP-2'],
    statement: pipePrompt, known: pipeKnown, given: [pipeData], asked: pipeFind,
    assumptions: [
      t('Aliran tunak satu fase, tanpa kerja atau perubahan energi gerak dan potensial yang berarti. Kalor dinding menaikkan entalpi aliran.', 'Steady single-phase flow without work or significant kinetic and potential changes. Wall heat raises flow enthalpy.'),
      t('Kecepatan sudah berkembang penuh dari hulu, tetapi pemanasan mulai di awal ruas 10 m. Perkembangan termal tetap masuk korelasi.', 'Velocity is developed upstream, while heating starts at the 10 m section inlet. Thermal development remains in the correlation.'),
      t('Sifat minyak konstan sesuai data latihan, walau perubahan suhu nyata dapat memengaruhi viskositas. Hasil hanya mewakili model sifat tetap.', 'Oil properties stay at the supplied values, although real temperature changes can alter viscosity. Results represent the constant-property model.'),
      t('Suhu dinding tetap sepanjang pipa; rata-rata h dari Hausen mewakili integral koefisien pada ruas panas.', 'Wall temperature is fixed along the tube; Hausen’s mean h represents the heated-section coefficient integral.'),
    ],
    simulation: schematic('ht-up2-es02-schematic', 'internal-flow', { D: .025, L: 10, Tin: 40, Tw: 140, mdot: .04, cp: 2000 }),
    steps: [
      step('pipe-regime', t('Tentukan aliran dan dua panjang masuk', 'Determine flow and both entrance lengths'), t(tex`Gunakan laju massa untuk menghitung Reynolds tanpa memerlukan massa jenis:

$$
Re_D=\frac{4(0.0400)}{\pi(0.0250)(0.0200)}=101.859.
$$

Aliran laminar. Perkiraan panjang masuk kecepatan $L_h=0.127324$ m, sedangkan panjang masuk termal $L_t=31.83099$ m. Ruas hulu telah mengembangkan kecepatan, tetapi ruas panas 10 m belum mencapai panjang termal tersebut. Jadi Nu = 3.66 saja akan mengabaikan pengaruh daerah masuk.`, tex`Use mass flow to calculate Reynolds without needing density:

$$
Re_D=\frac{4(0.0400)}{\pi(0.0250)(0.0200)}=101.859.
$$

Flow is laminar. The estimated velocity entrance length is $L_h=0.127324$ m, while the thermal entrance length is $L_t=31.83099$ m. The upstream section establishes velocity, but the heated 10 m section is shorter than the thermal length. Nu = 3.66 alone would therefore omit entrance effects.`), [refs.flow, refs.entry]),
      step('pipe-hausen', t('Hitung koefisien rata-rata sepanjang ruas', 'Find the heated-section mean coefficient'), t(tex`Masukkan ukuran panjang yang benar ke Graetz:

$$
Gz=Re_DPr\frac DL=(101.859)(250)\frac{0.0250}{10.0}=63.66198.
$$

Korelasi yang diberikan menghasilkan

$$
\overline{Nu}_D=3.66+\frac{0.0668(63.66198)}
{1+0.04(63.66198)^{2/3}}=6.256632.
$$

Jadi $\bar h=\overline{Nu}_Dk_f/D=40.04245\,\mathrm{W/(m^2K)}$. Nilai di atas 3.66 sesuai pengaruh daerah masuk, yang rata-rata memberi gradien dinding lebih besar.`, tex`Insert the correct heated length in Graetz number:

$$
Gz=Re_DPr\frac DL=(101.859)(250)\frac{0.0250}{10.0}=63.66198.
$$

The supplied correlation gives

$$
\overline{Nu}_D=3.66+\frac{0.0668(63.66198)}
{1+0.04(63.66198)^{2/3}}=6.256632.
$$

Thus $\bar h=\overline{Nu}_Dk_f/D=40.04245\,\mathrm{W/(m^2K)}$. A value above 3.66 agrees with entrance effects, which produce a larger mean wall gradient.`), [refs.hausen]),
      step('pipe-derive', t('Integrasikan neraca ruas kecil', 'Integrate the segment energy balance'), t(tex`Pada ruas dx, kalor dinding sama dengan kenaikan energi aliran:

$$
\dot m c_p\,dT_m=h_xP(T_s-T_m)\,dx,\qquad P=\pi D.
$$

Definisikan $\theta=T_s-T_m$. Pisahkan variabel dan integrasikan:

$$
\ln\frac{\theta_o}{\theta_i}
=-\frac{P}{\dot m c_p}\int_0^Lh_x\,dx
=-\frac{\bar hPL}{\dot m c_p}.
$$

Jadi $T_{m,o}=T_s-(T_s-T_{m,i})e^{-\bar hPL/(\dot m c_p)}$. Koefisien lokal boleh berubah; langkah terakhir memakai definisi rata-rata, bukan menganggap setiap posisi memiliki h yang sama.`, tex`For a segment dx, wall heat equals the increase in flow energy:

$$
\dot m c_p\,dT_m=h_xP(T_s-T_m)\,dx,\qquad P=\pi D.
$$

Define $\theta=T_s-T_m$. Separate variables and integrate:

$$
\ln\frac{\theta_o}{\theta_i}
=-\frac{P}{\dot m c_p}\int_0^Lh_x\,dx
=-\frac{\bar hPL}{\dot m c_p}.
$$

Thus $T_{m,o}=T_s-(T_s-T_{m,i})e^{-\bar hPL/(\dot m c_p)}$. Local h may vary; the final step uses its mean definition rather than assuming the same h everywhere.`), [refs.outlet], t('Neraca ini menunjukkan mengapa beda suhu masuk tidak boleh dipakai pada seluruh luas.', 'This balance shows why the inlet temperature difference cannot represent the whole area.')),
      step('pipe-values', t('Hitung suhu keluar dan daya kalor', 'Calculate outlet temperature and heat rate'), t(tex`Luas panas $A_s=\pi DL=0.785398\,\mathrm{m^2}$. Kapasitas aliran $\dot m c_p=80.0\,\mathrm{W/K}$, sehingga

$$
\frac{\bar hA_s}{\dot m c_p}
=\frac{(40.04245)(0.785398)}{80.0}=0.3931158.
$$

Maka $T_{m,o}=140-100e^{-0.3931158}=72.50494^\circ\mathrm C$. Neraca aliran memberi

$$
q=\dot m c_p(T_{m,o}-T_{m,i})
=(80.0)(72.50494-40.0)=2600.395\,\mathrm W.
$$

Suhu keluar berada di antara 40°C dan 140°C, sesuai pemanasan oleh dinding.`, tex`Heated area is $A_s=\pi DL=0.785398\,\mathrm{m^2}$. Flow heat capacity is $\dot m c_p=80.0\,\mathrm{W/K}$, so

$$
\frac{\bar hA_s}{\dot m c_p}
=\frac{(40.04245)(0.785398)}{80.0}=0.3931158.
$$

Then $T_{m,o}=140-100e^{-0.3931158}=72.50494^\circ\mathrm C$. The flow balance gives

$$
q=\dot m c_p(T_{m,o}-T_{m,i})
=(80.0)(72.50494-40.0)=2600.395\,\mathrm W.
$$

The outlet lies between 40°C and 140°C, consistent with heating from the wall.`), [refs.outlet, refs.sensible]),
      step('pipe-lmtd', t('Cek laju dengan beda suhu logaritmik', 'Check rate with the logarithmic difference'), t(tex`Beda suhu di masuk 100 K dan di keluar $140-72.50494=67.49506$ K. Keduanya positif. Beda rata-rata logaritmik:

$$
\Delta T_{\rm lm}=
\frac{100-67.49506}{\ln(100/67.49506)}
=82.68541\,\mathrm K.
$$

Kalor dari sisi perpindahan adalah $q=\bar hA_s\Delta T_{\rm lm}=2600.395$ W, sama dengan neraca minyak. LMTD juga berada di antara kedua beda suhu ujung, sehingga hasilnya masuk akal.`, tex`The inlet difference is 100 K and the outlet difference is $140-72.50494=67.49506$ K. Both are positive. The log-mean difference is

$$
\Delta T_{\rm lm}=
\frac{100-67.49506}{\ln(100/67.49506)}
=82.68541\,\mathrm K.
$$

The transfer-side rate is $q=\bar hA_s\Delta T_{\rm lm}=2600.395$ W, matching the oil balance. LMTD lies between both endpoint differences, providing another check.`), [refs.outlet]),
      step('pipe-local', t('Bedakan nilai rata-rata dari fluks ujung', 'Distinguish the mean from outlet-local flux'), t(tex`Fluks tepat di keluar memerlukan $q_o''=h_o(T_s-T_{m,o})$. Korelasi di soal memberi $\bar h$, yaitu integral h sepanjang ruas, bukan nilai $h_o$ di satu lokasi.

Jadi $\bar h(T_s-T_{m,o})$ hanya estimasi tambahan bila kita sengaja menganggap h lokal sama dengan rata-rata. Satu nilai rata-rata pada L = 10 m belum menetapkan nilai lokal. Namun, bila seluruh fungsi korelasi rerata dianggap berlaku kontinu terhadap panjang, kita dapat menurunkan estimasi tambahan melalui $h_L=d[L\bar h(L)]/dL$. Langkah itu berbeda dari langsung memakai $h_L=\bar h$. Suhu keluar dan kalor total memakai integral h yang memang tersedia.`, tex`Exact outlet-local flux needs $q_o''=h_o(T_s-T_{m,o})$. The supplied correlation gives $\bar h$, the integrated mean along the section, rather than $h_o$ at one position.

Thus $\bar h(T_s-T_{m,o})$ is an added approximation if we deliberately set local h equal to the mean. One mean value at L = 10 m does not determine a local value. However, if the full mean correlation is assumed valid continuously with length, it can provide a further estimate through $h_L=d[L\bar h(L)]/dL$. That derivation differs from setting $h_L=\bar h$. Outlet temperature and total heat use the h integral already available.`), [refs.hausen, refs.outlet]),
    ],
    finalAnswer: t(tex`$Re_D=101.859$, $L_h\approx0.1273\,\mathrm m$, dan $L_t\approx31.831\,\mathrm m$.

$\overline{Nu}_D=6.25663$, $\bar h=40.0424\,\mathrm{W/(m^2K)}$.

**Suhu keluar 72.5049°C; laju kalor 2.6004 kW; LMTD 82.6854 K.** Nilai h rata-rata cukup untuk suhu keluar dan kalor total, tetapi belum memberi fluks lokal ujung tanpa asumsi atau korelasi lokal tambahan.`, tex`$Re_D=101.859$, $L_h\approx0.1273\,\mathrm m$, and $L_t\approx31.831\,\mathrm m$.

$\overline{Nu}_D=6.25663$, $\bar h=40.0424\,\mathrm{W/(m^2K)}$.

**Outlet temperature 72.5049°C; heat rate 2.6004 kW; LMTD 82.6854 K.** Mean h suffices for outlet temperature and total heat, but not exact outlet-local flux without another assumption or local correlation.`),
    takeaway: t('Periksa daerah masuk sebelum memilih Nu, lalu pakai h rata-rata untuk besaran yang memang memerlukan rata-rata.', 'Check entrance development before selecting Nu, then use mean h for quantities that actually need a mean.'),
  };

  const commonInstructions = [
    t('Dua soal esai, masing-masing 50 poin. Target latihan 60 menit, sekitar 30 menit per soal; waktu ini bukan klaim durasi ujian mendatang.', 'Two essays worth 50 points each. The practice target is 60 minutes, about 30 per essay; this is not a claim about future exam timing.'),
    t('Semua data, sifat, dan korelasi yang diperlukan ada pada naskah. Angka latihan berbeda dari naskah historis.', 'All required data, properties, and correlations are supplied. Practice values differ from the historical papers.'),
    t('Gunakan KNOWN, FIND, SCHEMATIC, GIVEN DATA, ENGINEERING MODELS, dan ANALYSIS untuk menata solusi. Susunan ini panduan belajar Tutor, bukan ketentuan resmi ujian.', 'Use KNOWN, FIND, SCHEMATIC, GIVEN DATA, ENGINEERING MODELS, and ANALYSIS to organize the solution. This structure guides study in Tutor; it is not an official exam rule.'),
    t('Nyatakan asumsi, tunjukkan satuan, dan jawab semua subbagian. Gunakan rubrik untuk menilai alur setelah mengerjakan atau saat belajar langsung.', 'State assumptions, show units, and answer every subpart. Use the rubric to assess the reasoning after attempting or during direct study.'),
  ];
  const exams: MockExam[] = [
    {
      id: 'up1-essay', title: t('UP-1 · Esai', 'UP-1 · Essays'), term: 'UP-1', revision: 1, durationMinutes: 60,
      description: t('Dua esai baru: pembangkitan kalor pada bola dan kehilangan pipa tertanam. Pola mengikuti ujian 2024 dan 2025, dengan data lengkap.', 'Two new essays: heat generation in a sphere and buried-pipe losses. Patterns follow 2024 and 2025 papers with complete data.'),
      instructions: commonInstructions, sources: [historicalPattern('ht-2025-e1-q1', en), historicalPattern('ht-2024-e1-q2', en)],
      questions: [
        { kind: 'essay', id: 'up1-es01', title: sphere.title, prompt: spherePrompt, points: 50, topic: t('Konduksi dengan pembangkitan', 'Conduction with generation'), difficulty: 'menengah', rubric: sphereRubric, solutionId: sphere.id, sources: [historicalPattern('ht-2025-e1-q1', en), refs.sphere, refs.convection] },
        { kind: 'essay', id: 'up1-es02', title: buried.title, prompt: buriedPrompt, points: 50, topic: t('Faktor bentuk dan neraca aliran', 'Shape factor and flow energy'), difficulty: 'menengah', rubric: buriedRubric, solutionId: buried.id, sources: [historicalPattern('ht-2024-e1-q2', en), refs.shape, refs.sensible] },
      ],
    },
    {
      id: 'up2-essay', title: t('UP-2 · Esai', 'UP-2 · Essays'), term: 'UP-2', revision: 1, durationMinutes: 60,
      description: t('Dua esai baru: respons bola pada aliran luar dan pemanasan minyak di daerah masuk termal. Pola dua soal mengikuti UP-2 2024.', 'Two new essays: a sphere’s response in external flow and oil heating in a thermal entrance region. The two-question pattern follows UP-2 2024.'),
      instructions: commonInstructions, sources: [historicalPattern('ht-2024-e2-q1', en), historicalPattern('ht-2024-e2-q2', en)],
      questions: [
        { kind: 'essay', id: 'up2-es01', title: heating.title, prompt: heatingPrompt, points: 50, topic: t('Konveksi luar dan respons transien', 'External convection and transient response'), difficulty: 'menengah', rubric: heatingRubric, solutionId: heating.id, sources: [historicalPattern('ht-2024-e2-q1', en), refs.whitaker, refs.biot, refs.lumped] },
        { kind: 'essay', id: 'up2-es02', title: pipe.title, prompt: pipePrompt, points: 50, topic: t('Konveksi aliran dalam', 'Internal-flow convection'), difficulty: 'lanjut', rubric: pipeRubric, solutionId: pipe.id, sources: [historicalPattern('ht-2024-e2-q2', en), refs.entry, refs.hausen, refs.outlet] },
      ],
    },
  ];
  return { exams, solutions: [sphere, buried, heating, pipe] };
}

const source = buildEarlyEssays();
export const up1EssayMock = source.exams[0];
export const up2EssayMock = source.exams[1];
export const up12EssaySolutions = source.solutions;
const invariantKeys = new Set([
  'slug', 'kind', 'type', 'mode', 'code', 'domain', 'difficulty', 'correctOptionId',
  'misconceptionTag', 'latex', 'unit', 'data', 'sourceDetails', 'relatedProblemId',
  'solutionId', 'analysisFormat', 'theoryOnly', 'url', 'playback', 'defaultPlaying',
]);
function textOverlay(value: unknown): unknown {
  if (typeof value === 'string') return value;
  if (Array.isArray(value)) {
    if (value.length && value.every(entry => typeof entry === 'number')) return undefined;
    return value.map(textOverlay);
  }
  if (value && typeof value === 'object') return Object.fromEntries(Object.entries(value)
    .filter(([key]) => !invariantKeys.has(key))
    .map(([key, entry]) => [key, textOverlay(entry)])
    .filter(([, entry]) => entry !== undefined));
  return undefined;
}
const english = buildEarlyEssays(true);
export const up12EssayMockTranslations: Record<string, MockExamTranslation> = Object.fromEntries(
  english.exams.map(exam => [exam.id, textOverlay(exam) as MockExamTranslation]),
);
export const up12EssaySolutionTranslations: Record<string, LessonTranslation> = Object.fromEntries(
  english.solutions.map(solution => [solution.id, textOverlay(solution) as LessonTranslation]),
);
