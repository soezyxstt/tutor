import type { LessonItem, SimulationSpec, TextTranslation } from '@tutor/core';

const matrix: SimulationSpec = {
  id: 'alpd-matrix-map', type: 'alpd-math', title: 'Transformasi matriks dan luas', playback: false,
  caption: 'Contoh dua dimensi tanpa satuan. Kotak asal memiliki luas 1. Luas citranya adalah nilai mutlak determinan; determinan negatif membalik orientasi.',
  data: { model: 'matrix' },
  params: [
    { key: 'a', label: 'a (baris 1, kolom 1)', min: -2, max: 2, step: 0.1, defaultValue: 1 },
    { key: 'b', label: 'b (baris 1, kolom 2)', min: -2, max: 2, step: 0.1, defaultValue: 1 },
    { key: 'c', label: 'c (baris 2, kolom 1)', min: -2, max: 2, step: 0.1, defaultValue: 0 },
    { key: 'd', label: 'd (baris 2, kolom 2)', min: -2, max: 2, step: 0.1, defaultValue: 1 },
  ],
};

const quadratic: SimulationSpec = {
  id: 'alpd-quadratic-directions', type: 'alpd-math', title: 'Nilai bentuk kuadrat menurut arah', playback: false,
  caption: 'Contoh dua variabel tanpa satuan, dengan panjang vektor tetap 1. Nilai eigen pertama tetap 3. Saat nilai eigen kedua negatif, grafik memuat nilai positif dan negatif.',
  data: { model: 'quadratic' },
  params: [
    { key: 'lambda', label: 'Nilai eigen kedua', min: -3, max: 3, step: 0.1, defaultValue: 1 },
    { key: 'rotation', label: 'Sudut sumbu utama', unit: '°', min: 0, max: 90, step: 1, defaultValue: 30 },
    { key: 'angle', label: 'Arah vektor', unit: '°', min: 0, max: 180, step: 1, defaultValue: 60 },
  ],
};

const ode: SimulationSpec = {
  id: 'alpd-homogeneous-ode', type: 'alpd-math', title: 'Solusi homogen UAS 2025 No. 3', defaultPlaying: false,
  caption: 'Matriks dan kondisi awal mengikuti WF2102 UAS 2025 No. 3(c). Grafik hanya menampilkan solusi homogen. Epsilon 0 mengikuti soal; nilai lain memberi perubahan kecil pada kondisi awal. Laju tayang: 0,25 satuan t per detik.',
  data: { model: 'ode' },
  params: [
    { key: 'time', label: 'Waktu t', min: 0, max: 1, step: 0.01, defaultValue: 0 },
    { key: 'epsilon', label: 'Perubahan awal (epsilon)', min: -0.01, max: 0.01, step: 0.001, defaultValue: 0 },
  ],
};

const laplace: SimulationSpec = {
  id: 'alpd-laplace-source', type: 'alpd-math', title: 'Grafik sumber UAS MS2102 2023 No. 2(a)', playback: false,
  caption: 'Gambar ulang dari naskah: x(t) naik dari 5 ke 10 pada selang 0 sampai 5, lalu bernilai 0. Nilai tepat pada t = 5 tidak mengubah integral Laplace.',
  data: { model: 'laplace' }, params: [],
};

const visualsByItem: Record<string, SimulationSpec> = {
  'alpd-m1-material': matrix,
  'alpd-m3-material': { ...matrix, id: 'alpd-determinant-map' },
  'alpd-m6-material': quadratic,
  'alpd-m8-material': ode,
  'alpd-wf2102-uas25-q3': { ...ode, id: 'alpd-uas25-homogeneous' },
  'alpd-ms2102-uas23-q2': laplace,
};

export function attachVisual<T extends LessonItem>(item: T): T {
  const simulation = visualsByItem[item.id];
  return simulation ? { ...item, simulation } : item;
}

function translate(spec: SimulationSpec): TextTranslation<SimulationSpec> {
  if (spec.data?.model === 'matrix') return {
    title: 'Matrix transformation and area',
    caption: 'A dimensionless two-dimensional example. The original square has area 1. Its image has area equal to the absolute determinant; a negative determinant reverses orientation.',
    params: [
      { key: 'a', label: 'a (row 1, column 1)' }, { key: 'b', label: 'b (row 1, column 2)' },
      { key: 'c', label: 'c (row 2, column 1)' }, { key: 'd', label: 'd (row 2, column 2)' },
    ],
  };
  if (spec.data?.model === 'quadratic') return {
    title: 'Quadratic form values by direction',
    caption: 'A dimensionless two-variable example with a unit-length vector. The first eigenvalue stays at 3. A negative second eigenvalue produces both positive and negative values.',
    params: [{ key: 'lambda', label: 'Second eigenvalue' }, { key: 'rotation', label: 'Principal axis angle' }, { key: 'angle', label: 'Vector direction' }],
  };
  if (spec.data?.model === 'ode') return {
    title: 'Homogeneous solution, Final 2025 Q3',
    caption: 'The matrix and initial condition follow WF2102 Final 2025 Q3(c). The plot shows only the homogeneous solution. Epsilon 0 matches the exam; other values add a small initial perturbation. Playback rate: 0.25 units of t per second.',
    params: [{ key: 'time', label: 'Time t' }, { key: 'epsilon', label: 'Initial perturbation (epsilon)' }],
  };
  return {
    title: 'Source graph, MS2102 Final 2023 Q2(a)',
    caption: 'Redrawn from the paper: x(t) rises from 5 to 10 between 0 and 5, then becomes 0. The value at t = 5 does not change the Laplace integral.',
    params: [],
  };
}

export const visualTranslations = Object.fromEntries(Object.entries(visualsByItem).map(([id, spec]) => [id, translate(spec)]));
