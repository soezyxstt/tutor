import type { FormulaSource } from '@tutor/core';

export const files = {
  concepts: ['Chapter 1 Moran', '1fXnqa6z9HR5eSglvrs7x7Tt3EexFc_g2'],
  energy: ['Chapter 2 Moran, materi lama', '1nEJkfX4wIVj2MOK4O9GNFtD9vAoGNgfF'],
  properties: ['Chapter 3 Moran, materi lama', '1no7MayH0xkGZQKMD5dJ1A5MCqDhGPT5v'],
  flow: ['Chapter 4 Moran', '1lUetvfzmJmnzMD-3sQwc21wGFApTmXyR'],
  secondLaw: ['Chapter 5 Moran', '1OxaT7GGoaTS-H1VI1rowju5D28buJPAb'],
  entropy: ['Chapter 6 Moran', '1eQaTh9tSbRKvB0Ht2qaWBQgJo_qaMfKE'],
  applications: ['Aplikasi Termodinamika 1, materi lama', '1zKVEs9LlXsjyLFlitC3F7RO-egpxS-yo'],
  gasCycles: ['Chapter 9 Moran', '1yXqotqF0M3R9sk0pwN0gAq_FVmXUHfyV'],
  refrigeration: ['Chapter 10 Moran', '1x1WpM61cp3jd5RbFSv5UckFWnU9qRnWk'],
  mixtures: ['Chapter 12 Moran', '1Byx8orxljiD5ricgGc7N4NTAvr_K3Q8o'],
  combustion: ['Chapter 13 Moran', '1mi2OLPwJ8UFxyp0QEwIBSIezUXPvS47g'],
  up12025: ['UP-1 MS2103 2025/2026', '1RNeR0Bp6G9SeSwWo2IptWk80u21pNrs4'],
  up22025: ['UP-2 MS2103 2025/2026', '1HYJDUc8aG11Sc_KQIx-zderxI4sNb6ci'],
  up32025: ['UP-3 MS2103 2025/2026', '1fmEH3wmJdl6_zxlJIJj_Yf2F9iPNKCiH'],
  uas2025: ['UAS MS2103 2025/2026', '1Jcj0-ayY2csp6hLKTbxWCZnEnKZIDVvW'],
} as const;
export function ref(key: keyof typeof files, pages: number[], note: string): FormulaSource {
  return { label: files[key][0], url: `https://drive.google.com/file/d/${files[key][1]}/view`, pages, note };
}
export const propertySource: FormulaSource = {
  label: 'CoolProp 8.1, IF97 / HEOS', url: 'https://coolprop.org/coolprop/HighLevelAPI.html',
  note: 'Data sifat tambahan yang dihitung penulis. Air/uap air memakai IF97; R-134a dan udara nyata memakai HEOS. Angka ini bukan tabel atau kunci resmi ujian.',
};
export const nistSources: FormulaSource[] = [
  ['CO2', 'C124389'], ['H2O(g)', 'C7732185'], ['N2', 'C7727379'], ['O2', 'C7782447'], ['CH4', 'C74828'], ['C2H6', 'C74840'],
].map(([name, id]) => ({ label: `NIST Chemistry WebBook: ${name}`, url: `https://webbook.nist.gov/cgi/cbook.cgi?ID=${id}&Units=SI&Mask=1`, note: 'Gas phase thermochemistry: entalpi pembentukan dan persamaan Shomate, dengan rentang suhu masing-masing.' }));
export function referenceMarkdown(sources: FormulaSource[], en = false) {
  return sources.map(s => `[${s.label}](${s.url})${s.pages?.length ? ` (${en ? 'PDF pages' : 'halaman PDF'} ${s.pages.join(', ')})` : ''}`).join(' · ');
}
