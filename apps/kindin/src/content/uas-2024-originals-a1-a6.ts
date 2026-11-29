import type { ProblemItem } from '@tutor/core';

const R = String.raw;
type SourceQuestion = {
  original: string;
  originalLanguage: 'id';
  figures: NonNullable<ProblemItem['examFigures']>;
};

/** MS2105 UAS semester 1 2024/25 (13 January 2025), pages 1–2. */
export const uas2024OriginalsA1A6: Partial<Record<string, SourceQuestion>> = {
  '2024-uas-a1': {
    original: R`1\. Sebuah roda menggelinding sempurna dengan kecepatan titik B, $v_B$, adalah 10 m/s ke kanan. Berapakah kecepatan titik A pada roda tersebut?

*A wheel rolls without slip with the velocity of point B, $v_B$, being 10 m/s to the right. What is the velocity of point A on the wheel?*`,
    originalLanguage: 'id',
    figures: [{ src: '/exam-figures/kindin-uas-2024-a1.svg', page: 1, alt: "Roda melingkar menyentuh permukaan mendatar pada A; B ditunjukkan sebagai titik di pusat roda." }],
  },
  '2024-uas-a2': {
    original: R`2\. Perhatikan batang $AB$ di samping. Diketahui $\mathbf V_A=3\mathbf i+5\mathbf j$, $\mathbf V_B=4\mathbf i-3\mathbf j$, dan $\alpha=30^\circ$. Hitunglah kecepatan sudut batang $AB$ tersebut.

*Consider the link $AB$ on the side. It is known that $\mathbf V_A=3\mathbf i+5\mathbf j$, $\mathbf V_B=4\mathbf i-3\mathbf j$, and $\alpha=30^\circ$. Find the angular velocity of link $AB$.*`,
    originalLanguage: 'id',
    figures: [{ src: '/exam-figures/kindin-uas-2024-a2.svg', page: 1, alt: "Batang AB sepanjang 100 mm miring sebesar alfa di atas garis mendatar. A di kiri bawah dengan panah ke kanan atas; B di kanan atas dengan panah ke kanan bawah." }],
  },
  '2024-uas-a3': {
    original: R`3\. Suatu benda tegar berotasi murni dengan kecepatan sudut $\omega=10\,\mathrm{rad/s}$ [berlawanan arah jarum jam] dan percepatan sudut $\alpha=5\,\mathrm{rad/s^2}$ [searah jarum jam]. Hitunglah vektor percepatan yang dirasakan oleh titik A yang mempunyai vektor $\mathbf r_A=8\mathbf i+9\mathbf j$ dari titik O.

*A rigid body rotates purely with angular velocity $=10\,\mathrm{rad/s}$ [CCW] and angular acceleration $\alpha=5\,\mathrm{rad/s^2}$ [CW]. Calculate the acceleration vector of point A which has location $\mathbf r_A=8\mathbf i+9\mathbf j$ from point O.*`,
    originalLanguage: 'id',
    figures: [{ src: '/exam-figures/kindin-uas-2024-a3.svg', page: 1, alt: "Benda berporos di O; vektor posisi r_A dari O menuju titik A di kanan atas." }],
  },
  '2024-uas-a4': {
    original: R`4\. Tuliskan persamaan vektor percepatan relatif batang AB di bawah ini dalam $\mathbf a_A$, $\mathbf a_B$, $\boldsymbol\omega$, $\boldsymbol\alpha$, dan $\mathbf r_{BA}$.

*Write down the expression of relative acceleration vector of link AB in the $\mathbf a_A$, $\mathbf a_B$, $\boldsymbol\omega$, $\boldsymbol\alpha$, and $\mathbf r_{BA}$.*`,
    originalLanguage: 'id',
    figures: [{ src: '/exam-figures/kindin-uas-2024-a4.svg', page: 1, alt: "Benda dengan A di kanan atas dan B di kiri bawah, dihubungkan garis putus-putus r. Percepatan a_A mengarah ke kiri atas dan a_B ke kiri bawah." }],
  },
  '2024-uas-a5': {
    original: R`5\. Sebuat pelat ukuran 60 × 80 mm² dengan massa $m$ terdistribusi merata dan diberi engsel pada titik A. Jika diketahui kecepatan sudut pelat pada posisi tersebut adalah $\omega$, gambarlah Diagram Benda Bebas dan Diagram Kinetika pelat tersebut.

*A uniform 60 × 80 mm². rectangular plate of mass $m$ is pinned at A. Knowing the angular velocity of the plate at the instant shown is $\omega$, draw the FBD and KD.*`,
    originalLanguage: 'id',
    figures: [{ src: '/exam-figures/kindin-uas-2024-a5.svg', page: 2, alt: "Pelat persegi panjang selebar 60 mm dan setinggi 80 mm, berengsel pada pojok kiri bawah." }],
  },
  '2024-uas-a6': {
    original: R`6\. Turunkan persamaan momen dengan titik $P$ sebagai titik referensi berdasarkan Diagram Benda Bebas dan Diagram Kinetika di bawah ini.

*Derive the moment equations with point $P$ as the reference point based on the Free Body Diagram and Kinetic Diagram below.*`,
    originalLanguage: 'id',
    figures: [{ src: '/exam-figures/kindin-uas-2024-a6.svg', page: 2, alt: "Dua diagram batang mendatar. Diagram benda bebas menampilkan P_x ke kanan, P_y ke atas, momen M berlawanan arah jarum jam di P, dan W ke bawah pada G; PG berjarak L/2. Diagram kinetika menampilkan ma_y ke atas dan ma_x ke kanan di G dan kopel I alfa berlawanan arah jarum jam. Sumbu x ke kanan dan y ke atas." }],
  },
};
