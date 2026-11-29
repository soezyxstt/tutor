import type { FormulaSource, LessonTranslation, MockExam, MockExamTranslation } from '@tutor/core';
import { radiationChoiceSeeds } from './mock-up4-choice-radiation';
import { massChoiceSeeds } from './mock-up4-choice-mass';
import { buildUasChoice, sourceText } from './mock-up4-choice-shared';
import { materialFiles } from './source-files';

const tex = String.raw;

const formulaSheet = (en: boolean) => en ? tex`## Surface radiation

Use absolute temperature in kelvin. $\sigma=5.67\times10^{-8}\,\mathrm{W/(m^2K^4)}$.

$$E_b=\sigma T^4,\qquad \lambda_{\max}T=2898\,\mu\mathrm{m\,K}.$$

For a blackbody, the fraction emitted between two wavelengths is $F_{0\to\lambda_2}-F_{0\to\lambda_1}$. A gray surface has the same band fraction at the same temperature.

$$\alpha+\rho+\tau=1,\qquad E=\varepsilon\sigma T_s^4.$$

For an opaque surface, $J=E+\rho G$ and $q''=J-G$. Here $E$ is emission, $G$ irradiation, and $J$ all radiation leaving that surface.

## Radiation exchange

$$A_iF_{ij}=A_jF_{ji},\qquad\sum_jF_{ij}=1.$$

For diffuse, gray, opaque surfaces with uniform radiosity and a nonparticipating medium:

$$G_i=\sum_jF_{ij}J_j,\qquad J_i=\varepsilon_i\sigma T_i^4+(1-\varepsilon_i)G_i.$$
$$q_i=A_i(J_i-G_i).$$

For a two-surface enclosure:

$$q_{12}=\frac{\sigma(T_1^4-T_2^4)}{(1-\varepsilon_1)/(A_1\varepsilon_1)+1/(A_1F_{12})+(1-\varepsilon_2)/(A_2\varepsilon_2)}.$$

## Composition and mass flux

Use one consistent molar basis. $C_A$ denotes molar concentration, $M_A$ molar mass, and $\rho_A=M_AC_A$ mass density of species A.

$$x_A=\frac{C_A}{C},\qquad w_A=\frac{\rho_A}{\rho},\qquad C=\sum_iC_i,\quad\rho=\sum_i\rho_i.$$

In a binary mixture, $J_A$ denotes diffusive molar flux relative to the molar-average motion. The slides and some questions write the same quantity as $J_A^*$.

$$J_A=-CD_{AB}\frac{dx_A}{dx},\qquad N_A=J_A+x_A(N_A+N_B).$$

If total concentration is constant and bulk molar motion is absent, $N_A=-D_{AB}\,dC_A/dx$. Some source sheets write a double prime on flux; flux is always per unit area.

## Diffusion models

For one-dimensional diffusion with constant diffusivity and no bulk motion:

$$\frac{\partial C_A}{\partial t}=D_{AB}\frac{\partial^2 C_A}{\partial x^2}+\dot r_A.$$

The source term $\dot r_A$ is positive for production. For a semi-infinite solid with uniform initial content, constant surface content, constant diffusivity and no internal reaction:

$$\frac{w-w_i}{w_s-w_i}=\operatorname{erfc}\!\left(\frac{x}{2\sqrt{D_{AB}t}}\right).$$

For a dilute, steady gas film feeding a first-order surface reaction:

$$k_m=\frac{D_{AB}}{\delta},\qquad N_A=k_m(C_{A,b}-C_{A,s})=k_sC_{A,s}.$$

Check the conditions in each question before choosing a relation. This sheet contains reference formulas, not worked answers.` : tex`## Radiasi permukaan

Gunakan suhu mutlak dalam kelvin. $\sigma=5.67\times10^{-8}\,\mathrm{W/(m^2K^4)}$.

$$E_b=\sigma T^4,\qquad \lambda_{\max}T=2898\,\mu\mathrm{m\,K}.$$

Untuk benda hitam, fraksi pancaran antara dua panjang gelombang adalah $F_{0\to\lambda_2}-F_{0\to\lambda_1}$. Permukaan abu-abu memiliki fraksi pita yang sama pada suhu yang sama.

$$\alpha+\rho+\tau=1,\qquad E=\varepsilon\sigma T_s^4.$$

Untuk permukaan opak, $J=E+\rho G$ dan $q''=J-G$. Besaran $E$ menyatakan pancaran, $G$ iradiasi masuk, dan $J$ seluruh radiasi yang meninggalkan permukaan.

## Pertukaran radiasi

$$A_iF_{ij}=A_jF_{ji},\qquad\sum_jF_{ij}=1.$$

Untuk permukaan difus, abu-abu, dan opak dengan radiositas seragam serta medium yang tidak ikut menyerap atau memancarkan radiasi:

$$G_i=\sum_jF_{ij}J_j,\qquad J_i=\varepsilon_i\sigma T_i^4+(1-\varepsilon_i)G_i.$$
$$q_i=A_i(J_i-G_i).$$

Untuk ruang dengan dua permukaan:

$$q_{12}=\frac{\sigma(T_1^4-T_2^4)}{(1-\varepsilon_1)/(A_1\varepsilon_1)+1/(A_1F_{12})+(1-\varepsilon_2)/(A_2\varepsilon_2)}.$$

## Komposisi dan fluks massa

Gunakan basis mol yang konsisten. Besaran $C_A$ menyatakan konsentrasi molar, $M_A$ massa molar, dan $\rho_A=M_AC_A$ massa jenis spesies A.

$$x_A=\frac{C_A}{C},\qquad w_A=\frac{\rho_A}{\rho},\qquad C=\sum_iC_i,\quad\rho=\sum_i\rho_i.$$

Dalam campuran biner, $J_A$ menyatakan fluks molar difusi relatif terhadap gerak rata-rata molar. Slide dan beberapa soal menulis besaran yang sama sebagai $J_A^*$.

$$J_A=-CD_{AB}\frac{dx_A}{dx},\qquad N_A=J_A+x_A(N_A+N_B).$$

Jika konsentrasi total tetap dan tidak ada gerak molar curah, $N_A=-D_{AB}\,dC_A/dx$. Beberapa lembar sumber memakai tanda dua aksen pada fluks; fluks selalu menyatakan laju per luas.

## Model difusi

Untuk difusi satu dimensi dengan difusivitas tetap dan tanpa gerak curah:

$$\frac{\partial C_A}{\partial t}=D_{AB}\frac{\partial^2 C_A}{\partial x^2}+\dot r_A.$$

Suku $\dot r_A$ bernilai positif untuk pembentukan spesies. Pada padatan semi-tak hingga dengan kadar awal seragam, kadar permukaan tetap, difusivitas tetap, dan tanpa reaksi di dalam:

$$\frac{w-w_i}{w_s-w_i}=\operatorname{erfc}\!\left(\frac{x}{2\sqrt{D_{AB}t}}\right).$$

Untuk film gas encer yang memasok reaksi permukaan orde satu pada keadaan tunak:

$$k_m=\frac{D_{AB}}{\delta},\qquad N_A=k_m(C_{A,b}-C_{A,s})=k_sC_{A,s}.$$

Periksa syarat pada tiap soal sebelum memilih hubungan. Lembar ini memuat rumus acuan, bukan hasil pembahasan.`;

const packSources = (en: boolean): FormulaSource[] => [
  { label: 'UP1_Perpan_PG_2024.pdf', url: 'https://drive.google.com/file/d/1aber6SW5ThoW0OEh6Gfs5hYekLHMohFt/view', pages: [1, 2, 3, 4, 5, 6, 9, 11], note: en ? 'Pattern reference: 38 questions, 50-minute label, concept/model decisions, short calculations and multiple-statement checks. Content below is new UAS practice.' : 'Acuan pola: 38 soal, label 50 menit, pilihan konsep/model, hitungan singkat, dan penilaian beberapa pernyataan. Isi paket ini merupakan latihan UAS baru.' },
  { label: 'UP2_Perpan_PG_2024.pdf', url: 'https://drive.google.com/file/d/1X2PoXKAw32RVOwfensjwveDN-F4JeSog/view', pages: [1, 2, 4, 6, 8, 10], note: en ? 'Pattern reference: 42 questions and a printed 50-minute duration. The conflicting printed clock interval is not used to set practice time.' : 'Acuan pola: 42 soal dan durasi tercetak 50 menit. Rentang jam yang bertentangan pada naskah tidak menjadi dasar durasi latihan.' },
  { label: 'UP 2 MC MS3103 Sem 1 20252026.pdf', url: 'https://drive.google.com/file/d/1tqpVGhG5L6UPTM0_nZYwpb4-dt8cMTYr/view', pages: [1, 2, 4, 11, 12], note: en ? 'Pattern reference: 40 questions. Student marks are not official keys; each new question has one unambiguous best answer.' : 'Acuan pola: 40 soal. Skor peserta bukan kunci resmi; setiap soal baru memiliki satu jawaban yang sah.' },
  ...([14, 15, 16] as const).map((module) => ({ label: materialFiles[module].title, url: materialFiles[module].url, note: en ? 'UAS content and formula source; individual questions cite the relevant PDF pages.' : 'Sumber isi dan rumus UAS; tiap soal merujuk halaman PDF yang sesuai.' })),
];

export const up4ChoiceSeeds = [...radiationChoiceSeeds, ...massChoiceSeeds].sort((a, b) => a.number - b.number);
const built = up4ChoiceSeeds.map(buildUasChoice);

export const up4ChoiceExam: MockExam = {
  id: 'up4-mc', title: 'UP-4 / UAS · Pilihan ganda', term: 'UP-4', aliases: ['UAS'], revision: 1,
  durationMinutes: 50,
  description: '40 soal radiasi dan perpindahan massa. Pola penalaran dan bobot mengacu pada pilihan ganda UP-1 dan UP-2.',
  instructions: [
    'Kerjakan 40 soal dalam 50 menit. Durasi latihan mengikuti label pada PG UP-1 dan UP-2 2024, bukan durasi resmi PG UAS.',
    'Pilih satu jawaban per soal. Pada soal dengan beberapa pernyataan, pilih kombinasi yang tepat.',
    'Bobot tercantum pada tiap soal: 23 soal bernilai 2, 14 soal bernilai 3, dan 3 soal bernilai 4. Total 100 poin; jawaban salah atau kosong bernilai nol.',
    'Siapkan kertas dan kalkulator. Lembar rumus tetap tersedia selama sesi.',
    'Pilih latihan berwaktu atau baca pembahasan tanpa menjawab. Dalam mode latihan, kunci dan pembahasan terbuka setelah sesi selesai. Pembahasan lengkap memakai KNOWN, FIND, SCHEMATIC, GIVEN DATA, ENGINEERING MODELS, dan ANALYSIS.',
    'Soal ini merupakan latihan baru, bukan naskah resmi atau prediksi ujian. Bentuk kombinasi mengadaptasi soal sumber yang mengizinkan beberapa jawaban benar.',
  ],
  formulaSheet: formulaSheet(false), sources: packSources(false), questions: built.map((item) => item.question),
};

export const up4ChoiceTranslation: MockExamTranslation = {
  title: 'UP-4 / UAS · Multiple choice', term: 'UP-4', aliases: ['UAS'],
  description: '40 radiation and mass-transfer questions. Reasoning patterns and weights draw on UP-1 and UP-2 multiple-choice papers.',
  instructions: [
    'Complete 40 questions in 50 minutes. Practice time follows the labels on the 2024 UP-1 and UP-2 MC papers, not an official UAS MC duration.',
    'Choose one answer per question. For questions with several statements, select the correct combination.',
    'Each question shows its weight: 23 questions worth 2, 14 worth 3, and 3 worth 4. Total: 100 points. Incorrect or blank answers earn zero.',
    'Have paper and a calculator ready. The formula sheet stays available during the attempt.',
    'Choose timed practice or read solutions without answering. In practice mode, keys and solutions open after the session ends. Full solutions follow KNOWN, FIND, SCHEMATIC, GIVEN DATA, ENGINEERING MODELS, and ANALYSIS.',
    'This pack contains new practice questions, not an official paper or an exam prediction. Combination options adapt source questions that allow several correct answers.',
  ],
  formulaSheet: formulaSheet(true), sources: packSources(true).map(sourceText), questions: built.map((item) => item.questionTranslation),
};

export const up4ChoiceSolutions = built.map((item) => item.solution);
export const up4ChoiceSolutionTranslations: Record<string, LessonTranslation> = Object.fromEntries(
  built.map((item) => [item.solution.id, item.solutionTranslation]),
);
