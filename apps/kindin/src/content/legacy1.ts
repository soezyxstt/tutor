import type { ProblemItem } from '@tutor/core';

const sourceUrl = 'https://drive.google.com/file/d/1K-l56gxPCSJlsnQiek6G5xwtrdtc5RzQ/view';
const lectureUrl = 'https://drive.google.com/file/d/1u4yMRaRR9dfKwfEdiUt3RAmCvqcrWUtZ/view';
const R = String.raw;

const problem = (en: boolean): ProblemItem => {
  const t = (id: string, english: string) => en ? english : id;
  const topology = (pages: number[]) => ({
    label: '06_Mechanism-and-Kinematics',
    url: lectureUrl,
    pages,
    note: t('Definisi dan metode dari materi MS2105; geometri serta sambungan dibaca dari Gambar 1 soal MS2111.', 'Definitions and method from MS2105 notes; geometry and connections come from MS2111 Figure 1.'),
  });
  return {
    id: 'legacy-uts1-2023-1',
    kind: 'problem',
    slug: 'ms2111-uts1-2023-mobilitas',
    title: t('Platform angkat dan alat uji aus', 'Lift platform and wear tester'),
    source: 'MS2111 · UTS 1 2023 · No. 1',
    exam: { term: 'UTS 1 · MS2111', year: 2023, number: 1 },
    examFigures: [
      { src: '/exam-figures/ms2111-2023-uts1-q1a.svg', alt: 'Figure 1a. Lift platform: a left support link and a right triangular rocker connect the platform to the base; a telescoping actuator connects the rocker to a raised right side of the frame.', page: 1 },
      { src: '/exam-figures/ms2111-2023-uts1-q1b.svg', alt: 'Figure 1b. Wear testing apparatus: a lower eccentric crank drives a vertical slider. The shoe presses against the test specimen on the frame and is joined to the upper frame by a short pin-ended link.', page: 1 },
    ],
    sourceDetails: {
      url: sourceUrl,
      file: 'MS2111 Kinematics and Dynamics of Machinery · First Midterm Examination · 16 October 2023',
      pages: [1],
      original: '1. (20%) Draw a kinematic diagram for the tools/mechanisms shown in Figure 1. Determine the number of links, number of joints and determine the degrees of freedom of the mechanism.',
      originalStatus: 'verified',
      originalLanguage: 'en',
    },
    analysisFormat: 'mechanics',
    difficulty: 'menengah',
    estimatedMinutes: 16,
    tags: t('mekanisme|mobilitas|lintas kurikulum', 'mechanisms|mobility|legacy curriculum').split('|'),
    statement: t('Dua mekanisme pada naskah lama memakai sendi putar dan peluncur. Bagian (a) mengangkat platform melalui aktuator teleskopik. Bagian (b) menggerakkan alat uji aus melalui engkol dan batang peluncur tegak.', 'Two older exam mechanisms use pin joints and sliders. Part (a) lifts a platform with a telescoping actuator. Part (b) drives a wear tester with a crank and vertical slider.'),
    known: t('Kedua gambar memperlihatkan sambungan mekanis, bukan dimensi. Gunakan topologi dan titik tumpu, bukan panjang hasil pengukuran dari foto.', 'The drawings specify connections, not dimensions. Use the topology and support points rather than measuring lengths from the photograph.'),
    given: [
      t('Gambar 1a: platform, batang kiri, rocker segitiga dan aktuator yang terpasang ke rangka.', 'Figure 1a: platform, left link, triangular rocker, and a frame-mounted actuator.'),
      t('Gambar 1b: engkol, batang penghubung, peluncur vertikal, rumah sepatu uji, serta batang atas yang terpasang ke rangka.', 'Figure 1b: crank, connecting rod, vertical slider, wear-shoe carrier, and upper frame-mounted link.'),
    ],
    asked: t('Untuk tiap mekanisme, gambar diagram kinematik dan hitung jumlah batang, pasangan sambungan, serta derajat kebebasan.', 'For each mechanism, draw a kinematic diagram and count links, joint pairs, and degrees of freedom.'),
    assumptions: [
      t('Mekanisme bidang. Semua titik dudukan diam pada perangkat yang sama dihitung sebagai satu rangka. Tidak ada posisi singular yang dipaksakan.', 'Treat both mechanisms as planar. All fixed supports on one device belong to one ground link. No singular configuration is imposed.'),
      t('Aktuator teleskopik tidak dikunci. Pada alat uji aus, spesimen memberi beban kontak pada sepatu uji, tetapi bukan sendi kaku tambahan dalam mekanisme penggeraknya.', 'The telescoping actuator is not locked. In the wear tester, the specimen can load the shoe, but it is not an extra rigid joint in the drive mechanism.'),
    ],
    simulation: {
      id: 'legacy-uts1-2023-1-figures', type: 'kindin-legacy1-fbd',
      title: t('Skema kinematik dan diagram benda bebas', 'Kinematic schematics and free-body diagrams'),
      caption: t('Skema digambar ulang dari Gambar 1a–b, tidak berskala. Di diagram benda bebas, arah panah reaksi merupakan pilihan tanda, bukan nilai hasil hitung.', 'Schematics are redrawn from Figures 1a–b and are not to scale. Free-body arrows are sign conventions, not calculated reaction values.'),
      playback: false,
      params: [],
    },
    steps: [
      {
        id: 's1', title: t('(a) Kenali enam batang platform', '(a) Identify the six lift links'),
        content: t(
          'Mulai dari rangka 1. Pelat penopang di atas adalah batang 2, batang ramping di kiri adalah 3, dan rocker segitiga adalah 4. Rocker tetap satu benda walaupun mempunyai tiga pin. Batang piston 5 dapat bergeser terhadap rumah silinder 6, sehingga keduanya harus dihitung terpisah.',
          'Start with ground 1. The upper platform is link 2, the left side link is 3, and the triangular rocker is 4. The rocker is one rigid body even though it has three pins. Piston rod 5 slides inside cylinder housing 6, so count them as separate links.',
        ),
        formulaSources: [topology([5, 6, 9, 10])],
      },
      {
        id: 's2', title: t('(a) Telusuri enam pin dan satu peluncur', '(a) Trace six pins and one slider'),
        content: t(
          R`Ikuti rangkaian utama: $(1,3)$, $(3,2)$, $(2,4)$, dan $(4,1)$ adalah pasangan putar. Aktuator menambah dua pin, $(4,5)$ di ujung batang piston dan $(6,1)$ di dudukan silinder. Sambungan $(5,6)$ adalah pasangan geser. Ini memberi $L=6$, $J_R=6$, dan $J_P=1$.`,
          R`Trace the main loop: $(1,3)$, $(3,2)$, $(2,4)$, and $(4,1)$ are revolute pairs. The actuator adds pins $(4,5)$ at the rod end and $(6,1)$ at the cylinder mount. Pair $(5,6)$ is prismatic. This gives $L=6$, $J_R=6$, and $J_P=1$.`,
        ),
        checkpoint: {
          prompt: t('Jika rumah silinder ikut berputar pada dudukannya, apakah rumah silinder menjadi bagian rangka?', 'If the cylinder housing turns at its mount, does it belong to ground?'),
          options: [
            { id: 'separate', label: t('Tidak; gerak relatif berarti batang terpisah.', 'No; relative movement makes it a separate link.') },
            { id: 'same', label: t('Ya; setiap komponen yang menyentuh rangka menjadi bagian rangka.', 'Yes; any link touching ground is part of it.') },
          ],
          correctOptionId: 'separate',
        },
        formulaSources: [topology([7, 8, 9])],
      },
      {
        id: 's3', title: t('(b) Pisahkan sepatu uji dari rangka', '(b) Separate the wear shoe from ground'),
        content: t(
          R`Rangka 1 mencakup poros engkol, pemandu peluncur, dan pin atas. Nomori engkol 2, batang penghubung bawah 3, peluncur 4, pembawa sepatu uji 5, dan batang atas 6. Pasangan putarnya adalah $(1,2)$, $(2,3)$, $(3,4)$, $(4,5)$, $(5,6)$, dan $(6,1)$. Pasangan $(4,1)$ geser vertikal. Hubungan sepatu–spesimen adalah kontak pengujian; model gerak penggerak tidak mengikat sepatu sebagai sendi kedua ke rangka.`,
          R`Ground 1 includes the crank bearing, slider guide, and upper fixed pin. Number the crank 2, lower connecting rod 3, slider 4, shoe carrier 5, and upper link 6. Revolute pairs are $(1,2)$, $(2,3)$, $(3,4)$, $(4,5)$, $(5,6)$, and $(6,1)$. Pair $(4,1)$ slides vertically. Shoe–specimen contact is the test interaction; the drive model does not lock the shoe to ground with an extra joint.`,
        ),
        formulaSources: [topology([7, 8, 9])],
      },
      {
        id: 's4', title: t('Hitung dan cek derajat kebebasan', 'Compute and verify the degrees of freedom'),
        content: t(
          R`Kedua sistem memiliki enam batang termasuk rangka, dengan tujuh pasangan bawah: enam putar dan satu geser. Tidak ada pasangan atas pada model penggerak yang dipilih.

$$
M=3(L-1)-2(J_R+J_P)-J_H=3(6-1)-2(6+1)-0=1.
$$

Cek fisiknya: panjang aktuator dapat menjadi masukan tunggal platform; sudut engkol dapat menjadi masukan tunggal alat uji aus. Menambah satu kendala kontak kaku yang independen pada alat uji aus akan menurunkan hitungan menjadi nol, sehingga model geraknya berbeda dari model penggerak bebas di atas.`,
          R`Both systems have six links including ground and seven lower pairs: six revolute and one prismatic. The chosen drive model has no higher pairs.

$$
M=3(L-1)-2(J_R+J_P)-J_H=3(6-1)-2(6+1)-0=1.
$$

Check the physical meaning: actuator length can be the lift's one input, and crank angle can be the wear tester's one input. Adding an independent hard-contact constraint to the wear tester would reduce this count to zero, a different model from the free drive linkage above.`,
        ),
        formulaSources: [topology([23])],
      },
    ],
    finalAnswer: t('Untuk masing-masing gambar: 6 batang termasuk rangka, 7 pasangan sambungan (6 putar dan 1 geser), dan 1 derajat kebebasan pada model penggerak bidang.', 'For each mechanism: 6 links including ground, 7 joint pairs (6 revolute and 1 prismatic), and 1 degree of freedom in the planar drive model.'),
    takeaway: t('Hitung benda tegar yang bergerak relatif, bukan jumlah bentuk pada gambar. Batang dengan tiga pin masih satu batang, sedangkan dua bagian aktuator yang saling bergeser adalah dua batang.', 'Count rigid bodies that can move relative to each other, not the shapes on the page. A link with three pins is still one link; the two sliding parts of an actuator are two links.'),
    sourceNotes: [t('Latihan tambahan dari MS2111, bukan soal resmi MS2105. Dipilih karena menguji diagram kinematik dan mobilitas seperti UTS 1 MS2105 2025 nomor 4.', 'Supplemental MS2111 practice, not an official MS2105 paper. Selected for the same kinematic diagram and mobility skills as MS2105 First Midterm 2025 question 4.')],
  };
};

export const legacy1Id: ProblemItem[] = [problem(false)];
export const legacy1En: ProblemItem[] = [problem(true)];
