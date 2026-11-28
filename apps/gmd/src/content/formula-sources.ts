import type { FormulaSource, ProblemItem } from '@tutor/core';
import { mechanicsSpec } from '../simulations/spec';

// Page numbers below refer to the PDF pages, counted from 1. For a single-page
// exam photo, they retain the printed page number and the label says “foto”.
// Each entry is reviewed against that step. Do not replace this map with all
// references from sourceDetails: a source for data is not a source for a formula.
const materialFiles = {
  intro: ['11tqcS6DJzEqbM5USc2cFSHzbe5YLBR_w', 'Modul 1 — Pendahuluan'],
  free: ['12aIDHkwa0stnL1DKju9xZoJHmwZGR8RG', 'Modul 2 — Getaran bebas'],
  energy: ['1L8yBv3L7Ca5GPIIIhzT__BxlH7ndnXBb', 'Modul 3 — Metode energi'],
  equivalent: ['1lEqh-Lhc9yuLiAywEngW67aAwJ4hg8xW', 'Modul 4 — Sistem ekuivalen'],
  viscous: ['18_PrRHUoJm04oBGxYVvw0wBYMlD0pMiS', 'Modul 5 — Redaman viskos'],
  decrement: ['1ojNmQ6-xNWr7m8RE7lvDWELI9k3WVcW4', 'Modul 6.1 — Penurunan logaritmik'],
  friction: ['1A8EZhJS7Si8gUhHk0hFebhCg1RKM236_', 'Modul 6.2 — Redaman Coulomb'],
  harmonic: ['1pcxQsWzLbRk8D5G5KYeZ90D9Fj-K2Xwm', 'Modul 7 — Getaran paksa harmonik'],
  rotor: ['1znzYKBMfVkmftJfrWc7kNVYDeRFaXh1o', 'Modul 8 — Ketakseimbangan putar'],
  isolation: ['18zS_l8SLGjvrNF4Zfa4ymut3uTiJ9i3l', 'Modul 9 — Isolasi getaran'],
  measurement: ['1S_tqChuQnN_ea6APY9B7PTM-QRbIBGWn', 'Modul 10 — Alat ukur getaran'],
  modes: ['101JZj4sRgKEgocWW6jS8pTCoYfh9Ide9', 'Modul 11 — Dua derajat kebebasan'],
} as const;

const examFiles = {
  u23a: ['1p-kouVq9WnIZLlpGVMobvX0MZSI7eXbO', 'Soal UTS 1 2023'],
  u23b: ['1qjQ_e4cS4mWUUSFYjOBpZouoaWcrDnM7', 'Soal UTS 2 2023'],
  u24a: ['1hocYU6SjWCFIZG9BPr-GBB69gG5JvGTU', 'Soal UTS 1 2024'],
  u24b1: ['1lJUkxGVZ-lvyp1gece5pWKGWhCoG-8RV', 'Soal UTS 2 2024 — foto halaman 1'],
  u24b2: ['1tvaCvoMe5ChtGfRvPGSMZm7OWvzrVv2E', 'Soal UTS 2 2024 — foto halaman 2'],
  f241: ['1J7Xke6sgAvYocp58_qsSHnxwp5F76OQH', 'Soal UAS tahun ajaran 2024 — foto halaman 1'],
  f242: ['14BnVC6Gwx7csBN_9NL18ku44t6xc7_Gt', 'Soal UAS tahun ajaran 2024 — foto halaman 2'],
  f243: ['1nL9JLzBVIBkNF5M9qTFJbJ8R4eTBvuYJ', 'Soal UAS tahun ajaran 2024 — foto halaman 3'],
  u25a: ['1HMM_6jZIj5z5AQT-bdit3t0A6nsOWUS5', 'Soal UTS 1 2025'],
  u25b: ['1L0DVKEs55BybuHpuhSQV3MboJDxafBw5', 'Soal UTS 2 2025'],
  f25: ['1dtj5WVK00DInxGPj7VKvsSrcc1RPVqkK', 'Soal UAS 2025'],
} as const;

function fromFile(file: readonly [string, string], pages: number[], note: string): FormulaSource {
  return { label: file[1], url: `https://drive.google.com/file/d/${file[0]}/view`, pages, note };
}
const m = (key: keyof typeof materialFiles, pages: number[], note: string) => fromFile(materialFiles[key], pages, note);
const e = (key: keyof typeof examFiles, pages: number[], note: string) => fromFile(examFiles[key], pages, note);
const t = String.raw;
const springGeometry = (note: string): FormulaSource => ({
  label: 'MW Components — Spring FAQs',
  url: 'https://www.mwcomponents.com/spring-faqs',
  note,
});
const springRate = (note: string): FormulaSource => ({
  label: 'Jönköping University — Applied Mechanics, §10.16 Springs',
  url: 'https://mechanics.ju.se/MachineElements/springs.html',
  note,
});

export const formulaSourcesByStep: Record<string, FormulaSource[]> = {
  // UTS 1 2023, soal 1.
  'gmd23u1q1-s1': [
    m('viscous', [5, 7], t`Definisi $c_c=2\sqrt{km}$, $\zeta=c/c_c$, serta syarat gerak berosilasi.`),
    e('u23a', [1], 'Data massa, redaman, dan kekakuan pada soal 1(a).'),
  ],
  'gmd23u1q1-s2': [m('viscous', [7, 8], t`Rumus $\omega_d=\omega_n\sqrt{1-\zeta^2}$ dan $T_d=2\pi/\omega_d$.`)],
  'gmd23u1q1-s3': [m('free', [11, 14], 'Keseimbangan statis pegas vertikal dan hubungan frekuensi dengan defleksi statis.')],
  'gmd23u1q1-s4': [
    m('energy', [2, 4], 'Bentuk energi kinetik, energi pegas, dan turunan energi terhadap waktu.'),
    m('viscous', [2], t`Diturunkan dari gaya $-c\dot x$: daya peredam $-c\dot x^2$. Fungsi disipasi pada pembahasan merupakan penulisan ulang gaya ini, bukan rumus yang dikutip dari modul.`),
  ],
  // UTS 1 2023, soal 2.
  'gmd23u1q2-s1': [
    e('u23a', [1], 'Geometri soal 2: kabel pada bagian atas bola dan lengan tuas. Faktor dua memakai asumsi kabel menyinggung bola tanpa slip.'),
    m('viscous', [13], t`Diturunkan dari kendala gelinding $u=r\phi$: titik atas bergerak sejauh $u+r\phi=2u$.`),
    m('energy', [18], 'Hubungan simpangan kecil titik pada tuas dengan jaraknya dari poros.'),
  ],
  'gmd23u1q2-s2': [
    m('intro', [21, 22], 'Neraca gaya dan momen Newton; suku inersia D’Alembert memakai tanda berlawanan dengan percepatan.'),
    e('u23a', [1], 'Letak gaya kabel, pegas, kontak bola, dan poros tuas berasal dari gambar soal 2.'),
  ],
  'gmd23u1q2-s3': [
    m('energy', [6, 23], 'Diturunkan dengan menjumlah energi translasi dan rotasi lalu menulis semuanya dalam satu koordinat.'),
    e('u23a', [1], 'Inersia bola dan rasio gerak mengikuti model soal 2; rasio kecepatan masuk sebagai kuadrat.'),
  ],
  'gmd23u1q2-s4': [
    m('energy', [2, 4], 'Energi pegas dan persamaan gerak dari turunan energi total.'),
    m('equivalent', [4, 5], 'Diturunkan dengan rasio simpangan kuadrat untuk memperoleh kekakuan dan massa ekuivalen.'),
  ],
  'gmd23u1q2-s5': [
    e('u23a', [1], 'Perbandingan dua tafsir letak sambungan kabel. Gambar soal menjadi dasar tafsir kabel atas; sumber tidak menyatakan alternatif kabel pusat.'),
    m('energy', [23], 'Diturunkan ulang dengan rasio gerak masing-masing tafsir. Hasil ini bukan salinan kunci jawaban.'),
  ],
  // UTS 1 2023, soal 3.
  'gmd23u1q3-s1': [
    e('u23a', [2], 'Letak massa, pegas, peredam, dan panjang lengan pada soal 3.'),
    m('free', [15, 17], 'Neraca momen pendulum, pendekatan sudut kecil, dan kekakuan rotasi akibat pegas serta gravitasi.'),
    m('viscous', [2], 'Gaya viskos sebanding dengan kecepatan titik sambungan.'),
  ],
  'gmd23u1q3-s2': [m('viscous', [5, 15], 'Diturunkan dengan mengganti massa, redaman, dan kekakuan translasi oleh koefisien rotasinya; lengan gaya masuk dua kali.')],
  'gmd23u1q3-s3': [
    m('viscous', [5, 7], 'Rasio redaman dan frekuensi teredam dari koefisien persamaan gerak.'),
    e('u23a', [2], 'Nilai massa, panjang, pegas, dan peredam dari soal 3. Nilai gravitasi yang dipakai dinyatakan dalam pembahasan.'),
  ],
  'gmd23u1q3-s4': [m('decrement', [3, 4], 'Penurunan logaritmik antara dua puncak searah yang berurutan.')],
  'gmd23u1q3-s5': [
    m('decrement', [3, 4], 'Diturunkan dari peluruhan puncak: dari puncak pertama ke puncak keempat terdapat tiga periode.'),
    e('u23a', [2], 'Nomor puncak yang diminta berasal dari soal 3.'),
  ],
  // UTS 2 2023, soal 1.
  'gmd23u2q1-s1': [
    e('u23b', [1], 'Geometri dan letak gaya harmonik pada pendulum soal 1.'),
    m('free', [15, 17], 'Momen gravitasi dan pegas terhadap poros pada sudut kecil.'),
    m('viscous', [2], 'Gaya peredam mengikuti kecepatan titik sambungannya.'),
  ],
  'gmd23u2q1-s2': [m('viscous', [5, 15], 'Diturunkan dari persamaan rotasi dengan inersia serta koefisien redaman dan kekakuan rotasi.')],
  'gmd23u2q1-s3': [m('harmonic', [6, 7], 'Amplitudo dan fase respons tunak; pemilihan kuadran fase memakai tanda bagian nyata dan imajiner.')],
  'gmd23u2q1-s4': [m('harmonic', [7, 8], t`Diturunkan dengan meminimalkan penyebut amplitudo terhadap frekuensi: $\omega_r=\omega_n\sqrt{1-2\zeta^2}$ untuk $\zeta<1/\sqrt2$.`)],
  'gmd23u2q1-s5': [
    m('isolation', [6], 'Gaya pegas dan peredam berbeda fase seperempat periode sehingga amplitudonya dijumlah secara fasor.'),
    e('u23b', [1], 'Gaya yang ditanyakan bekerja pada dinding melalui pegas dan peredam dengan lengan pada gambar soal 1.'),
  ],
  'gmd23u2q1-s6': [
    m('harmonic', [7], 'Amplitudo dihitung dengan model linier, lalu dibandingkan dengan batas pendekatan sudut kecil.'),
    e('u23b', [1], 'Batas gerak kecil pada soal 1 membatasi makna fisik hasil amplitudo besar; pemeriksaan ini merupakan analisis pembahasan.'),
  ],
  // UTS 2 2023, soal 2.
  'gmd23u2q2-s1': [
    e('u23b', [1, 2], 'Rasio gerak, arah koordinat, dan hubungan kekakuan torsional berasal dari gambar serta data soal 2.'),
    m('energy', [2, 12], 'Diturunkan dari energi pegas translasi dan hubungan torsi pegas terhadap sudut puntir.'),
  ],
  'gmd23u2q2-s2': [
    m('intro', [21, 22], 'Neraca gaya dan momen pada masing-masing benda.'),
    m('modes', [3, 4], 'Penyusunan dua persamaan gerak menjadi matriks massa dan kekakuan.'),
  ],
  'gmd23u2q2-s3': [m('modes', [4, 5], t`Syarat solusi tak nol $\det(K-\omega^2M)=0$ dan penyelesaian akar $\omega^2$.`)],
  'gmd23u2q2-s4': [
    m('modes', [6], 'Rasio komponen mode dari salah satu baris persamaan eigen dan makna tanda relatifnya.'),
    e('u23b', [1, 2], 'Komponen translasi dan rotasi memiliki satuan berbeda; rasio panjang memakai jari-jari pada soal 2.'),
  ],
  // UTS 2 2023, soal 3.
  'gmd23u2q3-s1': [m('isolation', [4, 6, 7], 'Rasio amplitudo pada eksitasi dasar dan rasio gaya yang diteruskan memiliki bentuk yang sama untuk model ini.')],
  'gmd23u2q3-s2': [m('isolation', [4, 5, 7], t`Diturunkan dengan menguji syarat rasio transmisi kurang dari satu, sehingga $r>\sqrt2$.`)],
  'gmd23u2q3-s3': [m('measurement', [2, 4, 5], 'Simpangan relatif alat ukur serta batas frekuensi untuk seismometer dan akselerometer.')],
  'gmd23u2q3-s4': [m('modes', [4], t`Diturunkan dari persamaan matriks dengan $x=Aq$: $M_q=A^TMA$ dan $K_q=A^TKA$. Invariansi akar determinan merupakan pembuktian pembahasan, bukan rumus yang tertulis di halaman ini.`)],
  'gmd23u2q3-s5': [m('modes', [6], 'Bentuk mode bergantung pada koordinat yang dipakai. Contoh perubahan komponen mode diturunkan sendiri dari perubahan koordinat pada langkah sebelumnya.')],
  // UTS 1 2024, soal 1.
  'gmd24u1q1-s1': [
    e('u24a', [1], 'Jari-jari sambungan pegas dan peredam serta inersia cakram pada soal 1.'),
    m('viscous', [2, 15], 'Diturunkan dari gaya viskos dan neraca momen; setiap koefisien rotasi memuat kuadrat lengan.'),
  ],
  'gmd24u1q1-s2': [
    e('u24a', [1], 'Puncak, selang waktu, dan jumlah siklus pada rekaman soal 1.'),
    m('decrement', [3, 4], 'Diturunkan untuk beberapa periode: log rasio puncak dibagi jumlah selang antarpuncak.'),
  ],
  'gmd24u1q1-s3': [
    m('decrement', [4, 6], 'Pembalikan rumus penurunan logaritmik untuk memperoleh rasio redaman.'),
    m('viscous', [7, 8], 'Periode teredam dan hubungan frekuensi teredam dengan frekuensi alami.'),
  ],
  'gmd24u1q1-s4': [
    m('viscous', [5, 15], 'Diturunkan dengan memulihkan koefisien rotasi lalu membaginya dengan kuadrat jari-jari sambungan.'),
    e('u24a', [1], 'Inersia cakram dan jari-jari pada gambar soal 1.'),
  ],
  // UTS 1 2024, soal 2.
  'gmd24u1q2-s1': [
    e('u24a', [2], 'Batang tegak di atas poros pada gambar soal 2 menentukan tanda momen gravitasi.'),
    m('free', [15, 17], 'Diturunkan dari neraca momen dan sudut kecil. Untuk posisi terbalik ini, gravitasi mengurangi kekakuan pemulih.'),
  ],
  'gmd24u1q2-s2': [
    m('free', [17], 'Teorema sumbu sejajar untuk inersia batang terhadap poros.'),
    m('viscous', [15], 'Diturunkan dengan mengubah kecepatan dan gaya peredam menjadi momen terhadap poros.'),
    e('u24a', [2], 'Panjang lengan dan data massa, pegas, serta peredam pada soal 2.'),
  ],
  'gmd24u1q2-s3': [m('viscous', [4, 5], 'Jenis respons ditentukan dari tanda kekakuan efektif dan perbandingan redaman dengan redaman kritis.')],
  'gmd24u1q2-s4': [m('viscous', [3, 9], 'Akar karakteristik dan solusi redaman lebih dengan syarat awal.')],
  'gmd24u1q2-s5': [
    m('viscous', [9], 'Koefisien dua suku eksponensial diperoleh dari posisi dan kecepatan awal.'),
    e('u24a', [2], 'Data dan syarat awal berasal dari soal 2. Perbandingan dua pilihan nilai gravitasi merupakan pemeriksaan pembahasan.'),
  ],
  // UTS 1 2024, soal 3.
  'gmd24u1q3-s1': [
    m('free', [11, 12, 14], 'Dua cara memperoleh kekakuan: kemiringan kurva gaya–defleksi dan frekuensi alami massa–pegas.'),
    m('energy', [16], 'Koreksi massa efektif pegas seragam pada pengukuran dinamik.'),
    m('viscous', [7], 'Frekuensi terukur perlu dikoreksi bila redaman tidak dapat diabaikan.'),
  ],
  'gmd24u1q3-s2': [
    m('harmonic', [7, 8], 'Frekuensi puncak respons diturunkan dari fungsi amplitudo; hasilnya perlu koreksi redaman sebelum dipakai mencari kekakuan.'),
    springRate(t`Rumus pegas ulir $k=Gd^4/(8D^3n)$ ada pada Persamaan (10.16.9), bagian “The spring rate from the torsion of the wire”. Ini rujukan metode umum, bukan modul praktikum yang disertakan dalam folder.`),
  ],
  'gmd24u1q3-s3': [
    m('viscous', [7, 8], 'Redaman viskos menghasilkan selubung amplitudo eksponensial.'),
    m('friction', [4, 5, 6], 'Redaman Coulomb menghasilkan penurunan amplitudo tetap per setengah siklus dan dapat berhenti pada simpangan tak nol.'),
  ],
  'gmd24u1q3-s4': [
    m('free', [12, 13], 'Syarat awal menentukan koefisien sinus dan kosinus pada model linier tanpa redaman.'),
    m('viscous', [7, 9], 'Syarat awal menentukan koefisien respons teredam; akar karakteristik tetap ditentukan parameter sistem.'),
  ],
  // UTS 2 2024, soal 1.
  'gmd24u2q1-s1': [
    e('u24b1', [1], 'Kecepatan kendaraan dan panjang gelombang jalan pada soal 1.'),
    m('isolation', [8, 9], t`Hubungan eksitasi jalan $f=v/\lambda$ dan $\omega=2\pi v/\lambda$.`),
  ],
  'gmd24u2q1-s2': [m('isolation', [3], 'Neraca gaya memakai simpangan dan kecepatan relatif massa terhadap dasar yang bergerak.')],
  'gmd24u2q1-s3': [m('isolation', [4, 7], 'Diturunkan dari rasio simpangan dasar untuk model tanpa redaman dan syarat batas amplitudo yang diminta soal.')],
  'gmd24u2q1-s4': [
    m('free', [11, 14], 'Hubungan defleksi statis, massa, gravitasi, dan kekakuan.'),
    e('u24b1', [1], 'Nilai gravitasi dan massa yang dipakai dinyatakan pada soal 1.'),
  ],
  'gmd24u2q1-s5': [m('isolation', [8, 9], 'Kecepatan resonansi didapat dengan menyamakan frekuensi eksitasi jalan dan frekuensi alami.')],
  // UTS 2 2024, soal 2.
  'gmd24u2q2-s1': [
    e('u24b1', [1], 'Definisi koordinat dan data benda tegar pada awal soal 2.'),
    e('u24b2', [2], 'Posisi sambungan serta lengan bertanda pada gambar lanjutan soal 2.'),
    m('energy', [18], 'Diturunkan dari kinematika simpangan kecil titik pada benda tegar.'),
  ],
  'gmd24u2q2-s2': [
    m('intro', [21, 22], 'Neraca gaya dan momen untuk gerak translasi dan rotasi.'),
    m('modes', [3, 4], 'Penyusunan persamaan gerak terkopel; suku silang diturunkan dari lengan bertanda pada gambar soal.'),
  ],
  'gmd24u2q2-s3': [m('modes', [4, 5], 'Persamaan karakteristik diperoleh dari determinan matriks dinamik. Penskalaan akar pada pembahasan merupakan langkah aljabar.')],
  'gmd24u2q2-s4': [m('modes', [5, 6], 'Frekuensi alami dan rasio komponen mode dari akar serta baris matriks dinamik.')],
  'gmd24u2q2-s5': [
    m('modes', [6], 'Tanda dan rasio simpangan menjelaskan bentuk mode.'),
    e('u24b2', [2], 'Diturunkan dengan mengembalikan koordinat translasi–rotasi ke simpangan tiap titik pada batang soal 2.'),
  ],
  // UTS 2 2024, soal 3.
  'gmd24u2q3-s1': [
    e('u24b2', [2], 'Selang antarpulsa pemicu dibaca dari grafik soal 3; ketelitian mengikuti grafik.'),
    m('free', [5], 'Hubungan periode dan frekuensi; putaran per menit diperoleh dengan mengalikan putaran per detik dengan 60.'),
  ],
  'gmd24u2q3-s2': [
    e('u24b2', [2], 'Selang pemicu terhadap lembah percepatan pada grafik soal 3. Ini fase terhadap pemicu, bukan fase perpindahan yang langsung diketahui.'),
    m('free', [5, 6], 'Diturunkan dari fase satu siklus dan hubungan beda fase percepatan terhadap perpindahan.'),
  ],
  'gmd24u2q3-s3': [m('rotor', [3, 4], 'Gaya harmonik dari massa eksentrik dan massa total yang dipakai dalam persamaan gerak.')],
  'gmd24u2q3-s4': [m('rotor', [5], 'Amplitudo respons ketakseimbangan putar; faktor kuadrat rasio frekuensi muncul pada pembilang.')],
  'gmd24u2q3-s5': [
    m('viscous', [7, 8], 'Periode respons bebas memberi frekuensi teredam, lalu dikoreksi menjadi frekuensi alami.'),
    m('decrement', [3, 4], 'Rasio puncak bebas dapat dipakai untuk memperoleh redaman.'),
    m('harmonic', [7, 8], 'Koreksi frekuensi puncak saat uji paksa diturunkan dari fungsi amplitudo; puncak tidak selalu tepat pada frekuensi alami.'),
  ],
  // UAS tahun ajaran 2024, soal 1 (ujian bertanggal Januari 2025).
  'gmd24uasq1-s1': [
    e('f241', [1], 'Massa, ukuran, dan jarak poros terhadap pusat massa pada gambar soal 1.'),
    m('free', [17], 'Inersia terhadap poros diperoleh dengan teorema sumbu sejajar.'),
  ],
  'gmd24uasq1-s2': [
    e('f241', [1], 'Lengan pegas dan peredam mengikuti gambar soal 1.'),
    m('viscous', [2, 15], 'Diturunkan dari gaya pegas, gaya viskos, dan neraca momen; tiap lengan masuk sebagai kuadrat.'),
  ],
  'gmd24uasq1-s3': [
    e('f242', [2], 'Rentang waktu pada grafik lanjutan soal 1 mencakup sebelas periode; angka dibaca dari gambar.'),
    m('viscous', [8], 'Hubungan periode teredam dengan frekuensi sudut teredam.'),
  ],
  'gmd24uasq1-s4': [
    m('decrement', [3, 4], 'Diturunkan dari rasio amplitudo puncak dan selang waktu untuk mendapatkan laju peluruhan.'),
    m('viscous', [6, 7], 'Hubungan laju peluruhan, rasio redaman, frekuensi teredam, dan frekuensi alami.'),
  ],
  'gmd24uasq1-s5': [
    m('viscous', [5, 15], 'Diturunkan dengan memulihkan koefisien rotasi dan membaginya dengan kuadrat lengan yang sesuai.'),
    e('f241', [1], 'Inersia serta lengan geometri dari soal 1; ketelitian akhir juga mengikuti pembacaan grafik halaman 2.'),
  ],
  // UAS tahun ajaran 2024, soal 2.
  'gmd24uasq2-s1': [
    e('f242', [2], 'Dua rotor berputar berlawanan arah dengan fase yang ditunjukkan pada soal 2.'),
    m('rotor', [3, 4], 'Diturunkan dari komponen gaya tiap massa eksentrik: komponen mendatar saling menghapus dan komponen vertikal menjumlah.'),
  ],
  'gmd24uasq2-s2': [
    m('rotor', [3], 'Massa total pada persamaan gerak sudah mencakup massa rotor yang ikut bertranslasi.'),
    m('equivalent', [2], 'Kekakuan penyangga sejajar dijumlah karena simpangannya sama.'),
    e('f242', [2], 'Jumlah penyangga dan definisi massa total berasal dari soal 2.'),
  ],
  'gmd24uasq2-s3': [
    m('harmonic', [7], 'Amplitudo dan fase respons tunak dengan kuadran fase yang benar.'),
    e('f242', [2], 'Kecepatan rotor, eksentrisitas, massa, dan parameter penyangga dari soal 2.'),
  ],
  'gmd24uasq2-s4': [m('isolation', [6], 'Amplitudo gaya total ke dasar dihitung dari fasor gaya pegas dan gaya peredam.')],
  // UAS tahun ajaran 2024, soal 3.
  'gmd24uasq3-s1': [e('f243', [3], t`Soal 3 memberi langsung hubungan kekakuan $k=2EA/L$. Konversi satuan dan substitusi angka merupakan perhitungan pembahasan.`)],
  'gmd24uasq3-s2': [m('modes', [3], 'Neraca gaya setiap massa memakai deformasi relatif pada pegas penghubung; tanda gaya pada kedua massa berlawanan.')],
  'gmd24uasq3-s3': [
    m('modes', [4, 5], 'Matriks massa, matriks kekakuan, dan persamaan karakteristik.'),
    e('f243', [3], 'Massa serta susunan elemen pada soal 3 menentukan elemen matriks yang dihitung.'),
  ],
  'gmd24uasq3-s4': [
    m('modes', [5, 6], 'Frekuensi alami dan rasio mode dari persamaan eigen.'),
    m('free', [5], 'Konversi frekuensi sudut menjadi frekuensi dalam hertz.'),
  ],
  // UTS 1 2025, soal 1.
  '2025-uts1-q1-s1': [
    e('u25a', [1], 'Dua roda gigi, rack, panjang batang, dan arah gerak pada soal 1.'),
    m('energy', [18], 'Diturunkan dari kendala tanpa slip pada roda gigi dan hubungan simpangan kecil titik pada tuas.'),
  ],
  '2025-uts1-q1-s2': [
    m('intro', [21, 22], 'Neraca gaya dan momen; gaya dan momen inersia dipisahkan dari gaya nyata.'),
    e('u25a', [1], 'Gaya kontak, titik sambungan, dan tumpuan mengikuti gambar soal 1.'),
  ],
  '2025-uts1-q1-s3': [
    m('energy', [6, 23], 'Diturunkan dengan menjumlah energi tiap roda gigi, massa rack, dan batang lalu menyatakan semua kecepatan dalam satu koordinat.'),
    e('u25a', [1], 'Jumlah dua roda gigi, inersia masing-masing, serta panjang penuh batang berasal dari soal 1.'),
  ],
  '2025-uts1-q1-s4': [
    m('energy', [2, 21], 'Energi tiap pegas memakai simpangan titik sambungannya.'),
    m('equivalent', [2], 'Diturunkan dari penjumlahan energi dua pegas yang besar simpangannya sama.'),
  ],
  '2025-uts1-q1-s5': [
    m('energy', [4], 'Persamaan gerak diperoleh dari turunan energi total terhadap waktu.'),
    m('free', [12, 14], 'Frekuensi alami dan periode dari massa serta kekakuan ekuivalen.'),
  ],
  '2025-uts1-q1-s6': [
    m('energy', [23], 'Pemeriksaan satuan dan batas inersia diturunkan dari bentuk massa ekuivalen berbasis energi.'),
    m('free', [12], 'Batas model dibandingkan dengan hubungan frekuensi alami massa–pegas.'),
  ],
  // UTS 1 2025, soal 2.
  '2025-uts1-q2-s1': [
    e('u25a', [1], 'Letak poros, pegas, dan peredam pada gambar soal 2.'),
    m('viscous', [2, 15], 'Diturunkan dari gaya pegas dan peredam menjadi momen terhadap poros dengan kuadrat lengan.'),
  ],
  '2025-uts1-q2-s2': [
    m('free', [17], 'Teorema sumbu sejajar untuk batang seragam.'),
    e('u25a', [2], 'Massa, panjang, dan inersia batang yang diberikan pada lanjutan soal 2.'),
  ],
  '2025-uts1-q2-s3': [
    m('decrement', [3, 4, 6], 'Log rasio dua puncak searah dan pembalikannya untuk memperoleh rasio redaman.'),
    e('u25a', [2], 'Puncak 0,20° dan 0,11° pada soal 2.'),
  ],
  '2025-uts1-q2-s4': [
    m('viscous', [7, 8], 'Hubungan periode, frekuensi teredam, dan frekuensi alami.'),
    e('u25a', [2], 'Selang 0,46 s antara puncak berurutan pada soal 2.'),
  ],
  '2025-uts1-q2-s5': [
    m('viscous', [5, 15], 'Diturunkan dengan memulihkan koefisien rotasi lalu membaginya dengan kuadrat lengan pegas atau peredam.'),
    e('u25a', [1, 2], 'Lengan sambungan, massa, dan panjang batang dari soal 2.'),
  ],
  '2025-uts1-q2-s6': [
    m('decrement', [3, 4], 'Rasio puncak setelah satu periode mengikuti penurunan logaritmik.'),
    m('viscous', [7], 'Syarat pelepasan dari keadaan diam menentukan koefisien sinus dalam respons bebas.'),
    e('u25a', [2], 'Dua puncak pada soal 2 dipakai kembali untuk memeriksa parameter hasil hitung; pemeriksaan ini merupakan tambahan pembahasan.'),
  ],
  // UTS 1 2025, soal 3.
  '2025-uts1-q3-s1': [
    m('free', [12, 14], 'Hubungan periode kuadrat, massa, dan kekakuan pada model massa–pegas.'),
    m('energy', [16], 'Koreksi massa efektif pegas seragam; massa penggantung juga perlu masuk bila ikut bergerak.'),
  ],
  '2025-uts1-q3-s2': [
    m('free', [5, 14], 'Diturunkan menjadi cara ukur periode dari beberapa siklus dan hubungan linier periode kuadrat terhadap massa.'),
    m('viscous', [7, 8], 'Koreksi frekuensi teredam bila redaman tidak kecil. Urutan pengukuran merupakan saran metode umum, bukan kutipan modul praktikum.'),
  ],
  '2025-uts1-q3-s3': [
    e('u25a', [2], t`Soal 3 memberi rumus kekakuan pegas ulir. Kepekaan relatif $\Delta k/k\approx4\Delta d/d$ diturunkan dengan mendiferensialkan faktor $d^4$.`),
    springGeometry('Bagian “What are the common terms used to describe springs?” menetapkan d sebagai diameter kawat. Pemilihan alat dan pengulangan ukur merupakan saran pengukuran.'),
  ],
  '2025-uts1-q3-s4': [springGeometry(t`Bagian istilah pegas memberi diameter dalam $ID=D-d$ dan diameter luar $OD=D+d$. Hubungan untuk memperoleh diameter rata-rata diturunkan dengan menyusun ulang kedua persamaan.`)],
  '2025-uts1-q3-s5': [
    springGeometry('Bagian istilah pegas membedakan lilitan aktif dan total; hubungan total = aktif + 2 berlaku untuk ujung tertutup seperti yang disebut sumber.'),
    e('u25a', [2], 'Soal 3 menanyakan kemungkinan jumlah lilitan aktif pecahan. Alasan berupa bagian putaran aktif diturunkan secara geometri; bukan aturan yang dikutip dari standar pegas.'),
  ],
  // UTS 2 2025, soal 1.
  '2025-uts2-q1-s1': [
    e('u25b', [1], 'Letak mesin, pegas, dan peredam serta panjang lengan pada soal 1.'),
    m('energy', [18], 'Hubungan simpangan kecil pada titik sepanjang batang.'),
    m('rotor', [3, 4], 'Gaya harmonik berasal dari massa eksentrik yang berputar.'),
  ],
  '2025-uts2-q1-s2': [
    m('free', [17], 'Inersia batang terhadap poros memakai teorema sumbu sejajar.'),
    m('rotor', [3], 'Massa mesin yang dinyatakan sebagai massa total sudah mencakup komponen rotor yang ikut bergerak.'),
    e('u25b', [1], 'Definisi massa total 500 kg dan geometri mesin–batang pada soal 1.'),
  ],
  '2025-uts2-q1-s3': [
    m('intro', [22], 'Neraca momen terhadap poros batang.'),
    m('viscous', [2, 15], 'Diturunkan dengan mengubah gaya pegas dan peredam menjadi momen; lengan muncul sebagai kuadrat.'),
    e('u25b', [1], 'Lengan gaya eksitasi dan sambungan mengikuti soal 1.'),
  ],
  '2025-uts2-q1-s4': [m('harmonic', [6, 7], 'Amplitudo dan fase respons tunak diterapkan pada koordinat rotasi.')],
  '2025-uts2-q1-s5': [
    m('isolation', [6], 'Gaya pegas dan peredam dijumlah sebagai fasor karena berbeda fase seperempat periode.'),
    e('u25b', [1], 'Soal 1(d) menanyakan jumlah gaya pada pegas dan peredam. Masing-masing memakai lengan geraknya sendiri; ini berbeda dari jumlah semua reaksi tumpuan.'),
  ],
  '2025-uts2-q1-s6': [
    m('isolation', [6], 'Pemeriksaan batas tanpa peredam diturunkan dari jumlah fasor gaya yang diteruskan.'),
    e('u25b', [1], 'Pemeriksaan satuan dan jalur gaya mengacu pada besaran yang diminta soal 1(d).'),
  ],
  // UTS 2 2025, soal 2.
  '2025-uts2-q2-s1': [
    e('u25b', [2], 'Pegas penghubung menyinggung bagian atas silinder pada gambar soal 2.'),
    m('viscous', [13], 'Diturunkan dari kendala gelinding: gerak translasi pusat dan gerak titik atas akibat rotasi menjumlah.'),
  ],
  '2025-uts2-q2-s2': [
    m('intro', [21, 22], 'Neraca gaya dan momen tiap benda dengan satu arah positif yang konsisten.'),
    e('u25b', [1, 2], 'Letak gaya pegas, kontak gelinding, serta arah koordinat berasal dari soal 2.'),
  ],
  '2025-uts2-q2-s3': [
    m('viscous', [13, 14], 'Diturunkan dengan menggabungkan translasi, rotasi, dan kendala gelinding sehingga gaya kontak dapat dieliminasi.'),
    e('u25b', [1], 'Inersia silinder pejal yang diberikan pada soal 2 menghasilkan massa ekuivalen 3/2 kali massa silinder.'),
  ],
  '2025-uts2-q2-s4': [
    m('modes', [3, 4], 'Bentuk matriks persamaan gerak dua koordinat.'),
    e('u25b', [2], 'Suku silang dan faktor empat diturunkan dari deformasi pegas pada geometri singgung atas soal 2.'),
  ],
  '2025-uts2-q2-s5': [
    m('energy', [2, 6], 'Pemeriksaan independen dengan energi kinetik translasi–rotasi dan energi deformasi pegas.'),
    m('modes', [4], 'Simetri matriks kekakuan diperiksa terhadap model dua koordinat; koefisien spesifik diperoleh dari penurunan energi.'),
  ],
  // UTS 2 2025, soal 3.
  '2025-uts2-q3-s1': [
    e('u25b', [2], 'Matriks massa dan kekakuan diberikan langsung pada soal 3.'),
    m('energy', [12], 'Hubungan torsi dan sudut puntir dipakai untuk menafsirkan gaya pemulih antara kedua rotor.'),
  ],
  '2025-uts2-q3-s2': [
    m('modes', [4, 5], 'Syarat determinan nol memberi frekuensi alami, termasuk akar nol.'),
    e('u25b', [2], 'Angka dalam determinan berasal dari matriks pada soal 3.'),
  ],
  '2025-uts2-q3-s3': [m('modes', [6], 'Vektor mode ditentukan dari rasio komponen pada setiap akar; skala vektornya bebas.')],
  '2025-uts2-q3-s4': [
    m('modes', [6], 'Konsep titik simpul: titik dengan amplitudo nol dalam suatu mode.'),
    e('u25b', [2], 'Diturunkan dengan interpolasi sudut sepanjang poros seragam tanpa massa, memakai panjang 0,8 m pada soal 3. Rumus interpolasi bukan kutipan langsung dari modul.'),
  ],
  '2025-uts2-q3-s5': [
    m('modes', [6], 'Makna tanda relatif mode diterapkan pada kedua rotor.'),
    e('u25b', [2], 'Mode putaran bersama, tidak adanya simpul pada mode nol, dan pemeriksaan momentum sudut diturunkan dari matriks soal 3.'),
  ],
  // UTS 2 2025, soal 4.
  '2025-uts2-q4-s1': [e('u25b', [3], 'Grafik soal 4 menunjukkan selang 67 ms untuk dua periode. Pembacaan jumlah selang merupakan analisis grafik sumber.')],
  '2025-uts2-q4-s2': [
    m('free', [5], 'Hubungan periode, hertz, dan frekuensi sudut; putaran per menit diperoleh dari 60 kali hertz.'),
    m('viscous', [7], 'Frekuensi teredam mendekati frekuensi alami bila rasio redaman sangat kecil.'),
    e('u25b', [3], 'Waktu pada grafik soal 4 menjadi dasar estimasi frekuensi.'),
  ],
  '2025-uts2-q4-s3': [m('harmonic', [7, 8, 11, 12], 'Fase respons gaya harmonik, nilai 90° di frekuensi alami, dan batas menuju 180° pada frekuensi tinggi. Fungsi atan2 menjaga kuadran fase.')],
  '2025-uts2-q4-s4': [
    m('harmonic', [12], 'Pada frekuensi sangat tinggi, suku inersia mendominasi dan perpindahan berlawanan fase dengan gaya.'),
    m('free', [6], 'Percepatan gerak harmonik berlawanan fase dengan perpindahan; hasil untuk percepatan diturunkan dengan menggabungkan kedua hubungan.'),
  ],
  // UAS 2025, soal 1.
  '2025-uas-q1-s1': [
    e('f25', [1], 'Letak poros pada seperempat panjang, pegas, peredam, serta arah rotasi pada soal 1.'),
    m('intro', [21, 22], 'FBD dan neraca momen mempertahankan lengan serta tanda gaya yang konsisten.'),
  ],
  '2025-uas-q1-s2': [
    m('free', [17], 'Inersia batang terhadap poros memakai teorema sumbu sejajar.'),
    m('viscous', [15], 'Koefisien redaman dan kekakuan rotasi memuat kuadrat lengan.'),
    e('f25', [1], 'Massa, panjang, nilai pegas, serta nilai peredam berasal dari soal 1.'),
  ],
  '2025-uas-q1-s3': [
    m('viscous', [2], 'Bentuk persamaan gerak bebas dengan redaman viskos.'),
    m('free', [11], 'Koordinat getaran diukur dari keseimbangan statis. Hilangnya suku gravitasi orde satu untuk batang mendatar diturunkan dari geometri khusus soal, bukan dari pendulum tegak.'),
    e('f25', [1], 'Posisi setimbang mendatar pada gambar soal 1 menentukan bentuk momen gravitasi yang dilinierkan.'),
  ],
  '2025-uas-q1-s4': [m('viscous', [5, 6, 7], 'Definisi laju peluruhan, rasio redaman, frekuensi alami, dan frekuensi teredam.')],
  '2025-uas-q1-s5': [
    m('viscous', [7], 'Solusi respons kurang redam dengan posisi serta kecepatan awal.'),
    e('f25', [1], 'Sudut awal 0,1 rad dan kecepatan awal nol pada soal 1.'),
  ],
  '2025-uas-q1-s6': [
    m('viscous', [2, 7], 'Pemeriksaan syarat awal dan persamaan gerak dilakukan dengan menurunkan respons yang diperoleh.'),
    m('energy', [2], 'Bentuk energi mekanik; laju kehilangan energinya diturunkan dari persamaan gerak viskos.'),
  ],
  // UAS 2025, soal 2.
  '2025-uas-q2-s1': [
    e('f25', [2], 'Kabel massa bekerja pada jari-jari 2r, sedangkan kabel pegas kedua pada jari-jari r pada gambar soal 2.'),
    m('energy', [18], 'Diturunkan dari kendala kabel tanpa slip; rasio simpangan mengikuti rasio jari-jari.'),
  ],
  '2025-uas-q2-s2': [
    m('intro', [21, 22], 'Neraca gaya massa dan neraca momen katrol ditulis terpisah sebelum tegangan kabel dieliminasi.'),
    e('f25', [2], 'Letak kabel, gaya pegas, peredam, dan arah koordinat mengikuti gambar soal 2.'),
  ],
  '2025-uas-q2-s3': [
    m('energy', [6, 23], 'Diturunkan dengan menulis energi rotasi katrol dan energi translasi massa dalam satu koordinat.'),
    m('equivalent', [4, 5], 'Rasio simpangan kuadrat menentukan kekakuan pegas kedua yang terlihat dari massa.'),
  ],
  '2025-uas-q2-s4': [m('harmonic', [6, 7], 'Amplitudo serta fase respons tunak dari massa, redaman, dan kekakuan ekuivalen.')],
  '2025-uas-q2-s5': [
    m('isolation', [6], 'Gaya pegas dan peredam ke lantai dijumlah sebagai fasor.'),
    e('f25', [1, 2], 'Soal 2(d) membatasi gaya pada lantai melalui pegas pertama dan peredam. Pegas kedua terhubung ke dinding dan memengaruhi respons, tetapi tidak termasuk jalur gaya lantai ini.'),
  ],
  '2025-uas-q2-s6': [
    m('energy', [23], 'Pemeriksaan satuan dan batas tanpa inersia katrol diturunkan dari massa ekuivalen.'),
    m('harmonic', [7], 'Pemeriksaan batas redaman dan gaya memakai fungsi amplitudo yang sama dengan langkah respons tunak.'),
  ],
  // UAS 2025, soal 3.
  '2025-uas-q3-s1': [
    e('f25', [2], 'Arah x, arah sudut, letak pusat massa batang, dan kontak gelinding pada soal 3.'),
    m('viscous', [13], 'Kendala gelinding tanpa slip.'),
    m('energy', [18], 'Diturunkan dari kinematika sudut kecil pada benda tegar; tanda gerak pusat massa mengikuti arah sudut soal.'),
  ],
  '2025-uas-q3-s2': [
    m('intro', [21, 22], 'Neraca gaya dan momen tiap benda, dengan gaya sambungan yang berlawanan arah.'),
    m('free', [16, 17], 'Neraca momen batang terhadap titik tumpu; percepatan titik tumpu pada soal ini ditambahkan melalui neraca gerak batang.'),
  ],
  '2025-uas-q3-s3': [
    m('energy', [2, 6, 9, 19], 'Diturunkan dengan menjumlah energi translasi, rotasi, pegas, dan gravitasi; suku silang muncul saat kecepatan pusat massa dikuadratkan.'),
    e('f25', [2], 'Jarak pusat massa dan parameter silinder–batang mengikuti soal 3.'),
  ],
  '2025-uas-q3-s4': [
    m('modes', [3, 4], 'Bentuk matriks persamaan gerak dua koordinat.'),
    e('f25', [2], 'Elemen matriks, termasuk tanda kopling inersia, diturunkan dari energi dan arah koordinat soal 3.'),
  ],
  '2025-uas-q3-s5': [
    m('modes', [4, 5], 'Determinan matriks dinamik memberi dua akar frekuensi alami.'),
    e('f25', [2], 'Massa, panjang, jari-jari, dan kekakuan berasal dari soal 3. Nilai gravitasi 9,81 m/s² merupakan nilai yang dinyatakan untuk perhitungan ini.'),
  ],
  '2025-uas-q3-s6': [m('modes', [6], 'Rasio komponen mode diperoleh dari baris matriks dinamik pada setiap frekuensi alami.')],
  '2025-uas-q3-s7': [
    m('modes', [6], 'Titik simpul memiliki amplitudo nol dalam mode tertentu.'),
    e('f25', [2], 'Letak simpul diturunkan dari kinematika linier batang dan silinder soal 3. Hasil tersebut berlaku untuk gerak kecil, bukan lintasan rotasi hingga sudut besar.'),
  ],
  '2025-uas-q3-s8': [
    m('modes', [4, 6], 'Pemeriksaan determinan, vektor mode, dan invariansi frekuensi terhadap perubahan koordinat diturunkan dari persamaan matriks.'),
    m('energy', [2, 6], 'Kepositifan bentuk energi memberi pemeriksaan fisik bagi matriks massa dan kekakuan yang dihitung.'),
  ],
};

const practicumProblems = new Set(['gmd-2024-uts1-3', '2025-uts1-q3']);

export function withFormulaSources(problem: ProblemItem): ProblemItem {
  return {
    ...problem,
    ...(practicumProblems.has(problem.id) ? {
      simulation: mechanicsSpec(`${problem.id}-mass-spring-model`, 'vertical-free', {
        title: 'Model uji massa–pegas dan diagram benda bebas',
        caption: 'Model contoh untuk metode massa–pegas; nilai parameter bukan data ujian. Simpangan x positif ke bawah dari setimbang statis. FBD membedakan berat, gaya pegas total, dan gaya inersia.',
      }),
    } : {}),
    steps: problem.steps.map(step => {
      const sources = formulaSourcesByStep[step.id];
      if (!sources?.length) throw new Error(`Missing reviewed GMD formula sources for ${step.id}`);
      return { ...step, formulaSources: sources.map(source => ({ ...source, pages: source.pages?.slice() })) };
    }),
  };
}
