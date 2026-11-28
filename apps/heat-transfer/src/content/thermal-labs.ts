import type { LessonTranslation, MaterialItem, SimulationSpec } from '@tutor/core';

function labs(en = false): Record<string, SimulationSpec> {
  const t = (id: string, english: string) => en ? english : id;
  return {
    'ht-m03-material': {
      id: 'ht-lab-wall', type: 'heat-transfer-lab', playback: false,
      title: t('Uji fluks dan profil suhu dinding', 'Explore wall heat flux and temperature'),
      caption: t('Dinding tunak 1D, k tetap, tanpa pembangkitan panas. Suhu sisi 2 tetap 20 °C; ΔT = T₁ − T₂. Angka ini contoh belajar. Materi 03, slide 5 (PDF hlm. 3).', 'Steady 1D wall, constant k, no heat generation. Side 2 stays at 20 °C; ΔT = T₁ − T₂. These are learning example values. Lecture 03, slide 5 (PDF p. 3).'),
      params: [
        { key: 'k', label: t('Konduktivitas', 'Conductivity'), unit: 'W/(m·K)', min: 0.2, max: 10, step: 0.1, defaultValue: 1.5 },
        { key: 'length', label: t('Tebal dinding', 'Wall thickness'), unit: 'm', min: 0.01, max: 0.5, step: 0.01, defaultValue: 0.1 },
        { key: 'deltaT', label: t('Selisih suhu sisi 1 dan 2', 'Side 1 minus side 2 temperature'), unit: 'K', min: -100, max: 200, step: 5, defaultValue: 80 },
      ], data: { model: 'conduction' },
    },
    'ht-m06-material': {
      id: 'ht-lab-lumped', type: 'heat-transfer-lab', playback: true, defaultPlaying: false,
      title: t('Uji respons suhu benda seragam', 'Explore lumped temperature response'),
      caption: t('Bola berjari-jari 10 mm, ρ = 7800 kg/m³, cₚ = 500 J/(kg·K); sifat dan suhu fluida tetap, tanpa radiasi atau pembangkitan panas. Angka ini contoh belajar. 1 detik putar = 60 detik fisik. Geser waktu untuk memilih saat; reset kembali ke awal dan jeda. Materi 06, slide 10, 11, 14 (PDF hlm. 5–7).', 'Sphere radius 10 mm, ρ = 7800 kg/m³, cₚ = 500 J/(kg·K); constant properties and fluid temperature, no radiation or heat generation. These are learning example values. 1 playback second = 60 physical seconds. Scrub time to choose an instant; reset returns to the start and pauses. Lecture 06, slides 10, 11, 14 (PDF pp. 5–7).'),
      params: [
        { key: 'h', label: t('Koefisien konveksi', 'Convection coefficient'), unit: 'W/(m²·K)', min: 10, max: 200, step: 5, defaultValue: 50 },
        { key: 'k', label: t('Konduktivitas benda', 'Solid conductivity'), unit: 'W/(m·K)', min: 0.5, max: 200, step: 0.5, defaultValue: 20 },
        { key: 'initial', label: t('Suhu awal benda', 'Initial solid temperature'), unit: '°C', min: 0, max: 150, step: 5, defaultValue: 100 },
        { key: 'ambient', label: t('Suhu fluida', 'Fluid temperature'), unit: '°C', min: 0, max: 100, step: 5, defaultValue: 20 },
        { key: 'time', label: t('Waktu fisik', 'Physical time'), unit: 's', min: 0, max: 1800, step: 1, defaultValue: 0 },
      ], data: { model: 'transient' },
    },
    'ht-m15-material': {
      id: 'ht-lab-radiation', type: 'heat-transfer-lab', playback: false,
      title: t('Uji pertukaran radiasi dua pelat', 'Explore radiation between two plates'),
      caption: t('Dua pelat sejajar sangat luas, kedap, baur, dan abu-abu, dengan emisivitas yang sama. Faktor pandang 1; medium tidak menyerap radiasi. Gunakan kelvin. Angka ini contoh belajar. Materi 15, slide 37–38 (PDF hlm. 19).', 'Two very large parallel, opaque, diffuse gray plates with equal emissivity. View factor 1; the medium does not absorb radiation. Use kelvin. These are learning example values. Lecture 15, slides 37–38 (PDF p. 19).'),
      params: [
        { key: 'T1', label: t('Suhu pelat 1', 'Plate 1 temperature'), unit: 'K', min: 250, max: 1200, step: 10, defaultValue: 700 },
        { key: 'T2', label: t('Suhu pelat 2', 'Plate 2 temperature'), unit: 'K', min: 250, max: 1200, step: 10, defaultValue: 300 },
        { key: 'epsilon', label: t('Emisivitas kedua pelat', 'Emissivity of both plates'), min: 0.05, max: 1, step: 0.05, defaultValue: 0.8 },
      ], data: { model: 'radiation' },
    },
  };
}

export function withThermalLabs(materials: MaterialItem[]): MaterialItem[] {
  const specifications = labs();
  return materials.map(material => specifications[material.id] ? { ...material, simulation: specifications[material.id] } : material);
}

export function withThermalLabTranslations(translations: Record<string, LessonTranslation>): Record<string, LessonTranslation> {
  const result = { ...translations };
  for (const [id, simulation] of Object.entries(labs(true))) {
    result[id] = { ...result[id], simulation: {
      title: simulation.title, caption: simulation.caption,
      params: simulation.params.map(({ key, label }) => ({ key, label })),
    } };
  }
  return result;
}
