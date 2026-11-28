import type { MaterialItem } from '@tutor/core';
import { mechanicsSpec } from '../simulations/spec';
import { question as q, theory as u, source } from './helpers-material';

const R = String.raw;

export const materials: Record<string, MaterialItem> = {
  basics: {
    id: 'gmd-basics-material', kind: 'material', slug: 'dasar-dan-getaran-bebas',
    title: 'Mulai dari gerak, lalu susun modelnya', estimatedMinutes: 24,
    tags: ['koordinat', 'D’Alembert', 'getaran bebas'],
    examHook: {
      prompt: 'Soal ujian sering memberi batang, pegas, atau benda yang menggelinding. Sebelum mencari frekuensi, koordinat apa yang cukup untuk menyatakan seluruh geraknya?',
      targetOutcome: 'Kamu dapat memilih koordinat, menggambar neraca D’Alembert, dan menentukan respons bebas dari dua kondisi awal.',
    },
    keyFormula: { label: 'Respons bebas tanpa redaman', latex: R`x(t)=x_0\cos\omega_n t+\frac{v_0}{\omega_n}\sin\omega_n t,\qquad \omega_n=\sqrt{\frac{k}{m}}`, note: 'Koordinat x diukur dari setimbang statik. Pegas linier, massa tetap, dan gaya luar setelah pelepasan nol.' },
    body: R`Kita mulai dengan gerak yang benar-benar boleh terjadi. **Derajat kebebasan** adalah jumlah koordinat bebas untuk menetapkan posisi sistem. Dua benda yang terhubung tali tak mulur bisa tetap mempunyai satu derajat kebebasan. Sebaliknya, satu batang yang boleh naik-turun dan berputar mempunyai dua.

### Contoh: kondisi awal menentukan amplitudo

Ambil contoh belajar $m=2\,\text{kg}$ dan $k=200\,\text{N/m}$. Massa mulai pada $x_0=20\,\text{mm}$ dengan $v_0=0{,}10\,\text{m/s}$.

1. Kita ubah simpangan menjadi $0{,}020\,\text{m}$, lalu hitung $\omega_n=\sqrt{200/2}=10\,\text{rad/s}$.
2. Koefisien kosinus langsung sama dengan $x_0$. Koefisien sinus harus menghasilkan kecepatan awal: $v_0/\omega_n=0{,}010\,\text{m}$.
3. Jadi, $x(t)=0{,}020\cos(10t)+0{,}010\sin(10t)\,\text{m}$. Cek dengan memasukkan $t=0$ dan menurunkannya terhadap waktu.

$$\boxed{A=\sqrt{x_0^2+(v_0/\omega_n)^2}=22{,}36\,\text{mm},\quad T_n=0{,}6283\,\text{s}}$$

Amplitudo melebihi simpangan awal karena massa juga membawa energi dari kecepatan awal. Hati-hati: frekuensi sudut $10\,\text{rad/s}$ bukan $10\,\text{Hz}$.

### Ruang lingkup sumber

Modul lama memakai kode MS3110; naskah ujian terbaru memakai MS3104. Istilah dan model dasar tetap kita cocokkan dengan isi sumber, bukan tahun unggah berkas.

Rujukan: ` + source('basics', '12 sampai 23') + '; ' + source('free', '2 sampai 17') + '.',
    microUnits: [
      u('gmd-basics-u1', 'Pilih koordinat dan titik nol',
        'Pilih koordinat yang membuat hubungan antarbagian mudah ditulis. Untuk pegas vertikal, kita biasanya memakai simpangan dari posisi setimbang setelah beban menggantung.',
        R`Jika $y$ diukur dari panjang pegas tanpa beban, $m\ddot y=mg-ky$. Tuliskan $y=\Delta+x$ dan $k\Delta=mg$. Kita mendapat $m\ddot x+kx=0$. Simbol $m$ menyatakan massa (kg), $k$ kekakuan (N/m), $g$ percepatan gravitasi (m/s²), serta $\Delta$ dan $x$ panjang (m).`,
        'Penghilangan mg berlaku untuk pegas translasi linier dengan gravitasi konstan. Pada bandul, gravitasi tetap memberi momen pemulih.',
        q('gmd-basics-u1-q', 'Kamu mengganti titik nol pegas vertikal dari panjang tanpa beban ke setimbang statik. Apa yang berubah?', [
          ['Frekuensi berubah karena berat hilang.', 'Berat tetap bekerja. Pergeseran titik nol hanya menghapus suku konstan dari persamaan.'],
          ['Suku konstan hilang; frekuensi tetap.', 'Benar. Kekakuan dan massa tidak berubah saat kita mengganti titik nol.'],
          ['Massa efektif menjadi nol.', 'Massa tetap memberi inersia meski gaya statik sudah seimbang.'],
        ], 1, R`Substitusi $y=\Delta+x$ memberi $m\ddot x+kx=mg-k\Delta=0$. Koefisien $m$ dan $k$ tetap.`)),
      u('gmd-basics-u2', 'Tulis gaya dan inersia dengan tanda yang sama',
        'Kita pilih arah positif, lalu gambar gaya nyata pada benda yang diisolasi. Prinsip D’Alembert menambahkan gaya inersia sebagai alat menyusun neraca.',
        R`Untuk massa: $\sum F_{\text{nyata}}-m\ddot x=0$. Untuk benda yang berputar terhadap titik tetap: $\sum M_O-J_O\ddot\theta=0$. Gaya inersia bukan gaya kontak baru. Bedakan panahnya dengan garis putus-putus. $J_O$ adalah momen inersia massa (kg m²), $\theta$ sudut (rad), dan $M_O$ momen gaya (N m).`,
        'Jangan menambahkan gaya inersia dua kali: pilih neraca D’Alembert bertanda nol atau bentuk Newton, lalu konsisten.',
        q('gmd-basics-u2-q', R`Pegas menarik massa ke kiri saat $x>0$. Dengan kanan positif, neraca mana yang tepat?`, [
          [R`$-kx-m\ddot x=0$`, 'Benar. Gaya nyata ke kiri dan suku inersia masuk dengan tanda negatif.'],
          [R`$kx-m\ddot x=0$`, 'Tanda gaya pegas keliru. Pegas harus menarik kembali menuju setimbang.'],
          [R`$-kx-m\ddot x=m\ddot x$`, 'Inersia dihitung dua kali. Sisi kanan neraca D’Alembert harus nol.'],
        ], 0, R`Neraca $-kx-m\ddot x=0$ setara dengan $m\ddot x+kx=0$. Untuk $x>0$, percepatannya negatif.`)),
      u('gmd-basics-u3', 'Pisahkan frekuensi, periode, dan kondisi awal',
        'Massa dan kekakuan menentukan laju osilasi. Cara melepas benda menentukan amplitudo serta fasenya. Kita perlu simpangan awal dan kecepatan awal untuk menulis satu respons tertentu.',
        R`$$\omega_n=\sqrt{k/m},\quad f_n=\frac{\omega_n}{2\pi},\quad T_n=\frac{2\pi}{\omega_n}.$$ Frekuensi $f_n$ bersatuan Hz, periode $T_n$ sekon, dan $\omega_n$ rad/s. Untuk $x=A\cos(\omega_n t-\phi)$, amplitudo $A=\sqrt{x_0^2+(v_0/\omega_n)^2}$.`,
        'Rumus ini memakai sistem bebas linier tanpa redaman. Menambah amplitudo dapat mengubah frekuensi jika pegas atau geometri sudah tidak linier.',
        q('gmd-basics-u3-q', 'Massa yang sama dilepas dari simpangan dua kali lebih besar. Pegas tetap linier dan kecepatan awal nol. Apa prediksimu?', [
          ['Periode menjadi dua kali.', 'Periode tidak bergantung pada amplitudo dalam model linier ini.'],
          ['Frekuensi menjadi dua kali.', 'Frekuensi ditentukan oleh k/m, yang tidak berubah.'],
          ['Amplitudo dua kali; periode tetap.', 'Benar. Kondisi awal mengubah besarnya gerak, bukan frekuensi model linier.'],
        ], 2, R`Jika $v_0=0$, responsnya $x=x_0\cos\omega_n t$. Menggandakan $x_0$ tidak mengubah argumen kosinus.`)),
      u('gmd-basics-u4', 'Periksa syarat sudut kecil',
        'Pada bandul, gaya berat mengembalikan benda ke posisi bawah. Kita boleh menyederhanakan sinus menjadi sudut hanya saat simpangan sudut cukup kecil.',
        R`Bandul titik memenuhi $mL^2\ddot\theta+mgL\sin\theta=0$. Jika $\sin\theta\approx\theta$, kita memperoleh $\omega_n=\sqrt{g/L}$. Untuk batang kaku, ganti $mL^2$ dengan $J_O$ dan lengan berat dengan jarak pusat massanya.`,
        'Gunakan radian dalam pendekatan sinus. Pada amplitudo besar, periode bandul bergantung pada amplitudo; rumus sudut kecil tidak lagi tepat.',
        q('gmd-basics-u4-q', 'Bandul mengalami simpangan awal 60°. Bagaimana kamu memakai rumus frekuensi sudut kecil?', [
          ['Pakai sebagai hasil tepat karena massa tidak muncul.', 'Hilangnya massa tidak membuat pendekatan sudut kecil berlaku pada sudut besar.'],
          ['Nyatakan sebagai perkiraan, atau gunakan model sinus penuh.', 'Benar. Kita harus menjaga batas pendekatan geometri.'],
          ['Ubah 60° ke radian, lalu anggap hasilnya tepat.', 'Konversi satuan wajib, tetapi tidak menghilangkan galat sin θ ≈ θ.'],
        ], 1, 'Konversi radian memperbaiki satuan. Ketepatan model tetap ditentukan oleh besar sudut.')),
    ],
    derivations: [{ id: 'gmd-basics-deriv-ic', title: 'Dari solusi umum ke dua kondisi awal', content: R`Mulai dari $x=C\cos\omega_n t+D\sin\omega_n t$. Pada $t=0$, kita mendapat $x_0=C$. Turunkan: $\dot x=-C\omega_n\sin\omega_n t+D\omega_n\cos\omega_n t$. Substitusi $t=0$ memberi $v_0=D\omega_n$, sehingga $D=v_0/\omega_n$. Kedua konstanta kini memiliki satuan panjang.` }],
    checkpoints: ['Saya dapat menjelaskan jumlah koordinat bebas dari kendala gerak.', 'Saya dapat membedakan gaya nyata dan gaya inersia.', 'Saya dapat memeriksa kedua kondisi awal dari x(t).'],
    simulation: mechanicsSpec('gmd-basics-visual', 'free'),
  },

  energy: {
    id: 'gmd-energy-material', kind: 'material', slug: 'energi-dan-parameter-ekuivalen',
    title: 'Satukan gerak lewat energi', estimatedMinutes: 28, tags: ['energi', 'ekuivalen', 'menggelinding', 'puntir'],
    examHook: { prompt: 'Pada soal batang, katrol, dan bola yang menggelinding, tiap komponen bergerak dengan laju berbeda. Mengapa kita tidak boleh langsung menjumlahkan semua massanya?', targetOutcome: 'Kamu dapat mengubah semua gerak ke satu koordinat, lalu memperoleh massa, kekakuan, dan redaman ekuivalen yang konsisten.' },
    keyFormula: { label: 'Frekuensi dari energi satu koordinat', latex: R`T=\tfrac12m_{\mathrm{eq}}\dot q^2,\quad U=\tfrac12k_{\mathrm{eq}}q^2,\quad \omega_n=\sqrt{k_{\mathrm{eq}}/m_{\mathrm{eq}}}`, note: 'Untuk koordinat sudut, koefisien inersia bersatuan kg m² dan kekakuan bersatuan N m/rad.' },
    body: R`Energi membantu saat gaya reaksi sulit kita cari. Kita tulis hubungan gerak dahulu, lalu jumlahkan energi kinetik dan potensial. **Parameter ekuivalen** menyatakan sistem yang sama pada satu koordinat pilihan; nilainya tidak harus sama dengan jumlah massa fisik.

### Contoh: silinder pejal yang menggelinding

Contoh belajar ini memakai silinder $m=2\,\text{kg}$, $R=0{,}10\,\text{m}$, dan pegas $k=300\,\text{N/m}$ yang terhubung ke pusat. Silinder menggelinding tanpa slip pada bidang datar.

1. Kita pilih perpindahan pusat $x$. Kendala tanpa slip memberi $\dot\theta=\dot x/R$.
2. Energi kinetik memuat translasi **dan** rotasi: $T=\frac12m\dot x^2+\frac12J_G(\dot x/R)^2$. Untuk silinder pejal, $J_G=\frac12mR^2=0{,}010\,\text{kg m}^2$.
3. Jadi, $m_{\rm eq}=m+J_G/R^2=3\,\text{kg}$. Pegas bergerak sebesar $x$, sehingga $k_{\rm eq}=300\,\text{N/m}$.

$$\boxed{\omega_n=\sqrt{300/3}=10\,\text{rad/s}}$$

Jika kita mengabaikan rotasi, frekuensi yang dihitung terlalu tinggi. Jangan mengganti silinder dengan bola tanpa mengganti momen inersianya. Bola pejal memakai $J_G=\frac25mR^2$.

### Catatan koreksi sumber

Beberapa slide menulis momen luas polar poros dengan pangkat $d^2$. Untuk penampang lingkaran pejal, bentuk yang benar $J_p=\pi d^4/32$, bersatuan m⁴. Cek satuan pada $k_\theta=GJ_p/L$: hasilnya N m, sesuai kekakuan puntir per radian.

Rujukan: ` + source('energy', '2 sampai 23') + '; ' + source('equivalent', '2 sampai 6') + '.',
    microUnits: [
      u('gmd-energy-u1', 'Tulis kendala sebelum menjumlahkan energi',
        'Satu koordinat bebas membuat posisi komponen lain ikut terikat. Rasio gerak itu masuk kuadrat karena energi memuat kuadrat kecepatan dan regangan.',
        R`Jika $x_i=a_iq$ dan $\theta_j=b_jq$, $$m_{\rm eq}=\sum_i m_i a_i^2+\sum_j J_jb_j^2,\qquad k_{\rm eq}=\sum_i k_i s_i^2.$$ Koefisien $s_i$ berasal dari regangan pegas $\delta_i=s_iq$. Jika $q$ panjang, $b_j$ bersatuan 1/m.`,
        'Rasio gerak harus sesuai geometri sekitar posisi setimbang. Pegas yang menghubungkan dua benda memakai beda perpindahan ujungnya.',
        q('gmd-energy-u1-q', 'Sebuah massa bergerak dua kali lebih jauh daripada koordinat q. Berapa kontribusinya pada massa ekuivalen?', [
          [R`$2m$`, 'Kecepatan memang dua kali, tetapi energi kinetik memakai kuadrat kecepatan.'],
          [R`$4m$`, R`Benar. $T=\tfrac12m(2\dot q)^2=\tfrac12(4m)\dot q^2$.`],
          [R`$m/4$`, 'Rasio ini berlaku bila massa bergerak setengah q, bukan dua kali q.'],
        ], 1, 'Kita menyamakan energi, bukan sekadar memindahkan label massa.')),
      u('gmd-energy-u2', 'Pilih seri, paralel, atau hubungan tuas',
        'Pegas paralel mengalami perubahan panjang yang sama. Pegas seri menyalurkan gaya yang sama jika sambungan di antaranya tidak punya massa. Untuk tuas, gunakan rasio perpindahan.',
        R`Paralel: $k_{\rm eq}=k_1+k_2$. Seri: $1/k_{\rm eq}=1/k_1+1/k_2$. Pegas pada lengan $a$ terhadap koordinat sudut memberi $U=\frac12k(a\theta)^2$, sehingga $k_\theta=ka^2$. Pada titik dengan $x=b\theta$, kontribusinya $k_x=k(a/b)^2$.`,
        'Jangan menentukan seri atau paralel hanya dari letak gambar. Periksa hubungan gaya serta regangannya; sambungan bermassa dapat menambah derajat kebebasan.',
        q('gmd-energy-u2-q', 'Pegas tetap, tetapi titik sambungnya pada tuas pindah dari a ke 2a. Kekakuan terhadap sudut menjadi berapa?', [
          ['Dua kali.', 'Gaya bertambah dua kali dan lengan momen juga dua kali.'],
          ['Tetap karena pegasnya sama.', 'Kekakuan pegas fisik tetap, tetapi kekakuan terhadap sudut berubah.'],
          ['Empat kali.', R`Benar. $k_\theta=k(2a)^2=4ka^2$.`],
        ], 2, 'Hubungan energi langsung menunjukkan kuadrat lengan pegas.')),
      u('gmd-energy-u3', 'Gunakan energi tanpa menghapus kehilangan energi',
        'Tanpa redaman dan gaya luar, energi kinetik berpindah menjadi energi potensial lalu kembali lagi. Saat redaman ada, energi mekanik berkurang dan tidak boleh kita anggap tetap.',
        R`Untuk model konservatif: $\frac{d}{dt}(T+U)=0$. Dari $T=\frac12m_{\rm eq}\dot q^2$ dan $U=\frac12k_{\rm eq}q^2$ kita memperoleh $m_{\rm eq}\ddot q+k_{\rm eq}q=0$. Dengan peredam viskos, daya hilangnya $c_{\rm eq}\dot q^2$, dan $c_{\rm eq}=\sum c_i s_i^2$.`,
        'Menyamakan energi maksimum membutuhkan keadaan bebas konservatif yang sesuai. Untuk gaya paksa dan redaman, sertakan kerja serta daya yang masuk/keluar.',
        q('gmd-energy-u3-q', 'Sistem memakai damper. Seseorang menetapkan T + U tetap untuk seluruh gerak. Apa yang perlu kamu koreksi?', [
          ['Tambahkan energi yang hilang melalui damper.', 'Benar. Damper mengubah energi mekanik menjadi panas.'],
          ['Hapus semua energi kinetik.', 'Massa yang bergerak tetap membawa energi kinetik.'],
          ['Ganti k dengan c di energi potensial.', 'Peredam tidak menyimpan energi elastik seperti pegas.'],
        ], 0, R`Neraca daya menjadi $\frac{d}{dt}(T+U)=F\dot q-c_{\rm eq}\dot q^2$.`)),
      u('gmd-energy-u4', 'Bedakan momen massa dan momen luas',
        'Pada getaran puntir, cakram menyimpan energi kinetik melalui momen inersia massa. Poros memberi kekakuan melalui sifat bahan dan bentuk penampang. Kedua besaran ini memakai simbol mirip, tetapi satuannya berbeda.',
        R`$$k_\theta=\frac{GJ_p}{L},\quad J_p=\frac{\pi d^4}{32},\quad \omega_n=\sqrt{\frac{k_\theta}{J_O}}.$$ Modulus geser $G$ bersatuan Pa, panjang $L$ dan diameter $d$ meter, $J_p$ m⁴, serta $J_O$ kg m². Untuk poros berongga, $J_p=\pi(d_o^4-d_i^4)/32$.`,
        'Rumus poros ini memakai puntir elastik linier penampang lingkaran. Jangan memasukkan Jp ke tempat JO dalam energi kinetik.',
        q('gmd-energy-u4-q', 'Diameter poros pejal menjadi dua kali; bahan, panjang, dan cakram tetap. Apa yang terjadi pada frekuensi puntir?', [
          ['Menjadi dua kali.', 'Kekakuan poros berubah dengan pangkat empat diameter.'],
          ['Menjadi empat kali.', 'Benar. Kekakuan 16 kali, sehingga akar rasio kekakuan menjadi empat kali.'],
          ['Menjadi 16 kali.', 'Frekuensi sebanding dengan akar kekakuan, bukan kekakuan langsung.'],
        ], 1, R`$J_p\propto d^4$ dan $\omega_n\propto\sqrt{J_p}$. Dengan $J_O$ tetap, $\omega_n\propto d^2$.`)),
    ],
    derivations: [{ id: 'gmd-energy-spring-mass', title: 'Mengapa massa pegas menyumbang sepertiganya?', content: R`Untuk pegas homogen bermassa $m_s$ dan panjang $L$, asumsikan kecepatan naik linier dari nol di ujung tetap ke $\dot x$ di ujung gerak. Elemen pada posisi $y$ memiliki $v(y)=(y/L)\dot x$ dan $dm=(m_s/L)dy$. Jadi, $T_s=\int_0^L\frac12(y\dot x/L)^2(m_s/L)dy=\frac16m_s\dot x^2$. Dengan massa ujung $m$, kita memperoleh $m_{\rm eq}=m+m_s/3$. Faktor 1/3 bergantung pada bentuk gerak linier ini, bukan aturan untuk semua pegas bermassa.` }],
    checkpoints: ['Saya menulis rasio gerak sebelum menghitung parameter ekuivalen.', 'Saya memasukkan energi rotasi saat benda menggelinding.', 'Saya membedakan momen luas polar dan momen inersia massa.'],
    simulation: mechanicsSpec('gmd-energy-visual', 'equivalent'),
  },

  viscous: {
    id: 'gmd-viscous-material', kind: 'material', slug: 'redaman-viskos-dan-identifikasi', title: 'Baca redaman dari bentuk respons', estimatedMinutes: 26, tags: ['redaman', 'logarithmic decrement', 'identifikasi'],
    examHook: { prompt: 'Rekaman getaran memperlihatkan puncak yang makin kecil. Bagaimana kamu memperoleh kekakuan dan redaman tanpa mengukur gaya damper secara langsung?', targetOutcome: 'Kamu dapat memilih jenis respons, memakai kondisi awal, dan mengubah periode serta rasio puncak menjadi parameter sistem.' },
    keyFormula: { label: 'Parameter redaman bebas viskos', latex: R`\zeta=\frac{c}{2\sqrt{km}},\quad \omega_d=\omega_n\sqrt{1-\zeta^2},\quad \delta=\frac{2\pi\zeta}{\sqrt{1-\zeta^2}}`, note: 'Frekuensi teredam dan logarithmic decrement berlaku untuk respons bebas berosilasi dengan rasio redaman antara nol dan satu.' },
    body: R`Peredam viskos menghasilkan gaya yang melawan **kecepatan relatif** kedua ujungnya. Dalam model linier, besar gaya itu sebanding dengan kecepatan. Kita perlu membedakan frekuensi pribadi tanpa redaman, $\omega_n$, dari frekuensi osilasi yang benar-benar terlihat, $\omega_d$.

### Contoh dari Modul 5

Sistem memiliki $m=1\,\text{kg}$, $k=400\,\text{N/m}$, dan $c=30\,\text{N s/m}$.

1. Kita hitung $\omega_n=\sqrt{400/1}=20\,\text{rad/s}$.
2. Redaman kritisnya $c_c=2\sqrt{400(1)}=40\,\text{N s/m}$, sehingga $\zeta=30/40=0{,}75$.
3. Karena $\zeta<1$, sistem masih berosilasi: $\omega_d=20\sqrt{1-0{,}75^2}$.

$$\boxed{\omega_d=13{,}23\,\text{rad/s},\qquad T_d=0{,}4750\,\text{s}}$$

Nah, periode yang kita ukur pada rekaman adalah $T_d$, bukan langsung $2\pi/\omega_n$. Perbedaannya besar pada contoh ini karena redamannya tidak kecil.

Untuk contoh puncak searah dengan rasio $x_1/x_2=2$, $\delta=\ln2$ memberi $\zeta=0{,}10965$. Kita memakai bentuk eksak agar tidak menganggap semua redaman kecil.

Rujukan: ` + source('viscous', '2 sampai 15') + '; ' + source('decrement', '3 sampai 6') + '.',
    microUnits: [
      u('gmd-viscous-u1', 'Tentukan jenis respons sebelum mencari frekuensi',
        'Redaman kecil mengurangi amplitudo sambil tetap mengizinkan osilasi. Redaman yang cukup besar membuat sistem kembali tanpa pola bolak-balik berulang.',
        R`Akar persamaan karakteristik adalah $s_{1,2}=\omega_n(-\zeta\pm\sqrt{\zeta^2-1})$. Jika $0<\zeta<1$, respons berosilasi. Jika $\zeta=1$, respons kritis. Jika $\zeta>1$, respons lewat redam memakai dua eksponensial nyata. $c_c=2m\omega_n$ menyatakan redaman kritis.`,
        R`Untuk $\zeta\ge1$, jangan melaporkan akar imajiner sebagai frekuensi osilasi nyata. Nilai $\omega_n$ tetap berguna sebagai parameter sistem.`,
        q('gmd-viscous-u1-q', R`Kamu mendapat $\zeta=1{,}25$. Apa makna $\omega_n\sqrt{1-\zeta^2}$?`, [
          ['Frekuensi osilasi negatif.', 'Frekuensi nyata tidak diperoleh dengan mengambil akar negatif.'],
          ['Sistem tidak memiliki massa atau kekakuan.', 'Massa dan kekakuan tetap ada; bentuk responsnya berubah.'],
          ['Rumus ωd untuk respons berosilasi tidak berlaku.', 'Benar. Gunakan dua akar nyata untuk menulis respons lewat redam.'],
        ], 2, 'Model masih sah, tetapi cabang solusi yang kita pilih harus sesuai nilai ζ.')),
      u('gmd-viscous-u2', 'Masukkan dua kondisi awal',
        'Eksponensial menentukan laju penyusutan. Sinus dan kosinus menentukan gerak di dalam selubung itu. Saat menurunkan respons, kita perlu menurunkan kedua faktor.',
        R`Untuk $0\le\zeta<1$: $$x(t)=e^{-\zeta\omega_n t}\left[x_0\cos\omega_dt+\frac{v_0+\zeta\omega_nx_0}{\omega_d}\sin\omega_dt\right].$$ Simpangan $x_0$ bersatuan m, kecepatan $v_0$ m/s, dan $t$ sekon. Suku $\zeta\omega_nx_0$ muncul dari turunan eksponensial.`,
        'Koordinat diukur dari setimbang statik; redaman viskos dan parameter dianggap konstan. Gaya luar setelah pelepasan nol.',
        q('gmd-viscous-u2-q', R`Massa dilepas dari $x_0>0$ dengan $v_0=0$. Bolehkah kita selalu menulis $x=x_0e^{-\zeta\omega_nt}\cos\omega_dt$?`, [
          ['Boleh karena kosinus bernilai satu saat t = 0.', 'Kondisi simpangan cocok, tetapi turunannya memberi kecepatan awal yang salah.'],
          ['Tidak; perlu suku sinus untuk memenuhi kecepatan awal.', 'Benar. Suku sinus mengimbangi turunan eksponensial pada t = 0.'],
          ['Tidak; eksponensial harus dihapus.', 'Eksponensial justru menyatakan peluruhan akibat redaman.'],
        ], 1, R`Turunan bentuk yang diusulkan pada nol adalah $-\zeta\omega_nx_0$, bukan nol.`)),
      u('gmd-viscous-u3', 'Ukur puncak searah dan jumlah siklus',
        'Untuk getaran viskos bebas, perbandingan dua puncak searah tetap. Menggunakan beberapa siklus membantu meredam pengaruh galat baca satu puncak.',
        R`Jika $x_i$ dan $x_{i+n}$ adalah besar puncak searah yang terpisah $n$ siklus, $$\delta=\frac1n\ln\frac{x_i}{x_{i+n}},\qquad \zeta=\frac{\delta}{\sqrt{4\pi^2+\delta^2}}.$$ Periode teredam $T_d=(t_{i+n}-t_i)/n$ memberi $\omega_d=2\pi/T_d$.`,
        'Gunakan puncak dengan arah sama. Puncak positif ke puncak negatif terdekat berjarak setengah periode. Hindari data yang sudah mendekati noise.',
        q('gmd-viscous-u3-q', 'Puncak pertama dan keempat searah berjarak waktu 1,5 s. Periode mana yang kamu gunakan?', [
          [R`$0{,}50\,\text{s}$`, 'Benar. Ada tiga selang siklus antara puncak pertama dan keempat.'],
          [R`$0{,}375\,\text{s}$`, 'Empat puncak hanya membentuk tiga selang waktu.'],
          [R`$1{,}50\,\text{s}$`, 'Selang ini memuat tiga periode, bukan satu.'],
        ], 0, 'Hitung selang antar puncak, bukan jumlah titik puncaknya.')),
      u('gmd-viscous-u4', 'Ubah data respons menjadi parameter sistem',
        'Periode saja belum cukup untuk memisahkan kekakuan dan massa. Dengan massa yang diketahui, kita bisa memakai periode serta redaman untuk memperoleh k dan c.',
        R`Urutannya: $\delta\to\zeta\to\omega_d\to\omega_n\to(k,c)$. Gunakan $$\omega_n=\frac{\omega_d}{\sqrt{1-\zeta^2}},\quad k=m\omega_n^2,\quad c=2m\omega_n\zeta.$$ Untuk sistem bertuas, $m$, $k$, dan $c$ harus semuanya merujuk ke koordinat yang sama.`,
        'Rasio puncak tidak boleh dipakai mentah untuk redaman Coulomb atau respons paksa yang masih mendapat energi dari penggerak.',
        q('gmd-viscous-u4-q', 'Grafik memberi periode dan rasio puncak, tetapi massa tidak diketahui. Apa yang dapat kamu tentukan secara unik?', [
          ['Massa, k, dan c masing-masing.', 'Satu respons tanpa skala massa tidak memisahkan ketiga parameter absolut.'],
          ['Hanya simpangan awal.', 'Periode dan peluruhan tetap memuat informasi dinamika.'],
          [R`$\omega_n$, $\zeta$, $k/m$, dan $c/m$.`, 'Benar. Kita memperoleh rasio parameter tanpa mengetahui skala massa.'],
        ], 2, R`Membagi persamaan dengan $m$ memberi $\ddot x+(c/m)\dot x+(k/m)x=0$.`)),
    ],
    derivations: [{ id: 'gmd-viscous-critical', title: 'Respons kritis tidak memakai rumus ωd', content: R`Saat $\zeta=1$, kedua akar sama dengan $-\omega_n$. Solusinya $x=(A+Bt)e^{-\omega_nt}$. Kondisi awal memberi $A=x_0$ dan $B=v_0+\omega_nx_0$. Jadi, $x=[x_0+(v_0+\omega_nx_0)t]e^{-\omega_nt}$. Bentuk ini tetap terbatas meski $\omega_d=0$; kita tidak membagi dengan $\omega_d$.` }],
    checkpoints: ['Saya memilih cabang solusi dari nilai ζ.', 'Saya menghitung jumlah selang puncak dengan tepat.', 'Saya memeriksa simpangan dan kecepatan awal.'],
    simulation: mechanicsSpec('gmd-viscous-visual', 'damped'),
  },

  coulomb: {
    id: 'gmd-coulomb-material', kind: 'material', slug: 'redaman-gesekan', title: 'Kenali gesekan dari penurunan amplitudo', estimatedMinutes: 20, tags: ['Coulomb', 'gesekan', 'berhenti'],
    examHook: { prompt: 'Dua rekaman sama-sama menyusut. Rekaman pertama memiliki rasio puncak tetap; yang kedua memiliki selisih puncak tetap. Apakah model redamannya sama?', targetOutcome: 'Kamu dapat menyusun persamaan per arah gerak, menghitung penurunan amplitudo, dan memeriksa kapan massa berhenti.' },
    keyFormula: { label: 'Penurunan amplitudo akibat gesekan Coulomb', latex: R`\Delta A_{\text{setengah siklus}}=\frac{2F_c}{k},\qquad \Delta A_{\text{siklus}}=\frac{4F_c}{k}`, note: 'Gaya gesek kinetik sebanding dengan gaya normal saat massa bergeser. Periksa gesekan statik setiap kali kecepatan mencapai nol.' },
    body: R`Gesekan kering melawan arah geser. **Model Coulomb** menganggap besar gesekan kinetik tetap, $F_c=\mu_kN$. Gaya itu tidak sebanding dengan laju seperti gaya peredam viskos.

### Contoh: gerak berhenti sebelum kembali ke nol

Contoh belajar: $m=2\,\text{kg}$, $k=200\,\text{N/m}$, $\mu_s=\mu_k=0{,}10$, dan $g=9{,}81\,\text{m/s}^2$. Massa di bidang datar dilepas dari $x_0=60\,\text{mm}$.

1. Kita hitung $F_c=\mu mg=1{,}962\,\text{N}$. Rentang yang bisa ditahan gesekan statik adalah $|x|\le F_c/k=9{,}81\,\text{mm}$.
2. Setiap setengah siklus yang lengkap mengurangi besar titik balik sebesar $2F_c/k=19{,}62\,\text{mm}$.
3. Titik baliknya $+60$, $-40{,}38$, $+20{,}76$, lalu $-1{,}14\,\text{mm}$. Pada titik terakhir, gaya pegas tidak cukup untuk memulai gerak kembali.

$$\boxed{x_{\rm akhir}=-1{,}14\,\text{mm},\quad t_{\rm berhenti}=3\pi/10=0{,}9425\,\text{s}}$$

Hasil akhir yang tidak nol tetap masuk akal: gesekan statik menahan gaya pegas yang tersisa. Jangan meneruskan rumus amplitudo hingga menghasilkan amplitudo negatif.

Rujukan: ` + source('coulomb', '2 sampai 6') + '. Contoh angka di atas dibuat untuk memeriksa tahap berhenti secara jelas.',
    microUnits: [
      u('gmd-coulomb-u1', 'Tentukan tanda gesekan dari kecepatan',
        'Posisi menyatakan sisi massa terhadap setimbang. Kecepatan menyatakan arah geraknya. Gaya pegas melawan posisi, tetapi gaya gesek melawan kecepatan.',
        R`Saat bergeser, $$m\ddot x+kx+F_c\operatorname{sgn}(\dot x)=0.$$ Jika $\dot x>0$, gaya gesek $-F_c$. Jika $\dot x<0$, gaya gesek $+F_c$. Normal $N$ bersatuan N dan koefisien gesek $\mu_k$ tidak bersatuan.`,
        'Bentuk signum hanya menyatakan fase bergeser. Pada kecepatan nol, gunakan syarat gesekan statik, bukan langsung menetapkan gaya gesek nol.',
        q('gmd-coulomb-u1-q', 'Massa berada di kanan setimbang, tetapi sedang bergerak ke kiri. Ke mana arah gaya gesek?', [
          ['Ke kiri karena x positif.', 'Posisi menentukan gaya pegas, bukan arah gesekan.'],
          ['Ke kanan karena gerak ke kiri.', 'Benar. Gesekan kinetik melawan arah kecepatan.'],
          ['Nol saat massa mendekati setimbang.', 'Gesekan kinetik tetap bekerja selama massa bergeser.'],
        ], 1, 'Kita perlu membaca tanda x dan tanda kecepatan secara terpisah.')),
      u('gmd-coulomb-u2', 'Gunakan titik setimbang sementara per setengah siklus',
        'Selama arah gerak belum berubah, gaya gesek konstan. Kita bisa menulis solusi harmonik terhadap titik setimbang yang bergeser, lalu mengganti cabang saat gerak berbalik.',
        R`Dari $x(0)=A>0$ dan $\dot x(0)=0$, gerak ke kiri memenuhi $m\ddot x+kx=F_c$. Solusinya $$x(t)=\left(A-\frac{F_c}{k}\right)\cos\omega_nt+\frac{F_c}{k},\quad\omega_n=\sqrt{k/m}.$$ Titik balik pertama pada $t=\pi/\omega_n$ adalah $-A+2F_c/k$.`,
        'Gerak harus berhasil mulai: kA > μsN. Setelah titik balik, periksa apakah gesekan statik menahan massa sebelum memakai cabang berikutnya.',
        q('gmd-coulomb-u2-q', 'Mengapa solusi setengah siklus memuat suku konstan Fc/k?', [
          ['Massa berubah saat bergerak.', 'Massa tetap; gaya konstan menggeser titik setimbang cabang gerak.'],
          ['Periode selalu berubah.', R`Dalam fase bergeser ideal, frekuensi sudut tetap $\sqrt{k/m}$.`],
          ['Gesekan konstan menggeser titik setimbang cabang itu.', 'Benar. Kita menyelesaikan persamaan dengan ruas kanan konstan.'],
        ], 2, R`Substitusi $z=x-F_c/k$ memberi $m\ddot z+kz=0$ untuk cabang gerak ke kiri.`)),
      u('gmd-coulomb-u3', 'Bedakan selisih tetap dari rasio tetap',
        'Energi yang hilang oleh gesekan sebanding dengan jarak geser. Akibatnya, selisih amplitudo titik balik tetap selama cabang geraknya masih berlangsung.',
        R`Untuk titik balik dengan besar $A$ dan $B$, $$\tfrac12k(A^2-B^2)=F_c(A+B).$$ Membagi dengan $A+B$ memberi $A-B=2F_c/k$. Puncak searah berjarak satu siklus, sehingga selisihnya $4F_c/k$.`,
        'Jangan memakai logarithmic decrement viskos jika data justru memperlihatkan selisih tetap. Data nyata bisa memuat kedua jenis redaman.',
        q('gmd-coulomb-u3-q', 'Puncak searah turun dari 30 menjadi 24 lalu 18 mm. Model awal mana yang paling sesuai?', [
          ['Coulomb, karena selisih puncaknya tetap.', 'Benar. Penurunan 6 mm per siklus sesuai model gesekan konstan.'],
          ['Viskos, karena semua puncak mengecil.', 'Pengecilan saja belum membedakan model. Rasio 30/24 dan 24/18 berbeda.'],
          ['Tanpa redaman, karena periodenya bisa tetap.', 'Periode hampir tetap tidak berarti energi tetap.'],
        ], 0, 'Pilih model dari pola penyusutan, lalu periksa apakah pola itu bertahan pada lebih banyak data.')),
    ],
    derivations: [{ id: 'gmd-coulomb-stop', title: 'Syarat berhenti memakai gesekan statik', content: R`Pada titik balik, $\dot x=0$. Jika $|kx|\le\mu_sN$, gesekan statik dapat menyeimbangkan pegas dan massa tetap diam. Jika $|kx|>\mu_sN$, massa mulai bergerak lagi. Sesudah bergeser, besar gesekan menjadi $\mu_kN$. Jangan menyamakan $\mu_s$ dan $\mu_k$ kecuali soal atau asumsi model memang membolehkannya.` }],
    checkpoints: ['Saya menentukan arah gesek dari arah kecepatan.', 'Saya membedakan jarak setengah siklus dan satu siklus.', 'Saya memeriksa gesekan statik pada titik balik.'],
    simulation: mechanicsSpec('gmd-coulomb-visual', 'coulomb'),
  },

  harmonic: {
    id: 'gmd-harmonic-material', kind: 'material', slug: 'gaya-harmonik-dan-resonansi', title: 'Hubungkan gaya, frekuensi, dan fase', estimatedMinutes: 28, tags: ['getaran paksa', 'resonansi', 'fase'],
    examHook: { prompt: 'Gaya yang sama menghasilkan amplitudo berbeda pada dua kecepatan putar. Bagaimana kamu memilih rumus dan membaca fase responsnya?', targetOutcome: 'Kamu dapat memisahkan transien dari respons tunak, menghitung amplitudo/fase, serta menilai pengaruh redaman dan resonansi.' },
    keyFormula: { label: 'Amplitudo respons tunak terhadap gaya harmonik', latex: R`X=\frac{F_0}{\sqrt{(k-m\omega^2)^2+(c\omega)^2}}=\frac{F_0/k}{\sqrt{(1-r^2)^2+(2\zeta r)^2}}`, note: 'Rasio frekuensi membandingkan frekuensi gaya dengan frekuensi pribadi. Gunakan amplitudo gaya, bukan nilai RMS.' },
    body: R`Saat gaya periodik terus bekerja, sistem terus mendapat energi. **Respons tunak** adalah bagian respons yang berulang pada frekuensi gaya masukan. Respons awal atau **transien** masih dapat menyertai bagian ini, terutama saat redaman kecil.

### Contoh: hitung amplitudo lalu tentukan fase

Contoh belajar memakai $m=2\,\text{kg}$, $k=200\,\text{N/m}$, $c=8\,\text{N s/m}$, dan $F(t)=1\sin(8t)\,\text{N}$.

1. Kita hitung kekakuan dinamik nyata: $k-m\omega^2=200-2(8^2)=72\,\text{N/m}$.
2. Suku redamannya $c\omega=8(8)=64\,\text{N/m}$. Kedua suku berbeda fase, sehingga kita gabungkan sebagai akar jumlah kuadrat.
3. $X=1/\sqrt{72^2+64^2}=0{,}01038\,\text{m}$. Fase tertinggalnya $\phi=\operatorname{atan2}(64,72)=41{,}63^\circ$.

$$\boxed{x_{\rm tunak}(t)=10{,}38\sin(8t-0{,}7266)\,\text{mm}}$$

Simpangan statiknya hanya $F_0/k=5\,\text{mm}$. Amplitudo dinamik lebih besar karena frekuensi gaya mendekati frekuensi pribadi. Persamaan tunak ini belum menjamin kondisi awal tertentu; tambahkan solusi homogen jika soal meminta seluruh respons.

Rujukan: ` + source('harmonic', '3 sampai 16') + '.',
    microUnits: [
      u('gmd-harmonic-u1', 'Pisahkan dua bagian respons',
        'Pada awal gerak, massa merespons kondisi awal sekaligus gaya masukan. Dengan redaman positif, bagian bebas biasanya menyusut. Bagian yang dipertahankan gaya tetap ada.',
        R`Persamaannya $m\ddot x+c\dot x+kx=F_0\sin\omega t$. Tulis $x=x_h+x_p$. Bagian $x_h$ memenuhi persamaan tanpa gaya; bagian $x_p=X\sin(\omega t-\phi)$ menyatakan respons tunak. $F_0$ dalam N dan $X$ dalam m.`,
        'Tanpa redaman, bagian homogen tidak otomatis hilang. Tepat pada resonansi tanpa redaman, tidak ada respons tunak dengan amplitudo terbatas.',
        q('gmd-harmonic-u1-q', 'Sistem tanpa redaman diberi gaya sinus. Bolehkah kamu membuang respons bebas hanya karena waktunya sudah lama?', [
          ['Boleh, semua respons bebas pasti hilang.', 'Tanpa redaman, model tidak menghilangkan energi respons bebas.'],
          ['Tidak, perlu kondisi awal atau mekanisme redam yang jelas.', 'Benar. Respons bebas dapat tetap menyertai respons paksa.'],
          ['Boleh jika frekuensi masukan bukan nol.', 'Frekuensi masukan tidak menentukan peluruhan respons bebas.'],
        ], 1, 'Istilah tunak perlu dibaca bersama asumsi redaman dan kondisi awal.')),
      u('gmd-harmonic-u2', 'Pakai kuadran fase yang benar',
        'Di bawah frekuensi pribadi, gaya pegas lebih dominan. Di atasnya, inersia lebih dominan. Pergantian tanda suku k − mω² mengubah kuadran fase.',
        R`Untuk $c>0$, gunakan $$\phi=\operatorname{atan2}(c\omega,k-m\omega^2).$$ Jika $r<1$, $0<\phi<90^\circ$. Pada $r=1$, $\phi=90^\circ$. Jika $r>1$, $90^\circ<\phi<180^\circ$. Simpangan tertinggal terhadap gaya sesuai pilihan sinus yang sama.`,
        'Arctan biasa dapat mengembalikan sudut negatif untuk r > 1. Koreksi kuadrannya; amplitudo X tetap tidak negatif.',
        q('gmd-harmonic-u2-q', 'Untuk r > 1, kalkulator memberi arctan sebesar −8°. Fase tertinggal mana yang sesuai?', [
          ['−8° tanpa koreksi.', 'Nilai ini memakai kuadran yang salah untuk respons teredam di atas resonansi.'],
          ['8° karena tanda negatif selalu dibuang.', 'Mengambil nilai mutlak tidak memperbaiki kuadran.'],
          ['172°.', 'Benar. Kuadran kedua memberi fase tertinggal 180° − 8°.'],
        ], 2, 'Gunakan atan2 supaya tanda pembilang dan penyebut ikut menentukan sudut.')),
      u('gmd-harmonic-u3', 'Bedakan r = 1 dari puncak amplitudo',
        'Pada r = 1, gaya pegas dan gaya inersia saling mengimbangi dalam respons tunak. Namun, puncak amplitudo simpangan dengan redaman muncul sedikit di bawah frekuensi itu.',
        R`Untuk gaya dengan $F_0$ tetap, $M=X/(F_0/k)=1/\sqrt{(1-r^2)^2+(2\zeta r)^2}$. Jika $0<\zeta<1/\sqrt2$, $$r_{\rm puncak}=\sqrt{1-2\zeta^2},\qquad M_{\max}=\frac1{2\zeta\sqrt{1-\zeta^2}}.$$ Pada $r=1$, $M=1/(2\zeta)$.`,
        R`Letak puncak ini khusus eksitasi gaya beramplitudo tetap. Eksitasi unbalance memiliki $F_0\propto\omega^2$ dan kurva puncak berbeda.`,
        q('gmd-harmonic-u3-q', R`Dengan $\zeta=0{,}2$, apakah puncak simpangan terjadi tepat saat $r=1$?`, [
          [R`Tidak; $r_{\rm puncak}\approx0{,}959$.`, 'Benar. Redaman menggeser puncak simpangan sedikit ke frekuensi lebih rendah.'],
          ['Ya, selalu.', 'Pernyataan itu mengabaikan perbedaan antara r = 1 dan letak maksimum kurva.'],
          ['Tidak ada puncak karena redaman positif.', 'Redaman membatasi puncak, tetapi tidak selalu menghapusnya.'],
        ], 0, R`Substitusi memberi $\sqrt{1-2(0{,}2)^2}=0{,}9592$.`)),
      u('gmd-harmonic-u4', 'Cek batas sebelum menerima angka',
        'Batas frekuensi membantu kita mendeteksi rumus yang tertukar. Pada gerak lambat, massa mendekati respons statik. Pada frekuensi tinggi, inersia membatasi simpangan.',
        R`Untuk $F_0$ tetap: $r\to0$ memberi $X\to F_0/k$ dan $\phi\to0$. Saat $\omega\to\infty$, $X\approx F_0/(m\omega^2)$ dan $\phi\to\pi$. Kecepatan beramplitudo $\omega X$ dan percepatan $\omega^2X$.`,
        R`Gunakan amplitudo, RMS, atau puncak-ke-puncak secara konsisten. Untuk sinus, $x_{\rm RMS}=X/\sqrt2$ dan $x_{\rm pp}=2X$.`,
        q('gmd-harmonic-u4-q', 'Frekuensi gaya beramplitudo tetap naik jauh di atas frekuensi pribadi. Apa batas amplitudo percepatannya?', [
          ['Selalu menuju nol seperti simpangan.', 'Percepatan memuat faktor ω²; simpangan kecil tidak berarti percepatan kecil.'],
          [R`Mendekati $F_0/m$.`, R`Benar. $\omega^2X\approx F_0/m$.`],
          ['Selalu tak hingga.', 'Untuk F0 tetap, inersia membatasi amplitudo percepatan pada nilai terhingga.'],
        ], 1, 'Bedakan besaran yang ditanya: simpangan, kecepatan, dan percepatan memiliki faktor frekuensi berbeda.')),
    ],
    checkpoints: ['Saya membedakan respons lengkap dan respons tunak.', 'Saya memeriksa kuadran fase.', 'Saya memeriksa apakah gaya masukan tetap atau bergantung pada kecepatan.'],
    simulation: mechanicsSpec('gmd-harmonic-visual', 'forced'),
  },

  unbalance: {
    id: 'gmd-unbalance-material', kind: 'material', slug: 'rotor-tak-seimbang', title: 'Saat gaya bertambah dengan putaran', estimatedMinutes: 22, tags: ['rotor', 'rpm', 'unbalance'],
    examHook: { prompt: 'Mesin bergetar paling besar pada putaran tertentu, lalu simpangannya mengecil meski gaya unbalance terus naik. Bagaimana kedua hal itu dapat terjadi?', targetOutcome: 'Kamu dapat menyusun gaya unbalance, memakai massa total dengan tepat, dan membaca batas respons rotor pada putaran tinggi.' },
    keyFormula: { label: 'Respons terhadap rotor tak seimbang', latex: R`X=\frac{m_ue\omega^2}{\sqrt{(k-M\omega^2)^2+(c\omega)^2}}=\frac{m_ue}{M}\frac{r^2}{\sqrt{(1-r^2)^2+(2\zeta r)^2}}`, note: 'M adalah massa total yang ikut bergetar; mu massa tak seimbang; e eksentrisitas. Jangan menambahkan mu lagi jika M sudah total.' },
    body: R`Massa tak seimbang berputar dengan jarak tetap dari sumbu. Komponen gaya inersianya berubah sinusoidal. **Eksentrisitas** $e$ menyatakan jarak massa tak seimbang terhadap sumbu putar, bukan amplitudo gerak rumah mesin.

### Contoh dari Modul 8

Mesin memiliki massa total $M=100\,\text{kg}$, $k=10^6\,\text{N/m}$, $c=1000\,\text{N s/m}$, $m_u=0{,}1\,\text{kg}$, dan $e=0{,}3\,\text{m}$.

Kita ubah rpm ke rad/s, hitung $F_0=m_ue\omega^2$, lalu masukkan gaya itu ke respons harmonik.

| Putaran | Gaya unbalance $F_0$ | Amplitudo rumah mesin $X$ |
| --- | ---: | ---: |
| 100 rpm | 3,290 N | 0,003326 mm |
| 1000 rpm | 328,99 N | 2,309 mm |
| 6000 rpm | 11843,53 N | 0,3078 mm |

Frekuensi pribadi mesin $\omega_n=\sqrt{10^6/100}=100\,\text{rad/s}$, atau sekitar $954{,}9\,\text{rpm}$. Putaran 1000 rpm dekat dengan daerah ini, sehingga simpangannya besar.

$$\boxed{\lim_{\omega\to\infty}X=\frac{m_ue}{M}=0{,}3000\,\text{mm}}$$

Kenaikan gaya tidak otomatis berarti kenaikan simpangan. Inersia juga bertambah pengaruhnya saat frekuensi naik. Batas simpangan ini tidak menjamin tegangan, percepatan, atau gaya pada tumpuan aman.

Rujukan: ` + source('unbalance', '2 sampai 6') + '; ' + source('harmonic', '7 sampai 12') + '.',
    microUnits: [
      u('gmd-unbalance-u1', 'Ubah putaran sebelum menghitung gaya',
        'Satu putaran memuat 2π radian. Kita harus mengubah rpm menjadi rad/s karena persamaan percepatan sentripetal memakai satuan waktu sekon.',
        R`$$\omega=\frac{2\pi n}{60},\qquad F_0=m_ue\omega^2.$$ Putaran $n$ dalam rpm, $m_u$ dalam kg, $e$ dalam m, dan $F_0$ dalam N. Jika dua putaran dibandingkan pada unbalance yang sama, $F_{02}/F_{01}=(n_2/n_1)^2$.`,
        'Sumbu mesin serta laju putar dianggap tetap. Model satu arah memakai komponen sinus dari gaya berputar, bukan seluruh vektor gaya sebagai gaya tetap.',
        q('gmd-unbalance-u1-q', 'Putaran naik dari 600 ke 1200 rpm. Dengan unbalance tetap, bagaimana amplitudo gaya berubah?', [
          ['Dua kali.', 'Gaya bergantung pada kuadrat kecepatan putar.'],
          ['Empat kali.', 'Benar. Rasio putaran dua memberi rasio gaya empat.'],
          ['Tetap karena massa tetap.', 'Massa tetap, tetapi percepatan sentripetal berubah.'],
        ], 1, R`$F_0\propto n^2$, sehingga $(1200/600)^2=4$.`)),
      u('gmd-unbalance-u2', 'Tentukan massa yang ikut bergetar',
        'Massa tak seimbang ikut bergerak bersama rumah mesin dan juga berputar terhadapnya. Pemisahan dua gerak ini menjelaskan mengapa massa total muncul di suku percepatan rumah.',
        R`Jika simpangan rumah $x$ dan massa total $M$, koordinat vertikal massa tak seimbang adalah $x+e\sin\omega t$. Neraca memberi $M\ddot x+c\dot x+kx=m_ue\omega^2\sin\omega t$. Maka $\omega_n=\sqrt{k/M}$ dan $\zeta=c/(2\sqrt{kM})$.`,
        'Periksa definisi M dalam soal: massa total atau massa rumah saja. Jangan menghitung mu dua kali.',
        q('gmd-unbalance-u2-q', 'Soal menyebut massa total mesin 100 kg, termasuk rotor tak seimbang 0,1 kg. Massa mana yang masuk ke ωn?', [
          ['99,9 kg.', 'Mengurangi rotor menghilangkan bagian massa yang tetap ikut gerak rumah mesin.'],
          ['100,1 kg.', 'Rotor sudah masuk dalam massa total, sehingga penambahan ini menghitungnya dua kali.'],
          ['100 kg.', 'Benar. Gunakan definisi massa total dari soal.'],
        ], 2, 'Turunkan koordinat massa unbalance bila definisi massanya belum jelas.')),
      u('gmd-unbalance-u3', 'Baca kurva unbalance dengan pembilang r²',
        'Kurva gaya tetap memiliki pembilang satu. Kurva unbalance memiliki pembilang r² karena gaya penggeraknya ikut naik dengan putaran. Perbedaan ini mengubah batas dan letak puncak.',
        R`Amplitudo tak berdimensi $MX/(m_ue)=r^2/\sqrt{(1-r^2)^2+(2\zeta r)^2}$. Untuk $0<\zeta<1/\sqrt2$, puncaknya pada $r=1/\sqrt{1-2\zeta^2}$. Saat $r\to\infty$, $MX/(m_ue)\to1$.`,
        'Puncak amplitudo berada di atas r = 1 untuk redaman kecil. Menyamakan putaran puncak dengan ωn adalah pendekatan yang harus dinyatakan.',
        q('gmd-unbalance-u3-q', 'Kamu mencari frekuensi pribadi dari puncak simpangan pada uji rotor teredam. Koreksi apa yang perlu dipikirkan?', [
          ['Puncak unbalance sedikit di atas ωn untuk redaman kecil.', 'Benar. Pembilang ω² menggeser puncak dibandingkan gaya tetap.'],
          ['Puncak selalu tepat di ωn untuk semua redaman.', 'Hubungan itu hanya pendekatan pada redaman sangat kecil.'],
          ['Puncak selalu di bawah ωn seperti gaya tetap.', 'Pernyataan ini memakai kurva eksitasi yang berbeda.'],
        ], 0, R`Gunakan $\omega_{\rm puncak}=\omega_n/\sqrt{1-2\zeta^2}$ jika syarat model terpenuhi.`)),
    ],
    checkpoints: ['Saya mengubah rpm menjadi rad/s.', 'Saya memeriksa arti massa total pada soal.', 'Saya menjelaskan mengapa simpangan tinggi putaran tidak menuju nol.'],
    simulation: mechanicsSpec('gmd-unbalance-visual', 'unbalance'),
  },

  isolation: {
    id: 'gmd-isolation-material', kind: 'material', slug: 'isolasi-dan-eksitasi-landasan', title: 'Pisahkan gerak landasan dan gerak massa', estimatedMinutes: 26, tags: ['isolasi', 'transmisibilitas', 'suspensi'],
    examHook: { prompt: 'Kendaraan melewati jalan bergelombang. Apakah pegas meregang sebesar gerak bodi, gerak jalan, atau selisih keduanya?', targetOutcome: 'Kamu dapat memilih koordinat absolut/relatif dan menentukan daerah isolasi serta pengaruh redaman.' },
    keyFormula: { label: 'Rasio amplitudo absolut dan transmisibilitas gaya', latex: R`\frac{X}{Y}=\frac{F_T}{F_0}=\sqrt{\frac{1+(2\zeta r)^2}{(1-r^2)^2+(2\zeta r)^2}}`, note: 'Dua rasio memiliki bentuk sama pada dua masalah berbeda: gerak landasan dan gaya mesin pada landasan tetap.' },
    body: R`Kita perlu dua posisi: gerak massa $x(t)$ dan gerak landasan $y(t)$. Pegas serta damper merasakan selisih gerak kedua ujungnya. **Transmisibilitas** menyatakan seberapa besar gangguan yang diteruskan, dengan pasangan masukan dan keluaran yang jelas.

### Contoh: gangguan landasan berkurang

Contoh belajar memakai $m=100\,\text{kg}$, $k=10000\,\text{N/m}$, dan $c=200\,\text{N s/m}$. Landasan bergerak dengan amplitudo $Y=5\,\text{mm}$ pada $\omega=20\,\text{rad/s}$.

1. $\omega_n=10\,\text{rad/s}$ dan $\zeta=0{,}10$, sehingga $r=2$.
2. Kita gunakan rasio gerak **absolut**, $X/Y=\sqrt{1+0{,}4^2}/\sqrt{(1-4)^2+0{,}4^2}=0{,}3559$.
3. Amplitudo bodi menjadi $X=0{,}3559(5)=1{,}779\,\text{mm}$.

$$\boxed{X=1{,}779\,\text{mm}<Y;\quad r=2>\sqrt2}$$

Kita belum mengetahui panjang langkah suspensi dari X saja. Panjang langkah bergantung pada amplitudo $z=x-y$, termasuk beda fase kedua gerak. Jangan menghitung amplitudo relatif sebagai selisih biasa X − Y.

Rujukan: ` + source('isolation', '2 sampai 10') + '.',
    microUnits: [
      u('gmd-isolation-u1', 'Tuliskan regangan pegas yang benar',
        'Jika massa dan landasan naik bersama dengan jarak sama, pegas tidak bertambah regang. Contoh ini langsung menunjukkan bahwa gaya pegas harus memakai x − y.',
        R`Neraca gerak: $$m\ddot x+c(\dot x-\dot y)+k(x-y)=0.$$ Untuk $z=x-y$, kita mendapat $m\ddot z+c\dot z+kz=-m\ddot y$. $x$, $y$, dan $z$ memiliki satuan m, tetapi menyatakan gerak yang berbeda.`,
        'Percepatan massa pada neraca gaya tetap percepatan absolut. Perubahan koordinat ke z harus membawa suku −mÿ di ruas kanan.',
        q('gmd-isolation-u1-q', 'Massa dan landasan bergerak sama persis, x(t) = y(t). Apa regangan dinamik pegas?', [
          ['Sama dengan x.', 'Pegas menghubungkan dua ujung yang bergerak bersama. Panjangnya tidak berubah.'],
          ['Nol.', 'Benar. Regangannya x − y = 0.'],
          ['Dua kali x.', 'Menjumlahkan posisi kedua ujung tidak memberi perubahan panjang.'],
        ], 1, 'Periksa gerak kedua ujung sebelum menulis gaya pegas atau damper.')),
      u('gmd-isolation-u2', 'Tentukan batas mulai isolasi',
        'Rasio di bawah satu berarti keluaran lebih kecil daripada masukan yang dibandingkan. Kita dapat mencari batas ini langsung dari rumus, tanpa menebak bentuk grafik.',
        R`Dengan $T_R^2=[1+(2\zeta r)^2]/[(1-r^2)^2+(2\zeta r)^2]$, syarat $T_R<1$ memberi $(1-r^2)^2>1$. Untuk $r>0$, hasilnya $$r>\sqrt2.$$ Pada $r=\sqrt2$, $T_R=1$ untuk setiap $\zeta$ yang tetap.`,
        'r > 1 saja belum cukup untuk isolasi. Model ini linier, harmonik, dan memakai respons tunak.',
        q('gmd-isolation-u2-q', 'Sistem beroperasi pada r = 1,2. Apakah sudah mengisolasi gerak absolut?', [
          ['Ya, karena sudah melewati resonansi.', R`Daerah $1<r<\sqrt2$ masih memberi rasio lebih besar dari satu.`],
          ['Ya, asal massa cukup besar.', 'Massa sudah masuk dalam r; keputusan perlu rasio keseluruhan.'],
          [R`Belum, karena $r$ masih di bawah $\sqrt2$.`, 'Benar. Rasio amplitudo masih di atas satu.'],
        ], 2, 'Melewati frekuensi pribadi dan masuk daerah isolasi adalah dua batas yang berbeda.')),
      u('gmd-isolation-u3', 'Jelaskan manfaat dan batas redaman',
        'Redaman membantu saat mesin melewati daerah resonansi. Pada daerah isolasi tinggi, damper juga meneruskan gaya kecepatan ke landasan. Kita perlu memilih redaman sesuai rentang operasi.',
        R`Untuk $r\gg1$ dan $\zeta>0$, $T_R\approx2\zeta/r$. Jika $c=0$, $T_R\approx1/r^2$. Pada eksitasi gaya, amplitudo gaya ke landasan adalah $F_T=\sqrt{(kX)^2+(c\omega X)^2}$.`,
        'Jangan menjumlahkan amplitudo gaya pegas dan damper sebagai kX + cωX. Kedua gaya berbeda fase 90° pada gerak sinus.',
        q('gmd-isolation-u3-q', 'Kamu menambah redaman untuk mengurangi puncak saat start. Apa dampak yang perlu diperiksa pada putaran operasi tinggi?', [
          ['Gaya yang diteruskan bisa meningkat.', 'Benar. Damper dapat memperbesar transmisibilitas di daerah isolasi.'],
          ['Semua amplitudo pasti turun di semua frekuensi.', 'Redaman tidak selalu menguntungkan semua ukuran respons.'],
          [R`Batas $\sqrt2$ berubah menjadi nol.`, R`Batas $T_R=1$ tetap $r=\sqrt2$ dalam model ini.`],
        ], 0, 'Nilai desain perlu menimbang kondisi start dan operasi tunak, bukan satu titik frekuensi saja.')),
      u('gmd-isolation-u4', 'Ubah bentuk jalan menjadi frekuensi waktu',
        'Panjang gelombang jalan memberi jarak antar puncak. Kecepatan kendaraan menentukan berapa puncak yang dilewati tiap sekon.',
        R`Untuk jalan sinus dengan panjang gelombang $\lambda$ dan laju $v$, $$f=\frac v\lambda,\quad \omega=\frac{2\pi v}{\lambda}.$$ Jika defleksi statik suspensi $\Delta=mg/k$, maka $\omega_n=\sqrt{g/\Delta}$. Kecepatan saat $r=1$ adalah $v=\lambda\omega_n/(2\pi)$.`,
        'Masukkan v dalam m/s, bukan km/jam. Jalan nyata dapat memuat banyak frekuensi; satu gelombang sinus hanya model awal.',
        q('gmd-isolation-u4-q', 'Kecepatan kendaraan tetap, tetapi panjang gelombang jalan menjadi setengah. Apa yang terjadi pada frekuensi eksitasi?', [
          ['Menjadi setengah.', 'Puncak jalan justru dilewati dua kali lebih sering.'],
          ['Menjadi dua kali.', 'Benar. f = v/λ naik dua kali saat λ turun setengah.'],
          ['Tetap karena kecepatan tetap.', 'Frekuensi bergantung pada kecepatan dan jarak antar puncak.'],
        ], 1, 'Pisahkan gelombang dalam ruang dari gerak periodik dalam waktu.')),
    ],
    checkpoints: ['Saya membedakan gerak massa, landasan, dan gerak relatif.', 'Saya memeriksa apakah rasio frekuensi melampaui akar dua sebelum menyebut isolasi.', 'Saya menjelaskan dampak redaman pada resonansi dan putaran tinggi.'],
    simulation: mechanicsSpec('gmd-isolation-visual', 'base'),
  },

  measurement: {
    id: 'gmd-measurement-material', kind: 'material', slug: 'alat-ukur-dan-galat-dinamik', title: 'Pilih alat ukur dari rentang frekuensinya', estimatedMinutes: 25, tags: ['akselerometer', 'seismometer', 'galat'],
    examHook: { prompt: 'Dua sensor memakai massa, pegas, dan damper. Mengapa satu mengukur simpangan, sedangkan yang lain mengukur percepatan?', targetOutcome: 'Kamu dapat menghubungkan gerak relatif sensor dengan besaran yang diukur serta memeriksa galat amplitudo dan fase.' },
    keyFormula: { label: 'Gerak relatif massa sensor', latex: R`\frac ZY=\frac{r^2}{\sqrt{(1-r^2)^2+(2\zeta r)^2}},\qquad z=x-y`, note: 'Seismometer memakai r besar; akselerometer memakai r kecil. Rentang harus memenuhi galat yang diizinkan.' },
    body: R`Rumah sensor mengikuti gerak benda yang kita ukur. Massa di dalamnya dapat bergerak relatif terhadap rumah itu. **Gerak relatif** $z=x-y$ inilah yang dibaca, lalu diubah menjadi simpangan atau percepatan sesuai rentang frekuensi.

### Contoh: amplitudo akurat belum berarti fase tepat

Contoh belajar memakai akselerometer dengan $f_n=100\,\text{Hz}$ dan $\zeta=0{,}7$. Masukan berfrekuensi $20\,\text{Hz}$, sehingga $r=0{,}2$.

1. Faktor penguatan terhadap kalibrasi percepatan adalah $G_a=1/\sqrt{(1-r^2)^2+(2\zeta r)^2}$.
2. Pada data ini, penyebutnya $\sqrt{0{,}96^2+0{,}28^2}=1$. Jadi, galat amplitudo idealnya nol di titik tersebut.
3. Namun, beda fase $\phi=\operatorname{atan2}(0{,}28,0{,}96)=16{,}26^\circ$ tetap ada.

Untuk amplitudo percepatan $a=4\,\text{m/s}^2$, $Z=a/\omega_n^2$ memberi:

$$\boxed{Z=10{,}13\,\mu\text{m}}$$

Kita tidak boleh menyebut sensor sempurna hanya dari galat amplitudo satu titik. Periksa seluruh rentang frekuensi, fase, dan batas mekanik sensor.

Rujukan: ` + source('measurement', '2 sampai 10') + '.',
    microUnits: [
      u('gmd-measurement-u1', 'Mulai dari gerak relatif yang dibaca sensor',
        'Pegas dan damper merasakan perpindahan relatif massa terhadap rumah sensor. Kita menulis koordinat ini agar keluaran mekanik sensor langsung terlihat dalam persamaan.',
        R`Dengan $z=x-y$, persamaan menjadi $m\ddot z+c\dot z+kz=-m\ddot y$. Untuk $y=Y\sin\omega t$, ruas kanan $m\omega^2Y\sin\omega t$. Maka $Z/Y=r^2/D$, dengan $D=\sqrt{(1-r^2)^2+(2\zeta r)^2}$.`,
        'Z adalah amplitudo relatif, bukan amplitudo absolut massa X. Amplitudo X − Y tidak sama dengan Z kecuali hubungan fasenya sesuai.',
        q('gmd-measurement-u1-q', 'Sensor membaca jarak antara massa dalam dan rumahnya. Besaran mana yang sesuai?', [
          [R`$z=x-y$`, 'Benar. Pembacaan mekanik bergantung pada posisi relatif kedua bagian.'],
          [R`$x+y$`, 'Jumlah posisi tidak menyatakan perubahan jarak relatif.'],
          [R`$x$ saja`, 'Posisi absolut massa tidak sama dengan jarak massa terhadap rumah.'],
        ], 0, 'Tetapkan terlebih dahulu apa yang benar-benar diukur oleh sensor.')),
      u('gmd-measurement-u2', 'Gunakan frekuensi pribadi rendah untuk mengukur simpangan',
        'Jika rumah sensor bergerak jauh lebih cepat daripada frekuensi pribadi sensor, massa dalam cenderung bergerak lebih kecil. Jarak relatifnya mendekati gerak rumah dengan tanda berlawanan.',
        R`Untuk $r=\omega/\omega_n\gg1$, $Z/Y\to1$ dan $z\approx-y$. **Seismometer** memakai kondisi ini untuk memperkirakan simpangan landasan. Nilai $\omega_n$ yang kecil membuat rentang r besar lebih mudah tercapai.`,
        'Kata mendekati perlu angka galat. Gunakan rumus eksak jika rasio frekuensi belum cukup besar atau ketelitian yang diminta ketat.',
        q('gmd-measurement-u2-q', 'Kamu ingin mengukur simpangan pada frekuensi rendah memakai prinsip seismometer. Perubahan mana yang membantu?', [
          ['Naikkan frekuensi pribadi jauh di atas masukan.', 'Kondisi ini justru menuju rentang akselerometer.'],
          ['Turunkan frekuensi pribadi sensor.', 'Benar. Rasio frekuensi masukan terhadap frekuensi pribadi menjadi lebih besar.'],
          ['Samakan frekuensi pribadi dengan masukan.', 'Resonansi membuat galat besar dan respons sangat peka.'],
        ], 1, 'Target seismometer adalah r besar, bukan bekerja dekat resonansi.')),
      u('gmd-measurement-u3', 'Gunakan frekuensi pribadi tinggi untuk mengukur percepatan',
        'Saat gerak masukan jauh lebih lambat daripada dinamika sensor, suku pegas mendominasi persamaan relatif. Gaya pegas kemudian mengimbangi gaya akibat percepatan rumah.',
        R`Untuk $r\ll1$, $z\approx-\ddot y/\omega_n^2$. Pada sinus, $Z\approx a/\omega_n^2$ dengan amplitudo percepatan $a=\omega^2Y$. Faktor penguatan terhadap kalibrasi ini adalah $G_a=1/D$. Satuan $a$ m/s², $Z$ m, dan $\omega_n$ rad/s.`,
        'Frekuensi pribadi tinggi memperlebar rentang, tetapi mengurangi perpindahan relatif untuk percepatan yang sama. Galat amplitudo memakai |Ga − 1|.',
        q('gmd-measurement-u3-q', 'Frekuensi pribadi akselerometer menjadi dua kali. Untuk percepatan yang sama pada r kecil, apa yang terjadi pada perpindahan relatif?', [
          ['Dua kali lebih besar.', 'Perpindahan berbanding terbalik dengan kuadrat frekuensi pribadi.'],
          ['Setengah.', 'Faktor kuadrat belum ikut dihitung.'],
          ['Seperempat.', R`Benar. $Z\approx a/\omega_n^2$.`],
        ], 2, 'Rentang frekuensi dan kepekaan perpindahan memiliki konsekuensi desain yang berbeda.')),
      u('gmd-measurement-u4', 'Cari rentang yang memenuhi galat, bukan satu akar',
        'Kurva penguatan dapat naik lalu turun. Satu nilai galat dapat memotong kurva lebih dari sekali. Kita perlu rentang frekuensi yang tersambung dari titik kerja yang diinginkan.',
        R`Syarat galat amplitudo $\varepsilon$ adalah $|G_a(r)-1|\le\varepsilon$. Uji kedua batas $G_a=1+\varepsilon$ dan $G_a=1-\varepsilon$, lalu periksa intervalnya. Untuk redaman kecil, faktor kualitas $Q\approx1/(2\zeta)$ juga dapat diperkirakan dari lebar pita setengah daya.`,
        'Pendekatan Q dari lebar pita memerlukan puncak yang cukup tajam dan eksitasi yang sesuai. Jangan menganggap semua akar persamaan batas membentuk satu rentang ukur kontinu.',
        q('gmd-measurement-u4-q', 'Persamaan batas galat 1% menghasilkan dua frekuensi. Apa langkah berikutnya?', [
          ['Periksa kurva di antara dan di luar akar sebelum memilih rentang.', 'Benar. Akar saja tidak menunjukkan daerah yang memenuhi ketaksamaan.'],
          ['Ambil akar terbesar tanpa cek.', 'Rentang sebelum akar terbesar mungkin sempat melanggar galat.'],
          ['Rata-ratakan kedua akar.', 'Rata-rata akar tidak memiliki arti sebagai batas galat.'],
        ], 0, 'Kita menyelesaikan ketaksamaan pada interval, bukan hanya persamaan pada titik.')),
    ],
    checkpoints: ['Saya memilih r besar atau kecil sesuai besaran ukur.', 'Saya menghitung galat terhadap kalibrasi yang tepat.', 'Saya memisahkan ketepatan amplitudo dan ketepatan fase.'],
    simulation: mechanicsSpec('gmd-measurement-visual', 'measurement'),
  },

  modes: {
    id: 'gmd-modes-material', kind: 'material', slug: 'dua-derajat-kebebasan', title: 'Temukan dua frekuensi dan pola geraknya', estimatedMinutes: 30, tags: ['dua DoF', 'modus getar', 'matriks'],
    examHook: { prompt: 'Dua massa yang terhubung pegas dapat bergerak searah atau berlawanan. Mengapa dua pola ini menghasilkan frekuensi yang berbeda?', targetOutcome: 'Kamu dapat membentuk matriks massa/kekakuan, mencari dua frekuensi, dan menafsirkan rasio gerak tiap modus.' },
    keyFormula: { label: 'Masalah nilai eigen getaran bebas', latex: R`\mathbf M\ddot{\mathbf q}+\mathbf K\mathbf q=\mathbf0,\quad \det(\mathbf K-\omega^2\mathbf M)=0`, note: 'Pasangkan tiap frekuensi dengan pola gerak yang memenuhi persamaan matriks.' },
    body: R`Dua koordinat bebas berarti kita memerlukan dua persamaan gerak. Pegas penghubung memasangkan kedua persamaan. **Modus getar** adalah pola rasio perpindahan yang tetap ketika sistem berosilasi pada satu frekuensi pribadinya.

### Contoh: dua massa identik, tiga pegas identik

Kedua massa $m=2\,\text{kg}$ berada di antara dua dinding. Setiap pegas luar dan pegas penghubung memiliki $k=200\,\text{N/m}$.

1. Untuk massa pertama, gaya pegas total $-kx_1-k(x_1-x_2)$. Massa kedua memakai bentuk yang saling berpasangan.
2. Kita memperoleh $\mathbf M=2\mathbf I$ dan $\mathbf K=\begin{bmatrix}400&-200\\-200&400\end{bmatrix}$.
3. Persamaan karakteristiknya $(400-2\omega^2)^2-200^2=0$. Dua akarnya memberi:

$$\boxed{\omega_1=10\,\text{rad/s},\quad\boldsymbol\phi_1=\begin{bmatrix}1\\1\end{bmatrix};\qquad\omega_2=17{,}32\,\text{rad/s},\quad\boldsymbol\phi_2=\begin{bmatrix}1\\-1\end{bmatrix}}$$

Pada modus pertama, kedua massa bergerak sama sehingga pegas tengah tidak meregang. Pada modus kedua, pegas tengah ikut meregang kuat. Kekakuan yang bekerja lebih besar, sehingga frekuensinya lebih tinggi.

### Koreksi rumus translasi dan rotasi

Untuk benda kaku dengan pegas di jarak $l_1$ dan $l_2$, gunakan $U=\frac12k_1(x-l_1\theta)^2+\frac12k_2(x+l_2\theta)^2$. Hasilnya $K_{x\theta}=-k_1l_1+k_2l_2$ dan $K_{\theta\theta}=k_1l_1^2+k_2l_2^2$. Beberapa baris Modul 11 hlm. 10 sampai 12 kehilangan tanda atau pangkat dua; bentuk energi ini menjaga konsistensi.

Rujukan: ` + source('modes', '3 sampai 12') + '.',
    microUnits: [
      u('gmd-modes-u1', 'Gunakan regangan relatif untuk pegas penghubung',
        'Pegas penghubung memanjang karena beda gerak kedua massa. Jika keduanya bergerak sama, pegas itu tidak menambah regangan. Gaya pada dua ujung pegas selalu berlawanan.',
        R`Untuk susunan dinding, $k_1$, $m_1$, $k_2$, $m_2$, $k_3$, dinding, $$\mathbf M=\begin{bmatrix}m_1&0\\0&m_2\end{bmatrix},\quad\mathbf K=\begin{bmatrix}k_1+k_2&-k_2\\-k_2&k_2+k_3\end{bmatrix}.$$ Koordinat $\mathbf q=[x_1,x_2]^T$ memakai arah positif yang sama.`,
        'Matriks kekakuan sistem pegas konservatif harus simetris pada koordinat yang konsisten. Tanda silang berasal dari regangan relatif, bukan hafalan.',
        q('gmd-modes-u1-q', R`Jika $x_1=x_2$, berapa gaya dinamik pegas penghubung pada masing-masing massa?`, [
          [R`$k_2x_1$`, 'Pegas penghubung merasakan beda perpindahan, bukan perpindahan absolut.'],
          ['Nol.', R`Benar. $k_2(x_1-x_2)=0$.`],
          [R`$2k_2x_1$`, 'Nilai ini cocok untuk gerak berlawanan dengan besar sama, bukan searah.'],
        ], 1, 'Uji gerak searah adalah cara cepat memeriksa tanda gaya penghubung.')),
      u('gmd-modes-u2', 'Cari ω² dahulu, lalu ambil akar positif',
        'Kita mengasumsikan semua koordinat pada satu modus berosilasi dengan frekuensi yang sama. Substitusi harmonik mengubah persamaan diferensial menjadi persamaan matriks.',
        R`Ambil $\mathbf q=\boldsymbol\phi\cos\omega t$. Hasilnya $(\mathbf K-\omega^2\mathbf M)\boldsymbol\phi=\mathbf0$. Solusi selain nol memerlukan determinan nol. Definisikan $\lambda=\omega^2$ agar persamaan kuadrat lebih mudah dibaca; lalu $\omega=\sqrt\lambda$.`,
        'Nilai eigen λ bersatuan s⁻², bukan rad/s. Nilai negatif mengarah pada ketidakstabilan model, bukan frekuensi osilasi nyata.',
        q('gmd-modes-u2-q', R`Persamaan karakteristik memberi $\lambda_1=100\,\text{s}^{-2}$. Berapa frekuensi sudut pertamanya?`, [
          [R`$100\,\text{rad/s}$`, 'Akar persamaan adalah ω², sehingga masih perlu diakar.'],
          [R`$100/(2\pi)\,\text{Hz}$`, 'Konversi ke Hz harus dilakukan setelah mengambil akar λ.'],
          [R`$10\,\text{rad/s}$`, R`Benar. $\omega_1=\sqrt{\lambda_1}$.`],
        ], 2, 'Tuliskan definisi λ di samping persamaan agar satuan hasil tidak tertukar.')),
      u('gmd-modes-u3', 'Tafsirkan rasio, tanda, dan skala modus',
        'Vektor modus memberi perbandingan gerak. Kita bebas mengalikan seluruh vektor dengan satu konstanta karena besarnya respons masih ditentukan kondisi awal.',
        R`Untuk satu akar $\omega_j$, cari $X_2/X_1$ dari salah satu baris matriks. Rasio positif berarti searah; rasio negatif berarti berlawanan. Vektor $[1,-2]^T$ dan $[-0{,}5,1]^T$ menyatakan modus yang sama.`,
        'Mengganti tanda seluruh vektor tidak mengubah modus. Jika satu komponen nol, pilih normalisasi lain agar tidak membagi dengan nol.',
        q('gmd-modes-u3-q', 'Dua jawaban memberi modus [1, −2] dan [−0,5, 1]. Apakah keduanya bertentangan?', [
          ['Tidak; vektor kedua adalah kelipatan pertama.', 'Benar. Rasio geraknya sama, hanya skala dan tanda keseluruhan berubah.'],
          ['Ya; satu positif dan satu negatif.', 'Tanda keseluruhan vektor bebas. Tanda relatif antar komponen yang penting.'],
          ['Ya; amplitudo modus harus selalu satu meter.', 'Normalisasi modus tidak menetapkan amplitudo fisik gerak.'],
        ], 0, 'Kalikan vektor pertama dengan −0,5 untuk memperoleh vektor kedua.')),
      u('gmd-modes-u4', 'Gabungkan modus sesuai kondisi awal',
        'Gerak umum biasanya memuat dua modus sekaligus. Sistem hanya bergerak pada satu modus jika simpangan dan kecepatannya konsisten dengan pola modus itu.',
        R`Tulis $\mathbf q(t)=\sum_{j=1}^2\boldsymbol\phi_j[A_j\cos\omega_jt+B_j\sin\omega_jt]$. Untuk contoh dua massa, $\mathbf q(0)=[0{,}02,0]^T\,\text{m}$ dan kecepatan nol memberi $A_1=A_2=0{,}01\,\text{m}$ serta $B_1=B_2=0$.`,
        'Modus bebas tanpa redaman tidak langsung sama dengan rasio amplitudo respons paksa pada sembarang frekuensi.',
        q('gmd-modes-u4-q', 'Pada sistem simetris, kedua massa dilepas dari simpangan sama dengan kecepatan nol. Modus mana yang aktif?', [
          ['Hanya modus berlawanan.', 'Kondisi awal justru searah dan sesuai modus pertama.'],
          ['Hanya modus searah.', 'Benar. Kondisi awal merupakan kelipatan [1, 1].'],
          ['Selalu dua modus dengan bobot sama.', 'Dua modus diperlukan untuk kondisi awal umum, bukan kondisi yang tepat sejajar satu modus.'],
        ], 1, 'Kondisi awal memilih bobot modus, bukan mengubah frekuensi pribadi sistem.')),
    ],
    checkpoints: ['Saya membentuk gaya pegas dari beda perpindahan.', 'Saya mengambil akar λ untuk memperoleh ω.', 'Saya membaca tanda relatif modus dan memeriksa kedua kondisi awal.'],
    simulation: mechanicsSpec('gmd-modes-visual', 'two-dof'),
  },

  absorber: {
    id: 'gmd-absorber-material', kind: 'material', slug: 'penyerap-getaran-dinamik', title: 'Atur penyerap untuk satu frekuensi gangguan', estimatedMinutes: 25, tags: ['absorber', 'antiresonansi', 'dua DoF'],
    examHook: { prompt: 'Sebuah mesin mendapat gaya sinus terus-menerus. Bisakah massa tambahan membuat rumah mesin hampir diam tanpa menghapus gaya penggeraknya?', targetOutcome: 'Kamu dapat menurunkan syarat penyetelan absorber, menghitung gerak massa tambahan, dan membedakan antiresonansi dari frekuensi pribadi sistem gabungan.' },
    keyFormula: { label: 'Penyetelan penyerap tanpa redaman', latex: R`\omega_a=\sqrt{k_a/m_a}=\omega,\qquad X=0,\qquad X_a=-F_0/k_a`, note: 'Berlaku untuk solusi harmonik khusus pada model absorber tanpa redaman yang disetel tepat; transien dan batas langkah tetap harus diperiksa.' },
    body: R`Kita menambahkan massa $m_a$ dan pegas $k_a$ pada massa utama. Sistem kini mempunyai dua derajat kebebasan. **Antiresonansi** adalah frekuensi saat respons pada koordinat tertentu menjadi nol pada model ideal, meski bagian lain tetap bergerak.

### Contoh: rumah mesin diam, penyerap bergerak

Contoh belajar memakai massa utama $m=10\,\text{kg}$, pegas utama $k=1000\,\text{N/m}$, dan gaya $F_0=10\,\text{N}$ pada $\omega=10\,\text{rad/s}$. Pilih massa absorber $m_a=1\,\text{kg}$.

1. Kita setel absorber ke frekuensi gangguan: $k_a=m_a\omega^2=100\,\text{N/m}$.
2. Pada penyetelan ideal, $X=0$. Persamaan massa utama tinggal $-k_aX_a=F_0$.
3. Jadi, $X_a=-10/100=-0{,}10\,\text{m}$. Tanda negatif menyatakan fase yang melawan gaya masukan.

$$\boxed{X=0,\quad |X_a|=100\,\text{mm}}$$

Langkah absorber 100 mm harus muat secara fisik. Sistem gabungan juga memiliki dua frekuensi pribadi baru, sekitar $8{,}543$ dan $11{,}705\,\text{rad/s}$. Keduanya berbeda dari frekuensi antiresonansi $10\,\text{rad/s}$.

Model tanpa redaman tidak menghapus respons bebas akibat kondisi awal. Klaim X = 0 di sini merujuk pada komponen harmonik khusus, bukan jaminan seluruh gerak selalu nol setelah mesin dinyalakan.

Rujukan: ` + source('absorber', '2 sampai 6, 19 sampai 25') + '.',
    microUnits: [
      u('gmd-absorber-u1', 'Susun dua neraca gaya',
        'Pegas absorber menghubungkan dua massa yang bisa bergerak berbeda. Gaya pegas ini harus muncul pada kedua neraca dengan arah berlawanan.',
        R`$$\begin{aligned}m\ddot x+kx+k_a(x-x_a)&=F_0\sin\omega t,\\m_a\ddot x_a+k_a(x_a-x)&=0.\end{aligned}$$ Pada gerak harmonik, matriks dinamiknya $\begin{bmatrix}k+k_a-m\omega^2&-k_a\\-k_a&k_a-m_a\omega^2\end{bmatrix}$. Massa dalam kg, kekakuan dalam N/m, dan amplitudo dalam m.`,
        'Model awal mengabaikan redaman dan massa pegas. Kekakuan absorber tidak langsung dijumlahkan ke pegas utama sebagai satu DoF.',
        q('gmd-absorber-u1-q', 'Mengapa memasang massa dan pegas absorber tidak cukup dimodelkan sebagai k utama yang bertambah?', [
          ['Pegas absorber tidak memberi gaya.', 'Pegas absorber memberi gaya, tetapi bergantung pada beda gerak dua massa.'],
          ['Massa absorber memiliki koordinat gerak sendiri.', 'Benar. Sistem bertambah menjadi dua derajat kebebasan.'],
          ['Massa utama hilang.', 'Massa utama tetap memiliki inersia meski respons harmoniknya dapat nol.'],
        ], 1, 'Gerak relatif absorber adalah bagian yang menghasilkan gaya penyeimbang.')),
      u('gmd-absorber-u2', 'Setel ke frekuensi gangguan',
        'Kita ingin massa utama diam pada komponen harmonik. Persamaan absorber menunjukkan rasio kekakuan dan massa yang membuat keadaan itu mungkin.',
        R`Dari $-k_aX+(k_a-m_a\omega^2)X_a=0$, syarat $X=0$ dan $X_a\ne0$ memerlukan $k_a-m_a\omega^2=0$. Jadi, $$k_a=m_a\omega^2.$$ Persamaan pertama lalu memberi $X_a=-F_0/k_a$.`,
        'Frekuensi target adalah frekuensi gangguan. Ia tidak harus sama dengan frekuensi pribadi awal mesin, meski aplikasi sering bermula dari masalah dekat resonansi.',
        q('gmd-absorber-u2-q', 'Putaran mesin berubah, tetapi massa dan pegas absorber tetap. Apakah kondisi X = 0 selalu bertahan?', [
          ['Ya, setelah absorber dipasang.', 'Penyetelan ideal hanya tepat pada satu frekuensi target.'],
          ['Ya, asal pegas utama tetap.', R`Frekuensi gangguan juga harus cocok dengan $\sqrt{k_a/m_a}$.`],
          ['Tidak; frekuensi absorber perlu cocok dengan gangguan.', 'Benar. Perubahan putaran menimbulkan ketidakcocokan penyetelan.'],
        ], 2, 'Periksa rentang putaran mesin sebelum memilih absorber tanpa redaman.')),
      u('gmd-absorber-u3', 'Bedakan titik nol respons dan dua puncak baru',
        'Menambah absorber mengubah frekuensi pribadi sistem. Titik nol respons utama berada di antara dua puncak pada kasus penyetelan umum, bukan menghapus semua peluang resonansi.',
        R`Penyebut responsnya adalah $$\Delta=(k+k_a-m\omega^2)(k_a-m_a\omega^2)-k_a^2.$$ Kita mendapat $X=F_0(k_a-m_a\omega^2)/\Delta$. Nol pembilang menentukan antiresonansi; nol penyebut menentukan frekuensi pribadi gabungan.`,
        'Jangan menyetel operasi pada salah satu akar Δ = 0. Model tanpa redaman memprediksi amplitudo tak terbatas di sana.',
        q('gmd-absorber-u3-q', 'Grafik respons utama memiliki dua puncak dan satu titik nol. Mana yang menunjukkan penyetelan penyerapan ideal?', [
          ['Titik nol respons utama.', 'Benar. Di titik ini gaya absorber mengimbangi gaya masukan pada massa utama.'],
          ['Puncak paling tinggi.', 'Puncak menandai resonansi sistem gabungan, bukan penyerapan ideal.'],
          ['Rata-rata tinggi dua puncak.', 'Rata-rata amplitudo tidak menentukan frekuensi penyetelan.'],
        ], 0, 'Pisahkan makna pembilang dan penyebut fungsi respons.')),
      u('gmd-absorber-u4', 'Periksa langkah, massa, dan lebar rentang',
        'Penyerapan yang baik membutuhkan gerak absorber. Massa tambahan yang terlalu kecil dapat menuntut langkah besar. Redaman absorber memperlebar manfaatnya, tetapi mengubah kondisi nol ideal.',
        R`Pada penyetelan tanpa redaman, $|X_a|=F_0/(m_a\omega^2)$. Jika langkah maksimum $s_{\max}$ diketahui, kebutuhan massa memenuhi $m_a\ge F_0/(\omega^2s_{\max})$. Nilai ini masih perlu diperiksa terhadap gaya pegas, batas struktur, dan perubahan frekuensi.`,
        'Jangan memakai syarat nol ideal tanpa perubahan pada absorber berperedam. Analisisnya memakai matriks dinamik kompleks dan kriteria desain yang jelas.',
        q('gmd-absorber-u4-q', 'Pada frekuensi target sama, massa absorber dibuat setengah dan pegas disetel ulang. Apa yang terjadi pada amplitudo absorber ideal?', [
          ['Menjadi setengah.', 'Pegas hasil penyetelan juga menjadi setengah, sehingga amplitudo justru naik.'],
          ['Menjadi dua kali.', R`Benar. $|X_a|=F_0/(m_a\omega^2)$.`],
          ['Tetap karena X utama nol.', 'Nolnya respons utama tidak menentukan besar langkah absorber.'],
        ], 1, 'Kita harus memeriksa gerak massa tambahan, bukan hanya gerak mesin utama.')),
    ],
    checkpoints: ['Saya menurunkan penyetelan dari dua neraca.', 'Saya membedakan antiresonansi dan frekuensi pribadi gabungan.', 'Saya memeriksa langkah absorber dan batas perubahan putaran.'],
    simulation: mechanicsSpec('gmd-absorber-visual', 'absorber'),
  },
};
