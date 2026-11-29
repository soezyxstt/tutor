import type {
  FormulaSource, LessonItem, LessonTranslation, MockExam, MockExamTranslation,
  ReferenceTable, ReferenceTableUse, TextTranslation,
} from '@tutor/core';
import d from './mock-values.json';
import { files, ref, nistSources } from './references';

type Pair = [string, string];
type TableRow = { id: string; label?: Pair; values: Record<string, string> };
type TableColumn = { id: string; label: string | Pair; unit?: string };
type Source = FormulaSource & { noteEn?: string };
type TableSeed = Omit<ReferenceTable, 'title' | 'description' | 'rowLabel' | 'columns' | 'rows' | 'sources' | 'notes'> & {
  title: Pair; description?: Pair; rowLabel?: Pair; columns: TableColumn[]; rows: TableRow[];
  sources: Source[]; notes?: Pair[];
};
type UsePair = [ReferenceTableUse, ReferenceTableUse];

const tables: ReferenceTable[] = [];
const translations: Record<string, TextTranslation<ReferenceTable>> = {};
const itemUses: Record<string, UsePair[]> = {};
const stepUses: Record<string, Record<string, UsePair[]>> = {};
const additions: Record<string, Pair> = {};
const pick = (value: string | Pair, en: boolean) => typeof value === 'string' ? value : value[en ? 1 : 0];
const number = (value: number, places = 4) => value.toFixed(places);
const units = {
  temperature: '$\\mathrm K$', celsius: '$^\\circ\\mathrm C$', pressure: '$\\mathrm{kPa}$',
  volume: '$\\mathrm{m^3/kg}$', energy: '$\\mathrm{kJ/kg}$', entropy: '$\\mathrm{kJ/(kg\\,K)}$',
  molarEnergy: '$\\mathrm{kJ/kmol}$', molarEntropy: '$\\mathrm{kJ/(kmol\\,K)}$',
};
function lecture(key: keyof typeof files, pages: number[], notes: Pair): Source {
  return { ...ref(key, pages, notes[0]), noteEn: notes[1] };
}
const modelSource: Source = {
  label: 'CoolProp 8.1 · IF97 / HEOS',
  url: 'https://coolprop.org/coolprop/HighLevelAPI.html',
  note: 'Nilai tambahan yang dipakai pembahasan. Model, satuan, dan acuan energi tercantum pada tiap tabel; ini bukan salinan tabel ujian.',
  noteEn: 'Supplemental values used in the solutions. Each table states its model, units, and energy reference; this is not an exam-table transcription.',
};
const nist: Source[] = nistSources.map(source => ({
  ...source,
  note: 'Data gas NIST Chemistry WebBook. Nilai entalpi sensibel dihitung dari persamaan Shomate pada rentang suhu tiap gas.',
  noteEn: 'NIST Chemistry WebBook gas data. Sensible enthalpies are calculated from the Shomate equation within each gas temperature range.',
}));
const authoredSource: Source = {
  label: 'MS2103 · Tutor',
  url: 'https://termo.tutor.adihnursyam.com',
  note: 'Data contoh atau model yang dinyatakan dalam materi dan soal latihan paket ini.',
  noteEn: 'Example data or a model stated in this course material and practice problems.',
};
function add(seed: TableSeed) {
  const localized = (en: boolean): ReferenceTable => ({
    ...seed, title: pick(seed.title, en),
    description: seed.description ? pick(seed.description, en) : undefined,
    rowLabel: seed.rowLabel ? pick(seed.rowLabel, en) : undefined,
    columns: seed.columns.map(column => ({ ...column, label: pick(column.label, en) })),
    rows: seed.rows.map(row => ({
      id: row.id, values: row.values, ...(row.label ? { label: pick(row.label, en) } : {}),
    })),
    sources: seed.sources.map(({ noteEn, ...source }) => ({
      ...source, ...(en && noteEn ? { note: noteEn } : {}),
    })),
    notes: seed.notes?.map(note => pick(note, en)),
  });
  const base = localized(false), en = localized(true);
  tables.push(base);
  translations[base.id] = {
    title: en.title, description: en.description, rowLabel: en.rowLabel,
    columns: en.columns.map(column => ({ id: column.id, label: column.label })),
    rows: en.rows.map(row => ({ id: row.id, ...(row.label ? { label: row.label } : {}) })),
    sources: en.sources.map(source => ({ label: source.label, note: source.note })),
    notes: en.notes,
  };
}
function rows(columns: string[], data: string[][]): TableRow[] {
  return data.map(([id, ...values]) => ({ id, values: Object.fromEntries(columns.map((key, i) => [key, values[i]])) }));
}
function use(tableId: string, highlights: ReferenceTableUse['highlights'], caption: Pair): UsePair {
  const table = tables.find(entry => entry.id === tableId);
  const available = highlights?.map(highlight => ({
    ...highlight,
    columnIds: highlight.columnIds.filter(id =>
      table?.rows.find(row => row.id === highlight.rowId)?.values[id] !== '—'),
  })).filter(highlight => highlight.columnIds.length > 0);
  return [0, 1].map(i => ({ tableId, highlights: available, caption: caption[i] })) as UsePair;
}
function cells(rowIds: string[], ...columnIds: string[]) {
  return rowIds.map(rowId => ({ rowId, columnIds }));
}
function onItem(id: string, ...uses: UsePair[]) { itemUses[id] = [...(itemUses[id] ?? []), ...uses]; }
function onStep(id: string, stepId: string, ...uses: UsePair[]) {
  (stepUses[id] ??= {})[stepId] = [...(stepUses[id]?.[stepId] ?? []), ...uses];
}
function onAllSteps(id: string, stepIds: string[], ...uses: UsePair[]) {
  for (const stepId of stepIds) onStep(id, stepId, ...uses);
}

// Source excerpts below were transcribed from rendered PDF pages, including the
// column scale factors. They are deliberately incomplete appendix excerpts.
add({
  id: 'termo-moran-a2', title: ['A-2 · Air jenuh menurut suhu (cuplikan)', 'A-2 · Saturated water by temperature (excerpt)'],
  description: ['Sepuluh baris yang terlihat pada slide Chapter 3, halaman PDF 14.', 'The ten rows visible on Chapter 3, PDF page 14.'],
  presentation: 'sheet', provenance: 'source-excerpt', examAvailable: true,
  columns: [
    { id: 'T', label: '$T$', unit: units.celsius }, { id: 'p', label: '$p$', unit: '$\\mathrm{bar}$' },
    { id: 'vf', label: '$v_f$', unit: units.volume }, { id: 'vg', label: '$v_g$', unit: units.volume },
    { id: 'uf', label: '$u_f$', unit: units.energy }, { id: 'ug', label: '$u_g$', unit: units.energy },
    { id: 'hf', label: '$h_f$', unit: units.energy }, { id: 'hfg', label: '$h_{fg}$', unit: units.energy },
    { id: 'hg', label: '$h_g$', unit: units.energy }, { id: 'sf', label: '$s_f$', unit: units.entropy },
    { id: 'sg', label: '$s_g$', unit: units.entropy },
  ],
  rows: rows(['T','p','vf','vg','uf','ug','hf','hfg','hg','sf','sg'], [
    ['t001','0.01','0.00611','0.0010002','206.136','0.00','2375.3','0.01','2501.3','2501.4','0.0000','9.1562'],
    ['t4','4','0.00813','0.0010001','157.232','16.77','2380.9','16.78','2491.9','2508.7','0.0610','9.0514'],
    ['t5','5','0.00872','0.0010001','147.120','20.97','2382.3','20.98','2489.6','2510.6','0.0761','9.0257'],
    ['t6','6','0.00935','0.0010001','137.734','25.19','2383.6','25.20','2487.2','2512.4','0.0912','9.0003'],
    ['t8','8','0.01072','0.0010002','120.917','33.59','2386.4','33.60','2482.5','2516.1','0.1212','8.9501'],
    ['t100','100','1.014','0.0010435','1.673','418.94','2506.5','419.04','2257.0','2676.1','1.3069','7.3549'],
    ['t110','110','1.433','0.0010516','1.210','461.14','2518.1','461.30','2230.2','2691.5','1.4185','7.2387'],
    ['t120','120','1.985','0.0010603','0.8919','503.50','2529.3','503.71','2202.6','2706.3','1.5276','7.1296'],
    ['t130','130','2.701','0.0010697','0.6685','546.02','2539.9','546.31','2174.2','2720.5','1.6344','7.0269'],
    ['t140','140','3.613','0.0010797','0.5089','588.74','2550.0','589.13','2144.7','2733.9','1.7391','6.9299'],
  ]),
  sources: [lecture('properties', [14], ['Cuplikan A-2 yang terlihat pada slide; presisi mengikuti cetakan.', 'Visible A-2 excerpt on the slide; precision follows the printed source.'])],
  notes: [
    ['Kolom asli menulis $v_f\\times10^3$. Tabel ini menampilkan $v_f$ langsung dalam m³/kg, sehingga angka asli dibagi 1000.',
     'The original column is $v_f\\times10^3$. This table shows $v_f$ directly in m³/kg, so the original values are divided by 1000.'],
    ['Slide melompati rentang 8 sampai 100°C. Tabel ini tidak mengisi baris yang hilang dan bukan lampiran A-2 lengkap.',
     'The slide skips the range from 8 to 100°C. This table does not fill the missing rows and is not the complete A-2 appendix.'],
  ],
});

const superheat1 = [
  ['sat','179.91','0.1944','2583.6','2778.1','6.5865'], ['200','200','0.2060','2621.9','2827.9','6.6940'],
  ['240','240','0.2275','2692.9','2920.4','6.8817'], ['280','280','0.2480','2760.2','3008.2','7.0465'],
  ['320','320','0.2678','2826.1','3093.9','7.1962'], ['360','360','0.2873','2891.6','3178.9','7.3349'],
  ['400','400','0.3066','2957.3','3263.9','7.4651'], ['440','440','0.3257','3023.6','3349.3','7.5883'],
  ['500','500','0.3541','3124.4','3478.5','7.7622'], ['540','540','0.3729','3192.6','3565.6','7.8720'],
  ['600','600','0.4011','3296.8','3697.9','8.0290'], ['640','640','0.4198','3367.4','3787.2','8.1290'],
];
const superheat15 = [
  ['sat','198.32','0.1318','2594.5','2792.2','6.4448'], ['200','200','0.1325','2598.1','2796.8','6.4546'],
  ['240','240','0.1483','2676.9','2899.3','6.6628'], ['280','280','0.1627','2748.6','2992.7','6.8381'],
  ['320','320','0.1765','2817.1','3081.9','6.9938'], ['360','360','0.1899','2884.4','3169.2','7.1363'],
  ['400','400','0.2030','2951.3','3255.8','7.2690'], ['440','440','0.2160','3018.5','3342.5','7.3940'],
  ['500','500','0.2352','3120.3','3473.1','7.5698'], ['540','540','0.2478','3189.1','3560.9','7.6805'],
  ['600','600','0.2668','3293.9','3694.0','7.8385'], ['640','640','0.2793','3364.8','3783.8','7.9391'],
];
add({
  id: 'termo-moran-a4', title: ['A-4 · Uap air pada 1 dan 1.5 MPa (cuplikan)', 'A-4 · Water vapor at 1 and 1.5 MPa (excerpt)'],
  description: ['Dua kelompok tekanan pada slide Chapter 3, halaman PDF 12.', 'The two pressure groups on Chapter 3, PDF page 12.'],
  presentation: 'sheet', provenance: 'source-excerpt', examAvailable: true,
  columns: [
    { id: 'p', label: '$p$', unit: '$\\mathrm{MPa}$' }, { id: 'T', label: '$T$', unit: units.celsius },
    { id: 'v', label: '$v$', unit: units.volume }, { id: 'u', label: '$u$', unit: units.energy },
    { id: 'h', label: '$h$', unit: units.energy }, { id: 's', label: '$s$', unit: units.entropy },
  ],
  rows: [[superheat1, '1'], [superheat15, '1.5']].flatMap(([data, p]) =>
    (data as string[][]).map(([id, T, v, u, h, s]) => ({
      id: (p === '1' ? 'p1-' : 'p15-') + id,
      values: { p: p as string, T, v, u, h, s },
    }))),
  sources: [lecture('properties', [6, 12], ['Nama kolom A-4 pada hlm. 6; dua kelompok data dan contoh interpolasi pada hlm. 12.', 'A-4 column headings on page 6; both data groups and the interpolation example on page 12.'])],
  notes: [
    ['Pada 1 MPa, baris 179.91°C adalah uap jenuh; pada 1.5 MPa, baris 198.32°C adalah uap jenuh. Baris lain adalah uap panas lanjut. Nilai mengikuti tabel slide, bukan hasil IF97 tambahan.',
     'At 1 MPa, the 179.91°C row is saturated vapor; at 1.5 MPa, the 198.32°C row is saturated vapor. Other rows are superheated. Values follow the slide table, not supplemental IF97 calculations.'],
    ['Interpolasi hanya di dalam daerah dan kelompok tekanan yang sesuai. Cuplikan ini tidak mencakup seluruh A-4.',
     'Interpolate only within the appropriate phase region and pressure group. This excerpt does not cover all of A-4.'],
  ],
});

add({
  id: 'termo-moran-a20-air', title: ['A-20 · Kalor jenis udara ideal (cuplikan)', 'A-20 · Ideal-air specific heats (excerpt)'],
  presentation: 'inline', provenance: 'source-excerpt', examAvailable: true,
  columns: [
    { id: 'T', label: '$T$', unit: units.temperature }, { id: 'cp', label: '$c_p$', unit: units.entropy },
    { id: 'cv', label: '$c_v$', unit: units.entropy }, { id: 'k', label: '$k=c_p/c_v$' },
  ],
  rows: rows(['T','cp','cv','k'], [['t250','250','1.003','0.716','1.401'],['t300','300','1.005','0.718','1.400'],['t350','350','1.008','0.721','1.398']]),
  sources: [lecture('properties', [40], ['Tiga baris udara yang terlihat pada A-20. Kolom gas lain tertutup dan tidak disalin.', 'The three visible air rows in A-20. Covered columns for other gases are not transcribed.'])],
  notes: [['Memakai satu baris sepanjang proses berarti memilih pendekatan kalor jenis tetap. Soal yang menyatakan $c_p(T)$ memerlukan perubahan sifat terhadap suhu.',
    'Using one row throughout a process selects a constant-specific-heat approximation. Problems specifying $c_p(T)$ require temperature-dependent property changes.']],
});
add({
  id: 'termo-moran-a21', title: ['A-21 · Koefisien kalor jenis empat gas (cuplikan)', 'A-21 · Specific-heat coefficients for four gases (excerpt)'],
  description: ['$\\bar c_p/\\bar R=\\alpha+\\beta T+\\gamma T^2+\\delta T^3+\\varepsilon T^4$, untuk 300 sampai 1000 K.',
    '$\\bar c_p/\\bar R=\\alpha+\\beta T+\\gamma T^2+\\delta T^3+\\varepsilon T^4$, for 300 to 1000 K.'],
  presentation: 'sheet', provenance: 'source-excerpt', examAvailable: true, rowLabel: ['Gas', 'Gas'],
  columns: [{ id: 'a', label: '$\\alpha$' },{ id: 'b', label: '$10^3\\beta$', unit: '$\\mathrm{K^{-1}}$' },
    { id: 'c', label: '$10^6\\gamma$', unit: '$\\mathrm{K^{-2}}$' },{ id: 'd', label: '$10^9\\delta$', unit: '$\\mathrm{K^{-3}}$' },
    { id: 'e', label: '$10^{12}\\varepsilon$', unit: '$\\mathrm{K^{-4}}$' }],
  rows: [
    ['co','CO','3.710','-1.619','3.692','-2.032','0.240'],
    ['co2','CO₂','2.401','8.735','-6.607','2.002','0'],
    ['h2','H₂','3.057','2.677','-5.810','5.521','-1.812'],
    ['h2o','H₂O','4.070','-1.108','4.152','-2.964','0.807'],
  ].map(([id,label,a,b,c,e,f]) => ({ id, label: [label,label], values: {a,b,c,d:e,e:f} })),
  sources: [lecture('properties', [40], ['Empat baris A-21 yang terlihat; skala koefisien mengikuti kepala kolom asli.', 'The four visible A-21 rows; coefficient scaling follows the original headers.'])],
  notes: [['T memakai kelvin. Bagi angka kolom $10^3\\beta$ dengan $10^3$ sebelum memasukkan $\\beta$ ke rumus; lakukan hal yang sama untuk tiga kolom berikutnya. Ini bukan koefisien Shomate NIST atau model gas latihan.',
    'T is in kelvin. Divide the $10^3\\beta$ column by $10^3$ before inserting $\\beta$ in the equation; apply the corresponding scale to the next three columns. Keep these A-21 coefficients separate from NIST Shomate coefficients and the practice-gas model.']],
});

add({
  id: 'termo-moran-a25', title: ['A-25 · Sifat termokimia zat terpilih', 'A-25 · Thermochemical properties of selected substances'],
  description: ['Cuplikan zat yang terkait pembakaran pada Chapter 13, halaman PDF 16; keadaan acuan tercetak 298 K dan 1 atm.',
    'Combustion-related species from Chapter 13, PDF page 16; the printed reference is 298 K and 1 atm.'],
  presentation: 'sheet', provenance: 'source-excerpt', examAvailable: true, rowLabel: ['Zat dan fasa', 'Species and phase'],
  columns: [
    { id: 'M', label: '$M$', unit: '$\\mathrm{kg/kmol}$' }, { id: 'hf', label: '$\\bar h_f^\\circ$', unit: units.molarEnergy },
    { id: 'gf', label: '$\\bar g_f^\\circ$', unit: units.molarEnergy }, { id: 's', label: '$\\bar s^\\circ$', unit: units.molarEntropy },
    { id: 'HHV', label: 'HHV', unit: units.energy }, { id: 'LHV', label: 'LHV', unit: units.energy },
  ],
  rows: [
    ['c','C(s)','12.01','0','0','5.74','32770','32770'],
    ['h2','H₂(g)','2.016','0','0','130.57','141780','119950'],
    ['n2','N₂(g)','28.01','0','0','191.50','—','—'],
    ['o2','O₂(g)','32.00','0','0','205.03','—','—'],
    ['co','CO(g)','28.01','-110530','-137150','197.54','—','—'],
    ['co2','CO₂(g)','44.01','-393520','-394380','213.69','—','—'],
    ['h2og','H₂O(g)','18.02','-241820','-228590','188.72','—','—'],
    ['h2ol','H₂O(l)','18.02','-285830','-237180','69.95','—','—'],
    ['ch4','CH₄(g)','16.04','-74850','-50790','186.16','55510','50020'],
    ['c2h6','C₂H₆(g)','30.07','-84680','-32890','229.49','51870','47480'],
    ['c8h18g','C₈H₁₈(g)','114.22','-208450','17320','463.67','48260','44790'],
    ['c8h18l','C₈H₁₈(l)','114.22','-249910','6610','360.79','47900','44430'],
  ].map(([id,label,M,hf,gf,s,HHV,LHV]) => ({ id, label: [label,label], values: {M,hf,gf,s,HHV,LHV} })),
  sources: [lecture('combustion', [16], ['Dua belas baris terpilih dari A-25. Nilai dan fasa mengikuti tabel sumber.', 'Twelve selected A-25 rows. Values and phases follow the source table.'])],
  notes: [
    ['(g), (l), dan (s) masing-masing menandai gas, cair, dan padat. Sel berisi tanda pisah tidak memiliki nilai pada sumber.',
     '(g), (l), and (s) denote gas, liquid, and solid. A dash means that the source gives no value in that cell.'],
    ['HHV dan LHV adalah nilai kalor atas dan bawah. Angka pembentukan pada mock mengikuti data NIST yang tercantum pada soal; jangan menggantinya dengan baris A-25 ini di tengah hitungan.',
     'HHV and LHV are higher and lower heating values. Mock formation enthalpies follow their supplied NIST data; do not substitute these A-25 rows midway through a calculation.'],
  ],
});

const waterColumns: TableColumn[] = [
  {id:'p',label:'$p$',unit:units.pressure},{id:'T',label:'$T$',unit:units.celsius},
  {id:'v',label:'$v$',unit:units.volume},{id:'u',label:'$u$',unit:units.energy},
  {id:'h',label:'$h$',unit:units.energy},{id:'s',label:'$s$',unit:units.entropy},
];
type PropertyState = { P: number; T: number; D: number; U: number; H: number; S: number };
function propertyRow(id: string, label: Pair, state: PropertyState): TableRow {
  return { id, label, values: {p:number(state.P),T:number(state.T-273.15),v:number(1/state.D,7),u:number(state.U),h:number(state.H),s:number(state.S,6)} };
}
const if97Note: Pair = [
  'Nilai tambahan IF97/CoolProp yang sudah dipakai pembahasan. Ini kumpulan keadaan terpilih, bukan tabel buku. Sel berisi tanda pisah tidak diperlukan atau tidak dicantumkan dalam pembahasan.',
  'Supplemental IF97/CoolProp values already used in the solutions. This table collects selected solution states rather than textbook rows. Dashes mark values not needed or not supplied in the solution.',
];
add({
  id: 'termo-if97-mock', title: ['Air/uap · Data IF97 untuk mock', 'Water/steam · IF97 mock data'],
  presentation: 'sheet', provenance: 'model-data', rowLabel: ['Keadaan', 'State'], columns: waterColumns,
  rows: [
    propertyRow('up1-1',['UP-1 Q3 · Keadaan 1','UP-1 Q3 · State 1'],d.up1q3.states[0]),
    propertyRow('up1-2',['UP-1 Q3 · Keadaan 2','UP-1 Q3 · State 2'],d.up1q3.states[1]),
    propertyRow('p800-g',['800 kPa · Uap jenuh','800 kPa · Saturated vapor'],d.tables.sat800kPa[1]),
    propertyRow('p800-f',['800 kPa · Cair jenuh','800 kPa · Saturated liquid'],d.tables.sat800kPa[0]),
    propertyRow('t150-f',['150°C · Cair jenuh','150°C · Saturated liquid'],d.up1q3.sat150[0]),
    propertyRow('t150-g',['150°C · Uap jenuh','150°C · Saturated vapor'],d.up1q3.sat150[1]),
    propertyRow('up2-inlet',['UP-2 Q1 · Masuk turbin','UP-2 Q1 · Turbine inlet'],d.up2q1.s1),
    propertyRow('p100-f',['100 kPa · Cair jenuh','100 kPa · Saturated liquid'],d.tables.sat100kPa[0]),
    propertyRow('p100-g',['100 kPa · Uap jenuh','100 kPa · Saturated vapor'],d.tables.sat100kPa[1]),
    propertyRow('up3-1',['UP-3 Q3 · Keadaan 1','UP-3 Q3 · State 1'],d.up3q3.states[0]),
    propertyRow('up3-3',['UP-3 Q3 · Keadaan 3','UP-3 Q3 · State 3'],d.up3q3.states[2]),
    propertyRow('p10-f',['10 kPa · Cair jenuh','10 kPa · Saturated liquid'],d.tables.sat10kPa[0]),
    propertyRow('p10-g',['10 kPa · Uap jenuh','10 kPa · Saturated vapor'],d.tables.sat10kPa[1]),
    propertyRow('up3-6',['UP-3 Q3 · 8 MPa, entropi cair jenuh 10 kPa','UP-3 Q3 · 8 MPa, 10 kPa saturated-liquid entropy'],d.up3q3.states[5]),
  ],
  sources: [modelSource], notes: [if97Note, [
    'Tabel ini memakai °C; tabel dalam soal siklus UP-1 memakai K. Konversi tepatnya $T[\\mathrm K]=T[^\\circ\\mathrm C]+273.15$. Angka h, u, s, dan v memakai data yang sama.',
    'This table uses °C; the UP-1 cycle question uses K. Convert with $T[\\mathrm K]=T[^\\circ\\mathrm C]+273.15$. The h, u, s, and v values use the same data.',
  ]],
});

function historicalWater(id: string, label: Pair, values: Partial<Record<'p'|'T'|'v'|'u'|'h'|'s',string>>): TableRow {
  return {id,label,values:{p:'—',T:'—',v:'—',u:'—',h:'—',s:'—',...values}};
}
add({
  id: 'termo-if97-historical', title: ['Air/uap · Data IF97 pembahasan ujian', 'Water/steam · IF97 historical-solution data'],
  presentation: 'sheet', provenance: 'model-data', rowLabel: ['Keadaan dan soal', 'State and problem'], columns: waterColumns,
  rows: [
    historicalWater('t150-f',['150°C · Cair jenuh; UP-1 2024 Q3','150°C · Saturated liquid; UP-1 2024 Q3'],{T:'150',v:'0.00109050'}),
    historicalWater('t150-g',['150°C · Uap jenuh; UP-1 2024 Q3','150°C · Saturated vapor; UP-1 2024 Q3'],{T:'150',v:'0.392502'}),
    historicalWater('p4mpa-600',['UP-3 2023 Q1 · Masuk turbin','UP-3 2023 Q1 · Turbine inlet'],{p:'4000',T:'600',h:'3674.85'}),
    historicalWater('p20-g',['20 kPa · Uap jenuh; UP-3 2023 Q1','20 kPa · Saturated vapor; UP-3 2023 Q1'],{p:'20',h:'2608.95'}),
    historicalWater('p3mpa-400',['3 MPa, 400°C · Uap masuk','3 MPa, 400°C · Inlet steam'],{p:'3000',T:'400',h:'3231.571',s:'6.923259'}),
    historicalWater('p70-40',['UP-3 2023 Q2 · Air masuk','UP-3 2023 Q2 · Inlet liquid'],{p:'70',T:'40',h:'167.60'}),
    historicalWater('p150-f',['150 kPa · Cair jenuh','150 kPa · Saturated liquid'],{p:'150',T:'111.35',h:'467.08'}),
    historicalWater('p150-g',['150 kPa · Uap jenuh','150 kPa · Saturated vapor'],{p:'150',T:'111.35',h:'2693.11'}),
    historicalWater('up4-2023-in',['UP-4 2023 Q3 · 100 psi, 500°F','UP-4 2023 Q3 · 100 psi, 500°F'],{h:'2975.70',s:'7.15481'}),
    historicalWater('up4-2023-2s',['UP-4 2023 Q3 · 2 psi, isentropik','UP-4 2023 Q3 · 2 psi, isentropic'],{h:'2308.37',s:'7.15481'}),
    historicalWater('up4-2023-2',['UP-4 2023 Q3 · Keluar pada 3060 hp','UP-4 2023 Q3 · Outlet for 3060 hp'],{h:'2372.03',s:'7.35039'}),
    historicalWater('p8mpa-600',['UP-2 2024 Q3 · Masuk turbin','UP-2 2024 Q3 · Turbine inlet'],{p:'8000',T:'600',h:'3642.42',s:'7.02210'}),
    historicalWater('up2-2024-2',['UP-2 2024 Q3 · Keluar aktual','UP-2 2024 Q3 · Actual outlet'],{p:'10',h:'2325.76',s:'7.33958'}),
    historicalWater('up2-2024-2s',['UP-2 2024 Q3 · Keluar isentropik','UP-2 2024 Q3 · Isentropic outlet'],{p:'10',h:'2224.47',s:'7.02210'}),
    historicalWater('p100-g',['100 kPa · Uap jenuh; UP-2 2025','100 kPa · Saturated vapor; UP-2 2025'],{p:'100',T:'99.606',h:'2674.950',s:'7.358807'}),
    historicalWater('up2-2025-a',['UP-2 2025 Q1 · 100 kPa, x=0.90','UP-2 2025 Q1 · 100 kPa, x=0.90'],{p:'100',s:'6.753182'}),
    historicalWater('up2-2025-2s',['UP-2 2025 Q1 · Keluar isentropik','UP-2 2025 Q1 · Isentropic outlet'],{p:'100',h:'2512.605',s:'6.923259'}),
    historicalWater('rankine-1',['UP-3 2024/2025 · Keadaan 1','UP-3 2024/2025 · State 1'],{p:'10000',T:'480',h:'3322.89',s:'6.53096'}),
    historicalWater('rankine-2',['UP-3 2024/2025 · Keadaan 2','UP-3 2024/2025 · State 2'],{p:'700',h:'2685.62',s:'6.53096'}),
    historicalWater('rankine-3-470',['UP-3 2024 · Setelah pemanasan ulang','UP-3 2024 · After reheat'],{p:'700',T:'470',h:'3417.79',s:'7.84670'}),
    historicalWater('rankine-3-440',['UP-3 2025 · Setelah pemanasan ulang','UP-3 2025 · After reheat'],{p:'700',T:'440',h:'3353.81'}),
    historicalWater('rankine-4',['UP-3 2024 · Keluar turbin rendah','UP-3 2024 · Low-pressure turbine outlet'],{p:'6',h:'2417.43',s:'7.84670'}),
    historicalWater('p6-f',['6 kPa · Cair jenuh, keadaan 5','6 kPa · Saturated liquid, state 5'],{p:'6',v:'0.00100645',h:'151.494'}),
    historicalWater('rankine-6',['UP-3 2024/2025 · Pompa isentropik penuh','UP-3 2024/2025 · Full isentropic pump'],{p:'10000',h:'161.51807'}),
    historicalWater('cycle-2025-1',['UP-1 2025 Q3 · Keadaan 1','UP-1 2025 Q3 · State 1'],{p:'500',T:'160',v:'0.383660',u:'2575.548'}),
    historicalWater('cycle-2025-2',['UP-1 2025 Q3 · Keadaan 2','UP-1 2025 Q3 · State 2'],{p:'1000',T:'562.781',v:'0.383660',u:'3232.517'}),
    historicalWater('cycle-2025-3',['UP-1 2025 Q3 · Keadaan 3','UP-1 2025 Q3 · State 3'],{p:'1000',T:'179.886',v:'0.194349',u:'2582.771'}),
    historicalWater('cycle-2025-4',['UP-1 2025 Q3 · Keadaan 4','UP-1 2025 Q3 · State 4'],{p:'618.139',T:'160',v:'0.194349',u:'1871.405'}),
  ],
  sources: [modelSource],
  notes: [if97Note, [
    'Presisi mengikuti pembahasan. Keadaan 3 MPa, 400°C memakai h=3231.571; soal pencampur menulisnya sebagai 3231.57. Tabel keadaan yang memuat hasil suatu soal tersedia saat belajar, bukan sebagai bantuan mock yang sedang dikerjakan.',
    'Precision follows the solutions. At 3 MPa and 400°C, h=3231.571; the mixing problem rounds it to 3231.57. State tables containing problem results are study aids, not aids during an active mock.',
  ]],
});

const refrigerantColumns: TableColumn[] = [{id:'p',label:'$p$',unit:units.pressure},{id:'T',label:'$T$',unit:units.celsius},
  {id:'h',label:'$h$',unit:units.energy},{id:'s',label:'$s$',unit:units.entropy}];
function refrigerantRow(id: string, label: Pair, state: PropertyState): TableRow {
  const full = propertyRow(id,label,state);
  return {...full,values:{p:full.values.p,T:full.values.T,h:full.values.h,s:full.values.s}};
}
const iirNote: Pair = [
  'R-134a memakai HEOS dengan acuan IIR: cair jenuh 0°C memiliki h=200 kJ/kg dan s=1 kJ/(kg K). Jangan campur dengan entalpi tabel kuliah atau acuan ASHRAE.',
  'R-134a uses HEOS with the IIR reference: saturated liquid at 0°C has h=200 kJ/kg and s=1 kJ/(kg K). Do not mix these values with the lecture-table or ASHRAE enthalpies.',
];
add({
  id:'termo-r134a-mock-valve',title:['R-134a · Data model katup mock UP-1','R-134a · Model data for the UP-1 mock valve'],
  presentation:'inline',provenance:'model-data',rowLabel:['Keadaan','State'],columns:refrigerantColumns,
  rows:[refrigerantRow('f',['1.2 MPa · Cair jenuh','1.2 MPa · Saturated liquid'],d.up1q1.f),
    refrigerantRow('g',['1.2 MPa · Uap jenuh','1.2 MPa · Saturated vapor'],d.up1q1.g),
    refrigerantRow('exit',['Sampel keluar','Sample outlet'],d.up1q1.exit)],
  sources:[modelSource],notes:[iirNote],
});
add({
  id:'termo-r134a-mock-cycle',title:['R-134a · Data model siklus mock UP-3','R-134a · Model data for the UP-3 mock cycle'],
  presentation:'inline',provenance:'model-data',rowLabel:['Keadaan','State'],columns:refrigerantColumns,
  rows:[refrigerantRow('s1',['1 · Uap jenuh','1 · Saturated vapor'],d.up3q4.s1),
    refrigerantRow('s2',['2 · Keluar aktual','2 · Actual outlet'],d.up3q4.s2),
    refrigerantRow('s2s',['2s · Acuan isentropik','2s · Isentropic reference'],d.up3q4.s2s),
    refrigerantRow('s3',['3 · Cair jenuh','3 · Saturated liquid'],d.up3q4.s3)],
  sources:[modelSource],notes:[iirNote],
});
add({
  id:'termo-refrigerants-ashrae',title:['Refrigeran · Nilai ASHRAE dalam Btu/lb','Refrigerants · ASHRAE values in Btu/lb'],
  presentation:'inline',provenance:'model-data',rowLabel:['Zat dan keadaan','Fluid and state'],
  columns:[{id:'p',label:'$p$',unit:'$\\mathrm{psi}$'},{id:'T',label:'$T$',unit:'$^\\circ\\mathrm F$'},{id:'h',label:'$h$',unit:'$\\mathrm{Btu/lb}$'}],
  rows:[
    {id:'r22-g',label:['R22 · Uap jenuh, UP-1 2024 Q5','R22 · Saturated vapor, UP-1 2024 Q5'],values:{p:'120',T:'61.94',h:'109.965'}},
    {id:'r22-f',label:['R22 · Cair jenuh, UP-1 2024 Q5','R22 · Saturated liquid, UP-1 2024 Q5'],values:{p:'225',T:'—',h:'41.009'}},
    {id:'r134a-exit',label:['R134a · Sampel keluar, UP-1 2025 Q1','R134a · Sample outlet, UP-1 2025 Q1'],values:{p:'15',T:'70',h:'117.387'}},
    {id:'r134a-f',label:['R134a · Cair jenuh, UP-1 2025 Q1','R134a · Saturated liquid, UP-1 2025 Q1'],values:{p:'200',T:'—',h:'54.300'}},
    {id:'r134a-g',label:['R134a · Uap jenuh, UP-1 2025 Q1','R134a · Saturated vapor, UP-1 2025 Q1'],values:{p:'200',T:'—',h:'118.633'}},
  ],
  sources:[modelSource],notes:[
    ['Acuan ASHRAE menetapkan h=s=0 pada cair jenuh −40°C untuk masing-masing zat. Nilai model mengikuti pembahasan, bukan tabel dosen.',
     'The ASHRAE reference sets h=s=0 for saturated liquid at −40°C for each fluid. These model values follow the solutions, not a lecturer-provided table.'],
    ['Entalpi keluar kompresor R22 sebesar 130 Btu/lb adalah data soal dan tetap dipakai bersama acuan yang dinyatakan pada pembahasan.',
     'The R22 compressor outlet enthalpy of 130 Btu/lb is supplied by the problem and remains paired with the reference stated in its solution.'],
  ],
});

add({
  id:'termo-practice-gas',title:['Gas ideal latihan · Koefisien model mock','Practice ideal gas · Mock model coefficients'],
  description:['Model khusus mock: $c_p(T)=a+bT$ dan $c_v(T)=c_p(T)-R$.','Mock-specific model: $c_p(T)=a+bT$ and $c_v(T)=c_p(T)-R$.'],
  presentation:'inline',provenance:'model-data',rowLabel:['Koefisien','Coefficient'],
  columns:[{id:'value',label:['Nilai','Value']}],
  rows:[
    {id:'a',label:['$a$ · kJ/(kg K)','$a$ · kJ/(kg K)'],values:{value:'0.960'}},
    {id:'b',label:['$b$ · kJ/(kg K²)','$b$ · kJ/(kg K²)'],values:{value:'0.000150'}},
    {id:'R',label:['$R$ · kJ/(kg K)','$R$ · kJ/(kg K)'],values:{value:'0.287'}},
  ],
  sources:[authoredSource],notes:[
    ['T memakai kelvin. Koefisien ini mendefinisikan gas latihan; jangan menyebutnya tabel udara nyata atau mencampurnya dengan A-20, A-21, atau sifat udara HEOS.',
     'T is in kelvin. These coefficients define a practice gas; they are not a real-air table and must not be mixed with A-20, A-21, or HEOS air properties.'],
  ],
});
add({
  id:'termo-air-model-check',title:['Udara · Nilai pembanding model sifat','Air · Property-model comparison values'],
  presentation:'inline',provenance:'model-data',rowLabel:['Konteks','Context'],
  columns:[{id:'p',label:'$p$',unit:units.pressure},{id:'T',label:'$T$',unit:units.temperature},{id:'Z',label:'$Z$'}],
  rows:[
    {id:'historical-1',label:['UP-1 2025 Q2 · Keadaan 1','UP-1 2025 Q2 · State 1'],values:{p:'1000',T:'400',Z:'1.00196'}},
    {id:'historical-2',label:['UP-1 2025 Q2 · Keadaan 2','UP-1 2025 Q2 · State 2'],values:{p:'5000',T:'450',Z:'1.01605'}},
    {id:'historical-3',label:['UP-1 2025 Q2 · Setelah pendinginan','UP-1 2025 Q2 · After cooling'],values:{p:'3256.49',T:'300',Z:'0.99262'}},
    {id:'mock-1',label:['Mock UP-1 Q2 · Keadaan 1','Mock UP-1 Q2 · State 1'],values:{p:'800',T:'350',Z:'1.00021'}},
    {id:'mock-2',label:['Mock UP-1 Q2 · Keadaan 2','Mock UP-1 Q2 · State 2'],values:{p:'4000',T:'440',Z:'1.01202'}},
  ],
  sources:[modelSource],notes:[
    ['Z berasal dari HEOS Air dan dipakai untuk menilai pendekatan gas ideal. Kolom tekanan memakai tekanan absolut.',
     'Z comes from HEOS Air and is used to assess the ideal-gas approximation. Pressures are absolute.'],
  ],
});

add({
  id:'termo-moist-air-saturation',title:['Udara lembap · Tekanan jenuh air yang dipakai','Moist air · Water saturation pressures used'],
  presentation:'sheet',provenance:'model-data',rowLabel:['Pemakaian dan model','Use and model'],
  columns:[{id:'T',label:'$T$',unit:units.celsius},{id:'psat',label:'$p_{\\mathrm{sat}}$',unit:units.pressure}],
  rows:[
    {id:'t14-if97',label:['Mock UAS Q2 · IF97','Mock final Q2 · IF97'],values:{T:'14',psat:number(d.up4q2.psat14,6)}},
    {id:'t15-heos',label:['UAS 2025 Q2 · HEOS','Final 2025 Q2 · HEOS'],values:{T:'15',psat:'1.70579'}},
    {id:'t24-heos',label:['UAS 2024 Q3 · HEOS','Final 2024 Q3 · HEOS'],values:{T:'24',psat:'2.98580'}},
    {id:'t30-if97',label:['Contoh materi · IF97','Material example · IF97'],values:{T:'30',psat:'4.2467'}},
    {id:'t30-heos',label:['UAS 2025 Q1 · HEOS','Final 2025 Q1 · HEOS'],values:{T:'30',psat:'4.24697'}},
    {id:'t32-if97',label:['Mock UAS Q1 · IF97','Mock final Q1 · IF97'],values:{T:'32',psat:number(d.up4q1.psat32,6)}},
    {id:'t34-if97',label:['Mock UAS Q2 · IF97','Mock final Q2 · IF97'],values:{T:'34',psat:number(d.up4q2.psat34,6)}},
    {id:'t35-heos',label:['UAS 2025 Q2 · HEOS','Final 2025 Q2 · HEOS'],values:{T:'35',psat:'5.62902'}},
    {id:'t40-heos',label:['UAS 2024 Q3 · HEOS','Final 2024 Q3 · HEOS'],values:{T:'40',psat:'7.38494'}},
  ],
  sources:[modelSource],notes:[
    ['Nilai ini merupakan hasil model tambahan yang sudah dipakai pada konteks masing-masing. Baris 30°C dibedakan karena contoh materi memakai IF97, sedangkan pembahasan ujian memakai HEOS; selisihnya kecil tetapi angkanya tidak dipertukarkan.',
     'These model values already appear in their respective solutions. The 30°C rows are separate because the material example uses IF97 and the historical solution uses HEOS; the difference is small, but the values are not interchanged.'],
    ['Tabel ini memuat tekanan jenuh air, bukan tekanan parsial uap dalam udara. Hitung tekanan parsial dari $p_v=\\phi p_{\\mathrm{sat}}$.',
     'This table contains water saturation pressure, not the vapor partial pressure in air. Calculate partial pressure from $p_v=\\phi p_{\\mathrm{sat}}$.'],
  ],
});
add({
  id:'termo-moist-air-constants',title:['Udara lembap · Konstanta pendekatan','Moist air · Approximation constants'],
  presentation:'inline',provenance:'model-data',rowLabel:['Besaran dan satuan','Quantity and unit'],
  columns:[{id:'value',label:['Nilai','Value']}],
  rows:[
    {id:'mass-ratio',label:['$M_v/M_{da}$ · Tanpa satuan','$M_v/M_{da}$ · Dimensionless'],values:{value:'0.622'}},
    {id:'Rda',label:['$R_{da}$ · kJ/(kg K)','$R_{da}$ · kJ/(kg K)'],values:{value:'0.287055'}},
    {id:'cpa',label:['$c_{p,da}$ · kJ/(kg K)','$c_{p,da}$ · kJ/(kg K)'],values:{value:'1.006'}},
    {id:'cpv',label:['$c_{p,v}$ · kJ/(kg K)','$c_{p,v}$ · kJ/(kg K)'],values:{value:'1.86'}},
    {id:'hg0',label:['$h_g(0^\\circ\\mathrm C)$ · kJ/kg','$h_g(0^\\circ\\mathrm C)$ · kJ/kg'],values:{value:'2501'}},
    {id:'volume-historical',label:['Koefisien volume · Ujian 2025','Volume coefficient · 2025 exam'],values:{value:'1.60786'}},
    {id:'volume-mock',label:['Koefisien volume · Mock','Volume coefficient · Mock'],values:{value:'1.6078'}},
    {id:'cl',label:['$c_l$ untuk kondensat mock · kJ/(kg K)','$c_l$ for mock condensate · kJ/(kg K)'],values:{value:'4.186'}},
  ],
  sources:[lecture('mixtures',[19,21,22],['Dasar hubungan campuran ideal dan entalpi udara lembap; angka pendekatan mengikuti pembahasan.','Basis for ideal-mixture and moist-air enthalpy relations; the approximation values follow the solutions.']),authoredSource],
  notes:[
    ['Untuk T dalam °C, $h=1.006T+\\omega(2501+1.86T)$ dalam kJ/kg udara kering. Pendekatan dekat suhu ruang ini tidak menjadi pengganti umum tabel uap.',
     'For T in °C, $h=1.006T+\\omega(2501+1.86T)$ in kJ/kg dry air. This near-room-temperature approximation is not a general replacement for steam tables.'],
    ['Acuan air cair menggunakan 0°C. Mock memakai $h_l\\approx4.186T_l$; soal lama memakai nilai sifat cair tambahan yang tercantum pada pembahasan.',
     'Liquid water is referenced to 0°C. The mock uses $h_l\\approx4.186T_l$; historical problems retain their stated supplemental liquid-property values.'],
  ],
});
add({
  id:'termo-condensate-values',title:['Kondensat · Entalpi cair yang dipakai','Condensate · Liquid enthalpies used'],
  presentation:'inline',provenance:'model-data',rowLabel:['Konteks dan cara hitung','Context and evaluation'],
  columns:[{id:'T',label:'$T_l$',unit:units.celsius},{id:'h',label:'$h_l$',unit:units.energy}],
  rows:[
    {id:'t14',label:['Mock UAS Q2 · $4.186T_l$','Mock final Q2 · $4.186T_l$'],values:{T:'14',h:'58.604'}},
    {id:'t15',label:['UAS 2025 Q2 · Sifat cair tambahan','Final 2025 Q2 · Supplemental liquid property'],values:{T:'15',h:'62.981'}},
    {id:'t24',label:['UAS 2024 Q3 · Sifat cair tambahan','Final 2024 Q3 · Supplemental liquid property'],values:{T:'24',h:'100.65'}},
  ],
  sources:[modelSource,authoredSource],notes:[
    ['Gunakan h cair bersama massa kondensat, bukan bersama seluruh massa udara lembap. Ketiga baris mempertahankan pendekatan yang dinyatakan pada soal masing-masing.',
     'Multiply liquid h by the condensate mass, not by the entire moist-air mass. Each row preserves the approximation stated in its own problem.'],
  ],
});

add({
  id:'termo-nist-formation',title:['Mock pembakaran · Entalpi pembentukan yang diberikan','Combustion mocks · Supplied formation enthalpies'],
  presentation:'inline',provenance:'problem-data',rowLabel:['Zat','Species'],
  columns:[{id:'hf',label:'$\\bar h_f^\\circ(298.15\\,\\mathrm K)$',unit:units.molarEnergy}],
  rows:[
    ['ch4','CH₄(g)','-74873.1'],['c2h6','C₂H₆(g)','-84680.0'],['co2','CO₂(g)','-393522.4'],
    ['h2og','H₂O(g)','-241826.4'],['o2','O₂(g)','0'],['n2','N₂(g)','0'],
  ].map(([id,label,hf])=>({id,label:[label,label],values:{hf}})),
  sources:nist,notes:[
    ['Angka ini menyalin data yang ditetapkan pada mock, dengan pilihan nilai NIST yang dinyatakan. Nilainya sedikit berbeda dari A-25 kuliah. Air produk berupa uap.',
     'The mocks supply these data using the stated NIST value selection. They differ slightly from lecture A-25. Product water is vapor.'],
    ['Unsur O₂ dan N₂ memiliki entalpi pembentukan nol pada keadaan acuannya; kenaikan entalpi akibat suhu tetap harus dihitung.',
     'Elemental O₂ and N₂ have zero formation enthalpy at their reference state; their sensible enthalpy changes must still be included.'],
  ],
});
add({
  id:'termo-nist-sensible',title:['Gas pembakaran · Kenaikan entalpi dari NIST','Combustion gases · NIST sensible enthalpy increments'],
  description:['Semua kolom menyatakan $\\bar h^\\circ(T)-\\bar h^\\circ(298.15\\,\\mathrm K)$.','Every gas column is $\\bar h^\\circ(T)-\\bar h^\\circ(298.15\\,\\mathrm K)$.'],
  presentation:'sheet',provenance:'model-data',
  columns:[{id:'T',label:'$T$',unit:units.temperature},{id:'co2',label:'CO₂',unit:units.molarEnergy},
    {id:'h2o',label:'H₂O(g)',unit:units.molarEnergy},{id:'o2',label:'O₂',unit:units.molarEnergy},{id:'n2',label:'N₂',unit:units.molarEnergy}],
  rows:rows(['T','co2','h2o','o2','n2'],[
    ['t350','350','—','—','1531.056','1511.082'],
    ['t850','850','25400.060','19955.131','17530.995','16626.810'],
    ['t92015','920.15','29102.62','22747.72','19935.07','18871.18'],
    ['t1200','1200','44474.41','34505.91','—','28108.14'],
    ['t2380877','2380.877','114605.64','92723.31','—','69942.16'],
  ]),
  sources:nist,notes:[
    ['Hasil hitung Shomate yang digunakan pada pembahasan; angka mengikuti presisi di langkahnya. Ini bukan tabel yang dicetak pada buku atau naskah ujian.',
     'Shomate calculations used in the solutions, at the precision shown in each step. The course author calculated these values; they do not reproduce a textbook or exam table.'],
    ['Baris 2380.877 K merupakan hasil pencarian suhu untuk UAS 2025 Q4. Baris ini bukan tebakan atau data awal.',
     'The 2380.877 K row is the solved temperature for final-exam 2025 Q4. It is not a trial row or given input.'],
  ],
});
add({
  id:'termo-nist-sensible-high',title:['Mock UAS · Entalpi produk untuk interpolasi suhu nyala','Final mock · Product enthalpies for flame-temperature interpolation'],
  description:['Kenaikan entalpi molar terhadap 298.15 K, dihitung dari Shomate NIST.','Molar enthalpy increments relative to 298.15 K, calculated from NIST Shomate equations.'],
  presentation:'inline',provenance:'model-data',
  columns:[{id:'T',label:'$T$',unit:units.temperature},{id:'co2',label:'$\\Delta\\bar h_{CO_2}$',unit:units.molarEnergy},
    {id:'h2o',label:'$\\Delta\\bar h_{H_2O(g)}$',unit:units.molarEnergy},{id:'n2',label:'$\\Delta\\bar h_{N_2}$',unit:units.molarEnergy}],
  rows:Object.entries(d.up4q4.table).map(([T,row])=>({id:'t'+T,values:{T,co2:number(row.CO2,3),h2o:number(row.H2O,3),n2:number(row.N2,3)}})),
  sources:nist.filter(source=>/CO2|H2O|N2/.test(source.label)),
  notes:[
    ['Reaksi memakai etana dan udara teoretis. Pada tiap baris, jumlahkan $2\\Delta\\bar h_{CO_2}+3\\Delta\\bar h_{H_2O}+13.16\\Delta\\bar h_{N_2}$. Lalu interpolasikan jumlahnya.',
     'For ethane with theoretical air, sum $2\\Delta\\bar h_{CO_2}+3\\Delta\\bar h_{H_2O}+13.16\\Delta\\bar h_{N_2}$ at each row before interpolating.'],
    ['Baris 2400 dan 2500 K mengapit target pada mock. Kedua baris tetap terlihat; hasil suhu akhir tidak disisipkan sebagai data sumber.',
     'Rows 2400 and 2500 K bracket the mock target. Both rows remain visible; the solved final temperature is not inserted as source data.'],
  ],
});

const exampleNote: Pair = ['Angka khusus contoh materi dan latihan pasangannya. Nilai ini bukan tabel sifat suatu zat nyata.',
  'Values for the material example and its matching practice task. They are not a real-substance property table.'];
add({
  id:'termo-example-two-phase',title:['Contoh dua fasa · Data zat latihan','Two-phase example · Practice-substance data'],
  presentation:'inline',provenance:'problem-data',rowLabel:['Keadaan','State'],
  columns:[{id:'v',label:'$v$',unit:units.volume},{id:'u',label:'$u$',unit:units.energy}],
  rows:[
    {id:'f',label:['Cair jenuh','Saturated liquid'],values:{v:'0.001',u:'500'}},
    {id:'g',label:['Uap jenuh','Saturated vapor'],values:{v:'0.500',u:'2500'}},
    {id:'mixture',label:['Campuran yang ditanya','Requested mixture'],values:{v:'0.200',u:'—'}},
  ],
  sources:[authoredSource],notes:[exampleNote],
});
for (const [suffix, title, values] of [
  ['flow',['Contoh turbin · Entalpi yang diberikan','Turbine example · Supplied enthalpies'],['3200','2700']],
  ['rankine',['Contoh Rankine · Entalpi yang diberikan','Rankine example · Supplied enthalpies'],['3200','2200','200','210']],
  ['refrigerator',['Contoh refrigerasi · Entalpi yang diberikan','Refrigeration example · Supplied enthalpies'],['395','430','250']],
] as Array<[string,Pair,string[]]>) {
  add({id:'termo-example-'+suffix,title,presentation:'inline',provenance:'problem-data',rowLabel:['Keadaan','State'],
    columns:[{id:'h',label:'$h$',unit:units.energy}],
    rows:values.map((h,i)=>({id:'s'+(i+1),label:[String(i+1),String(i+1)],values:{h}})),
    sources:[authoredSource],notes:[exampleNote]});
}
add({
  id:'termo-model-constants',title:['Konstanta yang dinyatakan dalam paket','Constants stated in this course'],
  presentation:'inline',provenance:'problem-data',rowLabel:['Besaran dan pemakaian','Quantity and use'],
  columns:[{id:'value',label:['Nilai','Value']}],
  rows:[
    {id:'g',label:['$g$ · m/s² · Model hidrostatik','$g$ · m/s² · Hydrostatic model'],values:{value:'9.81'}},
    {id:'airR',label:['$R_{air}$ · kJ/(kg K) · Model udara tambahan','$R_{air}$ · kJ/(kg K) · Supplemental air model'],values:{value:'0.287049'}},
    {id:'co2R',label:['$R_{CO_2}$ · kJ/(kg K) · Siklus CO₂ 2024','$R_{CO_2}$ · kJ/(kg K) · 2024 CO₂ cycle'],values:{value:'0.188924'}},
    {id:'liquid-v',label:['$v$ · m³/kg · Cairan latihan M10','$v$ · m³/kg · M10 practice liquid'],values:{value:'0.001'}},
    {id:'air-ratio',label:['$n_{N_2}/n_{O_2}$ · Udara kering latihan','$n_{N_2}/n_{O_2}$ · Practice dry-air model'],values:{value:'3.76'}},
    {id:'TR',label:['1 TR · kJ/min · Soal refrigerasi','1 TR · kJ/min · Refrigeration problems'],values:{value:'211'}},
  ],
  sources:[authoredSource,modelSource,lecture('up32025',[1],['Konversi 1 ton refrigerasi = 211 kJ/min tertulis pada soal 4.','Problem 4 explicitly supplies 1 ton of refrigeration = 211 kJ/min.'])],
  notes:[['Pilih baris yang sesuai konteks. Angka ini mencakup konstanta model dan pembulatan yang dinyatakan, bukan satu tabel sifat universal.',
    'Use the row for the stated context. These include model constants and specified rounding, not one universal property table.']],
});

add({
  id: 'termo-r134a-lecture', title: ['R-134a · Tabel keadaan contoh kuliah', 'R-134a · Lecture-example state table'],
  description: ['Keadaan ini sama dengan soal refrigerasi UP-3 tahun 2024 dan 2025.', 'These states match the 2024 and 2025 UP-3 refrigeration problems.'],
  presentation: 'inline', provenance: 'source-excerpt', rowLabel: ['Keadaan', 'State'],
  columns: [{id:'T',label:'$T$',unit:units.celsius},{id:'p',label:'$p$',unit:'$\\mathrm{bar}$'},
    {id:'h',label:'$h$',unit:units.energy},{id:'s',label:'$s$',unit:units.entropy}],
  rows: [
    {id:'s1',label:['1 · Uap jenuh','1 · Saturated vapor'],values:{T:'-8',p:'2.1704',h:'242.54',s:'0.9239'}},
    {id:'s2',label:['2 · Keluar kompresor','2 · Compressor outlet'],values:{T:'50',p:'10',h:'280.19',s:'—'}},
    {id:'s3',label:['3 · Cair jenuh','3 · Saturated liquid'],values:{T:'—',p:'10',h:'105.29',s:'—'}},
    {id:'s4',label:['4 · Keluar katup','4 · Valve outlet'],values:{T:'—',p:'2.1704',h:'105.29',s:'—'}},
    {id:'s2s',label:['2s · Acuan isentropik','2s · Isentropic reference'],values:{T:'—',p:'10',h:'274.18',s:'0.9239'}},
  ],
  sources: [lecture('refrigeration',[22],['Empat keadaan pada tabel slide; keadaan 2s berasal dari hasil interpolasi yang tertulis di bagian (b).','Four states from the slide table; state 2s uses the interpolation result printed in part (b).'])],
  notes: [
    ['Pertahankan acuan entalpi dan entropi tabel kuliah ini. Nilainya berbeda dari HEOS/IIR pada mock dan ASHRAE pada soal bersatuan Btu/lb.',
     'Keep this lecture table’s enthalpy and entropy reference. Its values differ from the mock HEOS/IIR data and the ASHRAE data in Btu/lb problems.'],
    ['Slide tidak menampilkan dua baris A-12 pembatas untuk 2s. Nilai 274.18 disajikan sebagai hasil pada sumber, tanpa menciptakan baris tabel yang tidak tersedia.',
     'The slide does not show the two A-12 rows bracketing state 2s. The value 274.18 is a source-provided result; missing table rows are not invented.'],
  ],
});
add({
  id: 'termo-mixture-entropy', title: ['O₂ dan CO₂ · Data entropi contoh nosel', 'O₂ and CO₂ · Nozzle-example entropy data'],
  presentation: 'inline', provenance: 'source-excerpt',
  columns: [{id:'T',label:'$T$',unit:units.temperature},{id:'o2',label:'$\\bar s^\\circ_{O_2}$',unit:units.molarEntropy},
    {id:'co2',label:'$\\bar s^\\circ_{CO_2}$',unit:units.molarEntropy},{id:'F',label:'$F(T)$',unit:units.molarEntropy}],
  rows: rows(['T','o2','co2','F'],[
    ['t510','510','221.206','235.700','232.80'],['t520','520','221.812','236.575','233.62'],
    ['t5176','517.6','221.667','236.365','—'],['t700','700','231.358','250.663','—'],
  ]),
  sources: [lecture('mixtures',[12,13],['Sifat A-23 yang dikutip pada contoh nosel. Kedua batas 510 dan 520 K tercetak di hlm. 13.',
    'A-23 properties quoted in the nozzle example. Both bounds, 510 and 520 K, are printed on page 13.'])],
  notes: [
    ['$F(T)=0.2\\bar s^\\circ_{O_2}+0.8\\bar s^\\circ_{CO_2}$. Dua nilai F mengikuti pembulatan sumber. Target contoh adalah 233.42 kJ/(kmol K).',
     '$F(T)=0.2\\bar s^\\circ_{O_2}+0.8\\bar s^\\circ_{CO_2}$. The two F values retain the source rounding. The example target is 233.42 kJ/(kmol K).'],
    ['Baris 517.6 K adalah hasil evaluasi sumber, bukan baris pembatas. Tanda pisah menandai sel yang tidak dicantumkan sumber.',
     'The 517.6 K row is the source evaluation result, not a bracketing row. Dashes preserve cells not tabulated in the source.'],
  ],
});

// Usages refer to stable lesson/step IDs. A highlight is a list of exact cells,
// not an entire row. The question-level copies are review-only in shared UI.
const selected = (tableId: string, rowIds: string[], columns: string[], caption: Pair) =>
  use(tableId, cells(rowIds, ...columns), caption);
const propertyCaption: Pair = ['Sel ini memasok sifat pada langkah ini.', 'These cells supply the properties used in this step.'];
const statedCaption: Pair = ['Pakai nilai yang dinyatakan pada contoh ini.', 'Use the values stated for this example.'];
const molarCaption: Pair = ['Kalikan entalpi tiap zat dengan jumlah kmol zat itu pada basis reaksi.', 'Multiply each species enthalpy by its kmol amount on the reaction basis.'];

// Materials and their matching practice essays.
for (const suffix of ['material','practice']) {
  onItem('termo-m01-'+suffix,selected('termo-model-constants',['g'],['value'],['Konstanta gravitasi pada manometer.', 'Gravity used in the manometer model.']));
  onItem('termo-m03-'+suffix,selected('termo-example-two-phase',['f','g','mixture'],['v','u'],statedCaption));
  onItem('termo-m04-'+suffix,selected('termo-example-flow',['s1','s2'],['h'],statedCaption));
  onItem('termo-m05-'+suffix,selected('termo-moran-a20-air',['t300'],['cv'],[
    'Contoh memilih $c_v=0.718$ sebagai nilai tetap selama pemanasan. Ini asumsi contoh, bukan klaim bahwa $c_v$ tidak berubah.',
    'The example selects $c_v=0.718$ as a constant during heating. This example assumption does not imply that $c_v$ cannot vary.',
  ]));
  onItem('termo-m07-'+suffix,selected('termo-example-rankine',['s1','s2','s3','s4'],['h'],statedCaption));
  onItem('termo-m08-'+suffix,selected('termo-moran-a20-air',['t300'],['k'],[
    'Contoh Otto memakai $k=1.4$ tetap. Jangan bawa asumsi itu ke soal dengan kalor jenis berubah.',
    'The Otto example uses constant $k=1.4$. Do not carry that assumption into a variable-specific-heat problem.',
  ]));
  onItem('termo-m09-'+suffix,selected('termo-example-refrigerator',['s1','s2','s3'],['h'],statedCaption));
  onItem('termo-m10-'+suffix,selected('termo-model-constants',['liquid-v'],['value'],statedCaption));
  onItem('termo-m11-'+suffix,
    selected('termo-moist-air-saturation',['t30-if97'],['T','psat'],propertyCaption),
    selected('termo-moist-air-constants',['mass-ratio'],['value'],['Rasio massa molekul mengubah rasio tekanan menjadi rasio massa.', 'The molar-mass ratio converts a pressure ratio into a mass ratio.']));
  onItem('termo-m12-'+suffix,selected('termo-model-constants',['air-ratio'],['value'],[
    'Model udara kering menyertakan 3.76 kmol N₂ per kmol O₂.', 'The dry-air model includes 3.76 kmol N₂ per kmol O₂.',
  ]));
}
onItem('termo-m03-material',
  selected('termo-moran-a4',['p1-200','p1-240'],['p','T','v'],[
    'Contoh interpolasi pada halaman ini memakai dua baris pada 1 MPa: 200°C dan 240°C. Keduanya mengapit 215°C.',
    'The interpolation example on this page uses both 1 MPa rows: 200°C and 240°C. Together they bracket 215°C.',
  ]),
  selected('termo-moran-a2',['t100'],['T','vf','vg'],[
    'Contoh air pada 100°C dan kualitas 0.9 memakai kedua batas volume spesifik dari baris yang sama.',
    'The water example at 100°C and quality 0.9 uses both specific-volume bounds from the same row.',
  ]));
onItem('termo-m08-material',use('termo-moran-a21',[],[
  'Cuplikan koefisien menunjukkan bentuk $c_p(T)$ untuk gas yang tercantum. Tidak ada baris udara pada cuplikan ini.',
  'This coefficient excerpt shows the $c_p(T)$ form for the listed gases. The excerpt contains no air row.',
]));
onItem('termo-m12-material',use('termo-moran-a25',[],[
  'Pilih zat dan fasa sebelum membaca entalpi pembentukan. Contoh reaksi pada materi ini tidak memerlukan nilai entalpi.',
  'Choose the species and phase before reading formation enthalpy. The reaction example on this material page does not require enthalpy values.',
]));

additions['termo-m03-material'] = [
  '**KNOWN:** Uap air berada pada 1 MPa dan 215°C.\n\n**FIND:** Volume spesifik dari cuplikan A-4.\n\n**SCHEMATIC:** Pada grafik $v-T$ untuk 1 MPa, letakkan 215°C di antara titik 200°C dan 240°C.\n\n**GIVEN DATA:** Dua baris sumber memberi $v_{200}=0.2060$ dan $v_{240}=0.2275\\,\\mathrm{m^3/kg}$. Buka tabel A-4; kedua baris dan kolom yang dipakai sudah ditandai.\n\n**ENGINEERING MODELS:** Keadaan berada di daerah uap panas lanjut karena 215°C melebihi suhu jenuh 179.91°C pada tabel. Kita mendekati $v(T)$ dengan garis lurus hanya di antara dua baris itu.\n\n**ANALYSIS:**\n\n$$v(215)\\approx0.2060+\\frac{215-200}{240-200}(0.2275-0.2060)=0.2140625\\approx0.2141\\,\\mathrm{m^3/kg}.$$\n\nHasil terletak di antara kedua nilai pembatas. Jangan menginterpolasi melintasi batas fasa.\n\nContoh pada halaman PDF 14 memakai air jenuh 100°C dengan $x=0.9$. Gunakan $v_f=0.0010435$ dan $v_g=1.673\\,\\mathrm{m^3/kg}$ dari A-2:\n\n$$v=(1-x)v_f+xv_g=1.50580435\\approx1.506\\,\\mathrm{m^3/kg}.$$\n\nIni rata-rata berdasarkan **massa dua fasa**, bukan interpolasi suhu. Baris 100°C menyorot kedua kolom volume. [Sumber: Chapter 3, halaman PDF 12 dan 14](https://drive.google.com/file/d/1no7MayH0xkGZQKMD5dJ1A5MCqDhGPT5v/view).',
  '**KNOWN:** Water vapor is at 1 MPa and 215°C.\n\n**FIND:** Specific volume from the A-4 excerpt.\n\n**SCHEMATIC:** On the 1 MPa $v-T$ graph, place 215°C between the points at 200°C and 240°C.\n\n**GIVEN DATA:** The source rows give $v_{200}=0.2060$ and $v_{240}=0.2275\\,\\mathrm{m^3/kg}$. Open A-4; both rows and the used columns are marked.\n\n**ENGINEERING MODELS:** The state is superheated because 215°C exceeds the tabulated saturation temperature of 179.91°C. Approximate $v(T)$ by a straight line only between these two rows.\n\n**ANALYSIS:**\n\n$$v(215)\\approx0.2060+\\frac{215-200}{240-200}(0.2275-0.2060)=0.2140625\\approx0.2141\\,\\mathrm{m^3/kg}.$$\n\nThe result lies between the two bounds. Do not interpolate across a phase boundary.\n\nThe example on PDF page 14 uses saturated water at 100°C with $x=0.9$. Use $v_f=0.0010435$ and $v_g=1.673\\,\\mathrm{m^3/kg}$ from A-2:\n\n$$v=(1-x)v_f+xv_g=1.50580435\\approx1.506\\,\\mathrm{m^3/kg}.$$\n\nThis average uses **the masses of the two phases** as weights. It does not interpolate temperature. The 100°C row marks both volume columns. [Source: Chapter 3, PDF pages 12 and 14](https://drive.google.com/file/d/1no7MayH0xkGZQKMD5dJ1A5MCqDhGPT5v/view).',
];

// Historical water/steam solutions.
const historical = (rows: string[], columns: string[], caption = propertyCaption) =>
  selected('termo-if97-historical',rows,columns,caption);
onStep('termo-2024-up1-q3','termo-2024-up1-q3-s2',historical(['t150-f','t150-g'],['v'],[
  'Dua fasa berada pada suhu yang sama. Gunakan volume spesifik cair untuk massa cair dan volume spesifik uap untuk massa uap.',
  'Both phases are at the same temperature. Use liquid specific volume for liquid mass and vapor specific volume for vapor mass.',
]));
onStep('termo-2023-up3-q1','termo-2023-up3-q1-s1',historical(['p4mpa-600','p20-g'],['p','T','h']));
onStep('termo-2023-up3-q1','termo-2023-up3-q1-s2',historical(['p4mpa-600','p20-g'],['h']));
onStep('termo-2023-up3-q2','termo-2023-up3-q2-s2',historical(['p3mpa-400','p70-40'],['h']));
onStep('termo-2023-up3-q2','termo-2023-up3-q2-s3',historical(['p150-f','p150-g'],['T','h']));
onStep('termo-2023-up4-q3','termo-2023-up4-q3-s1',historical(['up4-2023-in','up4-2023-2s'],['h','s']));
onStep('termo-2023-up4-q3','termo-2023-up4-q3-s3',historical(['up4-2023-in','up4-2023-2'],['h','s']));
onStep('termo-2024-up2-q3','termo-2024-up2-q3-s1',historical(['p8mpa-600','up2-2024-2'],['h','s']));
onStep('termo-2024-up2-q3','termo-2024-up2-q3-s2',historical(['p8mpa-600','up2-2024-2','up2-2024-2s'],['h']));
onStep('termo-2024-up2-q3','termo-2024-up2-q3-s3',historical(['p8mpa-600','up2-2024-2'],['s']));
onStep('termo-2025-up2-q1','termo-2025-up2-q1-s1',historical(['p3mpa-400'],['h','s']));
onStep('termo-2025-up2-q1','termo-2025-up2-q1-s2',historical(['p3mpa-400','up2-2025-a'],['s']));
onStep('termo-2025-up2-q1','termo-2025-up2-q1-s3',historical(['p3mpa-400','p100-g'],['h','s']));
onStep('termo-2025-up2-q1','termo-2025-up2-q1-s4',historical(['p3mpa-400','p100-g','up2-2025-2s'],['h']));
for (const [id,reheat] of [['termo-2024-up3-q2','rankine-3-470'],['termo-2025-up3-q3','rankine-3-440']]) {
  onStep(id,'s2',historical(['rankine-1','rankine-2'],['p','h','s']));
  onStep(id,'s3',use('termo-if97-historical',[
    {rowId:'p6-f',columnIds:['p','v','h']},{rowId:'rankine-6',columnIds:['p','h']},
  ],['Keadaan 6 memakai hitungan isentropik penuh; teks juga membandingkan pendekatan $v\\Delta p$.','State 6 retains the full isentropic calculation; the text also compares $v\\Delta p$.']));
  onStep(id,'s4',historical(['rankine-1','rankine-2',reheat,'rankine-6'],['h']));
}
onStep('termo-2024-up3-q2','s5',historical(['rankine-1','rankine-2','rankine-3-470','rankine-4','p6-f','rankine-6'],['h']));
onStep('termo-2025-up1-q3','termo-2025-up1-q3-s1',historical(['cycle-2025-1','cycle-2025-2','cycle-2025-3','cycle-2025-4'],['p','T','v']));
onStep('termo-2025-up1-q3','termo-2025-up1-q3-s3',historical(['cycle-2025-1','cycle-2025-2','cycle-2025-3','cycle-2025-4'],['u']));

// Historical refrigerants retain their own enthalpy references.
for (const id of ['termo-2024-up3-q4','termo-2025-up3-q4']) {
  onItem(id,selected('termo-r134a-lecture',['s1','s2','s3','s4','s2s'],['p','T','h','s'],[
    'Tabel kuliah menggunakan keadaan yang sama. Tanda pisah menandai nilai yang tidak dicantumkan sumber.',
    'The lecture table uses the same states. A dash means that the source does not supply that value.',
  ]));
  onStep(id,'s1',selected('termo-r134a-lecture',['s1','s2','s3','s4','s2s'],['h','s'],propertyCaption));
  onStep(id,'s2',selected('termo-r134a-lecture',['s1','s2','s2s'],['h'],propertyCaption));
  onStep(id,'s3',selected('termo-r134a-lecture',['s1','s2','s4'],['h'],propertyCaption),
    selected('termo-model-constants',['TR'],['value'],['Konversi kapasitas mengikuti angka dalam soal.', 'The capacity conversion uses the value supplied by the exam.']));
  onStep(id,'s4',selected('termo-r134a-lecture',['s2','s3'],['h'],propertyCaption));
}
onAllSteps('termo-2024-up1-q5',['termo-2024-up1-q5-s1','termo-2024-up1-q5-s2'],
  selected('termo-refrigerants-ashrae',['r22-g','r22-f'],['h'],propertyCaption));
onStep('termo-2024-up1-q5','termo-2024-up1-q5-s3',selected('termo-refrigerants-ashrae',['r22-g'],['h'],[
  'h masuk berasal dari model ASHRAE; h keluar 130 Btu/lb berasal dari soal.', 'Inlet h uses the ASHRAE model; outlet h=130 Btu/lb is supplied by the problem.',
]));
onAllSteps('termo-2025-up1-q1',['termo-2025-up1-q1-s2','termo-2025-up1-q1-s3'],
  selected('termo-refrigerants-ashrae',['r134a-exit','r134a-f','r134a-g'],['h'],propertyCaption));
onAllSteps('termo-2025-up1-q2',['termo-2025-up1-q2-s1','termo-2025-up1-q2-s2'],
  selected('termo-air-model-check',['historical-1','historical-2'],['p','T','Z'],propertyCaption));
onStep('termo-2025-up1-q2','termo-2025-up1-q2-s4',selected('termo-air-model-check',['historical-3'],['p','T','Z'],propertyCaption));
onAllSteps('termo-2024-up2-q4',['termo-2024-up2-q4-s1','termo-2024-up2-q4-s2'],
  selected('termo-moran-a20-air',['t300'],['cp'],['Pembahasan memilih kalor jenis tetap mendekati 300 K.', 'The solution chooses a constant specific heat near 300 K.']));
onStep('termo-2024-up1-q4','termo-2024-up1-q4-s1',selected('termo-model-constants',['co2R'],['value'],propertyCaption));
onStep('termo-2025-up3-q1','s1',selected('termo-model-constants',['airR'],['value'],propertyCaption));

// Two real source rows, and no solved-temperature row, bound interpolation.
onStep('termo-2024-up4-q2','s1',selected('termo-mixture-entropy',['t700'],['T','o2','co2'],propertyCaption));
onStep('termo-2024-up4-q2','s2',selected('termo-mixture-entropy',['t510','t520'],['T','o2','co2','F'],[
  'Dua evaluasi sumber mengapit target F=233.42. Gunakan kedua baris ini.', 'The two source evaluations bracket F=233.42. Use both rows.',
]));
onStep('termo-2024-up4-q2','s3',use('termo-mixture-entropy',[
  ...cells(['t510','t520'],'T','F'),...cells(['t5176'],'T','o2','co2'),
],['Interpolasi memakai 510 dan 520 K; baris 517.6 K hanya memeriksa hasil evaluasi ketiga.',
  'Interpolation uses 510 and 520 K; the 517.6 K row checks the third evaluation only.']));

const saturation = (rowIds: string[]) => selected('termo-moist-air-saturation',rowIds,['T','psat'],propertyCaption);
const moist = (rowIds: string[]) => selected('termo-moist-air-constants',rowIds,['value'],propertyCaption);
onStep('termo-2024-up4-q3','s1',saturation(['t40-heos']),moist(['mass-ratio']));
onStep('termo-2024-up4-q3','s3',saturation(['t24-heos']),moist(['mass-ratio']));
onStep('termo-2024-up4-q3','s4',moist(['cpa','cpv','hg0']));
onStep('termo-2024-up4-q3','s5',selected('termo-condensate-values',['t24'],['T','h'],propertyCaption));
onStep('termo-2025-up4-q1','s1',saturation(['t30-heos']),moist(['mass-ratio']));
onStep('termo-2025-up4-q1','s2',moist(['Rda','volume-historical']));
onAllSteps('termo-2025-up4-q1',['s3','s4'],moist(['cpa','cpv','hg0']));
onStep('termo-2025-up4-q2','s1',saturation(['t35-heos','t15-heos']),moist(['mass-ratio']));
onStep('termo-2025-up4-q2','s3',moist(['cpa','cpv','hg0']),selected('termo-condensate-values',['t15'],['T','h'],propertyCaption));
const formation = (rowIds: string[]) => selected('termo-moran-a25',rowIds,['hf'],molarCaption);
onItem('termo-2024-up4-q4',formation(['c8h18g','co2','h2og','o2','n2']));
onStep('termo-2024-up4-q4','s2',formation(['c8h18g','co2','h2og','o2','n2']),
  selected('termo-nist-sensible',['t1200'],['T','co2','h2o','n2'],molarCaption));
onStep('termo-2024-up4-q4','s4',selected('termo-moran-a25',['c8h18g'],['M'],[
  'Massa molar mengubah kmol bahan bakar menjadi kg.', 'Molar mass converts kmol of fuel into kg.',
]));
onItem('termo-2025-up4-q3',formation(['ch4','co2','h2og','o2','n2']));
onStep('termo-2025-up4-q3','s3',formation(['ch4','co2','h2og','o2','n2']),
  selected('termo-nist-sensible',['t92015'],['T','co2','h2o','o2','n2'],molarCaption));
onItem('termo-2025-up4-q4',formation(['c2h6','co2','h2og','o2','n2']));
onStep('termo-2025-up4-q4','s2',formation(['c2h6','co2','h2og','o2','n2']));
onStep('termo-2025-up4-q4','s3',selected('termo-nist-sensible',['t2380877'],['T','co2','h2o','n2'],[
  'Nilai ini memeriksa suhu hasil hitung; baris ini bukan batas interpolasi.', 'These values check the solved temperature; they are not interpolation bounds.',
]));

// Original mock essays: preserve question data and keys; add review references.
const mockWater = (rowIds: string[], columns: string[], caption = propertyCaption) =>
  selected('termo-if97-mock',rowIds,columns,caption);
onItem('termo-mock-up1-q1',selected('termo-r134a-mock-valve',['f','g','exit'],['h'],propertyCaption));
onStep('termo-mock-up1-q1','termo-mock-up1-q1-s0',selected('termo-r134a-mock-valve',['exit'],['h'],propertyCaption));
onStep('termo-mock-up1-q1','termo-mock-up1-q1-s2',selected('termo-r134a-mock-valve',['f','g','exit'],['h'],propertyCaption));
onItem('termo-mock-up1-q2',selected('termo-air-model-check',['mock-1','mock-2'],['p','T','Z'],propertyCaption));
onStep('termo-mock-up1-q2','termo-mock-up1-q2-s0',selected('termo-air-model-check',['mock-1','mock-2'],['Z'],propertyCaption));
onItem('termo-mock-up1-q3',mockWater(['up1-1','up1-2','p800-g','t150-f','t150-g'],['p','T','v','u','h']));
onStep('termo-mock-up1-q3','termo-mock-up1-q3-s0',mockWater(['up1-1','up1-2','p800-g'],['p','T','v']));
onStep('termo-mock-up1-q3','termo-mock-up1-q3-s1',mockWater(['p800-g','t150-f','t150-g'],['v','u'],[
  'Pada 150°C, dua batas jenuh memberi kualitas dan energi dalam melalui fraksi massa.',
  'At 150°C, both saturation bounds give quality and internal energy through the mass fraction.',
]));
onStep('termo-mock-up1-q3','termo-mock-up1-q3-s2',mockWater(['up1-1','up1-2','p800-g','t150-f','t150-g'],['u','h']));
onItem('termo-mock-up2-q1',mockWater(['up2-inlet','p100-f','p100-g'],['h','s']));
onStep('termo-mock-up2-q1','termo-mock-up2-q1-s0',mockWater(['up2-inlet','p100-f','p100-g'],['s']));
onStep('termo-mock-up2-q1','termo-mock-up2-q1-s1',mockWater(['up2-inlet','p100-f','p100-g'],['h','s']));
onStep('termo-mock-up2-q1','termo-mock-up2-q1-s2',mockWater(['up2-inlet','p100-g'],['h']));
for (const [id,steps] of [
  ['termo-mock-up2-q2',['s0','s1','s2','s3']],
  ['termo-mock-up3-q1',['s0','s1','s2']],
  ['termo-mock-up3-q2',['s0','s1','s2','s3']],
] as Array<[string,string[]]>) {
  const data = selected('termo-practice-gas',['a','b','R'],['value'],[
    'Koefisien ini menetapkan model yang sama dengan soal.', 'These coefficients define the same model as the question.',
  ]);
  onItem(id,data);
  onAllSteps(id,steps.map(step=>id+'-'+step),data);
}
onItem('termo-mock-up3-q3',mockWater(['up3-1','p800-f','p800-g','up3-3','p10-f','p10-g','up3-6'],['h','s']));
onStep('termo-mock-up3-q3','termo-mock-up3-q3-s0',mockWater(['up3-1','p800-f','p800-g','up3-3','p10-f','p10-g'],['h','s']));
onStep('termo-mock-up3-q3','termo-mock-up3-q3-s1',mockWater(['up3-1','p800-f','p800-g','up3-3','up3-6'],['h']));
onStep('termo-mock-up3-q3','termo-mock-up3-q3-s2',mockWater(['up3-1','p800-f','p800-g','up3-3','p10-f','p10-g','up3-6'],['h']));
onItem('termo-mock-up3-q4',selected('termo-r134a-mock-cycle',['s1','s2','s2s','s3'],['h','s'],propertyCaption));
onStep('termo-mock-up3-q4','termo-mock-up3-q4-s0',selected('termo-r134a-mock-cycle',['s1','s2','s2s'],['h','s'],propertyCaption));
onStep('termo-mock-up3-q4','termo-mock-up3-q4-s1',selected('termo-r134a-mock-cycle',['s1','s3'],['h'],propertyCaption),
  selected('termo-model-constants',['TR'],['value'],statedCaption));
onStep('termo-mock-up3-q4','termo-mock-up3-q4-s2',selected('termo-r134a-mock-cycle',['s1','s2','s3'],['h'],propertyCaption));
onItem('termo-mock-up4-q1',saturation(['t32-if97']),moist(['mass-ratio','Rda','volume-mock','cpa','cpv','hg0']));
onStep('termo-mock-up4-q1','termo-mock-up4-q1-s0',saturation(['t32-if97']),moist(['mass-ratio','Rda','volume-mock']));
onStep('termo-mock-up4-q1','termo-mock-up4-q1-s2',moist(['cpa','cpv','hg0']));
onItem('termo-mock-up4-q2',saturation(['t34-if97','t14-if97']),moist(['mass-ratio','cpa','cpv','hg0','cl']));
onStep('termo-mock-up4-q2','termo-mock-up4-q2-s0',saturation(['t34-if97','t14-if97']),moist(['mass-ratio']));
onStep('termo-mock-up4-q2','termo-mock-up4-q2-s2',moist(['cpa','cpv','hg0']),selected('termo-condensate-values',['t14'],['T','h'],propertyCaption));
const mockFormation = (rowIds: string[]) => selected('termo-nist-formation',rowIds,['hf'],molarCaption);
onItem('termo-mock-up4-q3',mockFormation(['ch4','co2','h2og','o2','n2']),
  selected('termo-nist-sensible',['t850'],['T','co2','h2o','o2','n2'],molarCaption));
onStep('termo-mock-up4-q3','termo-mock-up4-q3-s2',mockFormation(['ch4','co2','h2og','o2','n2']),
  selected('termo-nist-sensible',['t850'],['T','co2','h2o','o2','n2'],molarCaption));
onItem('termo-mock-up4-q4',mockFormation(['c2h6','co2','h2og','o2','n2']),
  selected('termo-nist-sensible',['t350'],['T','o2','n2'],molarCaption),
  use('termo-nist-sensible-high',[],['Data suhu produk pada soal.', 'Product-temperature data supplied in the question.']));
onStep('termo-mock-up4-q4','termo-mock-up4-q4-s1',mockFormation(['c2h6','co2','h2og','o2','n2']),
  selected('termo-nist-sensible',['t350'],['T','o2','n2'],molarCaption));
onStep('termo-mock-up4-q4','termo-mock-up4-q4-s2',selected('termo-nist-sensible-high',['t2400','t2500'],['T','co2','h2o','n2'],[
  'Dua baris mengapit target: 2400 dan 2500 K. Kalikan tiap kolom gas dengan koefisien reaksinya sebelum menginterpolasi.',
  'Two rows bracket the target: 2400 and 2500 K. Multiply each gas column by its reaction coefficient before interpolating.',
]));

export const referenceTables = tables;
export const referenceTableTranslations = translations;
export function withReferenceTables<T extends LessonItem>(items: T[]): T[] {
  return items.map(item => ({
    ...item,
    ...(itemUses[item.id] ? {referenceTables:itemUses[item.id].map(pair=>pair[0])} : {}),
    ...(item.kind === 'problem' ? {steps:item.steps.map(step=>({
      ...step,...(stepUses[item.id]?.[step.id] ? {referenceTables:stepUses[item.id][step.id].map(pair=>pair[0])} : {}),
    }))} : {}),
    ...(item.kind === 'material' && additions[item.id] ? {derivations:[
      ...(item.derivations??[]),{id:item.id+'-read-table',title:'Baca dan gunakan dua cuplikan tabel',content:additions[item.id][0]},
    ]} : {}),
  })) as T[];
}
export function withReferenceTableTranslations(source: Record<string, LessonTranslation>): Record<string, LessonTranslation> {
  return Object.fromEntries(Object.entries(source).map(([id,translation])=>[id,{
    ...translation,
    ...(itemUses[id] ? {referenceTables:itemUses[id].map(pair=>({caption:pair[1].caption}))} : {}),
    ...('steps' in translation && translation.steps ? {steps:translation.steps.map(step=>({
      ...step,...(stepUses[id]?.[step.id] ? {referenceTables:stepUses[id][step.id].map(pair=>({caption:pair[1].caption}))} : {}),
    }))} : {}),
    ...(additions[id] ? {derivations:[
      ...(('derivations' in translation ? translation.derivations : [])??[]),
      {id:id+'-read-table',title:'Read and use two table excerpts',content:additions[id][1]},
    ]} : {}),
  }]));
}
export function withMockReferenceTables(exams: MockExam[]): MockExam[] {
  return exams.map(exam=>({...exam,questions:exam.questions.map(question=>({
    ...question,...(question.solutionId && itemUses[question.solutionId] ? {
      referenceTables:itemUses[question.solutionId].map(pair=>pair[0]),
    } : {}),
  }))}));
}
export function withMockReferenceTableTranslations(source: Record<string, MockExamTranslation>): Record<string, MockExamTranslation> {
  return Object.fromEntries(Object.entries(source).map(([id,exam])=>[id,{
    ...exam,questions:exam.questions?.map(question=>{
      const solutionId=question.id.replace(/-question$/,'');
      return {...question,...(itemUses[solutionId] ? {
        referenceTables:itemUses[solutionId].map(pair=>({caption:pair[1].caption})),
      } : {})};
    }),
  }]));
}
