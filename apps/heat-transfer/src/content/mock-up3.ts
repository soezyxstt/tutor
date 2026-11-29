import type { MockExam, ProblemItem } from '@tutor/core';

// Content migrated from the original Perpan UP3 deployment artifact.
// Numerical audit: docs/heat-transfer-up3-audit.md.
export const up3FormulaSheet = "## Konveksi bebas\n\nGunakan suhu film $T_f=(T_s+T_\\infty)/2$ untuk sifat fluida; suhu mutlak dalam kelvin untuk $\\beta=1/T_f$ pada gas ideal.\n$$Gr_L=\\frac{g\\beta|T_s-T_\\infty|L^3}{\\nu^2},\\quad Ra_L=Gr_LPr,\\quad \\overline h=\\frac{k\\overline{Nu}_L}{L},\\quad q=\\overline h A(T_s-T_\\infty).$$\nPelat vertikal, korelasi laminar, $Ra_L\\lesssim10^9$:\n$$\\overline{Nu}_L=0.68+\\frac{0.670Ra_L^{1/4}}{[1+(0.492/Pr)^{9/16}]^{4/9}}.$$\nKorelasi seluruh rentang untuk pelat vertikal:\n$$\\overline{Nu}_L=\\left[0.825+\\frac{0.387Ra_L^{1/6}}{[1+(0.492/Pr)^{9/16}]^{8/27}}\\right]^2.$$\nPelat horizontal memakai $L_c=A_s/P$, luas muka dibagi keliling. Muka panas ke atas: $\\overline{Nu}=0.54Ra^{1/4}$ untuk $10^4\\le Ra\\le10^7$, lalu $0.15Ra^{1/3}$ untuk $10^7\\le Ra\\le10^{11}$. Muka panas ke bawah memakai $0.52Ra^{1/5}$, untuk $10^4\\le Ra\\le10^9$, sesuai Pers. 9.32 edisi ini.\nSilinder horizontal memakai diameter; Pers. 9.34 berlaku sampai $Ra_D\\lesssim10^{12}$:\n$$\\overline{Nu}_D=\\left[0.60+\\frac{0.387Ra_D^{1/6}}{[1+(0.559/Pr)^{9/16}]^{8/27}}\\right]^2.$$\nArti simbol: $g$ percepatan gravitasi; $\\beta$ koefisien muai volume; $\\nu$ viskositas kinematik; $Pr=\\nu/\\alpha$, dengan $\\alpha$ difusivitas termal; $k$ konduktivitas; $A$ luas muka aktif. Pers. 9.23 sampai 9.34, halaman cetak 603 sampai 615.\n\n## Pendidihan dan fluks kritis\n\nSuhu lebih permukaan: $\\Delta T_e=T_s-T_{sat}$. Rohsenow untuk pendidihan nukleat kolam:\n$$q_s''=\\mu_lh_{fg}\\left[\\frac{g(\\rho_l-\\rho_v)}{\\sigma}\\right]^{1/2}\\left[\\frac{c_{p,l}\\Delta T_e}{C_{s,f}h_{fg}Pr_l^{n}}\\right]^3.$$\n$C_{s,f}$ bergantung pada pasangan fluida dan bahan/keadaan permukaan. Gunakan nilai yang diberikan soal; untuk air pada contoh tembaga dipoles, $C_{s,f}=0.0128$ dan $n=1$. Korelasi mengasumsikan pendidihan nukleat telah terjadi; rumus ini tidak menghitung awal pendidihan atau cabang film.\nFluks kritis pelat horizontal besar:\n$$q_{max}''=C h_{fg}\\rho_v\\left[\\frac{\\sigma g(\\rho_l-\\rho_v)}{\\rho_v^2}\\right]^{1/4},\\qquad C=0.149.$$\n$$Q=q_s''A,\\qquad \\dot m=\\frac{Q}{h_{fg}}.$$\n$\\mu_l$ viskositas dinamik cairan; $h_{fg}$ kalor laten; $\\rho_l,\\rho_v$ massa jenis cairan/uap; $\\sigma$ tegangan permukaan; $c_{p,l}$ kalor jenis cairan; $Pr_l$ Prandtl cairan. Evaluasi sifat pada suhu jenuh. Pers. 10.5 dan 10.7, Tabel 10.1, halaman 661 sampai 666.\n\n## Kondensasi film\n\nUap murni jenuh, dinding bersuhu tetap, tanpa geser antarmuka yang besar. Evaluasi sifat cairan pada suhu film; gunakan sifat uap dan kalor laten pada suhu jenuh.\n$$h_{fg}'=h_{fg}+0.68c_{p,l}(T_{sat}-T_s).$$\nPelat vertikal dengan film laminar halus:\n$$\\overline h_L=0.943\\left[\\frac{g\\rho_l(\\rho_l-\\rho_v)k_l^3h_{fg}'}{\\mu_l(T_{sat}-T_s)L}\\right]^{1/4}.$$\n$$q=\\overline h_LWL(T_{sat}-T_s),\\quad \\dot m=\\frac{q}{h_{fg}'},\\quad Re_\\delta=\\frac{4\\dot m}{W\\mu_l},\\quad \\delta_L=\\frac{4k_l}{3\\overline h_L}.$$\nDalam model yang dipakai, $Re_\\delta\\lesssim30$ menyatakan film halus; rentang sekitar 30 sampai 1800 memerlukan koreksi film bergelombang. Di atas sekitar 1800, tinjau model turbulen.\nPipa horizontal tunggal:\n$$\\overline h_1=0.729\\left[\\frac{g\\rho_l(\\rho_l-\\rho_v)k_l^3h_{fg}'}{\\mu_l(T_{sat}-T_s)D}\\right]^{1/4}.$$\nUntuk soal susunan pipa, gunakan koreksi empiris yang ditetapkan: $\\overline h_N=\\overline h_1 N^{-1/6}$. Luas total satu kolom $N\\pi DL$. $W,L$ lebar/tinggi pelat; $D,L$ diameter/panjang pipa; $N$ banyak pipa per kolom. Pers. 10.34 dan 10.39 sampai 10.49, halaman 675 sampai 688.\n\n## Penukar kalor: LMTD dan efektivitas-NTU\n\nNeraca energi alat adiabatik, sifat tetap, tanpa perubahan fase:\n$$q=C_h(T_{h,i}-T_{h,o})=C_c(T_{c,o}-T_{c,i}),\\qquad C=\\dot m c_p.$$\nLMTD memakai dua beda suhu ujung yang sama-sama positif:\n$$\\Delta T_{lm}=\\frac{\\Delta T_1-\\Delta T_2}{\\ln(\\Delta T_1/\\Delta T_2)},\\quad q=UA F\\Delta T_{lm}.$$\nJika kedua beda suhu sama, LMTD sama dengan beda tersebut. Aliran berlawanan: $\\Delta T_1=T_{h,i}-T_{c,o}$ dan $\\Delta T_2=T_{h,o}-T_{c,i}$. Searah: $T_{h,i}-T_{c,i}$ dan $T_{h,o}-T_{c,o}$. Untuk penukar ideal satu lintasan pada soal, $F=1$; susunan shell-and-tube/crossflow dapat memerlukan faktor koreksi.\nLuas sisi sama dan dinding tipis:\n$$\\frac1U=\\frac1{h_h}+R_{f,h}+\\frac{\\delta}{k_w}+R_{f,c}+\\frac1{h_c}.$$\n$$C_r=\\frac{C_{min}}{C_{max}},\\quad NTU=\\frac{UA}{C_{min}},\\quad q_{max}=C_{min}(T_{h,i}-T_{c,i}),\\quad q=\\varepsilon q_{max}.$$\nSearah:\n$$\\varepsilon=\\frac{1-e^{-NTU(1+C_r)}}{1+C_r}.$$\nBerlawanan untuk $C_r\\ne1$:\n$$\\varepsilon=\\frac{1-e^{-NTU(1-C_r)}}{1-C_re^{-NTU(1-C_r)}}.$$\nJika $C_r=1$, aliran berlawanan memberi $\\varepsilon=NTU/(1+NTU)$. Jika satu sisi berubah fase pada suhu tetap, $C_r\\to0$ dan $\\varepsilon=1-e^{-NTU}$. $U$ koefisien menyeluruh; $A$ luas acuan yang konsisten; $R_f$ tahanan kerak per luas; $\\delta,k_w$ tebal dan konduktivitas dinding. Bab 11, halaman 706 sampai 747.";

export const up3Solutions: ProblemItem[] = [
  {
    "id": "up3-es01",
    "kind": "problem",
    "slug": "up3-es01",
    "title": "Pelat vertikal dan batas laminar",
    "source": "Mock-up UP3 · Esai 1",
    "sourceDetails": {
      "url": "https://perpan.pages.dev/mock-up3",
      "file": "Mock UP3 Perpan · es01",
      "pages": [],
      "original": "Satu muka pelat vertikal setinggi $0{,}40\\,\\mathrm m$ dan selebar $0{,}30\\,\\mathrm m$ berada pada suhu seragam $60\\,^{\\circ}\\mathrm C$. Udara sekitar diam pada $20\\,^{\\circ}\\mathrm C$. Muka belakang dan semua tepi terinsulasi. Abaikan radiasi. Gunakan sifat udara tetap yang disediakan. Untuk pelat awal, gunakan korelasi laminar Churchill dan Chu. Saat tinggi menjadi $0{,}80\\,\\mathrm m$, periksa kembali rezim dan gunakan korelasi seluruh rentang bila perlu. Semua angka merupakan data latihan sintetis.\n\n### Data soal\n\n- $L$ = 0,40 m. Tinggi awal pelat.\n- $W$ = 0,30 m. Lebar pelat.\n- $T_s$ = 60 °C. Suhu muka yang terkena udara.\n- $T_\\infty$ = 20 °C. Suhu udara jauh dari pelat.\n- $k$ = 0,0273 W/(m K). Konduktivitas udara pada suhu film.\n- $\\nu$ = 1,70 × 10⁻⁵ m²/s. Viskositas kinematik.\n- $\\alpha$ = 2,40 × 10⁻⁵ m²/s. Difusivitas termal.\n- $\\beta$ = 1/313,15 K⁻¹. Koefisien muai volume, gas ideal.\n- $g$ = 9,81 m/s². Percepatan gravitasi.\n\n### Yang perlu dikerjakan\n\n**a.** Hitung suhu film, $Pr$, dan $Ra_L$. Tentukan apakah korelasi laminar sesuai. (20 poin)\n\n**b.** Hitung $\\overline{Nu}_L$, $\\overline h$, dan kalor dari pelat awal. (35 poin)\n\n**c.** Tinggi pelat menjadi $0{,}80\\,\\mathrm m$, sedangkan lebar dan suhu tetap. Hitung kembali Rayleigh dan kalor dengan korelasi yang sesuai. (30 poin)\n\n**d.** Tentukan tinggi yang memberi $Ra_L=10^9$. Jelaskan mengapa memakai $\\overline h$ awal untuk semua tinggi dapat menyesatkan. (15 poin)",
      "originalLanguage": "id"
    },
    "sourceNotes": [
      "Soal latihan orisinal dari mock-up UP3 Perpan, bukan naskah atau prediksi resmi ujian.",
      "Nilai dan pasangan paket mengikuti sumber awal; pembahasan menambah susunan analisis teknik dan cek model."
    ],
    "analysisFormat": "thermal-fluid",
    "known": "Pelat vertikal panas melepas kalor ke udara diam. Hanya satu muka yang aktif. Kita membandingkan tinggi awal dengan tinggi dua kali lipat.",
    "assumptions": [
      "Suhu muka pelat seragam dan laju kalor tunak.",
      "Sifat udara tetap pada suhu film; koefisien muai mengikuti gas ideal.",
      "Abaikan radiasi serta kalor melalui muka belakang dan tepi yang terinsulasi.",
      "Pakai tinggi vertikal sebagai panjang lapisan batas dan cek Rayleigh untuk tiap tinggi."
    ],
    "difficulty": "lanjut",
    "estimatedMinutes": 30,
    "tags": [
      "Konveksi bebas",
      "Mock-up UP3"
    ],
    "statement": "Satu muka pelat vertikal setinggi $0{,}40\\,\\mathrm m$ dan selebar $0{,}30\\,\\mathrm m$ berada pada suhu seragam $60\\,^{\\circ}\\mathrm C$. Udara sekitar diam pada $20\\,^{\\circ}\\mathrm C$. Muka belakang dan semua tepi terinsulasi. Abaikan radiasi. Gunakan sifat udara tetap yang disediakan. Untuk pelat awal, gunakan korelasi laminar Churchill dan Chu. Saat tinggi menjadi $0{,}80\\,\\mathrm m$, periksa kembali rezim dan gunakan korelasi seluruh rentang bila perlu. Semua angka merupakan data latihan sintetis.",
    "given": [
      "$L$ = 0,40 m. Tinggi awal pelat.",
      "$W$ = 0,30 m. Lebar pelat.",
      "$T_s$ = 60 °C. Suhu muka yang terkena udara.",
      "$T_\\infty$ = 20 °C. Suhu udara jauh dari pelat.",
      "$k$ = 0,0273 W/(m K). Konduktivitas udara pada suhu film.",
      "$\\nu$ = 1,70 × 10⁻⁵ m²/s. Viskositas kinematik.",
      "$\\alpha$ = 2,40 × 10⁻⁵ m²/s. Difusivitas termal.",
      "$\\beta$ = 1/313,15 K⁻¹. Koefisien muai volume, gas ideal.",
      "$g$ = 9,81 m/s². Percepatan gravitasi."
    ],
    "asked": "**a.** Hitung suhu film, $Pr$, dan $Ra_L$. Tentukan apakah korelasi laminar sesuai.\n\n**b.** Hitung $\\overline{Nu}_L$, $\\overline h$, dan kalor dari pelat awal.\n\n**c.** Tinggi pelat menjadi $0{,}80\\,\\mathrm m$, sedangkan lebar dan suhu tetap. Hitung kembali Rayleigh dan kalor dengan korelasi yang sesuai.\n\n**d.** Tentukan tinggi yang memberi $Ra_L=10^9$. Jelaskan mengapa memakai $\\overline h$ awal untuk semua tinggi dapat menyesatkan.",
    "simulation": {
      "id": "up3-es01-schematic",
      "type": "heat-transfer-diagram",
      "title": "Skema sistem",
      "caption": "Skema mengikuti kondisi soal. Label dan arah kalor mendukung analisis; gambar tidak menyatakan skala panjang.",
      "params": [],
      "playback": false,
      "data": {
        "model": "natural",
        "variant": "vertical",
        "L": 0.4,
        "W": 0.3,
        "Ts": 60,
        "Tinf": 20
      }
    },
    "steps": [
      {
        "id": "up3-es01-s1",
        "title": "Tentukan panjang dan suhu acuan",
        "content": "Tinggi vertikal menjadi panjang karakteristik karena lapisan batas berkembang ke atas. Luas aktif hanya satu muka; insulasi menghilangkan kontribusi muka belakang dan tepi dalam model ini. Suhu film adalah rata-rata suhu pelat dan udara. Gunakan kelvin untuk menghitung koefisien muai volume gas ideal. Sifat lain sudah disediakan pada suhu film, sehingga kita tidak perlu membuka tabel tambahan.\n\n$$\nT_f=\\frac{60+20}{2}=40\\,^{\\circ}\\mathrm C=313{,}15\\,\\mathrm K,\\qquad A=LW=0{,}12\\,\\mathrm{m^2}\n$$",
        "formulaSources": [
          {
            "label": "Mock-up UP3 Perpan awal · ES01",
            "url": "https://perpan.pages.dev/mock-up3",
            "note": "Data dan model latihan awal; langkah: Tentukan panjang dan suhu acuan"
          },
          {
            "label": "Fundamentals of Heat and Mass Transfer, 7e",
            "url": "https://drive.google.com/file/d/10-OLP5SNf4Lv32YZLL8rs3QK_CDYubKX/view",
            "note": "Rujukan yang mock-up awal cantumkan: bagian 9.5 dan 9.6.1, Pers. 9.23, 9.25, 9.26 dan 9.27; 603 sampai 607 (halaman cetak)."
          }
        ]
      },
      {
        "id": "up3-es01-s2",
        "title": "Periksa rezim sebelum memilih korelasi",
        "content": "Prandtl membandingkan difusi momentum dan kalor. Rayleigh menggabungkan pengaruh gaya apung dengan kedua proses difusi itu. Masukkan beda suhu sebesar 40 K dan tinggi 0,40 m. Nilai Rayleigh awal masih di bawah acuan transisi sekitar satu miliar untuk pelat vertikal. Maka korelasi laminar Pers. 9.27 sesuai untuk perhitungan ini.\n\n$$\nPr=\\frac{1{,}70\\times10^{-5}}{2{,}40\\times10^{-5}}=0{,}7083,\\qquad Ra_L=\\frac{(9{,}81)(1/313{,}15)(40)(0{,}40)^3}{(1{,}70\\times10^{-5})(2{,}40\\times10^{-5})}=1{,}9656\\times10^8\n$$",
        "formulaSources": [
          {
            "label": "Mock-up UP3 Perpan awal · ES01",
            "url": "https://perpan.pages.dev/mock-up3",
            "note": "Data dan model latihan awal; langkah: Periksa rezim sebelum memilih korelasi"
          },
          {
            "label": "Fundamentals of Heat and Mass Transfer, 7e",
            "url": "https://drive.google.com/file/d/10-OLP5SNf4Lv32YZLL8rs3QK_CDYubKX/view",
            "note": "Rujukan yang mock-up awal cantumkan: bagian 9.5 dan 9.6.1, Pers. 9.23, 9.25, 9.26 dan 9.27; 603 sampai 607 (halaman cetak)."
          }
        ],
        "hint": "Tentukan lebih dulu apakah bentuk benda dan keadaan aliran memenuhi syarat hubungan yang akan kamu pakai.",
        "rationale": {
          "whyThisMethod": "Data dan keadaan fisik soal menetapkan pilihan hubungan ini. Setelah model sesuai, kita dapat memasukkan angka tanpa mencampur panjang acuan atau satuan.",
          "commonPitfall": "Memakai korelasi hanya karena rumusnya dikenal, tanpa memeriksa bentuk benda, suhu acuan, atau rentang aliran."
        }
      },
      {
        "id": "up3-es01-s3",
        "title": "Hitung koefisien dan kalor pelat awal",
        "content": "Nusselt yang kita cari merupakan nilai rata-rata sepanjang pelat. Setelah mendapat Nusselt, bagi hasil kali Nusselt dan konduktivitas dengan tinggi pelat. Koefisien ini kemudian masuk ke hukum pendinginan Newton. Kalor bernilai positif dari pelat menuju udara karena suhu pelat lebih tinggi. Jangan mengalikan luas dengan dua: hanya satu muka yang terbuka.\n\n$$\n\\begin{aligned}\\overline{Nu}_L&=0{,}68+\\frac{0{,}670Ra_L^{1/4}}{[1+(0{,}492/Pr)^{9/16}]^{4/9}}=61{,}554,\\\\\\overline h&=\\frac{(61{,}554)(0{,}0273)}{0{,}40}=4{,}201\\,\\mathrm{W/(m^2K)},\\\\q&=(4{,}201)(0{,}12)(40)=20{,}165\\,\\mathrm W.\\end{aligned}\n$$",
        "formulaSources": [
          {
            "label": "Mock-up UP3 Perpan awal · ES01",
            "url": "https://perpan.pages.dev/mock-up3",
            "note": "Data dan model latihan awal; langkah: Hitung koefisien dan kalor pelat awal"
          },
          {
            "label": "Fundamentals of Heat and Mass Transfer, 7e",
            "url": "https://drive.google.com/file/d/10-OLP5SNf4Lv32YZLL8rs3QK_CDYubKX/view",
            "note": "Rujukan yang mock-up awal cantumkan: bagian 9.5 dan 9.6.1, Pers. 9.23, 9.25, 9.26 dan 9.27; 603 sampai 607 (halaman cetak)."
          }
        ]
      },
      {
        "id": "up3-es01-s4",
        "title": "Tinggi baru memerlukan pemeriksaan baru",
        "content": "Menggandakan tinggi membuat Rayleigh delapan kali lebih besar. Nilai barunya melewati batas laminar, sehingga kita memakai Pers. 9.26 yang mencakup rentang lebih luas. Luas aktif juga menjadi dua kali. Perubahan kalor kini berasal dari perubahan luas sekaligus perubahan koefisien rata-rata. Perbandingan ini memakai dua korelasi empiris pada rentang yang sesuai; keduanya tidak harus bertemu tepat di batas transisi.\n\n$$\n\\begin{aligned}Ra_{0{,}8}&=8Ra_{0{,}4}=1{,}5725\\times10^9,\\\\\\overline{Nu}_{0{,}8}&=\\left[0{,}825+\\frac{0{,}387Ra_{0{,}8}^{1/6}}{[1+(0{,}492/Pr)^{9/16}]^{8/27}}\\right]^2=141{,}278,\\\\\\overline h_{0{,}8}&=4{,}821\\,\\mathrm{W/(m^2K)},\\\\q_{0{,}8}&=(4{,}821)(0{,}80\\times0{,}30)(40)=46{,}283\\,\\mathrm W.\\end{aligned}\n$$",
        "formulaSources": [
          {
            "label": "Mock-up UP3 Perpan awal · ES01",
            "url": "https://perpan.pages.dev/mock-up3",
            "note": "Data dan model latihan awal; langkah: Tinggi baru memerlukan pemeriksaan baru"
          },
          {
            "label": "Fundamentals of Heat and Mass Transfer, 7e",
            "url": "https://drive.google.com/file/d/10-OLP5SNf4Lv32YZLL8rs3QK_CDYubKX/view",
            "note": "Rujukan yang mock-up awal cantumkan: bagian 9.5 dan 9.6.1, Pers. 9.23, 9.25, 9.26 dan 9.27; 603 sampai 607 (halaman cetak)."
          }
        ]
      },
      {
        "id": "up3-es01-s5",
        "title": "Cari tinggi batas dan tafsirkan hasil",
        "content": "Untuk mencari tinggi batas, susun ulang definisi Rayleigh sehingga tinggi menjadi akar pangkat tiga. Tinggi ini merupakan acuan model, bukan jaminan lokasi transisi yang tajam dalam setiap percobaan. Jika koefisien awal dipertahankan begitu saja, kalor pelat tinggi diperkirakan hanya 40,33 W. Hasil itu mengabaikan perubahan struktur lapisan batas. Abaian radiasi juga membatasi jawaban: angka yang kita hitung hanya komponen konveksi, bukan seluruh kebutuhan daya pemanas.\n\n$$\nL_{Ra=10^9}=\\left[\\frac{(10^9)\\nu\\alpha}{g\\beta\\Delta T}\\right]^{1/3}=0{,}688\\,\\mathrm m\n$$\n\n**Periksa hasil:**\n\n- Gunakan luas satu muka, bukan $2LW$.\n- Korelasi laminar awal berlaku karena $Ra_L<10^9$; tinggi ganda melampaui batas itu.\n- Sifat fluida tetap dan radiasi diabaikan sesuai model soal.",
        "formulaSources": [
          {
            "label": "Mock-up UP3 Perpan awal · ES01",
            "url": "https://perpan.pages.dev/mock-up3",
            "note": "Data dan model latihan awal; langkah: Cari tinggi batas dan tafsirkan hasil"
          },
          {
            "label": "Fundamentals of Heat and Mass Transfer, 7e",
            "url": "https://drive.google.com/file/d/10-OLP5SNf4Lv32YZLL8rs3QK_CDYubKX/view",
            "note": "Rujukan yang mock-up awal cantumkan: bagian 9.5 dan 9.6.1, Pers. 9.23, 9.25, 9.26 dan 9.27; 603 sampai 607 (halaman cetak)."
          }
        ]
      }
    ],
    "finalAnswer": "$$\n\\boxed{\\begin{aligned}q_{0{,}40}&=20{,}16\\,\\mathrm W,\\\\q_{0{,}80}&=46{,}28\\,\\mathrm W,\\\\L_{Ra=10^9}&=0{,}688\\,\\mathrm m.\\end{aligned}}\n$$",
    "takeaway": "Periksa pilihan model, satuan, arah kalor, dan batas hasil sebelum mengambil simpulan."
  },
  {
    "id": "up3-es02",
    "kind": "problem",
    "slug": "up3-es02",
    "title": "Dua muka pelat horizontal",
    "source": "Mock-up UP3 · Esai 2",
    "sourceDetails": {
      "url": "https://perpan.pages.dev/mock-up3",
      "file": "Mock UP3 Perpan · es02",
      "pages": [],
      "original": "Pelat tipis horizontal berukuran $0{,}40\\times0{,}40\\,\\mathrm m$ memiliki suhu seragam $70\\,^{\\circ}\\mathrm C$. Kedua muka terbuka ke udara diam pada $30\\,^{\\circ}\\mathrm C$. Abaikan tepi, radiasi, dan interaksi aliran antara kedua muka. Gunakan $L_c=A_s/P$ untuk masing-masing muka. Korelasi muka atas pelat panas adalah $\\overline{Nu}=0{,}54Ra^{1/4}$, dan muka bawah adalah $\\overline{Nu}=0{,}52Ra^{1/5}$. Semua angka merupakan data latihan sintetis.\n\n### Data soal\n\n- $a$ = 0,40 m. Panjang sisi persegi.\n- $T_s$ = 70 °C. Suhu pelat.\n- $T_\\infty$ = 30 °C. Suhu udara.\n- $k$ = 0,0280 W/(m K). Konduktivitas pada suhu film 50 °C.\n- $\\nu$ = 1,81 × 10⁻⁵ m²/s. Viskositas kinematik.\n- $\\alpha$ = 2,56 × 10⁻⁵ m²/s. Difusivitas termal.\n- $\\beta$ = 1/323,15 K⁻¹. Koefisien muai volume.\n- $g$ = 9,81 m/s². Percepatan gravitasi.\n\n### Yang perlu dikerjakan\n\n**a.** Hitung luas satu muka, keliling, $L_c$, $Pr$, dan $Ra_{L_c}$. (25 poin)\n\n**b.** Hitung koefisien konveksi serta kalor dari setiap muka. (40 poin)\n\n**c.** Hitung daya pemanas minimum yang menjaga suhu pelat menurut model ini. Berapa persen kalor keluar dari muka atas? (20 poin)\n\n**d.** Jelaskan beda hasil kedua muka dan periksa rentang korelasi. (15 poin)",
      "originalLanguage": "id"
    },
    "sourceNotes": [
      "Soal latihan orisinal dari mock-up UP3 Perpan, bukan naskah atau prediksi resmi ujian.",
      "Nilai dan pasangan paket mengikuti sumber awal; pembahasan menambah susunan analisis teknik dan cek model."
    ],
    "analysisFormat": "thermal-fluid",
    "known": "Kedua muka pelat horizontal panas melepas kalor ke udara diam. Luas dan suhunya sama, tetapi arah gravitasi memengaruhi aliran tiap muka.",
    "assumptions": [
      "Kedua muka pelat memiliki suhu tunak yang seragam.",
      "Hitung aliran atas dan bawah terpisah; abaikan tepi dan radiasi.",
      "Gunakan sifat udara tetap yang diberikan pada suhu film 50 °C.",
      "Gunakan luas dan keliling satu muka untuk panjang karakteristik."
    ],
    "difficulty": "lanjut",
    "estimatedMinutes": 30,
    "tags": [
      "Konveksi bebas",
      "Mock-up UP3"
    ],
    "statement": "Pelat tipis horizontal berukuran $0{,}40\\times0{,}40\\,\\mathrm m$ memiliki suhu seragam $70\\,^{\\circ}\\mathrm C$. Kedua muka terbuka ke udara diam pada $30\\,^{\\circ}\\mathrm C$. Abaikan tepi, radiasi, dan interaksi aliran antara kedua muka. Gunakan $L_c=A_s/P$ untuk masing-masing muka. Korelasi muka atas pelat panas adalah $\\overline{Nu}=0{,}54Ra^{1/4}$, dan muka bawah adalah $\\overline{Nu}=0{,}52Ra^{1/5}$. Semua angka merupakan data latihan sintetis.",
    "given": [
      "$a$ = 0,40 m. Panjang sisi persegi.",
      "$T_s$ = 70 °C. Suhu pelat.",
      "$T_\\infty$ = 30 °C. Suhu udara.",
      "$k$ = 0,0280 W/(m K). Konduktivitas pada suhu film 50 °C.",
      "$\\nu$ = 1,81 × 10⁻⁵ m²/s. Viskositas kinematik.",
      "$\\alpha$ = 2,56 × 10⁻⁵ m²/s. Difusivitas termal.",
      "$\\beta$ = 1/323,15 K⁻¹. Koefisien muai volume.",
      "$g$ = 9,81 m/s². Percepatan gravitasi."
    ],
    "asked": "**a.** Hitung luas satu muka, keliling, $L_c$, $Pr$, dan $Ra_{L_c}$.\n\n**b.** Hitung koefisien konveksi serta kalor dari setiap muka.\n\n**c.** Hitung daya pemanas minimum yang menjaga suhu pelat menurut model ini. Berapa persen kalor keluar dari muka atas?\n\n**d.** Jelaskan beda hasil kedua muka dan periksa rentang korelasi.",
    "simulation": {
      "id": "up3-es02-schematic",
      "type": "heat-transfer-diagram",
      "title": "Skema sistem",
      "caption": "Skema mengikuti kondisi soal. Label dan arah kalor mendukung analisis; gambar tidak menyatakan skala panjang.",
      "params": [],
      "playback": false,
      "data": {
        "model": "natural",
        "variant": "horizontal",
        "side": 0.4,
        "Ts": 70,
        "Tinf": 30
      }
    },
    "steps": [
      {
        "id": "up3-es02-s1",
        "title": "Pisahkan luas perpindahan kalor dari panjang karakteristik",
        "content": "Kedua muka mempunyai luas yang sama, tetapi kita menghitung masing-masing secara terpisah. Korelasi pelat horizontal memakai luas satu muka dibagi keliling. Jadi, panjang karakteristiknya bukan panjang sisi dan bukan tebal pelat. Suhu film adalah 50 °C atau 323,15 K. Sifat yang disediakan berlaku pada suhu tersebut. Beda suhu tetap 40 K pada kedua muka.\n\n$$\nA_s=(0{,}40)^2=0{,}16\\,\\mathrm{m^2},\\qquad P=4(0{,}40)=1{,}60\\,\\mathrm m,\\qquad L_c=\\frac{A_s}{P}=0{,}10\\,\\mathrm m\n$$",
        "formulaSources": [
          {
            "label": "Mock-up UP3 Perpan awal · ES02",
            "url": "https://perpan.pages.dev/mock-up3",
            "note": "Data dan model latihan awal; langkah: Pisahkan luas perpindahan kalor dari panjang karakteristik"
          },
          {
            "label": "Fundamentals of Heat and Mass Transfer, 7e",
            "url": "https://drive.google.com/file/d/10-OLP5SNf4Lv32YZLL8rs3QK_CDYubKX/view",
            "note": "Rujukan yang mock-up awal cantumkan: bagian 9.6.2, Pers. 9.29 sampai 9.32; 608 sampai 610 (halaman cetak)."
          }
        ]
      },
      {
        "id": "up3-es02-s2",
        "title": "Hitung Rayleigh yang sama untuk kedua muka",
        "content": "Panjang karakteristik, sifat, dan besar beda suhu kedua muka sama, sehingga bilangan Rayleigh keduanya sama. Namun kesamaan Rayleigh belum berarti kesamaan Nusselt. Orientasi muka terhadap gravitasi menentukan apakah udara yang menghangat mudah bergerak menjauhi pelat. Periksa rentang dan Prandtl sebelum memakai dua korelasi yang diberikan.\n\n$$\n\\begin{aligned}Pr&=\\frac{1{,}81\\times10^{-5}}{2{,}56\\times10^{-5}}=0{,}7070,\\\\Ra_{L_c}&=\\frac{(9{,}81)(1/323{,}15)(40)(0{,}10)^3}{(1{,}81\\times10^{-5})(2{,}56\\times10^{-5})}=2{,}6206\\times10^6.\\end{aligned}\n$$",
        "formulaSources": [
          {
            "label": "Mock-up UP3 Perpan awal · ES02",
            "url": "https://perpan.pages.dev/mock-up3",
            "note": "Data dan model latihan awal; langkah: Hitung Rayleigh yang sama untuk kedua muka"
          },
          {
            "label": "Fundamentals of Heat and Mass Transfer, 7e",
            "url": "https://drive.google.com/file/d/10-OLP5SNf4Lv32YZLL8rs3QK_CDYubKX/view",
            "note": "Rujukan yang mock-up awal cantumkan: bagian 9.6.2, Pers. 9.29 sampai 9.32; 608 sampai 610 (halaman cetak)."
          }
        ],
        "hint": "Tentukan lebih dulu apakah bentuk benda dan keadaan aliran memenuhi syarat hubungan yang akan kamu pakai.",
        "rationale": {
          "whyThisMethod": "Data dan keadaan fisik soal menetapkan pilihan hubungan ini. Setelah model sesuai, kita dapat memasukkan angka tanpa mencampur panjang acuan atau satuan.",
          "commonPitfall": "Memakai korelasi hanya karena rumusnya dikenal, tanpa memeriksa bentuk benda, suhu acuan, atau rentang aliran."
        }
      },
      {
        "id": "up3-es02-s3",
        "title": "Hitung muka atas",
        "content": "Udara yang menghangat di atas pelat mempunyai massa jenis lebih kecil dan dapat naik. Udara sekitar lalu menggantikannya. Untuk Rayleigh yang dihitung, Pers. 9.30 berlaku karena nilainya berada di antara sepuluh ribu dan sepuluh juta, dengan Prandtl sedikit di atas 0,7. Hubungkan Nusselt ke koefisien, lalu gunakan luas satu muka untuk menghitung kalor.\n\n$$\n\\begin{aligned}\\overline{Nu}_{atas}&=0{,}54(2{,}6206\\times10^6)^{1/4}=21{,}727,\\\\\\overline h_{atas}&=\\frac{(21{,}727)(0{,}0280)}{0{,}10}=6{,}0835\\,\\mathrm{W/(m^2K)},\\\\q_{atas}&=(6{,}0835)(0{,}16)(40)=38{,}934\\,\\mathrm W.\\end{aligned}\n$$",
        "formulaSources": [
          {
            "label": "Mock-up UP3 Perpan awal · ES02",
            "url": "https://perpan.pages.dev/mock-up3",
            "note": "Data dan model latihan awal; langkah: Hitung muka atas"
          },
          {
            "label": "Fundamentals of Heat and Mass Transfer, 7e",
            "url": "https://drive.google.com/file/d/10-OLP5SNf4Lv32YZLL8rs3QK_CDYubKX/view",
            "note": "Rujukan yang mock-up awal cantumkan: bagian 9.6.2, Pers. 9.29 sampai 9.32; 608 sampai 610 (halaman cetak)."
          }
        ]
      },
      {
        "id": "up3-es02-s4",
        "title": "Hitung muka bawah",
        "content": "Pada bagian bawah, udara panas cenderung naik menuju permukaan sehingga lapisan hangat lebih stabil. Gerak untuk mengganti udara dekat pelat menjadi lebih terbatas. Pers. 9.32 dalam edisi buku yang dipakai memberi pangkat seperlima dan koefisien 0,52. Jangan menyalin korelasi muka atas atau mengganti koefisien dari buku lain tanpa mengikuti rentang serta definisinya.\n\n$$\n\\begin{aligned}\\overline{Nu}_{bawah}&=0{,}52(2{,}6206\\times10^6)^{1/5}=9{,}9927,\\\\\\overline h_{bawah}&=\\frac{(9{,}9927)(0{,}0280)}{0{,}10}=2{,}7980\\,\\mathrm{W/(m^2K)},\\\\q_{bawah}&=(2{,}7980)(0{,}16)(40)=17{,}907\\,\\mathrm W.\\end{aligned}\n$$",
        "formulaSources": [
          {
            "label": "Mock-up UP3 Perpan awal · ES02",
            "url": "https://perpan.pages.dev/mock-up3",
            "note": "Data dan model latihan awal; langkah: Hitung muka bawah"
          },
          {
            "label": "Fundamentals of Heat and Mass Transfer, 7e",
            "url": "https://drive.google.com/file/d/10-OLP5SNf4Lv32YZLL8rs3QK_CDYubKX/view",
            "note": "Rujukan yang mock-up awal cantumkan: bagian 9.6.2, Pers. 9.29 sampai 9.32; 608 sampai 610 (halaman cetak)."
          }
        ]
      },
      {
        "id": "up3-es02-s5",
        "title": "Tutup neraca daya dan jelaskan batasnya",
        "content": "Keadaan tunak berarti energi dalam pelat tidak bertambah. Dalam model yang hanya menghitung konveksi ini, daya listrik harus sama dengan jumlah kalor dari kedua muka. Muka atas menyumbang sekitar dua pertiga pelepasan kalor walaupun luasnya sama dengan muka bawah. Korelasi bawah berlaku hingga Rayleigh sekitar satu miliar, sehingga nilai soal masih masuk. Daya nyata dapat lebih besar jika tepi, radiasi, kabel pemanas, atau tumpuan juga melepas kalor. Angka 56,84 W merupakan kebutuhan menurut asumsi yang dinyatakan, bukan ukuran pemanas nyata dengan faktor keselamatan.\n\n$$\nP_{pemanas}=q_{atas}+q_{bawah}=56{,}841\\,\\mathrm W,\\qquad\\frac{q_{atas}}{P_{pemanas}}\\times100\\%=68{,}50\\%\n$$\n\n**Periksa hasil:**\n\n- Panjang korelasi $L_c=0{,}10\\,\\mathrm m$, bukan 0,40 m.\n- Gunakan $0{,}52Ra^{1/5}$ pada muka bawah sesuai Pers. 9.32 edisi 7.\n- Luas total dua muka masuk setelah kalor tiap muka dihitung.",
        "formulaSources": [
          {
            "label": "Mock-up UP3 Perpan awal · ES02",
            "url": "https://perpan.pages.dev/mock-up3",
            "note": "Data dan model latihan awal; langkah: Tutup neraca daya dan jelaskan batasnya"
          },
          {
            "label": "Fundamentals of Heat and Mass Transfer, 7e",
            "url": "https://drive.google.com/file/d/10-OLP5SNf4Lv32YZLL8rs3QK_CDYubKX/view",
            "note": "Rujukan yang mock-up awal cantumkan: bagian 9.6.2, Pers. 9.29 sampai 9.32; 608 sampai 610 (halaman cetak)."
          }
        ]
      }
    ],
    "finalAnswer": "$$\n\\boxed{\\begin{aligned}q_{atas}&=38{,}93\\,\\mathrm W,\\\\q_{bawah}&=17{,}91\\,\\mathrm W,\\\\P_{pemanas}&=56{,}84\\,\\mathrm W.\\end{aligned}}\n$$",
    "takeaway": "Periksa pilihan model, satuan, arah kalor, dan batas hasil sebelum mengambil simpulan."
  },
  {
    "id": "up3-es03",
    "kind": "problem",
    "slug": "up3-es03",
    "title": "Pendidihan nukleat dan fluks kritis",
    "source": "Mock-up UP3 · Esai 3",
    "sourceDetails": {
      "url": "https://perpan.pages.dev/mock-up3",
      "file": "Mock UP3 Perpan · es03",
      "pages": [],
      "original": "Muka atas pelat tembaga bersih dan dipoles, berukuran $0{,}15\\times0{,}15\\,\\mathrm m$, memanaskan air jenuh pada 1 atm. Permukaan berada pada $110\\,^{\\circ}\\mathrm C$, dan pendidihan nukleat telah terbentuk. Bagian lain terinsulasi. Gunakan Rohsenow untuk fluks kalor serta korelasi fluks kritis permukaan horizontal besar dengan $C_{CHF}=0{,}149$. Sifat berikut merupakan nilai pembulatan untuk latihan. Abaikan kehilangan kalor ke luar air.\n\n### Data soal\n\n- $A$ = 0,0225 m². Luas muka atas pemanas.\n- $T_s$ = 110 °C. Suhu permukaan.\n- $T_{sat}$ = 100 °C. Air jenuh pada sekitar 1 atm.\n- $\\rho_l$ = 957,9 kg/m³. Massa jenis cairan jenuh.\n- $\\rho_v$ = 0,5956 kg/m³. Massa jenis uap jenuh.\n- $\\mu_l$ = 2,79 × 10⁻⁴ Pa s. Viskositas dinamik cairan.\n- $c_{p,l}$ = 4217 J/(kg K). Kalor jenis cairan.\n- $Pr_l$ = 1,76 . Prandtl cairan.\n- $h_{fg}$ = 2,257 × 10⁶ J/kg. Kalor laten penguapan.\n- $\\sigma$ = 0,0589 N/m. Tegangan permukaan.\n- $C_{s,f}$ = 0,0128 . Pasangan air dan tembaga dipoles, Tabel 10.1.\n- $n$ = 1 . Eksponen Prandtl untuk pasangan tersebut.\n- $C_{CHF}$ = 0,149 . Koefisien permukaan horizontal besar.\n- $g$ = 9,81 m/s². Percepatan gravitasi.\n\n### Yang perlu dikerjakan\n\n**a.** Hitung $\\Delta T_e$, fluks kalor, koefisien pendidihan, dan daya yang masuk ke air. (45 poin)\n\n**b.** Hitung laju penguapan air. (15 poin)\n\n**c.** Hitung fluks kalor kritis dan rasio fluks kerja terhadap fluks kritis. (25 poin)\n\n**d.** Jelaskan mengapa korelasi nukleat tidak boleh diperpanjang tanpa batas saat suhu permukaan meningkat. (15 poin)",
      "originalLanguage": "id"
    },
    "sourceNotes": [
      "Soal latihan orisinal dari mock-up UP3 Perpan, bukan naskah atau prediksi resmi ujian.",
      "Nilai dan pasangan paket mengikuti sumber awal; pembahasan menambah susunan analisis teknik dan cek model."
    ],
    "analysisFormat": "thermal-fluid",
    "known": "Pelat tembaga dipoles mendidihkan air jenuh. Tekanan dan suhu permukaan menetapkan suhu lebih; pendidihan nukleat sudah berlangsung.",
    "assumptions": [
      "Pendidihan nukleat jenuh tunak memakai pasangan permukaan tembaga dipoles dan air yang diberikan.",
      "Sifat fluida mengikuti keadaan jenuh yang ditetapkan.",
      "Hanya muka atas aktif; seluruh daya bersih masuk ke air.",
      "Pakai model fluks kritis permukaan horizontal besar yang ditetapkan dan periksa rasio fluks kerja."
    ],
    "difficulty": "lanjut",
    "estimatedMinutes": 30,
    "tags": [
      "Pendidihan",
      "Mock-up UP3"
    ],
    "statement": "Muka atas pelat tembaga bersih dan dipoles, berukuran $0{,}15\\times0{,}15\\,\\mathrm m$, memanaskan air jenuh pada 1 atm. Permukaan berada pada $110\\,^{\\circ}\\mathrm C$, dan pendidihan nukleat telah terbentuk. Bagian lain terinsulasi. Gunakan Rohsenow untuk fluks kalor serta korelasi fluks kritis permukaan horizontal besar dengan $C_{CHF}=0{,}149$. Sifat berikut merupakan nilai pembulatan untuk latihan. Abaikan kehilangan kalor ke luar air.",
    "given": [
      "$A$ = 0,0225 m². Luas muka atas pemanas.",
      "$T_s$ = 110 °C. Suhu permukaan.",
      "$T_{sat}$ = 100 °C. Air jenuh pada sekitar 1 atm.",
      "$\\rho_l$ = 957,9 kg/m³. Massa jenis cairan jenuh.",
      "$\\rho_v$ = 0,5956 kg/m³. Massa jenis uap jenuh.",
      "$\\mu_l$ = 2,79 × 10⁻⁴ Pa s. Viskositas dinamik cairan.",
      "$c_{p,l}$ = 4217 J/(kg K). Kalor jenis cairan.",
      "$Pr_l$ = 1,76 . Prandtl cairan.",
      "$h_{fg}$ = 2,257 × 10⁶ J/kg. Kalor laten penguapan.",
      "$\\sigma$ = 0,0589 N/m. Tegangan permukaan.",
      "$C_{s,f}$ = 0,0128 . Pasangan air dan tembaga dipoles, Tabel 10.1.",
      "$n$ = 1 . Eksponen Prandtl untuk pasangan tersebut.",
      "$C_{CHF}$ = 0,149 . Koefisien permukaan horizontal besar.",
      "$g$ = 9,81 m/s². Percepatan gravitasi."
    ],
    "asked": "**a.** Hitung $\\Delta T_e$, fluks kalor, koefisien pendidihan, dan daya yang masuk ke air.\n\n**b.** Hitung laju penguapan air.\n\n**c.** Hitung fluks kalor kritis dan rasio fluks kerja terhadap fluks kritis.\n\n**d.** Jelaskan mengapa korelasi nukleat tidak boleh diperpanjang tanpa batas saat suhu permukaan meningkat.",
    "simulation": {
      "id": "up3-es03-schematic",
      "type": "heat-transfer-diagram",
      "title": "Skema sistem",
      "caption": "Skema mengikuti kondisi soal. Label dan arah kalor mendukung analisis; gambar tidak menyatakan skala panjang.",
      "params": [],
      "playback": false,
      "data": {
        "model": "boiling",
        "variant": "plate",
        "A": 0.0225,
        "Ts": 110,
        "Tsat": 100
      }
    },
    "steps": [
      {
        "id": "up3-es03-s1",
        "title": "Tentukan kondisi jenuh dan suhu lebih",
        "content": "Air telah jenuh, sehingga suhu acuan pendidihan adalah suhu jenuh pada tekanan kerja. Suhu lebih permukaan sebesar 10 K menghubungkan suhu pelat dan suhu jenuh. Soal menyatakan pendidihan nukleat sudah terbentuk; kita tidak perlu memperkirakan suhu awal pembentukan gelembung. Semua sifat pada Rohsenow memakai kondisi jenuh, bukan rata-rata suhu permukaan dan suhu jenuh. Koefisien pasangan permukaan memakai tembaga yang dipoles, sesuai data.\n\n$$\n\\Delta T_e=T_s-T_{sat}=110-100=10\\,\\mathrm K\n$$",
        "formulaSources": [
          {
            "label": "Mock-up UP3 Perpan awal · ES03",
            "url": "https://perpan.pages.dev/mock-up3",
            "note": "Data dan model latihan awal; langkah: Tentukan kondisi jenuh dan suhu lebih"
          },
          {
            "label": "Fundamentals of Heat and Mass Transfer, 7e",
            "url": "https://drive.google.com/file/d/10-OLP5SNf4Lv32YZLL8rs3QK_CDYubKX/view",
            "note": "Rujukan yang mock-up awal cantumkan: bagian 10.3 dan 10.4.1 sampai 10.4.2, Pers. 10.5, 10.6 dan Tabel 10.1; 656 sampai 663 (halaman cetak)."
          }
        ]
      },
      {
        "id": "up3-es03-s2",
        "title": "Pakai korelasi Rohsenow dengan satuan SI",
        "content": "Viskositas yang diberikan merupakan viskositas dinamik, sehingga jangan menggantinya dengan viskositas kinematik. Kalor laten harus masuk dalam joule per kilogram karena kalor jenis memakai joule. Setelah semua faktor selain suhu lebih digabung, diperoleh koefisien 143,445 yang mengalikan pangkat tiga suhu lebih. Dengan beda suhu 10 K, kita memperoleh fluks kalor berikut. Pangkat tiga menjelaskan mengapa perubahan suhu permukaan yang kecil dapat menaikkan fluks dengan kuat pada cabang nukleat.\n\n$$\nq_s^{\\prime\\prime}=\\mu_lh_{fg}\\left[\\frac{g(\\rho_l-\\rho_v)}{\\sigma}\\right]^{1/2}\\left[\\frac{c_{p,l}\\Delta T_e}{C_{s,f}h_{fg}Pr_l^n}\\right]^3\n$$\n\n$$\nq_s^{\\prime\\prime}=143{,}445(10)^3=1{,}43445\\times10^5\\,\\mathrm{W/m^2}\n$$",
        "formulaSources": [
          {
            "label": "Mock-up UP3 Perpan awal · ES03",
            "url": "https://perpan.pages.dev/mock-up3",
            "note": "Data dan model latihan awal; langkah: Pakai korelasi Rohsenow dengan satuan SI"
          },
          {
            "label": "Fundamentals of Heat and Mass Transfer, 7e",
            "url": "https://drive.google.com/file/d/10-OLP5SNf4Lv32YZLL8rs3QK_CDYubKX/view",
            "note": "Rujukan yang mock-up awal cantumkan: bagian 10.3 dan 10.4.1 sampai 10.4.2, Pers. 10.5, 10.6 dan Tabel 10.1; 656 sampai 663 (halaman cetak)."
          }
        ],
        "hint": "Tentukan lebih dulu apakah bentuk benda dan keadaan aliran memenuhi syarat hubungan yang akan kamu pakai.",
        "rationale": {
          "whyThisMethod": "Data dan keadaan fisik soal menetapkan pilihan hubungan ini. Setelah model sesuai, kita dapat memasukkan angka tanpa mencampur panjang acuan atau satuan.",
          "commonPitfall": "Memakai korelasi hanya karena rumusnya dikenal, tanpa memeriksa bentuk benda, suhu acuan, atau rentang aliran."
        }
      },
      {
        "id": "up3-es03-s3",
        "title": "Ubah fluks menjadi koefisien dan daya",
        "content": "Fluks menyatakan daya per luas. Koefisien pendidihan diperoleh dengan membagi fluks dengan suhu lebih. Untuk mendapat daya total, kalikan fluks dengan luas aktif satu muka. Luas ini bukan jumlah kedua muka karena bagian lain terinsulasi. Koefisien pendidihan yang besar dapat diterima secara fisik: pelepasan gelembung memperbarui cairan dekat dinding dan perubahan fase membawa kalor laten.\n\n$$\n\\begin{aligned}h_b&=\\frac{q_s^{\\prime\\prime}}{\\Delta T_e}=1{,}43445\\times10^4\\,\\mathrm{W/(m^2K)},\\\\q&=q_s^{\\prime\\prime}A=(1{,}43445\\times10^5)(0{,}0225)=3227{,}52\\,\\mathrm W.\\end{aligned}\n$$",
        "formulaSources": [
          {
            "label": "Mock-up UP3 Perpan awal · ES03",
            "url": "https://perpan.pages.dev/mock-up3",
            "note": "Data dan model latihan awal; langkah: Ubah fluks menjadi koefisien dan daya"
          },
          {
            "label": "Fundamentals of Heat and Mass Transfer, 7e",
            "url": "https://drive.google.com/file/d/10-OLP5SNf4Lv32YZLL8rs3QK_CDYubKX/view",
            "note": "Rujukan yang mock-up awal cantumkan: bagian 10.3 dan 10.4.1 sampai 10.4.2, Pers. 10.5, 10.6 dan Tabel 10.1; 656 sampai 663 (halaman cetak)."
          }
        ]
      },
      {
        "id": "up3-es03-s4",
        "title": "Gunakan kalor laten untuk laju uap",
        "content": "Karena air masuk ke proses dalam keadaan jenuh dan seluruh daya bersih menguapkannya, tidak ada suku pemanasan cairan pada neraca ini. Bagilah daya dengan kalor laten. Konversi hasil kilogram per detik menjadi gram per detik agar besarnya mudah dibaca. Jika air belum jenuh, sebagian daya harus menaikkan suhu cairan dan laju penguapannya tidak dapat dihitung dengan seluruh daya seperti ini.\n\n$$\n\\dot m=\\frac{q}{h_{fg}}=\\frac{3227{,}52}{2{,}257\\times10^6}=1{,}4300\\times10^{-3}\\,\\mathrm{kg/s}=1{,}4300\\,\\mathrm{g/s}\n$$",
        "formulaSources": [
          {
            "label": "Mock-up UP3 Perpan awal · ES03",
            "url": "https://perpan.pages.dev/mock-up3",
            "note": "Data dan model latihan awal; langkah: Gunakan kalor laten untuk laju uap"
          },
          {
            "label": "Fundamentals of Heat and Mass Transfer, 7e",
            "url": "https://drive.google.com/file/d/10-OLP5SNf4Lv32YZLL8rs3QK_CDYubKX/view",
            "note": "Rujukan yang mock-up awal cantumkan: bagian 10.3 dan 10.4.1 sampai 10.4.2, Pers. 10.5, 10.6 dan Tabel 10.1; 656 sampai 663 (halaman cetak)."
          }
        ]
      },
      {
        "id": "up3-es03-s5",
        "title": "Bandingkan dengan fluks kritis",
        "content": "Korelasi fluks kritis memakai sifat pada suhu jenuh dan konstanta 0,149 untuk pelat horizontal besar. Nilai kerja sekitar 11,4% dari hasil korelasi fluks kritis. Pemeriksaan ini memastikan bahwa perhitungan tidak meminta cabang nukleat di atas puncaknya. Rasio kecil bukan jaminan keselamatan alat nyata karena kondisi permukaan, tekanan, suplai cairan, dan ketidakpastian korelasi tetap berpengaruh. Saat fluks melewati puncak, uap dapat mengurangi pembasahan dinding; model Rohsenow tidak mewakili daerah transisi atau film.\n\n$$\nq_{CHF}^{\\prime\\prime}=C_{CHF}h_{fg}\\rho_v\\left[\\frac{\\sigma g(\\rho_l-\\rho_v)}{\\rho_v^2}\\right]^{1/4}\n$$\n\n$$\nq_{CHF}^{\\prime\\prime}=1{,}25865\\times10^6\\,\\mathrm{W/m^2},\\qquad\\frac{q_s^{\\prime\\prime}}{q_{CHF}^{\\prime\\prime}}=0{,}11397=11{,}40\\%\n$$\n\n**Periksa hasil:**\n\n- Rohsenow berlaku pada pendidihan nukleat dengan pasangan permukaan dan cairan yang sesuai.\n- Gunakan $C_{CHF}=0{,}149$ untuk asumsi pelat horizontal besar.\n- Rasio terhadap fluks kritis merupakan hasil model, bukan jaminan keselamatan alat.",
        "formulaSources": [
          {
            "label": "Mock-up UP3 Perpan awal · ES03",
            "url": "https://perpan.pages.dev/mock-up3",
            "note": "Data dan model latihan awal; langkah: Bandingkan dengan fluks kritis"
          },
          {
            "label": "Fundamentals of Heat and Mass Transfer, 7e",
            "url": "https://drive.google.com/file/d/10-OLP5SNf4Lv32YZLL8rs3QK_CDYubKX/view",
            "note": "Rujukan yang mock-up awal cantumkan: bagian 10.3 dan 10.4.1 sampai 10.4.2, Pers. 10.5, 10.6 dan Tabel 10.1; 656 sampai 663 (halaman cetak)."
          }
        ]
      }
    ],
    "finalAnswer": "$$\n\\boxed{\\begin{aligned}q&=3{,}228\\,\\mathrm{kW},\\\\\\dot m&=1{,}430\\,\\mathrm{g/s},\\\\q_s^{\\prime\\prime}/q_{CHF}^{\\prime\\prime}&=11{,}40\\%.\\end{aligned}}\n$$",
    "takeaway": "Periksa pilihan model, satuan, arah kalor, dan batas hasil sebelum mengambil simpulan."
  },
  {
    "id": "up3-es04",
    "kind": "problem",
    "slug": "up3-es04",
    "title": "Menentukan suhu pemanas dari daya",
    "source": "Mock-up UP3 · Esai 4",
    "sourceDetails": {
      "url": "https://perpan.pages.dev/mock-up3",
      "file": "Mock UP3 Perpan · es04",
      "pages": [],
      "original": "Sebuah pelat tembaga bersih dan dipoles memiliki muka atas aktif $0{,}10\\times0{,}10\\,\\mathrm m$. Pelat memasok daya bersih $800\\,\\mathrm W$ ke air jenuh pada 1 atm dalam pendidihan nukleat. Gunakan sifat dan korelasi yang sama pada data berikut. Untuk latihan desain ini, tetapkan batas operasi sebesar 40% dari perkiraan fluks kritis pelat horizontal besar. Batas 40% adalah kriteria soal, bukan aturan keselamatan umum. Abaikan perubahan sifat dan semua kehilangan kalor.\n\n### Data soal\n\n- $A$ = 0,0100 m². Luas muka atas aktif.\n- $q$ = 800 W. Daya bersih awal.\n- $f_{batas}$ = 0,40 . Fraksi fluks kritis yang ditetapkan dalam soal.\n- $T_{sat}$ = 100 °C. Air jenuh pada sekitar 1 atm.\n- $\\rho_l$ = 957,9 kg/m³. Massa jenis cairan jenuh.\n- $\\rho_v$ = 0,5956 kg/m³. Massa jenis uap jenuh.\n- $\\mu_l$ = 2,79 × 10⁻⁴ Pa s. Viskositas dinamik cairan.\n- $c_{p,l}$ = 4217 J/(kg K). Kalor jenis cairan.\n- $Pr_l$ = 1,76 . Prandtl cairan.\n- $h_{fg}$ = 2,257 × 10⁶ J/kg. Kalor laten penguapan.\n- $\\sigma$ = 0,0589 N/m. Tegangan permukaan.\n- $C_{s,f}$ = 0,0128 . Pasangan air dan tembaga dipoles, Tabel 10.1.\n- $n$ = 1 . Eksponen Prandtl untuk pasangan tersebut.\n- $C_{CHF}$ = 0,149 . Koefisien permukaan horizontal besar.\n- $g$ = 9,81 m/s². Percepatan gravitasi.\n\n### Yang perlu dikerjakan\n\n**a.** Hitung fluks kalor, suhu lebih, suhu permukaan, dan koefisien pendidihan awal. (40 poin)\n\n**b.** Jika daya menjadi 1600 W, hitung suhu permukaan baru dan jelaskan mengapa suhu lebih tidak menjadi dua kali. (25 poin)\n\n**c.** Tentukan daya maksimum menurut kriteria 40% fluks kritis dan suhu permukaan yang diperkirakan Rohsenow pada daya tersebut. (25 poin)\n\n**d.** Sebutkan dua hal yang harus diperiksa sebelum memakai hasil ini untuk pemanas nyata. (10 poin)",
      "originalLanguage": "id"
    },
    "sourceNotes": [
      "Soal latihan orisinal dari mock-up UP3 Perpan, bukan naskah atau prediksi resmi ujian.",
      "Nilai dan pasangan paket mengikuti sumber awal; pembahasan menambah susunan analisis teknik dan cek model."
    ],
    "analysisFormat": "thermal-fluid",
    "known": "Pemanas memasok daya bersih tertentu ke air jenuh. Kita mencari suhu permukaan dan membandingkannya dengan batas fluks dalam soal.",
    "assumptions": [
      "Sifat jenuh dan keadaan permukaan tetap dalam korelasi Rohsenow.",
      "Daya yang diberikan masuk seluruhnya ke air lewat satu muka aktif.",
      "Pendidihan nukleat tunak; proses awal pemanasan tidak masuk model.",
      "Batas 40% berlaku pada fluks, bukan suhu; batas ini merupakan kriteria latihan."
    ],
    "difficulty": "lanjut",
    "estimatedMinutes": 30,
    "tags": [
      "Pendidihan",
      "Mock-up UP3"
    ],
    "statement": "Sebuah pelat tembaga bersih dan dipoles memiliki muka atas aktif $0{,}10\\times0{,}10\\,\\mathrm m$. Pelat memasok daya bersih $800\\,\\mathrm W$ ke air jenuh pada 1 atm dalam pendidihan nukleat. Gunakan sifat dan korelasi yang sama pada data berikut. Untuk latihan desain ini, tetapkan batas operasi sebesar 40% dari perkiraan fluks kritis pelat horizontal besar. Batas 40% adalah kriteria soal, bukan aturan keselamatan umum. Abaikan perubahan sifat dan semua kehilangan kalor.",
    "given": [
      "$A$ = 0,0100 m². Luas muka atas aktif.",
      "$q$ = 800 W. Daya bersih awal.",
      "$f_{batas}$ = 0,40 . Fraksi fluks kritis yang ditetapkan dalam soal.",
      "$T_{sat}$ = 100 °C. Air jenuh pada sekitar 1 atm.",
      "$\\rho_l$ = 957,9 kg/m³. Massa jenis cairan jenuh.",
      "$\\rho_v$ = 0,5956 kg/m³. Massa jenis uap jenuh.",
      "$\\mu_l$ = 2,79 × 10⁻⁴ Pa s. Viskositas dinamik cairan.",
      "$c_{p,l}$ = 4217 J/(kg K). Kalor jenis cairan.",
      "$Pr_l$ = 1,76 . Prandtl cairan.",
      "$h_{fg}$ = 2,257 × 10⁶ J/kg. Kalor laten penguapan.",
      "$\\sigma$ = 0,0589 N/m. Tegangan permukaan.",
      "$C_{s,f}$ = 0,0128 . Pasangan air dan tembaga dipoles, Tabel 10.1.",
      "$n$ = 1 . Eksponen Prandtl untuk pasangan tersebut.",
      "$C_{CHF}$ = 0,149 . Koefisien permukaan horizontal besar.",
      "$g$ = 9,81 m/s². Percepatan gravitasi."
    ],
    "asked": "**a.** Hitung fluks kalor, suhu lebih, suhu permukaan, dan koefisien pendidihan awal.\n\n**b.** Jika daya menjadi 1600 W, hitung suhu permukaan baru dan jelaskan mengapa suhu lebih tidak menjadi dua kali.\n\n**c.** Tentukan daya maksimum menurut kriteria 40% fluks kritis dan suhu permukaan yang diperkirakan Rohsenow pada daya tersebut.\n\n**d.** Sebutkan dua hal yang harus diperiksa sebelum memakai hasil ini untuk pemanas nyata.",
    "simulation": {
      "id": "up3-es04-schematic",
      "type": "heat-transfer-diagram",
      "title": "Skema sistem",
      "caption": "Skema mengikuti kondisi soal. Label dan arah kalor mendukung analisis; gambar tidak menyatakan skala panjang.",
      "params": [],
      "playback": false,
      "data": {
        "model": "boiling",
        "variant": "plate",
        "A": 0.01,
        "q": 800,
        "Tsat": 100
      }
    },
    "steps": [
      {
        "id": "up3-es04-s1",
        "title": "Hitung fluks dari daya bersih",
        "content": "Luas aktif satu muka adalah 0,01 meter persegi. Pembagian daya dengan luas memberi fluks kerja awal. Daya yang dipakai harus merupakan daya yang benar-benar masuk ke air, karena rugi listrik atau kalor ke tumpuan tidak menguapkan cairan. Pada latihan ini semua rugi tersebut diabaikan. Kita mencari suhu permukaan, sehingga korelasi Rohsenow perlu disusun untuk suhu lebih sebagai hasil, bukan sebagai masukan.\n\n$$\nq_1^{\\prime\\prime}=\\frac{800}{0{,}0100}=8{,}0\\times10^4\\,\\mathrm{W/m^2}\n$$",
        "formulaSources": [
          {
            "label": "Mock-up UP3 Perpan awal · ES04",
            "url": "https://perpan.pages.dev/mock-up3",
            "note": "Data dan model latihan awal; langkah: Hitung fluks dari daya bersih"
          },
          {
            "label": "Fundamentals of Heat and Mass Transfer, 7e",
            "url": "https://drive.google.com/file/d/10-OLP5SNf4Lv32YZLL8rs3QK_CDYubKX/view",
            "note": "Rujukan yang mock-up awal cantumkan: bagian 10.4.1 sampai 10.4.2, Pers. 10.5, 10.6 dan Tabel 10.1; 660 sampai 663 (halaman cetak)."
          }
        ]
      },
      {
        "id": "up3-es04-s2",
        "title": "Balik hubungan Rohsenow",
        "content": "Dengan sifat dan keadaan permukaan tetap, kumpulkan semua faktor selain suhu lebih menjadi K. Satuannya adalah watt per meter persegi per kelvin pangkat tiga. Nilainya sama untuk kedua tingkat daya. Karena fluks sama dengan K dikali suhu lebih pangkat tiga, suhu lebih merupakan akar pangkat tiga dari rasio fluks terhadap K. Tambahkan suhu jenuh untuk memperoleh suhu permukaan. Suhu ini bergantung pada asumsi bahwa cabang nukleat tetap berlaku.\n\n$$\n\\begin{aligned}K&=\\mu_lh_{fg}\\sqrt{\\frac{g(\\rho_l-\\rho_v)}{\\sigma}}\\left[\\frac{c_{p,l}}{C_{s,f}h_{fg}Pr_l^n}\\right]^3=143{,}445\\,\\mathrm{W/(m^2K^3)},\\\\\\Delta T_{e,1}&=\\left(\\frac{80000}{143{,}445}\\right)^{1/3}=8{,}2313\\,\\mathrm K,\\\\T_{s,1}&=108{,}2313\\,^{\\circ}\\mathrm C,\\\\h_{b,1}&=\\frac{80000}{8{,}2313}=9719\\,\\mathrm{W/(m^2K)}.\\end{aligned}\n$$",
        "formulaSources": [
          {
            "label": "Mock-up UP3 Perpan awal · ES04",
            "url": "https://perpan.pages.dev/mock-up3",
            "note": "Data dan model latihan awal; langkah: Balik hubungan Rohsenow"
          },
          {
            "label": "Fundamentals of Heat and Mass Transfer, 7e",
            "url": "https://drive.google.com/file/d/10-OLP5SNf4Lv32YZLL8rs3QK_CDYubKX/view",
            "note": "Rujukan yang mock-up awal cantumkan: bagian 10.4.1 sampai 10.4.2, Pers. 10.5, 10.6 dan Tabel 10.1; 660 sampai 663 (halaman cetak)."
          }
        ],
        "hint": "Tentukan lebih dulu apakah bentuk benda dan keadaan aliran memenuhi syarat hubungan yang akan kamu pakai.",
        "rationale": {
          "whyThisMethod": "Data dan keadaan fisik soal menetapkan pilihan hubungan ini. Setelah model sesuai, kita dapat memasukkan angka tanpa mencampur panjang acuan atau satuan.",
          "commonPitfall": "Memakai korelasi hanya karena rumusnya dikenal, tanpa memeriksa bentuk benda, suhu acuan, atau rentang aliran."
        }
      },
      {
        "id": "up3-es04-s3",
        "title": "Bandingkan saat daya menjadi dua kali",
        "content": "Pada luas tetap, menggandakan daya juga menggandakan fluks. Namun suhu lebih hanya mengikuti akar pangkat tiga dari fluks. Koefisien pendidihan ikut meningkat, sehingga kita tidak boleh mempertahankan koefisien awal lalu menganggap suhu lebih berubah secara linear. Perbandingan rasio memberi pemeriksaan cepat tanpa menghitung semua faktor Rohsenow lagi. Hasil ini berlaku selama permukaan, tekanan, dan kondisi nukleat masih sama.\n\n$$\n\\Delta T_{e,2}=2^{1/3}\\Delta T_{e,1}=10{,}3708\\,\\mathrm K,\\qquad T_{s,2}=110{,}3708\\,^{\\circ}\\mathrm C\n$$",
        "formulaSources": [
          {
            "label": "Mock-up UP3 Perpan awal · ES04",
            "url": "https://perpan.pages.dev/mock-up3",
            "note": "Data dan model latihan awal; langkah: Bandingkan saat daya menjadi dua kali"
          },
          {
            "label": "Fundamentals of Heat and Mass Transfer, 7e",
            "url": "https://drive.google.com/file/d/10-OLP5SNf4Lv32YZLL8rs3QK_CDYubKX/view",
            "note": "Rujukan yang mock-up awal cantumkan: bagian 10.4.1 sampai 10.4.2, Pers. 10.5, 10.6 dan Tabel 10.1; 660 sampai 663 (halaman cetak)."
          }
        ]
      },
      {
        "id": "up3-es04-s4",
        "title": "Terapkan kriteria fluks yang ditentukan soal",
        "content": "Korelasi pelat horizontal besar memberi fluks kritis sekitar 1,259 megawatt per meter persegi. Kalikan angka tersebut dengan 0,40 untuk batas fluks latihan ini. Luas aktif mengubah batas fluks menjadi batas daya. Selanjutnya, gunakan hubungan Rohsenow yang dibalik untuk memperkirakan suhu lebih pada titik itu. Kita tidak memakai 40% dari suhu permukaan karena kriteria soal berlaku pada fluks kalor.\n\n$$\n\\begin{aligned}q_{CHF}^{\\prime\\prime}&=1{,}25865\\times10^6\\,\\mathrm{W/m^2},\\\\q_{batas}^{\\prime\\prime}&=0{,}40q_{CHF}^{\\prime\\prime}=5{,}03459\\times10^5\\,\\mathrm{W/m^2},\\\\q_{batas}&=q_{batas}^{\\prime\\prime}A=5034{,}59\\,\\mathrm W,\\\\T_{s,batas}&=100+\\left(\\frac{503458{,}6}{143{,}445}\\right)^{1/3}=115{,}197\\,^{\\circ}\\mathrm C.\\end{aligned}\n$$",
        "formulaSources": [
          {
            "label": "Mock-up UP3 Perpan awal · ES04",
            "url": "https://perpan.pages.dev/mock-up3",
            "note": "Data dan model latihan awal; langkah: Terapkan kriteria fluks yang ditentukan soal"
          },
          {
            "label": "Fundamentals of Heat and Mass Transfer, 7e",
            "url": "https://drive.google.com/file/d/10-OLP5SNf4Lv32YZLL8rs3QK_CDYubKX/view",
            "note": "Rujukan yang mock-up awal cantumkan: bagian 10.4.1 sampai 10.4.2, Pers. 10.5, 10.6 dan Tabel 10.1; 660 sampai 663 (halaman cetak)."
          }
        ]
      },
      {
        "id": "up3-es04-s5",
        "title": "Periksa makna hasil desain",
        "content": "Fluks awal hanya 6,36% dari perkiraan fluks kritis, sehingga masih di bawah kriteria latihan. Untuk alat nyata, periksa sekurangnya keadaan permukaan serta suplai cairan dan tekanan. Kotoran atau perubahan kekasaran dapat mengubah koefisien pasangan permukaan; permukaan yang tidak terbasahi dapat mengalami suhu lokal jauh lebih tinggi. Rohsenow dan korelasi fluks kritis memiliki ketidakpastian empiris, sehingga angka ini tidak memberi sertifikasi aman. Model juga tidak memuat proses awal pemanasan atau tanggapan suhu terhadap waktu.\n\n$$\n\\frac{q_1^{\\prime\\prime}}{q_{CHF}^{\\prime\\prime}}=0{,}06356=6{,}36\\%\n$$\n\n**Periksa hasil:**\n\n- 40% fluks kritis adalah pilihan dalam soal, bukan batas aman universal.\n- Gunakan akar pangkat tiga saat menghitung suhu lebih dari fluks.\n- Perhitungan memakai keadaan tunak dengan sifat tetap dan tidak memodelkan awal pendidihan.",
        "formulaSources": [
          {
            "label": "Mock-up UP3 Perpan awal · ES04",
            "url": "https://perpan.pages.dev/mock-up3",
            "note": "Data dan model latihan awal; langkah: Periksa makna hasil desain"
          },
          {
            "label": "Fundamentals of Heat and Mass Transfer, 7e",
            "url": "https://drive.google.com/file/d/10-OLP5SNf4Lv32YZLL8rs3QK_CDYubKX/view",
            "note": "Rujukan yang mock-up awal cantumkan: bagian 10.4.1 sampai 10.4.2, Pers. 10.5, 10.6 dan Tabel 10.1; 660 sampai 663 (halaman cetak)."
          }
        ]
      }
    ],
    "finalAnswer": "$$\n\\boxed{\\begin{aligned}T_{s,800\\,W}&=108{,}23\\,^{\\circ}\\mathrm C,\\\\T_{s,1600\\,W}&=110{,}37\\,^{\\circ}\\mathrm C,\\\\q_{batas}&=5{,}035\\,\\mathrm{kW},\\\\T_{s,batas}&=115{,}20\\,^{\\circ}\\mathrm C.\\end{aligned}}\n$$",
    "takeaway": "Periksa pilihan model, satuan, arah kalor, dan batas hasil sebelum mengambil simpulan."
  },
  {
    "id": "up3-es05",
    "kind": "problem",
    "slug": "up3-es05",
    "title": "Pelat kondensor dan batas film tanpa gelombang",
    "source": "Mock-up UP3 · Esai 5",
    "sourceDetails": {
      "url": "https://perpan.pages.dev/mock-up3",
      "file": "Mock UP3 Perpan · es05",
      "pages": [],
      "original": "Uap air jenuh murni pada $100^\\circ\\mathrm C$ mengembun pada satu sisi pelat vertikal setinggi $L=0{,}080\\,\\mathrm m$ dan selebar $b=0{,}30\\,\\mathrm m$. Dinding tetap pada $97^\\circ\\mathrm C$. Abaikan geser uap, gas lain, dan tahanan dinding. Nilai sifat cairan di bawah merupakan pendekatan untuk soal ini pada suhu film $98{,}5^\\circ\\mathrm C$; sifat uap dan kalor laten pada $100^\\circ\\mathrm C$. Gunakan model Nusselt dengan kalor laten terkoreksi. Untuk film tanpa gelombang, gunakan batas $Re_\\delta\\le30$.\n\n### Data soal\n\n- $L$ = 0,08 m. Tinggi dari tepi atas.\n- $b$ = 0,3 m. Lebar; hanya satu sisi aktif.\n- $T_{sat}$ = 100 °C. Data latihan yang diberikan.\n- $T_s$ = 97 °C. Data latihan yang diberikan.\n- $\\rho_l$ = 962 kg/m³. Data latihan yang diberikan.\n- $\\rho_v$ = 0,598 kg/m³. Data latihan yang diberikan.\n- $\\mu_l$ = 0,000286 Pa s. Data latihan yang diberikan.\n- $k_l$ = 0,68 W/(m K). Data latihan yang diberikan.\n- $c_{p,l}$ = 4.215 J/(kg K). Data latihan yang diberikan.\n- $h_{fg}$ = 2.257.000 J/kg. Data latihan yang diberikan.\n- $g$ = 9,81 m/s². Data latihan yang diberikan.\n\n### Yang perlu dikerjakan\n\n**a.** Tentukan $h_{fg}^{\\prime}$, koefisien rata-rata, dan laju kalor seluruh sisi aktif. (30 poin)\n\n**b.** Hitung laju kondensat dan $Re_\\delta$. Periksa apakah model tanpa gelombang sesuai. (25 poin)\n\n**c.** Cari koefisien lokal di tepi bawah dan ketebalan film di sana. Gunakan $h_L=3\\bar h_L/4$ dan $\\delta_L=k_l/h_L$. (20 poin)\n\n**d.** Dengan suhu, lebar, dan sifat tetap, tentukan tinggi maksimum agar $Re_\\delta\\le30$. Nilai pula usulan tinggi $0{,}12\\,\\mathrm m$. (25 poin)",
      "originalLanguage": "id"
    },
    "sourceNotes": [
      "Soal latihan orisinal dari mock-up UP3 Perpan, bukan naskah atau prediksi resmi ujian.",
      "Nilai dan pasangan paket mengikuti sumber awal; pembahasan menambah susunan analisis teknik dan cek model."
    ],
    "analysisFormat": "thermal-fluid",
    "known": "Uap mengembun pada satu muka pelat dingin vertikal. Kondensat mengalir turun dan menebalkan film menuju tepi bawah.",
    "assumptions": [
      "Uap jenuh murni, dinding bersuhu seragam, dan gravitasi mengalirkan film.",
      "Abaikan geser uap, gas yang tidak mengembun, dan tahanan dinding.",
      "Sifat cairan mengikuti suhu film; sifat uap mengikuti suhu jenuh.",
      "Gunakan kalor laten terkoreksi secara konsisten, lalu cek rentang film tanpa gelombang."
    ],
    "difficulty": "lanjut",
    "estimatedMinutes": 30,
    "tags": [
      "Kondensasi",
      "Mock-up UP3"
    ],
    "statement": "Uap air jenuh murni pada $100^\\circ\\mathrm C$ mengembun pada satu sisi pelat vertikal setinggi $L=0{,}080\\,\\mathrm m$ dan selebar $b=0{,}30\\,\\mathrm m$. Dinding tetap pada $97^\\circ\\mathrm C$. Abaikan geser uap, gas lain, dan tahanan dinding. Nilai sifat cairan di bawah merupakan pendekatan untuk soal ini pada suhu film $98{,}5^\\circ\\mathrm C$; sifat uap dan kalor laten pada $100^\\circ\\mathrm C$. Gunakan model Nusselt dengan kalor laten terkoreksi. Untuk film tanpa gelombang, gunakan batas $Re_\\delta\\le30$.",
    "given": [
      "$L$ = 0,08 m. Tinggi dari tepi atas.",
      "$b$ = 0,3 m. Lebar; hanya satu sisi aktif.",
      "$T_{sat}$ = 100 °C. Data latihan yang diberikan.",
      "$T_s$ = 97 °C. Data latihan yang diberikan.",
      "$\\rho_l$ = 962 kg/m³. Data latihan yang diberikan.",
      "$\\rho_v$ = 0,598 kg/m³. Data latihan yang diberikan.",
      "$\\mu_l$ = 0,000286 Pa s. Data latihan yang diberikan.",
      "$k_l$ = 0,68 W/(m K). Data latihan yang diberikan.",
      "$c_{p,l}$ = 4.215 J/(kg K). Data latihan yang diberikan.",
      "$h_{fg}$ = 2.257.000 J/kg. Data latihan yang diberikan.",
      "$g$ = 9,81 m/s². Data latihan yang diberikan."
    ],
    "asked": "**a.** Tentukan $h_{fg}^{\\prime}$, koefisien rata-rata, dan laju kalor seluruh sisi aktif.\n\n**b.** Hitung laju kondensat dan $Re_\\delta$. Periksa apakah model tanpa gelombang sesuai.\n\n**c.** Cari koefisien lokal di tepi bawah dan ketebalan film di sana. Gunakan $h_L=3\\bar h_L/4$ dan $\\delta_L=k_l/h_L$.\n\n**d.** Dengan suhu, lebar, dan sifat tetap, tentukan tinggi maksimum agar $Re_\\delta\\le30$. Nilai pula usulan tinggi $0{,}12\\,\\mathrm m$.",
    "simulation": {
      "id": "up3-es05-schematic",
      "type": "heat-transfer-diagram",
      "title": "Skema sistem",
      "caption": "Skema mengikuti kondisi soal. Label dan arah kalor mendukung analisis; gambar tidak menyatakan skala panjang.",
      "params": [],
      "playback": false,
      "data": {
        "model": "condensation",
        "variant": "plate",
        "L": 0.08,
        "b": 0.3,
        "Ts": 97,
        "Tsat": 100
      }
    },
    "steps": [
      {
        "id": "up3-es05-s1",
        "title": "Tetapkan model dan beda suhu",
        "content": "Uap melepas kalor saat berubah menjadi cair, lalu kalor melewati film menuju pelat yang lebih dingin. Beda suhu penggeraknya adalah $100-97=3\\,\\mathrm K$. Kita memakai luas satu sisi $A=Lb=0{,}024\\,\\mathrm{m^2}$, karena sisi belakang tidak ikut mengembunkan uap dalam soal. Model menganggap film mengalir turun oleh gravitasi dan geser uap dapat diabaikan. Koreksi kalor laten memasukkan pengaruh pendinginan cairan dalam film. Dengan data yang diberikan, koreksinya kecil tetapi tetap kita gunakan secara konsisten pada semua langkah.\n\n$$\nh_{fg}^{\\prime}=h_{fg}+0.68c_{p,l}\\Delta T=2\\,257\\,000+0.68(4215)(3)=2\\,265\\,598.6\\ \\mathrm{J/kg}\n$$",
        "formulaSources": [
          {
            "label": "Mock-up UP3 Perpan awal · ES05",
            "url": "https://perpan.pages.dev/mock-up3",
            "note": "Data dan model latihan awal; langkah: Tetapkan model dan beda suhu"
          },
          {
            "label": "Bergman, Lavine, Incropera & DeWitt, Fundamentals of Heat and Mass Transfer, 7e",
            "url": "https://drive.google.com/file/d/10-OLP5SNf4Lv32YZLL8rs3QK_CDYubKX/view",
            "note": "Rujukan yang mock-up awal cantumkan: bagian 10.7 sampai 10.8, Pers. 10.27 sampai 10.36; 675 sampai 680."
          }
        ]
      },
      {
        "id": "up3-es05-s2",
        "title": "Hitung koefisien rata-rata dan laju kalor",
        "content": "Korelasi Nusselt berikut memakai tinggi pelat sebagai panjang acuan. Koefisien ini sudah merupakan rata-rata dari tepi atas sampai tepi bawah; kita tidak perlu mengintegrasikannya sekali lagi ketika menghitung kalor total. Semua sifat cairan berasal dari suhu film, sedangkan densitas uap dan kalor laten memakai suhu jenuh. Substitusi memberi koefisien sekitar $16{,}52\\,\\mathrm{kW/(m^2K)}$. Walau nilainya besar, luas aktif dan beda suhunya kecil, sehingga laju kalor total tetap sekitar satu kilowatt. Nilai ini belum menjadi bukti bahwa model alirannya sah; kita memeriksanya pada langkah berikut.\n\n$$\n\\bar h_L=0.943\\left[\\frac{g\\rho_l(\\rho_l-\\rho_v)k_l^3h_{fg}^{\\prime}}{\\mu_l\\Delta T L}\\right]^{1/4}=16\\,518.94\\ \\mathrm{W/(m^2K)}\n$$\n\n$$\nq=\\bar h_L Lb\\Delta T=1189.36\\ \\mathrm W\n$$",
        "formulaSources": [
          {
            "label": "Mock-up UP3 Perpan awal · ES05",
            "url": "https://perpan.pages.dev/mock-up3",
            "note": "Data dan model latihan awal; langkah: Hitung koefisien rata-rata dan laju kalor"
          },
          {
            "label": "Bergman, Lavine, Incropera & DeWitt, Fundamentals of Heat and Mass Transfer, 7e",
            "url": "https://drive.google.com/file/d/10-OLP5SNf4Lv32YZLL8rs3QK_CDYubKX/view",
            "note": "Rujukan yang mock-up awal cantumkan: bagian 10.7 sampai 10.8, Pers. 10.27 sampai 10.36; 675 sampai 680."
          }
        ],
        "hint": "Tentukan lebih dulu apakah bentuk benda dan keadaan aliran memenuhi syarat hubungan yang akan kamu pakai.",
        "rationale": {
          "whyThisMethod": "Data dan keadaan fisik soal menetapkan pilihan hubungan ini. Setelah model sesuai, kita dapat memasukkan angka tanpa mencampur panjang acuan atau satuan.",
          "commonPitfall": "Memakai korelasi hanya karena rumusnya dikenal, tanpa memeriksa bentuk benda, suhu acuan, atau rentang aliran."
        }
      },
      {
        "id": "up3-es05-s3",
        "title": "Periksa laju kondensat dan jenis film",
        "content": "Gunakan laju kalor total untuk memperoleh massa uap yang mengembun. Di sini kita mengikuti persamaan buku yang membagi kalor dengan kalor laten terkoreksi. Karena seluruh kondensat terkumpul di tepi bawah, laju ini juga menentukan bilangan Reynolds film maksimum pada pelat. Hasilnya masih di bawah tiga puluh, sehingga asumsi film tanpa gelombang sesuai. Pemeriksaan ini berbeda dari bilangan Reynolds aliran di dalam pipa: panjang acuannya tidak kita isi dengan diameter atau tinggi pelat. Lebar muncul karena yang dibutuhkan adalah aliran kondensat per satuan lebar.\n\n$$\n\\dot m=\\frac{q}{h_{fg}^{\\prime}}=5.24967\\times10^{-4}\\ \\mathrm{kg/s},\\qquad Re_\\delta=\\frac{4\\dot m}{\\mu_l b}=24.474<30\n$$\n\n$$\n\\dot m=1.88988\\ \\mathrm{kg/jam}\n$$",
        "formulaSources": [
          {
            "label": "Mock-up UP3 Perpan awal · ES05",
            "url": "https://perpan.pages.dev/mock-up3",
            "note": "Data dan model latihan awal; langkah: Periksa laju kondensat dan jenis film"
          },
          {
            "label": "Bergman, Lavine, Incropera & DeWitt, Fundamentals of Heat and Mass Transfer, 7e",
            "url": "https://drive.google.com/file/d/10-OLP5SNf4Lv32YZLL8rs3QK_CDYubKX/view",
            "note": "Rujukan yang mock-up awal cantumkan: bagian 10.7 sampai 10.8, Pers. 10.27 sampai 10.36; 675 sampai 680."
          }
        ]
      },
      {
        "id": "up3-es05-s4",
        "title": "Bedakan nilai lokal dan rata-rata",
        "content": "Film paling tipis berada dekat tepi atas, lalu bertambah tebal saat menerima kondensat dari daerah di atasnya. Akibatnya, koefisien lokal turun sepanjang pelat. Nilai rata-rata karena itu lebih besar daripada nilai tepat di tepi bawah. Hubungan yang diberikan menghasilkan koefisien lokal sekitar $12{,}39\\,\\mathrm{kW/(m^2K)}$. Dengan model konduksi menembus film, ketebalannya adalah konduktivitas dibagi koefisien lokal. Jangan memakai koefisien rata-rata dalam rumus ketebalan di satu titik. Hasil sekitar lima puluh lima mikrometer jauh lebih kecil daripada tinggi pelat, sesuai asumsi film tipis.\n\n$$\nh_L=\\frac34\\bar h_L=12\\,389.20\\ \\mathrm{W/(m^2K)},\\qquad\\delta_L=\\frac{0.680}{12\\,389.20}=5.48865\\times10^{-5}\\ \\mathrm m\n$$",
        "formulaSources": [
          {
            "label": "Mock-up UP3 Perpan awal · ES05",
            "url": "https://perpan.pages.dev/mock-up3",
            "note": "Data dan model latihan awal; langkah: Bedakan nilai lokal dan rata-rata"
          },
          {
            "label": "Bergman, Lavine, Incropera & DeWitt, Fundamentals of Heat and Mass Transfer, 7e",
            "url": "https://drive.google.com/file/d/10-OLP5SNf4Lv32YZLL8rs3QK_CDYubKX/view",
            "note": "Rujukan yang mock-up awal cantumkan: bagian 10.7 sampai 10.8, Pers. 10.27 sampai 10.36; 675 sampai 680."
          }
        ]
      },
      {
        "id": "up3-es05-s5",
        "title": "Tentukan batas tinggi dan nilai usulan desain",
        "content": "Pada suhu dan sifat tetap, korelasi memberi $\\bar h_L\\propto L^{-1/4}$. Luas tumbuh sebanding dengan tinggi, sehingga kalor, laju kondensat, dan bilangan Reynolds masing-masing tumbuh sebagai $L^{3/4}$. Kita dapat mencari tinggi batas tanpa mengulang seluruh hitungan sifat. Tinggi maksimum untuk film tanpa gelombang sekitar $0{,}105\\,\\mathrm m$. Usulan tinggi $0{,}12\\,\\mathrm m$ memberi perkiraan Reynolds $33{,}17$, sehingga melewati batas model halus. Pelat itu tetap dapat mengembunkan uap, tetapi perhitungan lanjut perlu memperhitungkan gelombang. Hal ini perubahan batas model, bukan bukti bahwa alat berhenti bekerja.\n\n$$\nL_{max}=0.080\\left(\\frac{30}{24.474}\\right)^{4/3}=0.104949\\ \\mathrm m,\\qquad Re_{\\delta,0.12}=24.474\\left(\\frac{0.12}{0.08}\\right)^{3/4}=33.172\n$$\n\n**Periksa hasil:**\n\n- $T_s<T_{sat}$ memberi arah kalor dari uap ke pelat.\n- $Re_\\delta=24{,}47<30$, sehingga film dasar berada dalam rentang tanpa gelombang.\n- $Ja=c_{p,l}\\Delta T/h_{fg}=0{,}00560$ dan $Pr=1{,}773$; koreksi kalor laten kecil.\n- Rumus lokal ideal tidak dipakai tepat pada $x=0$, tempat prediksi koefisien bersifat singular.",
        "formulaSources": [
          {
            "label": "Mock-up UP3 Perpan awal · ES05",
            "url": "https://perpan.pages.dev/mock-up3",
            "note": "Data dan model latihan awal; langkah: Tentukan batas tinggi dan nilai usulan desain"
          },
          {
            "label": "Bergman, Lavine, Incropera & DeWitt, Fundamentals of Heat and Mass Transfer, 7e",
            "url": "https://drive.google.com/file/d/10-OLP5SNf4Lv32YZLL8rs3QK_CDYubKX/view",
            "note": "Rujukan yang mock-up awal cantumkan: bagian 10.7 sampai 10.8, Pers. 10.27 sampai 10.36; 675 sampai 680."
          }
        ]
      }
    ],
    "finalAnswer": "$$\n\\boxed{\\begin{aligned}q&=1.189\\ \\mathrm{kW}\\\\\\dot m&=1.890\\ \\mathrm{kg/jam}\\\\\\delta_L&=54.89\\ \\mu\\mathrm m\\\\L_{max}&=0.1049\\ \\mathrm m\\end{aligned}}\n$$",
    "takeaway": "Periksa pilihan model, satuan, arah kalor, dan batas hasil sebelum mengambil simpulan."
  },
  {
    "id": "up3-es06",
    "kind": "problem",
    "slug": "up3-es06",
    "title": "Menyusun ulang pipa kondensor",
    "source": "Mock-up UP3 · Esai 6",
    "sourceDetails": {
      "url": "https://perpan.pages.dev/mock-up3",
      "file": "Mock UP3 Perpan · es06",
      "pages": [],
      "original": "Enam pipa horizontal halus tersusun menjadi satu kolom vertikal. Setiap pipa berdiameter luar $D=0{,}025\\,\\mathrm m$, panjang $\\ell=1{,}20\\,\\mathrm m$, dan bersuhu $80^\\circ\\mathrm C$. Uap air jenuh murni pada $100^\\circ\\mathrm C$ mengembun di luar pipa. Gunakan $C=0{,}729$ untuk pipa tunggal dan korelasi empiris $\\bar h_N=\\bar h_1N^{-1/6}$ untuk rata-rata satu kolom. Abaikan geser uap dan tahanan dinding. Nilai sifat cairan diberikan sebagai pendekatan pada suhu film $90^\\circ\\mathrm C$. Pasokan uap serta pendinginan dinding cukup untuk mempertahankan suhu yang ditetapkan.\n\n### Data soal\n\n- $N$ = 6 pipa. Jumlah dalam satu kolom vertikal.\n- $D$ = 0,025 m. Data latihan yang diberikan.\n- $\\ell$ = 1,2 m. Data latihan yang diberikan.\n- $T_{sat}$ = 100 °C. Data latihan yang diberikan.\n- $T_s$ = 80 °C. Data latihan yang diberikan.\n- $\\rho_l$ = 965,3 kg/m³. Data latihan yang diberikan.\n- $\\rho_v$ = 0,598 kg/m³. Data latihan yang diberikan.\n- $\\mu_l$ = 0,000315 Pa s. Data latihan yang diberikan.\n- $k_l$ = 0,677 W/(m K). Data latihan yang diberikan.\n- $c_{p,l}$ = 4.205 J/(kg K). Data latihan yang diberikan.\n- $h_{fg}$ = 2.257.000 J/kg. Data latihan yang diberikan.\n- $g$ = 9,81 m/s². Data latihan yang diberikan.\n\n### Yang perlu dikerjakan\n\n**a.** Hitung kalor laten terkoreksi serta koefisien pipa teratas dan rata-rata kolom. (30 poin)\n\n**b.** Hitung laju kalor dan laju kondensat seluruh enam pipa. (25 poin)\n\n**c.** Enam pipa disusun menjadi dua kolom terpisah, masing-masing berisi tiga pipa. Tidak ada limpahan kondensat antar-kolom. Hitung laju kalor baru dan persentase peningkatannya. (25 poin)\n\n**d.** Berapa besar kelebihan perkiraan jika semua pipa pada susunan awal dianggap memiliki koefisien pipa tunggal? Jelaskan batas model dan pengaruh udara yang ikut masuk. (20 poin)",
      "originalLanguage": "id"
    },
    "sourceNotes": [
      "Soal latihan orisinal dari mock-up UP3 Perpan, bukan naskah atau prediksi resmi ujian.",
      "Nilai dan pasangan paket mengikuti sumber awal; pembahasan menambah susunan analisis teknik dan cek model."
    ],
    "analysisFormat": "thermal-fluid",
    "known": "Kondensat pipa atas mengalir ke pipa bawah. Kita membandingkan satu kolom enam pipa dengan dua kolom tiga pipa pada luas total tetap.",
    "assumptions": [
      "Uap jenuh murni dan suhu dinding pipa seragam.",
      "Kondensasi terjadi di luar pipa; abaikan luas kedua ujung.",
      "Gunakan koreksi empiris kolom berpangkat minus seperenam yang soal tetapkan.",
      "Dua kolom tidak saling menerima limpahan; luas total dan sifat tetap."
    ],
    "difficulty": "lanjut",
    "estimatedMinutes": 30,
    "tags": [
      "Kondensasi",
      "Mock-up UP3"
    ],
    "statement": "Enam pipa horizontal halus tersusun menjadi satu kolom vertikal. Setiap pipa berdiameter luar $D=0{,}025\\,\\mathrm m$, panjang $\\ell=1{,}20\\,\\mathrm m$, dan bersuhu $80^\\circ\\mathrm C$. Uap air jenuh murni pada $100^\\circ\\mathrm C$ mengembun di luar pipa. Gunakan $C=0{,}729$ untuk pipa tunggal dan korelasi empiris $\\bar h_N=\\bar h_1N^{-1/6}$ untuk rata-rata satu kolom. Abaikan geser uap dan tahanan dinding. Nilai sifat cairan diberikan sebagai pendekatan pada suhu film $90^\\circ\\mathrm C$. Pasokan uap serta pendinginan dinding cukup untuk mempertahankan suhu yang ditetapkan.",
    "given": [
      "$N$ = 6 pipa. Jumlah dalam satu kolom vertikal.",
      "$D$ = 0,025 m. Data latihan yang diberikan.",
      "$\\ell$ = 1,2 m. Data latihan yang diberikan.",
      "$T_{sat}$ = 100 °C. Data latihan yang diberikan.",
      "$T_s$ = 80 °C. Data latihan yang diberikan.",
      "$\\rho_l$ = 965,3 kg/m³. Data latihan yang diberikan.",
      "$\\rho_v$ = 0,598 kg/m³. Data latihan yang diberikan.",
      "$\\mu_l$ = 0,000315 Pa s. Data latihan yang diberikan.",
      "$k_l$ = 0,677 W/(m K). Data latihan yang diberikan.",
      "$c_{p,l}$ = 4.205 J/(kg K). Data latihan yang diberikan.",
      "$h_{fg}$ = 2.257.000 J/kg. Data latihan yang diberikan.",
      "$g$ = 9,81 m/s². Data latihan yang diberikan."
    ],
    "asked": "**a.** Hitung kalor laten terkoreksi serta koefisien pipa teratas dan rata-rata kolom.\n\n**b.** Hitung laju kalor dan laju kondensat seluruh enam pipa.\n\n**c.** Enam pipa disusun menjadi dua kolom terpisah, masing-masing berisi tiga pipa. Tidak ada limpahan kondensat antar-kolom. Hitung laju kalor baru dan persentase peningkatannya.\n\n**d.** Berapa besar kelebihan perkiraan jika semua pipa pada susunan awal dianggap memiliki koefisien pipa tunggal? Jelaskan batas model dan pengaruh udara yang ikut masuk.",
    "simulation": {
      "id": "up3-es06-schematic",
      "type": "heat-transfer-diagram",
      "title": "Skema sistem",
      "caption": "Skema mengikuti kondisi soal. Label dan arah kalor mendukung analisis; gambar tidak menyatakan skala panjang.",
      "params": [],
      "playback": false,
      "data": {
        "model": "condensation",
        "variant": "tube-bank",
        "N": 6,
        "D": 0.025,
        "length": 1.2,
        "Ts": 80,
        "Tsat": 100
      }
    },
    "steps": [
      {
        "id": "up3-es06-s1",
        "title": "Pilih korelasi sesuai permukaan yang mengembun",
        "content": "Kondensasi terjadi pada sisi luar pipa horizontal, sehingga kita memakai diameter luar sebagai panjang acuan. Konstanta korelasi yang diberikan adalah $0{,}729$. Konstanta untuk pelat vertikal atau kondensasi di dalam pipa tidak cocok untuk geometri ini. Beda suhu uap dan dinding adalah dua puluh kelvin, dan suhu film sembilan puluh derajat Celsius sudah sesuai dengan tabel sifat soal. Koreksi kalor laten memperhitungkan pendinginan kondensat. Karena suhu dinding dipertahankan seragam, kita dapat memakai satu nilai beda suhu untuk seluruh pipa, tanpa menghitung suhu fluida pendingin di dalamnya.\n\n$$\nh_{fg}^{\\prime}=2\\,257\\,000+0.68(4205)(20)=2\\,314\\,188\\ \\mathrm{J/kg}\n$$",
        "formulaSources": [
          {
            "label": "Mock-up UP3 Perpan awal · ES06",
            "url": "https://perpan.pages.dev/mock-up3",
            "note": "Data dan model latihan awal; langkah: Pilih korelasi sesuai permukaan yang mengembun"
          },
          {
            "label": "Bergman, Lavine, Incropera & DeWitt, Fundamentals of Heat and Mass Transfer, 7e",
            "url": "https://drive.google.com/file/d/10-OLP5SNf4Lv32YZLL8rs3QK_CDYubKX/view",
            "note": "Rujukan yang mock-up awal cantumkan: bagian 10.9, Pers. 10.46 dan 10.49; 10.7, Pers. 10.27; 678, 684 sampai 688."
          }
        ]
      },
      {
        "id": "up3-es06-s2",
        "title": "Hitung pengaruh kondensat dari pipa atas",
        "content": "Pipa teratas menerima uap tanpa limpahan dari pipa lain. Pada pipa di bawahnya, kondensat dari atas menambah ketebalan film. Korelasi kolom merangkum pengaruh ini sebagai penurunan koefisien rata-rata. Dengan enam pipa, faktor penurunannya $6^{-1/6}$. Perhatikan bahwa hasil $\\bar h_N$ berlaku untuk rata-rata seluruh kolom; hasil itu bukan nilai lokal pada pipa keenam. Eksponen empiris sudah ditentukan dalam soal. Kita tidak menggantinya dengan eksponen model film menyatu $-1/4$, karena hal itu mengubah asumsi dan hasil perhitungan.\n\n$$\n\\bar h_1=0.729\\left[\\frac{g\\rho_l(\\rho_l-\\rho_v)k_l^3h_{fg}^{\\prime}}{\\mu_l\\Delta T D}\\right]^{1/4}=10\\,414.29\\ \\mathrm{W/(m^2K)}\n$$\n\n$$\n\\bar h_6=10\\,414.29(6)^{-1/6}=7725.70\\ \\mathrm{W/(m^2K)}\n$$",
        "formulaSources": [
          {
            "label": "Mock-up UP3 Perpan awal · ES06",
            "url": "https://perpan.pages.dev/mock-up3",
            "note": "Data dan model latihan awal; langkah: Hitung pengaruh kondensat dari pipa atas"
          },
          {
            "label": "Bergman, Lavine, Incropera & DeWitt, Fundamentals of Heat and Mass Transfer, 7e",
            "url": "https://drive.google.com/file/d/10-OLP5SNf4Lv32YZLL8rs3QK_CDYubKX/view",
            "note": "Rujukan yang mock-up awal cantumkan: bagian 10.9, Pers. 10.46 dan 10.49; 10.7, Pers. 10.27; 678, 684 sampai 688."
          }
        ],
        "hint": "Tentukan lebih dulu apakah bentuk benda dan keadaan aliran memenuhi syarat hubungan yang akan kamu pakai.",
        "rationale": {
          "whyThisMethod": "Data dan keadaan fisik soal menetapkan pilihan hubungan ini. Setelah model sesuai, kita dapat memasukkan angka tanpa mencampur panjang acuan atau satuan.",
          "commonPitfall": "Memakai korelasi hanya karena rumusnya dikenal, tanpa memeriksa bentuk benda, suhu acuan, atau rentang aliran."
        }
      },
      {
        "id": "up3-es06-s3",
        "title": "Hitung kalor dan kondensat total",
        "content": "Luas perpindahan panas adalah jumlah luas selimut luar keenam pipa. Kita mengabaikan kedua bidang ujung, sesuai model pipa panjang. Setelah memakai koefisien rata-rata kolom, jangan menambahkan faktor jumlah pipa sekali lagi di luar luas total. Laju kalor sekitar delapan puluh tujuh kilowatt menghasilkan kondensat sekitar seratus tiga puluh enam kilogram per jam. Konversi ke kilogram per jam membantu memeriksa besarnya aliran yang perlu dibuang. Nilai ini menganggap cairan dapat mengalir keluar dengan baik dan tidak membanjiri seluruh rangkaian pipa.\n\n$$\nA=6\\pi D\\ell=0.565487\\ \\mathrm{m^2},\\quad q=\\bar h_6A\\Delta T=87\\,375.60\\ \\mathrm W\n$$\n\n$$\n\\dot m=\\frac{q}{h_{fg}^{\\prime}}=0.0377565\\ \\mathrm{kg/s}=135.923\\ \\mathrm{kg/jam}\n$$",
        "formulaSources": [
          {
            "label": "Mock-up UP3 Perpan awal · ES06",
            "url": "https://perpan.pages.dev/mock-up3",
            "note": "Data dan model latihan awal; langkah: Hitung kalor dan kondensat total"
          },
          {
            "label": "Bergman, Lavine, Incropera & DeWitt, Fundamentals of Heat and Mass Transfer, 7e",
            "url": "https://drive.google.com/file/d/10-OLP5SNf4Lv32YZLL8rs3QK_CDYubKX/view",
            "note": "Rujukan yang mock-up awal cantumkan: bagian 10.9, Pers. 10.46 dan 10.49; 10.7, Pers. 10.27; 678, 684 sampai 688."
          }
        ]
      },
      {
        "id": "up3-es06-s4",
        "title": "Bandingkan dua kolom yang lebih pendek",
        "content": "Susunan baru mempertahankan jumlah pipa, diameter, dan panjang. Jadi luas total tetap sama. Perubahan hanya terjadi pada banyak pipa yang saling menerima limpahan dalam satu kolom: sekarang tiga, bukan enam. Kita memakai koefisien rata-rata tiga pipa untuk kedua kolom yang identik. Hasilnya, koefisien naik dan laju kalor meningkat sekitar dua belas persen. Kenaikan ini datang dari film yang lebih tipis, bukan tambahan luas. Perbandingan menganggap kedua kolom cukup terpisah agar kondensat dari satu kolom tidak jatuh ke kolom lainnya.\n\n$$\n\\bar h_3=\\bar h_1(3)^{-1/6}=8671.80\\ \\mathrm{W/(m^2K)},\\qquad q_{baru}=98\\,075.79\\ \\mathrm W\n$$\n\n$$\n\\frac{q_{baru}}{q_{awal}}=\\left(\\frac63\\right)^{1/6}=1.122462\n$$",
        "formulaSources": [
          {
            "label": "Mock-up UP3 Perpan awal · ES06",
            "url": "https://perpan.pages.dev/mock-up3",
            "note": "Data dan model latihan awal; langkah: Bandingkan dua kolom yang lebih pendek"
          },
          {
            "label": "Bergman, Lavine, Incropera & DeWitt, Fundamentals of Heat and Mass Transfer, 7e",
            "url": "https://drive.google.com/file/d/10-OLP5SNf4Lv32YZLL8rs3QK_CDYubKX/view",
            "note": "Rujukan yang mock-up awal cantumkan: bagian 10.9, Pers. 10.46 dan 10.49; 10.7, Pers. 10.27; 678, 684 sampai 688."
          }
        ]
      },
      {
        "id": "up3-es06-s5",
        "title": "Nilai kesalahan pendekatan pipa tunggal",
        "content": "Jika semua pipa dianggap seperti pipa teratas, perhitungan mengabaikan penebalan film akibat limpahan. Hasil kalor menjadi terlalu tinggi sekitar tiga puluh lima persen dibanding model kolom. Model ini juga menganggap uap murni dan geser uap lemah. Udara atau gas yang tidak mengembun menambah hambatan perpindahan menuju antarmuka dan cenderung menurunkan kemampuan nyata. Kita tidak menerapkan batas Reynolds pelat vertikal secara langsung pada susunan pipa ini, karena geometri dan pola drainasenya berbeda. Untuk desain rinci, periksa pula ruang antar-pipa, aliran uap, drainase, dan tahanan di dalam dinding.\n\n$$\n\\text{kelebihan perkiraan}=\\left(\\frac{\\bar h_1}{\\bar h_6}-1\\right)100\\%=\\left(6^{1/6}-1\\right)100\\%=34.80\\%\n$$\n\n**Periksa hasil:**\n\n- Jumlah pipa dan luas total tetap pada kedua susunan.\n- $\\bar h_6<\\bar h_3<\\bar h_1$, sesuai pengaruh limpahan kondensat.\n- Data sifat cairan memakai $90^\\circ\\mathrm C$; sifat uap memakai suhu jenuh.\n- Korelasi $-1/6$ adalah model empiris yang dipilih; jangan mencampurnya dengan model $-1/4$.",
        "formulaSources": [
          {
            "label": "Mock-up UP3 Perpan awal · ES06",
            "url": "https://perpan.pages.dev/mock-up3",
            "note": "Data dan model latihan awal; langkah: Nilai kesalahan pendekatan pipa tunggal"
          },
          {
            "label": "Bergman, Lavine, Incropera & DeWitt, Fundamentals of Heat and Mass Transfer, 7e",
            "url": "https://drive.google.com/file/d/10-OLP5SNf4Lv32YZLL8rs3QK_CDYubKX/view",
            "note": "Rujukan yang mock-up awal cantumkan: bagian 10.9, Pers. 10.46 dan 10.49; 10.7, Pers. 10.27; 678, 684 sampai 688."
          }
        ]
      }
    ],
    "finalAnswer": "$$\n\\boxed{\\begin{aligned}q_{6\\;pipa}&=87.38\\ \\mathrm{kW}\\\\\\dot m&=135.92\\ \\mathrm{kg/jam}\\\\q_{2\\times3}&=98.08\\ \\mathrm{kW}\\\\\\text{peningkatan}&=12.25\\%\\end{aligned}}\n$$",
    "takeaway": "Periksa pilihan model, satuan, arah kalor, dan batas hasil sebelum mengambil simpulan."
  },
  {
    "id": "up3-es07",
    "kind": "problem",
    "slug": "up3-es07",
    "title": "Luas penukar kalor dengan tahanan kerak",
    "source": "Mock-up UP3 · Esai 7",
    "sourceDetails": {
      "url": "https://perpan.pages.dev/mock-up3",
      "file": "Mock UP3 Perpan · es07",
      "pages": [],
      "original": "Sebuah penukar kalor pelat berlawanan arah mendinginkan minyak dari $120$ ke $70^\\circ\\mathrm C$. Minyak mengalir $0{,}80\\,\\mathrm{kg/s}$ dengan $c_{p,h}=2200\\,\\mathrm{J/(kg\\,K)}$. Air pendingin masuk pada $25^\\circ\\mathrm C$, dengan laju $0{,}60\\,\\mathrm{kg/s}$ dan $c_{p,c}=4180\\,\\mathrm{J/(kg\\,K)}$. Luas acuan kedua sisi sama. Pelat setebal $1{,}0\\,\\mathrm{mm}$ memiliki konduktivitas $16\\,\\mathrm{W/(m\\,K)}$. Semua data koefisien dan tahanan kerak tersedia di bawah. Anggap tunak, kalor jenis tetap, rugi kalor ke lingkungan nol, dan tidak ada perubahan fase. Faktor koreksi untuk susunan ideal ini adalah satu.\n\n### Data soal\n\n- $\\dot m_h$ = 0,8 kg/s. Data latihan yang diberikan.\n- $c_{p,h}$ = 2.200 J/(kg K). Data latihan yang diberikan.\n- $T_{h,i}$ = 120 °C. Data latihan yang diberikan.\n- $T_{h,o}$ = 70 °C. Data latihan yang diberikan.\n- $\\dot m_c$ = 0,6 kg/s. Data latihan yang diberikan.\n- $c_{p,c}$ = 4.180 J/(kg K). Data latihan yang diberikan.\n- $T_{c,i}$ = 25 °C. Data latihan yang diberikan.\n- $h_h$ = 500 W/(m² K). Data latihan yang diberikan.\n- $h_c$ = 1.600 W/(m² K). Data latihan yang diberikan.\n- $\\delta_w$ = 0,001 m. Data latihan yang diberikan.\n- $k_w$ = 16 W/(m K). Data latihan yang diberikan.\n- $R_{f,h}^{\\prime\\prime}$ = 0,0002 m² K/W. Data latihan yang diberikan.\n- $R_{f,c}^{\\prime\\prime}$ = 0,0001 m² K/W. Data latihan yang diberikan.\n\n### Yang perlu dikerjakan\n\n**a.** Tentukan laju kalor, kapasitas panas kedua aliran, dan suhu keluar air. (25 poin)\n\n**b.** Tentukan $U$ dengan dan tanpa kerak. Tunjukkan setiap tahanan pada basis luas yang sama. (25 poin)\n\n**c.** Tentukan LMTD berlawanan arah dan luas yang diperlukan setelah kerak terbentuk. Berapa tambahan luas dibanding kondisi bersih? (30 poin)\n\n**d.** Jika susunan diubah menjadi searah dengan target suhu keluar yang sama, hitung luas yang diperlukan dan nilai apakah target itu masih mungkin. (20 poin)",
      "originalLanguage": "id"
    },
    "sourceNotes": [
      "Soal latihan orisinal dari mock-up UP3 Perpan, bukan naskah atau prediksi resmi ujian.",
      "Nilai dan pasangan paket mengikuti sumber awal; pembahasan menambah susunan analisis teknik dan cek model."
    ],
    "analysisFormat": "thermal-fluid",
    "known": "Minyak melepas kalor ke air melalui pelat. Target suhu keluar minyak menetapkan beban kalor. Kita membandingkan pengaruh kerak dan susunan aliran.",
    "assumptions": [
      "Neraca tunak, tanpa kehilangan kalor ke lingkungan dan tanpa perubahan fase.",
      "Laju massa serta kalor jenis tetap.",
      "Konveksi, dinding, dan kerak memakai basis luas yang sama.",
      "Gunakan susunan berlawanan arah atau searah ideal dengan faktor koreksi satu."
    ],
    "difficulty": "lanjut",
    "estimatedMinutes": 30,
    "tags": [
      "Penukar kalor",
      "Mock-up UP3"
    ],
    "statement": "Sebuah penukar kalor pelat berlawanan arah mendinginkan minyak dari $120$ ke $70^\\circ\\mathrm C$. Minyak mengalir $0{,}80\\,\\mathrm{kg/s}$ dengan $c_{p,h}=2200\\,\\mathrm{J/(kg\\,K)}$. Air pendingin masuk pada $25^\\circ\\mathrm C$, dengan laju $0{,}60\\,\\mathrm{kg/s}$ dan $c_{p,c}=4180\\,\\mathrm{J/(kg\\,K)}$. Luas acuan kedua sisi sama. Pelat setebal $1{,}0\\,\\mathrm{mm}$ memiliki konduktivitas $16\\,\\mathrm{W/(m\\,K)}$. Semua data koefisien dan tahanan kerak tersedia di bawah. Anggap tunak, kalor jenis tetap, rugi kalor ke lingkungan nol, dan tidak ada perubahan fase. Faktor koreksi untuk susunan ideal ini adalah satu.",
    "given": [
      "$\\dot m_h$ = 0,8 kg/s. Data latihan yang diberikan.",
      "$c_{p,h}$ = 2.200 J/(kg K). Data latihan yang diberikan.",
      "$T_{h,i}$ = 120 °C. Data latihan yang diberikan.",
      "$T_{h,o}$ = 70 °C. Data latihan yang diberikan.",
      "$\\dot m_c$ = 0,6 kg/s. Data latihan yang diberikan.",
      "$c_{p,c}$ = 4.180 J/(kg K). Data latihan yang diberikan.",
      "$T_{c,i}$ = 25 °C. Data latihan yang diberikan.",
      "$h_h$ = 500 W/(m² K). Data latihan yang diberikan.",
      "$h_c$ = 1.600 W/(m² K). Data latihan yang diberikan.",
      "$\\delta_w$ = 0,001 m. Data latihan yang diberikan.",
      "$k_w$ = 16 W/(m K). Data latihan yang diberikan.",
      "$R_{f,h}^{\\prime\\prime}$ = 0,0002 m² K/W. Data latihan yang diberikan.",
      "$R_{f,c}^{\\prime\\prime}$ = 0,0001 m² K/W. Data latihan yang diberikan."
    ],
    "asked": "**a.** Tentukan laju kalor, kapasitas panas kedua aliran, dan suhu keluar air.\n\n**b.** Tentukan $U$ dengan dan tanpa kerak. Tunjukkan setiap tahanan pada basis luas yang sama.\n\n**c.** Tentukan LMTD berlawanan arah dan luas yang diperlukan setelah kerak terbentuk. Berapa tambahan luas dibanding kondisi bersih?\n\n**d.** Jika susunan diubah menjadi searah dengan target suhu keluar yang sama, hitung luas yang diperlukan dan nilai apakah target itu masih mungkin.",
    "simulation": {
      "id": "up3-es07-schematic",
      "type": "heat-transfer-diagram",
      "title": "Skema sistem",
      "caption": "Skema mengikuti kondisi soal. Label dan arah kalor mendukung analisis; gambar tidak menyatakan skala panjang.",
      "params": [],
      "playback": false,
      "data": {
        "model": "exchanger",
        "variant": "counterflow",
        "Thi": 120,
        "Tho": 70,
        "Tci": 25,
        "Tco": 60.0877
      }
    },
    "steps": [
      {
        "id": "up3-es07-s1",
        "title": "Mulai dari neraca energi, bukan dari luas",
        "content": "Suhu masuk dan keluar minyak sudah tersedia, sehingga sisi panas langsung memberi laju kalor yang harus dipindahkan. Kita mengalikan laju massa dengan kalor jenis untuk memperoleh kapasitas panas aliran. Kapasitas minyak lebih kecil daripada kapasitas air, walaupun laju massa minyak lebih besar. Kalor yang dilepas minyak seluruhnya masuk ke air karena rugi ke lingkungan diabaikan. Hasil suhu keluar air sekitar enam puluh derajat Celsius masih berada di bawah suhu keluar minyak. Namun, pemeriksaan suhu ini belum cukup untuk menentukan luas; kita masih perlu tahanan dan beda suhu sepanjang alat.\n\n$$\nC_h=0.80(2200)=1760\\ \\mathrm{W/K},\\quad C_c=0.60(4180)=2508\\ \\mathrm{W/K}\n$$\n\n$$\nq=1760(120-70)=88\\,000\\ \\mathrm W,\\qquad T_{c,o}=25+\\frac{88\\,000}{2508}=60.0877^\\circ\\mathrm C\n$$",
        "formulaSources": [
          {
            "label": "Mock-up UP3 Perpan awal · ES07",
            "url": "https://perpan.pages.dev/mock-up3",
            "note": "Data dan model latihan awal; langkah: Mulai dari neraca energi, bukan dari luas"
          },
          {
            "label": "Bergman, Lavine, Incropera & DeWitt, Fundamentals of Heat and Mass Transfer, 7e",
            "url": "https://drive.google.com/file/d/10-OLP5SNf4Lv32YZLL8rs3QK_CDYubKX/view",
            "note": "Rujukan yang mock-up awal cantumkan: bagian 11.2 sampai 11.3 dan 11.5; 708 sampai 718, 730 sampai 739."
          }
        ]
      },
      {
        "id": "up3-es07-s2",
        "title": "Jumlahkan tahanan pada basis luas yang sama",
        "content": "Kalor melewati konveksi sisi minyak, kerak sisi minyak, pelat, kerak sisi air, lalu konveksi sisi air. Kelima tahanan itu tersusun seri. Karena luas acuan kedua sisi sama, kita dapat menjumlahkan tahanan per satuan luas secara langsung. Jangan menggunakan rumus ini untuk pipa berdinding tebal tanpa menyesuaikan basis luas. Dengan kerak, koefisien menyeluruh lebih rendah daripada saat bersih. Tahanan konveksi sisi minyak menjadi komponen terbesar, tetapi tahanan kerak tetap cukup besar untuk mengubah kebutuhan luas. Kita menghitung kondisi bersih dengan menghapus dua tahanan kerak saja.\n\n$$\n\\frac1U=\\frac1{500}+0.00020+\\frac{0.001}{16}+0.00010+\\frac1{1600}=0.0029875\\ \\mathrm{m^2K/W}\n$$\n\n$$\nU=334.728\\ \\mathrm{W/(m^2K)},\\qquad U_{bersih}=372.093\\ \\mathrm{W/(m^2K)}\n$$",
        "formulaSources": [
          {
            "label": "Mock-up UP3 Perpan awal · ES07",
            "url": "https://perpan.pages.dev/mock-up3",
            "note": "Data dan model latihan awal; langkah: Jumlahkan tahanan pada basis luas yang sama"
          },
          {
            "label": "Bergman, Lavine, Incropera & DeWitt, Fundamentals of Heat and Mass Transfer, 7e",
            "url": "https://drive.google.com/file/d/10-OLP5SNf4Lv32YZLL8rs3QK_CDYubKX/view",
            "note": "Rujukan yang mock-up awal cantumkan: bagian 11.2 sampai 11.3 dan 11.5; 708 sampai 718, 730 sampai 739."
          }
        ],
        "hint": "Tentukan lebih dulu apakah bentuk benda dan keadaan aliran memenuhi syarat hubungan yang akan kamu pakai.",
        "rationale": {
          "whyThisMethod": "Data dan keadaan fisik soal menetapkan pilihan hubungan ini. Setelah model sesuai, kita dapat memasukkan angka tanpa mencampur panjang acuan atau satuan.",
          "commonPitfall": "Memakai korelasi hanya karena rumusnya dikenal, tanpa memeriksa bentuk benda, suhu acuan, atau rentang aliran."
        }
      },
      {
        "id": "up3-es07-s3",
        "title": "Pasangkan suhu pada ujung yang benar",
        "content": "Untuk aliran berlawanan arah, minyak masuk bersebelahan dengan air keluar. Di ujung satunya, minyak keluar bersebelahan dengan air masuk. Kedua beda suhu harus positif agar arah kalor sesuai asumsi. Hasilnya sekitar enam puluh dan empat puluh lima kelvin. Rata-rata logaritmik berada di antara kedua nilai ini, yang menjadi pemeriksaan cepat terhadap salah tanda atau salah memasangkan suhu. Kita tidak memakai selisih kedua suhu masuk sebagai beda suhu rata-rata, karena selisih itu tidak mewakili sepanjang permukaan. Faktor koreksi satu sesuai susunan ideal yang ditetapkan.\n\n$$\n\\Delta T_1=120-60.0877=59.9123\\ \\mathrm K,\\quad\\Delta T_2=70-25=45\\ \\mathrm K\n$$\n\n$$\n\\Delta T_{lm}=\\frac{59.9123-45}{\\ln(59.9123/45)}=52.1009\\ \\mathrm K\n$$",
        "formulaSources": [
          {
            "label": "Mock-up UP3 Perpan awal · ES07",
            "url": "https://perpan.pages.dev/mock-up3",
            "note": "Data dan model latihan awal; langkah: Pasangkan suhu pada ujung yang benar"
          },
          {
            "label": "Bergman, Lavine, Incropera & DeWitt, Fundamentals of Heat and Mass Transfer, 7e",
            "url": "https://drive.google.com/file/d/10-OLP5SNf4Lv32YZLL8rs3QK_CDYubKX/view",
            "note": "Rujukan yang mock-up awal cantumkan: bagian 11.2 sampai 11.3 dan 11.5; 708 sampai 718, 730 sampai 739."
          }
        ]
      },
      {
        "id": "up3-es07-s4",
        "title": "Hitung luas dan tambahan akibat kerak",
        "content": "Setelah laju kalor, koefisien, dan LMTD diketahui, luas mengikuti langsung dari persamaan perpindahan panas. Perhitungan dengan kerak memberi sekitar lima meter persegi. Untuk membandingkan kondisi bersih, kita mempertahankan target suhu dan laju aliran, sehingga laju kalor serta LMTD tetap sama. Yang berubah hanya koefisien menyeluruh. Tambahan luas sekitar sebelas persen menutup tambahan tahanan yang diberikan dalam soal. Persentase ini tidak berlaku bagi semua alat; nilainya bergantung pada tahanan awal dan kerak. Luas hasil juga belum memasukkan cadangan desain lain atau batas penurunan tekanan.\n\n$$\nA=\\frac{88\\,000}{334.728(52.1009)}=5.04597\\ \\mathrm{m^2},\\quad A_{bersih}=4.53927\\ \\mathrm{m^2}\n$$\n\n$$\n\\frac{A-A_{bersih}}{A_{bersih}}\\times100\\%=11.16\\%\n$$",
        "formulaSources": [
          {
            "label": "Mock-up UP3 Perpan awal · ES07",
            "url": "https://perpan.pages.dev/mock-up3",
            "note": "Data dan model latihan awal; langkah: Hitung luas dan tambahan akibat kerak"
          },
          {
            "label": "Bergman, Lavine, Incropera & DeWitt, Fundamentals of Heat and Mass Transfer, 7e",
            "url": "https://drive.google.com/file/d/10-OLP5SNf4Lv32YZLL8rs3QK_CDYubKX/view",
            "note": "Rujukan yang mock-up awal cantumkan: bagian 11.2 sampai 11.3 dan 11.5; 708 sampai 718, 730 sampai 739."
          }
        ]
      },
      {
        "id": "up3-es07-s5",
        "title": "Bandingkan susunan searah",
        "content": "Pada susunan searah, kedua fluida masuk di ujung yang sama. Beda suhu masuk menjadi sembilan puluh lima kelvin, sedangkan beda suhu keluar hanya sekitar sembilan koma sembilan kelvin. Karena beda suhu keluar tetap positif, target masih mungkin secara termal. Akan tetapi, beda suhu rata-ratanya lebih rendah daripada pada susunan berlawanan arah. Karena itu, dengan koefisien dan beban kalor sama, luas perlu meningkat sekitar tiga puluh delapan persen. Kita tidak boleh mempertahankan LMTD lama setelah arah aliran berubah. Pada desain nyata, pilihan susunan juga perlu menimbang ruang, kemudahan pembersihan, dan penurunan tekanan.\n\n$$\n\\Delta T_{lm,\\parallel}=\\frac{95-9.91228}{\\ln(95/9.91228)}=37.6477\\ \\mathrm K\n$$\n\n$$\nA_{\\parallel}=\\frac{88\\,000}{334.728(37.6477)}=6.98316\\ \\mathrm{m^2}=1.38391A_{counter}\n$$\n\n**Periksa hasil:**\n\n- Kalor kedua sisi sama: $C_h\\Delta T_h=C_c\\Delta T_c=88\\,\\mathrm{kW}$.\n- $45<\\Delta T_{lm}<59{,}9123\\,\\mathrm K$.\n- $U_{kotor}<U_{bersih}$, sehingga luas untuk target yang sama bertambah.\n- Efektivitas $q/[C_{min}(T_{h,i}-T_{c,i})]=0{,}5263<1$.",
        "formulaSources": [
          {
            "label": "Mock-up UP3 Perpan awal · ES07",
            "url": "https://perpan.pages.dev/mock-up3",
            "note": "Data dan model latihan awal; langkah: Bandingkan susunan searah"
          },
          {
            "label": "Bergman, Lavine, Incropera & DeWitt, Fundamentals of Heat and Mass Transfer, 7e",
            "url": "https://drive.google.com/file/d/10-OLP5SNf4Lv32YZLL8rs3QK_CDYubKX/view",
            "note": "Rujukan yang mock-up awal cantumkan: bagian 11.2 sampai 11.3 dan 11.5; 708 sampai 718, 730 sampai 739."
          }
        ]
      }
    ],
    "finalAnswer": "$$\n\\boxed{\\begin{aligned}q&=88.00\\ \\mathrm{kW}\\\\T_{c,o}&=60.09^\\circ\\mathrm C\\\\A_{counter}&=5.046\\ \\mathrm{m^2}\\\\A_{\\parallel}&=6.983\\ \\mathrm{m^2}\\end{aligned}}\n$$",
    "takeaway": "Periksa pilihan model, satuan, arah kalor, dan batas hasil sebelum mengambil simpulan."
  },
  {
    "id": "up3-es08",
    "kind": "problem",
    "slug": "up3-es08",
    "title": "Menilai alat yang sudah ada dengan NTU",
    "source": "Mock-up UP3 · Esai 8",
    "sourceDetails": {
      "url": "https://perpan.pages.dev/mock-up3",
      "file": "Mock UP3 Perpan · es08",
      "pages": [],
      "original": "Sebuah penukar kalor berlawanan arah memiliki luas $A=3{,}00\\,\\mathrm{m^2}$ dan koefisien menyeluruh $U=480\\,\\mathrm{W/(m^2K)}$. Air panas masuk pada $90^\\circ\\mathrm C$ dengan laju $0{,}70\\,\\mathrm{kg/s}$ dan $c_{p,h}=4180\\,\\mathrm{J/(kg\\,K)}$. Minyak dingin masuk pada $25^\\circ\\mathrm C$ dengan laju $1{,}10\\,\\mathrm{kg/s}$ dan $c_{p,c}=2100\\,\\mathrm{J/(kg\\,K)}$. Kedua suhu keluar belum diketahui. Anggap tunak, tidak ada perubahan fase, rugi kalor nol, dan sifat tetap. Untuk evaluasi pembesaran alat, anggap $U$ tidak berubah.\n\n### Data soal\n\n- $A$ = 3 m². Data latihan yang diberikan.\n- $U$ = 480 W/(m² K). Data latihan yang diberikan.\n- $\\dot m_h$ = 0,7 kg/s. Data latihan yang diberikan.\n- $c_{p,h}$ = 4.180 J/(kg K). Data latihan yang diberikan.\n- $T_{h,i}$ = 90 °C. Data latihan yang diberikan.\n- $\\dot m_c$ = 1,1 kg/s. Data latihan yang diberikan.\n- $c_{p,c}$ = 2.100 J/(kg K). Data latihan yang diberikan.\n- $T_{c,i}$ = 25 °C. Data latihan yang diberikan.\n- $T_{c,o,target}$ = 60 °C. Target pada bagian d.\n\n### Yang perlu dikerjakan\n\n**a.** Tentukan $C_{min}$, $C_{max}$, $C_r$, dan NTU. Jelaskan mengapa metode ini sesuai dengan data yang tersedia. (20 poin)\n\n**b.** Hitung efektivitas, laju kalor, dan kedua suhu keluar untuk susunan berlawanan arah. (35 poin)\n\n**c.** Dengan luas dan $U$ sama, hitung laju kalor jika alirannya searah. Bandingkan dengan hasil sebelumnya. (20 poin)\n\n**d.** Minyak diminta keluar pada $60^\\circ\\mathrm C$ dalam susunan berlawanan arah. Tentukan luas baru, lalu periksa suhu keluar air panas dan kemungkinan target secara termal. (25 poin)",
      "originalLanguage": "id"
    },
    "sourceNotes": [
      "Soal latihan orisinal dari mock-up UP3 Perpan, bukan naskah atau prediksi resmi ujian.",
      "Nilai dan pasangan paket mengikuti sumber awal; pembahasan menambah susunan analisis teknik dan cek model."
    ],
    "analysisFormat": "thermal-fluid",
    "known": "Luas alat dan keadaan masuk diketahui, tetapi kedua suhu keluar belum diketahui. Kita menilai kinerja alat lalu mencari luas untuk target minyak yang lebih hangat.",
    "assumptions": [
      "Neraca tunak, tanpa perubahan fase atau kalor yang hilang ke lingkungan.",
      "Kapasitas panas aliran dan koefisien menyeluruh tetap.",
      "Pilih hubungan efektivitas sesuai arah aliran.",
      "Saat luas bertambah, pertahankan koefisien sesuai soal dan cek kedua beda suhu ujung."
    ],
    "difficulty": "lanjut",
    "estimatedMinutes": 30,
    "tags": [
      "Penukar kalor",
      "Mock-up UP3"
    ],
    "statement": "Sebuah penukar kalor berlawanan arah memiliki luas $A=3{,}00\\,\\mathrm{m^2}$ dan koefisien menyeluruh $U=480\\,\\mathrm{W/(m^2K)}$. Air panas masuk pada $90^\\circ\\mathrm C$ dengan laju $0{,}70\\,\\mathrm{kg/s}$ dan $c_{p,h}=4180\\,\\mathrm{J/(kg\\,K)}$. Minyak dingin masuk pada $25^\\circ\\mathrm C$ dengan laju $1{,}10\\,\\mathrm{kg/s}$ dan $c_{p,c}=2100\\,\\mathrm{J/(kg\\,K)}$. Kedua suhu keluar belum diketahui. Anggap tunak, tidak ada perubahan fase, rugi kalor nol, dan sifat tetap. Untuk evaluasi pembesaran alat, anggap $U$ tidak berubah.",
    "given": [
      "$A$ = 3 m². Data latihan yang diberikan.",
      "$U$ = 480 W/(m² K). Data latihan yang diberikan.",
      "$\\dot m_h$ = 0,7 kg/s. Data latihan yang diberikan.",
      "$c_{p,h}$ = 4.180 J/(kg K). Data latihan yang diberikan.",
      "$T_{h,i}$ = 90 °C. Data latihan yang diberikan.",
      "$\\dot m_c$ = 1,1 kg/s. Data latihan yang diberikan.",
      "$c_{p,c}$ = 2.100 J/(kg K). Data latihan yang diberikan.",
      "$T_{c,i}$ = 25 °C. Data latihan yang diberikan.",
      "$T_{c,o,target}$ = 60 °C. Target pada bagian d."
    ],
    "asked": "**a.** Tentukan $C_{min}$, $C_{max}$, $C_r$, dan NTU. Jelaskan mengapa metode ini sesuai dengan data yang tersedia.\n\n**b.** Hitung efektivitas, laju kalor, dan kedua suhu keluar untuk susunan berlawanan arah.\n\n**c.** Dengan luas dan $U$ sama, hitung laju kalor jika alirannya searah. Bandingkan dengan hasil sebelumnya.\n\n**d.** Minyak diminta keluar pada $60^\\circ\\mathrm C$ dalam susunan berlawanan arah. Tentukan luas baru, lalu periksa suhu keluar air panas dan kemungkinan target secara termal.",
    "simulation": {
      "id": "up3-es08-schematic",
      "type": "heat-transfer-diagram",
      "title": "Skema sistem",
      "caption": "Skema mengikuti kondisi soal. Label dan arah kalor mendukung analisis; gambar tidak menyatakan skala panjang.",
      "params": [],
      "playback": false,
      "data": {
        "model": "exchanger",
        "variant": "counterflow",
        "Thi": 90,
        "Tho": 69.4836,
        "Tci": 25,
        "Tco": 50.9875
      }
    },
    "steps": [
      {
        "id": "up3-es08-s1",
        "title": "Ubah data aliran menjadi kapasitas panas",
        "content": "Kedua suhu keluar belum diketahui, sehingga kita belum dapat menghitung LMTD langsung. Namun, luas dan koefisien sudah tersedia. Metode efektivitas-NTU menghubungkan data tersebut dengan kemampuan alat tanpa menebak suhu keluar lebih dulu. Hitung kapasitas panas setiap aliran sebagai hasil kali laju massa dan kalor jenis. Minyak menjadi aliran dengan kapasitas minimum, meskipun laju massanya lebih besar daripada air. Karena perubahan suhu berbanding terbalik dengan kapasitas untuk kalor yang sama, minyak akan mengalami perubahan suhu lebih besar. Rasio kapasitas tetap harus berada antara nol dan satu.\n\n$$\nC_h=0.70(4180)=2926\\ \\mathrm{W/K},\\quad C_c=1.10(2100)=2310\\ \\mathrm{W/K}\n$$\n\n$$\nC_{min}=2310,\\quad C_{max}=2926\\ \\mathrm{W/K},\\quad C_r=0.789474,\\quad NTU=\\frac{480(3)}{2310}=0.623377\n$$",
        "formulaSources": [
          {
            "label": "Mock-up UP3 Perpan awal · ES08",
            "url": "https://perpan.pages.dev/mock-up3",
            "note": "Data dan model latihan awal; langkah: Ubah data aliran menjadi kapasitas panas"
          },
          {
            "label": "Bergman, Lavine, Incropera & DeWitt, Fundamentals of Heat and Mass Transfer, 7e",
            "url": "https://drive.google.com/file/d/10-OLP5SNf4Lv32YZLL8rs3QK_CDYubKX/view",
            "note": "Rujukan yang mock-up awal cantumkan: bagian 11.4 sampai 11.5, Tabel 11.3 sampai 11.4; 722 sampai 739."
          }
        ]
      },
      {
        "id": "up3-es08-s2",
        "title": "Cari efektivitas yang sesuai susunan",
        "content": "Kita memilih persamaan untuk aliran berlawanan arah dengan rasio kapasitas yang tidak sama dengan satu. Susunan aliran harus masuk ke perhitungan karena luas dan kapasitas yang sama dapat menghasilkan efektivitas berbeda. Efektivitas sekitar empat puluh persen berarti alat memindahkan sekitar empat puluh persen dari batas kalor yang ditetapkan oleh dua suhu masuk. Nilai ini bukan efisiensi energi dalam arti ada enam puluh persen kalor yang hilang ke lingkungan. Dalam model ini, tidak ada rugi ke lingkungan; sebagian potensi perpindahan belum tercapai karena luas dan koefisiennya terbatas.\n\n$$\n\\varepsilon=\\frac{1-e^{-NTU(1-C_r)}}{1-C_re^{-NTU(1-C_r)}}=0.399807\n$$\n\n$$\nq_{max}=2310(90-25)=150\\,150\\ \\mathrm W,\\quad q=\\varepsilon q_{max}=60\\,031.06\\ \\mathrm W\n$$",
        "formulaSources": [
          {
            "label": "Mock-up UP3 Perpan awal · ES08",
            "url": "https://perpan.pages.dev/mock-up3",
            "note": "Data dan model latihan awal; langkah: Cari efektivitas yang sesuai susunan"
          },
          {
            "label": "Bergman, Lavine, Incropera & DeWitt, Fundamentals of Heat and Mass Transfer, 7e",
            "url": "https://drive.google.com/file/d/10-OLP5SNf4Lv32YZLL8rs3QK_CDYubKX/view",
            "note": "Rujukan yang mock-up awal cantumkan: bagian 11.4 sampai 11.5, Tabel 11.3 sampai 11.4; 722 sampai 739."
          }
        ],
        "hint": "Tentukan lebih dulu apakah bentuk benda dan keadaan aliran memenuhi syarat hubungan yang akan kamu pakai.",
        "rationale": {
          "whyThisMethod": "Data dan keadaan fisik soal menetapkan pilihan hubungan ini. Setelah model sesuai, kita dapat memasukkan angka tanpa mencampur panjang acuan atau satuan.",
          "commonPitfall": "Memakai korelasi hanya karena rumusnya dikenal, tanpa memeriksa bentuk benda, suhu acuan, atau rentang aliran."
        }
      },
      {
        "id": "up3-es08-s3",
        "title": "Kembalikan laju kalor menjadi suhu keluar",
        "content": "Gunakan neraca energi pada masing-masing fluida. Air panas kehilangan suhu sebesar kalor dibagi kapasitas panasnya, sedangkan minyak memperoleh kenaikan suhu dengan cara yang sama. Hasil suhu keluar memenuhi neraca pada kedua sisi. Minyak naik hampir dua puluh enam kelvin, lebih besar daripada penurunan suhu air sekitar dua puluh koma lima kelvin, sesuai kapasitas minimumnya. Kita juga memeriksa pasangan suhu pada dua ujung fisik: air masuk harus lebih panas daripada minyak keluar, dan air keluar harus lebih panas daripada minyak masuk. Keduanya terpenuhi, sehingga arah kalor konsisten sepanjang alat.\n\n$$\nT_{h,o}=90-\\frac{60\\,031.06}{2926}=69.4836^\\circ\\mathrm C\n$$\n\n$$\nT_{c,o}=25+\\frac{60\\,031.06}{2310}=50.9875^\\circ\\mathrm C\n$$",
        "formulaSources": [
          {
            "label": "Mock-up UP3 Perpan awal · ES08",
            "url": "https://perpan.pages.dev/mock-up3",
            "note": "Data dan model latihan awal; langkah: Kembalikan laju kalor menjadi suhu keluar"
          },
          {
            "label": "Bergman, Lavine, Incropera & DeWitt, Fundamentals of Heat and Mass Transfer, 7e",
            "url": "https://drive.google.com/file/d/10-OLP5SNf4Lv32YZLL8rs3QK_CDYubKX/view",
            "note": "Rujukan yang mock-up awal cantumkan: bagian 11.4 sampai 11.5, Tabel 11.3 sampai 11.4; 722 sampai 739."
          }
        ]
      },
      {
        "id": "up3-es08-s4",
        "title": "Bandingkan susunan searah pada alat yang sama",
        "content": "Perubahan arah aliran tidak mengubah luas, koefisien, kapasitas, atau NTU dalam perbandingan ini. Namun, hubungan efektivitasnya berubah. Pada aliran searah, selisih suhu cepat mengecil karena kedua fluida bergerak bersama dari ujung masuk. Perhitungan memberi laju kalor lebih kecil daripada susunan berlawanan arah, sekitar lima puluh enam koma empat kilowatt. Suhu keluar minyak turun menjadi sekitar empat puluh sembilan koma empat derajat Celsius. Selisih kinerja tidak boleh dihitung dengan mengganti satu suhu saja pada hasil sebelumnya; seluruh neraca perlu mengikuti laju kalor baru.\n\n$$\n\\varepsilon_{\\parallel}=\\frac{1-e^{-NTU(1+C_r)}}{1+C_r}=0.375671\n$$\n\n$$\nq_{\\parallel}=56\\,407.05\\ \\mathrm W,\\quad T_{c,o,\\parallel}=49.4186^\\circ\\mathrm C,\\quad T_{h,o,\\parallel}=70.7221^\\circ\\mathrm C\n$$",
        "formulaSources": [
          {
            "label": "Mock-up UP3 Perpan awal · ES08",
            "url": "https://perpan.pages.dev/mock-up3",
            "note": "Data dan model latihan awal; langkah: Bandingkan susunan searah pada alat yang sama"
          },
          {
            "label": "Bergman, Lavine, Incropera & DeWitt, Fundamentals of Heat and Mass Transfer, 7e",
            "url": "https://drive.google.com/file/d/10-OLP5SNf4Lv32YZLL8rs3QK_CDYubKX/view",
            "note": "Rujukan yang mock-up awal cantumkan: bagian 11.4 sampai 11.5, Tabel 11.3 sampai 11.4; 722 sampai 739."
          }
        ]
      },
      {
        "id": "up3-es08-s5",
        "title": "Cari luas untuk target minyak dan uji batas fisik",
        "content": "Target suhu minyak menetapkan laju kalor baru terlebih dahulu. Kita membaginya dengan batas kalor yang sama untuk memperoleh efektivitas yang dibutuhkan. Nilai target masih di bawah satu, tetapi syarat itu tetap perlu disertai pemeriksaan suhu ujung. Dengan membalik persamaan counterflow, NTU yang dibutuhkan sekitar satu koma nol empat, lalu luas sekitar lima meter persegi. Suhu air keluar menjadi sekitar enam puluh dua koma empat derajat Celsius, sehingga kedua beda suhu ujung masih positif. Luas ini berlaku bila koefisien tetap seperti asumsi; perubahan aliran atau geometri pada desain nyata dapat mengubah koefisien tersebut.\n\n$$\nq_t=2310(60-25)=80\\,850\\ \\mathrm W,\\quad\\varepsilon_t=\\frac{80\\,850}{150\\,150}=0.538462\n$$\n\n$$\nNTU_t=\\frac{\\ln[(1-\\varepsilon_tC_r)/(1-\\varepsilon_t)]}{1-C_r}=1.043236,\\quad A_t=\\frac{NTU_tC_{min}}U=5.02057\\ \\mathrm{m^2},\\quad T_{h,o,t}=62.3684^\\circ\\mathrm C\n$$\n\n**Periksa hasil:**\n\n- $0<C_r<1$ dan $0<\\varepsilon<1$.\n- $C_h(T_{h,i}-T_{h,o})=C_c(T_{c,o}-T_{c,i})$.\n- Beda suhu ujung awal adalah $39{,}0125$ dan $44{,}4836\\,\\mathrm K$, keduanya positif.\n- Target memberi beda suhu ujung $30$ dan $37{,}3684\\,\\mathrm K$; model tidak memerlukan kalor mengalir dari dingin ke panas.",
        "formulaSources": [
          {
            "label": "Mock-up UP3 Perpan awal · ES08",
            "url": "https://perpan.pages.dev/mock-up3",
            "note": "Data dan model latihan awal; langkah: Cari luas untuk target minyak dan uji batas fisik"
          },
          {
            "label": "Bergman, Lavine, Incropera & DeWitt, Fundamentals of Heat and Mass Transfer, 7e",
            "url": "https://drive.google.com/file/d/10-OLP5SNf4Lv32YZLL8rs3QK_CDYubKX/view",
            "note": "Rujukan yang mock-up awal cantumkan: bagian 11.4 sampai 11.5, Tabel 11.3 sampai 11.4; 722 sampai 739."
          }
        ]
      }
    ],
    "finalAnswer": "$$\n\\boxed{\\begin{aligned}\\varepsilon&=0.3998\\\\q&=60.03\\ \\mathrm{kW}\\\\T_{h,o}&=69.48^\\circ\\mathrm C\\\\T_{c,o}&=50.99^\\circ\\mathrm C\\\\A_{60^\\circ C}&=5.021\\ \\mathrm{m^2}\\end{aligned}}\n$$",
    "takeaway": "Periksa pilihan model, satuan, arah kalor, dan batas hasil sebelum mengambil simpulan."
  }
];

export const up3MockExams: MockExam[] = [
  {
    "id": "up3-mc",
    "title": "UP-3 · Pilihan ganda",
    "term": "UP-3",
    "aliases": [
      "UP3",
      "UP 3"
    ],
    "revision": 1,
    "durationMinutes": 60,
    "description": "40 soal dari empat topik. Seluruh soal berasal dari mock-up Perpan yang sudah ada.",
    "instructions": [
      "Siapkan kertas dan kalkulator. Lembar rumus tetap bisa kamu buka.",
      "Waktu latihan 60 menit. Waktu ini mengikuti mock-up awal, bukan klaim durasi resmi UP-3.",
      "Pilih mode mengerjakan untuk latihan berwaktu, atau langsung baca pembahasan tanpa menjawab. Pada mode mengerjakan, pembahasan terbuka setelah sesi selesai.",
      "Pilih satu jawaban per soal. Setiap jawaban benar bernilai satu poin."
    ],
    "formulaSheet": up3FormulaSheet,
    "sources": [
      {
        "label": "UP1 esai 2025/2026",
        "url": "https://drive.google.com/file/d/1uoZEBtg_B7RgQiviyGVS5TVTiTfHPuWY/view",
        "note": "Arsip pembanding bentuk soal yang mock-up awal gunakan; soal mock-up tetap soal latihan orisinal."
      },
      {
        "label": "UP2 esai 2025/2026",
        "url": "https://drive.google.com/file/d/1NVVHbIPGmC-ce8lTFpwtAiYSrHFSnPrg/view",
        "note": "Arsip pembanding bentuk soal yang mock-up awal gunakan; soal mock-up tetap soal latihan orisinal."
      },
      {
        "label": "UP3 esai 2025/2026",
        "url": "https://drive.google.com/file/d/1_Ir3C7bPrQ2nGNaD8e7hCLwhkxuxiXUf/view",
        "note": "Arsip pembanding bentuk soal yang mock-up awal gunakan; soal mock-up tetap soal latihan orisinal."
      },
      {
        "label": "UP2 pilihan ganda 2025/2026",
        "url": "https://drive.google.com/file/d/1tqpVGhG5L6UPTM0_nZYwpb4-dt8cMTYr/view",
        "note": "Arsip pembanding bentuk soal yang mock-up awal gunakan; soal mock-up tetap soal latihan orisinal."
      },
      {
        "label": "MC3 tahun 2022, acuan bentuk soal",
        "url": "https://drive.google.com/file/d/1bpVSu-BigoF8FZwSFrhaPFwjpZABQPT0/view",
        "note": "Arsip pembanding bentuk soal yang mock-up awal gunakan; soal mock-up tetap soal latihan orisinal."
      }
    ],
    "questions": [
      {
        "kind": "choice",
        "id": "up3-mc01",
        "title": "Sumber gerak fluida",
        "topic": "Konveksi bebas",
        "difficulty": "menengah",
        "points": 1,
        "prompt": "Pelat panas berada dalam udara tanpa kipas. Apa yang menimbulkan aliran konveksi bebas di dekat pelat?",
        "options": [
          {
            "id": "a",
            "label": "Gaya apung akibat beda massa jenis dalam medan gravitasi.",
            "feedback": "Betul. Beda massa jenis dan gravitasi menimbulkan gaya apung."
          },
          {
            "id": "b",
            "label": "Gaya gesek dinding yang mendorong udara tanpa beda massa jenis.",
            "feedback": "Gesekan dinding menahan gerak; gesekan tidak memulai aliran ini.",
            "misconceptionTag": "up3-mc01-b"
          },
          {
            "id": "c",
            "label": "Radiasi yang selalu memaksa udara bergerak sejajar pelat.",
            "feedback": "Radiasi dapat membawa kalor tanpa menjadi sumber gerak aliran apung.",
            "misconceptionTag": "up3-mc01-c"
          },
          {
            "id": "d",
            "label": "Tekanan dinamis dari kecepatan aliran masuk yang ditetapkan.",
            "feedback": "Kecepatan masuk yang ditetapkan menunjukkan konveksi paksa.",
            "misconceptionTag": "up3-mc01-d"
          }
        ],
        "correctOptionId": "a",
        "hint": "Periksa keadaan fisik, definisi besaran, dan rentang rumus yang soal berikan.",
        "explanation": "Pemanasan umumnya menurunkan massa jenis udara dekat pelat. Dalam medan gravitasi, beda massa jenis menimbulkan gaya apung sehingga udara panas naik.\n\nGesekan menahan gerak; gesekan tidak menjadi sumber aliran ini. Kecepatan masuk yang ditetapkan merupakan ciri konveksi paksa. Radiasi dapat menambah pelepasan kalor, tetapi bukan syarat munculnya konveksi bebas.",
        "sources": [
          {
            "label": "Mock-up UP3 Perpan awal · MC01",
            "url": "https://perpan.pages.dev/mock-up3",
            "note": "Data dan model latihan awal. Tutor memperluas analisis dan alasan tiap opsi; pembahasan ini bukan kunci ujian resmi."
          },
          {
            "label": "Fundamentals of Heat and Mass Transfer, 7e",
            "url": "https://drive.google.com/file/d/10-OLP5SNf4Lv32YZLL8rs3QK_CDYubKX/view",
            "note": "Rujukan yang mock-up awal cantumkan: bagian 9.1 dan 9.2; 594 sampai 599 (halaman cetak)."
          }
        ]
      },
      {
        "kind": "choice",
        "id": "up3-mc02",
        "title": "Suhu untuk sifat udara",
        "topic": "Konveksi bebas",
        "difficulty": "menengah",
        "points": 1,
        "prompt": "Pelat bersuhu $60\\,^{\\circ}\\mathrm C$ berada dalam udara $20\\,^{\\circ}\\mathrm C$. Dengan model gas ideal, berapa $\\beta=1/T_f$ yang dipakai dalam korelasi konveksi bebas?",
        "options": [
          {
            "id": "a",
            "label": "$0{,}0250\\,\\mathrm{K^{-1}}$",
            "feedback": "Nilai $0{,}0250=1/40$ memakai suhu film dalam Celsius. Hubungan gas ideal $\\beta=1/T_f$ memerlukan $313{,}15\\,\\mathrm K$.",
            "misconceptionTag": "up3-mc02-a"
          },
          {
            "id": "b",
            "label": "$3{,}19\\times10^{-3}\\,\\mathrm{K^{-1}}$",
            "feedback": "Suhu film $40\\,^{\\circ}\\mathrm C$ sama dengan $313{,}15\\,\\mathrm K$. Kebalikannya memberi $3{,}19\\times10^{-3}\\,\\mathrm{K^{-1}}$."
          },
          {
            "id": "c",
            "label": "$0{,}0500\\,\\mathrm{K^{-1}}$",
            "feedback": "Nilai $0{,}0500=1/20$ memakai suhu udara, bukan suhu film, dan belum mengubah Celsius menjadi kelvin.",
            "misconceptionTag": "up3-mc02-c"
          },
          {
            "id": "d",
            "label": "$1{,}67\\times10^{-2}\\,\\mathrm{K^{-1}}$",
            "feedback": "Nilai ini mendekati $1/60$. Suhu permukaan bukan suhu film, dan kebalikan suhu Celsius tidak cocok dengan model gas ideal.",
            "misconceptionTag": "up3-mc02-d"
          }
        ],
        "correctOptionId": "b",
        "hint": "Periksa keadaan fisik, definisi besaran, dan rentang rumus yang soal berikan.",
        "explanation": "**Model.** Sifat udara memakai suhu film, yaitu rata-rata suhu permukaan dan udara jauh. Untuk gas ideal, koefisien muai memakai suhu mutlak.\n\n$$\nT_f=\\frac{60+20}{2}=40\\,^{\\circ}\\mathrm C=313{,}15\\,\\mathrm K,\n\\qquad \\beta=\\frac{1}{313{,}15}=3{,}19\\times10^{-3}\\,\\mathrm{K^{-1}}.\n$$\n\n**Cek.** Kebalikan suhu memiliki satuan $\\mathrm{K^{-1}}$. Beda suhu dapat memakai kelvin atau Celsius, tetapi nilai suhu pada penyebut $1/T_f$ harus memakai kelvin. Memakai $1/40$, $1/20$, atau $1/60$ akan bergantung pada titik nol skala Celsius.",
        "sources": [
          {
            "label": "Mock-up UP3 Perpan awal · MC02",
            "url": "https://perpan.pages.dev/mock-up3",
            "note": "Data dan model latihan awal. Tutor memperluas analisis dan alasan tiap opsi; pembahasan ini bukan kunci ujian resmi."
          },
          {
            "label": "Fundamentals of Heat and Mass Transfer, 7e",
            "url": "https://drive.google.com/file/d/10-OLP5SNf4Lv32YZLL8rs3QK_CDYubKX/view",
            "note": "Rujukan yang mock-up awal cantumkan: bagian 9.2 dan 9.6, Pers. 9.25; 597 sampai 599; 605 (halaman cetak)."
          }
        ]
      },
      {
        "kind": "choice",
        "id": "up3-mc03",
        "title": "Rayleigh dan Grashof",
        "topic": "Konveksi bebas",
        "difficulty": "menengah",
        "points": 1,
        "prompt": "Untuk satu pelat, $Gr_L=3{,}0\\times10^8$ dan $Pr=0{,}70$. Berapa $Ra_L$?",
        "options": [
          {
            "id": "a",
            "label": "$4{,}29\\times10^8$",
            "feedback": "Hasil $3{,}0\\times10^8/0{,}70\\approx4{,}29\\times10^8$ membagi Grashof dengan Prandtl. Definisinya memakai perkalian.",
            "misconceptionTag": "up3-mc03-a"
          },
          {
            "id": "b",
            "label": "$3{,}70\\times10^8$",
            "feedback": "Rayleigh bukan jumlah Grashof dan Prandtl. Menambah $0{,}70$ pada $3{,}0\\times10^8$ juga tidak menghasilkan $3{,}70\\times10^8$.",
            "misconceptionTag": "up3-mc03-b"
          },
          {
            "id": "c",
            "label": "$2{,}10\\times10^8$",
            "feedback": "$Ra_L=Gr_LPr=(3{,}0\\times10^8)(0{,}70)=2{,}10\\times10^8$. Karena $Pr<1$, hasilnya lebih kecil dari Grashof."
          },
          {
            "id": "d",
            "label": "$2{,}10\\times10^9$",
            "feedback": "Nilai ini sepuluh kali terlalu besar. Faktor $0{,}70$ mengurangi $3{,}0\\times10^8$; faktor itu tidak menaikkan pangkat menjadi $10^9$.",
            "misconceptionTag": "up3-mc03-d"
          }
        ],
        "correctOptionId": "c",
        "hint": "Periksa keadaan fisik, definisi besaran, dan rentang rumus yang soal berikan.",
        "explanation": "**Hubungkan definisinya.** Dengan $Pr=\\nu/\\alpha$,\n\n$$\nGr_LPr=\\frac{g\\beta\\Delta T L^3}{\\nu^2}\\frac{\\nu}{\\alpha}\n=\\frac{g\\beta\\Delta T L^3}{\\nu\\alpha}=Ra_L.\n$$\n\nMaka $Ra_L=(3{,}0\\times10^8)(0{,}70)=2{,}10\\times10^8$.\n\n**Cek.** Semua bilangan ini tak berdimensi. Karena $Pr<1$, hasil kali harus lebih kecil daripada $Gr_L$. Nilai ini belum menentukan rezim tanpa mengetahui geometri dan rentang korelasi yang dipakai.",
        "sources": [
          {
            "label": "Mock-up UP3 Perpan awal · MC03",
            "url": "https://perpan.pages.dev/mock-up3",
            "note": "Data dan model latihan awal. Tutor memperluas analisis dan alasan tiap opsi; pembahasan ini bukan kunci ujian resmi."
          },
          {
            "label": "Fundamentals of Heat and Mass Transfer, 7e",
            "url": "https://drive.google.com/file/d/10-OLP5SNf4Lv32YZLL8rs3QK_CDYubKX/view",
            "note": "Rujukan yang mock-up awal cantumkan: bagian 9.5 dan 9.6, Pers. 9.23 dan 9.25; 603 sampai 605 (halaman cetak)."
          }
        ]
      },
      {
        "kind": "choice",
        "id": "up3-mc04",
        "title": "Pengaruh tinggi pelat",
        "topic": "Konveksi bebas",
        "difficulty": "menengah",
        "points": 1,
        "prompt": "Tinggi pelat vertikal berubah dari $L$ menjadi $2L$. Beda suhu, gravitasi, dan sifat fluida tetap. Bagaimana $Ra_L$ berubah?",
        "options": [
          {
            "id": "a",
            "label": "Menjadi 2 kali.",
            "feedback": "Rayleigh bergantung pada tinggi pangkat tiga, bukan tinggi saja.",
            "misconceptionTag": "up3-mc04-a"
          },
          {
            "id": "b",
            "label": "Menjadi 4 kali.",
            "feedback": "Pangkat tinggi adalah tiga, bukan dua.",
            "misconceptionTag": "up3-mc04-b"
          },
          {
            "id": "c",
            "label": "Tetap.",
            "feedback": "Tinggi mengubah perbandingan gaya apung dengan difusi.",
            "misconceptionTag": "up3-mc04-c"
          },
          {
            "id": "d",
            "label": "Menjadi 8 kali.",
            "feedback": "Betul. Tinggi dua kali membuat Rayleigh delapan kali."
          }
        ],
        "correctOptionId": "d",
        "hint": "Periksa keadaan fisik, definisi besaran, dan rentang rumus yang soal berikan.",
        "explanation": "Dari $Ra_L=g\\beta\\Delta T L^3/(\\nu\\alpha)$, tinggi masuk sebagai pangkat tiga. Jadi, $Ra_{2L}/Ra_L=(2L/L)^3=8$.\n\nPerubahan ini dapat membawa bagian atas pelat ke daerah transisi atau turbulen. Kita perlu memeriksa rentang korelasi sebelum memakai hubungan Nusselt yang sama.",
        "sources": [
          {
            "label": "Mock-up UP3 Perpan awal · MC04",
            "url": "https://perpan.pages.dev/mock-up3",
            "note": "Data dan model latihan awal. Tutor memperluas analisis dan alasan tiap opsi; pembahasan ini bukan kunci ujian resmi."
          },
          {
            "label": "Fundamentals of Heat and Mass Transfer, 7e",
            "url": "https://drive.google.com/file/d/10-OLP5SNf4Lv32YZLL8rs3QK_CDYubKX/view",
            "note": "Rujukan yang mock-up awal cantumkan: bagian 9.6, Pers. 9.25; 605 (halaman cetak)."
          }
        ]
      },
      {
        "kind": "choice",
        "id": "up3-mc05",
        "title": "Koefisien rata-rata pelat laminar",
        "topic": "Konveksi bebas",
        "difficulty": "menengah",
        "points": 1,
        "prompt": "Gunakan pendekatan $\\overline{Nu}_L=C Ra_L^{1/4}$. Dua pelat vertikal memiliki beda suhu dan sifat fluida yang sama. Jika tinggi pelat kedua dua kali lebih besar dan keduanya tetap laminar, berapa $\\overline h_2/\\overline h_1$?",
        "options": [
          {
            "id": "a",
            "label": "$2^{-1/4}\\approx0{,}841$",
            "feedback": "Rasio Nusselt $2^{3/4}$ masih harus dibagi rasio tinggi 2. Hasil koefisiennya $2^{-1/4}$."
          },
          {
            "id": "b",
            "label": "$2^{1/4}\\approx1{,}189$",
            "feedback": "Pangkat positif memberi koefisien yang naik. Padahal $L^{3/4}/L=L^{-1/4}$, sehingga koefisien rata-rata turun.",
            "misconceptionTag": "up3-mc05-b"
          },
          {
            "id": "c",
            "label": "$2^{3/4}\\approx1{,}682$",
            "feedback": "$2^{3/4}$ adalah rasio Nusselt. Opsi ini belum membagi dengan kenaikan tinggi dalam $\\overline h=k\\overline{Nu}/L$.",
            "misconceptionTag": "up3-mc05-c"
          },
          {
            "id": "d",
            "label": "$2$",
            "feedback": "Jika lebar tetap, tinggi dua kali menggandakan luas. Luas menentukan laju kalor, bukan langsung menentukan koefisien $\\overline h$.",
            "misconceptionTag": "up3-mc05-d"
          }
        ],
        "correctOptionId": "a",
        "hint": "Periksa keadaan fisik, definisi besaran, dan rentang rumus yang soal berikan.",
        "explanation": "**Pisahkan Nusselt dan koefisien.** Sifat fluida, beda suhu, dan bentuk korelasi tetap. Karena $Ra_L\\propto L^3$,\n\n$$\n\\frac{Ra_2}{Ra_1}=2^3,\n\\qquad\\frac{\\overline{Nu}_2}{\\overline{Nu}_1}=(2^3)^{1/4}=2^{3/4}.\n$$\n\nDefinisi $\\overline h=k\\overline{Nu}_L/L$ masih memuat panjang pada penyebut. Jadi,\n\n$$\n\\frac{\\overline h_2}{\\overline h_1}=\\frac{2^{3/4}}{2}=2^{-1/4}\\approx0{,}841.\n$$\n\n**Cek.** Koefisien rata-rata turun karena lapisan batas tumbuh sepanjang pelat. Jika lebar juga tetap, luas naik dua kali dan kalor total justru naik $2(0{,}841)\\approx1{,}682$ kali. Hasil hanya berlaku selama kedua pelat tetap pada model laminar yang diberikan.",
        "sources": [
          {
            "label": "Mock-up UP3 Perpan awal · MC05",
            "url": "https://perpan.pages.dev/mock-up3",
            "note": "Data dan model latihan awal. Tutor memperluas analisis dan alasan tiap opsi; pembahasan ini bukan kunci ujian resmi."
          },
          {
            "label": "Fundamentals of Heat and Mass Transfer, 7e",
            "url": "https://drive.google.com/file/d/10-OLP5SNf4Lv32YZLL8rs3QK_CDYubKX/view",
            "note": "Rujukan yang mock-up awal cantumkan: bagian 9.6, Pers. 9.24; 604 sampai 605 (halaman cetak)."
          }
        ],
        "solutionSimulation": {
          "title": "Skema untuk analisis",
          "caption": "Lapisan batas pada pelat vertikal tumbuh sepanjang tinggi $L$. Bandingkan koefisien rata-rata setelah mengubah tinggi; gambar tidak menyatakan skala.",
          "id": "up3-mc05-review-diagram",
          "type": "heat-transfer-diagram",
          "params": [],
          "playback": false,
          "data": {
            "model": "natural",
            "variant": "vertical"
          }
        }
      },
      {
        "kind": "choice",
        "id": "up3-mc06",
        "title": "Kalor tidak sebanding lurus dengan beda suhu",
        "topic": "Konveksi bebas",
        "difficulty": "menengah",
        "points": 1,
        "prompt": "Pada rentang laminar, ambil $\\overline{Nu}_L=C Ra_L^{1/4}$. Luas, panjang, dan sifat fluida tetap. Jika beda suhu menjadi dua kali, laju kalor konveksi menjadi kira-kira berapa kali?",
        "options": [
          {
            "id": "a",
            "label": "$2$",
            "feedback": "Faktor 2 menganggap $\\overline h$ tetap. Konveksi bebas pada model ini memberi $\\overline h_2/\\overline h_1=2^{1/4}$.",
            "misconceptionTag": "up3-mc06-a"
          },
          {
            "id": "b",
            "label": "$2^{5/4}\\approx2{,}38$",
            "feedback": "Kalor memuat perubahan koefisien dan beda suhu: $q_2/q_1=2^{1/4}(2)=2^{5/4}\\approx2{,}38$."
          },
          {
            "id": "c",
            "label": "$2^{1/4}\\approx1{,}19$",
            "feedback": "Faktor $2^{1/4}$ hanya untuk koefisien. Laju kalor masih memuat kenaikan beda suhu sebesar 2.",
            "misconceptionTag": "up3-mc06-c"
          },
          {
            "id": "d",
            "label": "$4$",
            "feedback": "Faktor 4 memerlukan $q\\propto(\\Delta T)^2$. Pangkat model soal hanya $1+1/4=5/4$.",
            "misconceptionTag": "up3-mc06-d"
          }
        ],
        "correctOptionId": "b",
        "hint": "Periksa keadaan fisik, definisi besaran, dan rentang rumus yang soal berikan.",
        "explanation": "**Model.** Dengan geometri dan sifat tetap, $Ra_L\\propto\\Delta T$. Korelasi laminar lalu memberi $\\overline h\\propto\\overline{Nu}\\propto(\\Delta T)^{1/4}$.\n\nLaju kalor memuat satu faktor beda suhu lagi:\n\n$$\nq=\\overline h A\\Delta T\\propto(\\Delta T)^{5/4},\n\\qquad \\frac{q_2}{q_1}=2^{1/4}\\times2=2^{5/4}\\approx2{,}38.\n$$\n\n**Cek.** Hasil lebih besar dari dua karena kenaikan beda suhu juga memperkuat aliran apung. Faktor $1{,}19$ hanya untuk $\\overline h$. Jangan meneruskan perbandingan ini jika sifat atau rezim aliran berubah.",
        "sources": [
          {
            "label": "Mock-up UP3 Perpan awal · MC06",
            "url": "https://perpan.pages.dev/mock-up3",
            "note": "Data dan model latihan awal. Tutor memperluas analisis dan alasan tiap opsi; pembahasan ini bukan kunci ujian resmi."
          },
          {
            "label": "Fundamentals of Heat and Mass Transfer, 7e",
            "url": "https://drive.google.com/file/d/10-OLP5SNf4Lv32YZLL8rs3QK_CDYubKX/view",
            "note": "Rujukan yang mock-up awal cantumkan: bagian 9.6, Pers. 9.24 dan 9.25; 604 sampai 605 (halaman cetak)."
          }
        ]
      },
      {
        "kind": "choice",
        "id": "up3-mc07",
        "title": "Arah muka pelat",
        "topic": "Konveksi bebas",
        "difficulty": "menengah",
        "points": 1,
        "prompt": "Untuk luas, besar beda suhu, dan fluida yang sama, pasangan muka pelat horizontal mana yang cenderung memberi konveksi bebas lebih kuat?",
        "options": [
          {
            "id": "a",
            "label": "Muka bawah pelat panas dan muka atas pelat dingin.",
            "feedback": "Kedua arah muka ini membatasi pergantian fluida oleh gaya apung.",
            "misconceptionTag": "up3-mc07-a"
          },
          {
            "id": "b",
            "label": "Semua arah selalu menghasilkan koefisien yang sama.",
            "feedback": "Gravitasi membuat arah muka memengaruhi aliran.",
            "misconceptionTag": "up3-mc07-b"
          },
          {
            "id": "c",
            "label": "Muka atas pelat panas dan muka bawah pelat dingin.",
            "feedback": "Betul. Fluida panas bisa naik menjauh dan fluida dingin bisa turun menjauh."
          },
          {
            "id": "d",
            "label": "Muka atas pelat panas dan muka atas pelat dingin.",
            "feedback": "Di atas pelat dingin, susunan massa jenis lebih stabil.",
            "misconceptionTag": "up3-mc07-d"
          }
        ],
        "correctOptionId": "c",
        "hint": "Periksa keadaan fisik, definisi besaran, dan rentang rumus yang soal berikan.",
        "explanation": "Udara panas di atas pelat panas dapat naik menjauhi permukaan, lalu udara yang lebih dingin menggantikannya. Pada muka bawah pelat dingin, udara yang mendingin dapat turun.\n\nKedua susunan itu memudahkan gerak akibat gaya apung. Pada pasangan arah sebaliknya, susunan massa jenis lebih stabil dan gerak fluida lebih terbatas. Karena itu, pemilihan korelasi harus mengikuti suhu serta orientasi muka.",
        "sources": [
          {
            "label": "Mock-up UP3 Perpan awal · MC07",
            "url": "https://perpan.pages.dev/mock-up3",
            "note": "Data dan model latihan awal. Tutor memperluas analisis dan alasan tiap opsi; pembahasan ini bukan kunci ujian resmi."
          },
          {
            "label": "Fundamentals of Heat and Mass Transfer, 7e",
            "url": "https://drive.google.com/file/d/10-OLP5SNf4Lv32YZLL8rs3QK_CDYubKX/view",
            "note": "Rujukan yang mock-up awal cantumkan: bagian 9.6.2, Pers. 9.30 sampai 9.32; 608 sampai 610 (halaman cetak)."
          }
        ]
      },
      {
        "kind": "choice",
        "id": "up3-mc08",
        "title": "Panjang karakteristik pelat horizontal",
        "topic": "Konveksi bebas",
        "difficulty": "menengah",
        "points": 1,
        "prompt": "Pelat horizontal berbentuk persegi dengan sisi $0{,}60\\,\\mathrm m$. Untuk korelasi yang memakai $L_c=A_s/P$, berapa panjang karakteristiknya?",
        "options": [
          {
            "id": "a",
            "label": "$0{,}60\\,\\mathrm m$",
            "feedback": "Angka ini panjang sisi $s$. Definisi soal memberi $L_c=s^2/(4s)=s/4$, jadi panjang sisi empat kali terlalu besar.",
            "misconceptionTag": "up3-mc08-a"
          },
          {
            "id": "b",
            "label": "$0{,}36\\,\\mathrm m$",
            "feedback": "Angka $0{,}36$ berasal dari luas $s^2$ dan bersatuan $\\mathrm{m^2}$. Luas harus dibagi keliling untuk menghasilkan panjang.",
            "misconceptionTag": "up3-mc08-b"
          },
          {
            "id": "c",
            "label": "$2{,}40\\,\\mathrm m$",
            "feedback": "Angka $2{,}40\\,\\mathrm m$ adalah keliling. Pada $A_s/P$, keliling berada di penyebut, bukan menjadi hasil.",
            "misconceptionTag": "up3-mc08-c"
          },
          {
            "id": "d",
            "label": "$0{,}15\\,\\mathrm m$",
            "feedback": "Luas satu muka $0{,}36\\,\\mathrm{m^2}$ dibagi keliling $2{,}40\\,\\mathrm m$ memberi $0{,}15\\,\\mathrm m$."
          }
        ],
        "correctOptionId": "d",
        "hint": "Periksa keadaan fisik, definisi besaran, dan rentang rumus yang soal berikan.",
        "explanation": "**Gunakan panjang yang korelasi tetapkan.** Untuk satu muka persegi bersisi $s=0{,}60\\,\\mathrm m$,\n\n$$\nA_s=s^2=0{,}36\\,\\mathrm{m^2},\\qquad P=4s=2{,}40\\,\\mathrm m,\n$$\n\n$$\nL_c=\\frac{A_s}{P}=\\frac{0{,}36}{2{,}40}=0{,}15\\,\\mathrm m=\\frac{s}{4}.\n$$\n\n**Cek.** Luas dibagi keliling memberi satuan panjang. Memakai $s$ sebagai $L_c$ akan memperbesar panjang empat kali dan $Ra\\propto L_c^3$ sebesar 64 kali. Karena itu, panjang karakteristik harus sama pada Rayleigh, Nusselt, dan perhitungan $h$.",
        "sources": [
          {
            "label": "Mock-up UP3 Perpan awal · MC08",
            "url": "https://perpan.pages.dev/mock-up3",
            "note": "Data dan model latihan awal. Tutor memperluas analisis dan alasan tiap opsi; pembahasan ini bukan kunci ujian resmi."
          },
          {
            "label": "Fundamentals of Heat and Mass Transfer, 7e",
            "url": "https://drive.google.com/file/d/10-OLP5SNf4Lv32YZLL8rs3QK_CDYubKX/view",
            "note": "Rujukan yang mock-up awal cantumkan: bagian 9.6.2, Pers. 9.29; 609 sampai 610 (halaman cetak)."
          }
        ]
      },
      {
        "kind": "choice",
        "id": "up3-mc09",
        "title": "Silinder horizontal",
        "topic": "Konveksi bebas",
        "difficulty": "menengah",
        "points": 1,
        "prompt": "Pipa panjang berdiameter luar $D$ dan panjang $\\ell$ melepas kalor lewat konveksi bebas. Jika $\\overline{Nu}_D$ sudah diketahui, rumus kalor dari selimut pipa mana yang benar? Abaikan kedua ujung.",
        "options": [
          {
            "id": "a",
            "label": "$q=\\dfrac{k\\overline{Nu}_D}{D}(\\pi D\\ell)(T_s-T_\\infty)$",
            "feedback": "$k\\overline{Nu}_D/D$ memberi koefisien berdasarkan diameter. Mengalikannya dengan luas selimut $\\pi D\\ell$ dan beda suhu memberi laju kalor."
          },
          {
            "id": "b",
            "label": "$q=\\dfrac{k\\overline{Nu}_D}{\\ell}(\\pi D\\ell)(T_s-T_\\infty)$",
            "feedback": "Satuan rumus ini masih dapat berupa watt, tetapi modelnya keliru: $\\overline{Nu}_D=\\overline hD/k$, bukan $\\overline h\\ell/k$.",
            "misconceptionTag": "up3-mc09-b"
          },
          {
            "id": "c",
            "label": "$q=k\\overline{Nu}_D\\pi D^2(T_s-T_\\infty)$",
            "feedback": "Rumus ini menghilangkan panjang pipa dan tidak memakai luas selimut. Satuannya juga $\\mathrm{W\\,m}$, bukan $\\mathrm W$.",
            "misconceptionTag": "up3-mc09-c"
          },
          {
            "id": "d",
            "label": "$q=\\overline{Nu}_D\\pi D\\ell(T_s-T_\\infty)$",
            "feedback": "Nusselt tak berdimensi, jadi hasil ini bersatuan $\\mathrm{m^2K}$, bukan watt. Faktor $k/D$ diperlukan untuk mengubah Nusselt menjadi $\\overline h$.",
            "misconceptionTag": "up3-mc09-d"
          }
        ],
        "correctOptionId": "a",
        "hint": "Periksa keadaan fisik, definisi besaran, dan rentang rumus yang soal berikan.",
        "explanation": "**Model dan luas aktif.** Bilangan yang tersedia memakai diameter: $\\overline{Nu}_D=\\overline hD/k$. Panjang $\\ell$ menentukan luas selimut; kedua ujung tidak aktif.\n\n$$\n\\overline h=\\frac{k\\overline{Nu}_D}{D},\\qquad A_s=\\pi D\\ell,\n\\qquad q=\\frac{k\\overline{Nu}_D}{D}(\\pi D\\ell)(T_s-T_\\infty).\n$$\n\n**Cek satuan.** $\\mathrm{W/(m^2K)}\\times\\mathrm{m^2}\\times\\mathrm K=\\mathrm W$. Secara aljabar, $D$ dapat saling menghapus di luar Nusselt, tetapi $\\overline{Nu}_D$ sendiri masih dapat bergantung pada diameter melalui Rayleigh. Jadi, jangan menyimpulkan bahwa diameter tidak berpengaruh.",
        "sources": [
          {
            "label": "Mock-up UP3 Perpan awal · MC09",
            "url": "https://perpan.pages.dev/mock-up3",
            "note": "Data dan model latihan awal. Tutor memperluas analisis dan alasan tiap opsi; pembahasan ini bukan kunci ujian resmi."
          },
          {
            "label": "Fundamentals of Heat and Mass Transfer, 7e",
            "url": "https://drive.google.com/file/d/10-OLP5SNf4Lv32YZLL8rs3QK_CDYubKX/view",
            "note": "Rujukan yang mock-up awal cantumkan: bagian 9.6.3, Pers. 9.33 dan 9.34; 613 sampai 614 (halaman cetak)."
          }
        ]
      },
      {
        "kind": "choice",
        "id": "up3-mc10",
        "title": "Batas konduksi di sekitar bola",
        "topic": "Konveksi bebas",
        "difficulty": "menengah",
        "points": 1,
        "prompt": "Korelasi bola berbentuk $\\overline{Nu}_D=2+f(Ra_D,Pr)$, dengan $f\\to0$ saat $Ra_D\\to0$. Apa arti suku 2?",
        "options": [
          {
            "id": "a",
            "label": "Tidak ada kalor yang berpindah ketika fluida diam.",
            "feedback": "Fluida diam tetap dapat menghantar kalor.",
            "misconceptionTag": "up3-mc10-a"
          },
          {
            "id": "b",
            "label": "Batas perpindahan kalor melalui konduksi di fluida sekitar bola.",
            "feedback": "Betul. Suku ini mempertahankan konduksi saat gaya apung melemah."
          },
          {
            "id": "c",
            "label": "Batas transisi laminar ke turbulen.",
            "feedback": "Suku ini menyatakan batas Rayleigh kecil, bukan batas transisi.",
            "misconceptionTag": "up3-mc10-c"
          },
          {
            "id": "d",
            "label": "Kalor dari radiasi permukaan bola.",
            "feedback": "Suku ini berasal dari konduksi di fluida.",
            "misconceptionTag": "up3-mc10-d"
          }
        ],
        "correctOptionId": "b",
        "hint": "Periksa keadaan fisik, definisi besaran, dan rentang rumus yang soal berikan.",
        "explanation": "**Ambil batas fluida tanpa gerak.** Bola berjari-jari $R$ berada dalam medium tak terbatas dengan konduktivitas $k$. Konduksi radial tunak memberi $q=4\\pi kR(T_s-T_\\infty)$.\n\nSamakan dengan definisi koefisien pada luas bola $A_s=4\\pi R^2$:\n\n$$\n\\overline h=\\frac{q}{A_s(T_s-T_\\infty)}=\\frac{k}{R},\n\\qquad \\overline{Nu}_D=\\frac{\\overline h(2R)}{k}=2.\n$$\n\nSuku 2 mempertahankan kalor lewat konduksi ketika kontribusi gerak apung hilang. Hasil ini mengikuti bentuk bola, konduksi tunak, dan medium tak terbatas; angka itu bukan batas turbulensi atau sumbangan radiasi.",
        "sources": [
          {
            "label": "Mock-up UP3 Perpan awal · MC10",
            "url": "https://perpan.pages.dev/mock-up3",
            "note": "Data dan model latihan awal. Tutor memperluas analisis dan alasan tiap opsi; pembahasan ini bukan kunci ujian resmi."
          },
          {
            "label": "Fundamentals of Heat and Mass Transfer, 7e",
            "url": "https://drive.google.com/file/d/10-OLP5SNf4Lv32YZLL8rs3QK_CDYubKX/view",
            "note": "Rujukan yang mock-up awal cantumkan: bagian 9.6.4, Pers. 9.35; 617 (halaman cetak)."
          }
        ]
      },
      {
        "kind": "choice",
        "id": "up3-mc11",
        "title": "Bentuk profil kecepatan",
        "topic": "Konveksi bebas",
        "difficulty": "menengah",
        "points": 1,
        "prompt": "Untuk lapisan batas laminar di samping pelat vertikal panas dalam udara diam, profil kecepatan sejajar pelat yang sesuai adalah …",
        "options": [
          {
            "id": "a",
            "label": "Kecepatan maksimum tepat pada dinding dan nol di luar lapisan batas.",
            "feedback": "Syarat tanpa selip membuat kecepatan nol pada dinding diam.",
            "misconceptionTag": "up3-mc11-a"
          },
          {
            "id": "b",
            "label": "Kecepatan sama di seluruh jarak dari dinding.",
            "feedback": "Syarat pada dinding dan jauh dari pelat tidak memungkinkan profil bergerak yang seragam.",
            "misconceptionTag": "up3-mc11-b"
          },
          {
            "id": "c",
            "label": "Nol pada dinding, maksimum di dalam lapisan batas, lalu mendekati nol jauh dari pelat.",
            "feedback": "Betul. Gaya apung memberi puncak di antara dua batas kecepatan nol."
          },
          {
            "id": "d",
            "label": "Nol di seluruh fluida karena tidak ada kipas.",
            "feedback": "Aliran apung tidak memerlukan kipas.",
            "misconceptionTag": "up3-mc11-d"
          }
        ],
        "correctOptionId": "c",
        "hint": "Periksa keadaan fisik, definisi besaran, dan rentang rumus yang soal berikan.",
        "explanation": "Syarat tanpa selip membuat kecepatan fluida nol pada dinding diam. Gaya apung mempercepat fluida di dekat dinding, tetapi udara jauh dari pelat tetap diam.\n\nAkibatnya, profil kecepatan mempunyai puncak di antara dinding dan tepi lapisan batas. Profil ini berbeda dari gambaran aliran paksa dengan kecepatan bebas yang tidak nol. Profil suhu turun dari suhu pelat menuju suhu lingkungan.",
        "sources": [
          {
            "label": "Mock-up UP3 Perpan awal · MC11",
            "url": "https://perpan.pages.dev/mock-up3",
            "note": "Data dan model latihan awal. Tutor memperluas analisis dan alasan tiap opsi; pembahasan ini bukan kunci ujian resmi."
          },
          {
            "label": "Fundamentals of Heat and Mass Transfer, 7e",
            "url": "https://drive.google.com/file/d/10-OLP5SNf4Lv32YZLL8rs3QK_CDYubKX/view",
            "note": "Rujukan yang mock-up awal cantumkan: bagian 9.1, 9.3 dan 9.4; 594 sampai 603 (halaman cetak)."
          }
        ]
      },
      {
        "kind": "choice",
        "id": "up3-mc12",
        "title": "Memeriksa rentang korelasi",
        "topic": "Konveksi bebas",
        "difficulty": "lanjut",
        "points": 1,
        "prompt": "Perhitungan pelat vertikal menghasilkan $Ra_L=2\\times10^{10}$. Korelasi yang tersedia adalah $\\overline{Nu}_L=0{,}68+0{,}670Ra_L^{1/4}/[1+(0{,}492/Pr)^{9/16}]^{4/9}$, untuk $Ra_L\\lesssim10^9$, serta korelasi Churchill dan Chu seluruh rentang. Apa langkah yang tepat?",
        "options": [
          {
            "id": "a",
            "label": "Tetap memakai korelasi laminar karena pelat tidak bergerak.",
            "feedback": "Dinding diam belum menjamin aliran apung laminar.",
            "misconceptionTag": "up3-mc12-a"
          },
          {
            "id": "b",
            "label": "Mengganti Rayleigh menjadi Reynolds tanpa data kecepatan.",
            "feedback": "Mengganti bilangan tak berdimensi tidak menambah data fisik yang hilang.",
            "misconceptionTag": "up3-mc12-b"
          },
          {
            "id": "c",
            "label": "Memotong nilai Rayleigh menjadi tepat satu miliar.",
            "feedback": "Memotong Rayleigh hanya menyembunyikan pelanggaran batas model.",
            "misconceptionTag": "up3-mc12-c"
          },
          {
            "id": "d",
            "label": "Memakai korelasi seluruh rentang dan memeriksa asumsi pelat bersuhu seragam.",
            "feedback": "Betul. Pakai rentang yang sah dan cek asumsi lain."
          }
        ],
        "correctOptionId": "d",
        "hint": "Periksa keadaan fisik, definisi besaran, dan rentang rumus yang soal berikan.",
        "explanation": "Nilai $2\\times10^{10}$ berada di luar batas korelasi laminar yang diberikan. Pelat yang diam tetap dapat membentuk lapisan batas turbulen.\n\nGunakan Pers. 9.26 yang mencakup transisi dan turbulensi, lalu tetap periksa suhu permukaan seragam, sifat fluida, serta geometri. Mengubah atau memotong bilangan Rayleigh agar masuk rentang tidak memperbaiki model.",
        "sources": [
          {
            "label": "Mock-up UP3 Perpan awal · MC12",
            "url": "https://perpan.pages.dev/mock-up3",
            "note": "Data dan model latihan awal. Tutor memperluas analisis dan alasan tiap opsi; pembahasan ini bukan kunci ujian resmi."
          },
          {
            "label": "Fundamentals of Heat and Mass Transfer, 7e",
            "url": "https://drive.google.com/file/d/10-OLP5SNf4Lv32YZLL8rs3QK_CDYubKX/view",
            "note": "Rujukan yang mock-up awal cantumkan: bagian 9.5 dan 9.6.1, Pers. 9.23, 9.26 dan 9.27; 603 sampai 605 (halaman cetak)."
          }
        ]
      },
      {
        "kind": "choice",
        "id": "up3-mc13",
        "title": "Suhu lebih untuk pendidihan",
        "topic": "Pendidihan",
        "difficulty": "menengah",
        "points": 1,
        "prompt": "Air bertekanan 1 atm memiliki suhu jenuh $100\\,^{\\circ}\\mathrm C$. Suhu permukaan pemanas $112\\,^{\\circ}\\mathrm C$, sedangkan suhu air jauh dari permukaan $90\\,^{\\circ}\\mathrm C$. Berapa suhu lebih permukaan $\\Delta T_e$ pada kurva pendidihan?",
        "options": [
          {
            "id": "a",
            "label": "$12\\,\\mathrm K$",
            "feedback": "Betul. Suhu lebih memakai suhu jenuh pada tekanan kerja."
          },
          {
            "id": "b",
            "label": "$22\\,\\mathrm K$",
            "feedback": "Nilai itu membandingkan permukaan dengan fluida ruah.",
            "misconceptionTag": "up3-mc13-b"
          },
          {
            "id": "c",
            "label": "$10\\,\\mathrm K$",
            "feedback": "Nilai itu menyatakan subdingin fluida ruah.",
            "misconceptionTag": "up3-mc13-c"
          },
          {
            "id": "d",
            "label": "$112\\,\\mathrm K$",
            "feedback": "Gunakan selisih suhu, bukan suhu permukaan saja.",
            "misconceptionTag": "up3-mc13-d"
          }
        ],
        "correctOptionId": "a",
        "hint": "Periksa keadaan fisik, definisi besaran, dan rentang rumus yang soal berikan.",
        "explanation": "Suhu lebih permukaan didefinisikan sebagai $\\Delta T_e=T_s-T_{sat}$, sehingga nilainya $112-100=12\\,\\mathrm K$. Beda $T_s-T_\\infty=22\\,\\mathrm K$ bukan suhu lebih pada kurva pendidihan.\n\nFluida ruah masih berada di bawah suhu jenuh, jadi ini dapat melibatkan pendidihan subdingin. Kita tidak boleh langsung memakai korelasi pool boiling jenuh untuk menghitung kalor total hanya dari tiga suhu ini.",
        "sources": [
          {
            "label": "Mock-up UP3 Perpan awal · MC13",
            "url": "https://perpan.pages.dev/mock-up3",
            "note": "Data dan model latihan awal. Tutor memperluas analisis dan alasan tiap opsi; pembahasan ini bukan kunci ujian resmi."
          },
          {
            "label": "Fundamentals of Heat and Mass Transfer, 7e",
            "url": "https://drive.google.com/file/d/10-OLP5SNf4Lv32YZLL8rs3QK_CDYubKX/view",
            "note": "Rujukan yang mock-up awal cantumkan: bagian 10.1 sampai 10.3; 654 sampai 660 (halaman cetak)."
          }
        ]
      },
      {
        "kind": "choice",
        "id": "up3-mc14",
        "title": "Hubungan kubik Rohsenow",
        "topic": "Pendidihan",
        "difficulty": "menengah",
        "points": 1,
        "prompt": "Pada pendidihan nukleat jenuh, korelasi Rohsenow memberi $q_s^{\\prime\\prime}\\propto(\\Delta T_e)^3$ jika sifat dan permukaan tetap. Untuk menaikkan fluks kalor menjadi delapan kali, suhu lebih perlu menjadi …",
        "options": [
          {
            "id": "a",
            "label": "Delapan kali.",
            "feedback": "Jika suhu lebih naik 8 kali, hukum kubik memberi fluks $8^3=512$ kali, jauh di atas target 8 kali.",
            "misconceptionTag": "up3-mc14-a"
          },
          {
            "id": "b",
            "label": "Dua kali.",
            "feedback": "Akar pangkat tiga dari 8 adalah 2. Cek balik: suhu lebih dua kali memberi rasio fluks $2^3=8$."
          },
          {
            "id": "c",
            "label": "Empat kali.",
            "feedback": "Suhu lebih empat kali memberi rasio fluks $4^3=64$, bukan 8.",
            "misconceptionTag": "up3-mc14-c"
          },
          {
            "id": "d",
            "label": "Setengah kali.",
            "feedback": "Suhu lebih setengah memberi rasio fluks $(1/2)^3=1/8$. Arah perubahan berlawanan dengan kenaikan yang diminta.",
            "misconceptionTag": "up3-mc14-d"
          }
        ],
        "correctOptionId": "b",
        "hint": "Periksa keadaan fisik, definisi besaran, dan rentang rumus yang soal berikan.",
        "explanation": "**Bandingkan pada cabang yang sama.** Sifat dan permukaan tetap, sehingga faktor di luar $\\Delta T_e$ pada Rohsenow saling menghapus:\n\n$$\n\\frac{q_2^{\\prime\\prime}}{q_1^{\\prime\\prime}}\n=\\left(\\frac{\\Delta T_{e,2}}{\\Delta T_{e,1}}\\right)^3=8,\n\\qquad\\frac{\\Delta T_{e,2}}{\\Delta T_{e,1}}=8^{1/3}=2.\n$$\n\n**Cek.** Masukkan kembali: $2^3=8$. Suhu lebih berarti $T_s-T_{sat}$, bukan suhu permukaan mutlak. Fluks akhir juga harus tetap berada pada pendidihan nukleat; hukum kubik tidak memberi izin melewati fluks kritis menuju cabang film.",
        "sources": [
          {
            "label": "Mock-up UP3 Perpan awal · MC14",
            "url": "https://perpan.pages.dev/mock-up3",
            "note": "Data dan model latihan awal. Tutor memperluas analisis dan alasan tiap opsi; pembahasan ini bukan kunci ujian resmi."
          },
          {
            "label": "Fundamentals of Heat and Mass Transfer, 7e",
            "url": "https://drive.google.com/file/d/10-OLP5SNf4Lv32YZLL8rs3QK_CDYubKX/view",
            "note": "Rujukan yang mock-up awal cantumkan: bagian 10.4.1, Pers. 10.5; 660 sampai 662 (halaman cetak)."
          }
        ],
        "solutionSimulation": {
          "title": "Skema untuk analisis",
          "caption": "Pendidihan nukleat: kalor masuk lewat pemanas dan gelembung meninggalkan permukaan. Perbandingan Rohsenow tetap pada cabang ini.",
          "id": "up3-mc14-review-diagram",
          "type": "heat-transfer-diagram",
          "params": [],
          "playback": false,
          "data": {
            "model": "boiling"
          }
        }
      },
      {
        "kind": "choice",
        "id": "up3-mc15",
        "title": "Melewati fluks kalor kritis",
        "topic": "Pendidihan",
        "difficulty": "menengah",
        "points": 1,
        "prompt": "Pemanas listrik bekerja pada pendidihan nukleat jenuh. Jika daya per luas dipaksa melewati fluks kalor kritis, apa akibat utama yang perlu diwaspadai?",
        "options": [
          {
            "id": "a",
            "label": "Suhu permukaan pasti turun karena gelembung bertambah.",
            "feedback": "Setelah puncak, uap yang bertambah dapat mengurangi kontak cairan.",
            "misconceptionTag": "up3-mc15-a"
          },
          {
            "id": "b",
            "label": "Suhu cairan pasti turun di bawah suhu jenuh.",
            "feedback": "Fluks kritis tidak mengharuskan suhu ruah turun.",
            "misconceptionTag": "up3-mc15-b"
          },
          {
            "id": "c",
            "label": "Suhu permukaan dapat naik tajam saat kontak cairan berkurang dan lapisan uap terbentuk.",
            "feedback": "Betul. Berkurangnya pembasahan dapat menaikkan suhu permukaan tajam."
          },
          {
            "id": "d",
            "label": "Koefisien perpindahan kalor pasti tetap sama.",
            "feedback": "Mekanisme berubah, sehingga koefisien tetap tidak bisa diasumsikan.",
            "misconceptionTag": "up3-mc15-d"
          }
        ],
        "correctOptionId": "c",
        "hint": "Periksa keadaan fisik, definisi besaran, dan rentang rumus yang soal berikan.",
        "explanation": "Fluks kalor kritis menandai puncak cabang pendidihan nukleat. Saat uap semakin menutup permukaan, kontak cairan yang efektif berkurang.\n\nPada pemanasan dengan fluks yang dikendalikan, permukaan dapat berpindah menuju kondisi bersuhu jauh lebih tinggi dan mengalami kerusakan. Menambah daya tidak menjamin koefisien perpindahan kalor terus naik. Kurva transisi yang dapat ditelusuri dengan kendali suhu tidak selalu menjadi keadaan tunak yang stabil saat daya dikendalikan.",
        "sources": [
          {
            "label": "Mock-up UP3 Perpan awal · MC15",
            "url": "https://perpan.pages.dev/mock-up3",
            "note": "Data dan model latihan awal. Tutor memperluas analisis dan alasan tiap opsi; pembahasan ini bukan kunci ujian resmi."
          },
          {
            "label": "Fundamentals of Heat and Mass Transfer, 7e",
            "url": "https://drive.google.com/file/d/10-OLP5SNf4Lv32YZLL8rs3QK_CDYubKX/view",
            "note": "Rujukan yang mock-up awal cantumkan: bagian 10.3 dan 10.4.2; 656 sampai 660; 662 sampai 663 (halaman cetak)."
          }
        ]
      },
      {
        "kind": "choice",
        "id": "up3-mc16",
        "title": "Pengaruh pasangan permukaan dan cairan",
        "topic": "Pendidihan",
        "difficulty": "menengah",
        "points": 1,
        "prompt": "Dua permukaan bersih berada dalam cairan jenuh yang sama. Pada suhu lebih yang sama, permukaan kedua memiliki $C_{s,f}$ setengah nilai permukaan pertama. Menurut Rohsenow, berapa rasio fluks kalor kedua terhadap pertama, jika keduanya tetap dalam rezim nukleat?",
        "options": [
          {
            "id": "a",
            "label": "$1/8$",
            "feedback": "Rasio $1/8$ memakai $C_{s,f}^3$ pada pembilang. Pada Rohsenow, koefisien ini justru berada di penyebut.",
            "misconceptionTag": "up3-mc16-a"
          },
          {
            "id": "b",
            "label": "$1/2$",
            "feedback": "Rasio $1/2$ menganggap fluks sebanding langsung dengan koefisien. Model memberi $q^{\\prime\\prime}\\propto C_{s,f}^{-3}$.",
            "misconceptionTag": "up3-mc16-b"
          },
          {
            "id": "c",
            "label": "$2$",
            "feedback": "Rasio 2 sudah mengambil kebalikan, tetapi belum memangkatkannya tiga: $(1/(1/2))^3=8$.",
            "misconceptionTag": "up3-mc16-c"
          },
          {
            "id": "d",
            "label": "$8$",
            "feedback": "Koefisien setengah memperbesar kurung Rohsenow dua kali. Pangkat tiga lalu memberi fluks delapan kali, selama rezim tetap nukleat."
          }
        ],
        "correctOptionId": "d",
        "hint": "Periksa keadaan fisik, definisi besaran, dan rentang rumus yang soal berikan.",
        "explanation": "**Pisahkan faktor permukaan.** Dalam Rohsenow, $C_{s,f}$ berada di penyebut kurung berpangkat tiga. Dengan cairan, sifat, dan suhu lebih sama,\n\n$$\nq_s^{\\prime\\prime}\\propto C_{s,f}^{-3},\n\\qquad\\frac{q_2^{\\prime\\prime}}{q_1^{\\prime\\prime}}\n=\\left(\\frac{C_{s,f,1}}{C_{s,f,2}}\\right)^3\n=\\left(\\frac{1}{1/2}\\right)^3=8.\n$$\n\n**Cek.** Penyebut lebih kecil harus menaikkan hasil, bukan menurunkannya. Koefisien ini mewakili pasangan permukaan dan cairan; jangan memilih nilainya secara bebas. Rasio delapan hanya sah jika kedua kondisi tetap pada cabang nukleat seperti soal.",
        "sources": [
          {
            "label": "Mock-up UP3 Perpan awal · MC16",
            "url": "https://perpan.pages.dev/mock-up3",
            "note": "Data dan model latihan awal. Tutor memperluas analisis dan alasan tiap opsi; pembahasan ini bukan kunci ujian resmi."
          },
          {
            "label": "Fundamentals of Heat and Mass Transfer, 7e",
            "url": "https://drive.google.com/file/d/10-OLP5SNf4Lv32YZLL8rs3QK_CDYubKX/view",
            "note": "Rujukan yang mock-up awal cantumkan: bagian 10.4.1, Pers. 10.5 dan Tabel 10.1; 661 sampai 662 (halaman cetak)."
          }
        ]
      },
      {
        "kind": "choice",
        "id": "up3-mc17",
        "title": "Sifat untuk pool boiling jenuh",
        "topic": "Pendidihan",
        "difficulty": "menengah",
        "points": 1,
        "prompt": "Pada korelasi Rohsenow untuk pendidihan nukleat jenuh, di suhu mana sifat fluida dievaluasi?",
        "options": [
          {
            "id": "a",
            "label": "Pada suhu jenuh sesuai tekanan; sifat cairan jenuh, kecuali massa jenis uap.",
            "feedback": "Betul. Pilih sifat fase jenuh yang sesuai untuk tiap besaran."
          },
          {
            "id": "b",
            "label": "Semua pada suhu permukaan pemanas.",
            "feedback": "Permukaan dapat lewat jenuh; korelasi memakai sifat pada keadaan jenuh.",
            "misconceptionTag": "up3-mc17-b"
          },
          {
            "id": "c",
            "label": "Semua pada rata-rata suhu permukaan dan udara ruangan.",
            "feedback": "Aturan suhu film satu fase tidak berlaku langsung di sini.",
            "misconceptionTag": "up3-mc17-c"
          },
          {
            "id": "d",
            "label": "Semua pada suhu kritis fluida.",
            "feedback": "Suhu kritis bukan keadaan kerja yang diberikan.",
            "misconceptionTag": "up3-mc17-d"
          }
        ],
        "correctOptionId": "a",
        "hint": "Periksa keadaan fisik, definisi besaran, dan rentang rumus yang soal berikan.",
        "explanation": "Rohsenow memakai sifat pada suhu jenuh. Viskositas, kalor jenis, dan Prandtl menggunakan nilai cairan jenuh; massa jenis uap memakai nilai uap jenuh.\n\nKalor laten serta tegangan permukaan juga mengikuti kondisi jenuh yang sama. Aturan ini berbeda dari evaluasi sifat pada suhu film untuk konveksi bebas satu fase. Menukar aturan evaluasi sifat dapat memberi hasil yang berbeda jauh.",
        "sources": [
          {
            "label": "Mock-up UP3 Perpan awal · MC17",
            "url": "https://perpan.pages.dev/mock-up3",
            "note": "Data dan model latihan awal. Tutor memperluas analisis dan alasan tiap opsi; pembahasan ini bukan kunci ujian resmi."
          },
          {
            "label": "Fundamentals of Heat and Mass Transfer, 7e",
            "url": "https://drive.google.com/file/d/10-OLP5SNf4Lv32YZLL8rs3QK_CDYubKX/view",
            "note": "Rujukan yang mock-up awal cantumkan: bagian 10.4.1, Pers. 10.5; 661 sampai 662 (halaman cetak)."
          }
        ]
      },
      {
        "kind": "choice",
        "id": "up3-mc18",
        "title": "Daya menjadi laju penguapan",
        "topic": "Pendidihan",
        "difficulty": "menengah",
        "points": 1,
        "prompt": "Pemanas memberi kalor bersih $2{,}0\\,\\mathrm{kW}$ kepada air yang sudah jenuh. Seluruh kalor menguapkan air dan $h_{fg}=2257\\,\\mathrm{kJ/kg}$. Berapa laju penguapannya?",
        "options": [
          {
            "id": "a",
            "label": "$0{,}886\\,\\mathrm{kg/s}$",
            "feedback": "Nilai ini seribu kali terlalu besar. $2/2257=0{,}000886\\,\\mathrm{kg/s}$, bukan $0{,}886\\,\\mathrm{kg/s}$.",
            "misconceptionTag": "up3-mc18-a"
          },
          {
            "id": "b",
            "label": "$0{,}886\\,\\mathrm{g/s}$",
            "feedback": "$2{,}0\\,\\mathrm{kW}=2{,}0\\,\\mathrm{kJ/s}$. Membagi dengan $2257\\,\\mathrm{kJ/kg}$ memberi $0{,}000886\\,\\mathrm{kg/s}=0{,}886\\,\\mathrm{g/s}$."
          },
          {
            "id": "c",
            "label": "$1{,}129\\,\\mathrm{g/s}$",
            "feedback": "Membalik rasio memberi $h_{fg}/q$ dengan satuan waktu per massa. Rasio itu bukan laju massa, sehingga angka 1,129 tidak sah diberi satuan g/s.",
            "misconceptionTag": "up3-mc18-c"
          },
          {
            "id": "d",
            "label": "$4{,}514\\,\\mathrm{g/s}$",
            "feedback": "Mengalikan daya dan kalor laten tidak memberi massa per waktu. Dari $q=\\dot m h_{fg}$, kita harus membagi daya dengan kalor laten.",
            "misconceptionTag": "up3-mc18-d"
          }
        ],
        "correctOptionId": "b",
        "hint": "Periksa keadaan fisik, definisi besaran, dan rentang rumus yang soal berikan.",
        "explanation": "**Neraca energi.** Air sudah jenuh dan seluruh daya bersih menguapkannya. Tidak ada suku pemanasan cairan atau kehilangan kalor, sehingga $q=\\dot m h_{fg}$.\n\n$$\n\\dot m=\\frac{2{,}0\\,\\mathrm{kJ/s}}{2257\\,\\mathrm{kJ/kg}}\n=8{,}86\\times10^{-4}\\,\\mathrm{kg/s}\n=0{,}886\\,\\mathrm{g/s}.\n$$\n\n**Cek.** $(\\mathrm{kJ/s})/(\\mathrm{kJ/kg})=\\mathrm{kg/s}$ dan hasil kali balik memberi sekitar $2{,}0\\,\\mathrm{kW}$. Menguapkan $0{,}886\\,\\mathrm{kg/s}$ justru perlu sekitar $2000\\,\\mathrm{kW}$, seribu kali daya yang tersedia.",
        "sources": [
          {
            "label": "Mock-up UP3 Perpan awal · MC18",
            "url": "https://perpan.pages.dev/mock-up3",
            "note": "Data dan model latihan awal. Tutor memperluas analisis dan alasan tiap opsi; pembahasan ini bukan kunci ujian resmi."
          },
          {
            "label": "Fundamentals of Heat and Mass Transfer, 7e",
            "url": "https://drive.google.com/file/d/10-OLP5SNf4Lv32YZLL8rs3QK_CDYubKX/view",
            "note": "Rujukan yang mock-up awal cantumkan: bagian 10.1 dan 10.3; 654 sampai 660 (halaman cetak)."
          }
        ],
        "solutionSimulation": {
          "title": "Skema untuk analisis",
          "caption": "Air ruah sudah jenuh. Daya bersih mengubah cairan menjadi uap, sehingga neraca memakai kalor laten tanpa kenaikan suhu cairan.",
          "id": "up3-mc18-review-diagram",
          "type": "heat-transfer-diagram",
          "params": [],
          "playback": false,
          "data": {
            "model": "boiling"
          }
        }
      },
      {
        "kind": "choice",
        "id": "up3-mc19",
        "title": "Film cair di dalam pipa",
        "topic": "Pendidihan",
        "difficulty": "menengah",
        "points": 1,
        "prompt": "Pada pendidihan paksa dalam pipa, aliran annular memiliki inti uap dan film cair di dinding. Apa akibat yang mungkin terjadi ketika film cair itu habis menguap?",
        "options": [
          {
            "id": "a",
            "label": "Dinding otomatis kembali dibasahi cairan penuh.",
            "feedback": "Soal tidak memberi proses yang pasti membasahi ulang dinding.",
            "misconceptionTag": "up3-mc19-a"
          },
          {
            "id": "b",
            "label": "Suhu dinding harus tetap pada suhu jenuh.",
            "feedback": "Suhu jenuh tidak menentukan suhu dinding setelah film kering.",
            "misconceptionTag": "up3-mc19-b"
          },
          {
            "id": "c",
            "label": "Koefisien perpindahan kalor dapat turun dan suhu dinding meningkat.",
            "feedback": "Betul. Hilangnya film cair dapat menurunkan koefisien."
          },
          {
            "id": "d",
            "label": "Aliran dua fase langsung berhenti tanpa perpindahan kalor.",
            "feedback": "Uap dan tetesan masih dapat membawa kalor.",
            "misconceptionTag": "up3-mc19-d"
          }
        ],
        "correctOptionId": "c",
        "hint": "Periksa keadaan fisik, definisi besaran, dan rentang rumus yang soal berikan.",
        "explanation": "Film cair memberi jalur perpindahan kalor dan penguapan pada dinding. Ketika film itu habis, dinding kehilangan pembasahan cairan yang efektif.\n\nPerpindahan kalor kemudian bergantung pada uap serta tetesan yang tersisa, sehingga koefisiennya dapat turun dan suhu dinding meningkat pada fluks tetap. Peristiwa ini disebut pengeringan film atau dryout. Kita tidak dapat memindahkan korelasi pool boiling ke aliran dalam pipa tanpa memeriksa pola alirannya.",
        "sources": [
          {
            "label": "Mock-up UP3 Perpan awal · MC19",
            "url": "https://perpan.pages.dev/mock-up3",
            "note": "Data dan model latihan awal. Tutor memperluas analisis dan alasan tiap opsi; pembahasan ini bukan kunci ujian resmi."
          },
          {
            "label": "Fundamentals of Heat and Mass Transfer, 7e",
            "url": "https://drive.google.com/file/d/10-OLP5SNf4Lv32YZLL8rs3QK_CDYubKX/view",
            "note": "Rujukan yang mock-up awal cantumkan: bagian 10.5.2; 670 sampai 672 (halaman cetak)."
          }
        ]
      },
      {
        "kind": "choice",
        "id": "up3-mc20",
        "title": "Film uap dan titik Leidenfrost",
        "topic": "Pendidihan",
        "difficulty": "menengah",
        "points": 1,
        "prompt": "Pada cabang pendidihan film stabil setelah titik Leidenfrost, apa keadaan permukaan pemanas dan mekanisme perpindahan kalor yang tepat?",
        "options": [
          {
            "id": "a",
            "label": "Cairan menyentuh seluruh permukaan tanpa penghalang uap.",
            "feedback": "Lapisan uap justru memisahkan cairan dari dinding.",
            "misconceptionTag": "up3-mc20-a"
          },
          {
            "id": "b",
            "label": "Kalor berhenti berpindah karena koefisien konveksi tepat nol.",
            "feedback": "Film uap menahan kalor, tetapi tidak menghentikannya.",
            "misconceptionTag": "up3-mc20-b"
          },
          {
            "id": "c",
            "label": "Seluruh kalor berpindah hanya lewat pelepasan gelembung dari rongga permukaan.",
            "feedback": "Pelepasan gelembung dari rongga menggambarkan cabang nukleat.",
            "misconceptionTag": "up3-mc20-c"
          },
          {
            "id": "d",
            "label": "Lapisan uap menyelimuti permukaan; kalor melewati lapisan itu dan radiasi dapat berperan pada suhu tinggi.",
            "feedback": "Betul. Perhitungkan film uap dan radiasi bila suhunya tinggi."
          }
        ],
        "correctOptionId": "d",
        "hint": "Periksa keadaan fisik, definisi besaran, dan rentang rumus yang soal berikan.",
        "explanation": "Pada pendidihan film stabil, lapisan uap memisahkan cairan dari sebagian besar permukaan pemanas. Lapisan itu menambah hambatan terhadap perpindahan kalor dibanding pembasahan cairan pada cabang nukleat.\n\nKalor tetap dapat melewati film uap, dan radiasi dapat menjadi berarti pada suhu permukaan tinggi. Titik Leidenfrost berkaitan dengan batas fluks minimum menuju film stabil. Korelasi Rohsenow tidak berlaku untuk cabang ini karena mekanismenya berbeda.",
        "sources": [
          {
            "label": "Mock-up UP3 Perpan awal · MC20",
            "url": "https://perpan.pages.dev/mock-up3",
            "note": "Data dan model latihan awal. Tutor memperluas analisis dan alasan tiap opsi; pembahasan ini bukan kunci ujian resmi."
          },
          {
            "label": "Fundamentals of Heat and Mass Transfer, 7e",
            "url": "https://drive.google.com/file/d/10-OLP5SNf4Lv32YZLL8rs3QK_CDYubKX/view",
            "note": "Rujukan yang mock-up awal cantumkan: bagian 10.4.3 dan 10.4.4; 663 sampai 665 (halaman cetak)."
          }
        ]
      },
      {
        "kind": "choice",
        "id": "up3-mc21",
        "title": "Tahanan lapisan kondensat",
        "topic": "Kondensasi",
        "difficulty": "menengah",
        "points": 1,
        "prompt": "Uap jenuh murni mengembun pada pelat dingin. Mengapa, pada kondisi lain yang sebanding, kondensasi film umumnya memberi koefisien perpindahan panas lebih kecil daripada kondensasi tetes?",
        "options": [
          {
            "id": "a",
            "label": "Lapisan cair menambah tahanan panas antara uap dan dinding.",
            "feedback": "Betul. Kalor harus melewati lapisan kondensat."
          },
          {
            "id": "b",
            "label": "Kondensasi film tidak melepas kalor laten.",
            "feedback": "Kedua jenis kondensasi melepas kalor laten.",
            "misconceptionTag": "up3-mc21-b"
          },
          {
            "id": "c",
            "label": "Suhu uap harus berada di bawah suhu dinding.",
            "feedback": "Dinding harus lebih dingin daripada uap yang mengembun.",
            "misconceptionTag": "up3-mc21-c"
          },
          {
            "id": "d",
            "label": "Densitas cairan selalu lebih kecil daripada densitas uap.",
            "feedback": "Pernyataan massa jenis itu tidak menjelaskan tahanan dan keliru untuk keadaan biasa.",
            "misconceptionTag": "up3-mc21-d"
          }
        ],
        "correctOptionId": "a",
        "hint": "Periksa keadaan fisik, definisi besaran, dan rentang rumus yang soal berikan.",
        "explanation": "Kalor yang lepas saat uap mengembun harus melewati lapisan cair sebelum mencapai dinding. Lapisan ini menambah tahanan konduksi.\n\nPada kondensasi tetes, sebagian besar permukaan tidak tertutup film cair yang menyatu. Kalor laten tetap berperan pada kedua mekanisme.",
        "sources": [
          {
            "label": "Mock-up UP3 Perpan awal · MC21",
            "url": "https://perpan.pages.dev/mock-up3",
            "note": "Data dan model latihan awal. Tutor memperluas analisis dan alasan tiap opsi; pembahasan ini bukan kunci ujian resmi."
          },
          {
            "label": "Bergman, Lavine, Incropera & DeWitt, Fundamentals of Heat and Mass Transfer, 7e",
            "url": "https://drive.google.com/file/d/10-OLP5SNf4Lv32YZLL8rs3QK_CDYubKX/view",
            "note": "Rujukan yang mock-up awal cantumkan: bagian 10.6; 673 sampai 675."
          }
        ],
        "solutionSimulation": {
          "title": "Skema untuk analisis",
          "caption": "Uap melepas kalor laten pada antarmuka. Kalor lalu melewati film cair menuju dinding dingin; film menambah tahanan.",
          "id": "up3-mc21-review-diagram",
          "type": "heat-transfer-diagram",
          "params": [],
          "playback": false,
          "data": {
            "model": "condensation"
          }
        }
      },
      {
        "kind": "choice",
        "id": "up3-mc22",
        "title": "Koefisien lokal di sepanjang pelat",
        "topic": "Kondensasi",
        "difficulty": "menengah",
        "points": 1,
        "prompt": "Dalam model Nusselt untuk film laminar pada pelat vertikal, $h_x\\propto x^{-1/4}$. Jika posisi pengamatan bergeser dari $x$ ke $16x$, berapa rasio koefisien lokal yang baru terhadap koefisien awal?",
        "options": [
          {
            "id": "a",
            "label": "$1/16$",
            "feedback": "Rasio $1/16$ memakai hukum $h_x\\propto x^{-1}$. Eksponen soal hanya $-1/4$.",
            "misconceptionTag": "up3-mc22-a"
          },
          {
            "id": "b",
            "label": "$1/4$",
            "feedback": "Akar pangkat empat dari 16 adalah 2, sebab $2^4=16$. Rasio $1/4$ akan sesuai kenaikan posisi $4^4=256$ kali.",
            "misconceptionTag": "up3-mc22-b"
          },
          {
            "id": "c",
            "label": "$1/2$",
            "feedback": "$16^{-1/4}=1/2$. Film menebal ketika kondensat bertambah, sehingga koefisien lokal turun."
          },
          {
            "id": "d",
            "label": "$2$",
            "feedback": "Nilai 2 membalik rasio. Posisi yang lebih jauh memberi film lebih tebal dan tahanan lebih besar, jadi koefisien tidak naik.",
            "misconceptionTag": "up3-mc22-d"
          }
        ],
        "correctOptionId": "c",
        "hint": "Periksa keadaan fisik, definisi besaran, dan rentang rumus yang soal berikan.",
        "explanation": "**Bandingkan koefisien lokal.** Pada model film laminar, konstanta, sifat, dan suhu dinding sama. Karena $h_x\\propto x^{-1/4}$,\n\n$$\n\\frac{h_{16x}}{h_x}=\\left(\\frac{16x}{x}\\right)^{-1/4}\n=\\frac{1}{\\sqrt[4]{16}}=\\frac12.\n$$\n\n**Makna fisik.** Kondensat bertambah saat turun, sehingga film menebal. Dengan $h_x\\simeq k_l/\\delta(x)$, film yang dua kali lebih tebal memberi koefisien setengah. Perbandingan ini memakai $h_x$ lokal, bukan koefisien rata-rata dari tepi atas sampai posisi tersebut.",
        "sources": [
          {
            "label": "Mock-up UP3 Perpan awal · MC22",
            "url": "https://perpan.pages.dev/mock-up3",
            "note": "Data dan model latihan awal. Tutor memperluas analisis dan alasan tiap opsi; pembahasan ini bukan kunci ujian resmi."
          },
          {
            "label": "Bergman, Lavine, Incropera & DeWitt, Fundamentals of Heat and Mass Transfer, 7e",
            "url": "https://drive.google.com/file/d/10-OLP5SNf4Lv32YZLL8rs3QK_CDYubKX/view",
            "note": "Rujukan yang mock-up awal cantumkan: bagian 10.7, Pers. 10.30; 678."
          }
        ],
        "solutionSimulation": {
          "title": "Skema untuk analisis",
          "caption": "Posisi $x$ diukur ke bawah dari tepi atas. Film bertambah tebal sepanjang pelat; perbandingan $h_x$ memakai posisi $x$ dan $16x$ dalam model laminar yang sama.",
          "id": "up3-mc22-review-diagram",
          "type": "heat-transfer-diagram",
          "params": [],
          "playback": false,
          "data": {
            "model": "condensation"
          }
        }
      },
      {
        "kind": "choice",
        "id": "up3-mc23",
        "title": "Memeriksa jenis aliran film",
        "topic": "Kondensasi",
        "difficulty": "menengah",
        "points": 1,
        "prompt": "Pada dasar pelat selebar $b=0{,}50\\,\\mathrm m$, laju kondensat adalah $\\dot m=0{,}0060\\,\\mathrm{kg/s}$ dan viskositas cairan $\\mu_l=0{,}00040\\,\\mathrm{Pa\\,s}$. Gunakan $Re_\\delta=4\\dot m/(\\mu_l b)$. Film tanpa gelombang berlaku untuk $Re_\\delta\\le30$; peralihan ke turbulen selesai sekitar $1800$. Apa hasilnya?",
        "options": [
          {
            "id": "a",
            "label": "$Re_\\delta=30$, tepat di batas film tanpa gelombang.",
            "feedback": "Nilai 30 muncul jika faktor 4 hilang: $\\dot m/(\\mu_lb)=30$. Definisi soal memerlukan empat kali nilai itu.",
            "misconceptionTag": "up3-mc23-a"
          },
          {
            "id": "b",
            "label": "$Re_\\delta=120$, film laminar bergelombang.",
            "feedback": "$4(0{,}0060)/(0{,}00040\\times0{,}50)=120$. Nilai di antara 30 dan 1800 masuk rentang laminar bergelombang."
          },
          {
            "id": "c",
            "label": "$Re_\\delta=1200$, film sudah sepenuhnya turbulen.",
            "feedback": "Nilai 1200 sepuluh kali hasil yang benar. Bahkan 1200 masih di bawah 1800, sehingga label sepenuhnya turbulen juga tidak sesuai.",
            "misconceptionTag": "up3-mc23-c"
          },
          {
            "id": "d",
            "label": "$Re_\\delta=3000$, film laminar tanpa gelombang.",
            "feedback": "Hitungan memberi 120, bukan 3000. Jika nilainya 3000 pun, batas soal menempatkannya di atas rentang film halus, bukan di dalamnya.",
            "misconceptionTag": "up3-mc23-d"
          }
        ],
        "correctOptionId": "b",
        "hint": "Periksa keadaan fisik, definisi besaran, dan rentang rumus yang soal berikan.",
        "explanation": "**Hitung dengan definisi yang soal beri.** Laju kondensat merupakan jumlah pada lebar $b$, sehingga penyebut harus memuat lebar itu.\n\n$$\nRe_\\delta=\\frac{4\\dot m}{\\mu_lb}\n=\\frac{4(0{,}0060)}{(0{,}00040)(0{,}50)}\n=\\frac{0{,}0240}{0{,}00020}=120.\n$$\n\n**Pilih model.** $30<120<1800$: film laminar bergelombang menurut batas soal. Model film halus tidak lagi memenuhi syarat; film ini juga belum sepenuhnya turbulen.\n\n**Cek satuan.** $\\mu_l$ bersatuan $\\mathrm{kg/(m\\,s)}$. Maka $\\mu_lb$ dan $\\dot m$ sama-sama bersatuan $\\mathrm{kg/s}$, jadi Reynolds tak berdimensi.",
        "sources": [
          {
            "label": "Mock-up UP3 Perpan awal · MC23",
            "url": "https://perpan.pages.dev/mock-up3",
            "note": "Data dan model latihan awal. Tutor memperluas analisis dan alasan tiap opsi; pembahasan ini bukan kunci ujian resmi."
          },
          {
            "label": "Bergman, Lavine, Incropera & DeWitt, Fundamentals of Heat and Mass Transfer, 7e",
            "url": "https://drive.google.com/file/d/10-OLP5SNf4Lv32YZLL8rs3QK_CDYubKX/view",
            "note": "Rujukan yang mock-up awal cantumkan: bagian 10.8, Pers. 10.35 sampai 10.36; 679."
          }
        ]
      },
      {
        "kind": "choice",
        "id": "up3-mc24",
        "title": "Laju kondensasi dan kalor laten terkoreksi",
        "topic": "Kondensasi",
        "difficulty": "lanjut",
        "points": 1,
        "prompt": "Gunakan model buku $h_{fg}^{\\prime}=h_{fg}+0{,}68c_{p,l}(T_{sat}-T_s)$ dan $\\dot m=q/h_{fg}^{\\prime}$. Jika $q=10{,}0\\,\\mathrm{kW}$, $h_{fg}=2260\\,\\mathrm{kJ/kg}$, $c_{p,l}=4{,}20\\,\\mathrm{kJ/(kg\\,K)}$, dan $T_{sat}-T_s=20\\,\\mathrm K$, berapa laju kondensat?",
        "options": [
          {
            "id": "a",
            "label": "$0{,}00432\\,\\mathrm{kg/s}$",
            "feedback": "Kalor laten terkoreksi adalah $2317{,}12\\,\\mathrm{kJ/kg}$. Rasio $10/2317{,}12$ memberi $0{,}004316\\,\\mathrm{kg/s}$."
          },
          {
            "id": "b",
            "label": "$0{,}0442\\,\\mathrm{kg/s}$",
            "feedback": "Bahkan tanpa koreksi, $10/2260=0{,}004425\\,\\mathrm{kg/s}$, bukan $0{,}0442$. Opsi ini juga salah satu tempat desimal.",
            "misconceptionTag": "up3-mc24-b"
          },
          {
            "id": "c",
            "label": "$4{,}32\\,\\mathrm{kg/s}$",
            "feedback": "Nilai ini muncul jika memakai daya 10000 W dengan penyebut tetap dalam kJ/kg. Ubah keduanya ke joule atau keduanya ke kilojoule.",
            "misconceptionTag": "up3-mc24-c"
          },
          {
            "id": "d",
            "label": "$0{,}2317\\,\\mathrm{kg/s}$",
            "feedback": "Rasio $h_{fg}^{\\prime}/q$ memiliki satuan s/kg, bukan kg/s. Energi per massa berada di penyebut saat mencari laju massa.",
            "misconceptionTag": "up3-mc24-d"
          }
        ],
        "correctOptionId": "a",
        "hint": "Periksa keadaan fisik, definisi besaran, dan rentang rumus yang soal berikan.",
        "explanation": "**Gunakan koreksi secara konsisten.** Model soal menghitung energi per massa dengan kalor laten terkoreksi:\n\n$$\nh_{fg}^{\\prime}=2260+0{,}68(4{,}20)(20)\n=2317{,}12\\,\\mathrm{kJ/kg}.\n$$\n\nNeraca dengan definisi yang sama memberi\n\n$$\n\\dot m=\\frac{q}{h_{fg}^{\\prime}}\n=\\frac{10{,}0\\,\\mathrm{kJ/s}}{2317{,}12\\,\\mathrm{kJ/kg}}\n=0{,}004316\\,\\mathrm{kg/s}\\approx0{,}00432\\,\\mathrm{kg/s}.\n$$\n\n**Cek.** Tambahan energi $57{,}12\\,\\mathrm{kJ/kg}$ membuat hasil sedikit lebih kecil dari $q/h_{fg}=0{,}004425\\,\\mathrm{kg/s}$. Koreksi ini menghitung pendinginan kondensat dalam pendekatan film yang soal tetapkan, bukan mengubah nilai kalor laten jenuh tabel.",
        "sources": [
          {
            "label": "Mock-up UP3 Perpan awal · MC24",
            "url": "https://perpan.pages.dev/mock-up3",
            "note": "Data dan model latihan awal. Tutor memperluas analisis dan alasan tiap opsi; pembahasan ini bukan kunci ujian resmi."
          },
          {
            "label": "Bergman, Lavine, Incropera & DeWitt, Fundamentals of Heat and Mass Transfer, 7e",
            "url": "https://drive.google.com/file/d/10-OLP5SNf4Lv32YZLL8rs3QK_CDYubKX/view",
            "note": "Rujukan yang mock-up awal cantumkan: bagian 10.7 sampai 10.8, Pers. 10.27 dan 10.34; 678 sampai 679."
          }
        ]
      },
      {
        "kind": "choice",
        "id": "up3-mc25",
        "title": "Pipa yang tersusun vertikal",
        "topic": "Kondensasi",
        "difficulty": "menengah",
        "points": 1,
        "prompt": "Satu kolom terdiri atas 16 pipa horizontal yang sama. Untuk soal ini, gunakan model film menyatu $\\bar h_N=\\bar h_1N^{-1/4}$. Berapa koefisien rata-rata seluruh kolom jika pipa teratas memiliki $\\bar h_1=8000\\,\\mathrm{W/(m^2K)}$?",
        "options": [
          {
            "id": "a",
            "label": "$500\\,\\mathrm{W/(m^2K)}$",
            "feedback": "$8000/16=500$ memakai $N^{-1}$. Soal meminta $N^{-1/4}$, sehingga pembaginya hanya $\\sqrt[4]{16}=2$.",
            "misconceptionTag": "up3-mc25-a"
          },
          {
            "id": "b",
            "label": "$2000\\,\\mathrm{W/(m^2K)}$",
            "feedback": "$8000/4=2000$ memakai akar kuadrat 16. Model meminta akar pangkat empat, yaitu 2.",
            "misconceptionTag": "up3-mc25-b"
          },
          {
            "id": "c",
            "label": "$4000\\,\\mathrm{W/(m^2K)}$",
            "feedback": "Rata-rata kolom adalah $8000/\\sqrt[4]{16}=4000\\,\\mathrm{W/(m^2K)}$. Eksponen mengikuti model yang soal tetapkan."
          },
          {
            "id": "d",
            "label": "$16000\\,\\mathrm{W/(m^2K)}$",
            "feedback": "$8000(16)^{1/4}=16000$ membalik tanda eksponen. Limpahan kondensat menambah tahanan, sehingga rata-rata koefisien turun.",
            "misconceptionTag": "up3-mc25-d"
          }
        ],
        "correctOptionId": "c",
        "hint": "Periksa keadaan fisik, definisi besaran, dan rentang rumus yang soal berikan.",
        "explanation": "**Ikuti eksponen dalam soal.** Model kolom ini memakai $N^{-1/4}$, sehingga\n\n$$\n\\overline h_N=8000(16)^{-1/4}\n=\\frac{8000}{\\sqrt[4]{16}}\n=\\frac{8000}{2}=4000\\,\\mathrm{W/(m^2K)}.\n$$\n\n**Cek model.** Untuk $N=1$, persamaan kembali memberi koefisien satu pipa. Ketika jumlah pipa naik, limpahan kondensat mempertebal film dan menurunkan koefisien rata-rata. Nilai ini bukan koefisien pipa terbawah. Lembar rumus juga memuat korelasi empiris $N^{-1/6}$ untuk model lain; jangan mengganti eksponen yang soal tetapkan.",
        "sources": [
          {
            "label": "Mock-up UP3 Perpan awal · MC25",
            "url": "https://perpan.pages.dev/mock-up3",
            "note": "Data dan model latihan awal. Tutor memperluas analisis dan alasan tiap opsi; pembahasan ini bukan kunci ujian resmi."
          },
          {
            "label": "Bergman, Lavine, Incropera & DeWitt, Fundamentals of Heat and Mass Transfer, 7e",
            "url": "https://drive.google.com/file/d/10-OLP5SNf4Lv32YZLL8rs3QK_CDYubKX/view",
            "note": "Rujukan yang mock-up awal cantumkan: bagian 10.9, Pers. 10.49; 685 sampai 686."
          }
        ],
        "solutionSimulation": {
          "title": "Skema untuk analisis",
          "caption": "Skema menunjukkan arah limpahan kondensat, bukan jumlah pipa secara harfiah. Data soal tetap $N=16$; koreksi rata-rata kolom memakai pangkat minus seperempat.",
          "id": "up3-mc25-review-diagram",
          "type": "heat-transfer-diagram",
          "params": [],
          "playback": false,
          "data": {
            "model": "condensation",
            "variant": "tube-bank"
          }
        }
      },
      {
        "kind": "choice",
        "id": "up3-mc26",
        "title": "Udara di dalam kondensor",
        "topic": "Kondensasi",
        "difficulty": "menengah",
        "points": 1,
        "prompt": "Sebuah kondensor yang semula berisi uap murni mulai kemasukan sedikit udara. Dengan suhu uap dan dinding sebanding, bagaimana pengaruh gas yang tidak mengembun terhadap laju perpindahan panas?",
        "options": [
          {
            "id": "a",
            "label": "Selalu menaikkan laju kalor karena tekanan total bertambah.",
            "feedback": "Kenaikan tekanan saja tidak menghilangkan tahanan lapisan gas.",
            "misconceptionTag": "up3-mc26-a"
          },
          {
            "id": "b",
            "label": "Tidak berpengaruh karena udara tidak mengembun.",
            "feedback": "Gas dapat menghambat uap tanpa ikut mengembun.",
            "misconceptionTag": "up3-mc26-b"
          },
          {
            "id": "c",
            "label": "Menghilangkan kalor laten uap.",
            "feedback": "Uap tetap memiliki kalor laten.",
            "misconceptionTag": "up3-mc26-c"
          },
          {
            "id": "d",
            "label": "Umumnya menurunkan laju kalor karena menambah hambatan perpindahan menuju antarmuka.",
            "feedback": "Betul. Tahanan perpindahan massa dapat menurunkan laju kalor."
          }
        ],
        "correctOptionId": "d",
        "hint": "Periksa keadaan fisik, definisi besaran, dan rentang rumus yang soal berikan.",
        "explanation": "Gas yang tidak mengembun dapat berkumpul di dekat antarmuka. Uap harus melewati campuran gas tersebut sebelum mengembun.\n\nHambatan tambahan ini membuat model uap murni cenderung melebihkan koefisien yang nyata. Besar penurunannya memerlukan informasi campuran dan aliran, sehingga tidak bisa ditetapkan dari suhu saja.",
        "sources": [
          {
            "label": "Mock-up UP3 Perpan awal · MC26",
            "url": "https://perpan.pages.dev/mock-up3",
            "note": "Data dan model latihan awal. Tutor memperluas analisis dan alasan tiap opsi; pembahasan ini bukan kunci ujian resmi."
          },
          {
            "label": "Bergman, Lavine, Incropera & DeWitt, Fundamentals of Heat and Mass Transfer, 7e",
            "url": "https://drive.google.com/file/d/10-OLP5SNf4Lv32YZLL8rs3QK_CDYubKX/view",
            "note": "Rujukan yang mock-up awal cantumkan: bagian 10.7 dan 10.9; 675 sampai 676, 686."
          }
        ]
      },
      {
        "kind": "choice",
        "id": "up3-mc27",
        "title": "Kondensasi di dalam pipa horizontal",
        "topic": "Kondensasi",
        "difficulty": "menengah",
        "points": 1,
        "prompt": "Pada kecepatan uap rendah, cairan mengumpul di bagian bawah pipa horizontal. Mengapa model kondensasi di dalam pipa memakai koefisien korelasi yang lebih kecil daripada model di luar pipa?",
        "options": [
          {
            "id": "a",
            "label": "Bagian bawah yang tergenang kondensat memindahkan panas lebih lemah daripada bagian yang berfilm tipis.",
            "feedback": "Betul. Genangan mengubah geometri film dan tahanannya."
          },
          {
            "id": "b",
            "label": "Panjang pipa tidak lagi memengaruhi luas permukaan.",
            "feedback": "Panjang tetap menentukan luas perpindahan panas.",
            "misconceptionTag": "up3-mc27-b"
          },
          {
            "id": "c",
            "label": "Kalor laten bernilai negatif di dalam pipa.",
            "feedback": "Lokasi tidak membalik tanda kalor laten.",
            "misconceptionTag": "up3-mc27-c"
          },
          {
            "id": "d",
            "label": "Semua aliran di dalam pipa otomatis turbulen.",
            "feedback": "Aliran dalam pipa dapat laminar maupun turbulen.",
            "misconceptionTag": "up3-mc27-d"
          }
        ],
        "correctOptionId": "a",
        "hint": "Periksa keadaan fisik, definisi besaran, dan rentang rumus yang soal berikan.",
        "explanation": "Lapisan kondensat yang menumpuk pada dasar pipa menambah tahanan panas. Dalam batas kecepatan uap rendah, buku memberi $C=0{,}555$ untuk model dalam pipa, dibanding $0{,}729$ untuk luar pipa. Koefisien ini mengikuti bentuk dan asumsi aliran yang berbeda; keduanya tidak boleh saling ditukar.",
        "sources": [
          {
            "label": "Mock-up UP3 Perpan awal · MC27",
            "url": "https://perpan.pages.dev/mock-up3",
            "note": "Data dan model latihan awal. Tutor memperluas analisis dan alasan tiap opsi; pembahasan ini bukan kunci ujian resmi."
          },
          {
            "label": "Bergman, Lavine, Incropera & DeWitt, Fundamentals of Heat and Mass Transfer, 7e",
            "url": "https://drive.google.com/file/d/10-OLP5SNf4Lv32YZLL8rs3QK_CDYubKX/view",
            "note": "Rujukan yang mock-up awal cantumkan: bagian 10.10, Pers. 10.50; 689."
          }
        ]
      },
      {
        "kind": "choice",
        "id": "up3-mc28",
        "title": "Memilih asumsi desain kondensor",
        "topic": "Kondensasi",
        "difficulty": "menengah",
        "points": 1,
        "prompt": "Sebuah lapisan permukaan baru dapat memicu kondensasi tetes. Namun, data ketahanan lapisan terhadap kotoran dan penuaan belum tersedia. Asumsi mana yang paling masuk akal untuk menghitung kemampuan kondensor selama pemakaian panjang?",
        "options": [
          {
            "id": "a",
            "label": "Anggap kondensasi tetes selalu bertahan sepanjang usia alat.",
            "feedback": "Data belum membuktikan manfaat lapisan bertahan sepanjang umur alat.",
            "misconceptionTag": "up3-mc28-a"
          },
          {
            "id": "b",
            "label": "Gunakan kondensasi film sebagai dasar, lalu nilai peningkatan akibat lapisan secara terpisah.",
            "feedback": "Betul. Pisahkan manfaat yang sudah terbukti dari manfaat jangka panjang yang belum diuji."
          },
          {
            "id": "c",
            "label": "Hilangkan semua tahanan selain tahanan kondensasi.",
            "feedback": "Tahanan dinding dan sisi pendingin tetap berperan.",
            "misconceptionTag": "up3-mc28-c"
          },
          {
            "id": "d",
            "label": "Pakai koefisien tak hingga karena tetes segera jatuh.",
            "feedback": "Tetes yang jatuh tidak membuat koefisien tak hingga.",
            "misconceptionTag": "up3-mc28-d"
          }
        ],
        "correctOptionId": "b",
        "hint": "Periksa keadaan fisik, definisi besaran, dan rentang rumus yang soal berikan.",
        "explanation": "Kondensasi tetes sering memberi koefisien tinggi, tetapi lapisan pemicunya dapat melemah. Dasar perhitungan film memberi perkiraan yang lebih hati-hati saat daya tahan lapisan belum terbukti. Jika peningkatan sudah diuji, kita dapat memasukkannya bersama batas pemakaian dan tahanan lain dalam alat.",
        "sources": [
          {
            "label": "Mock-up UP3 Perpan awal · MC28",
            "url": "https://perpan.pages.dev/mock-up3",
            "note": "Data dan model latihan awal. Tutor memperluas analisis dan alasan tiap opsi; pembahasan ini bukan kunci ujian resmi."
          },
          {
            "label": "Bergman, Lavine, Incropera & DeWitt, Fundamentals of Heat and Mass Transfer, 7e",
            "url": "https://drive.google.com/file/d/10-OLP5SNf4Lv32YZLL8rs3QK_CDYubKX/view",
            "note": "Rujukan yang mock-up awal cantumkan: bagian 10.6 dan 10.11; 674 sampai 675, 690."
          }
        ]
      },
      {
        "kind": "choice",
        "id": "up3-mc29",
        "title": "Memilih kapasitas panas minimum",
        "topic": "Penukar kalor",
        "difficulty": "menengah",
        "points": 1,
        "prompt": "Aliran panas memiliki $\\dot m_h=0{,}60\\,\\mathrm{kg/s}$, $c_{p,h}=2000\\,\\mathrm{J/(kg\\,K)}$. Aliran dingin memiliki $\\dot m_c=0{,}40\\,\\mathrm{kg/s}$, $c_{p,c}=4200\\,\\mathrm{J/(kg\\,K)}$. Berapa $C_{min}$?",
        "options": [
          {
            "id": "a",
            "label": "$0{,}40\\,\\mathrm{kg/s}$, pada aliran dingin.",
            "feedback": "$0{,}40\\,\\mathrm{kg/s}$ hanya laju massa dingin. Kapasitas panas aliran memerlukan hasil kali dengan $c_p$ dan satuan W/K.",
            "misconceptionTag": "up3-mc29-a"
          },
          {
            "id": "b",
            "label": "$1200\\,\\mathrm{W/K}$, pada aliran panas.",
            "feedback": "Sisi panas memberi $0{,}60(2000)=1200\\,\\mathrm{W/K}$, lebih kecil dari sisi dingin $1680\\,\\mathrm{W/K}$."
          },
          {
            "id": "c",
            "label": "$1680\\,\\mathrm{W/K}$, pada aliran dingin.",
            "feedback": "$1680\\,\\mathrm{W/K}$ benar untuk $C_c$, tetapi itu nilai maksimum dari dua kapasitas, bukan minimum.",
            "misconceptionTag": "up3-mc29-c"
          },
          {
            "id": "d",
            "label": "$2880\\,\\mathrm{W/K}$, dari jumlah keduanya.",
            "feedback": "$2880=1200+1680\\,\\mathrm{W/K}$ menjumlahkan kapasitas. Definisi $C_{min}$ memilih yang lebih kecil, tidak menjumlahkannya.",
            "misconceptionTag": "up3-mc29-d"
          }
        ],
        "correctOptionId": "b",
        "hint": "Periksa keadaan fisik, definisi besaran, dan rentang rumus yang soal berikan.",
        "explanation": "**Cari kapasitas panas aliran, bukan laju massa minimum.** Untuk aliran satu fase, $C=\\dot m c_p$, sehingga\n\n$$\nC_h=(0{,}60)(2000)=1200\\,\\mathrm{W/K},\n\\qquad C_c=(0{,}40)(4200)=1680\\,\\mathrm{W/K}.\n$$\n\nJadi $C_{min}=1200\\,\\mathrm{W/K}$ pada aliran panas.\n\n**Cek.** Satuan $(\\mathrm{kg/s})(\\mathrm{J/(kg\\,K)})=\\mathrm{W/K}$. Untuk kalor yang sama, $|\\Delta T|=q/C$; aliran dengan $C$ lebih kecil berubah suhu lebih besar. Laju massa dingin lebih kecil, tetapi kalor jenisnya cukup besar sehingga kapasitasnya justru lebih tinggi.",
        "sources": [
          {
            "label": "Mock-up UP3 Perpan awal · MC29",
            "url": "https://perpan.pages.dev/mock-up3",
            "note": "Data dan model latihan awal. Tutor memperluas analisis dan alasan tiap opsi; pembahasan ini bukan kunci ujian resmi."
          },
          {
            "label": "Bergman, Lavine, Incropera & DeWitt, Fundamentals of Heat and Mass Transfer, 7e",
            "url": "https://drive.google.com/file/d/10-OLP5SNf4Lv32YZLL8rs3QK_CDYubKX/view",
            "note": "Rujukan yang mock-up awal cantumkan: bagian 11.4.1; 722 sampai 723."
          }
        ]
      },
      {
        "kind": "choice",
        "id": "up3-mc30",
        "title": "Batas laju kalor",
        "topic": "Penukar kalor",
        "difficulty": "menengah",
        "points": 1,
        "prompt": "Penukar kalor tanpa perubahan fase memiliki $C_{min}=1200\\,\\mathrm{W/K}$, suhu masuk panas $100^\\circ\\mathrm C$, dan suhu masuk dingin $20^\\circ\\mathrm C$. Berapa $q_{max}$ yang dipakai dalam definisi efektivitas?",
        "options": [
          {
            "id": "a",
            "label": "$24\\,\\mathrm{kW}$",
            "feedback": "$1200(20)=24\\,\\mathrm{kW}$ memakai suhu masuk dingin saja. Batas kalor memakai beda suhu masuk $100-20=80\\,\\mathrm K$.",
            "misconceptionTag": "up3-mc30-a"
          },
          {
            "id": "b",
            "label": "$80\\,\\mathrm{kW}$",
            "feedback": "Angka 80 adalah beda suhu dalam kelvin, bukan daya. Kalikan dengan $1200\\,\\mathrm{W/K}$ untuk memperoleh $96000\\,\\mathrm W$.",
            "misconceptionTag": "up3-mc30-b"
          },
          {
            "id": "c",
            "label": "$96\\,\\mathrm{kW}$",
            "feedback": "$1200(100-20)=96000\\,\\mathrm W=96\\,\\mathrm{kW}$. Ini batas definisi efektivitas, bukan kalor aktual yang sudah diketahui."
          },
          {
            "id": "d",
            "label": "$120\\,\\mathrm{kW}$",
            "feedback": "$1200(100)=120\\,\\mathrm{kW}$ menganggap acuan dingin $0\\,^{\\circ}\\mathrm C$. Suhu masuk dingin yang benar adalah $20\\,^{\\circ}\\mathrm C$.",
            "misconceptionTag": "up3-mc30-d"
          }
        ],
        "correctOptionId": "c",
        "hint": "Periksa keadaan fisik, definisi besaran, dan rentang rumus yang soal berikan.",
        "explanation": "**Tentukan batas dari suhu masuk.** Dalam definisi efektivitas, aliran berkapasitas minimum paling jauh dapat berubah suhu sebesar beda kedua suhu masuk.\n\n$$\nq_{max}=C_{min}(T_{h,i}-T_{c,i})\n=(1200\\,\\mathrm{W/K})(100-20)\\,\\mathrm K\n=96000\\,\\mathrm W=96\\,\\mathrm{kW}.\n$$\n\n**Cek.** Suhu Celsius boleh dikurangkan karena selisih $80\\,^{\\circ}\\mathrm C$ sama dengan $80\\,\\mathrm K$. Hasil ini batas teoretis untuk definisi efektivitas. Kalor aktual masih memerlukan $\\varepsilon$: $q=\\varepsilon q_{max}\\le q_{max}$.",
        "sources": [
          {
            "label": "Mock-up UP3 Perpan awal · MC30",
            "url": "https://perpan.pages.dev/mock-up3",
            "note": "Data dan model latihan awal. Tutor memperluas analisis dan alasan tiap opsi; pembahasan ini bukan kunci ujian resmi."
          },
          {
            "label": "Bergman, Lavine, Incropera & DeWitt, Fundamentals of Heat and Mass Transfer, 7e",
            "url": "https://drive.google.com/file/d/10-OLP5SNf4Lv32YZLL8rs3QK_CDYubKX/view",
            "note": "Rujukan yang mock-up awal cantumkan: bagian 11.4.1, Pers. 11.19; 722 sampai 723."
          }
        ]
      },
      {
        "kind": "choice",
        "id": "up3-mc31",
        "title": "Dua beda suhu ujung sama",
        "topic": "Penukar kalor",
        "difficulty": "menengah",
        "points": 1,
        "prompt": "Pada suatu penukar kalor, $\\Delta T_1=\\Delta T_2=40\\,\\mathrm K$. Berapa beda suhu rata-rata logaritmik, $\\Delta T_{lm}$?",
        "options": [
          {
            "id": "a",
            "label": "$0\\,\\mathrm K$",
            "feedback": "Pembilang nol datang bersama penyebut nol. Bentuk $0/0$ perlu limit; beda suhu penggeraknya tetap 40 K.",
            "misconceptionTag": "up3-mc31-a"
          },
          {
            "id": "b",
            "label": "$20\\,\\mathrm K$",
            "feedback": "Rata-rata dari beda suhu yang sama bukan setengah nilainya. Bahkan rata-rata aritmetika dua nilai 40 tetap 40.",
            "misconceptionTag": "up3-mc31-b"
          },
          {
            "id": "c",
            "label": "$80\\,\\mathrm K$",
            "feedback": "Angka 80 menjumlahkan dua beda suhu ujung. LMTD merupakan rata-rata, sehingga tidak dapat melampaui keduanya.",
            "misconceptionTag": "up3-mc31-c"
          },
          {
            "id": "d",
            "label": "$40\\,\\mathrm K$",
            "feedback": "Limit LMTD saat kedua beda suhu sama memberi nilai bersama, yaitu 40 K. Hasil sesuai beda suhu yang konstan sepanjang alat."
          }
        ],
        "correctOptionId": "d",
        "hint": "Periksa keadaan fisik, definisi besaran, dan rentang rumus yang soal berikan.",
        "explanation": "**Tangani bentuk tak tentu.** Tulis $\\Delta T_1=a$ dan $\\Delta T_2=a+\\delta$. Maka\n\n$$\n\\Delta T_{lm}=\\frac{\\delta}{\\ln(1+\\delta/a)}.\n$$\n\nSaat $\\delta\\to0$, $\\ln(1+\\delta/a)\\sim\\delta/a$, sehingga $\\Delta T_{lm}\\to a=40\\,\\mathrm K$.\n\n**Cek fisik.** Jika beda suhu tidak berubah sepanjang alat, rata-ratanya sama dengan beda itu. Bentuk $0/0$ menandai perlunya limit, bukan kalor nol. Secara umum, LMTD berada di antara kedua beda suhu ujung yang positif.",
        "sources": [
          {
            "label": "Mock-up UP3 Perpan awal · MC31",
            "url": "https://perpan.pages.dev/mock-up3",
            "note": "Data dan model latihan awal. Tutor memperluas analisis dan alasan tiap opsi; pembahasan ini bukan kunci ujian resmi."
          },
          {
            "label": "Bergman, Lavine, Incropera & DeWitt, Fundamentals of Heat and Mass Transfer, 7e",
            "url": "https://drive.google.com/file/d/10-OLP5SNf4Lv32YZLL8rs3QK_CDYubKX/view",
            "note": "Rujukan yang mock-up awal cantumkan: bagian 11.3.3; 715 sampai 717."
          }
        ]
      },
      {
        "kind": "choice",
        "id": "up3-mc32",
        "title": "Memasangkan suhu ujung",
        "topic": "Penukar kalor",
        "difficulty": "lanjut",
        "points": 1,
        "prompt": "Aliran berlawanan arah memiliki $T_{h,i}=100$, $T_{h,o}=70$, $T_{c,i}=20$, dan $T_{c,o}=60$, semuanya dalam $^\\circ\\mathrm C$. Pasangan beda suhu dan LMTD mana yang benar?",
        "options": [
          {
            "id": "a",
            "label": "$40$ dan $50\\,\\mathrm K$; LMTD $44{,}81\\,\\mathrm K$.",
            "feedback": "Pasangan ujung counterflow adalah $100-60=40$ dan $70-20=50$ K. LMTD $44{,}81$ K berada di antara keduanya."
          },
          {
            "id": "b",
            "label": "$80$ dan $10\\,\\mathrm K$; LMTD $33{,}66\\,\\mathrm K$.",
            "feedback": "$100-20$ dan $70-60$ memasangkan kedua inlet serta kedua outlet. Itu susunan searah, bukan susunan berlawanan pada soal.",
            "misconceptionTag": "up3-mc32-b"
          },
          {
            "id": "c",
            "label": "$30$ dan $40\\,\\mathrm K$; LMTD $34{,}76\\,\\mathrm K$.",
            "feedback": "$100-70$ dan $60-20$ adalah perubahan suhu masing-masing aliran. Keduanya bukan beda suhu antardua fluida pada lokasi yang sama.",
            "misconceptionTag": "up3-mc32-c"
          },
          {
            "id": "d",
            "label": "$100$ dan $70\\,\\mathrm K$; LMTD $84{,}11\\,\\mathrm K$.",
            "feedback": "Angka 100 dan 70 adalah suhu aliran panas, bukan beda suhu. Suhu dingin harus masuk pada kedua pasangan ujung.",
            "misconceptionTag": "up3-mc32-d"
          }
        ],
        "correctOptionId": "a",
        "hint": "Periksa keadaan fisik, definisi besaran, dan rentang rumus yang soal berikan.",
        "explanation": "**Pasangkan dua suhu pada ujung fisik yang sama.** Pada aliran berlawanan, masuk panas bertemu keluar dingin, sedangkan keluar panas bertemu masuk dingin:\n\n$$\n\\Delta T_1=100-60=40\\,\\mathrm K,\n\\qquad\\Delta T_2=70-20=50\\,\\mathrm K.\n$$\n\nLalu\n\n$$\n\\Delta T_{lm}=\\frac{40-50}{\\ln(40/50)}=44{,}81\\,\\mathrm K.\n$$\n\n**Cek.** Pembilang dan penyebut sama-sama negatif, sehingga hasil positif. Nilai $44{,}81\\,\\mathrm K$ berada di antara 40 dan 50 K. Menukar indeks 1 dan 2 memberi hasil yang sama. Perubahan suhu dalam satu aliran berguna untuk neraca energi, bukan untuk beda suhu penggerak antardua aliran.",
        "sources": [
          {
            "label": "Mock-up UP3 Perpan awal · MC32",
            "url": "https://perpan.pages.dev/mock-up3",
            "note": "Data dan model latihan awal. Tutor memperluas analisis dan alasan tiap opsi; pembahasan ini bukan kunci ujian resmi."
          },
          {
            "label": "Bergman, Lavine, Incropera & DeWitt, Fundamentals of Heat and Mass Transfer, 7e",
            "url": "https://drive.google.com/file/d/10-OLP5SNf4Lv32YZLL8rs3QK_CDYubKX/view",
            "note": "Rujukan yang mock-up awal cantumkan: bagian 11.3.2; 714 sampai 715."
          }
        ],
        "solutionSimulation": {
          "title": "Skema untuk analisis",
          "caption": "Aliran panas masuk dari kiri, sedangkan aliran dingin masuk dari kanan. Pasangkan dua suhu pada ujung fisik yang sama sebelum menghitung LMTD.",
          "id": "up3-mc32-review-diagram",
          "type": "heat-transfer-diagram",
          "params": [],
          "playback": false,
          "data": {
            "model": "exchanger"
          }
        }
      },
      {
        "kind": "choice",
        "id": "up3-mc33",
        "title": "Kondensor dan kapasitas panas",
        "topic": "Penukar kalor",
        "difficulty": "menengah",
        "points": 1,
        "prompt": "Satu sisi alat berisi uap jenuh yang mengembun pada suhu tetap; sisi lain berisi air tanpa perubahan fase. Dengan $C_r\\to0$, berlaku $\\varepsilon=1-e^{-NTU}$. Berapa efektivitas untuk $NTU=2$?",
        "options": [
          {
            "id": "a",
            "label": "$0{,}500$",
            "feedback": "$0{,}500$ tidak memenuhi persamaan: $e^{-2}\\approx0{,}1353$, jadi $1-e^{-2}\\approx0{,}8647$.",
            "misconceptionTag": "up3-mc33-a"
          },
          {
            "id": "b",
            "label": "$0{,}667$",
            "feedback": "$0{,}667=2/(1+2)$ memakai limit counterflow $C_r=1$. Sisi perubahan fase pada soal justru memberi $C_r\\to0$.",
            "misconceptionTag": "up3-mc33-b"
          },
          {
            "id": "c",
            "label": "$0{,}865$",
            "feedback": "$1-e^{-2}=0{,}8647\\approx0{,}865$. Nilainya di antara nol dan satu, sesuai batas efektivitas."
          },
          {
            "id": "d",
            "label": "$1{,}135$",
            "feedback": "Angka $1{,}135$ menyerupai $1+e^{-2}$. Persamaan memakai tanda minus; tanda plus juga memberi efektivitas di atas satu.",
            "misconceptionTag": "up3-mc33-d"
          }
        ],
        "correctOptionId": "c",
        "hint": "Periksa keadaan fisik, definisi besaran, dan rentang rumus yang soal berikan.",
        "explanation": "**Pilih batas perubahan fase.** Sisi yang mengembun memindahkan kalor pada suhu hampir tetap. Dalam model efektivitas, kapasitas panas aliran efektifnya sangat besar, sehingga $C_{min}$ berasal dari air dan $C_r\\to0$.\n\n$$\n\\varepsilon=1-e^{-NTU}=1-e^{-2}=1-0{,}1353=0{,}8647\\approx0{,}865.\n$$\n\n**Cek.** $0<\\varepsilon<1$ untuk $NTU>0$; saat $NTU\\to0$, $\\varepsilon\\to0$, dan saat $NTU\\to\\infty$, $\\varepsilon\\to1$. Kapasitas efektif yang sangat besar bukan berarti kalor jenis bahan secara harfiah tak hingga.",
        "sources": [
          {
            "label": "Mock-up UP3 Perpan awal · MC33",
            "url": "https://perpan.pages.dev/mock-up3",
            "note": "Data dan model latihan awal. Tutor memperluas analisis dan alasan tiap opsi; pembahasan ini bukan kunci ujian resmi."
          },
          {
            "label": "Bergman, Lavine, Incropera & DeWitt, Fundamentals of Heat and Mass Transfer, 7e",
            "url": "https://drive.google.com/file/d/10-OLP5SNf4Lv32YZLL8rs3QK_CDYubKX/view",
            "note": "Rujukan yang mock-up awal cantumkan: bagian 11.3.3 dan 11.4.2; 715 sampai 717, 725."
          }
        ],
        "solutionSimulation": {
          "title": "Skema untuk analisis",
          "caption": "Sisi uap tetap pada suhu jenuh selama perubahan fase. Suhu air pendingin naik; sisi air menentukan kapasitas panas aliran minimum.",
          "id": "up3-mc33-review-diagram",
          "type": "heat-transfer-diagram",
          "params": [],
          "playback": false,
          "data": {
            "model": "condenser"
          }
        }
      },
      {
        "kind": "choice",
        "id": "up3-mc34",
        "title": "Dampak kerak terhadap koefisien menyeluruh",
        "topic": "Penukar kalor",
        "difficulty": "menengah",
        "points": 1,
        "prompt": "Koefisien penukar kalor bersih adalah $U_{bersih}=800\\,\\mathrm{W/(m^2K)}$. Setelah pemakaian, jumlah tahanan kerak pada basis luas yang sama adalah $R_f^{\\prime\\prime}=0{,}00050\\,\\mathrm{m^2K/W}$. Berapa koefisien yang baru?",
        "options": [
          {
            "id": "a",
            "label": "$1300\\,\\mathrm{W/(m^2K)}$",
            "feedback": "Kerak menambah tahanan, jadi $U$ harus turun dari 800. Nilai 1300 berlawanan dengan arah pengaruh fisiknya.",
            "misconceptionTag": "up3-mc34-a"
          },
          {
            "id": "b",
            "label": "$571{,}4\\,\\mathrm{W/(m^2K)}$",
            "feedback": "Tahanan total $1/800+0{,}00050=0{,}00175\\,\\mathrm{m^2K/W}$. Kebalikannya adalah $571{,}4\\,\\mathrm{W/(m^2K)}$."
          },
          {
            "id": "c",
            "label": "$799{,}9995\\,\\mathrm{W/(m^2K)}$",
            "feedback": "Pengurangan $800-0{,}00050$ mencampur koefisien W/(m²K) dengan tahanan m²K/W. Jumlahkan $R_f^{\\prime\\prime}$ dengan $1/U$, bukan dengan $U$.",
            "misconceptionTag": "up3-mc34-c"
          },
          {
            "id": "d",
            "label": "$400\\,\\mathrm{W/(m^2K)}$",
            "feedback": "$U$ akan setengah jika tahanan baru sama dengan tahanan bersih $0{,}00125\\,\\mathrm{m^2K/W}$. Tambahan soal hanya $0{,}00050$.",
            "misconceptionTag": "up3-mc34-d"
          }
        ],
        "correctOptionId": "b",
        "hint": "Periksa keadaan fisik, definisi besaran, dan rentang rumus yang soal berikan.",
        "explanation": "**Jumlahkan tahanan pada basis luas yang sama.** Tahanan bersih per luas adalah $1/U_{bersih}$. Kerak menambahnya secara seri:\n\n$$\n\\frac1{U_{kotor}}=\\frac1{800}+0{,}00050\n=0{,}00125+0{,}00050=0{,}00175\\,\\mathrm{m^2K/W},\n$$\n\n$$\nU_{kotor}=\\frac1{0{,}00175}=571{,}4\\,\\mathrm{W/(m^2K)}.\n$$\n\n**Cek.** Tahanan naik 40%, sehingga $U$ menjadi $1/1{,}40=0{,}714$ kali nilai bersih. Hasil harus lebih kecil dari 800, tetapi tidak otomatis setengah. Jangan mengurangi $U$ dengan $R_f^{\\prime\\prime}$ karena satuannya berbeda.",
        "sources": [
          {
            "label": "Mock-up UP3 Perpan awal · MC34",
            "url": "https://perpan.pages.dev/mock-up3",
            "note": "Data dan model latihan awal. Tutor memperluas analisis dan alasan tiap opsi; pembahasan ini bukan kunci ujian resmi."
          },
          {
            "label": "Bergman, Lavine, Incropera & DeWitt, Fundamentals of Heat and Mass Transfer, 7e",
            "url": "https://drive.google.com/file/d/10-OLP5SNf4Lv32YZLL8rs3QK_CDYubKX/view",
            "note": "Rujukan yang mock-up awal cantumkan: bagian 11.2; 708 sampai 711."
          }
        ]
      },
      {
        "kind": "choice",
        "id": "up3-mc35",
        "title": "Basis luas di dalam dan di luar pipa",
        "topic": "Penukar kalor",
        "difficulty": "menengah",
        "points": 1,
        "prompt": "Untuk sebuah pipa penukar kalor, luas dalam $A_i$ berbeda dari luas luar $A_o$. Hubungan mana yang benar jika $U_i$ memakai luas dalam dan $U_o$ memakai luas luar?",
        "options": [
          {
            "id": "a",
            "label": "$U_i=U_o$ untuk semua ketebalan.",
            "feedback": "$U_i=U_o$ hanya tepat jika luas acuannya sama, atau menjadi pendekatan saat beda luas dapat diabaikan. Soal menyatakan luas berbeda.",
            "misconceptionTag": "up3-mc35-a"
          },
          {
            "id": "b",
            "label": "$U_i/A_i=U_o/A_o$.",
            "feedback": "Konduktansi total adalah $UA$ dengan satuan W/K. Besaran $U/A$ tidak mewakili kebalikan tahanan total.",
            "misconceptionTag": "up3-mc35-b"
          },
          {
            "id": "c",
            "label": "$U_iA_o=U_oA_i$.",
            "feedback": "Pasangan silang membalik hubungan luas. Koefisien berdasarkan luas dalam harus dikalikan luas dalam, begitu pula sisi luar.",
            "misconceptionTag": "up3-mc35-c"
          },
          {
            "id": "d",
            "label": "$U_iA_i=U_oA_o$.",
            "feedback": "Kedua hasil kali mewakili konduktansi alat yang sama: $U_iA_i=U_oA_o=1/R_{total}$. Mengganti basis luas tidak mengubah kalor."
          }
        ],
        "correctOptionId": "d",
        "hint": "Periksa keadaan fisik, definisi besaran, dan rentang rumus yang soal berikan.",
        "explanation": "**Pertahankan laju kalor yang sama.** Mengganti luas acuan tidak mengubah alat, tahanan total, atau beda suhu penggeraknya. Untuk kedua basis luas, kita dapat menulis\n\n$$\nq=U_iA_i\\Delta T=U_oA_o\\Delta T=\\frac{\\Delta T}{R_{total}},\n$$\n\nmaka $U_iA_i=U_oA_o=1/R_{total}$.\n\n**Cek.** Hasil kali $UA$ bersatuan $\\mathrm{W/K}$, sama dengan konduktansi total. Untuk pipa dengan $A_o>A_i$, hubungan ini memberi $U_i/U_o=A_o/A_i>1$. Jadi nilai $U$ dapat berbeda walau menggambarkan laju kalor yang sama.",
        "sources": [
          {
            "label": "Mock-up UP3 Perpan awal · MC35",
            "url": "https://perpan.pages.dev/mock-up3",
            "note": "Data dan model latihan awal. Tutor memperluas analisis dan alasan tiap opsi; pembahasan ini bukan kunci ujian resmi."
          },
          {
            "label": "Bergman, Lavine, Incropera & DeWitt, Fundamentals of Heat and Mass Transfer, 7e",
            "url": "https://drive.google.com/file/d/10-OLP5SNf4Lv32YZLL8rs3QK_CDYubKX/view",
            "note": "Rujukan yang mock-up awal cantumkan: bagian 11.2, Pers. 11.1; 708 sampai 710."
          }
        ]
      },
      {
        "kind": "choice",
        "id": "up3-mc36",
        "title": "Suhu keluar aliran dingin lebih tinggi",
        "topic": "Penukar kalor",
        "difficulty": "lanjut",
        "points": 1,
        "prompt": "Aliran berlawanan arah memiliki $C_h=1500\\,\\mathrm{W/K}$, $C_c=1000\\,\\mathrm{W/K}$, $T_{h,i}=100$, $T_{h,o}=60$, $T_{c,i}=20$, dan $T_{c,o}=80$, dalam $^\\circ\\mathrm C$. Apakah data ini mungkin secara termal?",
        "options": [
          {
            "id": "a",
            "label": "Ya; kedua neraca memberi 60 kW dan beda suhu pada kedua ujung tetap positif.",
            "feedback": "Kedua neraca memberi 60 kW. Beda suhu ujung tetap 20 dan 40 K, sehingga data cocok dengan kalor dari panas ke dingin."
          },
          {
            "id": "b",
            "label": "Tidak; suhu keluar dingin selalu harus lebih kecil dari suhu keluar panas.",
            "feedback": "Dua keluaran counterflow berada pada ujung berbeda. Beda suhu dua aliran pada lokasi yang sama harus positif. Kedua keluaran berada pada lokasi berbeda.",
            "misconceptionTag": "up3-mc36-b"
          },
          {
            "id": "c",
            "label": "Ya, tetapi hanya jika kalor mengalir dari dingin ke panas.",
            "feedback": "Pada setiap ujung, aliran panas masih lebih panas dari aliran dingin. Kedua beda suhu positif tidak memerlukan kalor dari dingin ke panas.",
            "misconceptionTag": "up3-mc36-c"
          },
          {
            "id": "d",
            "label": "Tidak; efektivitasnya melebihi satu.",
            "feedback": "$q_{max}=1000(100-20)=80$ kW dan $q=60$ kW, sehingga $\\varepsilon=0{,}75$, bukan lebih dari satu.",
            "misconceptionTag": "up3-mc36-d"
          }
        ],
        "correctOptionId": "a",
        "hint": "Periksa keadaan fisik, definisi besaran, dan rentang rumus yang soal berikan.",
        "explanation": "**1. Cek neraca energi.** Pada alat tanpa rugi panas,\n\n$$\nq_h=1500(100-60)=60000\\,\\mathrm W,\n\\qquad q_c=1000(80-20)=60000\\,\\mathrm W.\n$$\n\n**2. Cek arah kalor lokal.** Untuk aliran berlawanan, beda suhu pada kedua ujung adalah $100-80=20\\,\\mathrm K$ dan $60-20=40\\,\\mathrm K$. Keduanya positif, jadi kalor tetap mengalir dari panas ke dingin.\n\n**3. Cek batas.** $q_{max}=1000(100-20)=80000\\,\\mathrm W$, sehingga $\\varepsilon=60000/80000=0{,}75<1$. Data memenuhi ketiga cek. Suhu keluar dingin boleh lebih tinggi dari suhu keluar panas karena kedua keluaran berada pada ujung alat yang berbeda.",
        "sources": [
          {
            "label": "Mock-up UP3 Perpan awal · MC36",
            "url": "https://perpan.pages.dev/mock-up3",
            "note": "Data dan model latihan awal. Tutor memperluas analisis dan alasan tiap opsi; pembahasan ini bukan kunci ujian resmi."
          },
          {
            "label": "Bergman, Lavine, Incropera & DeWitt, Fundamentals of Heat and Mass Transfer, 7e",
            "url": "https://drive.google.com/file/d/10-OLP5SNf4Lv32YZLL8rs3QK_CDYubKX/view",
            "note": "Rujukan yang mock-up awal cantumkan: bagian 11.3.2 dan 11.4.1; 714 sampai 715, 722 sampai 723."
          }
        ],
        "solutionSimulation": {
          "title": "Skema untuk analisis",
          "caption": "Kedua keluaran berada pada ujung berbeda. Bandingkan suhu panas dan dingin pada ujung yang sama untuk memeriksa arah kalor.",
          "id": "up3-mc36-review-diagram",
          "type": "heat-transfer-diagram",
          "params": [],
          "playback": false,
          "data": {
            "model": "exchanger"
          }
        }
      },
      {
        "kind": "choice",
        "id": "up3-mc37",
        "title": "Memilih metode analisis",
        "topic": "Penukar kalor",
        "difficulty": "lanjut",
        "points": 1,
        "prompt": "Luas alat, $U$, kedua suhu masuk, laju massa, dan kalor jenis sudah diketahui. Kedua suhu keluar belum diketahui. Metode mana yang paling langsung memberi laju kalor untuk kedua fluida yang tetap satu fase?",
        "options": [
          {
            "id": "a",
            "label": "LMTD tanpa menghitung suhu keluar atau iterasi.",
            "feedback": "Beda suhu pada kedua ujung belum diketahui.",
            "misconceptionTag": "up3-mc37-a"
          },
          {
            "id": "b",
            "label": "Metode efektivitas-NTU dengan memilih hubungan sesuai susunan aliran.",
            "feedback": "Betul. Data ini langsung memberi NTU dan rasio kapasitas."
          },
          {
            "id": "c",
            "label": "Hukum pendinginan Newton dengan memakai selisih suhu masuk sebagai rata-rata tepat.",
            "feedback": "Selisih suhu masuk belum menjadi rata-rata sepanjang alat.",
            "misconceptionTag": "up3-mc37-c"
          },
          {
            "id": "d",
            "label": "Mengambil rata-rata aritmetika kedua suhu masuk.",
            "feedback": "Rata-rata dua suhu masuk tidak memberi beda suhu penggerak.",
            "misconceptionTag": "up3-mc37-d"
          }
        ],
        "correctOptionId": "b",
        "hint": "Periksa keadaan fisik, definisi besaran, dan rentang rumus yang soal berikan.",
        "explanation": "Data $U$ dan luas memberi $UA$; data aliran memberi $C_{min}$ dan $C_r$. Dari $NTU=UA/C_{min}$, kita memperoleh efektivitas lalu laju kalor dan suhu keluar. LMTD tetap dapat dipakai bersama persamaan lain, tetapi biasanya memerlukan penyelesaian berulang saat suhu keluar belum tersedia.",
        "sources": [
          {
            "label": "Mock-up UP3 Perpan awal · MC37",
            "url": "https://perpan.pages.dev/mock-up3",
            "note": "Data dan model latihan awal. Tutor memperluas analisis dan alasan tiap opsi; pembahasan ini bukan kunci ujian resmi."
          },
          {
            "label": "Bergman, Lavine, Incropera & DeWitt, Fundamentals of Heat and Mass Transfer, 7e",
            "url": "https://drive.google.com/file/d/10-OLP5SNf4Lv32YZLL8rs3QK_CDYubKX/view",
            "note": "Rujukan yang mock-up awal cantumkan: bagian 11.4 sampai 11.5; 722 sampai 739."
          }
        ]
      },
      {
        "kind": "choice",
        "id": "up3-mc38",
        "title": "Kapasitas kedua aliran sama",
        "topic": "Penukar kalor",
        "difficulty": "menengah",
        "points": 1,
        "prompt": "Dua aliran pada penukar kalor berlawanan arah memiliki kapasitas panas sama, $C_r=1$. Gunakan hubungan batas $\\varepsilon=NTU/(1+NTU)$. Berapa efektivitas untuk $NTU=2$?",
        "options": [
          {
            "id": "a",
            "label": "$1/3$",
            "feedback": "Nilai $1/3$ memakai pembilang 1. Pembilang persamaan adalah $NTU=2$.",
            "misconceptionTag": "up3-mc38-a"
          },
          {
            "id": "b",
            "label": "$1/2$",
            "feedback": "Pada $NTU=2$, penyebutnya $1+2=3$, bukan 4. Hasilnya $2/3$, bukan $1/2$.",
            "misconceptionTag": "up3-mc38-b"
          },
          {
            "id": "c",
            "label": "$2/3$",
            "feedback": "Masukkan $NTU=2$ ke limit $C_r=1$: $\\varepsilon=2/(1+2)=2/3$."
          },
          {
            "id": "d",
            "label": "$1$",
            "feedback": "Nilai 1 baru tercapai sebagai limit $NTU\\to\\infty$ pada model ini. Luas hingga dengan $NTU=2$ masih memberi efektivitas di bawah satu.",
            "misconceptionTag": "up3-mc38-d"
          }
        ],
        "correctOptionId": "c",
        "hint": "Periksa keadaan fisik, definisi besaran, dan rentang rumus yang soal berikan.",
        "explanation": "**Pakai limit untuk kapasitas sama.** Persamaan umum aliran berlawanan memberi bentuk $0/0$ saat $C_r=1$. Hubungan batas yang soal sediakan memberi\n\n$$\n\\varepsilon=\\frac{NTU}{1+NTU}=\\frac2{1+2}=\\frac23\\approx0{,}667.\n$$\n\n**Cek.** Efektivitas tetap di bawah satu pada $NTU$ berhingga. Dengan $C_h=C_c$, neraca $C_h|\\Delta T_h|=C_c\\Delta T_c$ juga memberi perubahan suhu kedua aliran yang sama besar. Kapasitas sama tidak berarti perpindahan kalor sempurna.",
        "sources": [
          {
            "label": "Mock-up UP3 Perpan awal · MC38",
            "url": "https://perpan.pages.dev/mock-up3",
            "note": "Data dan model latihan awal. Tutor memperluas analisis dan alasan tiap opsi; pembahasan ini bukan kunci ujian resmi."
          },
          {
            "label": "Bergman, Lavine, Incropera & DeWitt, Fundamentals of Heat and Mass Transfer, 7e",
            "url": "https://drive.google.com/file/d/10-OLP5SNf4Lv32YZLL8rs3QK_CDYubKX/view",
            "note": "Rujukan yang mock-up awal cantumkan: bagian 11.4.2, Tabel 11.3; 724 sampai 725."
          }
        ]
      },
      {
        "kind": "choice",
        "id": "up3-mc39",
        "title": "Faktor koreksi LMTD",
        "topic": "Penukar kalor",
        "difficulty": "lanjut",
        "points": 1,
        "prompt": "Sebuah alat dengan lintasan majemuk harus memindahkan $100\\,\\mathrm{kW}$. Diketahui $U=500\\,\\mathrm{W/(m^2K)}$, LMTD berlawanan arah acuan $25\\,\\mathrm K$, dan faktor koreksi yang sudah ditentukan $F=0{,}80$. Gunakan $q=UA F\\Delta T_{lm}$. Berapa luas yang diperlukan?",
        "options": [
          {
            "id": "a",
            "label": "$6{,}4\\,\\mathrm{m^2}$",
            "feedback": "$6{,}4=8(0{,}80)$ mengalikan luas ideal dengan $F$. Karena $F$ mengurangi beda suhu efektif, luas harus dibagi $F$.",
            "misconceptionTag": "up3-mc39-a"
          },
          {
            "id": "b",
            "label": "$8{,}0\\,\\mathrm{m^2}$",
            "feedback": "Nilai 8 m² berasal dari $q/(U\\Delta T_{lm})$. Opsi ini mengabaikan $F=0{,}80$ dan hanya memberi 80 kW pada model soal.",
            "misconceptionTag": "up3-mc39-b"
          },
          {
            "id": "c",
            "label": "$12{,}5\\,\\mathrm{m^2}$",
            "feedback": "Nilai 12,5 m² akan memberi $500(12{,}5)(0{,}80)(25)=125$ kW, bukan target 100 kW. Satu faktor $F$ sudah cukup dalam penyebut.",
            "misconceptionTag": "up3-mc39-c"
          },
          {
            "id": "d",
            "label": "$10{,}0\\,\\mathrm{m^2}$",
            "feedback": "$100000/(500\\times0{,}80\\times25)=10$ m². Cek balik memberi 100 kW pada beda suhu efektif 20 K."
          }
        ],
        "correctOptionId": "d",
        "hint": "Periksa keadaan fisik, definisi besaran, dan rentang rumus yang soal berikan.",
        "explanation": "**Cari luas dari laju kalor target.** Susunan lintasan majemuk memakai beda suhu efektif $F\\Delta T_{lm}=0{,}80(25)=20\\,\\mathrm K$.\n\n$$\nA=\\frac{q}{UF\\Delta T_{lm}}\n=\\frac{100000\\,\\mathrm W}{(500\\,\\mathrm{W/(m^2K)})(0{,}80)(25\\,\\mathrm K)}\n=10{,}0\\,\\mathrm{m^2}.\n$$\n\n**Cek.** Jika $F=1$, luasnya $8\\,\\mathrm{m^2}$. Koreksi di bawah satu mengurangi beda suhu efektif, sehingga luas yang perlu menjadi $8/0{,}80=10\\,\\mathrm{m^2}$. Memasukkan hasil kembali memberi $q=100\\,\\mathrm{kW}$.",
        "sources": [
          {
            "label": "Mock-up UP3 Perpan awal · MC39",
            "url": "https://perpan.pages.dev/mock-up3",
            "note": "Data dan model latihan awal. Tutor memperluas analisis dan alasan tiap opsi; pembahasan ini bukan kunci ujian resmi."
          },
          {
            "label": "Bergman, Lavine, Incropera & DeWitt, Fundamentals of Heat and Mass Transfer, 7e",
            "url": "https://drive.google.com/file/d/10-OLP5SNf4Lv32YZLL8rs3QK_CDYubKX/view",
            "note": "Rujukan yang mock-up awal cantumkan: bagian 11.3, Pers. 11.16 sampai 11.17; 717 sampai 718."
          }
        ]
      },
      {
        "kind": "choice",
        "id": "up3-mc40",
        "title": "Batas efektivitas aliran searah",
        "topic": "Penukar kalor",
        "difficulty": "menengah",
        "points": 1,
        "prompt": "Untuk aliran searah, $\\varepsilon=[1-e^{-NTU(1+C_r)}]/(1+C_r)$. Jika $C_r=0{,}50$ dan luas diperbesar hingga $NTU\\to\\infty$, berapa batas efektivitasnya?",
        "options": [
          {
            "id": "a",
            "label": "$2/3$",
            "feedback": "Suku eksponensial menuju nol. Penyebut tetap $1+C_r=1{,}50$, sehingga limitnya $1/1{,}50=2/3$."
          },
          {
            "id": "b",
            "label": "$1/2$",
            "feedback": "Nilai $1/2$ adalah batas searah untuk $C_r=1$. Soal memberi $C_r=0{,}50$, sehingga batasnya lebih besar dari setengah.",
            "misconceptionTag": "up3-mc40-b"
          },
          {
            "id": "c",
            "label": "$1$",
            "feedback": "Untuk $C_r>0$, aliran searah mencapai suhu keluar bersama sebelum mencapai batas $q_{max}$. Pada $C_r=0{,}50$, limitnya $2/3$.",
            "misconceptionTag": "up3-mc40-c"
          },
          {
            "id": "d",
            "label": "$3/2$",
            "feedback": "Angka $3/2=1+C_r$ adalah penyebut, bukan hasil. Nilai itu juga melampaui satu, sehingga melanggar batas efektivitas.",
            "misconceptionTag": "up3-mc40-d"
          }
        ],
        "correctOptionId": "a",
        "hint": "Periksa keadaan fisik, definisi besaran, dan rentang rumus yang soal berikan.",
        "explanation": "**Ambil limit luas tak terbatas.** Karena $1+C_r=1{,}50>0$, suku $e^{-NTU(1+C_r)}\\to0$ saat $NTU\\to\\infty$. Jadi,\n\n$$\n\\varepsilon_{max}=\\frac1{1+C_r}=\\frac1{1{,}50}=\\frac23.\n$$\n\n**Periksa lewat suhu keluar.** Pada batas aliran searah, kedua suhu keluar mendekati suhu yang sama, $T_*$. Neraca energi memberi\n\n$$\nq=C_h(T_{h,i}-T_*)=C_c(T_*-T_{c,i})\n=\\frac{C_hC_c}{C_h+C_c}(T_{h,i}-T_{c,i}).\n$$\n\nMembaginya dengan $q_{max}=C_{min}(T_{h,i}-T_{c,i})$ kembali memberi $1/(1+C_r)$. Jadi tambahan luas tidak meniadakan batas akibat susunan searah.",
        "sources": [
          {
            "label": "Mock-up UP3 Perpan awal · MC40",
            "url": "https://perpan.pages.dev/mock-up3",
            "note": "Data dan model latihan awal. Tutor memperluas analisis dan alasan tiap opsi; pembahasan ini bukan kunci ujian resmi."
          },
          {
            "label": "Bergman, Lavine, Incropera & DeWitt, Fundamentals of Heat and Mass Transfer, 7e",
            "url": "https://drive.google.com/file/d/10-OLP5SNf4Lv32YZLL8rs3QK_CDYubKX/view",
            "note": "Rujukan yang mock-up awal cantumkan: bagian 11.4.2, Tabel 11.3; 724 sampai 725."
          }
        ]
      }
    ]
  },
  {
    "id": "up3-essay-a",
    "title": "UP-3 · Esai A",
    "term": "UP-3",
    "aliases": [
      "UP3",
      "UP 3"
    ],
    "revision": 1,
    "durationMinutes": 60,
    "description": "Konveksi bebas dan desain penukar kalor. Seluruh soal berasal dari mock-up Perpan yang sudah ada.",
    "instructions": [
      "Siapkan kertas dan kalkulator. Lembar rumus tetap bisa kamu buka.",
      "Waktu latihan 60 menit. Waktu ini mengikuti mock-up awal, bukan klaim durasi resmi UP-3.",
      "Pilih latihan berwaktu atau baca pembahasan tanpa menjawab. Pada mode latihan, pembahasan terbuka setelah sesi selesai.",
      "Alokasikan sekitar 30 menit per esai. Jelaskan model, langkah, satuan, dan batas hasil. Esai memakai rubrik untuk cek mandiri."
    ],
    "formulaSheet": up3FormulaSheet,
    "sources": [
      {
        "label": "UP1 esai 2025/2026",
        "url": "https://drive.google.com/file/d/1uoZEBtg_B7RgQiviyGVS5TVTiTfHPuWY/view",
        "note": "Arsip pembanding bentuk soal yang mock-up awal gunakan; soal mock-up tetap soal latihan orisinal."
      },
      {
        "label": "UP2 esai 2025/2026",
        "url": "https://drive.google.com/file/d/1NVVHbIPGmC-ce8lTFpwtAiYSrHFSnPrg/view",
        "note": "Arsip pembanding bentuk soal yang mock-up awal gunakan; soal mock-up tetap soal latihan orisinal."
      },
      {
        "label": "UP3 esai 2025/2026",
        "url": "https://drive.google.com/file/d/1_Ir3C7bPrQ2nGNaD8e7hCLwhkxuxiXUf/view",
        "note": "Arsip pembanding bentuk soal yang mock-up awal gunakan; soal mock-up tetap soal latihan orisinal."
      },
      {
        "label": "UP2 pilihan ganda 2025/2026",
        "url": "https://drive.google.com/file/d/1tqpVGhG5L6UPTM0_nZYwpb4-dt8cMTYr/view",
        "note": "Arsip pembanding bentuk soal yang mock-up awal gunakan; soal mock-up tetap soal latihan orisinal."
      },
      {
        "label": "MC3 tahun 2022, acuan bentuk soal",
        "url": "https://drive.google.com/file/d/1bpVSu-BigoF8FZwSFrhaPFwjpZABQPT0/view",
        "note": "Arsip pembanding bentuk soal yang mock-up awal gunakan; soal mock-up tetap soal latihan orisinal."
      }
    ],
    "questions": [
      {
        "kind": "essay",
        "id": "up3-es01",
        "title": "Pelat vertikal dan batas laminar",
        "topic": "Konveksi bebas",
        "difficulty": "lanjut",
        "prompt": "Satu muka pelat vertikal setinggi $0{,}40\\,\\mathrm m$ dan selebar $0{,}30\\,\\mathrm m$ berada pada suhu seragam $60\\,^{\\circ}\\mathrm C$. Udara sekitar diam pada $20\\,^{\\circ}\\mathrm C$. Muka belakang dan semua tepi terinsulasi. Abaikan radiasi. Gunakan sifat udara tetap yang disediakan. Untuk pelat awal, gunakan korelasi laminar Churchill dan Chu. Saat tinggi menjadi $0{,}80\\,\\mathrm m$, periksa kembali rezim dan gunakan korelasi seluruh rentang bila perlu. Semua angka merupakan data latihan sintetis.\n\n### Data soal\n\n- $L$ = 0,40 m. Tinggi awal pelat.\n- $W$ = 0,30 m. Lebar pelat.\n- $T_s$ = 60 °C. Suhu muka yang terkena udara.\n- $T_\\infty$ = 20 °C. Suhu udara jauh dari pelat.\n- $k$ = 0,0273 W/(m K). Konduktivitas udara pada suhu film.\n- $\\nu$ = 1,70 × 10⁻⁵ m²/s. Viskositas kinematik.\n- $\\alpha$ = 2,40 × 10⁻⁵ m²/s. Difusivitas termal.\n- $\\beta$ = 1/313,15 K⁻¹. Koefisien muai volume, gas ideal.\n- $g$ = 9,81 m/s². Percepatan gravitasi.\n\n### Yang perlu dikerjakan\n\n**a.** Hitung suhu film, $Pr$, dan $Ra_L$. Tentukan apakah korelasi laminar sesuai. (20 poin)\n\n**b.** Hitung $\\overline{Nu}_L$, $\\overline h$, dan kalor dari pelat awal. (35 poin)\n\n**c.** Tinggi pelat menjadi $0{,}80\\,\\mathrm m$, sedangkan lebar dan suhu tetap. Hitung kembali Rayleigh dan kalor dengan korelasi yang sesuai. (30 poin)\n\n**d.** Tentukan tinggi yang memberi $Ra_L=10^9$. Jelaskan mengapa memakai $\\overline h$ awal untuk semua tinggi dapat menyesatkan. (15 poin)",
        "points": 100,
        "rubric": [
          {
            "id": "part-a",
            "label": "Bagian a",
            "weight": 20,
            "fullCredit": "Pakai suhu film dalam kelvin untuk beta; hitung Pr dan Rayleigh serta alasan pilihan laminar.",
            "commonPartialError": "Angka tanpa pilihan model, satuan, atau perbandingan yang diminta belum memenuhi bagian ini."
          },
          {
            "id": "part-b",
            "label": "Bagian b",
            "weight": 35,
            "fullCredit": "Pakai Nusselt rata-rata, luas satu muka, dan satuan hingga kalor sekitar 20,16 W.",
            "commonPartialError": "Angka tanpa pilihan model, satuan, atau perbandingan yang diminta belum memenuhi bagian ini."
          },
          {
            "id": "part-c",
            "label": "Bagian c",
            "weight": 30,
            "fullCredit": "Hitung ulang Rayleigh dan pakai korelasi seluruh rentang hingga kalor sekitar 46,28 W.",
            "commonPartialError": "Angka tanpa pilihan model, satuan, atau perbandingan yang diminta belum memenuhi bagian ini."
          },
          {
            "id": "part-d",
            "label": "Bagian d",
            "weight": 15,
            "fullCredit": "Turunkan tinggi dari akar pangkat tiga, dapatkan sekitar 0,688 m, dan jelaskan perubahan koefisien.",
            "commonPartialError": "Angka tanpa pilihan model, satuan, atau perbandingan yang diminta belum memenuhi bagian ini."
          }
        ],
        "solutionId": "up3-es01",
        "sources": [
          {
            "label": "Mock-up UP3 Perpan awal · ES01",
            "url": "https://perpan.pages.dev/mock-up3",
            "note": "Data dan model latihan awal; naskah dan korelasi yang diberikan."
          },
          {
            "label": "Fundamentals of Heat and Mass Transfer, 7e",
            "url": "https://drive.google.com/file/d/10-OLP5SNf4Lv32YZLL8rs3QK_CDYubKX/view",
            "note": "Rujukan yang mock-up awal cantumkan: bagian 9.5 dan 9.6.1, Pers. 9.23, 9.25, 9.26 dan 9.27; 603 sampai 607 (halaman cetak)."
          }
        ]
      },
      {
        "kind": "essay",
        "id": "up3-es07",
        "title": "Luas penukar kalor dengan tahanan kerak",
        "topic": "Penukar kalor",
        "difficulty": "lanjut",
        "prompt": "Sebuah penukar kalor pelat berlawanan arah mendinginkan minyak dari $120$ ke $70^\\circ\\mathrm C$. Minyak mengalir $0{,}80\\,\\mathrm{kg/s}$ dengan $c_{p,h}=2200\\,\\mathrm{J/(kg\\,K)}$. Air pendingin masuk pada $25^\\circ\\mathrm C$, dengan laju $0{,}60\\,\\mathrm{kg/s}$ dan $c_{p,c}=4180\\,\\mathrm{J/(kg\\,K)}$. Luas acuan kedua sisi sama. Pelat setebal $1{,}0\\,\\mathrm{mm}$ memiliki konduktivitas $16\\,\\mathrm{W/(m\\,K)}$. Semua data koefisien dan tahanan kerak tersedia di bawah. Anggap tunak, kalor jenis tetap, rugi kalor ke lingkungan nol, dan tidak ada perubahan fase. Faktor koreksi untuk susunan ideal ini adalah satu.\n\n### Data soal\n\n- $\\dot m_h$ = 0,8 kg/s. Data latihan yang diberikan.\n- $c_{p,h}$ = 2.200 J/(kg K). Data latihan yang diberikan.\n- $T_{h,i}$ = 120 °C. Data latihan yang diberikan.\n- $T_{h,o}$ = 70 °C. Data latihan yang diberikan.\n- $\\dot m_c$ = 0,6 kg/s. Data latihan yang diberikan.\n- $c_{p,c}$ = 4.180 J/(kg K). Data latihan yang diberikan.\n- $T_{c,i}$ = 25 °C. Data latihan yang diberikan.\n- $h_h$ = 500 W/(m² K). Data latihan yang diberikan.\n- $h_c$ = 1.600 W/(m² K). Data latihan yang diberikan.\n- $\\delta_w$ = 0,001 m. Data latihan yang diberikan.\n- $k_w$ = 16 W/(m K). Data latihan yang diberikan.\n- $R_{f,h}^{\\prime\\prime}$ = 0,0002 m² K/W. Data latihan yang diberikan.\n- $R_{f,c}^{\\prime\\prime}$ = 0,0001 m² K/W. Data latihan yang diberikan.\n\n### Yang perlu dikerjakan\n\n**a.** Tentukan laju kalor, kapasitas panas kedua aliran, dan suhu keluar air. (25 poin)\n\n**b.** Tentukan $U$ dengan dan tanpa kerak. Tunjukkan setiap tahanan pada basis luas yang sama. (25 poin)\n\n**c.** Tentukan LMTD berlawanan arah dan luas yang diperlukan setelah kerak terbentuk. Berapa tambahan luas dibanding kondisi bersih? (30 poin)\n\n**d.** Jika susunan diubah menjadi searah dengan target suhu keluar yang sama, hitung luas yang diperlukan dan nilai apakah target itu masih mungkin. (20 poin)",
        "points": 100,
        "rubric": [
          {
            "id": "part-a",
            "label": "Bagian a",
            "weight": 25,
            "fullCredit": "Tutup neraca kalor 88 kW dan dapatkan suhu keluar air sekitar 60,09 °C.",
            "commonPartialError": "Angka tanpa pilihan model, satuan, atau perbandingan yang diminta belum memenuhi bagian ini."
          },
          {
            "id": "part-b",
            "label": "Bagian b",
            "weight": 25,
            "fullCredit": "Tunjukkan lima tahanan seri; bedakan U berkerak 334,73 dengan U bersih 372,09 W/(m² K).",
            "commonPartialError": "Angka tanpa pilihan model, satuan, atau perbandingan yang diminta belum memenuhi bagian ini."
          },
          {
            "id": "part-c",
            "label": "Bagian c",
            "weight": 30,
            "fullCredit": "Pasangkan suhu ujung, hitung LMTD sekitar 52,10 K, dan luas berkerak sekitar 5,046 m² yang bertambah 11,16%.",
            "commonPartialError": "Angka tanpa pilihan model, satuan, atau perbandingan yang diminta belum memenuhi bagian ini."
          },
          {
            "id": "part-d",
            "label": "Bagian d",
            "weight": 20,
            "fullCredit": "Cek beda suhu searah positif dan dapatkan luas sekitar 6,983 m².",
            "commonPartialError": "Angka tanpa pilihan model, satuan, atau perbandingan yang diminta belum memenuhi bagian ini."
          }
        ],
        "solutionId": "up3-es07",
        "sources": [
          {
            "label": "Mock-up UP3 Perpan awal · ES07",
            "url": "https://perpan.pages.dev/mock-up3",
            "note": "Data dan model latihan awal; naskah dan korelasi yang diberikan."
          },
          {
            "label": "Bergman, Lavine, Incropera & DeWitt, Fundamentals of Heat and Mass Transfer, 7e",
            "url": "https://drive.google.com/file/d/10-OLP5SNf4Lv32YZLL8rs3QK_CDYubKX/view",
            "note": "Rujukan yang mock-up awal cantumkan: bagian 11.2 sampai 11.3 dan 11.5; 708 sampai 718, 730 sampai 739."
          }
        ]
      }
    ]
  },
  {
    "id": "up3-essay-b",
    "title": "UP-3 · Esai B",
    "term": "UP-3",
    "aliases": [
      "UP3",
      "UP 3"
    ],
    "revision": 1,
    "durationMinutes": 60,
    "description": "Pendidihan dan film kondensasi. Seluruh soal berasal dari mock-up Perpan yang sudah ada.",
    "instructions": [
      "Siapkan kertas dan kalkulator. Lembar rumus tetap bisa kamu buka.",
      "Waktu latihan 60 menit. Waktu ini mengikuti mock-up awal, bukan klaim durasi resmi UP-3.",
      "Pilih latihan berwaktu atau baca pembahasan tanpa menjawab. Pada mode latihan, pembahasan terbuka setelah sesi selesai.",
      "Alokasikan sekitar 30 menit per esai. Jelaskan model, langkah, satuan, dan batas hasil. Esai memakai rubrik untuk cek mandiri."
    ],
    "formulaSheet": up3FormulaSheet,
    "sources": [
      {
        "label": "UP1 esai 2025/2026",
        "url": "https://drive.google.com/file/d/1uoZEBtg_B7RgQiviyGVS5TVTiTfHPuWY/view",
        "note": "Arsip pembanding bentuk soal yang mock-up awal gunakan; soal mock-up tetap soal latihan orisinal."
      },
      {
        "label": "UP2 esai 2025/2026",
        "url": "https://drive.google.com/file/d/1NVVHbIPGmC-ce8lTFpwtAiYSrHFSnPrg/view",
        "note": "Arsip pembanding bentuk soal yang mock-up awal gunakan; soal mock-up tetap soal latihan orisinal."
      },
      {
        "label": "UP3 esai 2025/2026",
        "url": "https://drive.google.com/file/d/1_Ir3C7bPrQ2nGNaD8e7hCLwhkxuxiXUf/view",
        "note": "Arsip pembanding bentuk soal yang mock-up awal gunakan; soal mock-up tetap soal latihan orisinal."
      },
      {
        "label": "UP2 pilihan ganda 2025/2026",
        "url": "https://drive.google.com/file/d/1tqpVGhG5L6UPTM0_nZYwpb4-dt8cMTYr/view",
        "note": "Arsip pembanding bentuk soal yang mock-up awal gunakan; soal mock-up tetap soal latihan orisinal."
      },
      {
        "label": "MC3 tahun 2022, acuan bentuk soal",
        "url": "https://drive.google.com/file/d/1bpVSu-BigoF8FZwSFrhaPFwjpZABQPT0/view",
        "note": "Arsip pembanding bentuk soal yang mock-up awal gunakan; soal mock-up tetap soal latihan orisinal."
      }
    ],
    "questions": [
      {
        "kind": "essay",
        "id": "up3-es03",
        "title": "Pendidihan nukleat dan fluks kritis",
        "topic": "Pendidihan",
        "difficulty": "lanjut",
        "prompt": "Muka atas pelat tembaga bersih dan dipoles, berukuran $0{,}15\\times0{,}15\\,\\mathrm m$, memanaskan air jenuh pada 1 atm. Permukaan berada pada $110\\,^{\\circ}\\mathrm C$, dan pendidihan nukleat telah terbentuk. Bagian lain terinsulasi. Gunakan Rohsenow untuk fluks kalor serta korelasi fluks kritis permukaan horizontal besar dengan $C_{CHF}=0{,}149$. Sifat berikut merupakan nilai pembulatan untuk latihan. Abaikan kehilangan kalor ke luar air.\n\n### Data soal\n\n- $A$ = 0,0225 m². Luas muka atas pemanas.\n- $T_s$ = 110 °C. Suhu permukaan.\n- $T_{sat}$ = 100 °C. Air jenuh pada sekitar 1 atm.\n- $\\rho_l$ = 957,9 kg/m³. Massa jenis cairan jenuh.\n- $\\rho_v$ = 0,5956 kg/m³. Massa jenis uap jenuh.\n- $\\mu_l$ = 2,79 × 10⁻⁴ Pa s. Viskositas dinamik cairan.\n- $c_{p,l}$ = 4217 J/(kg K). Kalor jenis cairan.\n- $Pr_l$ = 1,76 . Prandtl cairan.\n- $h_{fg}$ = 2,257 × 10⁶ J/kg. Kalor laten penguapan.\n- $\\sigma$ = 0,0589 N/m. Tegangan permukaan.\n- $C_{s,f}$ = 0,0128 . Pasangan air dan tembaga dipoles, Tabel 10.1.\n- $n$ = 1 . Eksponen Prandtl untuk pasangan tersebut.\n- $C_{CHF}$ = 0,149 . Koefisien permukaan horizontal besar.\n- $g$ = 9,81 m/s². Percepatan gravitasi.\n\n### Yang perlu dikerjakan\n\n**a.** Hitung $\\Delta T_e$, fluks kalor, koefisien pendidihan, dan daya yang masuk ke air. (45 poin)\n\n**b.** Hitung laju penguapan air. (15 poin)\n\n**c.** Hitung fluks kalor kritis dan rasio fluks kerja terhadap fluks kritis. (25 poin)\n\n**d.** Jelaskan mengapa korelasi nukleat tidak boleh diperpanjang tanpa batas saat suhu permukaan meningkat. (15 poin)",
        "points": 100,
        "rubric": [
          {
            "id": "part-a",
            "label": "Bagian a",
            "weight": 45,
            "fullCredit": "Pakai suhu lebih 10 K dan Rohsenow hingga sekitar 143,4 kW/m², 14,34 kW/(m² K), dan 3,228 kW.",
            "commonPartialError": "Angka tanpa pilihan model, satuan, atau perbandingan yang diminta belum memenuhi bagian ini."
          },
          {
            "id": "part-b",
            "label": "Bagian b",
            "weight": 15,
            "fullCredit": "Pakai neraca energi jenuh hingga sekitar 1,430 g/s.",
            "commonPartialError": "Angka tanpa pilihan model, satuan, atau perbandingan yang diminta belum memenuhi bagian ini."
          },
          {
            "id": "part-c",
            "label": "Bagian c",
            "weight": 25,
            "fullCredit": "Hitung fluks kritis dengan konstanta yang diberikan dan rasio kerja 11,40%.",
            "commonPartialError": "Angka tanpa pilihan model, satuan, atau perbandingan yang diminta belum memenuhi bagian ini."
          },
          {
            "id": "part-d",
            "label": "Bagian d",
            "weight": 15,
            "fullCredit": "Jelaskan berkurangnya pembasahan dekat puncak dan kebutuhan model baru setelah rezim berubah.",
            "commonPartialError": "Angka tanpa pilihan model, satuan, atau perbandingan yang diminta belum memenuhi bagian ini."
          }
        ],
        "solutionId": "up3-es03",
        "sources": [
          {
            "label": "Mock-up UP3 Perpan awal · ES03",
            "url": "https://perpan.pages.dev/mock-up3",
            "note": "Data dan model latihan awal; naskah dan korelasi yang diberikan."
          },
          {
            "label": "Fundamentals of Heat and Mass Transfer, 7e",
            "url": "https://drive.google.com/file/d/10-OLP5SNf4Lv32YZLL8rs3QK_CDYubKX/view",
            "note": "Rujukan yang mock-up awal cantumkan: bagian 10.3 dan 10.4.1 sampai 10.4.2, Pers. 10.5, 10.6 dan Tabel 10.1; 656 sampai 663 (halaman cetak)."
          }
        ]
      },
      {
        "kind": "essay",
        "id": "up3-es05",
        "title": "Pelat kondensor dan batas film tanpa gelombang",
        "topic": "Kondensasi",
        "difficulty": "lanjut",
        "prompt": "Uap air jenuh murni pada $100^\\circ\\mathrm C$ mengembun pada satu sisi pelat vertikal setinggi $L=0{,}080\\,\\mathrm m$ dan selebar $b=0{,}30\\,\\mathrm m$. Dinding tetap pada $97^\\circ\\mathrm C$. Abaikan geser uap, gas lain, dan tahanan dinding. Nilai sifat cairan di bawah merupakan pendekatan untuk soal ini pada suhu film $98{,}5^\\circ\\mathrm C$; sifat uap dan kalor laten pada $100^\\circ\\mathrm C$. Gunakan model Nusselt dengan kalor laten terkoreksi. Untuk film tanpa gelombang, gunakan batas $Re_\\delta\\le30$.\n\n### Data soal\n\n- $L$ = 0,08 m. Tinggi dari tepi atas.\n- $b$ = 0,3 m. Lebar; hanya satu sisi aktif.\n- $T_{sat}$ = 100 °C. Data latihan yang diberikan.\n- $T_s$ = 97 °C. Data latihan yang diberikan.\n- $\\rho_l$ = 962 kg/m³. Data latihan yang diberikan.\n- $\\rho_v$ = 0,598 kg/m³. Data latihan yang diberikan.\n- $\\mu_l$ = 0,000286 Pa s. Data latihan yang diberikan.\n- $k_l$ = 0,68 W/(m K). Data latihan yang diberikan.\n- $c_{p,l}$ = 4.215 J/(kg K). Data latihan yang diberikan.\n- $h_{fg}$ = 2.257.000 J/kg. Data latihan yang diberikan.\n- $g$ = 9,81 m/s². Data latihan yang diberikan.\n\n### Yang perlu dikerjakan\n\n**a.** Tentukan $h_{fg}^{\\prime}$, koefisien rata-rata, dan laju kalor seluruh sisi aktif. (30 poin)\n\n**b.** Hitung laju kondensat dan $Re_\\delta$. Periksa apakah model tanpa gelombang sesuai. (25 poin)\n\n**c.** Cari koefisien lokal di tepi bawah dan ketebalan film di sana. Gunakan $h_L=3\\bar h_L/4$ dan $\\delta_L=k_l/h_L$. (20 poin)\n\n**d.** Dengan suhu, lebar, dan sifat tetap, tentukan tinggi maksimum agar $Re_\\delta\\le30$. Nilai pula usulan tinggi $0{,}12\\,\\mathrm m$. (25 poin)",
        "points": 100,
        "rubric": [
          {
            "id": "part-a",
            "label": "Bagian a",
            "weight": 30,
            "fullCredit": "Pakai kalor laten terkoreksi dan koefisien Nusselt rata-rata hingga sekitar 1,189 kW.",
            "commonPartialError": "Angka tanpa pilihan model, satuan, atau perbandingan yang diminta belum memenuhi bagian ini."
          },
          {
            "id": "part-b",
            "label": "Bagian b",
            "weight": 25,
            "fullCredit": "Hitung sekitar 1,890 kg/jam dan Reynolds 24,47; bandingkan dengan 30.",
            "commonPartialError": "Angka tanpa pilihan model, satuan, atau perbandingan yang diminta belum memenuhi bagian ini."
          },
          {
            "id": "part-c",
            "label": "Bagian c",
            "weight": 20,
            "fullCredit": "Pakai koefisien lokal untuk ketebalan sekitar 54,89 mikrometer.",
            "commonPartialError": "Angka tanpa pilihan model, satuan, atau perbandingan yang diminta belum memenuhi bagian ini."
          },
          {
            "id": "part-d",
            "label": "Bagian d",
            "weight": 25,
            "fullCredit": "Turunkan skala tinggi, dapatkan sekitar 0,1049 m, dan tandai usulan 0,12 m di luar batas tanpa gelombang.",
            "commonPartialError": "Angka tanpa pilihan model, satuan, atau perbandingan yang diminta belum memenuhi bagian ini."
          }
        ],
        "solutionId": "up3-es05",
        "sources": [
          {
            "label": "Mock-up UP3 Perpan awal · ES05",
            "url": "https://perpan.pages.dev/mock-up3",
            "note": "Data dan model latihan awal; naskah dan korelasi yang diberikan."
          },
          {
            "label": "Bergman, Lavine, Incropera & DeWitt, Fundamentals of Heat and Mass Transfer, 7e",
            "url": "https://drive.google.com/file/d/10-OLP5SNf4Lv32YZLL8rs3QK_CDYubKX/view",
            "note": "Rujukan yang mock-up awal cantumkan: bagian 10.7 sampai 10.8, Pers. 10.27 sampai 10.36; 675 sampai 680."
          }
        ]
      }
    ]
  },
  {
    "id": "up3-essay-c",
    "title": "UP-3 · Esai C",
    "term": "UP-3",
    "aliases": [
      "UP3",
      "UP 3"
    ],
    "revision": 1,
    "durationMinutes": 60,
    "description": "Orientasi pelat dan efektivitas-NTU. Seluruh soal berasal dari mock-up Perpan yang sudah ada.",
    "instructions": [
      "Siapkan kertas dan kalkulator. Lembar rumus tetap bisa kamu buka.",
      "Waktu latihan 60 menit. Waktu ini mengikuti mock-up awal, bukan klaim durasi resmi UP-3.",
      "Pilih latihan berwaktu atau baca pembahasan tanpa menjawab. Pada mode latihan, pembahasan terbuka setelah sesi selesai.",
      "Alokasikan sekitar 30 menit per esai. Jelaskan model, langkah, satuan, dan batas hasil. Esai memakai rubrik untuk cek mandiri."
    ],
    "formulaSheet": up3FormulaSheet,
    "sources": [
      {
        "label": "UP1 esai 2025/2026",
        "url": "https://drive.google.com/file/d/1uoZEBtg_B7RgQiviyGVS5TVTiTfHPuWY/view",
        "note": "Arsip pembanding bentuk soal yang mock-up awal gunakan; soal mock-up tetap soal latihan orisinal."
      },
      {
        "label": "UP2 esai 2025/2026",
        "url": "https://drive.google.com/file/d/1NVVHbIPGmC-ce8lTFpwtAiYSrHFSnPrg/view",
        "note": "Arsip pembanding bentuk soal yang mock-up awal gunakan; soal mock-up tetap soal latihan orisinal."
      },
      {
        "label": "UP3 esai 2025/2026",
        "url": "https://drive.google.com/file/d/1_Ir3C7bPrQ2nGNaD8e7hCLwhkxuxiXUf/view",
        "note": "Arsip pembanding bentuk soal yang mock-up awal gunakan; soal mock-up tetap soal latihan orisinal."
      },
      {
        "label": "UP2 pilihan ganda 2025/2026",
        "url": "https://drive.google.com/file/d/1tqpVGhG5L6UPTM0_nZYwpb4-dt8cMTYr/view",
        "note": "Arsip pembanding bentuk soal yang mock-up awal gunakan; soal mock-up tetap soal latihan orisinal."
      },
      {
        "label": "MC3 tahun 2022, acuan bentuk soal",
        "url": "https://drive.google.com/file/d/1bpVSu-BigoF8FZwSFrhaPFwjpZABQPT0/view",
        "note": "Arsip pembanding bentuk soal yang mock-up awal gunakan; soal mock-up tetap soal latihan orisinal."
      }
    ],
    "questions": [
      {
        "kind": "essay",
        "id": "up3-es02",
        "title": "Dua muka pelat horizontal",
        "topic": "Konveksi bebas",
        "difficulty": "lanjut",
        "prompt": "Pelat tipis horizontal berukuran $0{,}40\\times0{,}40\\,\\mathrm m$ memiliki suhu seragam $70\\,^{\\circ}\\mathrm C$. Kedua muka terbuka ke udara diam pada $30\\,^{\\circ}\\mathrm C$. Abaikan tepi, radiasi, dan interaksi aliran antara kedua muka. Gunakan $L_c=A_s/P$ untuk masing-masing muka. Korelasi muka atas pelat panas adalah $\\overline{Nu}=0{,}54Ra^{1/4}$, dan muka bawah adalah $\\overline{Nu}=0{,}52Ra^{1/5}$. Semua angka merupakan data latihan sintetis.\n\n### Data soal\n\n- $a$ = 0,40 m. Panjang sisi persegi.\n- $T_s$ = 70 °C. Suhu pelat.\n- $T_\\infty$ = 30 °C. Suhu udara.\n- $k$ = 0,0280 W/(m K). Konduktivitas pada suhu film 50 °C.\n- $\\nu$ = 1,81 × 10⁻⁵ m²/s. Viskositas kinematik.\n- $\\alpha$ = 2,56 × 10⁻⁵ m²/s. Difusivitas termal.\n- $\\beta$ = 1/323,15 K⁻¹. Koefisien muai volume.\n- $g$ = 9,81 m/s². Percepatan gravitasi.\n\n### Yang perlu dikerjakan\n\n**a.** Hitung luas satu muka, keliling, $L_c$, $Pr$, dan $Ra_{L_c}$. (25 poin)\n\n**b.** Hitung koefisien konveksi serta kalor dari setiap muka. (40 poin)\n\n**c.** Hitung daya pemanas minimum yang menjaga suhu pelat menurut model ini. Berapa persen kalor keluar dari muka atas? (20 poin)\n\n**d.** Jelaskan beda hasil kedua muka dan periksa rentang korelasi. (15 poin)",
        "points": 100,
        "rubric": [
          {
            "id": "part-a",
            "label": "Bagian a",
            "weight": 25,
            "fullCredit": "Bedakan luas satu muka dari rasio luas/keliling, lalu hitung Pr dan Rayleigh.",
            "commonPartialError": "Angka tanpa pilihan model, satuan, atau perbandingan yang diminta belum memenuhi bagian ini."
          },
          {
            "id": "part-b",
            "label": "Bagian b",
            "weight": 40,
            "fullCredit": "Pakai korelasi berbeda menurut arah muka; dapatkan sekitar 38,93 W di atas dan 17,91 W di bawah.",
            "commonPartialError": "Angka tanpa pilihan model, satuan, atau perbandingan yang diminta belum memenuhi bagian ini."
          },
          {
            "id": "part-c",
            "label": "Bagian c",
            "weight": 20,
            "fullCredit": "Jumlahkan kalor hingga sekitar 56,84 W dan hitung bagian muka atas 68,50%.",
            "commonPartialError": "Angka tanpa pilihan model, satuan, atau perbandingan yang diminta belum memenuhi bagian ini."
          },
          {
            "id": "part-d",
            "label": "Bagian d",
            "weight": 15,
            "fullCredit": "Jelaskan arah gaya apung dan periksa rentang kedua korelasi.",
            "commonPartialError": "Angka tanpa pilihan model, satuan, atau perbandingan yang diminta belum memenuhi bagian ini."
          }
        ],
        "solutionId": "up3-es02",
        "sources": [
          {
            "label": "Mock-up UP3 Perpan awal · ES02",
            "url": "https://perpan.pages.dev/mock-up3",
            "note": "Data dan model latihan awal; naskah dan korelasi yang diberikan."
          },
          {
            "label": "Fundamentals of Heat and Mass Transfer, 7e",
            "url": "https://drive.google.com/file/d/10-OLP5SNf4Lv32YZLL8rs3QK_CDYubKX/view",
            "note": "Rujukan yang mock-up awal cantumkan: bagian 9.6.2, Pers. 9.29 sampai 9.32; 608 sampai 610 (halaman cetak)."
          }
        ]
      },
      {
        "kind": "essay",
        "id": "up3-es08",
        "title": "Menilai alat yang sudah ada dengan NTU",
        "topic": "Penukar kalor",
        "difficulty": "lanjut",
        "prompt": "Sebuah penukar kalor berlawanan arah memiliki luas $A=3{,}00\\,\\mathrm{m^2}$ dan koefisien menyeluruh $U=480\\,\\mathrm{W/(m^2K)}$. Air panas masuk pada $90^\\circ\\mathrm C$ dengan laju $0{,}70\\,\\mathrm{kg/s}$ dan $c_{p,h}=4180\\,\\mathrm{J/(kg\\,K)}$. Minyak dingin masuk pada $25^\\circ\\mathrm C$ dengan laju $1{,}10\\,\\mathrm{kg/s}$ dan $c_{p,c}=2100\\,\\mathrm{J/(kg\\,K)}$. Kedua suhu keluar belum diketahui. Anggap tunak, tidak ada perubahan fase, rugi kalor nol, dan sifat tetap. Untuk evaluasi pembesaran alat, anggap $U$ tidak berubah.\n\n### Data soal\n\n- $A$ = 3 m². Data latihan yang diberikan.\n- $U$ = 480 W/(m² K). Data latihan yang diberikan.\n- $\\dot m_h$ = 0,7 kg/s. Data latihan yang diberikan.\n- $c_{p,h}$ = 4.180 J/(kg K). Data latihan yang diberikan.\n- $T_{h,i}$ = 90 °C. Data latihan yang diberikan.\n- $\\dot m_c$ = 1,1 kg/s. Data latihan yang diberikan.\n- $c_{p,c}$ = 2.100 J/(kg K). Data latihan yang diberikan.\n- $T_{c,i}$ = 25 °C. Data latihan yang diberikan.\n- $T_{c,o,target}$ = 60 °C. Target pada bagian d.\n\n### Yang perlu dikerjakan\n\n**a.** Tentukan $C_{min}$, $C_{max}$, $C_r$, dan NTU. Jelaskan mengapa metode ini sesuai dengan data yang tersedia. (20 poin)\n\n**b.** Hitung efektivitas, laju kalor, dan kedua suhu keluar untuk susunan berlawanan arah. (35 poin)\n\n**c.** Dengan luas dan $U$ sama, hitung laju kalor jika alirannya searah. Bandingkan dengan hasil sebelumnya. (20 poin)\n\n**d.** Minyak diminta keluar pada $60^\\circ\\mathrm C$ dalam susunan berlawanan arah. Tentukan luas baru, lalu periksa suhu keluar air panas dan kemungkinan target secara termal. (25 poin)",
        "points": 100,
        "rubric": [
          {
            "id": "part-a",
            "label": "Bagian a",
            "weight": 20,
            "fullCredit": "Bandingkan kapasitas kedua aliran dan dapatkan Cr sekitar 0,7895 serta NTU sekitar 0,6234.",
            "commonPartialError": "Angka tanpa pilihan model, satuan, atau perbandingan yang diminta belum memenuhi bagian ini."
          },
          {
            "id": "part-b",
            "label": "Bagian b",
            "weight": 35,
            "fullCredit": "Pakai efektivitas counterflow hingga sekitar 60,03 kW, keluaran panas 69,48 °C, dan dingin 50,99 °C.",
            "commonPartialError": "Angka tanpa pilihan model, satuan, atau perbandingan yang diminta belum memenuhi bagian ini."
          },
          {
            "id": "part-c",
            "label": "Bagian c",
            "weight": 20,
            "fullCredit": "Pakai efektivitas searah dan kedua neraca hingga sekitar 56,41 kW.",
            "commonPartialError": "Angka tanpa pilihan model, satuan, atau perbandingan yang diminta belum memenuhi bagian ini."
          },
          {
            "id": "part-d",
            "label": "Bagian d",
            "weight": 25,
            "fullCredit": "Balik efektivitas target hingga luas sekitar 5,021 m² dan keluaran panas 62,37 °C; cek kedua beda suhu ujung.",
            "commonPartialError": "Angka tanpa pilihan model, satuan, atau perbandingan yang diminta belum memenuhi bagian ini."
          }
        ],
        "solutionId": "up3-es08",
        "sources": [
          {
            "label": "Mock-up UP3 Perpan awal · ES08",
            "url": "https://perpan.pages.dev/mock-up3",
            "note": "Data dan model latihan awal; naskah dan korelasi yang diberikan."
          },
          {
            "label": "Bergman, Lavine, Incropera & DeWitt, Fundamentals of Heat and Mass Transfer, 7e",
            "url": "https://drive.google.com/file/d/10-OLP5SNf4Lv32YZLL8rs3QK_CDYubKX/view",
            "note": "Rujukan yang mock-up awal cantumkan: bagian 11.4 sampai 11.5, Tabel 11.3 sampai 11.4; 722 sampai 739."
          }
        ]
      }
    ]
  },
  {
    "id": "up3-essay-d",
    "title": "UP-3 · Esai D",
    "term": "UP-3",
    "aliases": [
      "UP3",
      "UP 3"
    ],
    "revision": 1,
    "durationMinutes": 60,
    "description": "Batas pemanas dan susunan pipa kondensor. Seluruh soal berasal dari mock-up Perpan yang sudah ada.",
    "instructions": [
      "Siapkan kertas dan kalkulator. Lembar rumus tetap bisa kamu buka.",
      "Waktu latihan 60 menit. Waktu ini mengikuti mock-up awal, bukan klaim durasi resmi UP-3.",
      "Pilih latihan berwaktu atau baca pembahasan tanpa menjawab. Pada mode latihan, pembahasan terbuka setelah sesi selesai.",
      "Alokasikan sekitar 30 menit per esai. Jelaskan model, langkah, satuan, dan batas hasil. Esai memakai rubrik untuk cek mandiri."
    ],
    "formulaSheet": up3FormulaSheet,
    "sources": [
      {
        "label": "UP1 esai 2025/2026",
        "url": "https://drive.google.com/file/d/1uoZEBtg_B7RgQiviyGVS5TVTiTfHPuWY/view",
        "note": "Arsip pembanding bentuk soal yang mock-up awal gunakan; soal mock-up tetap soal latihan orisinal."
      },
      {
        "label": "UP2 esai 2025/2026",
        "url": "https://drive.google.com/file/d/1NVVHbIPGmC-ce8lTFpwtAiYSrHFSnPrg/view",
        "note": "Arsip pembanding bentuk soal yang mock-up awal gunakan; soal mock-up tetap soal latihan orisinal."
      },
      {
        "label": "UP3 esai 2025/2026",
        "url": "https://drive.google.com/file/d/1_Ir3C7bPrQ2nGNaD8e7hCLwhkxuxiXUf/view",
        "note": "Arsip pembanding bentuk soal yang mock-up awal gunakan; soal mock-up tetap soal latihan orisinal."
      },
      {
        "label": "UP2 pilihan ganda 2025/2026",
        "url": "https://drive.google.com/file/d/1tqpVGhG5L6UPTM0_nZYwpb4-dt8cMTYr/view",
        "note": "Arsip pembanding bentuk soal yang mock-up awal gunakan; soal mock-up tetap soal latihan orisinal."
      },
      {
        "label": "MC3 tahun 2022, acuan bentuk soal",
        "url": "https://drive.google.com/file/d/1bpVSu-BigoF8FZwSFrhaPFwjpZABQPT0/view",
        "note": "Arsip pembanding bentuk soal yang mock-up awal gunakan; soal mock-up tetap soal latihan orisinal."
      }
    ],
    "questions": [
      {
        "kind": "essay",
        "id": "up3-es04",
        "title": "Menentukan suhu pemanas dari daya",
        "topic": "Pendidihan",
        "difficulty": "lanjut",
        "prompt": "Sebuah pelat tembaga bersih dan dipoles memiliki muka atas aktif $0{,}10\\times0{,}10\\,\\mathrm m$. Pelat memasok daya bersih $800\\,\\mathrm W$ ke air jenuh pada 1 atm dalam pendidihan nukleat. Gunakan sifat dan korelasi yang sama pada data berikut. Untuk latihan desain ini, tetapkan batas operasi sebesar 40% dari perkiraan fluks kritis pelat horizontal besar. Batas 40% adalah kriteria soal, bukan aturan keselamatan umum. Abaikan perubahan sifat dan semua kehilangan kalor.\n\n### Data soal\n\n- $A$ = 0,0100 m². Luas muka atas aktif.\n- $q$ = 800 W. Daya bersih awal.\n- $f_{batas}$ = 0,40 . Fraksi fluks kritis yang ditetapkan dalam soal.\n- $T_{sat}$ = 100 °C. Air jenuh pada sekitar 1 atm.\n- $\\rho_l$ = 957,9 kg/m³. Massa jenis cairan jenuh.\n- $\\rho_v$ = 0,5956 kg/m³. Massa jenis uap jenuh.\n- $\\mu_l$ = 2,79 × 10⁻⁴ Pa s. Viskositas dinamik cairan.\n- $c_{p,l}$ = 4217 J/(kg K). Kalor jenis cairan.\n- $Pr_l$ = 1,76 . Prandtl cairan.\n- $h_{fg}$ = 2,257 × 10⁶ J/kg. Kalor laten penguapan.\n- $\\sigma$ = 0,0589 N/m. Tegangan permukaan.\n- $C_{s,f}$ = 0,0128 . Pasangan air dan tembaga dipoles, Tabel 10.1.\n- $n$ = 1 . Eksponen Prandtl untuk pasangan tersebut.\n- $C_{CHF}$ = 0,149 . Koefisien permukaan horizontal besar.\n- $g$ = 9,81 m/s². Percepatan gravitasi.\n\n### Yang perlu dikerjakan\n\n**a.** Hitung fluks kalor, suhu lebih, suhu permukaan, dan koefisien pendidihan awal. (40 poin)\n\n**b.** Jika daya menjadi 1600 W, hitung suhu permukaan baru dan jelaskan mengapa suhu lebih tidak menjadi dua kali. (25 poin)\n\n**c.** Tentukan daya maksimum menurut kriteria 40% fluks kritis dan suhu permukaan yang diperkirakan Rohsenow pada daya tersebut. (25 poin)\n\n**d.** Sebutkan dua hal yang harus diperiksa sebelum memakai hasil ini untuk pemanas nyata. (10 poin)",
        "points": 100,
        "rubric": [
          {
            "id": "part-a",
            "label": "Bagian a",
            "weight": 40,
            "fullCredit": "Bagi daya dengan luas dan balik Rohsenow hingga sekitar 108,23 °C serta 9,719 kW/(m² K).",
            "commonPartialError": "Angka tanpa pilihan model, satuan, atau perbandingan yang diminta belum memenuhi bagian ini."
          },
          {
            "id": "part-b",
            "label": "Bagian b",
            "weight": 25,
            "fullCredit": "Pakai rasio daya berpangkat sepertiga hingga sekitar 110,37 °C.",
            "commonPartialError": "Angka tanpa pilihan model, satuan, atau perbandingan yang diminta belum memenuhi bagian ini."
          },
          {
            "id": "part-c",
            "label": "Bagian c",
            "weight": 25,
            "fullCredit": "Terapkan kriteria fluks hingga sekitar 5,035 kW dan 115,20 °C.",
            "commonPartialError": "Angka tanpa pilihan model, satuan, atau perbandingan yang diminta belum memenuhi bagian ini."
          },
          {
            "id": "part-d",
            "label": "Bagian d",
            "weight": 10,
            "fullCredit": "Sebutkan minimal dua cek yang relevan, misalnya permukaan, pembasahan, tekanan, atau ketidakpastian korelasi.",
            "commonPartialError": "Angka tanpa pilihan model, satuan, atau perbandingan yang diminta belum memenuhi bagian ini."
          }
        ],
        "solutionId": "up3-es04",
        "sources": [
          {
            "label": "Mock-up UP3 Perpan awal · ES04",
            "url": "https://perpan.pages.dev/mock-up3",
            "note": "Data dan model latihan awal; naskah dan korelasi yang diberikan."
          },
          {
            "label": "Fundamentals of Heat and Mass Transfer, 7e",
            "url": "https://drive.google.com/file/d/10-OLP5SNf4Lv32YZLL8rs3QK_CDYubKX/view",
            "note": "Rujukan yang mock-up awal cantumkan: bagian 10.4.1 sampai 10.4.2, Pers. 10.5, 10.6 dan Tabel 10.1; 660 sampai 663 (halaman cetak)."
          }
        ]
      },
      {
        "kind": "essay",
        "id": "up3-es06",
        "title": "Menyusun ulang pipa kondensor",
        "topic": "Kondensasi",
        "difficulty": "lanjut",
        "prompt": "Enam pipa horizontal halus tersusun menjadi satu kolom vertikal. Setiap pipa berdiameter luar $D=0{,}025\\,\\mathrm m$, panjang $\\ell=1{,}20\\,\\mathrm m$, dan bersuhu $80^\\circ\\mathrm C$. Uap air jenuh murni pada $100^\\circ\\mathrm C$ mengembun di luar pipa. Gunakan $C=0{,}729$ untuk pipa tunggal dan korelasi empiris $\\bar h_N=\\bar h_1N^{-1/6}$ untuk rata-rata satu kolom. Abaikan geser uap dan tahanan dinding. Nilai sifat cairan diberikan sebagai pendekatan pada suhu film $90^\\circ\\mathrm C$. Pasokan uap serta pendinginan dinding cukup untuk mempertahankan suhu yang ditetapkan.\n\n### Data soal\n\n- $N$ = 6 pipa. Jumlah dalam satu kolom vertikal.\n- $D$ = 0,025 m. Data latihan yang diberikan.\n- $\\ell$ = 1,2 m. Data latihan yang diberikan.\n- $T_{sat}$ = 100 °C. Data latihan yang diberikan.\n- $T_s$ = 80 °C. Data latihan yang diberikan.\n- $\\rho_l$ = 965,3 kg/m³. Data latihan yang diberikan.\n- $\\rho_v$ = 0,598 kg/m³. Data latihan yang diberikan.\n- $\\mu_l$ = 0,000315 Pa s. Data latihan yang diberikan.\n- $k_l$ = 0,677 W/(m K). Data latihan yang diberikan.\n- $c_{p,l}$ = 4.205 J/(kg K). Data latihan yang diberikan.\n- $h_{fg}$ = 2.257.000 J/kg. Data latihan yang diberikan.\n- $g$ = 9,81 m/s². Data latihan yang diberikan.\n\n### Yang perlu dikerjakan\n\n**a.** Hitung kalor laten terkoreksi serta koefisien pipa teratas dan rata-rata kolom. (30 poin)\n\n**b.** Hitung laju kalor dan laju kondensat seluruh enam pipa. (25 poin)\n\n**c.** Enam pipa disusun menjadi dua kolom terpisah, masing-masing berisi tiga pipa. Tidak ada limpahan kondensat antar-kolom. Hitung laju kalor baru dan persentase peningkatannya. (25 poin)\n\n**d.** Berapa besar kelebihan perkiraan jika semua pipa pada susunan awal dianggap memiliki koefisien pipa tunggal? Jelaskan batas model dan pengaruh udara yang ikut masuk. (20 poin)",
        "points": 100,
        "rubric": [
          {
            "id": "part-a",
            "label": "Bagian a",
            "weight": 30,
            "fullCredit": "Hitung kalor laten terkoreksi dan koefisien luar pipa, lalu pakai faktor enam pipa.",
            "commonPartialError": "Angka tanpa pilihan model, satuan, atau perbandingan yang diminta belum memenuhi bagian ini."
          },
          {
            "id": "part-b",
            "label": "Bagian b",
            "weight": 25,
            "fullCredit": "Hitung luas selimut keenam pipa sekali hingga sekitar 87,38 kW dan 135,92 kg/jam.",
            "commonPartialError": "Angka tanpa pilihan model, satuan, atau perbandingan yang diminta belum memenuhi bagian ini."
          },
          {
            "id": "part-c",
            "label": "Bagian c",
            "weight": 25,
            "fullCredit": "Pertahankan luas, pakai rata-rata tiga pipa, dan dapatkan sekitar 98,08 kW serta peningkatan 12,25%.",
            "commonPartialError": "Angka tanpa pilihan model, satuan, atau perbandingan yang diminta belum memenuhi bagian ini."
          },
          {
            "id": "part-d",
            "label": "Bagian d",
            "weight": 20,
            "fullCredit": "Hitung kelebihan sekitar 34,80%; jelaskan batas limpahan, uap murni, dan tahanan gas.",
            "commonPartialError": "Angka tanpa pilihan model, satuan, atau perbandingan yang diminta belum memenuhi bagian ini."
          }
        ],
        "solutionId": "up3-es06",
        "sources": [
          {
            "label": "Mock-up UP3 Perpan awal · ES06",
            "url": "https://perpan.pages.dev/mock-up3",
            "note": "Data dan model latihan awal; naskah dan korelasi yang diberikan."
          },
          {
            "label": "Bergman, Lavine, Incropera & DeWitt, Fundamentals of Heat and Mass Transfer, 7e",
            "url": "https://drive.google.com/file/d/10-OLP5SNf4Lv32YZLL8rs3QK_CDYubKX/view",
            "note": "Rujukan yang mock-up awal cantumkan: bagian 10.9, Pers. 10.46 dan 10.49; 10.7, Pers. 10.27; 678, 684 sampai 688."
          }
        ]
      }
    ]
  }
];
