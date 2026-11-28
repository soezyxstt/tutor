import type { PracticeItem, EssayPracticeTask, RubricCriterion } from '@tutor/core';
import { question as q, source } from './helpers-material';

const R = String.raw;
const sections = ['Diketahui dan ditanya', 'Asumsi dan model', 'Alur analisis', 'Hasil dan pemeriksaan'];
const rubric = (id: string, rows: Array<[string, number, string, string]>): RubricCriterion[] => rows.map(([label, weight, fullCredit, commonPartialError], i) => ({ id: `${id}-rubric-${i + 1}`, label, weight, fullCredit, commonPartialError }));
function essay(id: string, title: string, prompt: string, hints: [string, string, string], rows: Array<[string, number, string, string]>, verifiedOutline: string): EssayPracticeTask {
  return { id, title, prompt, sections, hints, rubric: rubric(id, rows), verifiedOutline };
}

export const practices: Record<string, PracticeItem> = {
  basics: {
    id: 'gmd-basics-practice', kind: 'practice', slug: 'latihan-model-dasar', title: 'Latihan: pilih model sebelum menghitung', difficulty: 'dasar', estimatedMinutes: 28,
    tags: ['keputusan model', 'kondisi awal'],
    intro: 'Latihan buatan ini melatih alasan pemilihan model. Mulai dari keputusan singkat, perbaiki satu langkah yang salah, lalu tulis analisis utuh. Rujukan: ' + source('free', '10 sampai 17') + '.',
    questions: [
      q('gmd-basics-pr-q1', 'Massa pada pegas linier menjadi dua kali, sementara pegas tetap. Prediksi mana yang tepat sebelum kamu menghitung?', [
        [R`$\omega_n$ menjadi setengah.`, 'Frekuensi bergantung pada akar kebalikan massa, bukan kebalikan massa langsung.'],
        [R`$\omega_n$ menjadi $1/\sqrt2$ kali.`, 'Benar. Kenaikan massa membuat respons lebih lambat sesuai akar k/m.'],
        [R`$\omega_n$ menjadi $\sqrt2$ kali.`, 'Menambah inersia tidak mempercepat osilasi jika kekakuan tetap.'],
      ], 1, R`Rasio frekuensinya $\sqrt{k/(2m)}/\sqrt{k/m}=1/\sqrt2$.`),
      q('gmd-basics-pr-q2', R`Massa mulai tepat di setimbang, $x_0=0$, dengan $v_0>0$. Bentuk respons mana yang memenuhi kedua syarat awal?`, [
        [R`$x=(v_0/\omega_n)\sin\omega_nt$`, 'Benar. Pada nol, simpangan nol dan turunannya v0.'],
        [R`$x=v_0\cos\omega_nt$`, 'Koefisiennya salah satuan dan simpangan awal tidak nol.'],
        [R`$x=(v_0/\omega_n)\cos\omega_nt$`, 'Simpangan awal tidak nol dan kecepatan awal nol.'],
      ], 0, 'Masukkan t = 0 ke fungsi dan turunannya. Pemeriksaan ini lebih kuat daripada mengingat bentuk sinus atau kosinus.'),
      q('gmd-basics-pr-q3', 'Berat hilang dari persamaan pegas vertikal setelah titik nol dipindah ke setimbang. Bolehkah kamu menghapus gravitasi dari persamaan bandul juga?', [
        ['Boleh, semua gerak sekitar setimbang tidak dipengaruhi gravitasi.', 'Bandul memakai gravitasi sebagai sumber momen pemulih.'],
        ['Boleh jika massa bandul diketahui.', 'Pengetahuan massa tidak mengubah peran gravitasi pada momen.'],
        ['Tidak; periksa perubahan momen berat saat sudut berubah.', 'Benar. Pada bandul, momen berat bergantung pada sudut.'],
      ], 2, R`Pegas vertikal menghapus suku gaya konstan. Bandul memiliki momen $-mgL\sin\theta$ yang berubah bersama sudut.`),
    ],
    guidedTasks: [{
      id: 'gmd-basics-guided', mode: 'spot-the-error', title: 'Periksa titik nol koordinat',
      prompt: 'Seorang teman memakai simpangan x dari setimbang statik, tetapi masih memasukkan berat sebagai gaya konstan.',
      workSample: R`Persamaan yang ditulis: $m\ddot x+kx=mg$. Ia lalu menyimpulkan $x=0$ bukan posisi setimbang modelnya.`,
      question: q('gmd-basics-guided-q', 'Perbaikan mana yang menjaga definisi x?', [
        [R`Gunakan $m\ddot x+kx=0$ karena $k\Delta=mg$ sudah terpenuhi.`, 'Benar. Defleksi statik sudah masuk pada posisi acuan.'],
        ['Hapus massa m.', 'Massa tetap memberi inersia. Yang sudah saling meniadakan adalah gaya statik.'],
        ['Ganti mg dengan −mg.', 'Mengganti tanda tidak menyelesaikan ketidakcocokan titik nol.'],
      ], 0, R`Tuliskan koordinat dari panjang bebas sebagai $y=\Delta+x$. Setelah substitusi, ruas kanan menjadi $mg-k\Delta=0$.`),
    }],
    essayTasks: [essay('gmd-basics-essay', 'Jelaskan respons sebelum memberi hasil',
      R`Sebuah massa $2\,\text{kg}$ tergantung pada pegas linier $200\,\text{N/m}$. Dari setimbang statik, massa ditarik turun $20\,\text{mm}$ lalu dilepas tanpa kecepatan awal. Abaikan redaman. Tulis koordinat dan neraca D’Alembert, cari respons serta periode, lalu jelaskan apakah menggandakan tarikan awal mengubah periode. Sertakan alasan, bukan hasil hitungan saja.`,
      ['Pisahkan posisi setimbang statik dari simpangan dinamik.', R`Pilih turun positif; gunakan $k\Delta=mg$ untuk menghapus gaya konstan.`, R`Susun $m\ddot x+kx=0$, pakai kedua kondisi awal, lalu periksa ketergantungan periode pada amplitudo.`],
      [
        ['Koordinat dan model', 30, 'Menetapkan x dari setimbang statik, arah positif, serta asumsi linier tanpa redaman.', 'Mengukur x dari setimbang tetapi masih menyisakan mg.'],
        ['Neraca dan respons', 30, 'Menulis neraca D’Alembert setara dengan mẍ + kx = 0 dan memenuhi kedua kondisi awal.', 'Hanya mencocokkan simpangan awal tanpa memeriksa kecepatan.'],
        ['Frekuensi dan satuan', 20, 'Menghitung ωn, periode, dan respons dengan satuan yang benar.', 'Menyamakan rad/s dan Hz atau lupa mengubah mm.'],
        ['Makna dan batas', 20, 'Menjelaskan amplitudo berubah tetapi periode tetap hanya dalam model linier.', 'Menyatakan hasil berlaku untuk pegas nonlinier juga.'],
      ], R`Pilih $x$ positif ke bawah dari setimbang. Gaya dinamik pegas $-kx$ dan gaya inersia $-m\ddot x$ memberi $-kx-m\ddot x=0$. Dengan $\omega_n=\sqrt{200/2}=10\,\text{rad/s}$, responsnya $x(t)=0{,}020\cos(10t)\,\text{m}$. Kita mendapat $T_n=2\pi/10=0{,}6283\,\text{s}$. Cek $x(0)=0{,}020$ dan $\dot x(0)=0$. Tarikan dua kali menghasilkan amplitudo dua kali dengan periode sama selama pegas tetap linier.`)],
  },

  energy: {
    id: 'gmd-energy-practice', kind: 'practice', slug: 'latihan-energi-ekuivalen', title: 'Latihan: jaga koordinat tetap konsisten', difficulty: 'menengah', estimatedMinutes: 32,
    tags: ['energi', 'rasio gerak'], intro: 'Latihan buatan ini menekankan hubungan gerak dan energi. Rujukan: ' + source('energy', '4 sampai 23') + '; ' + source('equivalent', '2 sampai 5') + '.',
    questions: [
      q('gmd-energy-pr-q1', R`Damper mengalami perubahan panjang $\delta=3q$. Berapa koefisien redaman terhadap koordinat q?`, [
        [R`$3c$`, 'Daya redaman memuat kuadrat kecepatan relatif, sehingga satu faktor tiga belum cukup.'],
        [R`$c/9$`, 'Rasio ini sesuai jika damper bergerak sepertiga q.'],
        [R`$9c$`, R`Benar. $c\dot\delta^2=c(3\dot q)^2=9c\dot q^2$.`],
      ], 2, 'Transformasi redaman mengikuti kesamaan daya, sama seperti massa mengikuti kesamaan energi kinetik.'),
      q('gmd-energy-pr-q2', 'Dua pegas tersusun berurutan, tetapi sambungan di antaranya mempunyai massa yang boleh bergerak bebas. Apa yang perlu kamu cek?', [
        ['Apakah massa sambungan menambah derajat kebebasan.', 'Benar. Gaya kedua pegas tidak harus sama ketika sambungan bermassa mengalami percepatan.'],
        ['Langsung pakai rumus seri karena gambar memanjang.', 'Rumus seri sederhana menganggap simpul tanpa inersia atau hubungan gerak yang sesuai.'],
        ['Langsung jumlahkan kekakuan.', 'Penjumlahan berlaku jika regangan sesuai susunan paralel, bukan dari bentuk gambar saja.'],
      ], 0, 'Kendala dan inersia sambungan menentukan apakah sistem dapat direduksi menjadi satu pegas.'),
      q('gmd-energy-pr-q3', R`Kamu mengganti koordinat dari $q$ menjadi $p=2q$. Kedua koefisien energi terhadap p menjadi seperempat. Apa yang terjadi pada frekuensi?`, [
        ['Menjadi seperempat.', 'Frekuensi bergantung pada rasio kekakuan dan inersia.'],
        ['Tetap.', 'Benar. Kedua faktor seperempat saling meniadakan dalam rasio.'],
        ['Menjadi dua kali.', 'Mengubah nama dan skala koordinat tidak mengubah gerak fisik sistem.'],
      ], 1, R`$\sqrt{(k_{\rm eq}/4)/(m_{\rm eq}/4)}=\sqrt{k_{\rm eq}/m_{\rm eq}}$.`),
    ],
    guidedTasks: [{ id: 'gmd-energy-guided', mode: 'complete-the-bridge', title: 'Lengkapi energi rotasi',
      prompt: 'Silinder bergerak tanpa slip. Kita ingin menulis seluruh energi dengan perpindahan pusat x.',
      workSample: R`$T=\frac12m\dot x^2+\frac12J_G\dot\theta^2$ dan $x=R\theta$. Langkah berikutnya: $T=\frac12[\ldots]\dot x^2$.`,
      question: q('gmd-energy-guided-q', 'Koefisien mana yang mengisi bagian kosong?', [
        [R`$m+J_GR^2$`, 'Satuan suku kedua tidak sama dengan massa.'],
        [R`$m+J_G/R$`, 'Satu faktor R masih kurang karena energi memuat kuadrat kecepatan.'],
        [R`$m+J_G/R^2$`, 'Benar. Gunakan θ̇ = ẋ/R sebelum menguadratkan.'],
      ], 2, R`Substitusi memberi $T=\frac12m\dot x^2+\frac12(J_G/R^2)\dot x^2$.`),
    }],
    essayTasks: [essay('gmd-energy-essay', 'Bandingkan dua benda yang menggelinding',
      R`Sebuah bola pejal dan sebuah silinder pejal masing-masing bermassa $2\,\text{kg}$ dan berjari-jari $0{,}10\,\text{m}$. Masing-masing terhubung ke pegas $300\,\text{N/m}$ pada pusatnya dan menggelinding tanpa slip di bidang datar. Prediksi benda mana yang berosilasi lebih cepat, lalu buktikan lewat energi. Gunakan $J_{\rm bola}=\frac25mR^2$ dan $J_{\rm silinder}=\frac12mR^2$. Jelaskan mengapa gaya gesek statik tidak otomatis menghabiskan energi.`,
      ['Bandingkan energi kinetik pada kecepatan pusat yang sama.', R`Gunakan $\dot\theta=\dot x/R$ dan masukkan energi translasi serta rotasi.`, R`Temukan $m_{\rm eq}=m+J/R^2$, lalu bandingkan $\sqrt{k/m_{\rm eq}}$ dan bahas syarat tanpa slip.`],
      [
        ['Kendala dan asumsi', 25, 'Menetapkan x pada pusat, kendala tanpa slip, bidang kaku datar, pegas linier, dan tanpa kehilangan energi.', 'Memakai kendala tanpa slip tanpa menyebut batasnya.'],
        ['Energi lengkap', 35, 'Memasukkan translasi dan rotasi serta memperoleh massa ekuivalen masing-masing.', 'Mengabaikan rotasi atau mencampur momen inersia bola dan silinder.'],
        ['Perbandingan dan hitungan', 20, 'Menentukan bola sedikit lebih cepat dengan frekuensi serta satuan benar.', 'Menyimpulkan keduanya sama hanya karena massa dan pegas sama.'],
        ['Peran gesekan', 20, 'Menjelaskan bahwa gesekan statik pada kontak ideal tanpa slip tidak melakukan kerja pada titik kontak.', 'Menyamakan setiap gesekan dengan kehilangan energi Coulomb saat bergeser.'],
      ], R`Pada kecepatan pusat sama, bola menyimpan energi rotasi lebih kecil. Dengan $m_{\rm eq}=m+J/R^2$, bola memberi $m_{\rm eq}=2{,}8\,\text{kg}$ dan silinder $3{,}0\,\text{kg}$. Frekuensinya $\omega_{\rm bola}=\sqrt{300/2{,}8}=10{,}35\,\text{rad/s}$ dan $\omega_{\rm silinder}=10{,}00\,\text{rad/s}$. Jadi, bola berosilasi sedikit lebih cepat. Pada kontak ideal tanpa slip, titik kontak sesaat tidak bergerak terhadap bidang, sehingga gesekan statik tidak menghabiskan energi mekanik. Hambatan gelinding nyata berada di luar asumsi ini.`)],
  },

  viscous: {
    id: 'gmd-viscous-practice', kind: 'practice', slug: 'latihan-identifikasi-redaman', title: 'Latihan: pilih data puncak yang tepat', difficulty: 'menengah', estimatedMinutes: 30,
    tags: ['redaman', 'data respons'], intro: 'Latihan buatan ini memakai pola respons untuk menilai model. Rujukan: ' + source('viscous', '3 sampai 10') + '; ' + source('decrement', '3 sampai 6') + '.',
    questions: [
      q('gmd-viscous-pr-q1', 'Dari puncak positif ke puncak negatif terdekat, waktu yang tercatat 0,3 s. Jika keduanya titik ekstrem berturut-turut, berapa periode teredamnya?', [
        [R`$0{,}3\,\text{s}$`, 'Dua puncak berlawanan berturut-turut hanya terpisah setengah periode.'],
        [R`$0{,}6\,\text{s}$`, 'Benar. Satu periode kembali ke puncak dengan arah yang sama.'],
        [R`$0{,}15\,\text{s}$`, 'Periode lebih panjang daripada selang dua puncak berlawanan.'],
      ], 1, 'Periksa arah puncak sebelum menghitung frekuensi.'),
      q('gmd-viscous-pr-q2', 'Seseorang menyatakan redaman yang makin besar selalu membuat massa kembali lebih cepat. Apa batas pernyataan itu?', [
        ['Benar tanpa batas.', 'Respons lewat redam dapat kembali lebih lambat karena salah satu akar mendekati nol.'],
        ['Salah karena damper selalu menambah energi.', 'Damper viskos pasif mengurangi energi, tetapi laju kembali tidak selalu meningkat.'],
        ['Redaman lewat kritis dapat memperlambat kembalinya massa.', 'Benar. Menghilangkan osilasi dan mempercepat kembali bukan hal yang sama.'],
      ], 2, R`Untuk $\zeta\gg1$, akar lambat mendekati $-\omega_n/(2\zeta)$; magnitudonya justru mengecil.`),
      q('gmd-viscous-pr-q3', 'Puncak kecil terakhir pada rekaman hampir sama besar dengan gangguan ukur. Langkah mana yang paling masuk akal untuk identifikasi redaman?', [
        ['Gunakan beberapa puncak awal yang masih jelas dan cek konsistensi rasionya.', 'Benar. Data dekat noise dapat merusak rasio puncak.'],
        ['Pakai puncak paling kecil karena pasti paling akurat.', 'Puncak kecil justru lebih terpengaruh gangguan relatif.'],
        ['Abaikan jumlah siklus agar hasil lebih sederhana.', 'Jumlah siklus menentukan pembagi logarithmic decrement.'],
      ], 0, 'Ketepatan model perlu ditopang data yang masih terbaca serta jumlah siklus yang benar.'),
    ],
    guidedTasks: [{ id: 'gmd-viscous-guided', mode: 'spot-the-error', title: 'Temukan pembagi yang hilang',
      prompt: 'Puncak pertama dan keempat searah memiliki amplitudo 12 mm dan 6 mm.',
      workSample: R`Seorang teman menulis $\delta=\ln(12/6)$ lalu langsung menghitung $\zeta=\delta/\sqrt{4\pi^2+\delta^2}$.`,
      question: q('gmd-viscous-guided-q', 'Bagian mana yang perlu diubah?', [
        [R`Ganti logaritma natural dengan logaritma basis 10.`, 'Peluruhan eksponensial memakai logaritma natural.'],
        [R`Gunakan $\delta=\frac13\ln(12/6)$.`, 'Benar. Dua puncak itu terpisah tiga siklus.'],
        [R`Balik rasio menjadi $\ln(6/12)$.`, 'Rasio terbalik memberi decrement negatif untuk respons yang menyusut.'],
      ], 1, R`Definisi δ adalah penurunan logaritmik per satu siklus. Karena ada tiga siklus, bagi logaritma total dengan tiga.`),
    }],
    essayTasks: [essay('gmd-viscous-essay', 'Tentukan parameter dari rekaman bebas',
      R`Massa sistem diketahui $2\,\text{kg}$. Puncak pertama dan keempat searah adalah $12\,\text{mm}$ dan $6\,\text{mm}$, terpisah $1{,}5\,\text{s}$. Asumsikan getaran bebas dengan redaman viskos linier. Susun urutan untuk mencari $\zeta$, $\omega_n$, $k$, dan $c$. Jelaskan dua pemeriksaan data yang harus dilakukan sebelum menerima model.`,
      ['Hitung jumlah siklus dari nomor puncak.', R`Cari $\delta$ per siklus dan $T_d$ per siklus, lalu tentukan $\zeta$ serta $\omega_d$.`, R`Koreksi $\omega_d$ menjadi $\omega_n$, kemudian gunakan $k=m\omega_n^2$ dan $c=2m\omega_n\zeta$.`],
      [
        ['Pembacaan data', 25, 'Mengenali tiga siklus, puncak searah, dan rasio amplitudo yang tidak membutuhkan konversi mm.', 'Menggunakan empat siklus atau satu siklus.'],
        ['Urutan identifikasi', 35, 'Menghitung δ, ζ, ωd, lalu ωn sebelum k dan c.', 'Menyamakan ωd dan ωn tanpa menyatakan pendekatan.'],
        ['Hasil dan satuan', 20, 'Memberi parameter numerik dengan satuan yang konsisten dan angka wajar.', 'Memberi ζ bersatuan atau c dalam N/m.'],
        ['Pemeriksaan model', 20, 'Memeriksa rasio puncak yang konsisten serta ketiadaan gaya paksa/noise dominan atau redaman lain.', 'Menganggap semua respons menurun pasti viskos.'],
      ], R`Ada tiga siklus. Jadi $\delta=\ln2/3=0{,}23105$, $T_d=1{,}5/3=0{,}5\,\text{s}$, dan $\zeta=0{,}03675$. Kita mendapat $\omega_d=12{,}566\,\text{rad/s}$ serta $\omega_n=12{,}575\,\text{rad/s}$. Selanjutnya $k\approx316{,}25\,\text{N/m}$ dan $c\approx1{,}8484\,\text{N s/m}$. Cek puncak lain: rasionya harus mendekati tetap dan periode stabil. Pastikan gaya luar sudah hilang serta amplitudo belum setara noise. Jika selisih puncak yang tetap, pertimbangkan gesekan Coulomb.`)],
  },

  coulomb: {
    id: 'gmd-coulomb-practice', kind: 'practice', slug: 'latihan-gesekan-dan-berhenti', title: 'Latihan: tentukan kapan gerak berakhir', difficulty: 'menengah', estimatedMinutes: 26,
    tags: ['gesekan', 'model data'], intro: 'Latihan buatan ini melatih tanda gaya dan batas berhenti. Rujukan: ' + source('coulomb', '2 sampai 6') + '.',
    questions: [
      q('gmd-coulomb-pr-q1', R`Di titik balik, $|kx|<\mu_sN$. Apa yang terjadi jika tidak ada gangguan tambahan?`, [
        ['Massa tetap diam karena gesekan statik dapat menahan pegas.', 'Benar. Gaya statik menyesuaikan diri hingga menyeimbangkan pegas.'],
        ['Massa pasti bergerak karena gaya gesek nol saat kecepatan nol.', 'Gesekan statik dapat bernilai bukan nol meski benda diam.'],
        ['Massa harus kembali tepat ke x = 0.', 'Posisi berhenti dapat berada di dalam rentang yang ditahan gesekan statik.'],
      ], 0, 'Batas gesekan statik menentukan apakah cabang gerak berikutnya dapat mulai.'),
      q('gmd-coulomb-pr-q2', R`Puncak searah menyusut 8 mm per siklus. Pada model Coulomb ideal, berapa $F_c/k$?`, [
        [R`$8\,\text{mm}$`, 'Penurunan satu siklus adalah empat kali Fc/k.'],
        [R`$4\,\text{mm}$`, 'Nilai ini membagi dua, padahal puncak searah berjarak satu siklus penuh.'],
        [R`$2\,\text{mm}$`, 'Benar. 4Fc/k = 8 mm.'],
      ], 2, 'Bedakan selisih puncak searah dari selisih besar titik balik yang berlawanan.'),
      q('gmd-coulomb-pr-q3', 'Pada titik kanan, benda sedang bergerak ke kiri. Gaya pegas dan gaya gesek masing-masing mengarah ke mana?', [
        ['Keduanya ke kiri.', 'Gaya gesek melawan kecepatan ke kiri, sehingga mengarah ke kanan.'],
        ['Pegas ke kiri, gesek ke kanan.', 'Benar. Pegas melawan simpangan dan gesek melawan gerak.'],
        ['Pegas ke kanan, gesek ke kiri.', 'Kedua tanda terbalik untuk kondisi yang diberikan.'],
      ], 1, 'Dua gaya dapat saling berlawanan selama sebagian lintasan.'),
    ],
    guidedTasks: [{ id: 'gmd-coulomb-guided', mode: 'spot-the-error', title: 'Jangan teruskan amplitudo melewati nol',
      prompt: 'Model memberi besar titik balik 20 mm, lalu 8 mm, dengan rentang tahan statik sampai 10 mm.',
      workSample: 'Seorang teman mengurangi 12 mm lagi dari 8 mm, memperoleh −4 mm, lalu melanjutkan osilasi.',
      question: q('gmd-coulomb-guided-q', 'Apa pemeriksaan yang seharusnya dilakukan dahulu?', [
        ['Ubah −4 mm menjadi +4 mm dan lanjutkan.', 'Nilai mutlak tidak memperbaiki cabang gerak yang sudah tidak dapat mulai.'],
        ['Hapus gesekan pada amplitudo kecil.', 'Gesekan statik justru menentukan tahap akhir gerak.'],
        ['Hentikan gerak pada 8 mm karena masih dalam rentang tahan statik.', 'Benar. Pegas tidak cukup kuat untuk memulai gerak kembali.'],
      ], 2, 'Rumus penurunan amplitudo hanya berlaku pada cabang gerak yang benar-benar terjadi.'),
    }],
    essayTasks: [essay('gmd-coulomb-essay', 'Pilih model dari dua rekaman',
      R`Rekaman A memiliki puncak searah 32, 24, 16, dan 8 mm. Rekaman B memiliki puncak searah 32, 16, 8, dan 4 mm. Periode keduanya hampir tetap. Tentukan model redaman awal yang paling sesuai untuk tiap rekaman, jelaskan pola yang kamu pakai, dan tulis rencana pemeriksaan lanjut. Untuk A dengan $k=200\,\text{N/m}$, perkirakan $F_c$. Jangan menganggap data ini sudah membuktikan satu model secara pasti.`,
      ['Bandingkan selisih puncak dan rasio puncak.', R`Coulomb memberi penurunan $4F_c/k$ per siklus; viskos memberi rasio puncak tetap.`, 'Sebutkan model sementara, periksa parameter dari data lain, lalu bahas noise dan kemungkinan gabungan redaman.'],
      [
        ['Pola data', 30, 'Menyatakan A memiliki selisih 8 mm tetap dan B memiliki rasio 2 tetap.', 'Hanya menyatakan keduanya mengecil.'],
        ['Pemilihan model', 25, 'Memilih Coulomb untuk A dan viskos untuk B dengan alasan fisik yang sesuai.', 'Memilih dari periode saja.'],
        ['Estimasi parameter', 20, 'Menggunakan penurunan per siklus dan memperoleh Fc = 0,4 N.', 'Memakai faktor dua untuk data puncak searah.'],
        ['Batas kesimpulan', 25, 'Memeriksa lebih banyak puncak, noise, gaya luar, dan kemungkinan gabungan model.', 'Mengklaim empat titik pasti membuktikan satu hukum redaman.'],
      ], R`A memiliki selisih tetap $8\,\text{mm}$, sehingga Coulomb menjadi model awal. Dari $4F_c/k=0{,}008\,\text{m}$, $F_c=200(0{,}008)/4=0{,}4\,\text{N}$. B memiliki rasio tetap dua, sesuai viskos dengan $\delta=\ln2$ dan $\zeta\approx0{,}10965$. Periode hampir tetap tidak membedakan keduanya. Cek lebih banyak puncak yang masih jauh dari noise, pastikan gaya luar sudah hilang, dan uji apakah pola berubah pada amplitudo kecil. Data dapat memuat gabungan viskos dan Coulomb.`)],
  },

  harmonic: {
    id: 'gmd-harmonic-practice', kind: 'practice', slug: 'latihan-respons-harmonik', title: 'Latihan: baca amplitudo dan fase', difficulty: 'menengah', estimatedMinutes: 30,
    tags: ['respons tunak', 'fase', 'resonansi'], intro: 'Latihan buatan ini memeriksa alasan penggunaan respons harmonik. Rujukan: ' + source('harmonic', '3 sampai 16') + '.',
    questions: [
      q('gmd-harmonic-pr-q1', 'Pada r = 1 dengan redaman positif, bagaimana gaya pegas dan inersia pada respons tunak?', [
        ['Keduanya selalu nol.', 'Keduanya dapat besar tetapi saling berlawanan.'],
        ['Keduanya sama besar dan saling mengimbangi.', 'Benar. kX = mω²X ketika ω² = k/m.'],
        ['Keduanya searah dan bertambah langsung.', 'Fase gaya pegas dan inersia berlawanan pada gerak harmonik.'],
      ], 1, 'Saat r = 1, gaya redaman menyeimbangkan gaya masukan pada neraca fasor.'),
      q('gmd-harmonic-pr-q2', R`Untuk gaya tetap dan $r\ll1$, hasil hitungan memberi $X\approx F_0/(m\omega^2)$. Apa penilaianmu?`, [
        [R`Tidak sesuai batas lambat; seharusnya $X\approx F_0/k$.`, 'Benar. Pada frekuensi rendah, kekakuan mendominasi.'],
        ['Benar karena inersia selalu mendominasi.', 'Inersia mengecil seiring ω² pada gerak lambat.'],
        ['Benar jika fase dianggap nol.', 'Mengganti fase tidak memperbaiki pendekatan amplitudo yang keliru.'],
      ], 0, 'Cek batas frekuensi sebelum menerima substitusi angka.'),
      q('gmd-harmonic-pr-q3', 'Sebuah soal meminta respons dari t = 0 dengan simpangan awal tertentu. Kamu baru mendapat respons tunak. Apa yang masih perlu kamu lakukan?', [
        ['Menggandakan amplitudo tunak.', 'Tidak ada alasan umum untuk menggandakan amplitudo.'],
        ['Menganggap kondisi awal tidak penting.', 'Kondisi awal menentukan bagian homogen.'],
        ['Tambahkan respons homogen agar dua kondisi awal terpenuhi.', 'Benar. Respons lengkap adalah jumlah bagian homogen dan khusus.'],
      ], 2, 'Respons tunak menyelesaikan pengaruh gaya, tetapi belum tentu memenuhi posisi dan kecepatan awal.'),
    ],
    guidedTasks: [{ id: 'gmd-harmonic-guided', mode: 'spot-the-error', title: 'Perbaiki fase di atas resonansi',
      prompt: 'Untuk suatu frekuensi, k − mω² negatif dan cω positif.',
      workSample: R`Kalkulator memberi $\arctan[c\omega/(k-m\omega^2)]=-15^\circ$. Temanmu menulis $x=X\sin(\omega t+15^\circ)$.`,
      question: q('gmd-harmonic-guided-q', 'Fase tertinggal mana yang konsisten dengan model?', [
        ['15°.', 'Nilai mutlak tetap memilih kuadran pertama.'],
        ['165°.', 'Benar. Bagian nyata negatif dan bagian imajiner positif memberi kuadran kedua.'],
        ['345°.', 'Nilai ini tetap menyatakan fase efektif −15°, bukan fase tertinggal kuadran kedua.'],
      ], 1, R`Pakai $\phi=\operatorname{atan2}(c\omega,k-m\omega^2)=165^\circ$, lalu $x=X\sin(\omega t-\phi)$.`),
    }],
    essayTasks: [essay('gmd-harmonic-essay', 'Nilai klaim “resonansi selalu tak hingga”',
      R`Sistem $m=2\,\text{kg}$, $k=200\,\text{N/m}$, dan $c=8\,\text{N s/m}$ menerima gaya $1\sin(10t)\,\text{N}$. Temanmu menyatakan amplitudonya tak hingga karena frekuensi gaya sama dengan frekuensi pribadi. Tanggapi klaim itu dengan model, neraca gaya, amplitudo/fase tunak, dan batas kapan amplitudo tak terbatas memang muncul.`,
      ['Periksa apakah redaman nol atau positif.', R`Pada $\omega=\omega_n$, suku $k-m\omega^2$ nol, tetapi suku $c\omega$ belum tentu nol.`, R`Gunakan $X=F_0/(c\omega_n)$, jelaskan fase, lalu bandingkan dengan model tanpa redaman.`],
      [
        ['Model dan frekuensi', 25, R`Menetapkan gaya harmonik serta menunjukkan $\omega_n=10\,\text{rad/s}$ dan redaman positif.`, 'Mengabaikan nilai c yang diberikan.'],
        ['Neraca dan amplitudo', 30, 'Menjelaskan pembatalan gaya pegas/inersia dan memperoleh amplitudo 12,5 mm.', 'Menghapus suku cω dari penyebut.'],
        ['Fase dan arti respons', 20, 'Memberi fase tertinggal 90° dan menyebut hasil sebagai respons tunak.', 'Memberi respons tunak seolah memenuhi semua kondisi awal.'],
        ['Batas resonansi ideal', 25, 'Menjelaskan tidak ada respons tunak terbatas pada resonansi tepat tanpa redaman; respons tumbuh terhadap waktu.', 'Mengklaim benda nyata benar-benar mencapai tak hingga.'],
      ], R`$\omega_n=\sqrt{200/2}=10\,\text{rad/s}$ dan $\zeta=8/(2\sqrt{400})=0{,}2$. Pada frekuensi ini, $k-m\omega^2=0$, tetapi $c\omega=80\,\text{N/m}$. Maka $X=1/80=0{,}0125\,\text{m}=12{,}5\,\text{mm}$ dan $\phi=90^\circ$. Respons tunaknya $x=0{,}0125\sin(10t-\pi/2)\,\text{m}$. Pada model ideal c = 0 dengan resonansi tepat, solusi paksa memiliki amplitudo yang bertumbuh terhadap waktu; tidak ada amplitudo tunak terbatas. Batas linier dan kekuatan struktur membatasi penggunaan model nyata.`)],
  },

  unbalance: {
    id: 'gmd-unbalance-practice', kind: 'practice', slug: 'latihan-rotor-tak-seimbang', title: 'Latihan: jelaskan pengaruh putaran', difficulty: 'menengah', estimatedMinutes: 28,
    tags: ['unbalance', 'batas frekuensi'], intro: 'Latihan buatan ini membedakan gaya tetap dan gaya unbalance. Rujukan: ' + source('unbalance', '2 sampai 6') + '.',
    questions: [
      q('gmd-unbalance-pr-q1', 'Proses penyeimbangan mengurangi produk massa tak seimbang dan eksentrisitas menjadi setengah. Parameter lain serta putaran tetap. Bagaimana amplitudo respons tunak berubah?', [
        ['Menjadi seperempat karena gaya memuat ω².', 'Putaran tidak berubah. Faktor yang berubah hanya produk mu e.'],
        ['Tetap karena massa total hampir tetap.', 'Gaya masukan berkurang walau massa total hampir tetap.'],
        ['Menjadi setengah pada model linier.', 'Benar. Gaya dan respons sebanding dengan produk mu e.'],
      ], 2, 'Pisahkan parameter pembentuk gaya dari parameter pembentuk respons sistem.'),
      q('gmd-unbalance-pr-q2', 'Kamu menambah massa mesin untuk mengurangi simpangan. Apa yang perlu diperiksa sebelum menyatakan perubahan itu selalu membantu?', [
        ['Perpindahan frekuensi pribadi dan kedekatannya dengan putaran operasi.', 'Benar. Menambah massa menurunkan ωn dan dapat menggeser sistem mendekati resonansi.'],
        ['Hanya gaya unbalance karena k tidak berubah.', 'Penyebut respons juga berubah melalui massa total.'],
        ['Tidak perlu; massa lebih besar selalu memberi simpangan lebih kecil.', 'Kesimpulan ini tidak berlaku umum di dekat resonansi.'],
      ], 0, 'Bandingkan seluruh fungsi respons pada putaran kerja, bukan satu parameter saja.'),
      q('gmd-unbalance-pr-q3', R`Pada putaran sangat tinggi, amplitudo rumah mendekati $m_ue/M$. Apakah amplitudo percepatannya juga tetap?`, [
        ['Ya, karena simpangan tetap.', 'Percepatan harmonik memiliki faktor ω².'],
        ['Tidak; amplitudo percepatan tetap naik kira-kira sebanding ω².', 'Benar. Batas simpangan tidak sama dengan batas percepatan.'],
        ['Menjadi nol.', 'Kenaikan frekuensi membuat percepatan lebih besar untuk simpangan yang sama.'],
      ], 1, R`Amplitudo percepatan adalah $\omega^2X$. Jika X mendekati konstanta, percepatan naik dengan kuadrat frekuensi.`),
    ],
    guidedTasks: [{ id: 'gmd-unbalance-guided', mode: 'complete-the-bridge', title: 'Tambahkan ketergantungan gaya terhadap putaran',
      prompt: 'Kamu sudah mempunyai rumus respons untuk gaya sinus beramplitudo F0.',
      workSample: R`$X=F_0/\sqrt{(k-M\omega^2)^2+(c\omega)^2}$. Untuk rotor tak seimbang, gantikan $F_0$ dengan ...`,
      question: q('gmd-unbalance-guided-q', 'Penggantian mana yang benar?', [
        [R`$m_ue\omega$`, 'Satuan hasilnya kg m/s, bukan gaya.'],
        [R`$Mge$`, 'Bentuk ini bukan gaya harmonik akibat putaran dan satuannya juga salah.'],
        [R`$m_ue\omega^2$`, 'Benar. Ini amplitudo komponen gaya akibat massa yang berputar.'],
      ], 2, 'Cek satuan: kg × m × s⁻² = N.'),
    }],
    essayTasks: [essay('gmd-unbalance-essay', 'Bandingkan dua putaran tanpa salah menyimpulkan',
      R`Gunakan mesin Modul 8: $M=100\,\text{kg}$, $k=10^6\,\text{N/m}$, $c=1000\,\text{N s/m}$, $m_u=0{,}1\,\text{kg}$, dan $e=0{,}3\,\text{m}$. Bandingkan respons pada 1000 dan 6000 rpm. Jelaskan mengapa gaya naik tetapi simpangan turun, serta mengapa simpangan yang turun belum cukup untuk menyebut kondisi operasi aman.`,
      ['Cari dahulu frekuensi pribadi dan letak dua putaran terhadapnya.', R`Ubah rpm menjadi rad/s; hitung $F_0=m_ue\omega^2$ dan penyebut respons untuk tiap putaran.`, R`Bandingkan amplitudo dengan batas $m_ue/M$, lalu bahas percepatan, gaya tumpuan, dan batas struktur.`],
      [
        ['Model serta konversi', 25, 'Memakai massa total 100 kg dan konversi rpm yang benar.', 'Menambah massa unbalance dua kali atau memasukkan rpm langsung.'],
        ['Hitungan dua keadaan', 30, 'Menghitung gaya serta simpangan pada kedua putaran dengan satuan benar.', 'Menganggap F0 tetap saat putaran berubah.'],
        ['Alasan fisik', 25, 'Menjelaskan kedekatan 1000 rpm dengan frekuensi pribadi dan batas simpangan pada frekuensi tinggi.', 'Menyatakan gaya lebih besar selalu berarti simpangan lebih besar.'],
        ['Batas kesimpulan', 20, 'Membedakan simpangan dari percepatan, gaya tumpuan, tegangan, dan batas operasi.', 'Menyebut putaran tinggi aman hanya karena simpangan lebih kecil.'],
      ], R`$\omega_n=100\,\text{rad/s}$ atau sekitar $954{,}9\,\text{rpm}$. Pada 1000 rpm, $\omega=104{,}72\,\text{rad/s}$, $F_0=328{,}99\,\text{N}$, dan $X=2{,}309\,\text{mm}$. Pada 6000 rpm, $\omega=628{,}32\,\text{rad/s}$, $F_0=11843{,}53\,\text{N}$, dan $X=0{,}3078\,\text{mm}$. Putaran pertama dekat resonansi; putaran kedua menuju batas $m_ue/M=0{,}3000\,\text{mm}$. Percepatan $\omega^2X$ dan gaya tumpuan perlu diperiksa tersendiri. Model ini tidak menetapkan batas aman struktur atau rotor.`)],
  },

  isolation: {
    id: 'gmd-isolation-practice', kind: 'practice', slug: 'latihan-isolasi', title: 'Latihan: tentukan apa yang diteruskan', difficulty: 'menengah', estimatedMinutes: 30,
    tags: ['isolasi', 'koordinat relatif'], intro: 'Latihan buatan ini memeriksa pasangan masukan dan keluaran. Rujukan: ' + source('isolation', '2 sampai 10') + '.',
    questions: [
      q('gmd-isolation-pr-q1', R`Pada gerak sinus, amplitudo gaya pegas $kX=30\,\text{N}$ dan gaya damper $c\omega X=40\,\text{N}$. Berapa amplitudo gaya dinamik total ke landasan?`, [
        [R`$50\,\text{N}$`, 'Benar. Kedua komponen berbeda fase 90°, sehingga gabungkan sebagai akar jumlah kuadrat.'],
        [R`$70\,\text{N}$`, 'Penjumlahan langsung menganggap keduanya mencapai puncak pada saat yang sama.'],
        [R`$10\,\text{N}$`, 'Pengurangan langsung menganggap keduanya selalu berlawanan fase.'],
      ], 0, R`$F_T=\sqrt{30^2+40^2}=50\,\text{N}$.`),
      q('gmd-isolation-pr-q2', 'Defleksi statik suspensi menjadi dua kali dengan massa tetap. Bagaimana frekuensi pribadi berubah?', [
        ['Menjadi dua kali.', 'Defleksi statik lebih besar menunjukkan pegas lebih lunak.'],
        [R`Menjadi $1/\sqrt2$ kali.`, R`Benar. $\omega_n=\sqrt{g/\Delta}$.`],
        ['Tetap.', 'Kekakuan efektif berubah jika defleksi statik berubah pada massa tetap.'],
      ], 1, 'Kamu dapat memakai defleksi statik tanpa mengetahui massa dan kekakuan secara terpisah.'),
      q('gmd-isolation-pr-q3', 'Sistem sudah bekerja pada r = 3. Putaran diturunkan perlahan. Apa yang perlu diperiksa?', [
        ['Isolasi pasti makin baik saat putaran turun.', 'Menurunkan r dapat keluar dari daerah isolasi dan mendekati resonansi.'],
        ['Tidak ada perubahan karena k tetap.', 'Rasio frekuensi berubah meski pegas tetap.'],
        [R`Lintasan putaran dapat melewati $r=\sqrt2$ lalu daerah resonansi.`, 'Benar. Evaluasi perubahan frekuensi, bukan hanya keadaan awal.'],
      ], 2, 'Isolasi tergantung rasio frekuensi dan tidak selalu membaik saat putaran menurun.'),
    ],
    guidedTasks: [{ id: 'gmd-isolation-guided', mode: 'spot-the-error', title: 'Perbaiki gaya pegas pada landasan bergerak',
      prompt: 'Landasan bergerak y(t), sedangkan massa bergerak x(t). Keduanya diukur dari kerangka diam.',
      workSample: R`Temanmu menulis $m\ddot x+c\dot x+kx=0$ dan menyatakan gerak y tidak memengaruhi persamaan karena tidak ada gaya luar.`,
      question: q('gmd-isolation-guided-q', 'Persamaan mana yang memuat pengaruh landasan dengan benar?', [
        [R`$m\ddot x+c(\dot x-\dot y)+k(x-y)=0$`, 'Benar. Gaya pegas dan damper memakai gerak relatif kedua ujung.'],
        [R`$m(\ddot x-\ddot y)+c\dot x+kx=0$`, 'Bentuk ini mencampur percepatan relatif dengan gaya berdasarkan posisi absolut.'],
        [R`$m\ddot x+c\dot y+ky=0$`, 'Gaya pegas dan damper tidak hanya bergantung pada gerak landasan.'],
      ], 0, 'Gerak landasan menjadi masukan lewat deformasi pegas dan damper walau tidak ada gaya terpisah pada massa.'),
    }],
    essayTasks: [essay('gmd-isolation-essay', 'Jelaskan keputusan memilih redaman',
      R`Mesin sering melewati resonansi saat dinyalakan, lalu bekerja lama pada $r=3$. Dua opsi memiliki massa dan pegas sama: opsi A memakai $\zeta=0{,}05$, opsi B memakai $\zeta=0{,}30$. Bandingkan transmisibilitas pada $r=1$ dan $r=3$. Jelaskan mengapa satu opsi tidak otomatis unggul untuk semua keadaan. Nyatakan kriteria tambahan yang kamu butuhkan sebelum memilih.`,
      ['Bedakan kebutuhan saat start dan saat operasi tunak.', R`Gunakan $T_R=\sqrt{[1+(2\zeta r)^2]/[(1-r^2)^2+(2\zeta r)^2]}$ pada dua r.`, 'Bandingkan puncak dekat resonansi dan transmisi saat r = 3, lalu sebutkan batas simpangan/gaya serta lama melewati resonansi.'],
      [
        ['Kriteria dan model', 25, 'Menetapkan transmisibilitas dan membedakan fase start dari operasi.', 'Memilih opsi sebelum menyatakan ukuran yang dibandingkan.'],
        ['Perbandingan numerik', 30, 'Menghitung empat nilai TR dengan satuan tak berdimensi.', 'Memakai faktor magnifikasi gaya tetap tanpa pembilang transmisibilitas.'],
        ['Penjelasan sebab', 25, 'Menjelaskan redaman menekan puncak namun dapat meneruskan lebih banyak gangguan pada r tinggi.', 'Menyatakan redaman selalu menguntungkan atau selalu merugikan.'],
        ['Keputusan bersyarat', 20, 'Memerlukan batas gaya/simpangan, lama start, variasi putaran, dan batas mekanik sebelum keputusan akhir.', 'Menyebut salah satu opsi terbaik tanpa kriteria.'],
      ], R`Pada $r=1$, opsi A memberi $T_R=\sqrt{1+0{,}1^2}/0{,}1\approx10{,}05$, sedangkan B memberi $\sqrt{1+0{,}6^2}/0{,}6\approx1{,}944$. B lebih baik menekan respons dekat resonansi. Pada $r=3$, A memberi $T_R\approx0{,}1304$ dan B $T_R\approx0{,}2511$; A lebih baik untuk isolasi tunak. Kita masih perlu batas gaya tumpuan, simpangan maksimum, durasi melintasi resonansi, dan rentang putaran. Nilai tunak di r = 1 juga tidak langsung memprediksi puncak saat frekuensi berubah cepat.`)],
  },

  measurement: {
    id: 'gmd-measurement-practice', kind: 'practice', slug: 'latihan-alat-ukur', title: 'Latihan: nilai hasil ukur dengan batas galat', difficulty: 'menengah', estimatedMinutes: 28,
    tags: ['sensor', 'galat dinamik'], intro: 'Latihan buatan ini menilai apakah pembacaan sensor sesuai besaran yang diminta. Rujukan: ' + source('measurement', '2 sampai 10') + '.',
    questions: [
      q('gmd-measurement-pr-q1', 'Data sensor sinus memberi simpangan relatif puncak-ke-puncak 4 mm. Berapa amplitudo Z yang masuk ke rumus?', [
        [R`$4\,\text{mm}$`, 'Nilai puncak-ke-puncak mencakup dua amplitudo.'],
        [R`$2\,\text{mm}$`, 'Benar. Amplitudo adalah setengah jarak puncak-ke-puncak.'],
        [R`$4\sqrt2\,\text{mm}$`, R`Faktor $\sqrt2$ menghubungkan amplitudo dan RMS, bukan puncak-ke-puncak.`],
      ], 1, 'Periksa jenis ukuran sebelum memakai fungsi respons.'),
      q('gmd-measurement-pr-q2', 'Frekuensi masukan dan frekuensi pribadi sama-sama diberikan dalam Hz. Bagaimana kamu menghitung r?', [
        [R`$r=f/f_n$ langsung.`, 'Benar. Faktor 2π saling meniadakan dalam rasio.'],
        [R`$r=2\pi f/f_n$`, 'Rumus ini mencampur rad/s pada pembilang dan Hz pada penyebut.'],
        [R`$r=f/(2\pi f_n)$`, 'Kedua frekuensi harus memakai satuan sejenis sebelum dibagi.'],
      ], 0, R`$r=\omega/\omega_n=(2\pi f)/(2\pi f_n)=f/f_n$. Namun, rumus $a/\omega_n^2$ tetap memakai rad/s.`),
      q('gmd-measurement-pr-q3', 'Sensor memberi galat amplitudo kecil pada satu frekuensi. Apa yang masih perlu kamu cek untuk menyalin bentuk gelombang dengan baik?', [
        ['Tidak perlu apa pun; amplitudo sudah cukup.', 'Bentuk gelombang juga bergantung pada fase tiap komponen frekuensi.'],
        ['Hanya warna grafik.', 'Warna tidak menentukan ketepatan hasil ukur.'],
        ['Galat fase dan penguatan pada seluruh rentang sinyal.', 'Benar. Respons satu titik tidak mewakili sinyal dengan banyak frekuensi.'],
      ], 2, 'Kalibrasi dinamik harus sesuai rentang frekuensi yang benar-benar dipakai.'),
    ],
    guidedTasks: [{ id: 'gmd-measurement-guided', mode: 'complete-the-bridge', title: 'Ubah keluaran relatif menjadi percepatan',
      prompt: 'Sensor bekerja pada r kecil. Kalibrasi mekaniknya mengikuti z ≈ −ÿ/ωn².',
      workSample: R`Amplitudo relatif terukur $Z$. Amplitudo percepatan diperkirakan sebagai $a\approx[\ldots]$.`,
      question: q('gmd-measurement-guided-q', 'Isi bagian kosong dengan bentuk yang tepat.', [
        [R`$Z/\omega_n^2$`, 'Satuan hasilnya m s², bukan percepatan.'],
        [R`$\omega_n^2Z$`, 'Benar. Satuan s⁻² × m memberi m/s².'],
        [R`$\omega_n Z$`, 'Satuan hasilnya kecepatan, bukan percepatan.'],
      ], 1, 'Cek satuan membantu membedakan perkalian dan pembagian.'),
    }],
    essayTasks: [essay('gmd-measurement-essay', 'Periksa rentang sensor, bukan satu angka',
      R`Akselerometer memiliki $f_n=100\,\text{Hz}$ dan $\zeta=0{,}7$. Ia akan mengukur sinus dari 0 sampai 20 Hz. Jelaskan model keluarannya. Periksa apakah galat amplitudo mekanik berada di bawah 1% pada seluruh rentang itu. Lalu, jelaskan mengapa hasil itu tidak menjamin galat fase kecil. Pada 20 Hz, amplitudo percepatan $4\,\text{m/s}^2$; cari amplitudo gerak relatifnya.`,
      ['Ubah rentang frekuensi menjadi rentang r dan pilih penguatan terhadap kalibrasi percepatan.', R`Gunakan $G_a=1/\sqrt{(1-r^2)^2+(1{,}4r)^2}$. Periksa titik ujung dan titik ekstrem di dalam rentang.`, R`Cari maksimum Ga dari penyebutnya, lalu gunakan atan2 untuk fase dan $Z=G_a a/\omega_n^2$ untuk gerak relatif.`],
      [
        ['Definisi keluaran', 25, 'Memakai gerak relatif z serta penguatan Ga terhadap percepatan, bukan X/Y.', 'Memakai rasio seismometer sebagai penguatan kalibrasi percepatan.'],
        ['Pemeriksaan seluruh rentang', 30, R`Memeriksa $r=0$ sampai $0{,}2$ serta maksimum sekitar $r=\sqrt{0{,}02}$.`, 'Mengecek hanya frekuensi tertinggi lalu menganggap semua frekuensi memenuhi.'],
        ['Fase dan perpindahan', 25, 'Menghitung fase sekitar 16,26° dan Z sekitar 10,13 μm pada 20 Hz.', 'Memasukkan 100 Hz langsung sebagai ωn atau mengabaikan fase.'],
        ['Batas kesimpulan', 20, 'Menyebut hasil sebagai model mekanik ideal; noise, elektronik, dan batas langkah belum dinilai.', 'Mengklaim ketelitian total alat pasti 1%.'],
      ], R`Rentang $r=0$ sampai $0{,}2$. Penyebut kuadrat $D^2=(1-r^2)^2+1{,}96r^2=1-0{,}04r^2+r^4$ minimum pada $r^2=0{,}02$. Maka $G_{a,\max}=1/\sqrt{0{,}9996}\approx1{,}0002001$, atau galat maksimum sekitar $0{,}0200\%$, di bawah 1%. Pada r = 0,2, Ga = 1, tetapi fase tertinggalnya $\operatorname{atan2}(0{,}28,0{,}96)=16{,}26^\circ$. Dengan $\omega_n=2\pi(100)$, $Z=4/\omega_n^2=10{,}13\,\mu\text{m}$. Kesimpulan ini hanya mencakup model mekanik ideal; noise, rangkaian, dan batas langkah memerlukan data lain.`)],
  },

  modes: {
    id: 'gmd-modes-practice', kind: 'practice', slug: 'latihan-modus-getar', title: 'Latihan: baca makna matriks dan modus', difficulty: 'lanjut', estimatedMinutes: 34,
    tags: ['dua DoF', 'modus'], intro: 'Latihan buatan ini menghubungkan persamaan matriks dengan gerak fisik. Rujukan: ' + source('modes', '3 sampai 12') + '.',
    questions: [
      q('gmd-modes-pr-q1', 'Pegas penghubung dua massa dihilangkan. Kedua massa tetap memiliki pegas masing-masing ke dinding. Apa bentuk matriks kekakuannya?', [
        ['Semua elemen nol.', 'Pegas ke dinding tetap memberi kekakuan pada masing-masing massa.'],
        ['Elemen silang tetap bukan nol.', 'Tanpa penghubung dan tanpa kendala lain, gaya tiap massa tidak bergantung pada koordinat massa lain.'],
        ['Diagonal, tanpa elemen silang.', 'Benar. Kedua persamaan gerak tidak lagi terkopel melalui pegas.'],
      ], 2, 'Hilangkan hubungan fisiknya, lalu periksa suku silang persamaan.'),
      q('gmd-modes-pr-q2', 'Untuk sistem pegas konservatif pada koordinat yang konsisten, hasilmu memberi K12 berbeda dari K21. Apa yang pertama kali kamu periksa?', [
        ['Tanda dan lengan gaya atau turunan energi potensial.', 'Benar. Matriks kekakuan dari energi kuadratik harus simetris.'],
        ['Langsung ganti massa agar determinan lebih mudah.', 'Massa tidak memperbaiki kesalahan pada kekakuan.'],
        ['Hapus salah satu persamaan.', 'Dua koordinat bebas tetap memerlukan dua persamaan.'],
      ], 0, 'Cek silang dari energi membantu menemukan tanda momen yang tertukar.'),
      q('gmd-modes-pr-q3', 'Sistem simetris memiliki modus [1, 1] dan [1, −1]. Kedua massa dilepas dengan simpangan sama besar berlawanan dan kecepatan nol. Apa responsnya?', [
        ['Kedua modus pasti muncul.', 'Kondisi awal tepat sejajar modus kedua.'],
        ['Hanya modus [1, −1] yang muncul.', 'Benar. Koefisien modus searah nol untuk kondisi ini.'],
        ['Tidak ada gerak karena simpangan total nol.', 'Jumlah simpangan nol tidak berarti energi pegas nol.'],
      ], 1, 'Cocokkan vektor kondisi awal dengan vektor modus, bukan jumlah komponennya.'),
    ],
    guidedTasks: [{ id: 'gmd-modes-guided', mode: 'spot-the-error', title: 'Periksa satuan kekakuan rotasi',
      prompt: 'Benda kaku memiliki koordinat vertikal x dan sudut θ. Dua pegas berada pada jarak l1 dan l2 dari pusat massanya.',
      workSample: R`Temanmu menulis $K_{\theta\theta}=k_1l_1+k_2l_2$ dari $U=\frac12k_1(x-l_1\theta)^2+\frac12k_2(x+l_2\theta)^2$.`,
      question: q('gmd-modes-guided-q', 'Apa bentuk koefisien rotasi yang benar?', [
        [R`$k_1+k_2$`, 'Koefisien ini berlaku untuk translasi ketika kedua pegas berubah panjang sebesar x.'],
        [R`$k_1/l_1+k_2/l_2$`, 'Satuan dan ketergantungan lengan tidak sesuai energi.'],
        [R`$k_1l_1^2+k_2l_2^2$`, 'Benar. Koefisien θ² membawa kuadrat lengan pegas.'],
      ], 2, 'Kembangkan kuadrat energi atau turunkan U dua kali terhadap θ.'),
    }],
    essayTasks: [essay('gmd-modes-essay', 'Tentukan gerak dari dua modus',
      R`Dua massa masing-masing $2\,\text{kg}$ terhubung oleh satu pegas dan masing-masing terhubung ke dinding. Ketiga pegas memiliki $k=200\,\text{N/m}$. Awalnya $x_1=20\,\text{mm}$ dan $x_2=0$; kedua kecepatan nol. Susun neraca D’Alembert tiap massa, cari dua frekuensi serta modus, lalu tulis respons kedua massa. Jelaskan mengapa satu frekuensi saja tidak cukup.`,
      ['Pegas tengah merasakan x1 − x2. Gunakan arah positif yang sama untuk kedua massa.', R`Bentuk $\mathbf M$ dan $\mathbf K$, lalu selesaikan $\det(\mathbf K-\lambda\mathbf M)=0$.`, R`Uraikan vektor awal menjadi kombinasi [1, 1] dan [1, −1], lalu gunakan kecepatan awal nol.`],
      [
        ['Neraca dan matriks', 30, 'Menulis dua neraca dengan gaya penghubung berlawanan dan matriks simetris.', 'Menggunakan kx1 serta kx2 terpisah untuk pegas tengah.'],
        ['Frekuensi dan modus', 25, 'Memperoleh dua frekuensi dan rasio modus yang sesuai.', 'Melaporkan ω² sebagai ω atau mengabaikan tanda relatif.'],
        ['Kondisi awal dan respons', 30, 'Menemukan dua bobot modus 10 mm dan memenuhi simpangan/kecepatan awal.', 'Memakai satu modus yang tidak cocok dengan vektor awal.'],
        ['Makna fisik', 15, 'Menjelaskan superposisi serta pegas tengah yang tidak meregang pada modus searah.', 'Memberi hasil matriks tanpa menghubungkannya dengan gerak.'],
      ], R`Neracanya $2\ddot x_1+400x_1-200x_2=0$ dan $2\ddot x_2-200x_1+400x_2=0$. Kita memperoleh $\omega_1=10\,\text{rad/s}$ dengan modus $[1,1]^T$, serta $\omega_2=\sqrt{300}=17{,}32\,\text{rad/s}$ dengan modus $[1,-1]^T$. Karena $[20,0]^T=10[1,1]^T+10[1,-1]^T$ dalam mm, responsnya $x_1=10\cos(10t)+10\cos(\sqrt{300}t)\,\text{mm}$ dan $x_2=10\cos(10t)-10\cos(\sqrt{300}t)\,\text{mm}$. Kedua turunan nol saat t = 0. Satu modus tidak cukup karena vektor awal tidak sejajar salah satu modus.`)],
  },

  absorber: {
    id: 'gmd-absorber-practice', kind: 'practice', slug: 'latihan-penyerap-getaran', title: 'Latihan: pilih penyetelan dan cek batasnya', difficulty: 'lanjut', estimatedMinutes: 30,
    tags: ['absorber', 'desain'], intro: 'Latihan buatan ini menekankan keputusan desain, syarat ideal, dan batas langkah. Rujukan: ' + source('absorber', '2 sampai 6, 19 sampai 25') + '.',
    questions: [
      q('gmd-absorber-pr-q1', 'Dua absorber mempunyai rasio ka/ma sama. Apa kesimpulan yang langsung benar?', [
        ['Keduanya mempunyai frekuensi pribadi absorber yang sama.', 'Benar. Frekuensi absorber ditentukan oleh akar rasio ka/ma.'],
        ['Keduanya selalu mempunyai langkah yang sama.', 'Langkah juga bergantung pada nilai ka atau ma absolut serta gaya.'],
        ['Keduanya mempunyai pengaruh yang sama pada dua frekuensi sistem gabungan.', 'Rasio massa terhadap massa utama dapat berbeda, sehingga frekuensi gabungan berubah.'],
      ], 0, 'Kesamaan frekuensi penyetelan tidak membuat semua perilaku sistem identik.'),
      q('gmd-absorber-pr-q2', 'Absorber ideal tanpa damper membuat respons harmonik utama nol. Apakah keadaan ini memerlukan energi yang terus dibuang sebagai panas?', [
        ['Ya; pegas ideal selalu mengubah energi menjadi panas.', 'Pegas ideal menyimpan dan mengembalikan energi, bukan membuangnya sebagai panas.'],
        ['Tidak; gaya absorber dapat mengimbangi gaya pada massa utama.', 'Benar. Penyerapan ideal ini bekerja lewat dinamika gaya, bukan wajib lewat disipasi.'],
        ['Ya; energi selalu hilang karena massa utama berhenti.', 'Energi sistem tidak hilang hanya karena satu koordinat mempunyai amplitudo nol.'],
      ], 1, 'Pada komponen harmonik ideal dengan massa utama diam, daya gaya luar pada koordinat itu nol. Massa absorber tetap dapat menyimpan energi gerak.'),
      q('gmd-absorber-pr-q3', 'Mesin bekerja pada rentang putaran yang lebar. Apa kelemahan utama absorber tanpa redaman yang disetel pada satu putaran?', [
        ['Tidak bisa menghasilkan gaya sama sekali.', 'Absorber menghasilkan gaya pegas yang bergantung pada gerak relatif.'],
        ['Selalu menambah redaman tak hingga.', 'Absorber tanpa damper tidak menambah redaman viskos.'],
        ['Efektivitasnya sempit dan sistem gabungan memiliki dua resonansi baru.', 'Benar. Perubahan putaran dapat menjauh dari titik nol atau mendekati puncak baru.'],
      ], 2, 'Periksa seluruh rentang operasi dan batas langkah, bukan satu titik penyetelan.'),
    ],
    guidedTasks: [{ id: 'gmd-absorber-guided', mode: 'complete-the-bridge', title: 'Turunkan syarat nol dari persamaan absorber',
      prompt: 'Kamu ingin X utama nol, tetapi absorber tetap bergerak.',
      workSample: R`Persamaan harmonik absorber adalah $-k_aX+(k_a-m_a\omega^2)X_a=0$. Dengan $X=0$ dan $X_a\ne0$, maka ...`,
      question: q('gmd-absorber-guided-q', 'Hubungan apa yang harus dipenuhi?', [
        [R`$k_a+m_a\omega^2=0$`, 'Massa dan kekakuan positif tidak memenuhi hubungan ini. Tanda dinamiknya berbeda.'],
        [R`$k_a=m_a\omega^2$`, 'Benar. Koefisien Xa harus nol.'],
        [R`$k_a=m_a\omega$`, 'Satu pangkat ω hilang dan satuannya tidak cocok.'],
      ], 1, 'Syarat ini menyamakan frekuensi absorber dengan frekuensi gangguan.'),
    }],
    essayTasks: [essay('gmd-absorber-essay', 'Rancang dari batas langkah',
      R`Mesin menerima gaya harmonik $F_0=10\,\text{N}$ pada $\omega=10\,\text{rad/s}$. Kamu ingin memakai absorber ideal tanpa redaman. Amplitudo gerak absorber tidak boleh melebihi $50\,\text{mm}$. Tentukan massa absorber minimum dan kekakuan yang sesuai, lalu jelaskan tiga pemeriksaan yang masih diperlukan sebelum memakai hasil itu untuk desain nyata.`,
      ['Pada penyetelan ideal, gunakan gaya absorber untuk menyeimbangkan gaya masukan.', R`Gabungkan $k_a=m_a\omega^2$ dengan $|X_a|=F_0/k_a\le s_{\max}$.`, 'Cari batas massa dan kekakuan, lalu periksa perubahan putaran, dua frekuensi gabungan, redaman/transien, dan ruang gerak.'],
      [
        ['Model serta syarat', 25, 'Menyatakan absorber tanpa redaman, komponen harmonik khusus, dan penyetelan pada frekuensi gaya.', 'Mengklaim hasil berlaku pada semua frekuensi serta semua kondisi awal.'],
        ['Penurunan batas', 30, 'Menggabungkan syarat penyetelan dan batas langkah dengan ketaksamaan yang benar.', 'Menganggap massa lebih kecil selalu mengurangi langkah.'],
        ['Massa dan kekakuan', 20, 'Memperoleh ma minimum 2 kg dan ka = 200 N/m.', 'Memasukkan 50 mm tanpa konversi ke meter.'],
        ['Pemeriksaan desain', 25, 'Menyebut sedikitnya tiga hal: variasi frekuensi, resonansi gabungan, transien/redaman, langkah/gaya pegas, atau batas struktur.', 'Menyimpulkan mesin pasti diam dan aman dari satu kondisi ideal.'],
      ], R`Syarat penyetelan $k_a=m_a\omega^2$. Batas langkah memberi $F_0/(m_a\omega^2)\le0{,}050\,\text{m}$, sehingga $m_a\ge10/[10^2(0{,}050)]=2\,\text{kg}$. Untuk massa minimum, $k_a=2(10^2)=200\,\text{N/m}$. Hasil ini memberi amplitudo absorber 50 mm pada komponen harmonik khusus. Sebelum desain nyata, periksa perubahan putaran, dua frekuensi pribadi sistem gabungan, pengaruh redaman/transien, gaya serta ruang pegas, dan batas kekuatan sambungan. Massa utama serta kekakuan utamanya juga dibutuhkan untuk menentukan resonansi gabungan.`)],
  },
};
