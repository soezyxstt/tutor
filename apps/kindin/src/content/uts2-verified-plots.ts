import type { ProblemItem } from '@tutor/core';

export function verifiedUts2Plot(year: number, number: number, en: boolean): ProblemItem['visualizationPlot'] {
  if (year !== 2025) return undefined;
  if (number === 2) return {
    title: en ? 'Reaction and angular acceleration at release' : 'Reaksi dan percepatan sudut saat dilepas',
    explanation: en ? 'Move the probe to compare release angles. Both curves are dimensionless. The guide at A is horizontal, so its reaction is vertical. This plot shows the instant of release, not the motion of the rod.'
      : 'Geser penanda untuk membandingkan sudut awal. Kedua kurva tidak berdimensi. Rel di A mendatar, sehingga reaksinya vertikal. Grafik ini menunjukkan keadaan sesaat saat dilepas, bukan gerak batang.',
    xLabel: en ? 'Release angle θ (°)' : 'Sudut awal θ (°)',
    xDomain: [0, 90],
    curves: [
      { label: '$A_y/(mg)$', expression: '1/(1+3*sin(x*pi/180)^2)', color: 'primary' },
      { label: '$\\alpha L/g$', expression: '3*sin(x*pi/180)/(1+3*sin(x*pi/180)^2)', color: 'success' },
    ],
  };
  if (number === 3) return {
    title: en ? 'Closing speed versus spring stiffness' : 'Laju penutupan terhadap kekakuan pegas',
    explanation: en ? 'The speed reaches the 0.5 rad/s limit near 10.70 kN/m. Above about 10.81 kN/m the blue curve stops: the panel cannot reach horizontal, rather than closing at zero speed.'
      : 'Laju mencapai batas 0,5 rad/s di sekitar 10,70 kN/m. Di atas sekitar 10,81 kN/m kurva biru berhenti: panel tidak mencapai posisi mendatar, bukan menutup dengan laju nol.',
    xLabel: en ? 'Spring stiffness k (kN/m)' : 'Kekakuan pegas k (kN/m)',
    xDomain: [0, 13],
    curves: [
      { label: en ? 'Closure speed (rad/s)' : 'Laju penutupan (rad/s)', expression: 'sqrt((600-1000*x*(0.15*pi/2)^2)/24)', color: 'primary' },
      { label: en ? 'Exam limit (rad/s)' : 'Batas soal (rad/s)', expression: '0.5', color: 'success' },
    ],
  };
  if (number === 4) return {
    title: en ? 'Linked vertical motion of the two loads' : 'Gerak vertikal dua beban yang terhubung',
    explanation: en ? 'Positive displacement is upward. D descends and E rises from rest. The curves cover the first second of the ideal no-slip model, provided both loads are still free to move. Both come from the same angular acceleration, not two independent sliders.'
      : 'Perpindahan positif berarti ke atas. Dari diam, D turun dan E naik. Kurva mencakup detik pertama pada model ideal tanpa selip, selama kedua beban bebas bergerak. Keduanya berasal dari satu percepatan sudut, bukan dua slider bebas.',
    xLabel: en ? 'Time (s)' : 'Waktu (s)',
    xDomain: [0, 1],
    curves: [
      { label: en ? 'D, down (m)' : 'D, turun (m)', expression: '-0.5*0.20*(1.5/0.8375)*x^2', color: 'primary' },
      { label: en ? 'E, up (m)' : 'E, naik (m)', expression: '0.5*0.15*(1.5/0.8375)*x^2', color: 'success' },
    ],
  };
}
