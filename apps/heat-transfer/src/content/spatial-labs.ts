import type { LessonTranslation, MaterialItem, ProblemItem, SimulationSpec } from '@tutor/core';

const sphereId = 'ht-2025-e1-q1';
const wireId = 'ht-2024-e1-q1';
const brickId = 'ht-2025-e2-q1';

function spatialSpecs(en = false): Record<string, SimulationSpec> {
  const t = (id: string, english: string) => en ? english : id;
  const probe = { key: 'probe', label: t('Posisi probe pada garis profil', 'Probe position along the profile'), unit: '%', min: 0, max: 100, step: 1, defaultValue: 40 };
  return {
    [sphereId]: {
      id: 'ht-spatial-sphere-exam', type: 'heat-transfer-spatial', playback: false,
      title: t('3D: suhu di dalam bola berpembangkit kalor', '3D: temperature inside a heat-generating sphere'),
      caption: t(
        'Soal UP-1 2025 bersifat simbolik. Radius 50 mm, suhu permukaan 20 °C, dan angka pada kontrol adalah contoh untuk menguji rumus, bukan data ujian. Model tunak radial, pembangkitan seragam, dan sifat tetap. Potongan membuka suhu interior; skala warna tetap 20 sampai 45 °C. Materi 03 dan pembahasan soal menjadi rujukan.',
        'The UP-1 2025 question is symbolic. The 50 mm radius, 20 °C surface, and control values are exploration examples, not exam data. Steady radial conduction, uniform generation, and constant properties. The cutaway exposes the interior; the color scale stays at 20 to 45 °C. See Lecture 03 and the worked solution.'),
      params: [
        { key: 'generation', label: t('Pembangkitan per volume', 'Volumetric heat generation'), unit: 'W/m³', min: 0, max: 300000, step: 10000, defaultValue: 100000 },
        { key: 'conductivity', label: t('Konduktivitas', 'Conductivity'), unit: 'W/(m·K)', min: 5, max: 30, step: 1, defaultValue: 10 },
        probe,
      ],
      data: { model: 'sphere', radius: 0.05, surfaceTemperature: 20, synthetic: 1 },
    },
    [wireId]: {
      id: 'ht-spatial-wire-exam', type: 'heat-transfer-spatial', playback: false,
      title: t('3D: kawat berlapis dan radius kritis', '3D: insulated wire and critical radius'),
      caption: t(
        'Data awal mengikuti UP-1 2024: radius kawat 1 mm, plastik 1 mm, daya tetap 80 W sepanjang 11 m. Model tunak radial tanpa radiasi dan hambatan kontak. Rasio radius mengikuti data; panjang dipadatkan dan tampilan menyesuaikan diameter agar potongan terbaca. Logam netral karena konduktivitasnya tidak tersedia. Suhu plastik, grafik, dan probe memakai satu solusi logaritmik. Materi 04.',
        'Initial data follow UP-1 2024: 1 mm wire radius, 1 mm insulation, and fixed 80 W over 11 m. Steady radial conduction without radiation or contact resistance. Radial proportions follow the data; axial length is compressed and the view fits the diameter. The metal is neutral because its conductivity is missing. The insulation field, graph, and probe share the same logarithmic solution. Lecture 04.'),
      params: [
        { key: 'thickness', label: t('Tebal radial plastik', 'Radial insulation thickness'), unit: 'mm', min: 0.25, max: 8, step: 0.25, defaultValue: 1 },
        probe,
      ],
      data: { model: 'wire', innerRadius: 0.001, length: 11, power: 80, conductivity: 0.15, convection: 24, ambient: 30 },
    },
    [brickId]: {
      id: 'ht-spatial-brick-exam', type: 'heat-transfer-spatial', playback: true, defaultPlaying: false,
      title: t('3D: pemanasan bata dari enam muka', '3D: brick heating through six faces'),
      caption: t(
        'Data awal mengikuti UP-2 2025: bata 6 × 10 × 20 cm, mula-mula 30 °C, fluida 1200 °C, pada 1800 s. Sumbu berawal di pusat O; A adalah sudut benda. Model mengalikan deret konduksi tiga arah (80 suku per arah), dengan konveksi pada enam muka, sifat tetap, tanpa radiasi. Grafik mengikuti garis pusat ke muka x; warna menghitung suhu di seluruh ruang. Perubahan koefisien konveksi memilih respons dengan koefisien tetap pada waktu yang sama. 1 detik putar = 60 detik fisik. Materi 07.',
        'Initial data follow UP-2 2025: a 6 × 10 × 20 cm brick, initially 30 °C, in a 1200 °C fluid, at 1800 s. Axes start at center O; A is a corner. The model multiplies three conduction series (80 terms per axis), with convection on all six faces, constant properties, and no radiation. The graph follows the center-to-x-face line; the color field evaluates the full spatial solution. Changing the convection coefficient selects a constant-coefficient response at the same elapsed time. 1 playback second = 60 physical seconds. Lecture 07.'),
      params: [
        { key: 'convection', label: t('Koefisien konveksi enam muka', 'Convection coefficient on six faces'), unit: 'W/(m²·K)', min: 40, max: 160, step: 5, defaultValue: 80 },
        { key: 'time', label: t('Waktu fisik', 'Physical time'), unit: 's', min: 0, max: 3600, step: 1, defaultValue: 1800 },
        probe,
      ],
      data: { model: 'brick', dimensions: [0.06, 0.1, 0.2], initial: 30, ambient: 1200, conductivity: 1.9, density: 2400, heatCapacity: 1130, terms: 80 },
    },
  };
}

const materialMapping: Record<string, string> = {
  'ht-m02-material': sphereId, 'ht-m04-material': wireId, 'ht-m07-material': brickId,
};

function materialSpec(id: string, en: boolean): SimulationSpec {
  const specification = spatialSpecs(en)[materialMapping[id]];
  return { ...specification, id: specification.id.replace('-exam', '-material') };
}

function materialAddition(id: string, en: boolean) {
  if (id === 'ht-m02-material') return en
    ? '\n\n### Inspect the interior in 3D\n\nThe cut faces of a heat-generating sphere show why the center is hottest even at steady state. The field, profile, and probe all use $T(r)=T_s+\\dot q_v(R^2-r^2)/(6k)$; the radial heat flux is $q^{\\prime\\prime}(r)=\\dot q_vr/3$. Numeric controls are examples for the symbolic UP-1 2025 question. See [Lecture 03](https://drive.google.com/file/d/1x9U7vk7bppXVYTHDQwgng8oFso4-jcFk/view) and its worked solution in the steady-conduction chapter.'
    : '\n\n### Periksa bagian dalam melalui 3D\n\nBidang potong bola berpembangkit kalor menunjukkan mengapa pusat paling panas meski keadaan sudah tunak. Warna, profil, dan probe memakai $T(r)=T_s+\\dot q_v(R^2-r^2)/(6k)$; fluks radialnya $q^{\\prime\\prime}(r)=\\dot q_vr/3$. Angka kontrol adalah contoh untuk soal simbolik UP-1 2025. Lihat [Materi 03](https://drive.google.com/file/d/1x9U7vk7bppXVYTHDQwgng8oFso4-jcFk/view) dan pembahasannya pada bab konduksi tunak.';
  if (id === 'ht-m04-material') return en
    ? '\n\n### Compare insulation below and above the critical radius\n\nThe 3D model uses the UP-1 2024 wire data. Hold electrical power at 80 W and change insulation thickness. The minimum interface temperature occurs at $r_o=k_p/h=6.25\\,\\mathrm{mm}$, meaning 5.25 mm of insulation around a 1 mm wire radius. Neutral metal means its temperature is unknown: the exam omits the wire conductivity. The cutaway and plot evaluate only the insulation. See [Lecture 04](https://drive.google.com/file/d/16d3073PhC1jmYB1yg-hmPnDdY7aWtiyP/view).'
    : '\n\n### Bandingkan insulasi di bawah dan di atas radius kritis\n\nModel 3D memakai data kawat UP-1 2024. Pertahankan daya listrik 80 W, lalu ubah tebal plastik. Suhu antarmuka terendah terjadi saat $r_o=k_p/h=6.25\\,\\mathrm{mm}$, yakni plastik setebal 5.25 mm di luar radius kawat 1 mm. Warna logam netral berarti suhunya belum diketahui: soal tidak memberi konduktivitas kawat. Potongan dan grafik hanya menghitung suhu plastik. Lihat [Materi 04](https://drive.google.com/file/d/16d3073PhC1jmYB1yg-hmPnDdY7aWtiyP/view).';
  return en
    ? '\n\n### Compare the brick center and corner\n\nThe 3D field uses the UP-2 2025 brick and the converged series in its worked solution. At 1800 s and the original convection coefficient, the center is about 956.57 °C and the corner about 1177.54 °C. The graph traces the center to one face; its endpoint is not a corner. The cutaway reveals the interior with proportional dimensions. The full series avoids applying a one-term approximation to the long direction where $Fo_z=0.1261<0.2$. At zero time, every point is at the initial 30 °C. Radiation and changes in material properties remain outside this model. See [Lecture 07](https://drive.google.com/file/d/16agiIpAdZsT3_bb4DBVFbcUzCi4Fc4uw/view).'
    : '\n\n### Bandingkan pusat dan sudut bata\n\nMedan 3D memakai bata UP-2 2025 dan deret konvergen pada pembahasannya. Pada 1800 s dan koefisien konveksi asli, suhu pusat sekitar 956.57 °C dan sudut sekitar 1177.54 °C. Grafik menelusuri pusat ke satu muka; ujungnya bukan sudut. Potongan membuka suhu interior dengan ukuran yang tetap proporsional. Deret lengkap menghindari pendekatan satu suku pada arah panjang, yang memiliki $Fo_z=0.1261<0.2$. Saat waktu nol, semua titik berada pada suhu awal 30 °C. Model tetap mengabaikan radiasi dan perubahan sifat bahan. Lihat [Materi 07](https://drive.google.com/file/d/16agiIpAdZsT3_bb4DBVFbcUzCi4Fc4uw/view).';
}

function translationFor(spec: SimulationSpec) {
  return { title: spec.title, caption: spec.caption, params: spec.params.map(({ key, label }) => ({ key, label })) };
}

export function withSpatialMaterials(materials: MaterialItem[]): MaterialItem[] {
  return materials.map(material => materialMapping[material.id]
    ? { ...material, body: material.body + materialAddition(material.id, false), simulation: materialSpec(material.id, false) }
    : material);
}

export function withSpatialMaterialTranslations(translations: Record<string, LessonTranslation>): Record<string, LessonTranslation> {
  const result = { ...translations };
  for (const id of Object.keys(materialMapping)) {
    const previous = result[id] as { body?: string };
    result[id] = { ...result[id], body: (previous?.body ?? '') + materialAddition(id, true), simulation: translationFor(materialSpec(id, true)) };
  }
  return result;
}

export function withSpatialProblems(problems: ProblemItem[]): ProblemItem[] {
  const specifications = spatialSpecs();
  return problems.map(problem => specifications[problem.id] ? { ...problem, simulation: specifications[problem.id] } : problem);
}

export function withSpatialProblemTranslations(translations: Record<string, LessonTranslation>): Record<string, LessonTranslation> {
  const result = { ...translations };
  for (const [id, spec] of Object.entries(spatialSpecs(true))) result[id] = { ...result[id], simulation: translationFor(spec) };
  return result;
}
