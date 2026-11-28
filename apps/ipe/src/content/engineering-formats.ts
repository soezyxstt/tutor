import type { CourseModule, CourseTranslation, ProblemItem, TextTranslation } from '@tutor/core';

const T = String.raw;

interface EngineeringText {
  known: string;
  /** These entries extend the original given data; they never replace it. */
  given: string[];
  asked: string;
  /** Additional model choices made explicit in the existing worked steps. */
  assumptions: string[];
}

interface ThermalFormat {
  moduleId: string;
  id: EngineeringText;
  en: EngineeringText;
}

// This is a presentation layer over the retained source questions. Values,
// formulae, answers, source evidence, and simulation parameters remain in their
// original modules. The additions below were checked against those statements
// and worked steps, including their missing-data and coefficient caveats.
const thermalFormats: Record<string, ThermalFormat> = {
  '2025-uts2-q1': {
    moduleId: 'ipe-flow',
    id: {
      known: 'Oli mengalir melalui orifis dalam pipa. Diameter pipa, diameter penyempitan, dan beda tekanan diketahui. Tabel pada lembar soal menghubungkan koefisien debit dengan rasio diameter serta Reynolds.',
      given: [
        T`Massa jenis oli dari soal: $\rho=870\ \mathrm{kg/m^3}$.`,
        T`Viskositas dinamik oli dari soal: $\mu=0.059\ \mathrm{Pa\,s}$.`,
        T`Tabel sumber memberi $C_d$ menurut $d/D$ dan $Re_D$; kolom Reynolds ialah $10^4$, $10^5$, $10^6$, dan $10^7$.`,
      ],
      asked: T`(a) Debit volume $Q$ dalam $\mathrm{m^3/s}$. (b) Debit massa $\dot m$ dalam $\mathrm{kg/s}$. (c) Sisi bertekanan lebih tinggi beserta alasannya. (d) Kelebihan dan kekurangan orifis dibanding Venturi.`,
      assumptions: [
        'Bernoulli tanpa rugi memberi debit ideal; koefisien debit dari tabel mengoreksinya menjadi debit aktual. Jangan menambahkan koreksi kontraksi kedua pada definisi koefisien yang sama.',
        'Kecepatan pada kontinuitas adalah kecepatan rata-rata penampang. Reynolds memakai kecepatan rata-rata aktual pada pipa dan diameter pipa.',
        'Massa jenis dan viskositas tetap pada kondisi soal. Pilihan koefisien debit harus sesuai dengan Reynolds hasil hitung, sehingga tebakan awal perlu diperiksa kembali.',
      ],
    },
    en: {
      known: 'Oil flows through an orifice in a pipe. The pipe diameter, restricted-section diameter, and pressure difference are known. The exam table relates the discharge coefficient to the diameter ratio and Reynolds number.',
      given: [
        T`Oil density from the question: $\rho=870\ \mathrm{kg/m^3}$.`,
        T`Oil dynamic viscosity from the question: $\mu=0.059\ \mathrm{Pa\,s}$.`,
        T`The source table gives $C_d$ by $d/D$ and $Re_D$; its Reynolds columns are $10^4$, $10^5$, $10^6$, and $10^7$.`,
      ],
      asked: T`(a) Volume flow $Q$ in $\mathrm{m^3/s}$. (b) Mass flow $\dot m$ in $\mathrm{kg/s}$. (c) The higher-pressure side and the reason. (d) Advantages and disadvantages of an orifice compared with a Venturi.`,
      assumptions: [
        'Loss-free Bernoulli gives the ideal flow; the tabulated discharge coefficient corrects it to actual flow. Do not add a second contraction correction to the same coefficient definition.',
        'Continuity uses the mean velocity at each section. Reynolds number uses the actual mean pipe velocity and the pipe diameter.',
        'Density and viscosity stay constant at the stated conditions. The selected discharge coefficient must agree with the calculated Reynolds number, so the initial trial needs a consistency check.',
      ],
    },
  },
  '2025-uas-q5': {
    moduleId: 'ipe-flow',
    id: {
      known: 'Orifis dan manometer U berisi raksa mengukur aliran cairan. Fluida pipa juga mengisi kaki manometer di atas raksa. Sumber memberi ukuran, massa jenis, dan tabel koefisien debit, tetapi tidak memberi viskositas.',
      given: [
        T`Diameter pipa dari soal: $D=300\ \mathrm{mm}=0.300\ \mathrm m$.`,
        T`Diameter penampang kecil dari soal: $d=180\ \mathrm{mm}=0.180\ \mathrm m$.`,
        T`Selisih tinggi raksa: $h=100\ \mathrm{mm}=0.100\ \mathrm m$.`,
        T`Massa jenis raksa: $\rho_m=13600\ \mathrm{kg/m^3}$; massa jenis fluida pipa: $\rho_f=900\ \mathrm{kg/m^3}$.`,
        T`Tabel sumber memberi $C_d$ menurut $d/D$ dan Reynolds; kolomnya mencakup $Re=10^4$ sampai $10^7$.`,
        T`Viskositas $\mu$ tidak tercantum pada soal; jangan mengambil nilainya dari soal lain.`,
      ],
      asked: T`(a) Hubungan kecepatan pipa $v_1$ dengan $h$, $\rho_m$, $\rho_f$, dan $d/D$. (b) Aliran dari data soal: bedakan debit volume $Q$ ($\mathrm{m^3/s}$) dan debit massa $\dot m$ ($\mathrm{kg/s}$), serta hasil ideal dan aktual. (c) Rezim aliran, sejauh data yang tersedia mengizinkan.`,
      assumptions: [
        'Raksa dan fluida pada manometer berada dalam keseimbangan hidrostatik. Karena kedua kaki juga memuat fluida pipa, beda tekanan memakai selisih massa jenis.',
        'Bernoulli tanpa rugi memberi kecepatan ideal. Debit aktual memakai koefisien debit dengan definisi luas yang sama; hasil tetap bersyarat selama koefisien atau viskositas belum diketahui.',
      ],
    },
    en: {
      known: 'An orifice and a mercury U-tube manometer measure liquid flow. The pipe liquid also fills the manometer legs above the mercury. The source supplies dimensions, densities, and a discharge-coefficient table, but no viscosity.',
      given: [
        T`Pipe diameter from the question: $D=300\ \mathrm{mm}=0.300\ \mathrm m$.`,
        T`Restricted-section diameter from the question: $d=180\ \mathrm{mm}=0.180\ \mathrm m$.`,
        T`Mercury level difference: $h=100\ \mathrm{mm}=0.100\ \mathrm m$.`,
        T`Mercury density: $\rho_m=13600\ \mathrm{kg/m^3}$; pipe-fluid density: $\rho_f=900\ \mathrm{kg/m^3}$.`,
        T`The source table gives $C_d$ by $d/D$ and Reynolds number; its columns span $Re=10^4$ to $10^7$.`,
        T`Viscosity $\mu$ is not given in the question; do not borrow it from another problem.`,
      ],
      asked: T`(a) Pipe velocity $v_1$ in terms of $h$, $\rho_m$, $\rho_f$, and $d/D$. (b) Flow from the stated data: distinguish volume flow $Q$ ($\mathrm{m^3/s}$) from mass flow $\dot m$ ($\mathrm{kg/s}$), and ideal results from actual results. (c) The flow regime, to the extent supported by the available data.`,
      assumptions: [
        'The mercury and liquid in the manometer are in hydrostatic equilibrium. Since both legs also contain pipe liquid, the pressure difference uses the density difference.',
        'Loss-free Bernoulli gives ideal velocity. Actual flow uses a discharge coefficient with the same area definition; results remain conditional while the coefficient or viscosity is unknown.',
      ],
    },
  },
  '2024-uts2-q3': {
    moduleId: 'ipe-flow',
    id: {
      known: 'Pitot pada garis tengah pipa air membandingkan tekanan statis dengan tekanan stagnasi. Manometer U berisi raksa membaca beda tekanan itu. Lampiran memberi hubungan kecepatan pusat dan kecepatan rata-rata untuk dua dugaan profil aliran.',
      given: [
        T`Diameter dalam pipa: $D=100\ \mathrm{mm}=0.100\ \mathrm m$.`,
        T`Massa jenis air: $\rho_w=1000\ \mathrm{kg/m^3}$; massa jenis raksa: $\rho_m=13600\ \mathrm{kg/m^3}$.`,
        T`Viskositas cetak soal: $\mu=8.62\times10^{-3}\ \mathrm{Pa\,s}$.`,
        T`Gravitasi yang diberikan soal: $g=10\ \mathrm{m/s^2}$.`,
        T`Selisih tinggi raksa untuk hitungan: $h_m=5\ \mathrm{mm}=0.005\ \mathrm m$.`,
        T`Hubungan pada lampiran: $v_{\max}=2v_{\mathrm{avg}}$ untuk laminar; $v_{\max}=1.23v_{\mathrm{avg}}$ untuk turbulen.`,
      ],
      asked: T`(a) Turunkan $P_2-P_1$ dengan Bernoulli. (b) Nyatakan kecepatan lokal $v_1$ terhadap $h_m$. (c) Hitung debit seluruh pipa $Q$ saat $h_m=5\ \mathrm{mm}$. (d) Tentukan jenis aliran dengan memeriksa Reynolds dan pilihan faktor profil.`,
      assumptions: [
        'Aliran dianggap tunak dan tak termampatkan. Titik statis dan stagnasi berada pada elevasi sama; rugi sepanjang lintasan pendek ke mulut Pitot diabaikan.',
        'Kecepatan di titik stagnasi nol. Pembacaan Pitot mewakili kecepatan lokal, sehingga perhitungan debit harus memakai koreksi profil untuk memperoleh kecepatan rata-rata.',
        'Manometer berada dalam keseimbangan hidrostatik dengan air di atas raksa pada kedua kaki. Reynolds memakai kecepatan rata-rata dan diameter pipa untuk menguji konsistensi profil yang dipilih.',
      ],
    },
    en: {
      known: 'A Pitot tube on the centreline of a water pipe compares static pressure with stagnation pressure. A mercury U-tube manometer reads that pressure difference. The appendix relates centreline and mean velocities for two assumed flow profiles.',
      given: [
        T`Pipe inside diameter: $D=100\ \mathrm{mm}=0.100\ \mathrm m$.`,
        T`Water density: $\rho_w=1000\ \mathrm{kg/m^3}$; mercury density: $\rho_m=13600\ \mathrm{kg/m^3}$.`,
        T`Viscosity printed in the question: $\mu=8.62\times10^{-3}\ \mathrm{Pa\,s}$.`,
        T`Gravity specified in the question: $g=10\ \mathrm{m/s^2}$.`,
        T`Mercury level difference for the calculation: $h_m=5\ \mathrm{mm}=0.005\ \mathrm m$.`,
        T`Appendix relations: $v_{\max}=2v_{\mathrm{avg}}$ for laminar flow; $v_{\max}=1.23v_{\mathrm{avg}}$ for turbulent flow.`,
      ],
      asked: T`(a) Derive $P_2-P_1$ with Bernoulli. (b) Express local velocity $v_1$ in terms of $h_m$. (c) Calculate the whole-pipe volume flow $Q$ at $h_m=5\ \mathrm{mm}$. (d) Determine the flow regime by checking Reynolds number and the selected profile factor.`,
      assumptions: [
        'Flow is steady and incompressible. The static and stagnation points have the same elevation; losses along the short path into the Pitot mouth are neglected.',
        'Velocity at the stagnation point is zero. The Pitot reading represents local velocity, so the volume-flow calculation needs a profile correction to obtain mean velocity.',
        'The manometer is in hydrostatic equilibrium with water above the mercury in both legs. Reynolds number uses mean velocity and pipe diameter to test the selected profile for consistency.',
      ],
    },
  },
  '2024-uas-q4': {
    moduleId: 'ipe-flow',
    id: {
      known: 'Air mengalir melalui pelat orifis tajam pada pipa horizontal. Soal memberi koefisien debit dan koefisien kontraksi. Luas lubang pelat berbeda dari luas vena kontrakta, sehingga perhitungan perlu menyatakan luas acuan koefisien debit.',
      given: [
        T`Diameter dalam pipa: $D=90\ \mathrm{mm}=0.090\ \mathrm m$.`,
        T`Diameter lubang pelat: $d_o=30\ \mathrm{mm}=0.030\ \mathrm m$.`,
        T`Koefisien pada soal: $C_d=0.65$ dan $C_c=0.67$.`,
        T`Beda tekanan statis: $\Delta P=0.3\ \mathrm{bar}=30000\ \mathrm{Pa}$.`,
        T`Massa jenis air: $\rho=1000\ \mathrm{kg/m^3}$.`,
      ],
      asked: T`(a) Turunkan kecepatan hulu $v_1$ dengan Bernoulli dan kontinuitas. (b) Hitung luas pipa dan luas vena kontrakta. (c) Hitung debit volume ideal $Q_i$. (d) Hitung debit massa aktual $\dot m$ dengan definisi luas acuan $C_d$ yang dinyatakan secara jelas.`,
      assumptions: [
        'Penampang hulu dan penampang kecil setinggi sama. Model Bernoulli ideal mengabaikan rugi; koreksi aliran nyata masuk melalui koefisien debit yang konsisten dengan luas acuan.',
        'Kontinuitas memakai kecepatan rata-rata pada tiap penampang. Koefisien kontraksi mengalikan luas lubang, bukan diameter; jangan menghitung kontraksi dua kali pada definisi koefisien yang sudah memuatnya.',
      ],
    },
    en: {
      known: 'Water flows through a sharp-edged orifice plate in a horizontal pipe. The question gives discharge and contraction coefficients. The plate opening and vena contracta have different areas, so the calculation must state the reference area used for the discharge coefficient.',
      given: [
        T`Pipe inside diameter: $D=90\ \mathrm{mm}=0.090\ \mathrm m$.`,
        T`Plate-opening diameter: $d_o=30\ \mathrm{mm}=0.030\ \mathrm m$.`,
        T`Coefficients given in the question: $C_d=0.65$ and $C_c=0.67$.`,
        T`Static-pressure difference: $\Delta P=0.3\ \mathrm{bar}=30000\ \mathrm{Pa}$.`,
        T`Water density: $\rho=1000\ \mathrm{kg/m^3}$.`,
      ],
      asked: T`(a) Derive upstream velocity $v_1$ with Bernoulli and continuity. (b) Calculate pipe and vena-contracta areas. (c) Calculate ideal volume flow $Q_i$. (d) Calculate actual mass flow $\dot m$ with an explicitly stated reference-area definition for $C_d$.`,
      assumptions: [
        'The upstream and restricted sections have the same elevation. Ideal Bernoulli neglects losses; real-flow correction enters through a discharge coefficient consistent with its reference area.',
        'Continuity uses the mean velocity at each section. The contraction coefficient multiplies the opening area, not its diameter; do not count contraction twice when a coefficient definition already includes it.',
      ],
    },
  },
  '2023-uts2-q1': {
    moduleId: 'ipe-flow',
    id: {
      known: 'Orifis mengukur aliran air melalui beda tinggi raksa pada manometer. Soal juga meminta pilihan alat untuk cairan konduktif dan pengukuran debit massa. Hitungan orifis mengikuti definisi diameter kecil serta tabel koefisien dalam naskah.',
      given: [
        T`Massa jenis air: $\rho_w=1000\ \mathrm{kg/m^3}$; massa jenis raksa: $\rho_m=13600\ \mathrm{kg/m^3}$.`,
        T`Viskositas pada suhu $25^\circ\mathrm C$ yang tercetak dalam soal: $\mu=9.53\times10^{-3}\ \mathrm{Pa\,s}$.`,
        T`Baris tabel untuk $d/D=0.2$: $C_d=[0.600,0.595,0.594,0.594]$ pada $Re=[10^4,10^5,10^6,10^7]$.`,
      ],
      asked: T`(a) Debit volume air $Q$ dalam $\mathrm{m^3/s}$. (b) Sensor aliran yang sesuai untuk cairan konduktif seperti H₂SO₄ beserta alasan. (c) Sensor untuk debit massa dalam $\mathrm{kg/s}$ beserta prinsip kerjanya.`,
      assumptions: [
        'Manometer berada dalam keseimbangan hidrostatik; air mengisi kedua kaki di atas raksa. Selisih massa jenis menentukan hubungan beda tinggi dengan beda tekanan.',
        'Bernoulli tanpa rugi memberi debit ideal, kemudian koefisien tabel mengoreksinya. Reynolds dihitung dari debit aktual dan diameter pipa, bukan diameter penampang kecil.',
        'Pembahasan memakai interpolasi linier terhadap logaritma Reynolds di antara kolom tabel. Naskah tidak menetapkan cara interpolasi, sehingga digit akhir dapat bergantung pada pilihan yang dijelaskan.',
      ],
    },
    en: {
      known: 'An orifice measures water flow through a mercury-level difference in a manometer. The question also asks for instruments for conductive liquids and mass-flow measurement. The orifice calculation follows the small-diameter definition and coefficient table in the paper.',
      given: [
        T`Water density: $\rho_w=1000\ \mathrm{kg/m^3}$; mercury density: $\rho_m=13600\ \mathrm{kg/m^3}$.`,
        T`Viscosity printed in the question at $25^\circ\mathrm C$: $\mu=9.53\times10^{-3}\ \mathrm{Pa\,s}$.`,
        T`Table row for $d/D=0.2$: $C_d=[0.600,0.595,0.594,0.594]$ at $Re=[10^4,10^5,10^6,10^7]$.`,
      ],
      asked: T`(a) Water volume flow $Q$ in $\mathrm{m^3/s}$. (b) A suitable flow sensor for conductive liquids such as H₂SO₄, with a reason. (c) A sensor for mass flow in $\mathrm{kg/s}$ and its operating principle.`,
      assumptions: [
        'The manometer is in hydrostatic equilibrium; water fills both legs above the mercury. The density difference relates the level difference to the pressure difference.',
        'Loss-free Bernoulli gives ideal flow, followed by the tabulated coefficient correction. Reynolds number uses actual flow and pipe diameter, not the restricted-section diameter.',
        'The solution interpolates linearly against the logarithm of Reynolds number between table columns. The paper does not specify an interpolation method, so the last digits can depend on the stated choice.',
      ],
    },
  },
  '2023-uas-q1': {
    moduleId: 'ipe-flow',
    id: {
      known: 'Venturi menghubungkan penampang hulu A dengan leher B. Dua tap tekanan terhubung ke manometer U berisi raksa, dengan fluida proses di atas raksa. Soal meminta debit serta akibat mengganti Venturi dengan nozzle berdiameter sama.',
      given: [
        T`Diameter hulu: $D_A=80\ \mathrm{mm}=0.080\ \mathrm m$.`,
        T`Diameter leher: $D_B=20\ \mathrm{mm}=0.020\ \mathrm m$.`,
        T`Massa jenis fluida: $\rho=950\ \mathrm{kg/m^3}$; massa jenis raksa: $\rho_m=13600\ \mathrm{kg/m^3}$.`,
        T`Selisih tinggi raksa: $h=50\ \mathrm{mm}=0.050\ \mathrm m$.`,
        T`Koefisien debit Venturi dari soal: $C_d=0.97$. Koefisien nozzle pengganti dan kondisi pompa tidak diberikan.`,
      ],
      asked: T`(a) Skema Venturi, tap, dan manometer. (b) Hubungan kecepatan atau debit di A dari Bernoulli dan kontinuitas. (c) Debit $Q$ dalam $\mathrm{m^3/s}$. (d) Perubahan beda tinggi raksa serta koefisien debit setelah penggantian dengan nozzle, dengan kondisi pembanding dinyatakan.`,
      assumptions: [
        'Raksa dan fluida di kedua kaki berada dalam keseimbangan hidrostatik; tekanan pada ketinggian yang sama dalam raksa sama.',
        'Bernoulli tanpa rugi dan kontinuitas memberi debit ideal; koefisien Venturi mengoreksi debit pada geometri dan titik ukur yang dipakai.',
        'Perbandingan tinggi manometer setelah penggantian hanya memakai debit tetap bila kondisi itu dinyatakan. Tanpa koefisien nozzle dan kondisi pompa, satu nilai tinggi baru tidak dapat ditentukan.',
      ],
    },
    en: {
      known: 'A Venturi connects upstream section A to throat B. Two pressure taps lead to a mercury U-tube manometer, with process liquid above the mercury. The question asks for flow and the effect of replacing the Venturi with a nozzle of the same diameters.',
      given: [
        T`Upstream diameter: $D_A=80\ \mathrm{mm}=0.080\ \mathrm m$.`,
        T`Throat diameter: $D_B=20\ \mathrm{mm}=0.020\ \mathrm m$.`,
        T`Process-fluid density: $\rho=950\ \mathrm{kg/m^3}$; mercury density: $\rho_m=13600\ \mathrm{kg/m^3}$.`,
        T`Mercury level difference: $h=50\ \mathrm{mm}=0.050\ \mathrm m$.`,
        T`Venturi discharge coefficient from the question: $C_d=0.97$. The replacement nozzle coefficient and pump condition are not given.`,
      ],
      asked: T`(a) A schematic of the Venturi, taps, and manometer. (b) The velocity or flow relation at A from Bernoulli and continuity. (c) Flow $Q$ in $\mathrm{m^3/s}$. (d) Changes in mercury level difference and discharge coefficient after replacement by a nozzle, with the comparison condition stated.`,
      assumptions: [
        'Mercury and process liquid in both legs are in hydrostatic equilibrium; pressure is equal at the same elevation in stationary mercury.',
        'Loss-free Bernoulli and continuity give ideal flow; the Venturi coefficient corrects flow for the geometry and pressure taps used.',
        'The level comparison after replacement uses fixed flow only when that condition is stated. Without the nozzle coefficient and pump condition, a unique new level cannot be determined.',
      ],
    },
  },
  '2024-uts1-q4': {
    moduleId: 'ipe-dynamics',
    id: {
      known: 'Sensor suhu mula-mula setimbang dengan udara. Sensor kemudian masuk air panas dan kembali ke udara setelah 60 s. Model menyimpan energi pada sensor dan memindahkan panas antara sensor dan medium; koefisien perpindahan panas berubah ketika medium berganti.',
      given: [
        T`Massa sensor: $M=0.05\ \mathrm{kg}$; luas perpindahan panas: $A=0.001\ \mathrm{m^2}$.`,
        T`Kalor jenis cetak soal: $C=0.2\ \mathrm{J/(kg\,{}^\circ C)}$.`,
        T`Koefisien di udara: $U_a=0.2\ \mathrm{W/(m^2\,{}^\circ C)}$; di air: $U_w=1.0\ \mathrm{W/(m^2\,{}^\circ C)}$.`,
        T`Suhu awal sensor dan suhu udara: $20^\circ\mathrm C$; suhu air: $100^\circ\mathrm C$.`,
        T`Sensor masuk air pada $t=0$ dan kembali ke udara pada $t=60\ \mathrm s$.`,
        T`Soal menetapkan sensitivitas tunak satu, respons orde satu, dan $\tau=MC/(UA)$.`,
      ],
      asked: T`(a) Turunkan $G(s)=\Delta T_{\mathrm{out}}(s)/\Delta T_{\mathrm{in}}(s)$ untuk masing-masing medium. (b) Hitung galat dinamis pada $t=10$, $20$, $50$, $120$, dan $300\ \mathrm s$.`,
      assumptions: [
        'Neraca hanya memuat penyimpanan energi sensor dan perpindahan panas melalui UA. Model tidak menambah pembangkitan panas internal atau jalur panas lain yang tidak diberikan.',
        'Massa, luas, dan kalor jenis tetap. Koefisien U tetap selama satu fase, tetapi nilainya berganti saat sensor berpindah medium; karena itu ada dua konstanta waktu.',
        'Suhu medium berubah sebagai masukan langkah dan tidak terpengaruh sensor. Suhu sensor tetap kontinu saat perpindahan; suhu akhir fase air menjadi suhu awal fase udara.',
      ],
    },
    en: {
      known: 'A temperature sensor starts in equilibrium with air. It then enters hot water and returns to air after 60 s. The model stores energy in the sensor and transfers heat between the sensor and its surroundings; the heat-transfer coefficient changes when the medium changes.',
      given: [
        T`Sensor mass: $M=0.05\ \mathrm{kg}$; heat-transfer area: $A=0.001\ \mathrm{m^2}$.`,
        T`Specific heat printed in the question: $C=0.2\ \mathrm{J/(kg\,{}^\circ C)}$.`,
        T`Air coefficient: $U_a=0.2\ \mathrm{W/(m^2\,{}^\circ C)}$; water coefficient: $U_w=1.0\ \mathrm{W/(m^2\,{}^\circ C)}$.`,
        T`Initial sensor and air temperature: $20^\circ\mathrm C$; water temperature: $100^\circ\mathrm C$.`,
        T`The sensor enters water at $t=0$ and returns to air at $t=60\ \mathrm s$.`,
        T`The question specifies unit steady-state sensitivity, first-order response, and $\tau=MC/(UA)$.`,
      ],
      asked: T`(a) Derive $G(s)=\Delta T_{\mathrm{out}}(s)/\Delta T_{\mathrm{in}}(s)$ for each medium. (b) Calculate dynamic error at $t=10$, $20$, $50$, $120$, and $300\ \mathrm s$.`,
      assumptions: [
        'The balance includes sensor energy storage and heat transfer through UA only. The model adds no internal heat generation or other heat path absent from the given model.',
        'Mass, area, and specific heat stay constant. U is constant within each phase but changes with the medium; the two phases therefore have different time constants.',
        'The medium temperature changes as a step input and is not affected by the sensor. Sensor temperature stays continuous at the move; its final water-phase temperature becomes its initial air-phase temperature.',
      ],
    },
  },
};

export const thermalProblemIds = Object.keys(thermalFormats);

// These four problems have an explicit body/FBD. In particular, do not infer
// a seismic transfer function from a title:
// 2024-uas-q3 retains its given low-pass model and is not changed here.
const mechanicsProblemIds = new Set([
  '2023-uas-q4',
  '2025-uts2-q4',
  '2025-uts1-q3',
  '2025-uas-q6',
]);

// These existing figures belong before the physical analysis, alongside the
// primary resolver figure. Move, rather than copy, each persisted simulation:
// its identity, controls, source data, and caption stay intact. The original
// source modules remain unchanged, and assembly keeps exactly 90 visuals.
const mechanicsDiagramPromotions: Record<string, {
  moduleId: string;
  stepId: string;
  visualId: string;
  title: { id: string; en: string };
}> = {
  '2023-uas-q4': {
    moduleId: 'ipe-position',
    stepId: '2023-uas-q4-step-6',
    visualId: '2023-uas-q4-step-6-visual',
    title: { id: 'Bagian (c): FBD akselerometer seismik', en: 'Part (c): seismic accelerometer FBD' },
  },
  '2025-uts2-q4': {
    moduleId: 'ipe-position',
    stepId: '2025-uts2-q4-step-7',
    visualId: '2025-uts2-q4-step-7-visual',
    title: { id: 'Bagian (c): FBD kantilever dan jembatan regangan', en: 'Part (c): cantilever FBD and strain bridge' },
  },
};

function placeMechanicsDiagram(problem: ProblemItem): ProblemItem {
  const placement = mechanicsDiagramPromotions[problem.id];
  if (!placement) return problem;
  const source = problem.steps.find(step => step.id === placement.stepId)?.simulation;
  if (!source || source.id !== placement.visualId) return problem;
  return {
    ...problem,
    simulations: [
      ...(problem.simulations ?? []).filter(simulation => simulation.id !== source.id),
      { ...source, title: placement.title.id },
    ],
    steps: problem.steps.map(step => {
      if (step.id !== placement.stepId) return step;
      const { simulation: _moved, ...analysis } = step;
      return analysis;
    }),
  };
}

function appendUnique(original: string[] | undefined, additions: string[]): string[] {
  const values = [...(original ?? [])];
  for (const addition of additions) if (!values.includes(addition)) values.push(addition);
  return values;
}

export function applyEngineeringFormats(modules: CourseModule[]): CourseModule[] {
  return modules.map(module => ({
    ...module,
    items: module.items.map(item => {
      if (item.kind !== 'problem') return item;
      const format = thermalFormats[item.id];
      if (!format) return mechanicsProblemIds.has(item.id) ? { ...placeMechanicsDiagram(item), analysisFormat: 'mechanics' as const } : item;
      return {
        ...item,
        analysisFormat: 'thermal-fluid' as const,
        known: format.id.known,
        given: appendUnique(item.given, format.id.given),
        asked: item.asked ?? format.id.asked,
        assumptions: appendUnique(item.assumptions, format.id.assumptions),
      };
    }),
  }));
}

/** Complete English overlays for added sections and relocated mechanics figures. */
export function applyEngineeringFormatTranslations(translation: CourseTranslation): CourseTranslation {
  const modules = { ...translation.modules };
  for (const [problemId, format] of Object.entries(thermalFormats)) {
    const module = modules[format.moduleId] ?? {};
    const items = { ...module.items };
    const original = items[problemId];
    const text = original as Partial<Pick<ProblemItem, 'known' | 'given' | 'asked' | 'assumptions'>> | undefined;
    items[problemId] = {
      ...original,
      known: format.en.known,
      given: appendUnique(text?.given, format.en.given),
      asked: text?.asked ?? format.en.asked,
      assumptions: appendUnique(text?.assumptions, format.en.assumptions),
    };
    modules[format.moduleId] = { ...module, items };
  }
  for (const [problemId, placement] of Object.entries(mechanicsDiagramPromotions)) {
    const module = modules[placement.moduleId];
    const original = module?.items?.[problemId] as TextTranslation<ProblemItem> | undefined;
    const source = original?.steps?.find(step => step.id === placement.stepId)?.simulation;
    if (!module || !original || !source) continue;
    modules[placement.moduleId] = {
      ...module,
      items: {
        ...module.items,
        [problemId]: {
          ...original,
          simulations: [
            ...(original.simulations ?? []).filter(simulation => simulation.id !== placement.visualId),
            { ...source, id: placement.visualId, title: placement.title.en },
          ],
          steps: original.steps?.map(step => {
            if (step.id !== placement.stepId) return step;
            const { simulation: _moved, ...analysis } = step;
            return analysis;
          }),
        },
      },
    };
  }
  return { ...translation, modules };
}
