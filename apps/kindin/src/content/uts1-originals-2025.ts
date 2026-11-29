import type { ProblemItem } from '@tutor/core';

const R = String.raw;

/** Source: MS2105 UTS 1, 16 October 2025, PDF pages 1 and 2. */
export const uts1Originals2025: Record<number, { original: string; figures: NonNullable<ProblemItem['examFigures']> }> = {
  1: {
    original: R`1\. Pertanyaan konsep:

a. [6%] Sebuah partikel bergerak sepanjang garis lurus dengan percepatan yang diberikan oleh $a(t)=6t-2\,\mathrm{m/s^2}$. Jika kecepatan dan posisi awalnya adalah $v(0)=3\,\mathrm{m/s}$ dan $x(0)=0$, tentukan posisi partikel pada saat $t=4\,\mathrm{s}$.

b. [6%] Sebuah partikel bergerak pada lintasan melingkar dengan jari-jari 2 m, di mana posisi sudutnya diberikan oleh $\theta(t)=\pi t^2\,\mathrm{rad}$. Tentukan:

   i. Kecepatan sudut dan percepatan sudut pada saat $t=1\,\mathrm{s}$.

   ii. Kecepatan linear dan percepatan linear pada waktu yang sama.

c. [8%] Sebuah batang $AB$ dengan panjang 2 m, seperti ditunjukkan pada gambar berikut, berputar terhadap titik $A$ dengan kecepatan sudut konstan 5 rad/s (berlawanan arah jarum jam). Jika kecepatan titik $A$ adalah $\mathbf{v}_A=2\hat{\imath}$, tentukan kecepatan dan percepatan titik $B$.

*Concept Questions:*

a. [6%] A particle moves along a straight line with an acceleration given by $a(t)=6t-2\,\mathrm{m/s^2}$. If the initial velocity and position are $v(0)=3\,\mathrm{m/s}$ and $x(0)=0$, determine the position of the particle at $t=4\,\mathrm{s}$.

b. [6%] A particle is moving along a circular path of radius 2 m such that its angular position is given by $\theta(t)=\pi t^2\,\mathrm{rad}$. Find:

   i. Angular velocity and angular acceleration at $t=1\,\mathrm{s}$.

   ii. Linear velocity and linear acceleration at the same time

c. [8%] A rod $AB$ of length 2 m, as shown in the following figure, rotates about point $A$ with a constant angular velocity of 5 rad/s [CCW]. If the velocity of $A$ is $\mathbf{v}_A=2\hat{\imath}$, determine the velocity and acceleration of point $B$.`,
    figures: [{
      src: '/exam-figures/kindin-uts1-2025-q1.svg',
      alt: "The rod AB is horizontal, with pin A at the left and pin B at the right.",
      page: 1,
    }],
  },
  2: {
    original: R`2\. [25%] Pada saat yang ditunjukkan, mobil $A$ bergerak dengan kecepatan 30 m/s dan percepatan 2 m/s² sepanjang jalan raya. Pada saat yang sama, mobil $B$ bergerak pada jalur persimpangan melengkung (*trumpet interchange*) dengan kecepatan 15 m/s, yang berkurang sebesar 0,8 m/s². Tentukan kecepatan relatif dan percepatan relatif mobil $B$ terhadap $A$ pada saat ini.

[25%] At the instant shown car $A$ is traveling with a velocity of 30 m/s and has an acceleration of 2 m/s² along the highway. At the same instant $B$ is traveling on the trumpet interchange curve with a speed of 15 m/s, which is decreasing at 0.8 m/s². Determine the relative velocity and relative acceleration of $B$ respect to $A$ at this instant.`,
    figures: [{
      src: '/exam-figures/kindin-uts1-2025-q2.svg',
      alt: "Car A moves right on the straight highway. Car B is on the rising ramp, tangent at 60 degrees and with a 250 m radius of curvature.",
      page: 1,
    }],
  },
  3: {
    original: R`[35%] Sebuah cakram dengan jari-jari 200 mm menggelinding tanpa slip pada permukaan yang ditunjukkan. Jarak antara titik $B$ dan $G$ pada cakram adalah 160 mm. Pada saat yang ditunjukkan, cakram memiliki kecepatan sudut sebesar 8 rad/s berlawanan arah jarum jam dan percepatan sudut sebesar 2 rad/s² searah jarum jam. Tentukan kecepatan dan percepatan titik $A$ pada cakram tersebut. Diasumsikan bahwa titik $B$ dan $G$ berada pada ketinggian vertikal yang sama pada cakram.

[35%] A disk of radius 200 mm rolls without slipping on the surface shown. The distance between points $B$ and $G$ on the disk is 160 mm. At the instant shown, the disk has an angular velocity of 8 rad/s counterclockwise and an angular acceleration of 2 rad/s² clockwise. Determine the velocity and acceleration of point $A$ on the disk. Assume that points $B$ and $G$ lie at the same vertical level on the disk.`,
    figures: [{
      src: '/exam-figures/kindin-uts1-2025-q3.svg',
      alt: "Point A is at the grounded end of the 800 mm link. Point B is at the upper end, horizontally in line with center G. The rolling disk radius is 200 mm.",
      page: 2,
    }],
  },
  4: {
    original: R`4\. [20%] Sebuah mekanisme untuk jendela ditunjukkan pada gambar di samping ini. Gambarkan diagram kinematik dari mekanisme tersebut. Kemudian, tentukan jumlah batang, jumlah sambungan, dan derajat kebebasan (*degree of freedom*) dari mekanisme tersebut.

[20%] A mechanism for a window is shown in the figure. Draw the kinematic diagram of the mechanism. Then, determine the number of links, the number of joints, and the degree of freedom of the mechanism.`,
    figures: [{
      src: '/exam-figures/kindin-uts1-2025-q4.svg',
      alt: "An enlarged window hinge at the left shows the frame attachment, window support and linked arms; the right shows its position on the open window.",
      page: 2,
    }],
  },
};
