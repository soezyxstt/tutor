import type { LessonTranslation, MaterialItem, SimulationSpec } from '@tutor/core';

const materialId = 'termo-m02-material';

export function pistonLabSpec(en = false): SimulationSpec {
  return {
    id: 'termo-piston-polytropic-lab', type: 'thermo-piston-spatial', playback: false,
    title: en ? '3D: piston volume, boundary work, and heat' : '3D: volume piston, kerja batas, dan kalor',
    caption: en
      ? 'Learning example, separate from historical exam data. A fixed gas mass follows a quasi-equilibrium polytropic path from 100 kPa, 300 K, and 3 L. The inner radius is 0.10 m. Gas temperature is uniform at each selected state. The cutaway changes the view only; the complete cylinder sets volume. Controls select a state along the path. Constant heat capacities give a heat-capacity ratio of 1.4.'
      : 'Contoh belajar, terpisah dari data ujian asli. Massa gas tetap mengikuti lintasan politropik yang cukup lambat untuk menjaga keadaan setimbang, dari 100 kPa, 300 K, dan 3 L. Radius dalam 0.10 m. Suhu gas seragam pada setiap keadaan terpilih. Potongan hanya mengubah tampilan; volume memakai silinder utuh. Kontrol memilih keadaan pada lintasan. Kalor jenis tetap memberi rasio kalor jenis 1.4.',
    params: [
      { key: 'volumeRatio', label: en ? 'Volume ratio to state 1' : 'Rasio volume terhadap keadaan 1', min: 0.5, max: 3, step: 0.05, defaultValue: 1.5 },
      { key: 'exponent', label: en ? 'Polytropic exponent' : 'Eksponen politropik', min: 0, max: 1.4, step: 0.05, defaultValue: 1 },
    ],
    data: { model: 'polytropic-ideal-gas', pressure1: 100, temperature1: 300, volume1: 0.003, gasConstant: 0.287, heatCapacityV: 0.7175, innerRadius: 0.1, example: 1 },
  };
}

function explanation(en: boolean) {
  return en
    ? '\n\n## Explore a polytropic piston\n\n**KNOWN:** A fixed mass of ideal gas starts at $p_1=100\\,\\mathrm{kPa}$, $T_1=300\\,\\mathrm K$, and $V_1=0.003\\,\\mathrm{m^3}$. These values belong to a learning example, separate from the worked example above and the exam papers.\n\n**FIND:** The pressure, temperature, work, internal-energy change, and heat for the selected volume ratio and exponent.\n\n**SCHEMATIC:** The gas below the moving piston is the closed system. A fixed circular area gives $V=Ah$, with inner radius 0.10 m. The cutaway exposes the gas and moving boundary. The point marked 2 on the pressure-volume plot represents the same state as the piston.\n\n**GIVEN DATA:** Use $R=0.287\\,\\mathrm{kJ/(kg\\,K)}$ and $c_v=0.7175\\,\\mathrm{kJ/(kg\\,K)}$. The fixed mass is $m=p_1V_1/(RT_1)=0.00348432\\,\\mathrm{kg}$. The controls specify $r=V_2/V_1$ and $n$.\n\n**ENGINEERING MODELS:** The gas is ideal, its heat capacities are constant, and each state is uniform. A quasi-equilibrium path obeys $pV^n=\\mathrm{constant}$; kinetic and potential energy changes are negligible. The ratio of heat capacities is $k=1+R/c_v=1.4$. A reversible adiabatic ideal-gas path therefore uses $n=1.4$.\n\n**ANALYSIS:** All displayed quantities use one state:\n\n$$p_2=p_1r^{-n},\\qquad T_2=T_1r^{1-n}.$$\n\n$$W_{1\\to2}=\\begin{cases}p_1V_1\\dfrac{r^{1-n}-1}{1-n},&n\\ne1,\\\\p_1V_1\\ln r,&n=1.\\end{cases}$$\n\n$$\\Delta U=mc_v(T_2-T_1),\\qquad Q_{1\\to2}=\\Delta U+W_{1\\to2}.$$\n\nWork is positive out of the gas; heat is positive into it. For an isothermal ideal-gas path, internal energy stays constant. For $n=1.4$, heat is zero to numerical precision. The shaded pressure-volume area gives the magnitude of boundary work; compression gives a negative signed integral. The controls compare states, so they do not prescribe a physical process time.\n\nSources: [Chapter 2 Moran, PDF pages 7, 12, 21 to 23](https://drive.google.com/file/d/1nEJkfX4wIVj2MOK4O9GNFtD9vAoGNgfF/view) for work and the closed-system energy balance; [Chapter 3 Moran](https://drive.google.com/file/d/1no7MayH0xkGZQKMD5dJ1A5MCqDhGPT5v/view) for ideal-gas properties.'
    : '\n\n## Uji piston pada lintasan politropik\n\n**KNOWN:** Massa gas ideal tetap mulai dari $p_1=100\\,\\mathrm{kPa}$, $T_1=300\\,\\mathrm K$, dan $V_1=0.003\\,\\mathrm{m^3}$. Ini angka contoh belajar yang terpisah dari contoh hitungan di atas serta naskah ujian.\n\n**FIND:** Tekanan, suhu, kerja, perubahan energi dalam, dan kalor untuk rasio volume serta eksponen yang dipilih.\n\n**SCHEMATIC:** Gas di bawah piston menjadi sistem tertutup. Penampang lingkaran tetap memberi $V=Ah$, dengan radius dalam 0.10 m. Potongan memperlihatkan gas dan batas yang bergerak. Titik 2 pada grafik tekanan-volume menyatakan keadaan yang sama dengan piston.\n\n**GIVEN DATA:** Gunakan $R=0.287\\,\\mathrm{kJ/(kg\\,K)}$ dan $c_v=0.7175\\,\\mathrm{kJ/(kg\\,K)}$. Massa tetapnya $m=p_1V_1/(RT_1)=0.00348432\\,\\mathrm{kg}$. Kontrol menetapkan $r=V_2/V_1$ dan $n$.\n\n**ENGINEERING MODELS:** Gas ideal memiliki kalor jenis tetap dan keadaan seragam. Proses cukup lambat untuk menjaga keadaan setimbang, dengan $pV^n=\\mathrm{konstan}$; perubahan energi kinetik dan potensial diabaikan. Rasio kalor jenisnya $k=1+R/c_v=1.4$. Karena itu, lintasan adiabatik reversibel gas ideal memakai $n=1.4$.\n\n**ANALYSIS:** Semua besaran memakai satu keadaan:\n\n$$p_2=p_1r^{-n},\\qquad T_2=T_1r^{1-n}.$$\n\n$$W_{1\\to2}=\\begin{cases}p_1V_1\\dfrac{r^{1-n}-1}{1-n},&n\\ne1,\\\\p_1V_1\\ln r,&n=1.\\end{cases}$$\n\n$$\\Delta U=mc_v(T_2-T_1),\\qquad Q_{1\\to2}=\\Delta U+W_{1\\to2}.$$\n\nKerja positif keluar dari gas; kalor positif masuk. Pada lintasan isotermal gas ideal, energi dalam tetap. Pada $n=1.4$, kalor sama dengan nol dalam ketelitian hitungan. Luas arsiran grafik memberi besar kerja batas; integral bertanda bernilai negatif saat kompresi. Kontrol membandingkan keadaan, sehingga tidak menetapkan waktu fisik proses.\n\nRujukan: [Chapter 2 Moran, halaman PDF 7, 12, 21 sampai 23](https://drive.google.com/file/d/1nEJkfX4wIVj2MOK4O9GNFtD9vAoGNgfF/view) untuk kerja dan neraca energi sistem tertutup; [Chapter 3 Moran](https://drive.google.com/file/d/1no7MayH0xkGZQKMD5dJ1A5MCqDhGPT5v/view) untuk sifat gas ideal.';
}

export function withPistonLab(materials: MaterialItem[]): MaterialItem[] {
  return materials.map(material => material.id === materialId ? {
    ...material, body: material.body + explanation(false), simulation: pistonLabSpec(),
  } : material);
}

export function withPistonTranslations(translations: Record<string, LessonTranslation>): Record<string, LessonTranslation> {
  const previous = translations[materialId] as { body?: string } | undefined;
  const spec = pistonLabSpec(true);
  return {
    ...translations,
    [materialId]: {
      ...translations[materialId], body: (previous?.body ?? '') + explanation(true),
      simulation: { title: spec.title, caption: spec.caption, params: spec.params.map(({ key, label }) => ({ key, label })) },
    },
  };
}
