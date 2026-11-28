import type { CourseModule, CourseTranslation, FormulaSource } from '@tutor/core';

// The page locators below count physical PDF pages from 1, not the four slides
// on each page. Formula pages were checked in rendered PDFs. Keep a distinction
// between a printed relationship, our derivation, and data supplied by an exam.
// In particular, Part 1 p. 5 reverses the sensitivity ratio, and Part 2 p. 3
// contains an inconsistent subtraction. Neither error is used as a formula source.
type Language = 'id' | 'en';
type Bilingual = Record<Language, string>;
type Evidence = { label: Bilingual; url: string; pages?: number[]; note: Bilingual };
const t = String.raw;
const files = {
  1: '1Jr_rHWlZKSQPUH87TGEL7w8GgDuixE0A',
  2: '1VyFbwvvW_N_A9vbipKjYTGkX3CnjXONr',
  3: '1UnGPrB_172dW6P9SGHRdpHQbjk2TleJJ',
} as const;
const pdf = (part: keyof typeof files, pages: number[], id: string, en: string): Evidence => ({
  label: { id: `Pengukuran Teknik, Bagian ${part} (2022)`, en: `Engineering Measurement, Part ${part} (2022)` },
  url: `https://drive.google.com/file/d/${files[part]}/view`,
  pages,
  note: { id, en },
});
const web = (label: string, url: string, id: string, en: string): Evidence => ({
  label: { id: label, en: label }, url, note: { id, en },
});

const evidence = {
  functions: pdf(1, [2, 3],
    'Dasar konsep: empat fungsi sistem ukur, dari sensor hingga penampil. Langkah ini mengelompokkan komponen menurut fungsi.',
    'Concept source: the four functions of a measurement system, from sensing to display. This step classifies components by function.'),
  sensing: pdf(1, [2],
    'Dasar konsep elemen perasa: komponen yang langsung merespons besaran fisik.',
    'Concept source for sensing elements: components that respond directly to the physical quantity.'),
  conditioning: pdf(1, [3, 7, 8],
    'Dasar konsep pengondisi sinyal; contoh jembatan tahanan dan penguat menunjukkan perubahan sinyal setelah sensor.',
    'Concept source for signal conditioning; the bridge and amplifier examples show how the signal changes after sensing.'),
  processing: pdf(1, [3, 7],
    'Dasar konsep pengolahan data, termasuk konversi analog ke digital dan komputer.',
    'Concept source for data processing, including analog-to-digital conversion and computers.'),
  presentation: pdf(1, [3],
    'Dasar konsep penyajian data. Penampil membuat hasil terbaca oleh pengguna.',
    'Concept source for data presentation. A display makes the result readable to the user.'),
  chain: pdf(1, [7],
    'Diagram sumber menghubungkan sensor, jembatan, penguat, konverter, komputer, dan penampil. Pemetaan komponen soal mengikuti fungsi tersebut.',
    'The source diagram connects the sensor, bridge, amplifier, converter, computer, and display. The exam components are mapped to these functions.'),
  range: pdf(1, [11],
    t`Definisi rentang dan span. Span keluaran memakai $O_{\max}-O_{\min}$; rentang yang hanya dinyatakan belum menambah data kalibrasi.`,
    t`Definitions of range and span. The output span is $O_{\max}-O_{\min}$; a stated range alone does not add calibration data.`),
  line: pdf(1, [12],
    t`Rumus pada sumber: $O_{\mathrm{ideal}}=KI+a$, $K=(O_{\max}-O_{\min})/(I_{\max}-I_{\min})$, dan $a=O_{\min}-KI_{\min}$.`,
    t`Printed formulas: $O_{\mathrm{ideal}}=KI+a$, $K=(O_{\max}-O_{\min})/(I_{\max}-I_{\min})$, and $a=O_{\min}-KI_{\min}$.`),
  nonlinearity: pdf(1, [12],
    t`Rumus pada sumber: $N(I)=O(I)-(KI+a)$. Persen nonlinearitas maksimum membagi $\max|N|$ dengan span keluaran. Tanda residu tetap dipertahankan saat diminta.`,
    t`Printed relationship: $N(I)=O(I)-(KI+a)$. Maximum percentage nonlinearity divides $\max|N|$ by the output span. Signed residuals retain their signs when requested.`),
  environment: pdf(1, [13, 14],
    t`Model sumber memisahkan perubahan kemiringan dan offset: $O=(K+K_MI_M)I+a+K_II_I+N(I)$. Gangguan pada pembahasan dihitung dari kondisi acuan soal.`,
    t`The source separates slope and offset changes: $O=(K+K_MI_M)I+a+K_II_I+N(I)$. The solution measures disturbances from the exam's reference conditions.`),
  envOffset: pdf(1, [13],
    t`Turunan dari suku pengganggu $K_II_I$: perubahan titik nol memberi $K_I=\Delta a/\Delta I_I$. Angka koefisien berasal dari data soal.`,
    t`Derived from the interference term $K_II_I$: the zero shift gives $K_I=\Delta a/\Delta I_I$. Coefficient values come from the exam data.`),
  envSlope: pdf(1, [13],
    t`Turunan dari kemiringan $K+K_MI_M$: $K_M=\Delta K/\Delta I_M$. Gunakan perubahan terhadap catu acuan, termasuk tandanya.`,
    t`Derived from the slope $K+K_MI_M$: $K_M=\Delta K/\Delta I_M$. Use the signed change from the reference supply.`),
  hysteresis: pdf(1, [14],
    'Rumus sumber membandingkan keluaran naik dan turun pada masukan yang sama. Besar celah maksimum dibagi span keluaran untuk memperoleh persen skala penuh.',
    'The source compares rising and falling outputs at the same input. Divide the largest gap magnitude by the output span for percentage full-scale hysteresis.'),
  resolution: pdf(1, [14],
    'Dasar konsep resolusi: perubahan masukan terkecil yang dapat dibedakan. Resolusi tidak sendiri menentukan galat atau ketelitian posisi.',
    'Concept source for resolution: the smallest distinguishable input change. Resolution alone does not determine position error or accuracy.'),
  uniform: pdf(1, [15],
    t`Sumber memberi rapat seragam $p(e)=1/(2h)$ pada $[-h,h]$. Pembahasan menurunkan $\sigma^2=\int_{-h}^{h}e^2/(2h)\,de=h^2/3$. Hasil ini bukan rumus yang tercetak pada halaman tersebut.`,
    t`The source gives the uniform density $p(e)=1/(2h)$ on $[-h,h]$. The solution derives $\sigma^2=\int_{-h}^{h}e^2/(2h)\,de=h^2/3$; that result is not printed on this page.`),
  mean: pdf(1, [16],
    'Sumber memberi definisi rata-rata. Pembahasan menerapkan definisi itu ke jumlah linear, lalu mengeluarkan koefisien tetap dari operasi rata-rata.',
    'The source gives the definition of the mean. The solution applies that definition to a linear combination and takes fixed coefficients outside the averaging operation.'),
  uncertainty: pdf(1, [17],
    t`Rumus sumber menjumlah varians berbobot kuadrat sensitivitas: $\sigma_O^2=\sum_i(\partial O/\partial I_i)^2\sigma_i^2$. Bentuk ini memerlukan kovarians nol.`,
    t`The source sums variances weighted by squared sensitivities: $\sigma_O^2=\sum_i(\partial O/\partial I_i)^2\sigma_i^2$. This form requires zero covariance.`),
  covariance: pdf(1, [17],
    'Halaman ini memberi kasus masukan tak berkorelasi. Suku kovarians dalam pembahasan berasal dari perluasan kuadrat penyimpangan; sumber tidak mencetak bentuk umum itu.',
    'This page gives the uncorrelated-input case. The covariance terms in the solution come from expanding the squared deviation; the page does not print that general form.'),
  sample: pdf(1, [16, 17],
    t`Rumus sumber: $\bar x=\sum x_i/n$ dan simpangan baku sampel $s=\sqrt{\sum(x_i-\bar x)^2/(n-1)}$. Angka hitungan memakai sampel pada soal.`,
    t`Printed formulas: $\bar x=\sum x_i/n$ and sample standard deviation $s=\sqrt{\sum(x_i-\bar x)^2/(n-1)}$. Calculations use the exam sample.`),
  normal: pdf(1, [16],
    'Sumber membedakan rata-rata dan simpangan baku pada distribusi normal. Sebaran satu keluaran bukan galat rata-rata atau ketidakpastian rata-rata sampel.',
    'The source distinguishes the mean and standard deviation of a normal distribution. The spread of one output is not the mean error or the uncertainty of a sample mean.'),
  gain: pdf(2, [1],
    t`Rumus sumber untuk tahap berantai: $O=(\prod_iK_i)I$. Penguatan dan satuan tiap tahap perlu sesuai sebelum membandingkan masukan dan keluaran.`,
    t`Printed formula for a cascade: $O=(\prod_iK_i)I$. Match each stage's gain and units before comparing input and output.`),
  systemMean: pdf(2, [2],
    'Sumber meneruskan rata-rata dari satu tahap ke tahap berikutnya dengan model tiap elemen. Pembahasan memakai gain nyata pada soal.',
    'The source propagates the mean through successive element models. The solution uses the actual gains specified by the exam.'),
  systemError: pdf(2, [1],
    t`Definisi sumber: galat $E=O-I$, yaitu hasil ukur dikurangi acuan. Angka pada langkah ini merupakan hitungan dari data soal.`,
    t`Source definition: error $E=O-I$, measured output minus reference input. The numbers in this step are calculated from the exam data.`),
  systemSpread: pdf(2, [2],
    'Rumus sumber meneruskan varians melalui sensitivitas tiap tahap. Kontribusi galat harus memakai satuan keluaran yang sama sebelum dijumlah kuadrat.',
    'The source propagates variance through each stage sensitivity. Error contributions must share the final output unit before their squares are summed.'),
  feedbackSum: pdf(2, [4],
    'Diagram umpan balik negatif pada sumber mengurangkan gaya balik dari masukan. Tanda pada simpul soal menentukan persamaan selisihnya.',
    'The source negative-feedback diagram subtracts feedback force from the input. The exam summing-junction signs determine the error equation.'),
  feedback: pdf(2, [5],
    t`Rumus sumber $V_{\mathrm{out}}=KK_AF_{\mathrm{in}}/(1+KK_AK_F)$ setara dengan $AF/(1+AB)$. Pembahasan mengganti simbol sesuai diagram soal.`,
    t`The printed formula $V_{\mathrm{out}}=KK_AF_{\mathrm{in}}/(1+KK_AK_F)$ is equivalent to $AF/(1+AB)$. The solution uses the symbols in the exam diagram.`),
  feedbackLimit: pdf(2, [5],
    t`Pendekatan pada sumber berlaku saat gain lingkar besar: $KK_AK_F\gg1$ memberi $V_{\mathrm{out}}\approx F_{\mathrm{in}}/K_F$.`,
    t`The source approximation assumes large loop gain: $KK_AK_F\gg1$ gives $V_{\mathrm{out}}\approx F_{\mathrm{in}}/K_F$.`),
  staticDynamic: pdf(2, [6, 8],
    'Dasar konsep: karakteristik statik memakai keadaan tunak; model dinamik menambah hubungan waktu, amplitudo, dan fase. Pemilihan uji mengikuti perubahan masukan.',
    'Concept source: static characteristics use steady conditions; dynamic models add time, amplitude, and phase relationships. Choose the test to match the input changes.'),
  firstODE: pdf(2, [6],
    t`Model orde satu pada sumber: $G(s)=1/(1+\tau s)$. Persamaan dengan gain, offset, dan acuan awal pada soal diturunkan dari model ini.`,
    t`The source first-order model is $G(s)=1/(1+\tau s)$. The equation with the exam's gain, offset, and initial reference is derived from this model.`),
  firstStep: pdf(2, [6],
    t`Respons langkah satuan pada sumber: $1-e^{-t/\tau}$. Pembahasan memberi skala, nilai awal, dan waktu mulai: $O(t)=O_\infty+(O_0-O_\infty)e^{-(t-t_0)/\tau}$.`,
    t`The source unit-step response is $1-e^{-t/\tau}$. The solution adds scale, initial output, and start time: $O(t)=O_\infty+(O_0-O_\infty)e^{-(t-t_0)/\tau}$.`),
  thermal: pdf(2, [7],
    t`Contoh termometer pada sumber memakai neraca panas dengan kapasitas termal $MC$, konduktansi $UA$, dan $\tau=MC/(UA)$. Model menganggap suhu sensor seragam.`,
    t`The source thermometer example uses a heat balance with thermal capacity $MC$, conductance $UA$, and $\tau=MC/(UA)$. The model assumes uniform sensor temperature.`),
  frequencyFirst: pdf(2, [7],
    t`Rumus sumber: $|G(j\omega)|=1/\sqrt{1+(\omega\tau)^2}$ dan $\arg G=-\tan^{-1}(\omega\tau)$. Gain statik mengalikan besar respons.`,
    t`Printed formulas: $|G(j\omega)|=1/\sqrt{1+(\omega\tau)^2}$ and $\arg G=-\tan^{-1}(\omega\tau)$. Static gain multiplies the response magnitude.`),
  secondODE: pdf(2, [7],
    t`Model orde dua pada sumber memberi penyebut $s^2+2\zeta\omega_ns+\omega_n^2$. Bentuk ini menjadi acuan untuk satuan koefisien dan koreksi suku redaman.`,
    t`The source second-order model has denominator $s^2+2\zeta\omega_ns+\omega_n^2$. This form supports the coefficient units and the damping-term correction.`),
  frequencySecond: pdf(2, [8],
    t`Rumus sumber memberi besar dan fase respons orde dua. Pembahasan menulis $r=\omega/\omega_n$ dan memakai $\operatorname{atan2}$ agar kuadran fase tetap benar.`,
    t`The source gives second-order response magnitude and phase. The solution uses $r=\omega/\omega_n$ and $\operatorname{atan2}$ to retain the correct phase quadrant.`),
  bandwidth: pdf(2, [10],
    'Sumber membedakan batas galat amplitudo dari batas sekitar 3 dB. Persamaan batas pada pembahasan memakai definisi dan toleransi yang diminta soal.',
    'The source distinguishes an amplitude-error limit from an approximately 3 dB limit. The solution uses the definition and tolerance requested by the exam.'),
  decibels: pdf(2, [10],
    t`Halaman ini memberi konteks batas 3 dB. Pembahasan memakai definisi rasio amplitudo $20\log_{10}M$ untuk membedakan tepat $-3\,\mathrm{dB}$ dari $M=1/\sqrt2$.`,
    t`This page provides the 3 dB bandwidth context. The solution uses the amplitude-ratio definition $20\log_{10}M$ to distinguish exactly $-3\,\mathrm{dB}$ from $M=1/\sqrt2$.`),
  sinus: pdf(2, [8],
    t`Model sinus pada sumber memakai frekuensi sudut. Hubungan $\omega=2\pi f$ dan selang waktu dari fraksi satu siklus merupakan konversi fase pada model itu.`,
    t`The source sinusoidal model uses angular frequency. The relation $\omega=2\pi f$ and time delay as a fraction of a cycle convert its frequency and phase units.`),
  rc: pdf(2, [6],
    t`Rangkaian RC pada sumber memberi $RC\dot V+V=V_{\mathrm{in}}$ dan $\tau=RC$. Rumus filter mengikuti model orde satu ini.`,
    t`The source RC circuit gives $RC\dot V+V=V_{\mathrm{in}}$ and $\tau=RC$. The filter equations follow from this first-order model.`),
  opamp: pdf(1, [8],
    t`Sumber memberi penguat nonpembalik dengan gain satu ditambah rasio tahanan umpan balik. Nama $R_f$ dan $R_g$ mengikuti gambar pembahasan.`,
    t`The source gives a noninverting amplifier with gain equal to one plus the feedback-resistance ratio. The solution diagram names these resistors $R_f$ and $R_g$.`),
  sensorBandwidth: pdf(3, [19],
    'Grafik sumber menunjukkan rentang sensitivitas yang hampir tetap serta perubahan dekat resonansi. Batas angka pada soal tetap mengikuti spesifikasi soal.',
    'The source graph shows the nearly constant-sensitivity band and the change near resonance. Numerical operating limits remain those in the exam specification.'),
  piezoLowFrequency: web('PCB Piezotronics, Introduction to Piezoelectric Accelerometers',
    'https://www.pcb.com/resources/technical-information/introduction-to-accelerometers',
    'Bagian respons frekuensi rendah menjelaskan batas akibat pelepasan muatan dan kopling AC. Sumber mendukung alasan respons meluruh terhadap percepatan tetap; angka batas tetap mengikuti soal.',
    'The low-frequency-response section explains charge discharge and AC-coupling limits. It supports the decaying response to constant acceleration; numerical limits still come from the exam.'),
  crossSensitivity: pdf(1, [16],
    'Model akselerometer pada sumber memuat sensitivitas sumbu utama dan sumbu silang. Rasio persen serta percepatan semu pada langkah ini merupakan turunan model linear tersebut.',
    'The source accelerometer model includes main-axis and cross-axis sensitivities. The percentage ratio and equivalent acceleration here are derived from that linear model.'),
  doppler: web('OpenStax, University Physics 1, §17.7',
    'https://openstax.org/books/university-physics-volume-1/pages/17-7-the-doppler-effect',
    t`Persamaan 17.18 untuk sumber bunyi bergerak dan pengamat diam: $f_o=f_sc/(c\mp v_s)$. Tanda minus untuk mendekat, plus untuk menjauh.`,
    t`Equation 17.18 for a moving sound source and stationary observer: $f_o=f_sc/(c\mp v_s)$. Use minus for approach and plus for recession.`),
  velocity: pdf(3, [17],
    t`Sumber memberi $v=dx/dt$ dan $a=dv/dt$. Turunan gerak sinus memberi $\hat a=\omega\hat v$; tegangan memakai sensitivitas kecepatan pada soal.`,
    t`The source gives $v=dx/dt$ and $a=dv/dt$. Differentiating sinusoidal motion gives $\hat a=\omega\hat v$; voltage uses the exam's velocity sensitivity.`),
  ohm: pdf(3, [22],
    t`Hukum Ohm $V=IR$ tertulis pada sumber. Pembagi tegangan dan arus cabang pada langkah ini diturunkan dari hukum tersebut dan sambungan soal.`,
    t`Ohm's law $V=IR$ is printed in the source. This step derives voltage dividers and branch currents from that law and the exam connections.`),
  bridge: pdf(1, [7],
    'Diagram jembatan tahanan menjadi dasar konsep pembacaan sensor. Pembahasan menghitung tegangan simpul dan polaritas dari rangkaian soal, bukan menyalin angka contoh slide.',
    'The resistance-bridge diagram supports the sensor-reading concept. The solution calculates node voltages and polarity from the exam circuit, rather than copying the slide example.'),
  power: web('OpenStax, University Physics 2, §9.5',
    'https://openstax.org/books/university-physics-volume-2/pages/9-5-electrical-energy-and-power',
    t`Persamaan 9.12 dan 9.13 memberi daya resistor: $P=VI=I^2R=V^2/R$. Tegangan dan arus harus milik resistor yang sama.`,
    t`Equations 9.12 and 9.13 give resistor power: $P=VI=I^2R=V^2/R$. Voltage and current must refer to the same resistor.`),
  selfHeating: pdf(3, [3, 4],
    'Sumber menjelaskan arus eksitasi dan pemanasan sendiri pada sensor resistif. Pengaruh suhu ini membatasi tafsir daya listrik pada sensor.',
    'The source discusses excitation current and self-heating in resistive sensors. This temperature effect limits the interpretation of sensor electrical power.'),
  flowConcept: pdf(3, [9],
    'Dasar konsep alat beda tekanan: geometri penyempitan, tap tekanan, vena kontrakta, serta perbedaan orifis, nozzle, dan venturi.',
    'Concept source for differential-pressure meters: constriction geometry, pressure taps, the vena contracta, and differences among orifices, nozzles, and venturis.'),
  continuity: pdf(3, [10],
    t`Rumus sumber untuk aliran tunak tak termampatkan: $Q=A_1v_1=A_2v_2$. Rasio luas lingkaran memberi $(d/D)^2$.`,
    t`Printed formula for steady incompressible flow: $Q=A_1v_1=A_2v_2$. Circular-section area ratios give $(d/D)^2$.`),
  bernoulli: pdf(3, [10],
    'Neraca energi aliran pada sumber menjadi dasar Bernoulli. Pembahasan menyamakan elevasi dan mengabaikan rugi untuk memperoleh hubungan ideal antara tekanan dan kecepatan.',
    'The source flow-energy balance supports Bernoulli. The solution equates elevations and neglects losses to obtain the ideal pressure-velocity relation.'),
  flowRate: pdf(3, [10],
    t`Rumus sumber: $Q=C_dA_2\sqrt{2\Delta p/\{\rho[1-(A_2/A_1)^2]\}}$ untuk fluida tak termampatkan. Nilai $C_d$ harus sesuai penampang acuannya.`,
    t`Printed relationship: $Q=C_dA_2\sqrt{2\Delta p/\{\rho[1-(A_2/A_1)^2]\}}$ for an incompressible fluid. The value of $C_d$ must match its reference section.`),
  coefficient: pdf(3, [10],
    t`Sumber memperkenalkan koefisien debit sebagai koreksi hasil ideal. Tabel sumber menunjukkan ketergantungan pada geometri dan Reynolds; pembahasan memakai tabel soal untuk angka $C_d$.`,
    t`The source introduces the discharge coefficient as an ideal-flow correction. Its table shows geometry and Reynolds dependence; the solution takes numerical $C_d$ values from the exam table.`),
  manometer: pdf(3, [9],
    t`Gambar manometer menjadi dasar model. Pembahasan menyeimbangkan kolom kedua fluida untuk memperoleh $\Delta p=(\rho_m-\rho_f)gh$; slide mencetak bentuk sederhana yang mengabaikan $\rho_f$.`,
    t`The manometer diagram supports the model. The solution balances both fluid columns to obtain $\Delta p=(\rho_m-\rho_f)gh$; the slide prints a simplified form that neglects $\rho_f$.`),
  reynolds: pdf(3, [11],
    t`Rumus sumber $Re=\rho\bar vD/\mu$ memakai kecepatan rata-rata pipa. Bentuk $4\rho Q/(\pi\mu D)$ mengikuti $Q=A\bar v$.`,
    t`The source formula $Re=\rho\bar vD/\mu$ uses mean pipe velocity. The form $4\rho Q/(\pi\mu D)$ follows from $Q=A\bar v$.`),
  massFlow: pdf(3, [10],
    t`Sumber memberi debit volume $Q=Av$. Pembahasan mengubahnya menjadi debit massa melalui definisi massa jenis: $\dot m=\rho Q$, untuk $\rho$ seragam.`,
    t`The source gives volume flow $Q=Av$. The solution converts it to mass flow using the density definition: $\dot m=\rho Q$, for uniform $\rho$.`),
  pressureLoss: pdf(3, [10],
    'Grafik dan neraca energi sumber membedakan beda tekanan pada tap ukur, pemulihan tekanan, dan rugi tekanan tetap.',
    'The source graph and energy balance distinguish differential pressure at the taps, pressure recovery, and permanent pressure loss.'),
  pitot: pdf(3, [11],
    'Gambar sumber menunjukkan tap statik dan stagnasi Pitot. Hubungan tekanan stagnasi pada pembahasan diturunkan dari Bernoulli dengan kecepatan nol di ujung Pitot.',
    'The source diagram shows the Pitot static and stagnation taps. The solution derives the stagnation-pressure relation from Bernoulli with zero velocity at the Pitot tip.'),
  profile: pdf(3, [11],
    t`Hubungan sumber untuk profil laminar: $v_{\max}=2\bar v$. Pendekatan turbulen yang dipakai soal: $v_{\max}=1.23\bar v$.`,
    t`Printed relations: $v_{\max}=2\bar v$ for a laminar profile and $v_{\max}=1.23\bar v$ for the turbulent approximation used in the exam.`),
  contraction: pdf(3, [9],
    t`Gambar sumber membedakan lubang pelat dan vena kontrakta. Definisi rasio luas $C_c=A_c/A_o$ memberi $d_c=d_o\sqrt{C_c}$; angka $C_c$ berasal dari soal.`,
    t`The source diagram distinguishes the plate opening from the vena contracta. Defining $C_c=A_c/A_o$ gives $d_c=d_o\sqrt{C_c}$; the value of $C_c$ comes from the exam.`),
  flowChoice: pdf(3, [7],
    'Sumber membandingkan prinsip alat ukur aliran dan mensyaratkan fluida konduktif untuk alat magnetik. Pilihan alat mengikuti sifat fluida pada soal.',
    'The source compares flowmeter principles and requires conductive fluid for a magnetic meter. The choice follows the fluid properties in the exam.'),
  magneticFlow: pdf(3, [12],
    t`Gambar sumber memberi tegangan induksi sebanding dengan medan, kecepatan, dan jarak elektroda. Model ideal pada pembahasan memakai $e=BLv$; faktor kalibrasi gambar sumber dianggap satu.`,
    t`The source diagram makes induced voltage proportional to field, velocity, and electrode spacing. The solution uses ideal $e=BLv$, taking the diagram's calibration factor as one.`),
  coriolis: web('Emerson, Coriolis Flow Meters',
    'https://www.emerson.com/en/measurement-instrumentation/catalog/flow-measurement/coriolis-flow-meters',
    'Sumber produsen menjelaskan pengukuran debit massa dari beda fase tabung bergetar. Hubungan ini mendukung pilihan Coriolis pada langkah ini.',
    'The manufacturer explains mass-flow measurement from the phase difference of vibrating tubes. This principle supports the Coriolis choice in this step.'),
  temperatureChoice: pdf(3, [3, 4],
    'Dasar konsep: karakteristik RTD, termistor, dan termokopel, termasuk rentang, linearitas, kepekaan, dan kebutuhan arus eksitasi.',
    'Concept source: RTD, thermistor, and thermocouple characteristics, including range, linearity, sensitivity, and excitation-current needs.'),
  thermistor: pdf(3, [19],
    t`Rumus sumber: $R_\theta=K\exp(\beta/\theta)$ dan bentuk terhadap suhu acuan. Suhu dalam kelvin; pembahasan menurunkan konstanta dari dua data soal.`,
    t`Printed formulas: $R_\theta=K\exp(\beta/\theta)$ and its reference-temperature form. Temperature is in kelvin; the solution derives the constants from two exam points.`),
  rtd: pdf(2, [2],
    t`Contoh sumber memakai $R=R_0(1+\alpha T+\beta T^2)$. Model linear soal memakai $\beta=0$; nilai $R_0$ dan $\alpha$ tetap mengikuti soal.`,
    t`The source example uses $R=R_0(1+\alpha T+\beta T^2)$. The exam's linear model sets $\beta=0$; values of $R_0$ and $\alpha$ remain those in the exam.`),
  thermocouple: pdf(3, [24],
    t`Model sumber memakai dua sambungan: $E(T_1,T_2)=E(T_1,0)-E(T_2,0)$. Tegangan bergantung pada jenis logam serta kedua suhu.`,
    t`The source uses two junctions: $E(T_1,T_2)=E(T_1,0)-E(T_2,0)$. Voltage depends on the metal pair and both temperatures.`),
  tcPolynomial: pdf(3, [24],
    'Sumber memberi model polinomial gaya gerak listrik termokopel. Koefisien kuadrat pada soal ditentukan dari dua titik soal, bukan dari koefisien contoh sumber.',
    'The source gives a polynomial thermocouple-emf model. The exam quadratic coefficients are fitted to its two points, rather than copied from the source example.'),
  tcReference: pdf(3, [25],
    t`Hukum temperatur antara pada sumber: $E(T_1,0)=E(T_1,T_2)+E(T_2,0)$. Susun persamaan ini sebelum memilih tanda koreksi sambungan referensi.`,
    t`The printed law of intermediate temperatures is $E(T_1,0)=E(T_1,T_2)+E(T_2,0)$. Write this equation before choosing the reference-junction correction sign.`),
  tcType: pdf(3, [26],
    'Tabel sumber membedakan jenis termokopel, rentang, dan nilai emf contoh. Angka tabel per derajat dalam perhitungan berasal dari tabel soal, bukan tabel ringkas halaman ini.',
    'The source table distinguishes thermocouple types, ranges, and sample emf values. Per-degree table entries used in the calculation come from the exam table, not this summary table.'),
  interpolation: pdf(1, [12],
    'Interpolasi pada pembahasan menurunkan garis dua titik untuk selang tabel yang mengapit nilai. Halaman ini mendukung persamaan garis; angka tabel dan pilihan selangnya berasal dari soal.',
    'The solution derives interpolation by fitting a line through the two bracketing table entries. This page supports the line equation; table values and the interval come from the exam.'),
  ultrasonic: pdf(3, [16],
    t`Gambar sumber menunjukkan waktu tempuh pantulan. Pembahasan menurunkan $d=c\Delta t/2$ dari lintasan pergi dan pulang, lalu mengurangkan jarak udara dari tinggi tangki.`,
    t`The source diagram shows echo travel time. The solution derives $d=c\Delta t/2$ from the outward and return paths, then subtracts the air gap from tank height.`),
  resolver: pdf(3, [16],
    t`Diagram resolver sumber memakai dua keluaran sinus dan kosinus. Pembahasan menyusun amplitudo bertanda serta $\operatorname{atan2}$ untuk menentukan kuadran; rumus balik itu merupakan turunan.`,
    t`The source resolver diagram uses sine and cosine outputs. The solution uses their signed amplitudes and $\operatorname{atan2}$ to recover the quadrant; that inverse formula is derived.`),
  incremental: pdf(3, [16, 17],
    'Diagram sumber menunjukkan pulsa inkremental, dua kanal berselisih fase, dan acuan awal. Sudut dari jumlah pulsa mengikuti jumlah hitungan per putaran yang dipilih.',
    'The source diagrams show incremental pulses, phase-shifted channels, and a home reference. Angle from pulse count follows the chosen counts per revolution.'),
  absolute: pdf(3, [17],
    t`Sumber memberi cakram kode biner dan Gray. Generalisasi ke $n$ bit memberi $2^n$ posisi dan resolusi $360^\circ/2^n$; nilai delapan bit berasal dari soal.`,
    t`The source shows binary and Gray-coded discs. Generalizing to $n$ bits gives $2^n$ positions and resolution $360^\circ/2^n$; eight bits is an exam value.`),
  lvdt: pdf(3, [23],
    t`Rumus sumber: keluaran LVDT memakai selisih dua sekunder $V_o=V_1-V_2$. Sumber juga menunjukkan perubahan fase dan pengubah AC ke DC peka fase.`,
    t`Printed relationship: LVDT output is the secondary difference $V_o=V_1-V_2$. The source also shows phase reversal and phase-sensitive AC-to-DC demodulation.`),
  potentiometer: pdf(3, [14],
    'Diagram sumber menunjukkan potensiometer posisi dengan kontak geser. Perbandingan dengan LVDT atau resolver memakai cara kontak dan jenis gerak tersebut.',
    'The source diagram shows a position potentiometer with a sliding contact. Comparisons with an LVDT or resolver use that contact method and motion type.'),
  proximity: pdf(3, [1],
    'Dasar konsep detektor induktif serta sensor optik tembus dan pantul. Deteksi hadir atau tidak hadir berbeda dari pembacaan jarak kontinu.',
    'Concept source for inductive detectors and through-beam or reflective optical sensors. Presence detection differs from continuous distance measurement.'),
  opticalPulses: pdf(3, [2],
    'Sumber menjelaskan cahaya inframerah berpulsa untuk membedakan sinyal sensor dari cahaya sekitar.',
    'The source explains pulsed infrared light as a way to distinguish the sensor signal from ambient light.'),
  strain: pdf(3, [20, 21],
    t`Rumus sumber: $\Delta R/R_0=G\varepsilon_L$ dan $\varepsilon_T=-\nu\varepsilon_L$. Tanda tarik, tekan, dan susunan gauge mengikuti balok pada soal.`,
    t`Printed formulas: $\Delta R/R_0=G\varepsilon_L$ and $\varepsilon_T=-\nu\varepsilon_L$. Tension, compression, and gauge placement follow the exam beam.`),
  strainBridge: pdf(1, [7],
    'Jembatan pada sumber mendukung pembacaan perubahan tahanan. Koefisien tiap lengan dan penjumlahan regangan pada soal diturunkan dari pembagi tegangan, dengan polaritas gambar soal.',
    'The source bridge supports resistance-change readout. The exam arm coefficients and strain addition are derived from voltage dividers with the exam polarity.'),
  capacitance: pdf(3, [21],
    t`Rumus sumber untuk pelat sejajar: $C=\varepsilon A/d$. Dua daerah bahan yang berdampingan dijumlah sebagai kapasitor paralel.`,
    t`Printed parallel-plate formula: $C=\varepsilon A/d$. Side-by-side dielectric regions add as parallel capacitors.`),
  capLevel: pdf(3, [22],
    'Sumber menurunkan jumlah kapasitansi daerah udara dan cairan untuk probe silinder konsentris. Rumus pelat pada soal memakai geometri pendekatannya sendiri; batas silinder persis tetap dibedakan.',
    'The source adds the air and liquid capacitances for a concentric cylindrical probe. The exam plate formula uses its own geometric approximation; the exact cylindrical limit remains distinct.'),
  capBridge: pdf(3, [22],
    t`Sumber menyebut jembatan untuk membaca perubahan kapasitansi. Pembagi impedansi dengan $Z_C=1/(j\omega C)$ pada pembahasan merupakan turunan rangkaian, bukan rumus yang tercetak di halaman ini.`,
    t`The source mentions a bridge for reading capacitance changes. The solution's impedance divider with $Z_C=1/(j\omega C)$ is a circuit derivation, not a formula printed on this page.`),
  accelerometer: pdf(3, [18],
    'Skema sumber memuat massa, pegas, peredam, dan sensor posisi relatif dalam rumah bergerak. Arah koordinat dan neraca gaya soal diturunkan secara khusus dari susunan tersebut.',
    'The source schematic contains a mass, spring, damper, and relative-position sensor in a moving housing. The exam coordinates and force balance are derived for that arrangement.'),
  inertialResponse: pdf(3, [18],
    t`Sumber memberi amplitudo gerak relatif akibat gerak rumah. Pembahasan memakai $a=\ddot y$ untuk menurunkan $Z/A=-m/(ms^2+cs+k)$ dan batas simpangan; tanda mengikuti koordinat soal.`,
    t`The source gives relative-motion amplitude under housing motion. The solution uses $a=\ddot y$ to derive $Z/A=-m/(ms^2+cs+k)$ and the stroke limit; signs follow the exam coordinates.`),
} satisfies Record<string, Evidence>;

type EvidenceKey = keyof typeof evidence;
type Citation = { key: EvidenceKey; from?: number; detail?: Bilingual };
type Reference = EvidenceKey | Citation;
type StepPlan = Reference | readonly Reference[];
const after = (key: EvidenceKey, from: number): Citation => ({ key, from });
const note = (key: EvidenceKey, id: string, en: string): Citation => ({ key, detail: { id, en } });

// Entries follow the existing step order. Each step has a selected formula or
// concept source, not a copy of every reference attached to the whole problem.
// `after` identifies a previous derivation reused for substitution or checking.
const plans: Record<string, readonly StepPlan[]> = {
  // M1: system functions, cascade gain, and feedback.
  '2025-uas-q1': ['functions', 'sensing', 'chain', 'conditioning', 'processing', 'presentation', 'chain'],
  '2024-uts1-q3': [
    'feedbackSum', 'gain', 'feedback', after('feedback', 3), after('feedback', 3),
    note('feedback', 'Perbandingan dua keluaran memakai rumus lingkar tertutup dari langkah 3. Persen perubahan memakai keluaran pertama sebagai acuan.', 'The two outputs use the closed-loop formula from step 3. Percentage change uses the first output as its reference.'),
    'feedbackLimit',
  ],
  '2024-uts2-q2': [
    'flowConcept', 'coefficient', 'flowConcept', ['flowConcept', 'pressureLoss'],
    'resolver', 'resolver', 'proximity', 'proximity', 'proximity', 'opticalPulses',
  ],
  '2024-uas-q5': [
    'gain', after('gain', 1), 'systemMean', 'systemError', 'uniform',
    ['systemSpread', after('uniform', 5)], ['systemSpread', after('uniform', 5)],
    ['uncertainty', after('uniform', 5)], ['systemError', 'uncertainty'],
  ],
  '2023-uts1-q1': ['functions', 'sensing', 'conditioning', 'conditioning', 'processing', 'presentation', 'functions'],

  // M2: static calibration, environmental inputs, and hysteresis.
  '2025-uts1-q1': [
    'range', 'line', after('line', 2), 'environment', 'envOffset', 'envSlope',
    'nonlinearity', ['range', after('nonlinearity', 7)], 'environment',
  ],
  '2025-uts1-q4': [
    'hysteresis', 'hysteresis', after('hysteresis', 2), 'range',
    after('hysteresis', 3), after('hysteresis', 5),
  ],
  '2025-uts2-q6': [
    'staticDynamic', 'staticDynamic', 'line', 'staticDynamic',
    ['line', 'frequencyFirst'], 'bandwidth', 'staticDynamic',
  ],
  '2025-uas-q2': [
    note('range', 'Dasar konsep satuan dan rentang kalibrasi. Konflik satuan posisi berasal dari naskah soal dan tetap dibahas secara terbuka.', 'Concept source for calibration units and range. The position-unit conflict comes from the exam and remains explicit in the solution.'),
    'line', 'environment', 'envOffset', 'envSlope', 'nonlinearity',
    after('nonlinearity', 6), after('nonlinearity', 6), 'environment', ['range', 'environment'],
  ],
  '2024-uts1-q2': [
    'line', after('line', 1), 'nonlinearity', after('nonlinearity', 3),
    after('nonlinearity', 3), after('nonlinearity', 3), ['line', 'nonlinearity'],
  ],
  '2024-uts1-q5': [
    'environment', 'environment', 'line', 'envOffset', 'envSlope',
    after('environment', 2), after('environment', 2),
  ],
  '2024-uts2-q4': [
    'line', 'nonlinearity', after('nonlinearity', 2), 'tcPolynomial',
    after('tcPolynomial', 4), after('tcPolynomial', 4), after('tcPolynomial', 4),
    'tcReference', after('tcPolynomial', 4), after('tcPolynomial', 9), ['tcReference', 'tcPolynomial'],
  ],
  '2024-uas-q1': [
    'environment', 'environment', 'line', after('line', 3),
    'envSlope', 'envOffset', 'nonlinearity', after('nonlinearity', 7), 'environment',
  ],
  '2023-uts1-q2': [
    'line', after('line', 1), 'environment', 'envOffset', 'envSlope',
    after('environment', 3), 'nonlinearity', after('nonlinearity', 7), after('nonlinearity', 7),
  ],
  '2023-uas-q5': [
    'line', after('line', 1), 'environment', after('line', 2), ['envSlope', 'envOffset'],
    'nonlinearity', after('nonlinearity', 6), after('nonlinearity', 6), 'environment',
  ],

  // M3: separate bias, spread, and the covariance assumption.
  '2025-uts1-q2': [
    ['systemError', 'systemSpread'], 'gain', 'systemMean', 'systemError',
    ['uniform', 'systemSpread'], ['uncertainty', after('uniform', 5)],
    ['systemSpread', after('uniform', 5)], after('uncertainty', 7), ['systemSpread', after('uniform', 5)],
  ],
  '2024-uts1-q6': [
    'mean', 'uncertainty', 'mean', 'uncertainty', after('uncertainty', 4),
    after('uncertainty', 4), 'normal', 'covariance',
  ],
  '2023-uts1-q3': [
    'mean', 'mean', after('mean', 2), 'covariance', 'uncertainty',
    after('uncertainty', 5), after('uncertainty', 5), 'normal',
  ],
  '2023-uas-q2': [
    'sample', after('sample', 1), after('sample', 1), after('sample', 1),
    'sample', after('sample', 5), ['sample', 'systemError'],
  ],

  // M4: transient response, frequency response, and vibration sensing.
  '2025-uts1-q3': [
    'frequencySecond', 'sinus', ['secondODE', 'frequencySecond'], 'frequencySecond',
    ['frequencySecond', 'sinus'], after('frequencySecond', 4), ['bandwidth', 'frequencySecond'],
    after('frequencySecond', 7), after('sinus', 2),
  ],
  '2025-uas-q6': [
    'sensorBandwidth', ['sensorBandwidth', 'crossSensitivity'], 'piezoLowFrequency',
    'sensorBandwidth', ['sensorBandwidth', 'sinus'], 'sinus', 'crossSensitivity',
    ['sensorBandwidth', 'crossSensitivity'],
  ],
  '2024-uts1-q4': [
    'thermal', ['thermal', 'firstODE'], after('thermal', 1), 'systemError',
    'firstStep', ['firstStep', 'systemError'], after('firstStep', 5),
    note('firstStep', 'Setiap fase memakai respons orde satu. Suhu akhir pemanasan menjadi kondisi awal pendinginan, dan waktu dihitung ulang sejak perpindahan.', 'Each phase uses the first-order response. The final heating temperature becomes the initial cooling temperature, and elapsed time restarts at transfer.'),
    after('firstStep', 8), 'systemError', after('firstStep', 8),
  ],
  '2024-uas-q3': [
    'bandwidth', 'secondODE', 'frequencySecond', 'bandwidth',
    note('frequencySecond', 'Puncak amplitudo diperoleh dengan menurunkan penyebut kuadrat respons terhadap rasio frekuensi. Rumus puncak merupakan turunan dari respons pada halaman ini.', 'The amplitude peak follows by differentiating the squared response denominator with respect to frequency ratio. The peak formula is derived from this page\'s response.'),
    after('frequencySecond', 3), after('frequencySecond', 6), ['sinus', 'bandwidth'],
  ],
  '2023-uts1-q4': [
    ['line', 'firstODE'], 'line', 'firstStep', after('firstStep', 3),
    after('firstStep', 3), after('firstStep', 3), 'frequencyFirst', after('frequencyFirst', 7),
    'decibels', ['frequencyFirst', after('decibels', 9)], 'sinus', 'decibels',
  ],
  '2023-uts2-q4': [
    'doppler', 'doppler', after('doppler', 2), 'doppler', 'velocity',
    'velocity', after('velocity', 6), after('velocity', 6), after('velocity', 6), after('velocity', 6),
  ],
  '2023-uas-q3': [
    'line', 'firstODE', 'firstStep', 'line', 'firstStep',
    after('firstStep', 5), after('firstStep', 6), after('firstStep', 6),
  ],

  // M5: circuit relationships; the active filter is an explained example.
  '2025-uts1-q5': [
    'rc', 'rc', 'opamp', ['rc', 'opamp'], ['rc', 'opamp'], 'opamp',
    [note('rc', 'Turunan dari filter RC, lalu dikalikan gain penguat pada langkah 6. Frekuensi batas mengikuti respons orde satu.', 'Derived from the RC filter, then multiplied by the amplifier gain from step 6. The cutoff follows the first-order response.'), 'frequencyFirst'],
    note('opamp', 'Sumber mendukung contoh penguat ini. Skema praktikum yang tepat tidak tersedia dalam data soal; contoh tidak diklaim sebagai salinan rangkaian praktikum.', 'The source supports this amplifier example. The exact laboratory schematic is absent from the exam data; the example is not claimed to reproduce it.'),
  ],
  '2023-uts1-q5': [
    'line', 'bridge', 'ohm', after('ohm', 3), 'ohm', after('ohm', 5),
    'power', after('power', 7), after('power', 7), ['bridge', 'selfHeating'],
  ],

  // M6: the manometer expression retains both fluid densities.
  '2025-uts2-q1': [
    'flowConcept', 'continuity', 'continuity', 'bernoulli', 'flowRate',
    'coefficient', 'reynolds', 'massFlow', 'bernoulli', 'pressureLoss', ['continuity', 'reynolds'],
  ],
  '2025-uas-q5': [
    'coefficient', 'manometer', 'continuity', 'bernoulli', ['flowRate', 'manometer'],
    after('flowRate', 5), ['continuity', 'massFlow'], 'coefficient', 'reynolds',
    after('coefficient', 8), ['coefficient', 'reynolds'],
  ],
  '2024-uts2-q3': [
    'pitot', 'bernoulli', 'manometer', ['bernoulli', after('manometer', 3)],
    after('manometer', 4), 'profile', ['profile', 'reynolds'], ['profile', 'reynolds'], 'continuity',
  ],
  '2024-uas-q4': [
    'continuity', 'bernoulli', after('bernoulli', 2), 'contraction', after('contraction', 4),
    'flowRate', after('flowRate', 6), 'coefficient', 'massFlow',
    note('flowRate', 'Pemeriksaan memakai definisi penampang pada langkah 6. Mengganti luas acuan sambil mempertahankan koefisien yang sama menghasilkan model lain.', 'This check uses the section definition in step 6. Changing the reference area while retaining the same coefficient gives a different model.'),
  ],
  '2023-uts2-q1': [
    'flowConcept', 'manometer', 'continuity', 'bernoulli', 'flowRate', after('flowRate', 5),
    ['coefficient', 'reynolds'], note('coefficient', 'Interpolasi linear terhadap logaritma Reynolds merupakan pilihan hitung di antara kolom tabel soal. Halaman ini mendukung ketergantungan koefisien pada Reynolds, bukan aturan interpolasi atau angka tabel soal.', 'Linear interpolation in log Reynolds number is a computational choice between the exam table columns. This page supports Reynolds dependence, not that interpolation rule or the exam table values.'),
    after('flowRate', 5), ['flowChoice', 'magneticFlow'], ['massFlow', 'coriolis'],
  ],
  '2023-uas-q1': [
    'flowConcept', 'manometer', 'continuity', 'bernoulli', after('bernoulli', 4),
    'flowRate', after('flowRate', 6), 'continuity', 'pressureLoss',
    note('flowRate', 'Rasio tinggi manometer berasal dari kuadrat hubungan debit. Penurunan mempertahankan debit, fluida, dan geometri, lalu mengubah koefisien debit.', 'The manometer-height ratio follows by squaring the flow relation. The derivation holds flow, fluids, and geometry fixed while changing the discharge coefficient.'),
  ],

  // M7: thermocouple references, RTDs, and thermistor calibration.
  '2025-uts2-q2': [
    'thermocouple', 'line', 'nonlinearity', 'tcReference', after('tcReference', 4),
    'tcType', 'interpolation', ['tcReference', 'interpolation'], 'thermocouple',
  ],
  '2025-uts2-q5': [
    ['rtd', 'bridge'], 'rtd', 'bridge', 'ohm', after('ohm', 4), after('bridge', 3),
    note('ohm', 'Perubahan kecil keluaran berasal dari turunan pembagi tegangan pada langkah 4 dan 5. Titik seimbang mengikuti rangkaian soal.', 'The small output change follows by differentiating the voltage dividers in steps 4 and 5. The balance point follows the exam circuit.'),
  ],
  '2025-uas-q4': [
    'tcType', 'line', 'nonlinearity', 'tcReference', after('tcReference', 4),
    'interpolation', after('interpolation', 6), ['tcReference', 'interpolation'],
  ],
  '2024-uts1-q1': [
    'thermistor', 'thermistor', after('thermistor', 2), after('thermistor', 3),
    'thermistor', after('thermistor', 5), after('thermistor', 5),
  ],
  '2024-uts2-q1': [
    'temperatureChoice', 'thermistor', 'temperatureChoice', 'thermocouple',
    'tcReference', ['tcType', after('tcReference', 5)], 'interpolation', after('tcReference', 5),
  ],
  '2024-uas-q2': [
    ['rtd', 'bridge'], 'rtd', 'bridge', 'ohm', after('ohm', 4),
    after('bridge', 3), after('ohm', 4),
  ],
  '2023-uts2-q2': [
    'tcType', 'thermocouple', 'line', 'firstODE', after('firstODE', 4), 'line',
    'firstStep', 'firstStep', after('firstStep', 8), ['line', 'firstStep'],
  ],

  // M8: position, strain, and inertial measurement.
  '2025-uts2-q3': [
    'ultrasonic', 'ultrasonic', 'ultrasonic', after('ultrasonic', 3),
    after('ultrasonic', 3), after('ultrasonic', 5), 'ultrasonic',
  ],
  '2025-uts2-q4': [
    ['lvdt', 'incremental'], ['lvdt', 'resolver'], 'lvdt', ['lvdt', 'resolver'],
    ['absolute', 'incremental'], 'strain', ['strainBridge', 'strain'], 'ohm',
    ['strain', 'strainBridge'], ['strain', 'strainBridge'], 'incremental', ['lvdt', 'strain'],
  ],
  '2025-uas-q3': [
    ['absolute', 'incremental'], 'incremental', 'incremental', 'absolute',
    'absolute', 'resolution', ['resolver', 'potentiometer'], 'resolver', after('resolver', 8),
  ],
  '2024-uas-q6': [
    'lvdt', 'lvdt', 'lvdt', 'lvdt', 'incremental', 'incremental', 'absolute',
    note('absolute', 'Cakram pada sumber memberi kode posisi satu putaran. Pembahasan membedakan kode ini dari pencacahan jumlah putaran tambahan.', 'The source disc encodes position within one revolution. The solution distinguishes that code from additional turn counting.'),
  ],
  '2023-uts2-q3': [
    'absolute', 'incremental', 'capLevel', 'capacitance', 'capacitance',
    after('capacitance', 5), ['capacitance', 'capLevel'], 'capBridge', 'capBridge',
    'lvdt', 'lvdt', ['lvdt', 'potentiometer'],
  ],
  '2023-uas-q4': [
    'resolver', 'resolver', 'lvdt', 'lvdt', 'accelerometer',
    note('accelerometer', 'Neraca gaya berasal dari massa terisolasi pada soal. Berat dan gaya pegas statik saling hapus; gaya inersia memakai percepatan mutlak. Sumber mendukung susunan alat, bukan tanda koordinat soal.', 'The force balance is derived for the isolated exam mass. Weight cancels static spring force; inertia uses absolute acceleration. The source supports the device arrangement, not the exam coordinate signs.'),
    'inertialResponse', ['inertialResponse', 'lvdt'], ['secondODE', after('inertialResponse', 8)],
    after('inertialResponse', 8), after('inertialResponse', 10), after('inertialResponse', 10),
    ['inertialResponse', 'frequencySecond'],
  ],
};

function makeReference(reference: Reference, language: Language): FormulaSource {
  const use: Citation = typeof reference === 'string' ? { key: reference } : reference;
  const source = evidence[use.key];
  const prior = use.from === undefined ? '' : language === 'id'
    ? ` Langkah ini melanjutkan rumus atau hasil langkah ${use.from} dengan data soal.`
    : ` This step continues the formula or result from step ${use.from} using the exam data.`;
  return {
    label: source.label[language], url: source.url,
    ...('pages' in source ? { pages: source.pages?.slice() } : {}),
    note: (use.detail?.[language] ?? source.note[language]) + prior,
  };
}

function sourcesForStep(problemId: string, stepId: string, index: number, language: Language): FormulaSource[] {
  if (stepId !== `${problemId}-step-${index + 1}`) throw new Error(`Unexpected IPE step order: ${stepId}`);
  const plan = plans[problemId]?.[index];
  if (!plan) throw new Error(`Missing reviewed IPE formula sources: ${stepId}`);
  const selected = Array.isArray(plan) ? plan : [plan];
  for (const reference of selected) {
    if (typeof reference !== 'string' && reference.from !== undefined && reference.from >= index + 1) {
      throw new Error(`IPE reference must point to an earlier derivation: ${stepId}`);
    }
  }
  const merged = new Map<string, FormulaSource>();
  for (const reference of selected) {
    const source = makeReference(reference, language);
    const locator = `${source.url}:${source.pages?.join(',')}`;
    const previous = merged.get(locator);
    if (previous) previous.note = `${previous.note} ${source.note}`;
    else merged.set(locator, source);
  }
  return [...merged.values()];
}

export function applyFormulaSources(modules: CourseModule[]): CourseModule[] {
  return modules.map(module => ({
    ...module,
    items: module.items.map(item => {
      if (item.kind !== 'problem') return item;
      if (plans[item.id]?.length !== item.steps.length) throw new Error(`Incomplete IPE reference plan: ${item.id}`);
      return { ...item, steps: item.steps.map((step, index) => ({
        ...step, formulaSources: sourcesForStep(item.id, step.id, index, 'id'),
      })) };
    }),
  }));
}

export function applyFormulaSourceTranslations(translation: CourseTranslation): CourseTranslation {
  return {
    ...translation,
    modules: Object.fromEntries(Object.entries(translation.modules ?? {}).map(([moduleId, module]) => [moduleId, {
      ...module,
      items: Object.fromEntries(Object.entries(module.items ?? {}).map(([itemId, item]) => {
        if (!plans[itemId]) return [itemId, item];
        if (!('steps' in item) || !item.steps || item.steps.length !== plans[itemId].length) {
          throw new Error(`Incomplete English IPE steps for references: ${itemId}`);
        }
        return [itemId, { ...item, steps: item.steps.map((step, index) => ({
          ...step,
          formulaSources: sourcesForStep(itemId, step.id, index, 'en').map(({ label, note }) => ({ label, note })),
        })) }];
      })),
    }])),
  };
}
