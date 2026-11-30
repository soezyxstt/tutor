import type { LessonTranslation, ProblemItem } from '@tutor/core';
import { textOverlay } from './translation';

// Historical questions from 2023 onward. Supplemental property models are stated per solution.
export const foundationProblems: ProblemItem[] = [
  {
    "id": "termo-2023-up1-q1",
    "kind": "problem",
    "slug": "termo-2023-up1-q1",
    "title": "Baca tekanan dari manometer miring",
    "source": "UP1 2023 · Soal 1",
    "exam": {
      "term": "UP1",
      "year": 2023,
      "number": 1
    },
    "analysisFormat": "thermal-fluid",
    "difficulty": "menengah",
    "estimatedMinutes": 25,
    "tags": [
      "m01",
      "essay"
    ],
    "known": "Minyak diam mengisi tabung U. Selisih tekanan menahan dua permukaan pada tinggi berbeda. Cabang miring memperpanjang jarak baca.",
    "statement": "Manometer U berisi minyak dengan massa jenis 800 kg/m³ menunjukkan selisih tinggi 30 cm. Hitung tekanan ukur. Jika cabang kanan miring 30° terhadap horizontal, tentukan panjang kolom L. Jelaskan keunggulan cabang miring.",
    "given": [
      "$\\rho=800\\,\\mathrm{kg/m^3}$; $h=0.30\\,\\mathrm m$; $\\theta=30^\\circ$ dari soal.",
      "Konstanta hitung: $g=9.81\\,\\mathrm{m/s^2}$."
    ],
    "asked": "(a) Tekanan ukur; (b) panjang L; (c) alasan kepekaan baca meningkat.",
    "assumptions": [
      "Minyak diam dan massa jenis tetap; gunakan keseimbangan hidrostatik.",
      "Abaikan beda tekanan dalam gas dan efek kapiler. Kedua gambar memakai selisih tinggi vertikal yang sama."
    ],
    "steps": [
      {
        "title": "Hubungkan tekanan dengan tinggi vertikal",
        "content": "Kita mulai dari $dp/dz=-\\rho g$. Dua titik dalam minyak pada tinggi sama memiliki tekanan sama. Integrasi antara permukaan memberi\n\n$$p_{\\mathrm{gauge}}=\\rho gh=(800)(9.81)(0.30)=2354.4\\,\\mathrm{Pa}.$$\n\nHasilnya positif pada sisi yang menekan permukaan minyak lebih rendah.",
        "formulaSources": [
          {
            "label": "MS2120 UP1 2023 · Q1",
            "url": "https://drive.google.com/file/d/13knkhJscEi9HRqeSEnWmljDjuzpnc2yT/view",
            "pages": [
              1
            ],
            "note": "Data dan target mengikuti nomor ini pada naskah sumber."
          },
          {
            "label": "Chapter 1 Moran.pdf",
            "url": "https://drive.google.com/file/d/1fXnqa6z9HR5eSglvrs7x7Tt3EexFc_g2/view",
            "pages": [
              14
            ],
            "note": "Penurunan memakai hukum atau model pada halaman ini. Angka hasil merupakan hitungan pembahasan."
          }
        ],
        "rationale": {
          "whyThisMethod": "Ketinggian vertikal menentukan berat kolom per luas penampang."
        },
        "id": "termo-2023-up1-q1-s1"
      },
      {
        "title": "Ubah tinggi menjadi panjang baca",
        "content": "Cabang miring membentuk segitiga dengan $h=L\\sin\\theta$. Maka\n\n$$L=\\frac{0.30}{\\sin30^\\circ}=0.60\\,\\mathrm m.$$\n\nJarak sepanjang tabung menjadi dua kali tinggi vertikal. Tekanan yang kita ukur tetap sama.",
        "formulaSources": [
          {
            "label": "MS2120 UP1 2023 · Q1",
            "url": "https://drive.google.com/file/d/13knkhJscEi9HRqeSEnWmljDjuzpnc2yT/view",
            "pages": [
              1
            ],
            "note": "Data dan target mengikuti nomor ini pada naskah sumber."
          },
          {
            "label": "Chapter 1 Moran.pdf",
            "url": "https://drive.google.com/file/d/1fXnqa6z9HR5eSglvrs7x7Tt3EexFc_g2/view",
            "pages": [
              14
            ],
            "note": "Penurunan memakai hukum atau model pada halaman ini. Angka hasil merupakan hitungan pembahasan."
          }
        ],
        "checkpoint": {
          "prompt": "Besaran mana yang masuk dalam $\\rho gh$?",
          "options": [
            {
              "id": "a",
              "label": "Selisih tinggi vertikal h",
              "feedback": "Benar. Gravitasi bekerja dalam arah vertikal."
            },
            {
              "id": "b",
              "label": "Panjang miring L",
              "feedback": "L harus dikalikan sin sudut terlebih dahulu.",
              "misconceptionTag": "model-choice"
            }
          ],
          "correctOptionId": "a"
        },
        "id": "termo-2023-up1-q1-s2"
      },
      {
        "title": "Jelaskan manfaat skala miring",
        "content": "Untuk perubahan tekanan yang sama, $\\Delta L=\\Delta p/(\\rho g\\sin\\theta)$. Sudut kecil membuat pergeseran lebih panjang dan lebih mudah dibaca. Manometer miring meningkatkan kepekaan skala; galat kapiler atau kesalahan sudut tetap perlu kita kendalikan.",
        "formulaSources": [
          {
            "label": "MS2120 UP1 2023 · Q1",
            "url": "https://drive.google.com/file/d/13knkhJscEi9HRqeSEnWmljDjuzpnc2yT/view",
            "pages": [
              1
            ],
            "note": "Data dan target mengikuti nomor ini pada naskah sumber."
          },
          {
            "label": "Chapter 1 Moran.pdf",
            "url": "https://drive.google.com/file/d/1fXnqa6z9HR5eSglvrs7x7Tt3EexFc_g2/view",
            "pages": [
              14
            ],
            "note": "Penurunan memakai hukum atau model pada halaman ini. Angka hasil merupakan hitungan pembahasan."
          }
        ],
        "id": "termo-2023-up1-q1-s3"
      }
    ],
    "finalAnswer": "$p_\\mathrm{gauge}=2.354\\,\\mathrm{kPa}$ dan $L=0.600\\,\\mathrm m$. Pada 30°, perpindahan skala dua kali perpindahan vertikal.",
    "takeaway": "Gunakan tinggi vertikal untuk tekanan dan panjang miring untuk pembacaan skala.",
    "sourceNotes": [
      "Kutipan sumber memuat pembuka soal. Pernyataan di atas menata data dan seluruh subsoal agar mudah dibaca; gambar serta notasi asli tetap dapat diperiksa lewat berkas sumber."
    ],
    "sourceDetails": {
      "url": "https://drive.google.com/file/d/13knkhJscEi9HRqeSEnWmljDjuzpnc2yT/view",
      "file": "13knkhJscEi9HRqeSEnWmljDjuzpnc2yT.pdf",
      "pages": [
        1
      ],
      "original": "An U-tube manometer (shown in sketch (a)) filled with oil (density = 800 kg/m³) shows a height difference (h) of 30 cm.",
      "originalLanguage": "en"
    },
    "simulation": {
      "id": "termo-2023-up1-q1-schematic",
      "type": "thermo-schematic",
      "params": [],
      "playback": false,
      "title": "Skema sistem",
      "caption": "Batas sistem dan arah aliran mengikuti analisis. Bentuk gambar tidak berskala.",
      "data": {
        "kind": "manometer",
        "h": 0.3,
        "theta": 30,
        "length": 0.6,
        "labels": "{\"in\": \"p\", \"out\": \"p_{\\\\mathrm{atm}}\"}"
      }
    }
  },
  {
    "id": "termo-2023-up1-q2",
    "kind": "problem",
    "slug": "termo-2023-up1-q2",
    "title": "Pisahkan kerja gas dan kerja piston",
    "source": "UP1 2023 · Soal 2",
    "exam": {
      "term": "UP1",
      "year": 2023,
      "number": 2
    },
    "analysisFormat": "thermal-fluid",
    "difficulty": "menengah",
    "estimatedMinutes": 25,
    "tags": [
      "m02",
      "essay"
    ],
    "known": "Pemanasan perlahan mengangkat piston tanpa gesekan. Kita memilih dua batas sistem: gas, lalu piston. Tekanan gas mengatasi atmosfer dan berat piston.",
    "statement": "Gas memuai pada 2 bar dari 3.53 ft³ menjadi 4.23 ft³. Energi internal gas naik 0.25 kJ. Tekanan atmosfer 1 bar. Piston bergerak lancar; kalor masuk dari alas. Untuk gas, hitung kerja dan kalor. Untuk piston, hitung kerja bersih dan perubahan energi potensial.",
    "given": [
      "$V_1=3.53\\,\\mathrm{ft^3}$; $V_2=4.23\\,\\mathrm{ft^3}$; $p_g=200\\,\\mathrm{kPa}$; $p_a=100\\,\\mathrm{kPa}$.",
      "$\\Delta U_g=0.25\\,\\mathrm{kJ}$; konversi $1\\,\\mathrm{ft}=0.3048\\,\\mathrm m$."
    ],
    "asked": "(a) $W_g,Q_g$ dalam kJ. (b) Kerja bersih keluar piston dan $\\Delta PE_p$ dalam kJ.",
    "assumptions": [
      "Gerak lambat memberi keseimbangan mekanik dan perubahan energi kinetik kecil.",
      "Gas tertutup; perubahan energi potensial gas kecil. Piston tidak menerima kalor dan tidak mengubah energi internal.",
      "Gunakan Q positif masuk dan W positif keluar dari setiap sistem yang dipilih."
    ],
    "steps": [
      {
        "title": "Hitung perpindahan volume",
        "content": "Kita ubah seluruh volume sebelum menghitung kerja:\n\n$$\\Delta V=(4.23-3.53)(0.3048)^3=0.0198218\\,\\mathrm{m^3}.$$\n\nSatuan kPa·m³ sama dengan kJ.",
        "formulaSources": [
          {
            "label": "MS2120 UP1 2023 · Q2",
            "url": "https://drive.google.com/file/d/13knkhJscEi9HRqeSEnWmljDjuzpnc2yT/view",
            "pages": [
              1
            ],
            "note": "Data dan target mengikuti nomor ini pada naskah sumber."
          },
          {
            "label": "Copy of Chapter 2 Moran-TH v1.pdf",
            "url": "https://drive.google.com/file/d/1nEJkfX4wIVj2MOK4O9GNFtD9vAoGNgfF/view",
            "pages": [
              11,
              12
            ],
            "note": "Penurunan memakai hukum atau model pada halaman ini. Angka hasil merupakan hitungan pembahasan."
          }
        ],
        "id": "termo-2023-up1-q2-s1"
      },
      {
        "title": "Terapkan neraca energi pada gas",
        "content": "Tekanan gas tetap, jadi\n\n$$W_g=\\int p_g\\,dV=p_g\\Delta V=3.9644\\,\\mathrm{kJ}.$$\n\nNeraca sistem tertutup $\\Delta U_g=Q_g-W_g$ memberi\n\n$$Q_g=0.25+3.9644=4.2144\\,\\mathrm{kJ}.$$\n\nKalor masuk memasok kerja piston dan kenaikan energi internal gas.",
        "formulaSources": [
          {
            "label": "MS2120 UP1 2023 · Q2",
            "url": "https://drive.google.com/file/d/13knkhJscEi9HRqeSEnWmljDjuzpnc2yT/view",
            "pages": [
              1
            ],
            "note": "Data dan target mengikuti nomor ini pada naskah sumber."
          },
          {
            "label": "Copy of Chapter 2 Moran-TH v1.pdf",
            "url": "https://drive.google.com/file/d/1nEJkfX4wIVj2MOK4O9GNFtD9vAoGNgfF/view",
            "pages": [
              11,
              22,
              25
            ],
            "note": "Penurunan memakai hukum atau model pada halaman ini. Angka hasil merupakan hitungan pembahasan."
          }
        ],
        "rationale": {
          "whyThisMethod": "Batas gas menerima kalor dari alas dan melepas kerja melalui piston."
        },
        "id": "termo-2023-up1-q2-s2"
      },
      {
        "title": "Pindahkan batas sistem ke piston",
        "content": "Sekarang pilih **piston saja** sebagai sistem tertutup, lalu ingat konvensi tanda kita: kerja **keluar** dari sistem bernilai positif ($+$) dan kerja **masuk** ke sistem bernilai negatif ($-$).\n\n1. Di permukaan bawah, gas mendorong piston naik sehingga piston **menerima** kerja sebesar $p_g\\Delta V = 3.9644\\,\\mathrm{kJ}$ (masuk ke sistem piston $\\implies -p_g\\Delta V$).\n2. Di permukaan atas, piston mendorong udara atmosfer naik sehingga piston **melakukan** kerja sebesar $p_a\\Delta V = 1.9822\\,\\mathrm{kJ}$ (keluar dari sistem piston $\\implies +p_a\\Delta V$).\n\nJumlahkan keduanya untuk memperoleh kerja bersih **keluar** dari piston:\n\n$$W_p = W_{\\text{piston}\\to\\text{atm}} + W_{\\text{gas}\\to\\text{piston}} = p_a\\Delta V - p_g\\Delta V = (p_a-p_g)\\Delta V = -1.9822\\,\\mathrm{kJ}.$$\n\nTanda negatif berarti piston menerima kerja bersih sebesar $1.9822\\,\\mathrm{kJ}$. Dengan $Q_p=0$, $\\Delta U_p\\approx0$, dan $\\Delta KE_p\\approx0$, neraca energi piston $\\Delta PE_p = Q_p - W_p$ memberi $\\Delta PE_p = -(-1.9822) = +1.9822\\,\\mathrm{kJ}$.",
        "hint": "Tentukan dulu arah aliran kerja pada sisi bawah dan sisi atas piston: kerja masuk diberi tanda negatif, kerja keluar diberi tanda positif.",
        "formulaSources": [
          {
            "label": "MS2120 UP1 2023 · Q2",
            "url": "https://drive.google.com/file/d/13knkhJscEi9HRqeSEnWmljDjuzpnc2yT/view",
            "pages": [
              1
            ],
            "note": "Data dan target mengikuti nomor ini pada naskah sumber."
          },
          {
            "label": "Copy of Chapter 2 Moran-TH v1.pdf",
            "url": "https://drive.google.com/file/d/1nEJkfX4wIVj2MOK4O9GNFtD9vAoGNgfF/view",
            "pages": [
              26,
              27
            ],
            "note": "Penurunan memakai hukum atau model pada halaman ini. Angka hasil merupakan hitungan pembahasan."
          }
        ],
        "rationale": {
          "whyThisMethod": "Piston menerima dua kerja tekanan yang arahnya berlawanan. Memisahkan sisi masuk ($-p_g\\Delta V$) dan sisi keluar ($+p_a\\Delta V$) membuat tanda negatif pada $W_p$ langsung terlihat maknanya.",
          "whyNotAlternative": "Mengambil gas dan piston sekaligus sebagai satu sistem memang menghilangkan kerja antarmuka $p_g\\Delta V$, tetapi tidak langsung menjawab subsoal yang menanyakan kerja bersih pada sistem piston saja.",
          "commonPitfall": "Kerja gas 3.9644 kJ tidak sama dengan kerja bersih piston karena sebagian kerja dipakai mendorong atmosfer."
        },
        "id": "termo-2023-up1-q2-s3"
      },
      {
        "title": "Periksa gaya dan tanda",
        "content": "Keseimbangan gaya memberi $(p_g-p_a)A=mg$. Kalikan dengan kenaikan piston $\\Delta z=\\Delta V/A$:\n\n$$mg\\Delta z=(p_g-p_a)\\Delta V=1.9822\\,\\mathrm{kJ}.$$\n\nHasil positif sesuai piston yang naik.",
        "formulaSources": [
          {
            "label": "MS2120 UP1 2023 · Q2",
            "url": "https://drive.google.com/file/d/13knkhJscEi9HRqeSEnWmljDjuzpnc2yT/view",
            "pages": [
              1
            ],
            "note": "Data dan target mengikuti nomor ini pada naskah sumber."
          },
          {
            "label": "Copy of Chapter 2 Moran-TH v1.pdf",
            "url": "https://drive.google.com/file/d/1nEJkfX4wIVj2MOK4O9GNFtD9vAoGNgfF/view",
            "pages": [
              26,
              27
            ],
            "note": "Penurunan memakai hukum atau model pada halaman ini. Angka hasil merupakan hitungan pembahasan."
          }
        ],
        "id": "termo-2023-up1-q2-s4"
      }
    ],
    "finalAnswer": "Gas: $W_g=3.964\\,\\mathrm{kJ}$ keluar; $Q_g=4.214\\,\\mathrm{kJ}$ masuk. Piston: $W_{p,\\mathrm{out}}=-1.982\\,\\mathrm{kJ}$, setara 1.982 kJ kerja bersih masuk; $\\Delta PE_p=+1.982\\,\\mathrm{kJ}$.",
    "takeaway": "Tetapkan batas sistem sebelum memberi tanda pada kerja.",
    "sourceNotes": [
      "Kutipan sumber memuat pembuka soal. Pernyataan di atas menata data dan seluruh subsoal agar mudah dibaca; gambar serta notasi asli tetap dapat diperiksa lewat berkas sumber."
    ],
    "sourceDetails": {
      "url": "https://drive.google.com/file/d/13knkhJscEi9HRqeSEnWmljDjuzpnc2yT/view",
      "file": "13knkhJscEi9HRqeSEnWmljDjuzpnc2yT.pdf",
      "pages": [
        1
      ],
      "original": "A piston-cylinder, initially at a volume of 3.53 ft³, undergoes a constant-pressure expansion at 2 bar to a final volume of 4.23 ft³ while slowly heated through the base. The change in internal energy of the gas is 0.25 kJ.",
      "originalLanguage": "en"
    },
    "simulation": {
      "id": "termo-2023-up1-q2-schematic",
      "type": "thermo-schematic",
      "params": [],
      "playback": false,
      "title": "Skema sistem",
      "caption": "Batas sistem dan arah aliran mengikuti analisis. Bentuk gambar tidak berskala.",
      "data": {
        "kind": "piston",
        "context": "Batas utama memilih gas. Untuk analisis piston, gunakan kedua gaya tekanan dan berat piston seperti pada langkah ketiga.",
        "contextEn": "The main boundary encloses the gas. For the piston analysis, use both pressure forces and piston weight as in step 3.",
        "labels": "{\"inside\": \"p_g=2\\\\,\\\\mathrm{bar}\", \"heat\": \"Q_g\", \"work\": \"W_g\"}"
      }
    }
  },
  {
    "id": "termo-2023-up1-q3",
    "kind": "problem",
    "slug": "termo-2023-up1-q3",
    "title": "Ubah skala suhu baru",
    "source": "UP1 2023 · Soal 3",
    "exam": {
      "term": "UP1",
      "year": 2023,
      "number": 3
    },
    "analysisFormat": "thermal-fluid",
    "difficulty": "dasar",
    "estimatedMinutes": 25,
    "tags": [
      "m01",
      "essay"
    ],
    "known": "Dua titik acuan menghubungkan skala S dengan Celsius. Kita memakai hubungan linear antara titik beku dan titik didih air.",
    "statement": "Pada skala S, air membeku pada 40°S dan mendidih pada 123°S. Ubah pembacaan 89°S ke °C, °F, K, dan °R.",
    "given": [
      "$40^\\circ S\\leftrightarrow0^\\circ C$; $123^\\circ S\\leftrightarrow100^\\circ C$; pembacaan $89^\\circ S$."
    ],
    "asked": "Empat nilai suhu untuk keadaan yang sama.",
    "assumptions": [
      "Skala baru linear. Titik beku dan didih memakai tekanan acuan yang sama. Soal ini hanya mengubah skala, tanpa sistem perpindahan energi."
    ],
    "steps": [
      {
        "title": "Samakan fraksi rentang suhu",
        "content": "Jarak 89°S dari titik beku adalah 49°S. Rentang beku sampai didih adalah 83°S. Fraksi yang sama berlaku pada Celsius:\n\n$$\\frac{T_C}{100}=\\frac{89-40}{123-40},\\qquad T_C=59.036^\\circ\\mathrm C.$$",
        "formulaSources": [
          {
            "label": "MS2120 UP1 2023 · Q3",
            "url": "https://drive.google.com/file/d/13knkhJscEi9HRqeSEnWmljDjuzpnc2yT/view",
            "pages": [
              1
            ],
            "note": "Data dan target mengikuti nomor ini pada naskah sumber."
          },
          {
            "label": "Chapter 1 Moran.pdf",
            "url": "https://drive.google.com/file/d/1fXnqa6z9HR5eSglvrs7x7Tt3EexFc_g2/view",
            "pages": [
              18,
              19
            ],
            "note": "Penurunan memakai hukum atau model pada halaman ini. Angka hasil merupakan hitungan pembahasan."
          }
        ],
        "rationale": {
          "whyThisMethod": "Dua titik menentukan kemiringan dan titik nol relasi linear."
        },
        "id": "termo-2023-up1-q3-s1"
      },
      {
        "title": "Ubah ke skala lain",
        "content": "Sekarang kita gunakan relasi suhu standar:\n\n$$T_F=\\tfrac95T_C+32=138.265^\\circ\\mathrm F,$$\n\n$$T_K=T_C+273.15=332.186\\,\\mathrm K,$$\n\n$$T_R=\\tfrac95T_K=597.935^\\circ\\mathrm R.$$\n\nPeriksa kedua titik acuan: rumus awal mengembalikan 0°C dan 100°C.",
        "formulaSources": [
          {
            "label": "MS2120 UP1 2023 · Q3",
            "url": "https://drive.google.com/file/d/13knkhJscEi9HRqeSEnWmljDjuzpnc2yT/view",
            "pages": [
              1
            ],
            "note": "Data dan target mengikuti nomor ini pada naskah sumber."
          },
          {
            "label": "Chapter 1 Moran.pdf",
            "url": "https://drive.google.com/file/d/1fXnqa6z9HR5eSglvrs7x7Tt3EexFc_g2/view",
            "pages": [
              18,
              19
            ],
            "note": "Penurunan memakai hukum atau model pada halaman ini. Angka hasil merupakan hitungan pembahasan."
          }
        ],
        "rationale": {
          "whyThisMethod": "Kelvin dan Rankine mengukur suhu dari nol absolut.",
          "commonPitfall": "Temperatur absolut dan beda temperatur memakai aturan konversi yang berbeda."
        },
        "id": "termo-2023-up1-q3-s2"
      }
    ],
    "finalAnswer": "$89^\\circ S=59.04^\\circ C=138.27^\\circ F=332.19\\,K=597.94^\\circ R$.",
    "takeaway": "Kurangi titik nol skala sebelum membandingkan rentangnya.",
    "sourceNotes": [
      "Kutipan sumber memuat pembuka soal. Pernyataan di atas menata data dan seluruh subsoal agar mudah dibaca; gambar serta notasi asli tetap dapat diperiksa lewat berkas sumber."
    ],
    "sourceDetails": {
      "url": "https://drive.google.com/file/d/13knkhJscEi9HRqeSEnWmljDjuzpnc2yT/view",
      "file": "13knkhJscEi9HRqeSEnWmljDjuzpnc2yT.pdf",
      "pages": [
        1
      ],
      "original": "In new temperature scale (°S), the freezing point of water is 40°S, while boiling point of water is 123°S. If a measurement shows 89°S, what is the temperature in °C, °F, K, and °R?",
      "originalLanguage": "en"
    },
    "theoryOnly": true
  },
  {
    "id": "termo-2023-up1-q4",
    "kind": "problem",
    "slug": "termo-2023-up1-q4",
    "title": "Waktu pembekuan dan COP kulkas",
    "source": "UP1 2023 · Soal 4",
    "exam": {
      "term": "UP1",
      "year": 2023,
      "number": 4
    },
    "analysisFormat": "thermal-fluid",
    "difficulty": "menengah",
    "estimatedMinutes": 25,
    "tags": [
      "m02",
      "essay"
    ],
    "known": "Kulkas menerima daya listrik dan mengambil kalor dari daging. Kulkas membuang jumlah keduanya ke ruangan.",
    "statement": "Kulkas memakai daya rata-rata 0.15 kW dan membuang kalor 0.60 kW. Total kalor yang harus keluar dari daging 5000 kJ. Gambar aliran energi, hitung waktu pendinginan dalam jam, lalu COP.",
    "given": [
      "$\\dot W_{in}=0.15\\,\\mathrm{kW}$; $\\dot Q_H=0.60\\,\\mathrm{kW}$; $Q_L=5000\\,\\mathrm{kJ}$."
    ],
    "asked": "(a) Skema energi; (b) waktu; (c) COP refrigerasi.",
    "assumptions": [
      "Mesin menjalani siklus; perubahan energi tersimpan satu siklus nol. Gunakan laju rata-rata selama proses.",
      "Seluruh kalor beban berasal dari daging; abaikan kebocoran kalor dan energi tambahan lain."
    ],
    "steps": [
      {
        "title": "Susun neraca mesin siklus",
        "content": "Tiga panah pada skema adalah $\\dot Q_L$ dari daging ke mesin, $\\dot W_{in}$ masuk, dan $\\dot Q_H$ ke ruangan. Dengan energi tersimpan rata-rata tetap,\n\n$$0=\\dot Q_L+\\dot W_{in}-\\dot Q_H.$$\n\nMaka $\\dot Q_L=0.60-0.15=0.45$ kW.",
        "formulaSources": [
          {
            "label": "MS2120 UP1 2023 · Q4",
            "url": "https://drive.google.com/file/d/13knkhJscEi9HRqeSEnWmljDjuzpnc2yT/view",
            "pages": [
              1
            ],
            "note": "Data dan target mengikuti nomor ini pada naskah sumber."
          },
          {
            "label": "Copy of Chapter 2 Moran-TH v1.pdf",
            "url": "https://drive.google.com/file/d/1nEJkfX4wIVj2MOK4O9GNFtD9vAoGNgfF/view",
            "pages": [
              33
            ],
            "note": "Penurunan memakai hukum atau model pada halaman ini. Angka hasil merupakan hitungan pembahasan."
          }
        ],
        "rationale": {
          "whyThisMethod": "Kapasitas pendinginan adalah kalor yang masuk dari beban dingin."
        },
        "id": "termo-2023-up1-q4-s1"
      },
      {
        "title": "Hitung waktu dari energi beban",
        "content": "Kita membagi energi dengan laju pengambilannya:\n\n$$t=\\frac{Q_L}{\\dot Q_L}=\\frac{5000\\,\\mathrm{kJ}}{0.45\\,\\mathrm{kJ/s}}=11111.1\\,\\mathrm s=3.086\\,\\mathrm h.$$\n\nMemakai 0.60 kW akan mencampur kalor daging dengan energi listrik.",
        "formulaSources": [
          {
            "label": "MS2120 UP1 2023 · Q4",
            "url": "https://drive.google.com/file/d/13knkhJscEi9HRqeSEnWmljDjuzpnc2yT/view",
            "pages": [
              1
            ],
            "note": "Data dan target mengikuti nomor ini pada naskah sumber."
          },
          {
            "label": "Copy of Chapter 2 Moran-TH v1.pdf",
            "url": "https://drive.google.com/file/d/1nEJkfX4wIVj2MOK4O9GNFtD9vAoGNgfF/view",
            "pages": [
              33
            ],
            "note": "Penurunan memakai hukum atau model pada halaman ini. Angka hasil merupakan hitungan pembahasan."
          }
        ],
        "id": "termo-2023-up1-q4-s2"
      },
      {
        "title": "Bandingkan manfaat dengan kerja masuk",
        "content": "Untuk kulkas, manfaatnya adalah kalor yang kita ambil dari ruang dingin:\n\n$$\\mathrm{COP}_R=\\frac{\\dot Q_L}{\\dot W_{in}}=\\frac{0.45}{0.15}=3.00.$$\n\nCOP tanpa satuan. Nilainya boleh melebihi satu karena kerja memindahkan kalor.",
        "formulaSources": [
          {
            "label": "MS2120 UP1 2023 · Q4",
            "url": "https://drive.google.com/file/d/13knkhJscEi9HRqeSEnWmljDjuzpnc2yT/view",
            "pages": [
              1
            ],
            "note": "Data dan target mengikuti nomor ini pada naskah sumber."
          },
          {
            "label": "Copy of Chapter 2 Moran-TH v1.pdf",
            "url": "https://drive.google.com/file/d/1nEJkfX4wIVj2MOK4O9GNFtD9vAoGNgfF/view",
            "pages": [
              33
            ],
            "note": "Penurunan memakai hukum atau model pada halaman ini. Angka hasil merupakan hitungan pembahasan."
          }
        ],
        "id": "termo-2023-up1-q4-s3"
      }
    ],
    "finalAnswer": "$\\dot Q_L=0.450\\,\\mathrm{kW}$; $t=3.086\\,\\mathrm h$; $\\mathrm{COP}_R=3.00$.",
    "takeaway": "Pisahkan kalor beban dingin, kalor buangan, dan kerja listrik.",
    "sourceNotes": [
      "Kutipan sumber memuat pembuka soal. Pernyataan di atas menata data dan seluruh subsoal agar mudah dibaca; gambar serta notasi asli tetap dapat diperiksa lewat berkas sumber."
    ],
    "sourceDetails": {
      "url": "https://drive.google.com/file/d/13knkhJscEi9HRqeSEnWmljDjuzpnc2yT/view",
      "file": "13knkhJscEi9HRqeSEnWmljDjuzpnc2yT.pdf",
      "pages": [
        1
      ],
      "original": "A refrigerator (shown in the right figure) freezes meat. During the process it receives an averaged power input of 0.15 kW while rejecting energy by heat transfer to the surroundings at an average rate of 0.6 kW.",
      "originalLanguage": "en"
    },
    "simulation": {
      "id": "termo-2023-up1-q4-schematic",
      "type": "thermo-schematic",
      "params": [],
      "playback": false,
      "title": "Skema sistem",
      "caption": "Batas sistem dan arah aliran mengikuti analisis. Bentuk gambar tidak berskala.",
      "data": {
        "kind": "heat-pump",
        "labels": "{\"work\": \"\\\\dot W=0.15\\\\,\\\\mathrm{kW}\"}"
      }
    }
  },
  {
    "id": "termo-2024-up1-q1",
    "kind": "problem",
    "slug": "termo-2024-up1-q1",
    "title": "Bedakan tiga bentuk energi tersimpan",
    "source": "UP1 2024 · Soal 1",
    "exam": {
      "term": "UP1",
      "year": 2024,
      "number": 1
    },
    "analysisFormat": "thermal-fluid",
    "difficulty": "dasar",
    "estimatedMinutes": 24,
    "tags": [
      "m02",
      "essay"
    ],
    "known": "Satu benda dapat menyimpan energi dalam gerak keseluruhan, posisi, dan keadaan internalnya. Soal meminta kita memisahkan ketiga tingkat ini.",
    "statement": "Dalam termodinamika klasik, energi zat mencakup energi internal U, energi kinetik KE, dan energi potensial PE. Jelaskan perbedaan konsep U dari KE dan PE.",
    "given": [
      "Soal konsep; tidak memberi angka atau sistem aliran tertentu."
    ],
    "asked": "Makna fisik U, KE, dan PE serta pengaruh acuan pengamat.",
    "assumptions": [
      "Tinjau benda makroskopik; pisahkan gerak pusat massa dari gerak mikroskopik di dalamnya."
    ],
    "steps": [
      {
        "title": "Pisahkan gerak dan posisi keseluruhan",
        "content": "Energi kinetik makroskopik mengikuti kecepatan pusat massa: $KE=mV^2/2$. Energi potensial gravitasi dekat permukaan bumi mengikuti ketinggian: $PE=mgz$. Keduanya memerlukan acuan gerak atau ketinggian. Mengangkat bejana menaikkan PE meski suhu isinya tetap.",
        "formulaSources": [
          {
            "label": "MS2103 UP1 2024 · Q1",
            "url": "https://drive.google.com/file/d/1118-cIxqeR5F6SPucrQKvLjecnieQBFg/view",
            "pages": [
              1
            ],
            "note": "Data dan target mengikuti nomor ini pada naskah sumber."
          },
          {
            "label": "Copy of Chapter 2 Moran-TH v1.pdf",
            "url": "https://drive.google.com/file/d/1nEJkfX4wIVj2MOK4O9GNFtD9vAoGNgfF/view",
            "pages": [
              3,
              4,
              5
            ],
            "note": "Penurunan memakai hukum atau model pada halaman ini. Angka hasil merupakan hitungan pembahasan."
          }
        ],
        "id": "termo-2024-up1-q1-s1"
      },
      {
        "title": "Jelaskan energi di dalam zat",
        "content": "Energi internal U mencakup gerak mikroskopik dan interaksi antar partikel. Translasi acak, rotasi, getaran, dan ikatan dapat berkontribusi. U tetap ada saat pusat massa diam. Pemanasan dapat menaikkan U tanpa menggerakkan bejana.\n\nKita menulis $E=U+KE+PE$ tanpa memasukkan gerak pusat massa dua kali. Untuk zat nyata, U dapat bergantung pada lebih dari suhu; hubungan $u=u(T)$ khusus berlaku pada model gas ideal.",
        "formulaSources": [
          {
            "label": "MS2103 UP1 2024 · Q1",
            "url": "https://drive.google.com/file/d/1118-cIxqeR5F6SPucrQKvLjecnieQBFg/view",
            "pages": [
              1
            ],
            "note": "Data dan target mengikuti nomor ini pada naskah sumber."
          },
          {
            "label": "Copy of Chapter 2 Moran-TH v1.pdf",
            "url": "https://drive.google.com/file/d/1nEJkfX4wIVj2MOK4O9GNFtD9vAoGNgfF/view",
            "pages": [
              15
            ],
            "note": "Penurunan memakai hukum atau model pada halaman ini. Angka hasil merupakan hitungan pembahasan."
          },
          {
            "label": "Copy of Chapter 3 Moran-TH v1.pdf",
            "url": "https://drive.google.com/file/d/1no7MayH0xkGZQKMD5dJ1A5MCqDhGPT5v/view",
            "pages": [
              39
            ],
            "note": "Penurunan memakai hukum atau model pada halaman ini. Angka hasil merupakan hitungan pembahasan."
          }
        ],
        "rationale": {
          "whyThisMethod": "Pemisahan ini menjaga neraca energi tetap konsisten saat acuan gerak berubah."
        },
        "id": "termo-2024-up1-q1-s2"
      }
    ],
    "finalAnswer": "U menyatakan energi mikroskopik zat. KE menyatakan gerak keseluruhan, dan PE menyatakan posisi dalam medan gaya.",
    "takeaway": "Suhu tetap tidak menjamin total energi benda tetap jika benda bergerak atau naik.",
    "sourceNotes": [
      "Kutipan sumber memuat pembuka soal. Pernyataan di atas menata data dan seluruh subsoal agar mudah dibaca; gambar serta notasi asli tetap dapat diperiksa lewat berkas sumber."
    ],
    "sourceDetails": {
      "url": "https://drive.google.com/file/d/1118-cIxqeR5F6SPucrQKvLjecnieQBFg/view",
      "file": "1118-cIxqeR5F6SPucrQKvLjecnieQBFg.pdf",
      "pages": [
        1
      ],
      "original": "In classical thermodynamics, the energy of a substance consists of internal energy (U), kinetic energy (KE), and potential energy (PE). How does the concept of internal energy (U) differ from kinetic (KE) and potential energy (PE)?",
      "originalLanguage": "en"
    },
    "theoryOnly": true
  },
  {
    "id": "termo-2024-up1-q2",
    "kind": "problem",
    "slug": "termo-2024-up1-q2",
    "title": "Hitung perubahan energi saat gas dikompresi",
    "source": "UP1 2024 · Soal 2",
    "exam": {
      "term": "UP1",
      "year": 2024,
      "number": 2
    },
    "analysisFormat": "thermal-fluid",
    "difficulty": "dasar",
    "estimatedMinutes": 24,
    "tags": [
      "m02",
      "essay"
    ],
    "known": "Piston menekan gas yang tetap berada dalam silinder. Kerja masuk menambah energi, sedangkan kalor keluar menguranginya.",
    "statement": "Piston memampatkan gas. Gambar skema dan pilih sistem tertutup atau volume atur. Jika kerja masuk 50 kJ dan gas melepas kalor 10 kJ, hitung perubahan energi internal serta arah perubahannya.",
    "given": [
      "$W_{in}=50\\,\\mathrm{kJ}$; $Q_{out}=10\\,\\mathrm{kJ}$."
    ],
    "asked": "(a) Skema; (b) jenis sistem; (c) $\\Delta U$ dalam kJ.",
    "assumptions": [
      "Tidak ada massa melintasi piston atau dinding. Batas boleh bergerak meski sistem tertutup.",
      "Abaikan perubahan energi kinetik dan potensial gas."
    ],
    "steps": [
      {
        "title": "Pilih gas sebagai sistem tertutup",
        "content": "Kita menggambar batas di sepanjang dinding, alas, dan muka piston. Panah kerja mengarah masuk saat piston turun. Panah kalor mengarah keluar. Massa gas tidak keluar, sehingga sistemnya **tertutup**.",
        "formulaSources": [
          {
            "label": "MS2103 UP1 2024 · Q2",
            "url": "https://drive.google.com/file/d/1118-cIxqeR5F6SPucrQKvLjecnieQBFg/view",
            "pages": [
              1
            ],
            "note": "Data dan target mengikuti nomor ini pada naskah sumber."
          },
          {
            "label": "Chapter 1 Moran.pdf",
            "url": "https://drive.google.com/file/d/1fXnqa6z9HR5eSglvrs7x7Tt3EexFc_g2/view",
            "pages": [
              5,
              6
            ],
            "note": "Penurunan memakai hukum atau model pada halaman ini. Angka hasil merupakan hitungan pembahasan."
          }
        ],
        "id": "termo-2024-up1-q2-s1"
      },
      {
        "title": "Gunakan satu aturan tanda",
        "content": "Ambil Q positif masuk dan W positif keluar. Data soal menjadi $Q=-10$ kJ dan $W=-50$ kJ. Neraca energi\n\n$$\\Delta U+\\Delta KE+\\Delta PE=Q-W$$\n\nmenjadi $\\Delta U=Q-W$.",
        "formulaSources": [
          {
            "label": "MS2103 UP1 2024 · Q2",
            "url": "https://drive.google.com/file/d/1118-cIxqeR5F6SPucrQKvLjecnieQBFg/view",
            "pages": [
              1
            ],
            "note": "Data dan target mengikuti nomor ini pada naskah sumber."
          },
          {
            "label": "Copy of Chapter 2 Moran-TH v1.pdf",
            "url": "https://drive.google.com/file/d/1nEJkfX4wIVj2MOK4O9GNFtD9vAoGNgfF/view",
            "pages": [
              22
            ],
            "note": "Penurunan memakai hukum atau model pada halaman ini. Angka hasil merupakan hitungan pembahasan."
          }
        ],
        "rationale": {
          "whyThisMethod": "Satu aturan tanda mencegah kerja masuk terhitung sebagai kehilangan energi."
        },
        "id": "termo-2024-up1-q2-s2"
      },
      {
        "title": "Hitung kenaikan energi internal",
        "content": "Substitusi memberi\n\n$$\\Delta U=(-10)-(-50)=+40\\,\\mathrm{kJ}.$$\n\nGas menerima 50 kJ lewat kerja dan kehilangan 10 kJ lewat kalor. Sisa 40 kJ menambah energi internal.",
        "formulaSources": [
          {
            "label": "MS2103 UP1 2024 · Q2",
            "url": "https://drive.google.com/file/d/1118-cIxqeR5F6SPucrQKvLjecnieQBFg/view",
            "pages": [
              1
            ],
            "note": "Data dan target mengikuti nomor ini pada naskah sumber."
          },
          {
            "label": "Copy of Chapter 2 Moran-TH v1.pdf",
            "url": "https://drive.google.com/file/d/1nEJkfX4wIVj2MOK4O9GNFtD9vAoGNgfF/view",
            "pages": [
              22,
              25
            ],
            "note": "Penurunan memakai hukum atau model pada halaman ini. Angka hasil merupakan hitungan pembahasan."
          }
        ],
        "id": "termo-2024-up1-q2-s3"
      }
    ],
    "finalAnswer": "Sistem gas tertutup; $\\Delta U=+40\\,\\mathrm{kJ}$, sehingga energi internal meningkat.",
    "takeaway": "Batas yang bergerak tidak membuat sistem terbuka; aliran massa yang menentukan.",
    "sourceNotes": [
      "Kutipan sumber memuat pembuka soal. Pernyataan di atas menata data dan seluruh subsoal agar mudah dibaca; gambar serta notasi asli tetap dapat diperiksa lewat berkas sumber."
    ],
    "sourceDetails": {
      "url": "https://drive.google.com/file/d/1118-cIxqeR5F6SPucrQKvLjecnieQBFg/view",
      "file": "1118-cIxqeR5F6SPucrQKvLjecnieQBFg.pdf",
      "pages": [
        1
      ],
      "original": "A piston compresses gas in a cylinder. a) Draw the schematic of the system. b) Determine whether the system is a closed system or control volume.",
      "originalLanguage": "en"
    },
    "simulation": {
      "id": "termo-2024-up1-q2-schematic",
      "type": "thermo-schematic",
      "params": [],
      "playback": false,
      "title": "Skema sistem",
      "caption": "Batas sistem dan arah aliran mengikuti analisis. Bentuk gambar tidak berskala.",
      "data": {
        "kind": "piston",
        "work": "in",
        "heat": "out",
        "labels": "{\"heat\": \"Q_{out}=10\\\\,\\\\mathrm{kJ}\", \"work\": \"W_{in}=50\\\\,\\\\mathrm{kJ}\"}"
      }
    }
  },
  {
    "id": "termo-2024-up1-q3",
    "kind": "problem",
    "slug": "termo-2024-up1-q3",
    "title": "Dari tinggi fase ke kualitas massa",
    "source": "UP1 2024 · Soal 3",
    "exam": {
      "term": "UP1",
      "year": 2024,
      "number": 3
    },
    "analysisFormat": "thermal-fluid",
    "difficulty": "menengah",
    "estimatedMinutes": 24,
    "tags": [
      "m03",
      "essay"
    ],
    "known": "Silinder kaku berisi air jenuh dua fase. Gambar menunjukkan tinggi cairan dan uap. Kita harus mengubah volume menjadi massa sebelum mencari kualitas.",
    "statement": "Campuran cair-uap air pada 150°C berada dalam silinder tertutup dengan luas penampang seragam. Skala gambar menunjukkan dasar 0, batas cairan-uap 20, dan puncak 50. Tentukan kualitas campuran dalam persen.",
    "given": [
      "$T=150^\\circ C$; tinggi cairan 20 bagian skala; tinggi uap $50-20=30$ bagian. Satuan panjang saling habis dalam rasio."
    ],
    "asked": "$x=m_g/(m_f+m_g)$ dalam persen massa.",
    "assumptions": [
      "Dua fase setimbang pada 150°C dan luas penampang seragam. Abaikan ketebalan antarmuka."
    ],
    "steps": [
      {
        "title": "Baca volume dari gambar",
        "content": "Jika luas penampang A, volume cairan $V_f=20A$ dan volume uap $V_g=30A$ dalam satuan skala yang sama. Rasio volume uap adalah $30/50=60\\%$. Namun **kualitas** memakai massa uap, bukan volume uap.",
        "formulaSources": [
          {
            "label": "MS2103 UP1 2024 · Q3",
            "url": "https://drive.google.com/file/d/1118-cIxqeR5F6SPucrQKvLjecnieQBFg/view",
            "pages": [
              1
            ],
            "note": "Data dan target mengikuti nomor ini pada naskah sumber."
          },
          {
            "label": "Copy of Chapter 3 Moran-TH v1.pdf",
            "url": "https://drive.google.com/file/d/1no7MayH0xkGZQKMD5dJ1A5MCqDhGPT5v/view",
            "pages": [
              5
            ],
            "note": "Penurunan memakai hukum atau model pada halaman ini. Angka hasil merupakan hitungan pembahasan."
          }
        ],
        "id": "termo-2024-up1-q3-s1"
      },
      {
        "title": "Ubah volume tiap fase menjadi massa",
        "content": "Data tambahan IF97 pada 150°C memberi\n\n$$v_f=0.00109050,\\qquad v_g=0.392502\\quad\\mathrm{m^3/kg}.$$\n\nMassa tiap fase adalah $m_f=V_f/v_f$ dan $m_g=V_g/v_g$. Maka\n\n$$x=\\frac{30A/v_g}{20A/v_f+30A/v_g}=0.0041502.$$\n\nLuas A dan satuan tinggi hilang dari rasio.",
        "formulaSources": [
          {
            "label": "MS2103 UP1 2024 · Q3",
            "url": "https://drive.google.com/file/d/1118-cIxqeR5F6SPucrQKvLjecnieQBFg/view",
            "pages": [
              1
            ],
            "note": "Data dan target mengikuti nomor ini pada naskah sumber."
          },
          {
            "label": "Copy of Chapter 3 Moran-TH v1.pdf",
            "url": "https://drive.google.com/file/d/1no7MayH0xkGZQKMD5dJ1A5MCqDhGPT5v/view",
            "pages": [
              5,
              7
            ],
            "note": "Penurunan memakai hukum atau model pada halaman ini. Angka hasil merupakan hitungan pembahasan."
          },
          {
            "label": "CoolProp 8.1.0 · IAPWS-IF97",
            "url": "https://coolprop.org/fluid_properties/IF97.html",
            "note": "Data sifat tambahan dari IAPWS-IF97; bukan salinan tabel atau kunci jawaban dosen."
          }
        ],
        "rationale": {
          "whyThisMethod": "Uap jauh lebih renggang daripada cairan, sehingga volume besar dapat membawa massa kecil."
        },
        "id": "termo-2024-up1-q3-s2"
      },
      {
        "title": "Periksa arti persen",
        "content": "Kalikan fraksi massa dengan 100: $x=0.4150\\%$. Nilai kecil ini wajar karena $v_g/v_f\\approx360$. Uap mengambil 60% volume tetapi hanya sekitar 0.415% massa total.",
        "formulaSources": [
          {
            "label": "MS2103 UP1 2024 · Q3",
            "url": "https://drive.google.com/file/d/1118-cIxqeR5F6SPucrQKvLjecnieQBFg/view",
            "pages": [
              1
            ],
            "note": "Data dan target mengikuti nomor ini pada naskah sumber."
          },
          {
            "label": "Copy of Chapter 3 Moran-TH v1.pdf",
            "url": "https://drive.google.com/file/d/1no7MayH0xkGZQKMD5dJ1A5MCqDhGPT5v/view",
            "pages": [
              5
            ],
            "note": "Penurunan memakai hukum atau model pada halaman ini. Angka hasil merupakan hitungan pembahasan."
          },
          {
            "label": "CoolProp 8.1.0 · IAPWS-IF97",
            "url": "https://coolprop.org/fluid_properties/IF97.html",
            "note": "Data sifat tambahan dari IAPWS-IF97; bukan salinan tabel atau kunci jawaban dosen."
          }
        ],
        "checkpoint": {
          "prompt": "Apakah 60% langsung menjawab kualitas?",
          "options": [
            {
              "id": "a",
              "label": "Tidak; kita perlu massa tiap fase",
              "feedback": "Benar. Massa memerlukan volume spesifik tiap fase."
            },
            {
              "id": "b",
              "label": "Ya; tinggi uap adalah kualitas",
              "feedback": "Tinggi memberi fraksi volume pada penampang seragam.",
              "misconceptionTag": "model-choice"
            }
          ],
          "correctOptionId": "a"
        },
        "id": "termo-2024-up1-q3-s3"
      }
    ],
    "finalAnswer": "$x\\approx0.004150=0.4150\\%$ massa uap.",
    "takeaway": "Kualitas, fraksi volume, dan rasio tinggi adalah tiga besaran yang berbeda.",
    "sourceNotes": [
      "Kutipan sumber memuat pembuka soal. Pernyataan di atas menata data dan seluruh subsoal agar mudah dibaca; gambar serta notasi asli tetap dapat diperiksa lewat berkas sumber."
    ],
    "sourceDetails": {
      "url": "https://drive.google.com/file/d/1118-cIxqeR5F6SPucrQKvLjecnieQBFg/view",
      "file": "1118-cIxqeR5F6SPucrQKvLjecnieQBFg.pdf",
      "pages": [
        1
      ],
      "original": "Figure shows a closed, rigid cylinder containing a mixture of liquid-vapor of water at 150 °C. Determine the quality of the mixture, expressed as a percent.",
      "originalLanguage": "en"
    },
    "simulation": {
      "id": "termo-2024-up1-q3-schematic",
      "type": "thermo-schematic",
      "params": [],
      "playback": false,
      "title": "Skema sistem",
      "caption": "Batas sistem dan arah aliran mengikuti analisis. Bentuk gambar tidak berskala.",
      "data": {
        "kind": "tank",
        "liquidFraction": 0.4,
        "context": "Penampang seragam: lapisan cair mengambil 20/50 tinggi, uap 30/50 tinggi. Skala tinggi menyatakan volume, bukan massa. Suhu kedua fase 150°C.",
        "contextEn": "Uniform cross section: liquid occupies 20/50 of the height and vapor 30/50. Height fractions describe volume, not mass. Both phases are at 150°C.",
        "labels": "{\"heat\": \"Q=0\"}"
      }
    }
  },
  {
    "id": "termo-2024-up1-q4",
    "kind": "problem",
    "slug": "termo-2024-up1-q4",
    "title": "Siklus CO₂ dengan ekspansi politropik",
    "source": "UP1 2024 · Soal 4",
    "exam": {
      "term": "UP1",
      "year": 2024,
      "number": 4
    },
    "analysisFormat": "thermal-fluid",
    "difficulty": "lanjut",
    "estimatedMinutes": 24,
    "tags": [
      "m02",
      "essay"
    ],
    "known": "Dua kilogram CO₂ menjalani tiga proses dan kembali ke keadaan awal. Luas bersih diagram p-v menentukan kerja siklus.",
    "statement": "CO₂ mula-mula pada 1 bar dan 300 K. Massa 2 kg. Proses 1 ke 2 berlangsung pada volume tetap sampai 4 bar. Proses 2 ke 3 memuai dengan $pv^{1.28}$ tetap. Proses 3 ke 1 menekan gas pada tekanan tetap. Gunakan gas ideal, abaikan energi kinetik dan potensial. Gambar p-v dan hitung efisiensi termal.",
    "given": [
      "$m=2\\,\\mathrm{kg}$; $p_1=p_3=100\\,\\mathrm{kPa}$; $p_2=400\\,\\mathrm{kPa}$; $T_1=300\\,\\mathrm K$; $n=1.28$.",
      "Konstanta CO₂: $R=0.188924\\,\\mathrm{kJ/(kg\\,K)}$ dari model sifat tambahan."
    ],
    "asked": "(a) Diagram p-v dengan arah proses; (b) $\\eta_{th}$.",
    "assumptions": [
      "Gas ideal dengan kalor jenis berubah terhadap suhu. Rentang suhu luas, sehingga jangan langsung memakai cp pada 300 K.",
      "Proses kuasistatik memberi $W=\\int p\\,dV$; Q positif masuk dan W positif keluar."
    ],
    "steps": [
      {
        "title": "Tentukan ketiga keadaan",
        "content": "Pada volume tetap, $T_2/T_1=p_2/p_1$, jadi $T_2=1200$ K. Untuk proses politropik,\n\n$$\\frac{v_3}{v_2}=\\left(\\frac{p_2}{p_3}\\right)^{1/n}=4^{1/1.28}=2.95365.$$\n\nKarena $p_3=p_1$ dan $v_2=v_1$, $T_3=300(2.95365)=886.096$ K. Dengan $v_1=RT_1/p_1$, kita mendapat $v_1=v_2=0.566772$ dan $v_3=1.674048$ m³/kg.",
        "formulaSources": [
          {
            "label": "MS2103 UP1 2024 · Q4",
            "url": "https://drive.google.com/file/d/1118-cIxqeR5F6SPucrQKvLjecnieQBFg/view",
            "pages": [
              2
            ],
            "note": "Data dan target mengikuti nomor ini pada naskah sumber."
          },
          {
            "label": "Copy of Chapter 3 Moran-TH v1.pdf",
            "url": "https://drive.google.com/file/d/1no7MayH0xkGZQKMD5dJ1A5MCqDhGPT5v/view",
            "pages": [
              36,
              45
            ],
            "note": "Penurunan memakai hukum atau model pada halaman ini. Angka hasil merupakan hitungan pembahasan."
          }
        ],
        "id": "termo-2024-up1-q4-s1"
      },
      {
        "title": "Hitung kerja setiap proses",
        "content": "Garis 1 ke 2 vertikal pada p-v, jadi $W_{12}=0$. Integrasi $pV^n=C$ memberi\n\n$$W_{23}=\\frac{mR(T_3-T_2)}{1-n}=423.601\\,\\mathrm{kJ}.$$\n\nPada tekanan tetap,\n\n$$W_{31}=mR(T_1-T_3)=-221.455\\,\\mathrm{kJ}.$$\n\nKerja bersih $W_{net}=202.145$ kJ positif, sesuai arah siklus searah jarum jam.",
        "formulaSources": [
          {
            "label": "MS2103 UP1 2024 · Q4",
            "url": "https://drive.google.com/file/d/1118-cIxqeR5F6SPucrQKvLjecnieQBFg/view",
            "pages": [
              2
            ],
            "note": "Data dan target mengikuti nomor ini pada naskah sumber."
          },
          {
            "label": "Copy of Chapter 2 Moran-TH v1.pdf",
            "url": "https://drive.google.com/file/d/1nEJkfX4wIVj2MOK4O9GNFtD9vAoGNgfF/view",
            "pages": [
              11,
              12,
              13
            ],
            "note": "Penurunan memakai hukum atau model pada halaman ini. Angka hasil merupakan hitungan pembahasan."
          }
        ],
        "rationale": {
          "whyThisMethod": "Kerja mengikuti lintasan p-v, sementara perubahan U hanya mengikuti keadaan ujung."
        },
        "id": "termo-2024-up1-q4-s2"
      },
      {
        "title": "Tentukan kalor dari perubahan u(T)",
        "content": "Kita gunakan $Q_{ij}=m(u_j-u_i)+W_{ij}$. Data tambahan gas ideal memberi selisih energi, tanpa mencampur datum:\n\n| Proses | $\\Delta U$ (kJ) | W (kJ) | Q (kJ) |\n| --- | ---: | ---: | ---: |\n| 1 ke 2 | 1678.253 | 0 | 1678.253 |\n| 2 ke 3 | −662.131 | 423.601 | −238.530 |\n| 3 ke 1 | −1016.122 | −221.455 | −1237.577 |\n\nHanya proses 1 ke 2 menerima kalor. Jangan menjumlahkan besar seluruh Q sebagai masukan.",
        "formulaSources": [
          {
            "label": "MS2103 UP1 2024 · Q4",
            "url": "https://drive.google.com/file/d/1118-cIxqeR5F6SPucrQKvLjecnieQBFg/view",
            "pages": [
              2
            ],
            "note": "Data dan target mengikuti nomor ini pada naskah sumber."
          },
          {
            "label": "Copy of Chapter 2 Moran-TH v1.pdf",
            "url": "https://drive.google.com/file/d/1nEJkfX4wIVj2MOK4O9GNFtD9vAoGNgfF/view",
            "pages": [
              22
            ],
            "note": "Penurunan memakai hukum atau model pada halaman ini. Angka hasil merupakan hitungan pembahasan."
          },
          {
            "label": "Copy of Chapter 3 Moran-TH v1.pdf",
            "url": "https://drive.google.com/file/d/1no7MayH0xkGZQKMD5dJ1A5MCqDhGPT5v/view",
            "pages": [
              39,
              41
            ],
            "note": "Penurunan memakai hukum atau model pada halaman ini. Angka hasil merupakan hitungan pembahasan."
          },
          {
            "label": "CoolProp 8.1.0 · ideal-gas properties",
            "url": "https://coolprop.org/coolprop/IdealGas.html",
            "note": "Data tambahan h(T), u(T), dan s gas ideal. Gunakan selisih sifat dalam datum yang sama."
          }
        ],
        "id": "termo-2024-up1-q4-s3"
      },
      {
        "title": "Hitung efisiensi dan tutup neraca",
        "content": "Efisiensi termal adalah\n\n$$\\eta_{th}=\\frac{W_{net}}{Q_{in}}=\\frac{202.145}{1678.253}=0.12045.$$\n\nJumlah Q sama dengan 202.145 kJ, cocok dengan kerja bersih karena $\\Delta U_{cycle}=0$. Hasil sekitar 12.0% mengikuti cp yang berubah terhadap suhu.",
        "formulaSources": [
          {
            "label": "MS2103 UP1 2024 · Q4",
            "url": "https://drive.google.com/file/d/1118-cIxqeR5F6SPucrQKvLjecnieQBFg/view",
            "pages": [
              2
            ],
            "note": "Data dan target mengikuti nomor ini pada naskah sumber."
          },
          {
            "label": "Copy of Chapter 2 Moran-TH v1.pdf",
            "url": "https://drive.google.com/file/d/1nEJkfX4wIVj2MOK4O9GNFtD9vAoGNgfF/view",
            "pages": [
              33
            ],
            "note": "Penurunan memakai hukum atau model pada halaman ini. Angka hasil merupakan hitungan pembahasan."
          },
          {
            "label": "CoolProp 8.1.0 · ideal-gas properties",
            "url": "https://coolprop.org/coolprop/IdealGas.html",
            "note": "Data tambahan h(T), u(T), dan s gas ideal. Gunakan selisih sifat dalam datum yang sama."
          }
        ],
        "id": "termo-2024-up1-q4-s4"
      }
    ],
    "finalAnswer": "$W_{net}\\approx202.15\\,\\mathrm{kJ}$; $Q_{in}\\approx1678.25\\,\\mathrm{kJ}$; $\\eta_{th}\\approx12.04\\%$.",
    "takeaway": "Tentukan tanda Q tiap proses sebelum memilih penyebut efisiensi.",
    "sourceNotes": [
      "Nilai u(T) tambahan memakai bagian gas ideal model CO₂. Lampiran A-23 lengkap tidak ada pada folder.",
      "Kutipan sumber memuat pembuka soal. Pernyataan di atas menata data dan seluruh subsoal agar mudah dibaca; gambar serta notasi asli tetap dapat diperiksa lewat berkas sumber."
    ],
    "sourceDetails": {
      "url": "https://drive.google.com/file/d/1118-cIxqeR5F6SPucrQKvLjecnieQBFg/view",
      "file": "1118-cIxqeR5F6SPucrQKvLjecnieQBFg.pdf",
      "pages": [
        2
      ],
      "original": "A system consists of 2 kg of carbon dioxide gas initially at state 1, where p₁ = 1 bar, T₁ = 300 K. The system undergoes a power cycle comprised of the following processes:",
      "originalLanguage": "en"
    },
    "simulation": {
      "id": "termo-2024-up1-q4-schematic",
      "type": "thermo-schematic",
      "params": [],
      "playback": false,
      "title": "Skema sistem",
      "caption": "Batas sistem dan arah aliran mengikuti analisis. Bentuk gambar tidak berskala.",
      "data": {
        "kind": "piston",
        "labels": "{\"inside\": \"\\\\mathrm{CO_2}:\\\\;m=2\\\\,\\\\mathrm{kg}\"}"
      }
    },
    "simulations": [
      {
        "id": "termo-2024-up1-q4-pv",
        "type": "thermo-state-plot",
        "title": "Diagram p-v siklus CO₂",
        "caption": "Kurva dihitung dari data soal: volume tetap, pv berpangkat 1.28 tetap, lalu tekanan tetap. Titik 1 → 2 → 3 → 1 menentukan arah siklus.",
        "params": [],
        "playback": false,
        "data": {
          "plot": "pv",
          "points": [
            0.5667721734704543,
            100,
            0.5667721734704543,
            400,
            1.6740479291442487,
            100
          ],
          "stateLabels": "[\"1\", \"2\", \"3\"]",
          "paths": "[{\"points\":[[0.5667721734704543,100],[0.5667721734704543,400]],\"label\":\"1 \\u2192 2\"},{\"points\":[[0.5667721734704543,400.0],[0.6036813653262474,368.9682113561579],[0.6405905571820406,341.9792968278087],[0.6774997490378337,318.31653530806364],[0.7144089408936268,297.4204927119005],[0.75131813274942,278.84851910486566],[0.7882273246052132,262.24607358371185],[0.8251365164610063,247.3260510305729],[0.8620457083167994,233.85363246147492],[0.8989549001725926,221.6350180209138],[0.9358640920283857,210.50893437224173],[0.9727732838841789,200.34015443588976],[1.009682475739972,191.01449682970514],[1.0465916675957652,182.4349270871132],[1.0835008594515583,174.51848878780316],[1.1204100513073514,167.19386653038524],[1.1573192431631445,160.39943473441429],[1.1942284350189376,154.08168345464037],[1.231137626874731,148.1939392834219],[1.268046818730524,142.69531907728563],[1.3049560105863172,137.54986876489912],[1.3418652024421105,132.7258503233637],[1.3787743942979036,128.19514815962967],[1.4156835861536967,123.93277231943965],[1.4525927780094898,119.91644067868852],[1.489501969865283,116.12622592025559],[1.526411161721076,112.5442559317988],[1.5633203535768692,109.15445847399445],[1.6002295454326625,105.94234271040573],[1.6371387372884556,102.89481156866323],[1.6740479291442487,99.99999999999999]],\"label\":\"2 \\u2192 3\"},{\"points\":[[1.6740479291442487,100],[0.5667721734704543,100]],\"label\":\"3 \\u2192 1\"}]",
          "xLabel": "v\\;(\\mathrm{m^3/kg})",
          "yLabel": "p\\;(\\mathrm{kPa})"
        }
      }
    ]
  },
  {
    "id": "termo-2024-up1-q5",
    "kind": "problem",
    "slug": "termo-2024-up1-q5",
    "title": "Kalor kompresor pada sistem AC R22",
    "source": "UP1 2024 · Soal 5",
    "exam": {
      "term": "UP1",
      "year": 2024,
      "number": 5
    },
    "analysisFormat": "thermal-fluid",
    "difficulty": "menengah",
    "estimatedMinutes": 24,
    "tags": [
      "m04",
      "essay"
    ],
    "known": "Refrigeran mengalir melalui kompresor, kondensor, katup, dan evaporator. Kompresor menerima kerja, tetapi dapat membuang kalor ke lingkungan.",
    "statement": "AC R22 menyerap 600 Btu/min di evaporator. Kompresor memakai 200 Btu/min. Keadaan 1: uap jenuh, 120 psi. Keadaan 2: 225 psi dan h₂=130 Btu/lb. Keadaan 3: cair jenuh, 225 psi. Katup menuju keadaan 4 pada 62°F. Hitung kalor kompresor dan COP.",
    "given": [
      "$\\dot Q_L=600$; $\\dot W_{in}=200\\,\\mathrm{Btu/min}$; $p_1=120$; $p_2=p_3=225\\,\\mathrm{psi}$.",
      "$h_2=130\\,\\mathrm{Btu/lb}$; titik 1 uap jenuh; titik 3 cair jenuh; $T_4=62^\\circ F$.",
      "Udara luar 90°F; udara balik ruang 75°F. Dua suhu ini tidak dibutuhkan untuk dua target hitung."
    ],
    "asked": "(a) Kalor kompresor, Btu/min, beserta arahnya. (b) COP pendinginan.",
    "assumptions": [
      "Semua alat tunak; perubahan energi kinetik dan potensial kecil.",
      "Katup adiabatik tanpa kerja menghasilkan $h_4=h_3$. Kompresor tidak dianggap adiabatik karena kalor kompresor justru ditanya."
    ],
    "steps": [
      {
        "title": "Hubungkan katup dengan evaporator",
        "content": "Neraca katup memberi $h_4=h_3$. Neraca evaporator memberi\n\n$$\\dot Q_L=\\dot m(h_1-h_4)=\\dot m(h_1-h_3).$$\n\nData tambahan R22 dengan datum ASHRAE memberi $h_1\\approx109.965$ dan $h_3\\approx41.009$ Btu/lb. Nilai ini merupakan taksiran model sifat, bukan tabel dosen.",
        "formulaSources": [
          {
            "label": "MS2103 UP1 2024 · Q5",
            "url": "https://drive.google.com/file/d/1118-cIxqeR5F6SPucrQKvLjecnieQBFg/view",
            "pages": [
              2
            ],
            "note": "Data dan target mengikuti nomor ini pada naskah sumber."
          },
          {
            "label": "Chapter 4 Moran.pdf",
            "url": "https://drive.google.com/file/d/1lUetvfzmJmnzMD-3sQwc21wGFApTmXyR/view",
            "pages": [
              13,
              30
            ],
            "note": "Penurunan memakai hukum atau model pada halaman ini. Angka hasil merupakan hitungan pembahasan."
          },
          {
            "label": "Copy of Chapter 3 Moran-TH v1.pdf",
            "url": "https://drive.google.com/file/d/1no7MayH0xkGZQKMD5dJ1A5MCqDhGPT5v/view",
            "pages": [
              8
            ],
            "note": "Penurunan memakai hukum atau model pada halaman ini. Angka hasil merupakan hitungan pembahasan."
          },
          {
            "label": "CoolProp 8.1.0 · property interface",
            "url": "https://coolprop.org/coolprop/HighLevelAPI.html",
            "note": "Data sifat tambahan dari persamaan keadaan. Datum ASHRAE dipakai untuk refrigeran: h dan s cair jenuh pada −40°C bernilai nol."
          }
        ],
        "id": "termo-2024-up1-q5-s1"
      },
      {
        "title": "Cari laju massa refrigeran",
        "content": "Kita gunakan beban evaporator untuk mencari laju massa:\n\n$$\\dot m=\\frac{600}{109.965-41.009}=8.701\\,\\mathrm{lb/min}.$$\n\nTekanan 120 psi memberi suhu jenuh sekitar 61.94°F. Nilainya sesuai pembulatan 62°F pada sisi tekanan rendah.",
        "formulaSources": [
          {
            "label": "MS2103 UP1 2024 · Q5",
            "url": "https://drive.google.com/file/d/1118-cIxqeR5F6SPucrQKvLjecnieQBFg/view",
            "pages": [
              2
            ],
            "note": "Data dan target mengikuti nomor ini pada naskah sumber."
          },
          {
            "label": "Chapter 4 Moran.pdf",
            "url": "https://drive.google.com/file/d/1lUetvfzmJmnzMD-3sQwc21wGFApTmXyR/view",
            "pages": [
              13
            ],
            "note": "Penurunan memakai hukum atau model pada halaman ini. Angka hasil merupakan hitungan pembahasan."
          },
          {
            "label": "CoolProp 8.1.0 · property interface",
            "url": "https://coolprop.org/coolprop/HighLevelAPI.html",
            "note": "Data sifat tambahan dari persamaan keadaan. Datum ASHRAE dipakai untuk refrigeran: h dan s cair jenuh pada −40°C bernilai nol."
          }
        ],
        "id": "termo-2024-up1-q5-s2"
      },
      {
        "title": "Sisakan kalor dalam neraca kompresor",
        "content": "Dengan Q positif masuk kompresor,\n\n$$\\dot Q_c+\\dot W_{in}=\\dot m(h_2-h_1).$$\n\nMaka\n\n$$\\dot Q_c=8.701(130-109.965)-200\\approx-25.7\\,\\mathrm{Btu/min}.$$\n\nTanda negatif berarti kompresor melepas sekitar 26 Btu/min ke lingkungan. Untuk tabel lain, gunakan bentuk yang sama dengan datum entalpi yang konsisten.",
        "formulaSources": [
          {
            "label": "MS2103 UP1 2024 · Q5",
            "url": "https://drive.google.com/file/d/1118-cIxqeR5F6SPucrQKvLjecnieQBFg/view",
            "pages": [
              2
            ],
            "note": "Data dan target mengikuti nomor ini pada naskah sumber."
          },
          {
            "label": "Chapter 4 Moran.pdf",
            "url": "https://drive.google.com/file/d/1lUetvfzmJmnzMD-3sQwc21wGFApTmXyR/view",
            "pages": [
              20,
              21
            ],
            "note": "Penurunan memakai hukum atau model pada halaman ini. Angka hasil merupakan hitungan pembahasan."
          },
          {
            "label": "CoolProp 8.1.0 · property interface",
            "url": "https://coolprop.org/coolprop/HighLevelAPI.html",
            "note": "Data sifat tambahan dari persamaan keadaan. Datum ASHRAE dipakai untuk refrigeran: h dan s cair jenuh pada −40°C bernilai nol."
          }
        ],
        "rationale": {
          "whyThisMethod": "Selisih kerja listrik dan kenaikan entalpi harus keluar sebagai kalor."
        },
        "id": "termo-2024-up1-q5-s3"
      },
      {
        "title": "Hitung COP dari data langsung",
        "content": "COP pendinginan tidak memerlukan data sifat tambahan:\n\n$$\\mathrm{COP}_R=\\frac{\\dot Q_L}{\\dot W_{in}}=\\frac{600}{200}=3.00.$$\n\nKita memakai beban evaporator sebagai manfaat, bukan kalor kondensor.",
        "formulaSources": [
          {
            "label": "MS2103 UP1 2024 · Q5",
            "url": "https://drive.google.com/file/d/1118-cIxqeR5F6SPucrQKvLjecnieQBFg/view",
            "pages": [
              2
            ],
            "note": "Data dan target mengikuti nomor ini pada naskah sumber."
          },
          {
            "label": "Copy of Chapter 2 Moran-TH v1.pdf",
            "url": "https://drive.google.com/file/d/1nEJkfX4wIVj2MOK4O9GNFtD9vAoGNgfF/view",
            "pages": [
              33
            ],
            "note": "Penurunan memakai hukum atau model pada halaman ini. Angka hasil merupakan hitungan pembahasan."
          }
        ],
        "id": "termo-2024-up1-q5-s4"
      }
    ],
    "finalAnswer": "Kompresor membuang sekitar $26\\,\\mathrm{Btu/min}$ pada data sifat tambahan. $\\mathrm{COP}_R=3.00$ tepat dari laju yang diberikan.",
    "takeaway": "Jangan menghapus kalor dari alat ketika kalor itu yang diminta soal.",
    "sourceNotes": [
      "Data h₂ berasal dari soal; h₁ dan h₃ tambahan memakai model R22 pada datum ASHRAE. Hasil kalor dibulatkan karena tabel kelas dapat memberi sedikit beda.",
      "Kutipan sumber memuat pembuka soal. Pernyataan di atas menata data dan seluruh subsoal agar mudah dibaca; gambar serta notasi asli tetap dapat diperiksa lewat berkas sumber."
    ],
    "sourceDetails": {
      "url": "https://drive.google.com/file/d/1118-cIxqeR5F6SPucrQKvLjecnieQBFg/view",
      "file": "1118-cIxqeR5F6SPucrQKvLjecnieQBFg.pdf",
      "pages": [
        2
      ],
      "original": "A residential air-conditioning system operates steadily, as shown in Figure. Refrigerant 22 circulates through the components of the system. Property data at key locations are given in the figure.",
      "originalLanguage": "en"
    },
    "simulation": {
      "id": "termo-2024-up1-q5-schematic",
      "type": "thermo-schematic",
      "params": [],
      "playback": false,
      "title": "Skema sistem",
      "caption": "Batas sistem dan arah aliran mengikuti analisis. Bentuk gambar tidak berskala.",
      "data": {
        "kind": "refrigeration",
        "stateOrder": "[\"3\", \"4\", \"1\", \"2\"]",
        "context": "R22: 1 adalah uap jenuh 120 psi; 2 berada pada 225 psi dengan h₂=130 Btu/lb; 3 cair jenuh 225 psi; katup memberi h₄=h₃. Kompresor menerima 200 Btu/min dan dapat melepas kalor.",
        "contextEn": "R22: state 1 is saturated vapor at 120 psi; state 2 is at 225 psi with h₂=130 Btu/lb; state 3 is saturated liquid at 225 psi; the valve gives h₄=h₃. The compressor takes 200 Btu/min and may reject heat."
      }
    }
  },
  {
    "id": "termo-2024-up2-q1",
    "kind": "problem",
    "slug": "termo-2024-up2-q1",
    "title": "Kenali sumber ireversibilitas",
    "source": "UP2 2024 · Soal 1",
    "exam": {
      "term": "UP2",
      "year": 2024,
      "number": 1
    },
    "analysisFormat": "thermal-fluid",
    "difficulty": "dasar",
    "estimatedMinutes": 30,
    "tags": [
      "m05",
      "essay"
    ],
    "known": "Proses nyata menghasilkan entropi. Letak penyebabnya terhadap batas sistem membantu kita membedakan dua jenis ireversibilitas.",
    "statement": "Sebutkan dan jelaskan dua jenis ireversibilitas pada sistem termodinamika.",
    "given": [
      "Soal konsep tanpa data numerik atau alat tertentu."
    ],
    "asked": "Dua jenis ireversibilitas, masing-masing dengan contoh dan kaitan pada entropi.",
    "assumptions": [
      "Tetapkan batas sistem sebelum mengelompokkan penyebab sebagai internal atau eksternal."
    ],
    "steps": [
      {
        "title": "Cari penyebab di dalam sistem",
        "content": "**Ireversibilitas internal** muncul di dalam batas sistem. Contohnya gesekan aliran, ekspansi bebas, pencampuran karena beda keadaan, dan hambatan listrik. Proses itu menghasilkan entropi di dalam sistem, $S_{gen,int}>0$. Menghilangkan kalor lewat insulasi tidak menghilangkan gesekan atau pencampuran.",
        "formulaSources": [
          {
            "label": "MS2103 UP2 2024 · Q1",
            "url": "https://drive.google.com/file/d/1HbXykHoZKURS-OfZhEm6LehsyXgXyXx-/view",
            "pages": [
              1
            ],
            "note": "Data dan target mengikuti nomor ini pada naskah sumber."
          },
          {
            "label": "Chapter 5 Moran.pdf",
            "url": "https://drive.google.com/file/d/1OxaT7GGoaTS-H1VI1rowju5D28buJPAb/view",
            "pages": [
              8,
              9,
              10,
              11
            ],
            "note": "Penurunan memakai hukum atau model pada halaman ini. Angka hasil merupakan hitungan pembahasan."
          }
        ],
        "id": "termo-2024-up2-q1-s1"
      },
      {
        "title": "Cari penyebab pada hubungan dengan lingkungan",
        "content": "**Ireversibilitas eksternal** muncul pada hubungan sistem dengan lingkungan. Misalnya, kalor mengalir dari reservoir $T_H$ ke permukaan yang lebih dingin $T_C$. Gabungan keduanya menghasilkan\n\n$$S_{gen}=Q\\left(\\frac1{T_C}-\\frac1{T_H}\\right)>0.$$\n\nSistem yang reversibel secara internal masih dapat bertukar kalor melalui beda suhu berhingga. Proses keseluruhannya tetap ireversibel.",
        "formulaSources": [
          {
            "label": "MS2103 UP2 2024 · Q1",
            "url": "https://drive.google.com/file/d/1HbXykHoZKURS-OfZhEm6LehsyXgXyXx-/view",
            "pages": [
              1
            ],
            "note": "Data dan target mengikuti nomor ini pada naskah sumber."
          },
          {
            "label": "Chapter 5 Moran.pdf",
            "url": "https://drive.google.com/file/d/1OxaT7GGoaTS-H1VI1rowju5D28buJPAb/view",
            "pages": [
              10,
              11,
              12
            ],
            "note": "Penurunan memakai hukum atau model pada halaman ini. Angka hasil merupakan hitungan pembahasan."
          },
          {
            "label": "Chapter 6 Moran.pdf",
            "url": "https://drive.google.com/file/d/1eQaTh9tSbRKvB0Ht2qaWBQgJo_qaMfKE/view",
            "pages": [
              17,
              18
            ],
            "note": "Penurunan memakai hukum atau model pada halaman ini. Angka hasil merupakan hitungan pembahasan."
          }
        ],
        "rationale": {
          "whyThisMethod": "Letak batas menentukan klasifikasi, tetapi entropi total yang dihasilkan tidak hilang."
        },
        "id": "termo-2024-up2-q1-s2"
      }
    ],
    "finalAnswer": "Internal: penyebab di dalam sistem, seperti gesekan. Eksternal: penyebab pada interaksi dengan lingkungan, seperti perpindahan kalor melalui beda suhu berhingga.",
    "takeaway": "Adiabatik dan reversibel bukan syarat yang sama.",
    "sourceNotes": [
      "Kutipan sumber memuat pembuka soal. Pernyataan di atas menata data dan seluruh subsoal agar mudah dibaca; gambar serta notasi asli tetap dapat diperiksa lewat berkas sumber."
    ],
    "sourceDetails": {
      "url": "https://drive.google.com/file/d/1HbXykHoZKURS-OfZhEm6LehsyXgXyXx-/view",
      "file": "1HbXykHoZKURS-OfZhEm6LehsyXgXyXx-.jpg",
      "pages": [
        1
      ],
      "original": "Identify and describe two types of irreversibilities in thermodynamic systems.",
      "originalLanguage": "en"
    },
    "theoryOnly": true
  },
  {
    "id": "termo-2024-up2-q2",
    "kind": "problem",
    "slug": "termo-2024-up2-q2",
    "title": "Batas COP antara dua reservoir",
    "source": "UP2 2024 · Soal 2",
    "exam": {
      "term": "UP2",
      "year": 2024,
      "number": 2
    },
    "analysisFormat": "thermal-fluid",
    "difficulty": "menengah",
    "estimatedMinutes": 30,
    "tags": [
      "m05",
      "essay"
    ],
    "known": "Kulkas mengambil kalor dari reservoir dingin dan membuang kalor ke reservoir panas. Data suhu hanya menentukan batas kinerja, kecuali reversibilitas juga diberikan.",
    "statement": "Kulkas bekerja antara TH=300 K dan TC=270 K. Kulkas mengambil 200 kJ dari reservoir dingin. Hitung COP, kerja masuk, dan kalor ke reservoir panas. Naskah tidak menyatakan bahwa kulkas reversibel.",
    "given": [
      "$T_H=300\\,\\mathrm K$; $T_C=270\\,\\mathrm K$; $Q_C=200\\,\\mathrm{kJ}$."
    ],
    "asked": "(a) COP; (b) W masuk; (c) QH. Bedakan batas reversibel dari hasil aktual.",
    "assumptions": [
      "Mesin bekerja siklik antara dua reservoir. Untuk angka tunggal, tambahkan asumsi reversibel secara terbuka."
    ],
    "steps": [
      {
        "title": "Gabungkan Hukum I dan Hukum II",
        "content": "Energi memberi $Q_H=Q_C+W_{in}$. Entropi gabungan mesin dan reservoir memberi\n\n$$S_{gen}=\\frac{Q_H}{T_H}-\\frac{Q_C}{T_C}\\ge0.$$\n\nGabungkan keduanya untuk memperoleh\n\n$$W_{in}\\ge Q_C\\left(\\frac{T_H}{T_C}-1\\right).$$",
        "formulaSources": [
          {
            "label": "MS2103 UP2 2024 · Q2",
            "url": "https://drive.google.com/file/d/1HbXykHoZKURS-OfZhEm6LehsyXgXyXx-/view",
            "pages": [
              1
            ],
            "note": "Data dan target mengikuti nomor ini pada naskah sumber."
          },
          {
            "label": "Chapter 5 Moran.pdf",
            "url": "https://drive.google.com/file/d/1OxaT7GGoaTS-H1VI1rowju5D28buJPAb/view",
            "pages": [
              26
            ],
            "note": "Penurunan memakai hukum atau model pada halaman ini. Angka hasil merupakan hitungan pembahasan."
          },
          {
            "label": "Chapter 6 Moran.pdf",
            "url": "https://drive.google.com/file/d/1eQaTh9tSbRKvB0Ht2qaWBQgJo_qaMfKE/view",
            "pages": [
              17,
              18
            ],
            "note": "Penurunan memakai hukum atau model pada halaman ini. Angka hasil merupakan hitungan pembahasan."
          }
        ],
        "rationale": {
          "whyThisMethod": "Suhu reservoir membatasi kerja minimum, bukan menetapkan kerugian mesin nyata."
        },
        "id": "termo-2024-up2-q2-s1"
      },
      {
        "title": "Hitung hasil reversibel",
        "content": "Kesamaan berlaku ketika $S_{gen}=0$. Maka\n\n$$\\mathrm{COP}_{R,max}=\\frac{T_C}{T_H-T_C}=9.00,$$\n\n$$W_{in,min}=\\frac{200}{9}=22.222\\,\\mathrm{kJ},$$\n\n$$Q_{H,rev}=200+22.222=222.222\\,\\mathrm{kJ}.$$",
        "formulaSources": [
          {
            "label": "MS2103 UP2 2024 · Q2",
            "url": "https://drive.google.com/file/d/1HbXykHoZKURS-OfZhEm6LehsyXgXyXx-/view",
            "pages": [
              1
            ],
            "note": "Data dan target mengikuti nomor ini pada naskah sumber."
          },
          {
            "label": "Chapter 5 Moran.pdf",
            "url": "https://drive.google.com/file/d/1OxaT7GGoaTS-H1VI1rowju5D28buJPAb/view",
            "pages": [
              26
            ],
            "note": "Penurunan memakai hukum atau model pada halaman ini. Angka hasil merupakan hitungan pembahasan."
          }
        ],
        "id": "termo-2024-up2-q2-s2"
      },
      {
        "title": "Nyatakan batas data soal",
        "content": "Tanpa asumsi reversibel, kita hanya dapat memastikan $\\mathrm{COP}_R\\le9$, $W_{in}\\ge22.222$ kJ, dan $Q_H\\ge222.222$ kJ. Nilai aktual memerlukan satu data tambahan, misalnya daya/kerja atau COP aktual.",
        "formulaSources": [
          {
            "label": "MS2103 UP2 2024 · Q2",
            "url": "https://drive.google.com/file/d/1HbXykHoZKURS-OfZhEm6LehsyXgXyXx-/view",
            "pages": [
              1
            ],
            "note": "Data dan target mengikuti nomor ini pada naskah sumber."
          },
          {
            "label": "Chapter 5 Moran.pdf",
            "url": "https://drive.google.com/file/d/1OxaT7GGoaTS-H1VI1rowju5D28buJPAb/view",
            "pages": [
              26
            ],
            "note": "Penurunan memakai hukum atau model pada halaman ini. Angka hasil merupakan hitungan pembahasan."
          }
        ],
        "id": "termo-2024-up2-q2-s3"
      }
    ],
    "finalAnswer": "Jika reversibel: COP=9.00, W masuk=22.222 kJ, QH=222.222 kJ. Untuk mesin aktual, angka itu merupakan batas maksimum COP dan batas minimum kerja serta kalor buangan.",
    "takeaway": "Jangan menyatakan hasil Carnot sebagai hasil aktual tanpa syarat reversibel.",
    "sourceNotes": [
      "Naskah tidak memuat kata reversibel atau Carnot. Pembahasan menampilkan keterbatasan itu sebelum menghitung batasnya.",
      "Kutipan sumber memuat pembuka soal. Pernyataan di atas menata data dan seluruh subsoal agar mudah dibaca; gambar serta notasi asli tetap dapat diperiksa lewat berkas sumber."
    ],
    "sourceDetails": {
      "url": "https://drive.google.com/file/d/1HbXykHoZKURS-OfZhEm6LehsyXgXyXx-/view",
      "file": "1HbXykHoZKURS-OfZhEm6LehsyXgXyXx-.jpg",
      "pages": [
        1
      ],
      "original": "A refrigerator operates between Tₕ = 300 K and T꜀ = 270 K. If the refrigerator extracts Q꜀ = 200 kJ of heat from the cold reservoir, calculate:",
      "originalLanguage": "en"
    },
    "simulation": {
      "id": "termo-2024-up2-q2-schematic",
      "type": "thermo-schematic",
      "params": [],
      "playback": false,
      "title": "Skema sistem",
      "caption": "Batas sistem dan arah aliran mengikuti analisis. Bentuk gambar tidak berskala.",
      "data": {
        "kind": "heat-pump",
        "context": "Kulkas mengambil Qc=200 kJ dari reservoir 270 K. Kerja masuk membawa kalor ke reservoir 300 K. Reversibilitas merupakan asumsi batas terbaik.",
        "contextEn": "The refrigerator takes Qc=200 kJ from the 270 K reservoir. Work input transfers heat to the 300 K reservoir. Reversibility is an assumption for the best bound.",
        "labels": "{\"in\": \"T_H=300\\\\,\\\\mathrm K\", \"out\": \"T_C=270\\\\,\\\\mathrm K\"}"
      }
    }
  },
  {
    "id": "termo-2024-up2-q3",
    "kind": "problem",
    "slug": "termo-2024-up2-q3",
    "title": "Uji efisiensi dan produksi entropi turbin",
    "source": "UP2 2024 · Soal 3",
    "exam": {
      "term": "UP2",
      "year": 2024,
      "number": 3
    },
    "analysisFormat": "thermal-fluid",
    "difficulty": "lanjut",
    "estimatedMinutes": 30,
    "tags": [
      "m05",
      "essay"
    ],
    "known": "Turbin menghasilkan daya yang diketahui. Neraca energi menentukan entalpi aktual keluar; neraca entropi memeriksa apakah keadaan itu mungkin.",
    "statement": "Turbin uap tunak menghasilkan 3950 kW. Uap masuk pada 8 MPa dan 600°C dengan laju 3 kg/s, lalu keluar pada 10 kPa. Kalor, energi kinetik, dan energi potensial dapat diabaikan. Gambar T-s, hitung efisiensi isentropik dan laju produksi entropi, lalu nilai hasil dengan Hukum II.",
    "given": [
      "$\\dot W=3950\\,\\mathrm{kW}$; $\\dot m=3\\,\\mathrm{kg/s}$; $p_1=8\\,\\mathrm{MPa}$; $T_1=600^\\circ C$; $p_2=10\\,\\mathrm{kPa}$."
    ],
    "asked": "(a) T-s aktual dan isentropik; (b) $\\eta_t$, $\\dot S_{gen}$; (c) kelayakan hasil.",
    "assumptions": [
      "Satu inlet dan satu outlet pada keadaan tunak, adiabatik.",
      "Keadaan acuan 2s memakai s1 dan tekanan p2 yang sama dengan outlet aktual."
    ],
    "steps": [
      {
        "title": "Gunakan daya untuk keadaan keluar aktual",
        "content": "Neraca energi memberi $\\dot W=\\dot m(h_1-h_2)$. IF97 memberi $h_1=3642.42$ kJ/kg dan $s_1=7.02210$ kJ/(kg·K). Maka\n\n$$h_2=3642.42-\\frac{3950}{3}=2325.76\\,\\mathrm{kJ/kg}.$$\n\nPada 10 kPa, pasangan p2,h2 memberi $x_2\\approx0.89209$ dan $s_2=7.33958$ kJ/(kg·K).",
        "formulaSources": [
          {
            "label": "MS2103 UP2 2024 · Q3",
            "url": "https://drive.google.com/file/d/1HbXykHoZKURS-OfZhEm6LehsyXgXyXx-/view",
            "pages": [
              1
            ],
            "note": "Data dan target mengikuti nomor ini pada naskah sumber."
          },
          {
            "label": "Chapter 4 Moran.pdf",
            "url": "https://drive.google.com/file/d/1lUetvfzmJmnzMD-3sQwc21wGFApTmXyR/view",
            "pages": [
              17,
              18
            ],
            "note": "Penurunan memakai hukum atau model pada halaman ini. Angka hasil merupakan hitungan pembahasan."
          },
          {
            "label": "Copy of Chapter 3 Moran-TH v1.pdf",
            "url": "https://drive.google.com/file/d/1no7MayH0xkGZQKMD5dJ1A5MCqDhGPT5v/view",
            "pages": [
              13,
              14
            ],
            "note": "Penurunan memakai hukum atau model pada halaman ini. Angka hasil merupakan hitungan pembahasan."
          },
          {
            "label": "CoolProp 8.1.0 · IAPWS-IF97",
            "url": "https://coolprop.org/fluid_properties/IF97.html",
            "note": "Data sifat tambahan dari IAPWS-IF97; bukan salinan tabel atau kunci jawaban dosen."
          }
        ],
        "id": "termo-2024-up2-q3-s1"
      },
      {
        "title": "Bangun acuan isentropik",
        "content": "Untuk keadaan 2s, $s_{2s}=s_1$ dan $p_{2s}=10$ kPa. IF97 memberi $h_{2s}=2224.47$ kJ/kg. Jadi,\n\n$$\\eta_t=\\frac{h_1-h_2}{h_1-h_{2s}}=\\frac{1316.667}{1417.950}=0.92857.$$\n\nPada T-s, 2s berada tepat di bawah 1. Titik 2 aktual berada di kanan 2s karena entropinya lebih besar.",
        "formulaSources": [
          {
            "label": "MS2103 UP2 2024 · Q3",
            "url": "https://drive.google.com/file/d/1HbXykHoZKURS-OfZhEm6LehsyXgXyXx-/view",
            "pages": [
              1
            ],
            "note": "Data dan target mengikuti nomor ini pada naskah sumber."
          },
          {
            "label": "Chapter 6 Moran.pdf",
            "url": "https://drive.google.com/file/d/1eQaTh9tSbRKvB0Ht2qaWBQgJo_qaMfKE/view",
            "pages": [
              40,
              41
            ],
            "note": "Penurunan memakai hukum atau model pada halaman ini. Angka hasil merupakan hitungan pembahasan."
          },
          {
            "label": "CoolProp 8.1.0 · IAPWS-IF97",
            "url": "https://coolprop.org/fluid_properties/IF97.html",
            "note": "Data sifat tambahan dari IAPWS-IF97; bukan salinan tabel atau kunci jawaban dosen."
          }
        ],
        "rationale": {
          "whyThisMethod": "Acuan membandingkan kerja untuk kondisi masuk dan tekanan keluar yang sama."
        },
        "id": "termo-2024-up2-q3-s2"
      },
      {
        "title": "Hitung entropi yang dihasilkan",
        "content": "Neraca entropi tunak adiabatik memberi\n\n$$0=\\dot m s_1-\\dot m s_2+\\dot S_{gen}.$$\n\nMaka\n\n$$\\dot S_{gen}=3(7.33958-7.02210)=0.95243\\,\\mathrm{kW/K}.$$\n\nNilai positif dan efisiensi di bawah satu membuat hasil sesuai Hukum II. Turbin tetap ireversibel; insulasi tidak menjamin entropi tetap.",
        "formulaSources": [
          {
            "label": "MS2103 UP2 2024 · Q3",
            "url": "https://drive.google.com/file/d/1HbXykHoZKURS-OfZhEm6LehsyXgXyXx-/view",
            "pages": [
              1
            ],
            "note": "Data dan target mengikuti nomor ini pada naskah sumber."
          },
          {
            "label": "Chapter 6 Moran.pdf",
            "url": "https://drive.google.com/file/d/1eQaTh9tSbRKvB0Ht2qaWBQgJo_qaMfKE/view",
            "pages": [
              28,
              29
            ],
            "note": "Penurunan memakai hukum atau model pada halaman ini. Angka hasil merupakan hitungan pembahasan."
          }
        ],
        "id": "termo-2024-up2-q3-s3"
      }
    ],
    "finalAnswer": "$\\eta_t\\approx92.86\\%$; $\\dot S_{gen}\\approx0.9524\\,\\mathrm{kW/K}$. Data daya layak menurut Hukum II.",
    "takeaway": "Temukan keadaan aktual dari daya, lalu bangun keadaan 2s sebagai pembanding.",
    "sourceNotes": [
      "Kutipan sumber memuat pembuka soal. Pernyataan di atas menata data dan seluruh subsoal agar mudah dibaca; gambar serta notasi asli tetap dapat diperiksa lewat berkas sumber."
    ],
    "sourceDetails": {
      "url": "https://drive.google.com/file/d/1HbXykHoZKURS-OfZhEm6LehsyXgXyXx-/view",
      "file": "1HbXykHoZKURS-OfZhEm6LehsyXgXyXx-.jpg",
      "pages": [
        1
      ],
      "original": "Steam turbine operating at steady state and develop the power of 3950 kW. Steam enters the turbine at 8 MPa, 600°C, and expands to 10 kPa. The mass flow rate is 3 kg/s.",
      "originalLanguage": "en"
    },
    "simulation": {
      "id": "termo-2024-up2-q3-schematic",
      "type": "thermo-schematic",
      "params": [],
      "playback": false,
      "title": "Skema sistem",
      "caption": "Batas sistem dan arah aliran mengikuti analisis. Bentuk gambar tidak berskala.",
      "data": {
        "kind": "turbine",
        "labels": "{\"in\": \"1:\\\\;8\\\\,\\\\mathrm{MPa},\\\\;600^\\\\circ C\", \"out\": \"2:\\\\;10\\\\,\\\\mathrm{kPa}\", \"work\": \"\\\\dot W=3950\\\\,\\\\mathrm{kW}\"}"
      }
    },
    "simulations": [
      {
        "id": "termo-2024-up2-q3-ts",
        "type": "thermo-state-plot",
        "title": "Keadaan aktual dan acuan pada T-s",
        "caption": "Titik 1 dan 2 adalah keadaan aktual. Garis vertikal putus-putus menuju 2s adalah acuan isentropik. Lintasan internal aktual tidak ditentukan oleh dua keadaan ujung.",
        "params": [],
        "playback": false,
        "data": {
          "plot": "ts",
          "points": [
            7.022098720194739,
            600,
            7.339575963759691,
            45.80754820702316,
            7.022098720194739,
            45.80754820702316
          ],
          "stateLabels": "[\"1\", \"2\", \"2s\"]",
          "paths": "[{\"points\":[[7.022098720194739,600],[7.022098720194739,45.80754820702316]],\"dashed\":true,\"label\":\"s = s\\u2081\"},{\"points\":[[0.6492180830236322,45.80754820702316],[8.148893282344275,45.80754820702316]],\"dashed\":true,\"label\":\"p = 10 kPa\"}]",
          "xLabel": "s\\;(\\mathrm{kJ/(kg\\,K)})",
          "yLabel": "T\\;(^\\circ\\mathrm C)"
        }
      }
    ]
  },
  {
    "id": "termo-2024-up2-q4",
    "kind": "problem",
    "slug": "termo-2024-up2-q4",
    "title": "Eksergi udara yang dipanaskan listrik",
    "source": "UP2 2024 · Soal 4",
    "exam": {
      "term": "UP2",
      "year": 2024,
      "number": 4
    },
    "analysisFormat": "thermal-fluid",
    "difficulty": "lanjut",
    "estimatedMinutes": 30,
    "tags": [
      "m06",
      "essay"
    ],
    "known": "Pemanas listrik memasok energi ke udara di dalam pipa berinsulasi. Hanya sebagian energi itu menjadi kemampuan menghasilkan kerja terhadap lingkungan.",
    "statement": "Pemanas listrik 0.1 kW menaikkan suhu udara dari 60°F ke 140°F. Tekanan masuk 1 atm dan tekanan keluar sedikit di bawah 1 atm. Pipa berinsulasi; aliran tunak; energi kinetik dan potensial kecil. Lingkungan T0=60°F dan p0=1 atm. Hitung laju kehancuran eksergi dan efisiensi eksergi.",
    "given": [
      "$\\dot W_{el}=0.100\\,\\mathrm{kW}$; $T_1=T_0=288.706\\,\\mathrm K$; $T_2=333.150\\,\\mathrm K$.",
      "$p_1=p_0=1\\,\\mathrm{atm}$; p2 hanya disebut sedikit lebih rendah. Pilihan hitung: $c_p=1.005$ dan $R=0.287\\,\\mathrm{kJ/(kg\\,K)}$."
    ],
    "asked": "$\\dot E_D$ dalam kW dan $\\eta_{ex}$ sebagai kenaikan eksergi aliran dibagi daya listrik.",
    "assumptions": [
      "Udara gas ideal dengan cp tetap. Neraca energi memberi laju massa dari kenaikan entalpi.",
      "Untuk angka utama, ambil $p_2\\approx p_1$. Bentuk umum tetap memuat p2 karena penurunan tekanan tidak diberikan.",
      "Listrik membawa eksergi sama dengan energinya. Insulasi menghapus transfer kalor melewati batas luar."
    ],
    "steps": [
      {
        "title": "Tentukan laju massa dari energi",
        "content": "Neraca tunak pada alat memberi $\\dot W_{el}=\\dot m(h_2-h_1)$. Dengan $\\Delta h=c_p(T_2-T_1)$,\n\n$$\\dot m=\\frac{0.100}{1.005(333.150-288.706)}=0.0022388\\,\\mathrm{kg/s}.$$",
        "formulaSources": [
          {
            "label": "MS2103 UP2 2024 · Q4",
            "url": "https://drive.google.com/file/d/1HbXykHoZKURS-OfZhEm6LehsyXgXyXx-/view",
            "pages": [
              1
            ],
            "note": "Data dan target mengikuti nomor ini pada naskah sumber."
          },
          {
            "label": "Chapter 4 Moran.pdf",
            "url": "https://drive.google.com/file/d/1lUetvfzmJmnzMD-3sQwc21wGFApTmXyR/view",
            "pages": [
              13
            ],
            "note": "Penurunan memakai hukum atau model pada halaman ini. Angka hasil merupakan hitungan pembahasan."
          },
          {
            "label": "Copy of Chapter 3 Moran-TH v1.pdf",
            "url": "https://drive.google.com/file/d/1no7MayH0xkGZQKMD5dJ1A5MCqDhGPT5v/view",
            "pages": [
              43
            ],
            "note": "Penurunan memakai hukum atau model pada halaman ini. Angka hasil merupakan hitungan pembahasan."
          }
        ],
        "id": "termo-2024-up2-q4-s1"
      },
      {
        "title": "Hubungkan produksi entropi dengan eksergi",
        "content": "Untuk udara ideal,\n\n$$s_2-s_1=c_p\\ln\\frac{T_2}{T_1}-R\\ln\\frac{p_2}{p_1}.$$\n\nKarena alat adiabatik, $\\dot S_{gen}=\\dot m(s_2-s_1)$. Hubungan Gouy-Stodola memberi $\\dot E_D=T_0\\dot S_{gen}$. Pada pendekatan tekanan sama,\n\n$$\\dot E_D=288.706(0.0022388)(1.005)\\ln\\frac{333.150}{288.706}=0.093012\\,\\mathrm{kW}.$$",
        "formulaSources": [
          {
            "label": "MS2103 UP2 2024 · Q4",
            "url": "https://drive.google.com/file/d/1HbXykHoZKURS-OfZhEm6LehsyXgXyXx-/view",
            "pages": [
              1
            ],
            "note": "Data dan target mengikuti nomor ini pada naskah sumber."
          },
          {
            "label": "Chapter 6 Moran.pdf",
            "url": "https://drive.google.com/file/d/1eQaTh9tSbRKvB0Ht2qaWBQgJo_qaMfKE/view",
            "pages": [
              13,
              28,
              29
            ],
            "note": "Penurunan memakai hukum atau model pada halaman ini. Angka hasil merupakan hitungan pembahasan."
          },
          {
            "label": "MS2103 UP2 2025 · formula sheet",
            "url": "https://drive.google.com/file/d/1HYJDUc8aG11Sc_KQIx-zderxI4sNb6ci/view",
            "pages": [
              1
            ],
            "note": "Lembar soal memuat bentuk eksergi aliran dan neraca eksergi; hubungan E_D=T0 S_gen mengikuti penggabungan neraca energi dan entropi."
          }
        ],
        "id": "termo-2024-up2-q4-s2"
      },
      {
        "title": "Hitung efisiensi terhadap kenaikan eksergi",
        "content": "Kenaikan eksergi aliran adalah\n\n$$\\Delta e_f=(h_2-h_1)-T_0(s_2-s_1).$$\n\nDengan neraca eksergi, $\\dot m\\Delta e_f=\\dot W_{el}-\\dot E_D$. Maka\n\n$$\\eta_{ex}=1-\\frac{0.093012}{0.100}=0.069885\\approx6.99\\%.$$\n\nEnergi listrik seluruhnya masuk udara, tetapi udara yang hanya sedikit lebih panas daripada lingkungan menyimpan sedikit kemampuan menghasilkan kerja.",
        "formulaSources": [
          {
            "label": "MS2103 UP2 2024 · Q4",
            "url": "https://drive.google.com/file/d/1HbXykHoZKURS-OfZhEm6LehsyXgXyXx-/view",
            "pages": [
              1
            ],
            "note": "Data dan target mengikuti nomor ini pada naskah sumber."
          },
          {
            "label": "Chapter 6 Moran.pdf",
            "url": "https://drive.google.com/file/d/1eQaTh9tSbRKvB0Ht2qaWBQgJo_qaMfKE/view",
            "pages": [
              10,
              13
            ],
            "note": "Penurunan memakai hukum atau model pada halaman ini. Angka hasil merupakan hitungan pembahasan."
          },
          {
            "label": "MS2103 UP2 2025 · exergy equations",
            "url": "https://drive.google.com/file/d/1HYJDUc8aG11Sc_KQIx-zderxI4sNb6ci/view",
            "pages": [
              1
            ],
            "note": "Diturunkan dari definisi eksergi aliran dan neraca eksergi pada lembar soal."
          }
        ],
        "rationale": {
          "whyThisMethod": "Efisiensi eksergi menilai kualitas energi terhadap lingkungan acuan."
        },
        "id": "termo-2024-up2-q4-s3"
      },
      {
        "title": "Pertahankan akibat penurunan tekanan",
        "content": "Jika p2 diketahui, gunakan\n\n$$\\dot E_D=0.093012-T_0\\dot mR\\ln(p_2/p_1).$$\n\nKarena $p_2<p_1$, suku tambahan positif. Jadi 0.0930 kW adalah pendekatan tanpa rugi tekanan; efisiensi aktual sedikit lebih kecil daripada 6.99% dalam model yang sama.",
        "formulaSources": [
          {
            "label": "MS2103 UP2 2024 · Q4",
            "url": "https://drive.google.com/file/d/1HbXykHoZKURS-OfZhEm6LehsyXgXyXx-/view",
            "pages": [
              1
            ],
            "note": "Data dan target mengikuti nomor ini pada naskah sumber."
          },
          {
            "label": "Chapter 6 Moran.pdf",
            "url": "https://drive.google.com/file/d/1eQaTh9tSbRKvB0Ht2qaWBQgJo_qaMfKE/view",
            "pages": [
              13,
              28,
              29
            ],
            "note": "Penurunan memakai hukum atau model pada halaman ini. Angka hasil merupakan hitungan pembahasan."
          }
        ],
        "id": "termo-2024-up2-q4-s4"
      }
    ],
    "finalAnswer": "Dengan $p_2\\approx p_1$: $\\dot E_D\\approx0.0930\\,\\mathrm{kW}$ dan $\\eta_{ex}\\approx6.99\\%$. Nilai tepat memerlukan p2.",
    "takeaway": "Energi yang bertahan seluruhnya belum tentu mempertahankan seluruh kemampuan menghasilkan kerja.",
    "sourceNotes": [
      "Bab eksergi terpisah tidak ada pada folder. Rumus eksergi merujuk lembar rumus ujian 2025; entropi merujuk Chapter 6.",
      "Kutipan sumber memuat pembuka soal. Pernyataan di atas menata data dan seluruh subsoal agar mudah dibaca; gambar serta notasi asli tetap dapat diperiksa lewat berkas sumber."
    ],
    "sourceDetails": {
      "url": "https://drive.google.com/file/d/1HbXykHoZKURS-OfZhEm6LehsyXgXyXx-/view",
      "file": "1HbXykHoZKURS-OfZhEm6LehsyXgXyXx-.jpg",
      "pages": [
        1
      ],
      "original": "An air heater uses an electric heater with a power of 0.1 kW. Air enters the insulated pipe at a temperature of 60°F and a pressure of 1 atm.",
      "originalLanguage": "en"
    },
    "simulation": {
      "id": "termo-2024-up2-q4-schematic",
      "type": "thermo-schematic",
      "params": [],
      "playback": false,
      "title": "Skema sistem",
      "caption": "Batas sistem dan arah aliran mengikuti analisis. Bentuk gambar tidak berskala.",
      "data": {
        "kind": "heater",
        "labels": "{\"in\": \"1:\\\\;60^\\\\circ F,\\\\;1\\\\,\\\\mathrm{atm}\", \"out\": \"2:\\\\;140^\\\\circ F\", \"work\": \"\\\\dot W_{el}=0.1\\\\,\\\\mathrm{kW}\"}"
      }
    }
  },
  {
    "id": "termo-2023-up3-q1",
    "kind": "problem",
    "slug": "termo-2023-up3-q1",
    "title": "Neraca energi Rankine dari data alat",
    "source": "UP3 2023 · Soal 1",
    "exam": {
      "term": "UP3",
      "year": 2023,
      "number": 1
    },
    "analysisFormat": "thermal-fluid",
    "difficulty": "menengah",
    "estimatedMinutes": 30,
    "tags": [
      "m04",
      "essay"
    ],
    "known": "Uap mengalir melalui turbin, kondensor, pompa, dan generator uap. Naskah memberi kerja pompa serta kalor masuk per massa.",
    "statement": "Siklus Rankine memakai air. Uap masuk turbin pada 4 MPa dan 600°C, lalu keluar sebagai uap jenuh pada 0.2 bar. Kalor masuk 3400 kJ/kg; kerja masuk pompa 4 kJ/kg. Air pendingin masuk 15°C dan keluar 35°C. Hitung kerja turbin per kg dan efisiensi termal.",
    "given": [
      "$p_1=4\\,\\mathrm{MPa}$; $T_1=600^\\circ C$; $p_2=0.2\\,\\mathrm{bar}$; $x_2=1$.",
      "$q_{in}=3400\\,\\mathrm{kJ/kg}$; $w_{p,in}=4\\,\\mathrm{kJ/kg}$; air pendingin 15°C sampai 35°C."
    ],
    "asked": "(a) $w_t$ dalam kJ/kg. (b) Efisiensi termal siklus.",
    "assumptions": [
      "Setiap alat tunak; satu aliran air menghubungkan semua alat.",
      "Turbin adiabatik; perubahan energi kinetik dan potensial kecil. Jangan menambah asumsi isentropik: keadaan keluar sudah diketahui."
    ],
    "steps": [
      {
        "title": "Cari entalpi kedua keadaan turbin",
        "content": "Keadaan 1 adalah uap lewat panas. Keadaan 2 berada pada sisi uap jenuh. Data tambahan IAPWS-IF97 memberi\n\n| Keadaan | $h$ (kJ/kg) |\n| --- | ---: |\n| 4 MPa, 600°C | 3674.85 |\n| 0.2 bar, uap jenuh | 2608.95 |\n\nKita memakai pasangan $p,T$ untuk titik 1 dan $p,x$ untuk titik 2.",
        "formulaSources": [
          {
            "label": "MS2120 UP3 2023 · Q1",
            "url": "https://drive.google.com/file/d/1Yv74hY84EtFiQATVjJqU1BhfsF9M1n9G/view",
            "pages": [
              1
            ],
            "note": "Data dan target mengikuti nomor ini pada naskah sumber."
          },
          {
            "label": "Copy of Chapter 3 Moran-TH v1.pdf",
            "url": "https://drive.google.com/file/d/1no7MayH0xkGZQKMD5dJ1A5MCqDhGPT5v/view",
            "pages": [
              7,
              12
            ],
            "note": "Penurunan memakai hukum atau model pada halaman ini. Angka hasil merupakan hitungan pembahasan."
          },
          {
            "label": "CoolProp 8.1.0 · IAPWS-IF97",
            "url": "https://coolprop.org/fluid_properties/IF97.html",
            "note": "Data sifat tambahan dari IAPWS-IF97; bukan salinan tabel atau kunci jawaban dosen."
          }
        ],
        "id": "termo-2023-up3-q1-s1"
      },
      {
        "title": "Turunkan kerja dari neraca turbin",
        "content": "Neraca tunak satu aliran adalah\n\n$$0=\\dot Q-\\dot W+\\dot m\\left(h_1-h_2+\\frac{V_1^2-V_2^2}{2}+g(z_1-z_2)\\right).$$\n\nAsumsi soal menghapus kalor dan beda energi gerak/posisi. Jadi,\n\n$$w_t=h_1-h_2=1065.90\\,\\mathrm{kJ/kg}.$$",
        "formulaSources": [
          {
            "label": "MS2120 UP3 2023 · Q1",
            "url": "https://drive.google.com/file/d/1Yv74hY84EtFiQATVjJqU1BhfsF9M1n9G/view",
            "pages": [
              1
            ],
            "note": "Data dan target mengikuti nomor ini pada naskah sumber."
          },
          {
            "label": "Chapter 4 Moran.pdf",
            "url": "https://drive.google.com/file/d/1lUetvfzmJmnzMD-3sQwc21wGFApTmXyR/view",
            "pages": [
              13,
              17,
              18
            ],
            "note": "Penurunan memakai hukum atau model pada halaman ini. Angka hasil merupakan hitungan pembahasan."
          }
        ],
        "rationale": {
          "whyThisMethod": "Penurunan entalpi menyediakan kerja poros turbin."
        },
        "id": "termo-2023-up3-q1-s2"
      },
      {
        "title": "Kurangi kerja pompa dari hasil turbin",
        "content": "Pompa memakai sebagian hasil turbin. Maka\n\n$$w_{net}=1065.90-4=1061.90\\,\\mathrm{kJ/kg},$$\n\n$$\\eta_{th}=\\frac{w_{net}}{q_{in}}=\\frac{1061.90}{3400}=0.31232.$$\n\nTemperatur air pendingin tidak dibutuhkan untuk dua target ini. Data itu baru berguna saat mencari laju air pendingin.",
        "formulaSources": [
          {
            "label": "MS2120 UP3 2023 · Q1",
            "url": "https://drive.google.com/file/d/1Yv74hY84EtFiQATVjJqU1BhfsF9M1n9G/view",
            "pages": [
              1
            ],
            "note": "Data dan target mengikuti nomor ini pada naskah sumber."
          },
          {
            "label": "Copy of Chapter 2 Moran-TH v1.pdf",
            "url": "https://drive.google.com/file/d/1nEJkfX4wIVj2MOK4O9GNFtD9vAoGNgfF/view",
            "pages": [
              33
            ],
            "note": "Penurunan memakai hukum atau model pada halaman ini. Angka hasil merupakan hitungan pembahasan."
          },
          {
            "label": "Chapter 4 Moran.pdf",
            "url": "https://drive.google.com/file/d/1lUetvfzmJmnzMD-3sQwc21wGFApTmXyR/view",
            "pages": [
              18,
              22,
              23
            ],
            "note": "Penurunan memakai hukum atau model pada halaman ini. Angka hasil merupakan hitungan pembahasan."
          }
        ],
        "id": "termo-2023-up3-q1-s3"
      }
    ],
    "finalAnswer": "$w_t\\approx1065.9\\,\\mathrm{kJ/kg}$; $\\eta_{th}\\approx31.23\\%$.",
    "takeaway": "Efisiensi siklus memakai kerja bersih setelah beban pompa.",
    "sourceNotes": [
      "Naskah MS2120 tahun 2023 memakai cakupan lama. Label UP3 ini membahas volume atur, bukan paket siklus gas pada UP3 MS2103.",
      "Nilai sifat tambahan memakai IF97; naskah tidak menyertakan lampiran tabel uap.",
      "Kutipan sumber memuat pembuka soal. Pernyataan di atas menata data dan seluruh subsoal agar mudah dibaca; gambar serta notasi asli tetap dapat diperiksa lewat berkas sumber."
    ],
    "sourceDetails": {
      "url": "https://drive.google.com/file/d/1Yv74hY84EtFiQATVjJqU1BhfsF9M1n9G/view",
      "file": "1Yv74hY84EtFiQATVjJqU1BhfsF9M1n9G.pdf",
      "pages": [
        1
      ],
      "original": "Consider the Rankine cycle as shown in the diagram. The cycle operates with water/steam as the working fluid. Steady-state operating data for a simple steam power plant are provided.",
      "originalLanguage": "en"
    },
    "simulation": {
      "id": "termo-2023-up3-q1-schematic",
      "type": "thermo-schematic",
      "params": [],
      "playback": false,
      "title": "Skema sistem",
      "caption": "Batas sistem dan arah aliran mengikuti analisis. Bentuk gambar tidak berskala.",
      "data": {
        "kind": "rankine",
        "stateOrder": "[\"1\", \"2\", \"3\", \"4\"]",
        "context": "Titik 1 masuk turbin (4 MPa, 600°C); titik 2 keluar turbin (uap jenuh 0.2 bar). Pompa memakai 4 kJ/kg, boiler memasok 3400 kJ/kg.",
        "contextEn": "State 1 enters the turbine at 4 MPa, 600°C; state 2 leaves as saturated vapor at 0.2 bar. The pump uses 4 kJ/kg and the boiler adds 3400 kJ/kg."
      }
    }
  },
  {
    "id": "termo-2023-up3-q2",
    "kind": "problem",
    "slug": "termo-2023-up3-q2",
    "title": "Campurkan uap dan air di ejector",
    "source": "UP3 2023 · Soal 2",
    "exam": {
      "term": "UP3",
      "year": 2023,
      "number": 2
    },
    "analysisFormat": "thermal-fluid",
    "difficulty": "menengah",
    "estimatedMinutes": 30,
    "tags": [
      "m04",
      "essay"
    ],
    "known": "Uap panas mengisap air yang lebih dingin. Kita mengurung seluruh ejector dalam satu volume atur untuk mencari keadaan campuran keluar.",
    "statement": "Ejector menerima uap pada 3 MPa, 400°C, 0.5 kg/s dan air pada 70 kPa, 40°C, 1 kg/s. Campuran keluar pada 150 kPa. Aliran tunak dan alat tidak menerima kalor. Tentukan temperatur dan kualitas campuran keluar.",
    "given": [
      "$\\dot m_1=0.5$, $\\dot m_2=1\\,\\mathrm{kg/s}$; $p_1=3\\,\\mathrm{MPa}$; $T_1=400^\\circ C$.",
      "$p_2=70\\,\\mathrm{kPa}$; $T_2=40^\\circ C$; $p_3=150\\,\\mathrm{kPa}$."
    ],
    "asked": "$T_3$ dalam °C dan kualitas massa uap $x_3$.",
    "assumptions": [
      "Tunak, adiabatik, tanpa kerja poros. Ambil batas jauh dari daerah jet agar beda energi kinetik keseluruhan kecil.",
      "Abaikan beda ketinggian. Asumsikan campuran mencapai kesetimbangan pada 150 kPa."
    ],
    "steps": [
      {
        "title": "Gabungkan neraca massa dan energi",
        "content": "Neraca massa memberi $\\dot m_3=0.5+1=1.5$ kg/s. Neraca energi umum menyusut menjadi\n\n$$\\dot m_1h_1+\\dot m_2h_2=\\dot m_3h_3.$$\n\nKita merata-ratakan **entalpi dengan bobot massa**, bukan temperatur.",
        "formulaSources": [
          {
            "label": "MS2120 UP3 2023 · Q2",
            "url": "https://drive.google.com/file/d/1Yv74hY84EtFiQATVjJqU1BhfsF9M1n9G/view",
            "pages": [
              1
            ],
            "note": "Data dan target mengikuti nomor ini pada naskah sumber."
          },
          {
            "label": "Chapter 4 Moran.pdf",
            "url": "https://drive.google.com/file/d/1lUetvfzmJmnzMD-3sQwc21wGFApTmXyR/view",
            "pages": [
              6,
              13,
              23,
              24
            ],
            "note": "Penurunan memakai hukum atau model pada halaman ini. Angka hasil merupakan hitungan pembahasan."
          }
        ],
        "rationale": {
          "whyThisMethod": "Perubahan fase menyimpan energi laten yang tidak terwakili oleh rata-rata suhu."
        },
        "id": "termo-2023-up3-q2-s1"
      },
      {
        "title": "Hitung entalpi campuran",
        "content": "Data tambahan IF97 memberi $h_1=3231.57$ dan $h_2=167.60$ kJ/kg. Maka\n\n$$h_3=\\frac{0.5(3231.57)+1(167.60)}{1.5}=1188.92\\,\\mathrm{kJ/kg}.$$\n\nPendekatan cair mampat $h_2\\approx h_f(40^\\circ C)$ memberi hasil yang hampir sama.",
        "formulaSources": [
          {
            "label": "MS2120 UP3 2023 · Q2",
            "url": "https://drive.google.com/file/d/1Yv74hY84EtFiQATVjJqU1BhfsF9M1n9G/view",
            "pages": [
              1
            ],
            "note": "Data dan target mengikuti nomor ini pada naskah sumber."
          },
          {
            "label": "Copy of Chapter 3 Moran-TH v1.pdf",
            "url": "https://drive.google.com/file/d/1no7MayH0xkGZQKMD5dJ1A5MCqDhGPT5v/view",
            "pages": [
              7,
              12
            ],
            "note": "Penurunan memakai hukum atau model pada halaman ini. Angka hasil merupakan hitungan pembahasan."
          },
          {
            "label": "CoolProp 8.1.0 · IAPWS-IF97",
            "url": "https://coolprop.org/fluid_properties/IF97.html",
            "note": "Data sifat tambahan dari IAPWS-IF97; bukan salinan tabel atau kunci jawaban dosen."
          }
        ],
        "id": "termo-2023-up3-q2-s2"
      },
      {
        "title": "Tentukan fase dan kualitas keluar",
        "content": "Pada 150 kPa, IF97 memberi $T_{sat}=111.35^\\circ C$, $h_f=467.08$, dan $h_g=2693.11$ kJ/kg. Karena $h_f<h_3<h_g$, aliran keluar berupa dua fase.\n\n$$x_3=\\frac{h_3-h_f}{h_g-h_f}=\\frac{1188.92-467.08}{2693.11-467.08}=0.3243.$$\n\nTemperatur campuran sama dengan temperatur jenuh pada tekanan keluar.",
        "formulaSources": [
          {
            "label": "MS2120 UP3 2023 · Q2",
            "url": "https://drive.google.com/file/d/1Yv74hY84EtFiQATVjJqU1BhfsF9M1n9G/view",
            "pages": [
              1
            ],
            "note": "Data dan target mengikuti nomor ini pada naskah sumber."
          },
          {
            "label": "Copy of Chapter 3 Moran-TH v1.pdf",
            "url": "https://drive.google.com/file/d/1no7MayH0xkGZQKMD5dJ1A5MCqDhGPT5v/view",
            "pages": [
              5,
              13,
              14
            ],
            "note": "Penurunan memakai hukum atau model pada halaman ini. Angka hasil merupakan hitungan pembahasan."
          },
          {
            "label": "CoolProp 8.1.0 · IAPWS-IF97",
            "url": "https://coolprop.org/fluid_properties/IF97.html",
            "note": "Data sifat tambahan dari IAPWS-IF97; bukan salinan tabel atau kunci jawaban dosen."
          }
        ],
        "id": "termo-2023-up3-q2-s3"
      }
    ],
    "finalAnswer": "$T_3\\approx111.35^\\circ C$; $x_3\\approx0.3243$, setara 32.43% massa uap.",
    "takeaway": "Cari entalpi campuran dulu, lalu gunakan tekanan untuk menentukan fase.",
    "sourceNotes": [
      "Naskah MS2120 tahun 2023 memakai cakupan lama. Label UP3 ini membahas volume atur, bukan paket siklus gas pada UP3 MS2103.",
      "Kecepatan batas tidak tersedia. Hasil memakai asumsi beda energi kinetik keseluruhan kecil; kecepatan jet lokal boleh tetap tinggi.",
      "Kutipan sumber memuat pembuka soal. Pernyataan di atas menata data dan seluruh subsoal agar mudah dibaca; gambar serta notasi asli tetap dapat diperiksa lewat berkas sumber."
    ],
    "sourceDetails": {
      "url": "https://drive.google.com/file/d/1Yv74hY84EtFiQATVjJqU1BhfsF9M1n9G/view",
      "file": "1Yv74hY84EtFiQATVjJqU1BhfsF9M1n9G.pdf",
      "pages": [
        1
      ],
      "original": "An ejector uses steam as motive fluid at 3 MPa and 400°C at a mass flow rate of 0.5 kg/s, and water as suction fluid of 70 kPa and 40°C at a mass flow rate of 1 kg/s.",
      "originalLanguage": "en"
    },
    "simulation": {
      "id": "termo-2023-up3-q2-schematic",
      "type": "thermo-schematic",
      "params": [],
      "playback": false,
      "title": "Skema sistem",
      "caption": "Batas sistem dan arah aliran mengikuti analisis. Bentuk gambar tidak berskala.",
      "data": {
        "kind": "mixing",
        "context": "Aliran 1 adalah uap pendorong 3 MPa, 400°C. Aliran 2 adalah air 70 kPa, 40°C dengan laju 1 kg/s. Batas luar meliputi seluruh ejector.",
        "contextEn": "Stream 1 is motive steam at 3 MPa, 400°C. Stream 2 is water at 70 kPa, 40°C and 1 kg/s. The outer boundary encloses the whole ejector.",
        "labels": "{\"in\": \"1:\\\\;\\\\dot m_1=0.5\\\\,\\\\mathrm{kg/s}\", \"out\": \"3:\\\\;p_3=150\\\\,\\\\mathrm{kPa}\"}"
      }
    }
  },
  {
    "id": "termo-2023-up3-q3",
    "kind": "problem",
    "slug": "termo-2023-up3-q3",
    "title": "Gabungkan dua saluran udara",
    "source": "UP3 2023 · Soal 3",
    "exam": {
      "term": "UP3",
      "year": 2023,
      "number": 3
    },
    "analysisFormat": "thermal-fluid",
    "difficulty": "menengah",
    "estimatedMinutes": 30,
    "tags": [
      "m04",
      "essay"
    ],
    "known": "Dua aliran udara masuk ke satu saluran berinsulasi. Tekanan semua aliran hampir sama, tetapi temperatur dan laju massanya berbeda.",
    "statement": "Udara 1 mengalir dalam saluran berdiameter 4 ft pada 400 ft/min dan 85°F. Udara 2 memiliki laju volume 1950 ft³/min, kecepatan 600 ft/min, dan suhu 40°F. Tekanan mendekati 1 atm. Kecepatan keluar 400 ft/min. Tentukan suhu dan diameter keluar. Gunakan konstanta gas universal 1545 ft·lbf/(lbmol·°R).",
    "given": [
      "$D_1=4\\,\\mathrm{ft}$; $V_1=400$; $V_2=600$; $V_3=400\\,\\mathrm{ft/min}$.",
      "$T_1=85^\\circ F$; $T_2=40^\\circ F$; $\\dot{\\mathcal V}_2=1950\\,\\mathrm{ft^3/min}$.",
      "Konstanta pilihan: $M_{air}=28.97\\,\\mathrm{lbm/lbmol}$; $1\\,\\mathrm{atm}=14.6959\\,\\mathrm{lbf/in^2}$."
    ],
    "asked": "$T_3$ dalam °F dan $D_3$ dalam ft.",
    "assumptions": [
      "Udara gas ideal; cp hampir tetap pada rentang suhu ini.",
      "Tunak, adiabatik, tanpa kerja poros; abaikan beda energi potensial. Kecepatan hanya 2 sampai 3 m/s, jadi beda energi kinetik sangat kecil."
    ],
    "steps": [
      {
        "title": "Hitung laju volume dan laju massa masuk",
        "content": "Laju volume pertama mengikuti luas saluran:\n\n$$\\dot{\\mathcal V}_1=\\frac{\\pi D_1^2}{4}V_1=5026.55\\,\\mathrm{ft^3/min}.$$\n\nGunakan suhu absolut $T_1=544.67^\\circ R$ dan $T_2=499.67^\\circ R$. Dengan $R=1545/28.97=53.331$ ft·lbf/(lbm·°R),\n\n$$\\dot m_i=\\frac{p\\dot{\\mathcal V}_i}{RT_i}.$$\n\nKita mendapat $\\dot m_1=366.20$ dan $\\dot m_2=154.86$ lbm/min.",
        "formulaSources": [
          {
            "label": "MS2120 UP3 2023 · Q3",
            "url": "https://drive.google.com/file/d/1Yv74hY84EtFiQATVjJqU1BhfsF9M1n9G/view",
            "pages": [
              1
            ],
            "note": "Data dan target mengikuti nomor ini pada naskah sumber."
          },
          {
            "label": "Copy of Chapter 3 Moran-TH v1.pdf",
            "url": "https://drive.google.com/file/d/1no7MayH0xkGZQKMD5dJ1A5MCqDhGPT5v/view",
            "pages": [
              36
            ],
            "note": "Penurunan memakai hukum atau model pada halaman ini. Angka hasil merupakan hitungan pembahasan."
          },
          {
            "label": "Chapter 4 Moran.pdf",
            "url": "https://drive.google.com/file/d/1lUetvfzmJmnzMD-3sQwc21wGFApTmXyR/view",
            "pages": [
              3,
              4
            ],
            "note": "Penurunan memakai hukum atau model pada halaman ini. Angka hasil merupakan hitungan pembahasan."
          }
        ],
        "id": "termo-2023-up3-q3-s1"
      },
      {
        "title": "Tentukan suhu dari neraca energi",
        "content": "Neraca massa memberi $\\dot m_3=\\dot m_1+\\dot m_2$. Neraca energi memberi $\\dot m_1h_1+\\dot m_2h_2=\\dot m_3h_3$. Dengan cp yang sama,\n\n$$T_3=\\frac{\\dot m_1T_1+\\dot m_2T_2}{\\dot m_1+\\dot m_2}=531.296^\\circ R=71.626^\\circ F.$$\n\nSuhu ini berada di antara 40°F dan 85°F, lebih dekat ke aliran yang massanya lebih besar.",
        "formulaSources": [
          {
            "label": "MS2120 UP3 2023 · Q3",
            "url": "https://drive.google.com/file/d/1Yv74hY84EtFiQATVjJqU1BhfsF9M1n9G/view",
            "pages": [
              1
            ],
            "note": "Data dan target mengikuti nomor ini pada naskah sumber."
          },
          {
            "label": "Chapter 4 Moran.pdf",
            "url": "https://drive.google.com/file/d/1lUetvfzmJmnzMD-3sQwc21wGFApTmXyR/view",
            "pages": [
              13,
              23,
              24
            ],
            "note": "Penurunan memakai hukum atau model pada halaman ini. Angka hasil merupakan hitungan pembahasan."
          },
          {
            "label": "Copy of Chapter 3 Moran-TH v1.pdf",
            "url": "https://drive.google.com/file/d/1no7MayH0xkGZQKMD5dJ1A5MCqDhGPT5v/view",
            "pages": [
              43
            ],
            "note": "Penurunan memakai hukum atau model pada halaman ini. Angka hasil merupakan hitungan pembahasan."
          }
        ],
        "rationale": {
          "whyThisMethod": "Laju massa menentukan bobot energi tiap aliran."
        },
        "id": "termo-2023-up3-q3-s2"
      },
      {
        "title": "Hitung ukuran saluran keluar",
        "content": "Persamaan gas ideal memberi\n\n$$\\dot{\\mathcal V}_3=\\frac{\\dot m_3RT_3}{p}=6976.55\\,\\mathrm{ft^3/min}.$$\n\nKarena $\\dot{\\mathcal V}_3=A_3V_3$,\n\n$$D_3=\\sqrt{\\frac{4\\dot{\\mathcal V}_3}{\\pi V_3}}=4.7124\\,\\mathrm{ft}.$$\n\nDi model tekanan sama dan cp tetap ini, laju volume keluar juga sama dengan jumlah kedua laju volume masuk.",
        "formulaSources": [
          {
            "label": "MS2120 UP3 2023 · Q3",
            "url": "https://drive.google.com/file/d/1Yv74hY84EtFiQATVjJqU1BhfsF9M1n9G/view",
            "pages": [
              1
            ],
            "note": "Data dan target mengikuti nomor ini pada naskah sumber."
          },
          {
            "label": "Chapter 4 Moran.pdf",
            "url": "https://drive.google.com/file/d/1lUetvfzmJmnzMD-3sQwc21wGFApTmXyR/view",
            "pages": [
              3,
              4
            ],
            "note": "Penurunan memakai hukum atau model pada halaman ini. Angka hasil merupakan hitungan pembahasan."
          },
          {
            "label": "Copy of Chapter 3 Moran-TH v1.pdf",
            "url": "https://drive.google.com/file/d/1no7MayH0xkGZQKMD5dJ1A5MCqDhGPT5v/view",
            "pages": [
              36
            ],
            "note": "Penurunan memakai hukum atau model pada halaman ini. Angka hasil merupakan hitungan pembahasan."
          }
        ],
        "id": "termo-2023-up3-q3-s3"
      }
    ],
    "finalAnswer": "$T_3\\approx71.63^\\circ F$ dan $D_3\\approx4.712\\,\\mathrm{ft}$.",
    "takeaway": "Pakai suhu absolut saat menghitung massa jenis gas.",
    "sourceNotes": [
      "Naskah MS2120 tahun 2023 memakai cakupan lama. Label UP3 ini membahas volume atur, bukan paket siklus gas pada UP3 MS2103.",
      "Kutipan sumber memuat pembuka soal. Pernyataan di atas menata data dan seluruh subsoal agar mudah dibaca; gambar serta notasi asli tetap dapat diperiksa lewat berkas sumber."
    ],
    "sourceDetails": {
      "url": "https://drive.google.com/file/d/1Yv74hY84EtFiQATVjJqU1BhfsF9M1n9G/view",
      "file": "1Yv74hY84EtFiQATVjJqU1BhfsF9M1n9G.pdf",
      "pages": [
        1
      ],
      "original": "In an insulated ducting system, two small ducts are combined into a bigger duct. Air flows through the ducts at pressure close to 1 atm throughout.",
      "originalLanguage": "en"
    },
    "simulation": {
      "id": "termo-2023-up3-q3-schematic",
      "type": "thermo-schematic",
      "params": [],
      "playback": false,
      "title": "Skema sistem",
      "caption": "Batas sistem dan arah aliran mengikuti analisis. Bentuk gambar tidak berskala.",
      "data": {
        "kind": "mixing",
        "context": "Aliran 1 melalui diameter 4 ft pada 400 ft/min. Aliran 2 membawa 1950 ft³/min pada 40°F dan 600 ft/min. Insulasi meniadakan kalor luar.",
        "contextEn": "Stream 1 uses a 4 ft diameter at 400 ft/min. Stream 2 carries 1950 ft³/min at 40°F and 600 ft/min. Insulation eliminates external heat.",
        "labels": "{\"in\": \"1:\\\\;85^\\\\circ F\", \"out\": \"3:\\\\;V_3=400\\\\,\\\\mathrm{ft/min}\"}"
      }
    }
  },
  {
    "id": "termo-2023-up4-q1",
    "kind": "problem",
    "slug": "termo-2023-up4-q1",
    "title": "Dua tangki menuju satu keadaan akhir",
    "source": "UP4 2023 · Soal 1",
    "exam": {
      "term": "UP4",
      "year": 2023,
      "number": 1
    },
    "analysisFormat": "thermal-fluid",
    "difficulty": "menengah",
    "estimatedMinutes": 30,
    "tags": [
      "m05",
      "essay"
    ],
    "known": "Katup menghubungkan dua tangki udara berinsulasi. Udara berpindah sampai suhu dan tekanan sama. Volume total tetap.",
    "statement": "Tangki A berisi 0.5 kg udara pada 100°C dan 1 bar. Tangki B berisi 1.5 kg udara pada 50°C dan 1.5 bar. Buka katup sampai setimbang. Sistem berinsulasi. Gunakan cp dan cv tetap pada suhu rata-rata. Hitung suhu akhir, tekanan akhir, dan produksi entropi.",
    "given": [
      "$m_A=0.5$, $m_B=1.5\\,\\mathrm{kg}$; $T_A=373.15$, $T_B=323.15\\,\\mathrm K$.",
      "$p_A=100$, $p_B=150\\,\\mathrm{kPa}$. Konstanta pilihan: $R=0.287$, $c_v=0.718\\,\\mathrm{kJ/(kg\\,K)}$."
    ],
    "asked": "$T_f$, $p_f$, dan $S_{gen}$ untuk keseluruhan proses.",
    "assumptions": [
      "Ambil kedua tangki dan pipa sebagai satu sistem tertutup, kaku, adiabatik. Q dan W batas nol.",
      "Udara ideal dengan cv tetap. Kecepatan dan ketinggian awal/akhir tidak memberi perubahan energi berarti."
    ],
    "steps": [
      {
        "title": "Gunakan energi internal untuk suhu akhir",
        "content": "Neraca energi keseluruhan memberi $\\Delta U=0$. Untuk gas ideal dengan cv sama,\n\n$$m_Ac_vT_A+m_Bc_vT_B=(m_A+m_B)c_vT_f.$$\n\nMaka\n\n$$T_f=\\frac{0.5(373.15)+1.5(323.15)}{2}=335.65\\,\\mathrm K=62.50^\\circ C.$$",
        "formulaSources": [
          {
            "label": "MS2120 UP4 2023 · Q1",
            "url": "https://drive.google.com/file/d/1mWhvoGXYNs631gH9nMCJQEWNyoDvustX/view",
            "pages": [
              1
            ],
            "note": "Data dan target mengikuti nomor ini pada naskah sumber."
          },
          {
            "label": "Copy of Chapter 2 Moran-TH v1.pdf",
            "url": "https://drive.google.com/file/d/1nEJkfX4wIVj2MOK4O9GNFtD9vAoGNgfF/view",
            "pages": [
              22
            ],
            "note": "Penurunan memakai hukum atau model pada halaman ini. Angka hasil merupakan hitungan pembahasan."
          },
          {
            "label": "Copy of Chapter 3 Moran-TH v1.pdf",
            "url": "https://drive.google.com/file/d/1no7MayH0xkGZQKMD5dJ1A5MCqDhGPT5v/view",
            "pages": [
              43
            ],
            "note": "Penurunan memakai hukum atau model pada halaman ini. Angka hasil merupakan hitungan pembahasan."
          }
        ],
        "rationale": {
          "whyThisMethod": "Energi tetap, tetapi tiap tangki boleh bertukar massa dan energi dengan tangki lain."
        },
        "id": "termo-2023-up4-q1-s1"
      },
      {
        "title": "Pertahankan volume total",
        "content": "Cari volume masing-masing dari keadaan awal:\n\n$$V_A=\\frac{m_ART_A}{p_A}=0.53547\\,\\mathrm{m^3},\\quad V_B=0.92744\\,\\mathrm{m^3}.$$\n\nVolume total 1.46291 m³ tidak berubah. Jadi,\n\n$$p_f=\\frac{(m_A+m_B)RT_f}{V_A+V_B}=131.698\\,\\mathrm{kPa}.$$",
        "formulaSources": [
          {
            "label": "MS2120 UP4 2023 · Q1",
            "url": "https://drive.google.com/file/d/1mWhvoGXYNs631gH9nMCJQEWNyoDvustX/view",
            "pages": [
              1
            ],
            "note": "Data dan target mengikuti nomor ini pada naskah sumber."
          },
          {
            "label": "Copy of Chapter 3 Moran-TH v1.pdf",
            "url": "https://drive.google.com/file/d/1no7MayH0xkGZQKMD5dJ1A5MCqDhGPT5v/view",
            "pages": [
              36
            ],
            "note": "Penurunan memakai hukum atau model pada halaman ini. Angka hasil merupakan hitungan pembahasan."
          }
        ],
        "id": "termo-2023-up4-q1-s2"
      },
      {
        "title": "Hitung perubahan entropi tiap massa awal",
        "content": "Kita dapat mengikuti massa udara yang semula di A dan di B. Keduanya berakhir pada keadaan spesifik yang sama, $v_f=(V_A+V_B)/2=0.731455$ m³/kg. Untuk tiap bagian,\n\n$$\\Delta S_i=m_i\\left[c_v\\ln\\frac{T_f}{T_i}+R\\ln\\frac{v_f}{v_i}\\right],\\qquad v_i=\\frac{V_i}{m_i}.$$\n\nJumlah kedua perubahan memberi $\\Delta S=0.02050$ kJ/K.",
        "formulaSources": [
          {
            "label": "MS2120 UP4 2023 · Q1",
            "url": "https://drive.google.com/file/d/1mWhvoGXYNs631gH9nMCJQEWNyoDvustX/view",
            "pages": [
              1
            ],
            "note": "Data dan target mengikuti nomor ini pada naskah sumber."
          },
          {
            "label": "Chapter 6 Moran.pdf",
            "url": "https://drive.google.com/file/d/1eQaTh9tSbRKvB0Ht2qaWBQgJo_qaMfKE/view",
            "pages": [
              12,
              13
            ],
            "note": "Penurunan memakai hukum atau model pada halaman ini. Angka hasil merupakan hitungan pembahasan."
          }
        ],
        "rationale": {
          "whyThisMethod": "Entropi adalah sifat keadaan, jadi kita boleh membandingkan keadaan awal dan akhir tanpa mengikuti detail jet.",
          "commonPitfall": "Jangan memakai seluruh volume akhir untuk setiap massa pada v=V/m. Keadaan spesifik akhir seragam."
        },
        "id": "termo-2023-up4-q1-s3"
      },
      {
        "title": "Uji Hukum II",
        "content": "Neraca entropi sistem tertutup adalah $\\Delta S=\\int\\delta Q/T_b+S_{gen}$. Insulasi menghapus transfer entropi bersama kalor. Maka\n\n$$S_{gen}=\\Delta S=0.02050\\,\\mathrm{kJ/K}>0.$$\n\nHasil positif sesuai aliran akibat beda tekanan dan suhu. Sistem adiabatik belum tentu isentropik.",
        "formulaSources": [
          {
            "label": "MS2120 UP4 2023 · Q1",
            "url": "https://drive.google.com/file/d/1mWhvoGXYNs631gH9nMCJQEWNyoDvustX/view",
            "pages": [
              1
            ],
            "note": "Data dan target mengikuti nomor ini pada naskah sumber."
          },
          {
            "label": "Chapter 6 Moran.pdf",
            "url": "https://drive.google.com/file/d/1eQaTh9tSbRKvB0Ht2qaWBQgJo_qaMfKE/view",
            "pages": [
              17,
              18,
              19
            ],
            "note": "Penurunan memakai hukum atau model pada halaman ini. Angka hasil merupakan hitungan pembahasan."
          }
        ],
        "id": "termo-2023-up4-q1-s4"
      }
    ],
    "finalAnswer": "$T_f=62.50^\\circ C$; $p_f=131.70\\,\\mathrm{kPa}$; $S_{gen}=0.02050\\,\\mathrm{kJ/K}$.",
    "takeaway": "Energi total tetap pada sistem terisolasi; entropi total boleh bertambah.",
    "sourceNotes": [
      "UP4 MS2120 tahun 2023 membahas bab 5 dan 6. Label historis ini tetap dipakai; cakupannya berbeda dari UAS MS2103 tahun 2024 dan 2025.",
      "Kutipan sumber memuat pembuka soal. Pernyataan di atas menata data dan seluruh subsoal agar mudah dibaca; gambar serta notasi asli tetap dapat diperiksa lewat berkas sumber."
    ],
    "sourceDetails": {
      "url": "https://drive.google.com/file/d/1mWhvoGXYNs631gH9nMCJQEWNyoDvustX/view",
      "file": "1mWhvoGXYNs631gH9nMCJQEWNyoDvustX.pdf",
      "pages": [
        1
      ],
      "original": "Two vessels A and B are connected through a piping system with a valve in between. Initially, the valve is closed, and vessels A and B contain 0.5 kg of air at 100°C, 1 bar, and 1.5 kg of air at 50°C, 1.5 bar, respectively.",
      "originalLanguage": "en"
    },
    "simulation": {
      "id": "termo-2023-up4-q1-schematic",
      "type": "thermo-schematic",
      "params": [],
      "playback": false,
      "title": "Skema sistem",
      "caption": "Batas sistem dan arah aliran mengikuti analisis. Bentuk gambar tidak berskala.",
      "data": {
        "kind": "two-tanks",
        "context": "Tangki A: 0.5 kg, 100°C, 1 bar. Tangki B: 1.5 kg, 50°C, 1.5 bar. Batas meliputi kedua tangki dan katup; volume total serta massa total tetap.",
        "contextEn": "Tank A: 0.5 kg, 100°C, 1 bar. Tank B: 1.5 kg, 50°C, 1.5 bar. The boundary encloses both vessels and valve; total volume and mass stay fixed.",
        "labels": "{\"heat\": \"Q=0\"}"
      }
    }
  },
  {
    "id": "termo-2023-up4-q2",
    "kind": "problem",
    "slug": "termo-2023-up4-q2",
    "title": "Gabungkan dua mesin kalor seri",
    "source": "UP4 2023 · Soal 2",
    "exam": {
      "term": "UP4",
      "year": 2023,
      "number": 2
    },
    "analysisFormat": "thermal-fluid",
    "difficulty": "menengah",
    "estimatedMinutes": 30,
    "tags": [
      "m05",
      "essay"
    ],
    "known": "Mesin pertama menerima kalor dari reservoir panas. Kalor buangnya menjadi masukan mesin kedua. Kedua mesin menghasilkan kerja.",
    "statement": "Dua mesin kalor bekerja seri antara reservoir TH, T, dan TC. Kalor keluar mesin 1 sama dengan kalor masuk mesin 2. (a) Turunkan efisiensi total dalam efisiensi masing-masing. (b) Untuk kedua mesin reversibel, tuliskan efisiensi dalam temperatur reservoir. (c) Jika efisiensi keduanya sama, cari temperatur antara.",
    "given": [
      "$Q_H$ masuk mesin 1, $Q$ berpindah antar mesin, $Q_C$ keluar mesin 2. Semua besaran kalor dan kerja positif menurut panah sumber."
    ],
    "asked": "(a) $\\eta_{tot}(\\eta_1,\\eta_2)$; (b) batas reversibel; (c) $T(T_H,T_C)$.",
    "assumptions": [
      "Kedua alat bekerja siklik; tidak ada akumulasi energi pada sambungan.",
      "Bagian (a) berlaku untuk efisiensi aktual. Hanya bagian (b) dan (c) memakai siklus reversibel dan suhu absolut."
    ],
    "steps": [
      {
        "title": "Tulis kerja masing-masing mesin",
        "content": "Definisi efisiensi memberi $W_1=\\eta_1Q_H$. Kalor yang masuk mesin kedua adalah sisa setelah kerja pertama:\n\n$$Q=Q_H-W_1=(1-\\eta_1)Q_H.$$\n\nMaka $W_2=\\eta_2Q=\\eta_2(1-\\eta_1)Q_H$.",
        "formulaSources": [
          {
            "label": "MS2120 UP4 2023 · Q2",
            "url": "https://drive.google.com/file/d/1mWhvoGXYNs631gH9nMCJQEWNyoDvustX/view",
            "pages": [
              1
            ],
            "note": "Data dan target mengikuti nomor ini pada naskah sumber."
          },
          {
            "label": "Copy of Chapter 2 Moran-TH v1.pdf",
            "url": "https://drive.google.com/file/d/1nEJkfX4wIVj2MOK4O9GNFtD9vAoGNgfF/view",
            "pages": [
              33
            ],
            "note": "Penurunan memakai hukum atau model pada halaman ini. Angka hasil merupakan hitungan pembahasan."
          },
          {
            "label": "Chapter 5 Moran.pdf",
            "url": "https://drive.google.com/file/d/1OxaT7GGoaTS-H1VI1rowju5D28buJPAb/view",
            "pages": [
              24
            ],
            "note": "Penurunan memakai hukum atau model pada halaman ini. Angka hasil merupakan hitungan pembahasan."
          }
        ],
        "rationale": {
          "whyThisMethod": "Mesin kedua menerima kalor sisa, sehingga efisiensi kedua tidak boleh langsung dijumlahkan."
        },
        "id": "termo-2023-up4-q2-s1"
      },
      {
        "title": "Gabungkan efisiensi aktual",
        "content": "Bagi total kerja dengan kalor dari reservoir panas:\n\n$$\\eta_{tot}=\\frac{W_1+W_2}{Q_H}=\\eta_1+\\eta_2-\\eta_1\\eta_2.$$\n\nBentuk setaranya $\\eta_{tot}=1-(1-\\eta_1)(1-\\eta_2)$. Tidak ada syarat reversibel pada langkah ini.",
        "formulaSources": [
          {
            "label": "MS2120 UP4 2023 · Q2",
            "url": "https://drive.google.com/file/d/1mWhvoGXYNs631gH9nMCJQEWNyoDvustX/view",
            "pages": [
              1
            ],
            "note": "Data dan target mengikuti nomor ini pada naskah sumber."
          },
          {
            "label": "Copy of Chapter 2 Moran-TH v1.pdf",
            "url": "https://drive.google.com/file/d/1nEJkfX4wIVj2MOK4O9GNFtD9vAoGNgfF/view",
            "pages": [
              33
            ],
            "note": "Penurunan memakai hukum atau model pada halaman ini. Angka hasil merupakan hitungan pembahasan."
          }
        ],
        "id": "termo-2023-up4-q2-s2"
      },
      {
        "title": "Masukkan batas Carnot",
        "content": "Untuk mesin reversibel, $1-\\eta_1=T/T_H$ dan $1-\\eta_2=T_C/T$. Substitusi menghilangkan temperatur antara:\n\n$$\\eta_{tot,rev}=1-\\frac{T}{T_H}\\frac{T_C}{T}=1-\\frac{T_C}{T_H}.$$\n\nDua tingkat reversibel memiliki batas efisiensi yang sama dengan satu mesin reversibel antara reservoir terluar.",
        "formulaSources": [
          {
            "label": "MS2120 UP4 2023 · Q2",
            "url": "https://drive.google.com/file/d/1mWhvoGXYNs631gH9nMCJQEWNyoDvustX/view",
            "pages": [
              1
            ],
            "note": "Data dan target mengikuti nomor ini pada naskah sumber."
          },
          {
            "label": "Chapter 5 Moran.pdf",
            "url": "https://drive.google.com/file/d/1OxaT7GGoaTS-H1VI1rowju5D28buJPAb/view",
            "pages": [
              17,
              21,
              24
            ],
            "note": "Penurunan memakai hukum atau model pada halaman ini. Angka hasil merupakan hitungan pembahasan."
          }
        ],
        "id": "termo-2023-up4-q2-s3"
      },
      {
        "title": "Samakan efisiensi tiap tingkat",
        "content": "Syarat $\\eta_1=\\eta_2$ memberi\n\n$$1-\\frac{T}{T_H}=1-\\frac{T_C}{T}\\quad\\Rightarrow\\quad T^2=T_HT_C.$$\n\nKarena temperatur absolut positif,\n\n$$T=\\sqrt{T_HT_C}.$$\n\nHasilnya adalah rata-rata geometrik temperatur absolut, bukan rata-rata Celsius.",
        "formulaSources": [
          {
            "label": "MS2120 UP4 2023 · Q2",
            "url": "https://drive.google.com/file/d/1mWhvoGXYNs631gH9nMCJQEWNyoDvustX/view",
            "pages": [
              1
            ],
            "note": "Data dan target mengikuti nomor ini pada naskah sumber."
          },
          {
            "label": "Chapter 5 Moran.pdf",
            "url": "https://drive.google.com/file/d/1OxaT7GGoaTS-H1VI1rowju5D28buJPAb/view",
            "pages": [
              21,
              24
            ],
            "note": "Penurunan memakai hukum atau model pada halaman ini. Angka hasil merupakan hitungan pembahasan."
          }
        ],
        "id": "termo-2023-up4-q2-s4"
      }
    ],
    "finalAnswer": "(a) $\\eta_{tot}=\\eta_1+\\eta_2-\\eta_1\\eta_2$. (b) $\\eta_{tot,rev}=1-T_C/T_H$. (c) $T=\\sqrt{T_HT_C}$.",
    "takeaway": "Tentukan kalor yang masuk tiap tingkat sebelum menghitung manfaat total.",
    "sourceNotes": [
      "UP4 MS2120 tahun 2023 membahas bab 5 dan 6. Label historis ini tetap dipakai; cakupannya berbeda dari UAS MS2103 tahun 2024 dan 2025.",
      "Kutipan sumber memuat pembuka soal. Pernyataan di atas menata data dan seluruh subsoal agar mudah dibaca; gambar serta notasi asli tetap dapat diperiksa lewat berkas sumber."
    ],
    "sourceDetails": {
      "url": "https://drive.google.com/file/d/1mWhvoGXYNs631gH9nMCJQEWNyoDvustX/view",
      "file": "1mWhvoGXYNs631gH9nMCJQEWNyoDvustX.pdf",
      "pages": [
        1
      ],
      "original": "Figure shows two power cycles, denoted 1 and 2, operating in series, together with three thermal reservoirs. The energy transfer by heat into cycle 2 is equal in magnitude to the energy transfer by heat from cycle 1.",
      "originalLanguage": "en"
    },
    "simulation": {
      "id": "termo-2023-up4-q2-schematic",
      "type": "thermo-schematic",
      "params": [],
      "playback": false,
      "title": "Skema sistem",
      "caption": "Batas sistem dan arah aliran mengikuti analisis. Bentuk gambar tidak berskala.",
      "data": {
        "kind": "heat-engines-series",
        "labels": "{\"first\": \"1\", \"second\": \"2\", \"middle\": \"T\", \"workA\": \"W_1\", \"workB\": \"W_2\"}"
      }
    }
  },
  {
    "id": "termo-2023-up4-q3",
    "kind": "problem",
    "slug": "termo-2023-up4-q3",
    "title": "Pilih data daya turbin yang mungkin",
    "source": "UP4 2023 · Soal 3",
    "exam": {
      "term": "UP4",
      "year": 2023,
      "number": 3
    },
    "analysisFormat": "thermal-fluid",
    "difficulty": "lanjut",
    "estimatedMinutes": 30,
    "tags": [
      "m05",
      "essay"
    ],
    "known": "Data daya pada lembar uji kabur. Kita memakai batas isentropik untuk memilih satu dari dua angka yang mungkin terbaca.",
    "statement": "Turbin tunak menerima uap pada 100 lbf/in² dan 500°F dengan laju 30000 lb/h. Tekanan keluar 2 lbf/in². Kalor, energi kinetik, dan energi potensial dapat diabaikan. Daya terbaca 3060 atau 3600 hp. Pilih angka yang benar dan hitung efisiensi isentropik.",
    "given": [
      "$p_1=100$; $p_2=2\\,\\mathrm{lbf/in^2}$; $T_1=500^\\circ F$; $\\dot m=30000\\,\\mathrm{lb/h}$.",
      "Konversi: 1 psi = 6894.757 Pa; 1 lbm = 0.45359237 kg; 1 hp = 745.6999 W."
    ],
    "asked": "(a) Daya yang layak secara fisik; (b) $\\eta_t$.",
    "assumptions": [
      "Tekanan pada tabel adalah absolut. Turbin adiabatik, tunak, satu inlet dan satu outlet.",
      "Acuan isentropik memakai keadaan masuk sama dan tekanan keluar sama."
    ],
    "steps": [
      {
        "title": "Cari batas kerja isentropik",
        "content": "IF97 memberi $h_1=2975.70$ kJ/kg dan $s_1=7.15481$ kJ/(kg·K). Pada tekanan keluar dengan $s_{2s}=s_1$, kita mendapat $h_{2s}=2308.37$ kJ/kg.\n\n$$w_{t,s}=h_1-h_{2s}=667.33\\,\\mathrm{kJ/kg}.$$",
        "formulaSources": [
          {
            "label": "MS2120 UP4 2023 · Q3",
            "url": "https://drive.google.com/file/d/1mWhvoGXYNs631gH9nMCJQEWNyoDvustX/view",
            "pages": [
              1
            ],
            "note": "Data dan target mengikuti nomor ini pada naskah sumber."
          },
          {
            "label": "Chapter 6 Moran.pdf",
            "url": "https://drive.google.com/file/d/1eQaTh9tSbRKvB0Ht2qaWBQgJo_qaMfKE/view",
            "pages": [
              40,
              41
            ],
            "note": "Penurunan memakai hukum atau model pada halaman ini. Angka hasil merupakan hitungan pembahasan."
          },
          {
            "label": "CoolProp 8.1.0 · IAPWS-IF97",
            "url": "https://coolprop.org/fluid_properties/IF97.html",
            "note": "Data sifat tambahan dari IAPWS-IF97; bukan salinan tabel atau kunci jawaban dosen."
          }
        ],
        "rationale": {
          "whyThisMethod": "Hukum II membatasi kerja turbin adiabatik pada proses isentropik."
        },
        "id": "termo-2023-up4-q3-s1"
      },
      {
        "title": "Bandingkan dua daya dengan batasnya",
        "content": "Laju massa dalam SI adalah 3.77994 kg/s. Daya maksimum\n\n$$\\dot W_{max}=\\dot m(h_1-h_{2s})=2522.5\\,\\mathrm{kW}\\approx3382.7\\,\\mathrm{hp}.$$\n\nNilai 3600 hp melampaui batas ini. Nilai 3060 hp berada di bawahnya dan dapat menjadi hasil uji.",
        "formulaSources": [
          {
            "label": "MS2120 UP4 2023 · Q3",
            "url": "https://drive.google.com/file/d/1mWhvoGXYNs631gH9nMCJQEWNyoDvustX/view",
            "pages": [
              1
            ],
            "note": "Data dan target mengikuti nomor ini pada naskah sumber."
          },
          {
            "label": "Chapter 4 Moran.pdf",
            "url": "https://drive.google.com/file/d/1lUetvfzmJmnzMD-3sQwc21wGFApTmXyR/view",
            "pages": [
              17,
              18
            ],
            "note": "Penurunan memakai hukum atau model pada halaman ini. Angka hasil merupakan hitungan pembahasan."
          },
          {
            "label": "Chapter 6 Moran.pdf",
            "url": "https://drive.google.com/file/d/1eQaTh9tSbRKvB0Ht2qaWBQgJo_qaMfKE/view",
            "pages": [
              40,
              41
            ],
            "note": "Penurunan memakai hukum atau model pada halaman ini. Angka hasil merupakan hitungan pembahasan."
          }
        ],
        "id": "termo-2023-up4-q3-s2"
      },
      {
        "title": "Hitung efisiensi dan periksa entropi",
        "content": "Efisiensi memakai daya aktual dibagi batas isentropik:\n\n$$\\eta_t=\\frac{3060}{3382.7}=0.9046.$$\n\nUntuk 3060 hp, neraca energi memberi $h_2=2372.03$ kJ/kg. IF97 memberi $s_2=7.35039$ kJ/(kg·K), sehingga $\\dot S_{gen}=\\dot m(s_2-s_1)=0.7393$ kW/K. Tanda positif mendukung hasil. Angka 3600 hp justru memberi produksi entropi negatif.",
        "formulaSources": [
          {
            "label": "MS2120 UP4 2023 · Q3",
            "url": "https://drive.google.com/file/d/1mWhvoGXYNs631gH9nMCJQEWNyoDvustX/view",
            "pages": [
              1
            ],
            "note": "Data dan target mengikuti nomor ini pada naskah sumber."
          },
          {
            "label": "Chapter 6 Moran.pdf",
            "url": "https://drive.google.com/file/d/1eQaTh9tSbRKvB0Ht2qaWBQgJo_qaMfKE/view",
            "pages": [
              28,
              29,
              40,
              41
            ],
            "note": "Penurunan memakai hukum atau model pada halaman ini. Angka hasil merupakan hitungan pembahasan."
          },
          {
            "label": "CoolProp 8.1.0 · IAPWS-IF97",
            "url": "https://coolprop.org/fluid_properties/IF97.html",
            "note": "Data sifat tambahan dari IAPWS-IF97; bukan salinan tabel atau kunci jawaban dosen."
          }
        ],
        "id": "termo-2023-up4-q3-s3"
      }
    ],
    "finalAnswer": "Pilih 3060 hp. Efisiensi isentropik $\\eta_t\\approx90.46\\%$.",
    "takeaway": "Neraca energi saja dapat menghasilkan angka yang melanggar Hukum II.",
    "sourceNotes": [
      "UP4 MS2120 tahun 2023 membahas bab 5 dan 6. Label historis ini tetap dipakai; cakupannya berbeda dari UAS MS2103 tahun 2024 dan 2025.",
      "Kutipan sumber memuat pembuka soal. Pernyataan di atas menata data dan seluruh subsoal agar mudah dibaca; gambar serta notasi asli tetap dapat diperiksa lewat berkas sumber."
    ],
    "sourceDetails": {
      "url": "https://drive.google.com/file/d/1mWhvoGXYNs631gH9nMCJQEWNyoDvustX/view",
      "file": "1mWhvoGXYNs631gH9nMCJQEWNyoDvustX.pdf",
      "pages": [
        1
      ],
      "original": "A steady-state test data for a steam turbine operating with negligible heat transfer is p₁ = 100 lbf/in², T₁ = 500°F, ṁ = 30,000 lb/h, and p₂ = 2 lbf/in².",
      "originalLanguage": "en"
    },
    "simulation": {
      "id": "termo-2023-up4-q3-schematic",
      "type": "thermo-schematic",
      "params": [],
      "playback": false,
      "title": "Skema sistem",
      "caption": "Batas sistem dan arah aliran mengikuti analisis. Bentuk gambar tidak berskala.",
      "data": {
        "kind": "turbine",
        "labels": "{\"in\": \"1:\\\\;100\\\\,\\\\mathrm{psi},\\\\;500^\\\\circ F\", \"out\": \"2:\\\\;2\\\\,\\\\mathrm{psi}\", \"work\": \"\\\\dot W_t\"}"
      }
    }
  },
  {
    "id": "termo-2025-up1-q1",
    "kind": "problem",
    "slug": "termo-2025-up1-q1",
    "title": "Ukur kualitas R134a dengan katup",
    "source": "UP1 2025 · Soal 1",
    "exam": {
      "term": "UP1",
      "year": 2025,
      "number": 1
    },
    "analysisFormat": "thermal-fluid",
    "difficulty": "menengah",
    "estimatedMinutes": 33,
    "tags": [
      "m03",
      "essay"
    ],
    "known": "Sampel kecil keluar dari pipa dua fase melalui katup. Pengukuran sesudah katup menentukan entalpi sampel, lalu kualitas di pipa utama.",
    "statement": "Pipa utama membawa campuran cair-uap R134a sebanyak 4 lb/s pada 200 lbf/in². Sampel kecil melewati katup dan keluar pada 15 lbf/in² serta 70°F. (a) Turunkan hubungan katup dari neraca energi umum. (b) Gambar proses pada p-h. (c) Hitung kualitas pipa utama. (d) Hitung laju massa cairan dalam pipa utama.",
    "given": [
      "$\\dot m=4\\,\\mathrm{lb/s}$; $p_1=200\\,\\mathrm{lbf/in^2}$; $p_2=15\\,\\mathrm{lbf/in^2}$; $T_2=70^\\circ F$.",
      "Sifat tambahan R134a: gunakan satu datum ASHRAE untuk seluruh entalpi."
    ],
    "asked": "(a) Hubungan neraca katup; (b) p-h; (c) x; (d) laju massa cairan, lb/s.",
    "assumptions": [
      "Katup tunak, adiabatik, tanpa kerja poros; perubahan energi kinetik dan potensial kecil.",
      "Sampel mewakili komposisi campuran dalam pipa utama. Tekanan yang tercantum dipakai sebagai tekanan absolut."
    ],
    "steps": [
      {
        "title": "Sederhanakan neraca katup",
        "content": "Neraca energi volume kendali satu aliran adalah\n\n$$\\frac{dE_{cv}}{dt}=\\dot Q-\\dot W+\\dot m\\left[h_1-h_2+\\frac{V_1^2-V_2^2}{2}+g(z_1-z_2)\\right].$$\n\nKeadaan tunak menghapus akumulasi. Insulasi, ketiadaan poros, dan perubahan energi gerak/posisi yang kecil memberi $h_1=h_2$. Tekanan turun tanpa memaksa suhu atau entropi tetap.",
        "formulaSources": [
          {
            "label": "MS2103 UP1 2025 · Q1",
            "url": "https://drive.google.com/file/d/1RNeR0Bp6G9SeSwWo2IptWk80u21pNrs4/view",
            "pages": [
              1
            ],
            "note": "Data dan target mengikuti nomor ini pada naskah sumber."
          },
          {
            "label": "Chapter 4 Moran.pdf",
            "url": "https://drive.google.com/file/d/1lUetvfzmJmnzMD-3sQwc21wGFApTmXyR/view",
            "pages": [
              11,
              13,
              30
            ],
            "note": "Penurunan memakai hukum atau model pada halaman ini. Angka hasil merupakan hitungan pembahasan."
          }
        ],
        "rationale": {
          "whyThisMethod": "Kalorimeter memakai sifat yang tetap melalui katup untuk menghubungkan dua keadaan."
        },
        "id": "termo-2025-up1-q1-s1"
      },
      {
        "title": "Cari entalpi sampel keluar",
        "content": "Pasangan $p_2,T_2$ berada di daerah uap panas lanjut. Model sifat tambahan memberi $h_2=117.387\\,\\mathrm{Btu/lb}$. Pada tekanan pipa 200 psi, data jenuh memberi $h_f=54.300$ dan $h_g=118.633\\,\\mathrm{Btu/lb}$. Pada p-h, kedua titik memiliki h yang sama; titik 2 berada di bawah titik 1.",
        "formulaSources": [
          {
            "label": "MS2103 UP1 2025 · Q1",
            "url": "https://drive.google.com/file/d/1RNeR0Bp6G9SeSwWo2IptWk80u21pNrs4/view",
            "pages": [
              1
            ],
            "note": "Data dan target mengikuti nomor ini pada naskah sumber."
          },
          {
            "label": "Copy of Chapter 3 Moran-TH v1.pdf",
            "url": "https://drive.google.com/file/d/1no7MayH0xkGZQKMD5dJ1A5MCqDhGPT5v/view",
            "pages": [
              5,
              7,
              12
            ],
            "note": "Penurunan memakai hukum atau model pada halaman ini. Angka hasil merupakan hitungan pembahasan."
          },
          {
            "label": "CoolProp 8.1.0 · property interface",
            "url": "https://coolprop.org/coolprop/HighLevelAPI.html",
            "note": "Data sifat tambahan dari persamaan keadaan. Datum ASHRAE dipakai untuk refrigeran: h dan s cair jenuh pada −40°C bernilai nol."
          }
        ],
        "id": "termo-2025-up1-q1-s2"
      },
      {
        "title": "Tentukan kualitas campuran",
        "content": "Gunakan hubungan dua fase $h_1=h_f+x(h_g-h_f)$ bersama $h_1=h_2$:\n\n$$x=\\frac{117.387-54.300}{118.633-54.300}=0.98064.$$\n\nNilai berada antara nol dan satu. Sekitar 98.06% massa berupa uap, meskipun ini belum menyatakan fraksi volumenya.",
        "formulaSources": [
          {
            "label": "MS2103 UP1 2025 · Q1",
            "url": "https://drive.google.com/file/d/1RNeR0Bp6G9SeSwWo2IptWk80u21pNrs4/view",
            "pages": [
              1
            ],
            "note": "Data dan target mengikuti nomor ini pada naskah sumber."
          },
          {
            "label": "Copy of Chapter 3 Moran-TH v1.pdf",
            "url": "https://drive.google.com/file/d/1no7MayH0xkGZQKMD5dJ1A5MCqDhGPT5v/view",
            "pages": [
              5,
              7
            ],
            "note": "Penurunan memakai hukum atau model pada halaman ini. Angka hasil merupakan hitungan pembahasan."
          },
          {
            "label": "CoolProp 8.1.0 · property interface",
            "url": "https://coolprop.org/coolprop/HighLevelAPI.html",
            "note": "Data sifat tambahan dari persamaan keadaan. Datum ASHRAE dipakai untuk refrigeran: h dan s cair jenuh pada −40°C bernilai nol."
          }
        ],
        "id": "termo-2025-up1-q1-s3"
      },
      {
        "title": "Hitung bagian cair dalam aliran utama",
        "content": "Fraksi massa cair adalah $1-x$. Karena laju pipa utama 4 lb/s,\n\n$$\\dot m_f=(1-x)\\dot m=(1-0.98064)(4)=0.07746\\,\\mathrm{lb/s}.$$\n\nGunakan laju pipa utama pada langkah ini. Laju sampel kecil tidak diberikan dan tidak dibutuhkan.",
        "formulaSources": [
          {
            "label": "MS2103 UP1 2025 · Q1",
            "url": "https://drive.google.com/file/d/1RNeR0Bp6G9SeSwWo2IptWk80u21pNrs4/view",
            "pages": [
              1
            ],
            "note": "Data dan target mengikuti nomor ini pada naskah sumber."
          },
          {
            "label": "Copy of Chapter 3 Moran-TH v1.pdf",
            "url": "https://drive.google.com/file/d/1no7MayH0xkGZQKMD5dJ1A5MCqDhGPT5v/view",
            "pages": [
              5
            ],
            "note": "Penurunan memakai hukum atau model pada halaman ini. Angka hasil merupakan hitungan pembahasan."
          },
          {
            "label": "Chapter 4 Moran.pdf",
            "url": "https://drive.google.com/file/d/1lUetvfzmJmnzMD-3sQwc21wGFApTmXyR/view",
            "pages": [
              4
            ],
            "note": "Penurunan memakai hukum atau model pada halaman ini. Angka hasil merupakan hitungan pembahasan."
          }
        ],
        "id": "termo-2025-up1-q1-s4"
      }
    ],
    "finalAnswer": "$x\\approx0.98064$; $\\dot m_f\\approx0.07746\\,\\mathrm{lb/s}$. Proses katup berupa penurunan p pada h tetap.",
    "takeaway": "Katup mempertahankan entalpi dalam model ini, bukan suhu.",
    "sourceNotes": [
      "Hitungan sifat memakai CoolProp HEOS R134a dengan datum ASHRAE. Selisih kecil dari tabel cetak dapat mengubah pembulatan.",
      "Kutipan sumber memuat pembuka soal. Pernyataan di atas menata data dan seluruh subsoal agar mudah dibaca; gambar serta notasi asli tetap dapat diperiksa lewat berkas sumber."
    ],
    "sourceDetails": {
      "url": "https://drive.google.com/file/d/1RNeR0Bp6G9SeSwWo2IptWk80u21pNrs4/view",
      "file": "1RNeR0Bp6G9SeSwWo2IptWk80u21pNrs4.pdf",
      "pages": [
        1
      ],
      "original": "A supply line carries 4 lb/s of two-phase liquid-vapor mixture of Refrigerant R-134a at 200 lbf/in². A small fraction of the flow in the line is diverted through a valve (for the purpose of calculating the vapor quality) and exhausted to the environment at 15 lbf/in² and 70°F.",
      "originalLanguage": "en"
    },
    "simulation": {
      "id": "termo-2025-up1-q1-schematic",
      "type": "thermo-schematic",
      "params": [],
      "playback": false,
      "title": "Skema sistem",
      "caption": "Batas sistem dan arah aliran mengikuti analisis. Bentuk gambar tidak berskala.",
      "data": {
        "kind": "valve",
        "context": "Batas memilih sampel dan katup. Laju 4 lb/s berlaku pada pipa utama yang diambil sampelnya, bukan pada cabang kecil.",
        "contextEn": "The boundary encloses the sample and valve. The 4 lb/s rate belongs to the sampled supply line, not the small branch.",
        "labels": "{\"in\": \"1:\\\\;200\\\\,\\\\mathrm{psi}\", \"out\": \"2:\\\\;15\\\\,\\\\mathrm{psi},\\\\;70^\\\\circ F\"}"
      }
    },
    "simulations": [
      {
        "id": "termo-2025-up1-q1-ph",
        "type": "thermo-state-plot",
        "title": "Hubungan isentalpi pada p-h",
        "caption": "Tekanan turun dari 200 ke 15 psi pada entalpi sama. Garis menghubungkan keadaan masuk dan keluar pada model katup.",
        "params": [],
        "playback": false,
        "data": {
          "plot": "ph",
          "points": [
            117.38698660655942,
            200,
            117.38698660655942,
            15
          ],
          "stateLabels": "[\"1\", \"2\"]",
          "paths": "[{\"points\":[[117.38698660655942,200],[117.38698660655942,15]],\"label\":\"h\\u2081 = h\\u2082\"}]",
          "xLabel": "h\\;(\\mathrm{Btu/lb})",
          "yLabel": "p\\;(\\mathrm{psi})"
        }
      }
    ]
  },
  {
    "id": "termo-2025-up1-q2",
    "kind": "problem",
    "slug": "termo-2025-up1-q2",
    "title": "Periksa gas ideal sebelum menghitung massa",
    "source": "UP1 2025 · Soal 2",
    "exam": {
      "term": "UP1",
      "year": 2025,
      "number": 2
    },
    "analysisFormat": "thermal-fluid",
    "difficulty": "lanjut",
    "estimatedMinutes": 33,
    "tags": [
      "m03",
      "essay"
    ],
    "known": "Tangki kaku menerima udara, lalu katup menutup dan udara mendingin. Massa berubah selama pengisian, tetapi tetap selama pendinginan.",
    "statement": "Tangki 1 m³ mula-mula berisi udara pada 1 MPa dan 400 K. Pengisian berhenti pada 5 MPa dan 450 K. Tangki kemudian mendingin ke 300 K. (a) Nilai kelayakan gas ideal sebelum dan sesudah pengisian. (b) Hitung kedua massa. (c) Nilai model gas ideal pada keadaan dingin. (d) Hitung tekanan akhirnya.",
    "given": [
      "$V=1\\,\\mathrm{m^3}$; $p_1=1000\\,\\mathrm{kPa}$; $T_1=400\\,\\mathrm K$; $p_2=5000\\,\\mathrm{kPa}$; $T_2=450\\,\\mathrm K$; $T_3=300\\,\\mathrm K$.",
      "Konstanta udara tambahan $R=0.287049\\,\\mathrm{kJ/(kg\\,K)}$. Model HEOS memberi Z; batas galat 2% di bawah merupakan pilihan pembahasan."
    ],
    "asked": "(a,c) Penilaian gas ideal dengan batas galat jelas. (b) Massa dalam kg. (d) Tekanan dalam kPa.",
    "assumptions": [
      "Udara seragam pada setiap keadaan akhir. Tangki tidak berubah volume.",
      "Model utama memakai gas ideal setelah galat dinilai. Pembanding memakai persamaan keadaan HEOS; jangan mencampur massa kedua model."
    ],
    "steps": [
      {
        "title": "Nilai penyimpangan dari gas ideal",
        "content": "Faktor kompresibilitas didefinisikan $Z=pv/(RT)$. Gas ideal memiliki $Z=1$. Evaluasi tambahan memberi $Z_1=1.00196$ dan $Z_2=1.01605$. Karena $m=pV/(ZRT)$, galat relatif massa ideal terhadap massa model sifat adalah $Z-1$: sekitar 0.20% dan 1.60%.\n\nDengan toleransi 2%, kedua keadaan layak untuk pendekatan gas ideal. Toleransi 1% akan menolak keadaan 2; kata “ideal” harus selalu terkait kebutuhan ketelitian.",
        "formulaSources": [
          {
            "label": "MS2103 UP1 2025 · Q2",
            "url": "https://drive.google.com/file/d/1RNeR0Bp6G9SeSwWo2IptWk80u21pNrs4/view",
            "pages": [
              1
            ],
            "note": "Data dan target mengikuti nomor ini pada naskah sumber."
          },
          {
            "label": "Copy of Chapter 3 Moran-TH v1.pdf",
            "url": "https://drive.google.com/file/d/1no7MayH0xkGZQKMD5dJ1A5MCqDhGPT5v/view",
            "pages": [
              35,
              36
            ],
            "note": "Penurunan memakai hukum atau model pada halaman ini. Angka hasil merupakan hitungan pembahasan."
          },
          {
            "label": "CoolProp Air equation of state",
            "url": "https://coolprop.org/fluid_properties/fluids/Air.html",
            "note": "Evaluasi tambahan Z pada keadaan soal, bukan nilai dari tabel ujian."
          }
        ],
        "id": "termo-2025-up1-q2-s1"
      },
      {
        "title": "Hitung massa pada kedua keadaan",
        "content": "Dengan model ideal,\n\n$$m_1=\\frac{1000(1)}{0.287049(400)}=8.7093\\,\\mathrm{kg},\\qquad m_2=\\frac{5000(1)}{0.287049(450)}=38.7080\\,\\mathrm{kg}.$$\n\nMassa bertambah 29.9987 kg. Pembanding HEOS memberi 8.6923 kg dan 38.0967 kg. Kedua pasangan menyatakan model berbeda, bukan dua angka yang boleh dipertukarkan.",
        "formulaSources": [
          {
            "label": "MS2103 UP1 2025 · Q2",
            "url": "https://drive.google.com/file/d/1RNeR0Bp6G9SeSwWo2IptWk80u21pNrs4/view",
            "pages": [
              1
            ],
            "note": "Data dan target mengikuti nomor ini pada naskah sumber."
          },
          {
            "label": "Copy of Chapter 3 Moran-TH v1.pdf",
            "url": "https://drive.google.com/file/d/1no7MayH0xkGZQKMD5dJ1A5MCqDhGPT5v/view",
            "pages": [
              35,
              36
            ],
            "note": "Penurunan memakai hukum atau model pada halaman ini. Angka hasil merupakan hitungan pembahasan."
          }
        ],
        "id": "termo-2025-up1-q2-s2"
      },
      {
        "title": "Gunakan massa tetap selama pendinginan",
        "content": "Setelah katup menutup, $m_3=m_2$ dan $V_3=V_2$. Dalam model ideal, $p/T$ tetap:\n\n$$p_3=p_2\\frac{T_3}{T_2}=5000\\frac{300}{450}=3333.3\\,\\mathrm{kPa}.$$\n\nNeraca pengisian tidak diperlukan untuk massa awal dan akhir karena setiap keadaan sudah memiliki p, T, dan V.",
        "formulaSources": [
          {
            "label": "MS2103 UP1 2025 · Q2",
            "url": "https://drive.google.com/file/d/1RNeR0Bp6G9SeSwWo2IptWk80u21pNrs4/view",
            "pages": [
              1
            ],
            "note": "Data dan target mengikuti nomor ini pada naskah sumber."
          },
          {
            "label": "Copy of Chapter 3 Moran-TH v1.pdf",
            "url": "https://drive.google.com/file/d/1no7MayH0xkGZQKMD5dJ1A5MCqDhGPT5v/view",
            "pages": [
              36
            ],
            "note": "Penurunan memakai hukum atau model pada halaman ini. Angka hasil merupakan hitungan pembahasan."
          },
          {
            "label": "Chapter 4 Moran.pdf",
            "url": "https://drive.google.com/file/d/1lUetvfzmJmnzMD-3sQwc21wGFApTmXyR/view",
            "pages": [
              4
            ],
            "note": "Penurunan memakai hukum atau model pada halaman ini. Angka hasil merupakan hitungan pembahasan."
          }
        ],
        "rationale": {
          "whyThisMethod": "Katup tertutup mengubah masalah dari pengisian menjadi sistem bermassa tetap."
        },
        "id": "termo-2025-up1-q2-s3"
      },
      {
        "title": "Periksa ulang pendekatan pada 300 K",
        "content": "Pembanding HEOS mempertahankan massa 38.0967 kg dari keadaan 2. Pada 300 K, model itu memberi $p_3=3256.49\\,\\mathrm{kPa}$ dan $Z_3=0.99262$. Keadaan dingin sendiri dekat gas ideal. Namun, galat proses ideal penuh terhadap pembanding mencapai 2.36% karena galat massa keadaan 2 ikut terbawa.\n\nUntuk ketelitian proses 2%, gunakan model sifat secara konsisten. Untuk taksiran kuliah dengan toleransi sekitar 3%, jawaban ideal 3333 kPa dapat diterima dengan batas ini disebutkan.",
        "formulaSources": [
          {
            "label": "MS2103 UP1 2025 · Q2",
            "url": "https://drive.google.com/file/d/1RNeR0Bp6G9SeSwWo2IptWk80u21pNrs4/view",
            "pages": [
              1
            ],
            "note": "Data dan target mengikuti nomor ini pada naskah sumber."
          },
          {
            "label": "Copy of Chapter 3 Moran-TH v1.pdf",
            "url": "https://drive.google.com/file/d/1no7MayH0xkGZQKMD5dJ1A5MCqDhGPT5v/view",
            "pages": [
              35,
              36
            ],
            "note": "Penurunan memakai hukum atau model pada halaman ini. Angka hasil merupakan hitungan pembahasan."
          },
          {
            "label": "CoolProp Air equation of state",
            "url": "https://coolprop.org/fluid_properties/fluids/Air.html",
            "note": "Evaluasi P(D,T) dengan massa dari keadaan 2 pada model yang sama."
          }
        ],
        "id": "termo-2025-up1-q2-s4"
      }
    ],
    "finalAnswer": "Model ideal: $m_1=8.709\\,\\mathrm{kg}$, $m_2=38.708\\,\\mathrm{kg}$, $p_3=3333.3\\,\\mathrm{kPa}$. Pembanding HEOS: 8.692 kg, 38.097 kg, dan 3256.5 kPa.",
    "takeaway": "Dekatnya Z ke satu memberi ukuran galat, bukan izin untuk mencampur model.",
    "sourceNotes": [
      "Kutipan sumber memuat pembuka soal. Pernyataan di atas menata data dan seluruh subsoal agar mudah dibaca; gambar serta notasi asli tetap dapat diperiksa lewat berkas sumber."
    ],
    "sourceDetails": {
      "url": "https://drive.google.com/file/d/1RNeR0Bp6G9SeSwWo2IptWk80u21pNrs4/view",
      "file": "1RNeR0Bp6G9SeSwWo2IptWk80u21pNrs4.pdf",
      "pages": [
        1
      ],
      "original": "A 1 m³ rigid tank with air at 1 MPa and 400 K is connected to an air line as shown in the figure. The valve is opened and air flows into the tank until the pressure reaches 5 MPa, at which point the valve is closed and the temperature inside the tank is 450 K.",
      "originalLanguage": "en"
    },
    "simulation": {
      "id": "termo-2025-up1-q2-schematic",
      "type": "thermo-schematic",
      "params": [],
      "playback": false,
      "title": "Skema sistem",
      "caption": "Batas sistem dan arah aliran mengikuti analisis. Bentuk gambar tidak berskala.",
      "data": {
        "kind": "tank",
        "inlet": 1,
        "context": "Panah massa berlaku saat pengisian. Setelah katup menutup, laju masuk nol dan kalor keluar saat tangki mendingin. Panah Q pada gambar menunjukkan acuan positif masuk.",
        "contextEn": "The mass arrow applies during filling. After valve closure, inflow is zero and heat leaves during cooling. The Q arrow is the positive inward reference.",
        "labels": "{\"inside\": \"V=1\\\\,\\\\mathrm{m^3}\", \"heat\": \"Q\", \"in\": \"\\\\dot m_{in},\\\\;h_{in}\"}"
      }
    }
  },
  {
    "id": "termo-2025-up1-q3",
    "kind": "problem",
    "slug": "termo-2025-up1-q3",
    "title": "Periksa arah kerja siklus air",
    "source": "UP1 2025 · Soal 3",
    "exam": {
      "term": "UP1",
      "year": 2025,
      "number": 3
    },
    "analysisFormat": "thermal-fluid",
    "difficulty": "lanjut",
    "estimatedMinutes": 33,
    "tags": [
      "m03",
      "essay"
    ],
    "known": "Satu kilogram air menjalani dua proses volume tetap, satu tekanan tetap, dan satu isoterm. Sebagian keadaan berada dalam dua fase.",
    "statement": "Air 1 kg menjalani empat proses. Proses 1 ke 2 memanaskan air pada volume tetap dari 5 bar dan 160°C sampai 10 bar. Proses 2 ke 3 mendinginkan air pada tekanan tetap sampai uap jenuh. Proses 3 ke 4 mendinginkan air pada volume tetap sampai 160°C. Proses 4 ke 1 memuaikan air secara isoterm dengan $Q_{41}=815.8\\,\\mathrm{kJ}$. (a) Gambar T-v dan p-v. (b) Jelaskan hubungan p dan T dalam dua fase. (c) Tentukan siklus daya atau refrigerasi. (d) Hitung ukuran kinerja yang sesuai. Abaikan energi kinetik dan potensial.",
    "given": [
      "$m=1\\,\\mathrm{kg}$; $p_1=5\\,\\mathrm{bar}$; $T_1=T_4=160^\\circ C$; $p_2=p_3=10\\,\\mathrm{bar}$; $x_3=1$; $Q_{41}=815.8\\\\,\\\\mathrm{kJ}$."
    ],
    "asked": "(a) Dua diagram keadaan; (b) ketergantungan sifat; (c) arah kerja bersih; (d) COP dengan manfaat kalor yang dinyatakan.",
    "assumptions": [
      "Massa tetap; proses mengikuti tekanan sistem yang seragam sehingga integral kerja batas berlaku.",
      "Gunakan air nyata dari IF97. Isoterm air tidak sama dengan isoterm gas ideal.",
      "Naskah tidak menetapkan satu beban dingin atau dua reservoir tetap. Jadi, kita perlu menjelaskan manfaat kalor untuk COP."
    ],
    "steps": [
      {
        "title": "Tentukan daerah tiap keadaan",
        "content": "Pada 5 bar, suhu jenuh di bawah 160°C; keadaan 1 adalah uap panas lanjut. IF97 memberi $v_1=v_2=0.383660\\,\\mathrm{m^3/kg}$. Pada 10 bar dan volume itu, $T_2=562.781^\\circ C$. Keadaan 3 adalah uap jenuh: $T_3=179.886^\\circ C$, $v_3=v_4=0.194349\\,\\mathrm{m^3/kg}$.\n\nPada 160°C, volume keadaan 4 berada di antara $v_f$ dan $v_g$. Maka $p_4=p_{sat}=6.18139$ bar dan $x_4=0.63211$.",
        "formulaSources": [
          {
            "label": "MS2103 UP1 2025 · Q3",
            "url": "https://drive.google.com/file/d/1RNeR0Bp6G9SeSwWo2IptWk80u21pNrs4/view",
            "pages": [
              2
            ],
            "note": "Data dan target mengikuti nomor ini pada naskah sumber."
          },
          {
            "label": "Copy of Chapter 3 Moran-TH v1.pdf",
            "url": "https://drive.google.com/file/d/1no7MayH0xkGZQKMD5dJ1A5MCqDhGPT5v/view",
            "pages": [
              5,
              7,
              12
            ],
            "note": "Penurunan memakai hukum atau model pada halaman ini. Angka hasil merupakan hitungan pembahasan."
          },
          {
            "label": "CoolProp 8.1.0 · IAPWS-IF97",
            "url": "https://coolprop.org/fluid_properties/IF97.html",
            "note": "Data sifat tambahan dari IAPWS-IF97; bukan salinan tabel atau kunci jawaban dosen."
          }
        ],
        "id": "termo-2025-up1-q3-s1"
      },
      {
        "title": "Hubungkan diagram dengan sifat dua fase",
        "content": "Dalam kesetimbangan dua fase, $p=p_{sat}(T)$. Mengetahui p dan T belum menentukan x; kita perlu satu sifat lain, misalnya v.\n\nPada T-v, proses 1 ke 2 dan 3 ke 4 vertikal, sedangkan 4 ke 1 horizontal. Pada p-v, 2 ke 3 horizontal. Proses 4 ke 1 mula-mula berada pada plateau jenuh, lalu p turun saat air menjadi uap panas lanjut. Kurva pada gambar mengikuti sifat air; diagram memakai volume spesifik, bukan volume total.",
        "formulaSources": [
          {
            "label": "MS2103 UP1 2025 · Q3",
            "url": "https://drive.google.com/file/d/1RNeR0Bp6G9SeSwWo2IptWk80u21pNrs4/view",
            "pages": [
              2
            ],
            "note": "Data dan target mengikuti nomor ini pada naskah sumber."
          },
          {
            "label": "Copy of Chapter 3 Moran-TH v1.pdf",
            "url": "https://drive.google.com/file/d/1no7MayH0xkGZQKMD5dJ1A5MCqDhGPT5v/view",
            "pages": [
              5,
              7
            ],
            "note": "Penurunan memakai hukum atau model pada halaman ini. Angka hasil merupakan hitungan pembahasan."
          },
          {
            "label": "CoolProp 8.1.0 · IAPWS-IF97",
            "url": "https://coolprop.org/fluid_properties/IF97.html",
            "note": "Data sifat tambahan dari IAPWS-IF97; bukan salinan tabel atau kunci jawaban dosen."
          }
        ],
        "id": "termo-2025-up1-q3-s2"
      },
      {
        "title": "Hitung kalor tiap proses",
        "content": "Neraca sistem tertutup memberi $Q=\\Delta U+W$. Pada volume tetap, W nol. Pada tekanan tetap, $Q=\\Delta H$. Data IF97 dan kalor isoterm yang diberikan menghasilkan:\n\n| Proses | Hubungan | Q (kJ) |\n| --- | --- | ---: |\n| 1 ke 2 | $u_2-u_1$ | +656.969 |\n| 2 ke 3 | $h_3-h_2$ | −839.057 |\n| 3 ke 4 | $u_4-u_3$ | −711.366 |\n| 4 ke 1 | Diberikan soal | +815.800 |\n\nNilai u pada keadaan 1, 2, 3, 4 adalah 2575.548, 3232.517, 2582.771, dan 1871.405 kJ/kg. Seluruh selisih memakai datum yang sama.",
        "formulaSources": [
          {
            "label": "MS2103 UP1 2025 · Q3",
            "url": "https://drive.google.com/file/d/1RNeR0Bp6G9SeSwWo2IptWk80u21pNrs4/view",
            "pages": [
              2
            ],
            "note": "Data dan target mengikuti nomor ini pada naskah sumber."
          },
          {
            "label": "Copy of Chapter 2 Moran-TH v1.pdf",
            "url": "https://drive.google.com/file/d/1nEJkfX4wIVj2MOK4O9GNFtD9vAoGNgfF/view",
            "pages": [
              11,
              22
            ],
            "note": "Penurunan memakai hukum atau model pada halaman ini. Angka hasil merupakan hitungan pembahasan."
          },
          {
            "label": "Copy of Chapter 3 Moran-TH v1.pdf",
            "url": "https://drive.google.com/file/d/1no7MayH0xkGZQKMD5dJ1A5MCqDhGPT5v/view",
            "pages": [
              39
            ],
            "note": "Penurunan memakai hukum atau model pada halaman ini. Angka hasil merupakan hitungan pembahasan."
          },
          {
            "label": "CoolProp 8.1.0 · IAPWS-IF97",
            "url": "https://coolprop.org/fluid_properties/IF97.html",
            "note": "Data sifat tambahan dari IAPWS-IF97; bukan salinan tabel atau kunci jawaban dosen."
          }
        ],
        "id": "termo-2025-up1-q3-s3"
      },
      {
        "title": "Tentukan kerja bersih dan ukuran kinerja",
        "content": "Karena sistem kembali ke keadaan awal, $\\Delta U_{cycle}=0$, sehingga\n\n$$W_{net}=\\sum Q=-77.653\\,\\mathrm{kJ}.$$\n\nSiklus memerlukan kerja masuk. Jadi pilihan soal yang sesuai adalah siklus terbalik/refrigerasi, bukan siklus daya. Jika seluruh kalor masuk menjadi manfaat pendinginan,\n\n$$\\mathrm{COP}_{\\Sigma Q_{in}}=\\frac{656.969+815.800}{77.653}=18.9659.$$\n\nJika beban dingin hanya melepas kalor pada proses 4 ke 1, $\\mathrm{COP}_{41}=815.8/77.653=10.5057$. Naskah belum memilih beban tersebut, jadi sebutkan definisi saat melaporkan COP. Jangan melaporkan efisiensi termal negatif sebagai kinerja mesin daya.",
        "formulaSources": [
          {
            "label": "MS2103 UP1 2025 · Q3",
            "url": "https://drive.google.com/file/d/1RNeR0Bp6G9SeSwWo2IptWk80u21pNrs4/view",
            "pages": [
              2
            ],
            "note": "Data dan target mengikuti nomor ini pada naskah sumber."
          },
          {
            "label": "Copy of Chapter 2 Moran-TH v1.pdf",
            "url": "https://drive.google.com/file/d/1nEJkfX4wIVj2MOK4O9GNFtD9vAoGNgfF/view",
            "pages": [
              33
            ],
            "note": "Penurunan memakai hukum atau model pada halaman ini. Angka hasil merupakan hitungan pembahasan."
          },
          {
            "label": "CoolProp 8.1.0 · IAPWS-IF97",
            "url": "https://coolprop.org/fluid_properties/IF97.html",
            "note": "Data sifat tambahan dari IAPWS-IF97; bukan salinan tabel atau kunci jawaban dosen."
          }
        ],
        "rationale": {
          "whyThisMethod": "Tanda kerja menentukan jenis siklus; manfaat kalor menentukan pembilang COP."
        },
        "id": "termo-2025-up1-q3-s4"
      }
    ],
    "finalAnswer": "$W_{net}=-77.653\\,\\mathrm{kJ}$, jadi kerja masuk 77.653 kJ. COP seluruh kalor masuk ≈18.966; COP beban proses 4 ke 1 saja ≈10.506.",
    "takeaway": "Tuliskan batas manfaat kalor sebelum memberi angka COP pada siklus dengan beberapa proses pemasukan kalor.",
    "sourceNotes": [
      "Kutipan sumber memuat pembuka soal. Pernyataan di atas menata data dan seluruh subsoal agar mudah dibaca; gambar serta notasi asli tetap dapat diperiksa lewat berkas sumber."
    ],
    "sourceDetails": {
      "url": "https://drive.google.com/file/d/1RNeR0Bp6G9SeSwWo2IptWk80u21pNrs4/view",
      "file": "1RNeR0Bp6G9SeSwWo2IptWk80u21pNrs4.pdf",
      "pages": [
        2
      ],
      "original": "A closed system containing 1 kg of H₂O undergoes a cycle consisting of the following processes:",
      "originalLanguage": "en"
    },
    "simulation": {
      "id": "termo-2025-up1-q3-schematic",
      "type": "thermo-schematic",
      "params": [],
      "playback": false,
      "title": "Skema sistem",
      "caption": "Batas sistem dan arah aliran mengikuti analisis. Bentuk gambar tidak berskala.",
      "data": {
        "kind": "piston",
        "labels": "{\"inside\": \"\\\\mathrm{H_2O}:\\\\;m=1\\\\,\\\\mathrm{kg}\"}"
      }
    },
    "simulations": [
      {
        "id": "termo-2025-up1-q3-pv",
        "type": "thermo-state-plot",
        "title": "Siklus air pada p-v",
        "caption": "Kurva proses dihitung dari IF97 dan batas proses soal. Garis putus-putus menandai batas jenuh yang tampak dalam rentang gambar, bukan lintasan tambahan.",
        "params": [],
        "playback": false,
        "data": {
          "plot": "pv",
          "points": [
            0.38365951472265375,
            5.0,
            0.38365951472265375,
            10.0,
            0.19434888432739186,
            10.0,
            0.19434888432739186,
            6.181391967220544
          ],
          "stateLabels": "[\"1\", \"2\", \"3\", \"4\"]",
          "paths": "[{\"points\":[[0.38365951472265375,5.0],[0.38365951472265375,5.177565912440174],[0.38365951472265375,5.352648812348093],[0.38365951472265375,5.525882982827617],[0.38365951472265375,5.697643920279851],[0.38365951472265375,5.868202917620722],[0.38365951472265375,6.0377701917184705],[0.38365951472265375,6.206512358989658],[0.38365951472265375,6.37456268618743],[0.38365951472265375,6.542028380345256],[0.38365951472265375,6.708996131020459],[0.38365951472265375,6.875536408915742],[0.38365951472265375,7.041706821467915],[0.38365951472265375,7.207554740166271],[0.38365951472265375,7.3731193624702405],[0.38365951472265375,7.538433333831794],[0.38365951472265375,7.703524026907488],[0.38365951472265375,7.868414553144189],[0.38365951472265375,8.03312456501327],[0.38365951472265375,8.197670894116],[0.38365951472265375,8.362068060308879],[0.38365951472265375,8.52632867921873],[0.38365951472265375,8.69046378950422],[0.38365951472265375,8.854483116565893],[0.38365951472265375,9.018395285797043],[0.38365951472265375,9.182207995662877],[0.38365951472265375,9.345928158711127],[0.38365951472265375,9.509562016912414],[0.38365951472265375,9.673115236394963],[0.38365951472265375,9.83659298559224],[0.38365951472265375,10.0]],\"label\":\"1 \\u2192 2\"},{\"points\":[[0.3836595147226537,10.0],[0.37766475736803834,10.0],[0.371664087193935,10.0],[0.3656570428559222,10.0],[0.3596431160374706,10.0],[0.35362174492386195,10.0],[0.34759230645226435,10.0],[0.34155410704986533,10.0],[0.3355063714931082,10.0],[0.3294482294182905,10.0],[0.32337869887918425,10.0],[0.31729666617031066,10.0],[0.31120086090054294,10.0],[0.3050898249910907,10.0],[0.29896187385748896,10.0],[0.292815047479527,10.0],[0.28664704831410054,10.0],[0.28045516199102516,10.0],[0.2742361553485104,10.0],[0.26798614446762975,10.0],[0.26170042274405464,10.0],[0.2553732353821337,10.0],[0.24899748153750234,10.0],[0.2425643178670554,10.0],[0.23606262578901852,10.0],[0.22947828444270035,10.0],[0.22279314307002945,10.0],[0.21598342086375483,10.0],[0.20901652411251137,10.0],[0.20184154719231834,10.0],[0.19434888432739186,10.0]],\"label\":\"2 \\u2192 3\"},{\"points\":[[0.19434888432739186,9.99999999999997],[0.19434888432739186,9.84837707072328],[0.19434888432739186,9.698571534076054],[0.19434888432739186,9.550568050928646],[0.19434888432739186,9.404351346873137],[0.19434888432739186,9.259906212342807],[0.19434888432739186,9.117217502732158],[0.19434888432739186,8.976270138517494],[0.19434888432739186,8.837049105377698],[0.19434888432739186,8.699539454315548],[0.19434888432739186,8.563726301779122],[0.19434888432739186,8.429594829783571],[0.19434888432739186,8.29713028603304],[0.19434888432739186,8.166317984042626],[0.19434888432739186,8.037143303260452],[0.19434888432739186,7.909591689189743],[0.19434888432739186,7.783648653510794],[0.19434888432739186,7.659299774202934],[0.19434888432739186,7.536530695666197],[0.19434888432739186,7.41532712884281],[0.19434888432739186,7.295674851338539],[0.19434888432739186,7.177559707543491],[0.19434888432739186,7.0609676087526925],[0.19434888432739186,6.945884533286153],[0.19434888432739186,6.832296526608512],[0.19434888432739186,6.7201897014480485],[0.19434888432739186,6.60955023791519],[0.19434888432739186,6.500364383620319],[0.19434888432739186,6.392618453790838],[0.19434888432739186,6.286298831387621],[0.19434888432739186,6.181391967220544]],\"label\":\"3 \\u2192 4\"},{\"points\":[[0.19434888432739186,6.181391967220544],[0.2006592386739006,6.181391967220544],[0.20696959302040932,6.181391967220544],[0.21327994736691805,6.181391967220544],[0.21959030171342678,6.181391967220544],[0.2259006560599355,6.181391967220544],[0.23221101040644423,6.181391967220544],[0.23852136475295296,6.181391967220544],[0.2448317190994617,6.181391967220544],[0.25114207344597045,6.181391967220544],[0.2574524277924792,6.181391967220544],[0.2637627821389879,6.181391967220544],[0.27007313648549663,6.181391967220544],[0.27638349083200536,6.181391967220544],[0.2826938451785141,6.181391967220544],[0.2890041995250228,6.181391967220544],[0.29531455387153155,6.181391967220544],[0.3016249082180403,6.181391967220544],[0.307935262564549,6.160277194261069],[0.31424561691105773,6.043602270776003],[0.32055597125756646,5.9312209317249645],[0.3268663256040752,5.82290425525377],[0.3331766799505839,5.718438863714868],[0.33948703429709265,5.61762569030728],[0.3457973886436014,5.520278850562058],[0.3521077429901101,5.426224610523568],[0.35841809733661883,5.335300443698436],[0.36472845168312756,5.247354169217672],[0.3710388060296363,5.162243164117195],[0.377349160376145,5.0798336431430275],[0.38365951472265375,5.0]],\"label\":\"4 \\u2192 1\"},{\"points\":[[0.0010882980730348001,4.511220475440196],[0.001092456909358666,4.988233545311942],[0.0010967205483754473,5.50479599899398],[0.0011010916218881785,6.063218440994845],[0.0011055729626624515,6.665881780389194],[0.0011101676141508914,7.315236602573031],[0.00111487884133088,8.013802507764286],[0.001119710142742429,8.764167425834632],[0.0011246652638280735,9.568986917262853],[0.0011297482116939682,10.43098347022842],[0.001134963271431766,11.352945804125095]],\"dashed\":true},{\"points\":[[0.4129314855811818,4.511220475440196],[0.3756374732370627,4.988233545311942],[0.3423098907326494,5.50479599899398],[0.3124659526804745,6.063218440994845],[0.28568843393086407,6.665881780389194],[0.2616159059222548,7.315236602573031],[0.2399345472990945,8.013802507764286],[0.22037125678368452,8.764167425834632],[0.2026878462231337,9.568986917262853],[0.18667613199391833,10.43098347022842],[0.17215377550478156,11.352945804125095]],\"dashed\":true}]",
          "xLabel": "v\\;(\\mathrm{m^3/kg})",
          "yLabel": "p\\;(\\mathrm{bar})"
        }
      },
      {
        "id": "termo-2025-up1-q3-tv",
        "type": "thermo-state-plot",
        "title": "Siklus air pada T-v",
        "caption": "Kurva proses dihitung dari IF97 dan batas proses soal. Garis putus-putus menandai batas jenuh yang tampak dalam rentang gambar, bukan lintasan tambahan.",
        "params": [],
        "playback": false,
        "data": {
          "plot": "tv",
          "points": [
            0.38365951472265375,
            160.0,
            0.38365951472265375,
            562.7810260257435,
            0.19434888432739186,
            179.88563239146663,
            0.19434888432739186,
            160.0
          ],
          "stateLabels": "[\"1\", \"2\", \"3\", \"4\"]",
          "paths": "[{\"points\":[[0.38365951472265375,160.0],[0.38365951472265375,173.4260342008581],[0.38365951472265375,186.85206840171622],[0.38365951472265375,200.27810260257434],[0.38365951472265375,213.70413680343245],[0.38365951472265375,227.13017100429056],[0.38365951472265375,240.55620520514867],[0.38365951472265375,253.98223940600678],[0.38365951472265375,267.4082736068649],[0.38365951472265375,280.834307807723],[0.38365951472265375,294.2603420085811],[0.38365951472265375,307.68637620943935],[0.38365951472265375,321.11241041029746],[0.38365951472265375,334.53844461115557],[0.38365951472265375,347.9644788120137],[0.38365951472265375,361.3905130128718],[0.38365951472265375,374.8165472137299],[0.38365951472265375,388.242581414588],[0.38365951472265375,401.66861561544613],[0.38365951472265375,415.09464981630424],[0.38365951472265375,428.52068401716235],[0.38365951472265375,441.94671821802046],[0.38365951472265375,455.3727524188786],[0.38365951472265375,468.7987866197367],[0.38365951472265375,482.2248208205948],[0.38365951472265375,495.6508550214529],[0.38365951472265375,509.076889222311],[0.38365951472265375,522.5029234231691],[0.38365951472265375,535.9289576240272],[0.38365951472265375,549.3549918248854],[0.38365951472265375,562.7810260257435]],\"label\":\"1 \\u2192 2\"},{\"points\":[[0.3836595147226537,562.7810260257435],[0.37766475736803834,550.0178462379342],[0.371664087193935,537.254666450125],[0.3656570428559222,524.4914866623158],[0.3596431160374706,511.72830687450653],[0.35362174492386195,498.9651270866973],[0.34759230645226435,486.20194729888806],[0.34155410704986533,473.43876751107894],[0.3355063714931082,460.6755877232696],[0.3294482294182905,447.91240793546046],[0.32337869887918425,435.14922814765123],[0.31729666617031066,422.386048359842],[0.31120086090054294,409.62286857203276],[0.3050898249910907,396.8596887842235],[0.29896187385748896,384.0965089964143],[0.292815047479527,371.33332920860505],[0.28664704831410054,358.5701494207958],[0.28045516199102516,345.8069696329866],[0.2742361553485104,333.04378984517734],[0.26798614446762975,320.2806100573681],[0.26170042274405464,307.5174302695589],[0.2553732353821337,294.75425048174964],[0.24899748153750234,281.9910706939405],[0.2425643178670554,269.22789090613117],[0.23606262578901852,256.46471111832204],[0.22947828444270035,243.7015313305127],[0.22279314307002945,230.93835154270351],[0.21598342086375483,218.17517175489434],[0.20901652411251137,205.4119919670851],[0.20184154719231834,192.64881217927586],[0.19434888432739186,179.88563239146663]],\"label\":\"2 \\u2192 3\"},{\"points\":[[0.19434888432739186,179.88563239146663],[0.19434888432739186,179.22277797841775],[0.19434888432739186,178.55992356536888],[0.19434888432739186,177.89706915231994],[0.19434888432739186,177.23421473927107],[0.19434888432739186,176.5713603262222],[0.19434888432739186,175.90850591317331],[0.19434888432739186,175.24565150012444],[0.19434888432739186,174.5827970870755],[0.19434888432739186,173.91994267402663],[0.19434888432739186,173.25708826097775],[0.19434888432739186,172.59423384792888],[0.19434888432739186,171.93137943488],[0.19434888432739186,171.26852502183107],[0.19434888432739186,170.6056706087822],[0.19434888432739186,169.94281619573331],[0.19434888432739186,169.27996178268444],[0.19434888432739186,168.61710736963556],[0.19434888432739186,167.95425295658663],[0.19434888432739186,167.29139854353775],[0.19434888432739186,166.62854413048888],[0.19434888432739186,165.96568971744],[0.19434888432739186,165.30283530439112],[0.19434888432739186,164.6399808913422],[0.19434888432739186,163.97712647829331],[0.19434888432739186,163.31427206524444],[0.19434888432739186,162.65141765219556],[0.19434888432739186,161.98856323914669],[0.19434888432739186,161.32570882609775],[0.19434888432739186,160.66285441304888],[0.19434888432739186,160.0]],\"label\":\"3 \\u2192 4\"},{\"points\":[[0.19434888432739186,160.0],[0.2006592386739006,160.0],[0.20696959302040932,160.0],[0.21327994736691805,160.0],[0.21959030171342678,160.0],[0.2259006560599355,160.0],[0.23221101040644423,160.0],[0.23852136475295296,160.0],[0.2448317190994617,160.0],[0.25114207344597045,160.0],[0.2574524277924792,160.0],[0.2637627821389879,160.0],[0.27007313648549663,160.0],[0.27638349083200536,160.0],[0.2826938451785141,160.0],[0.2890041995250228,160.0],[0.29531455387153155,160.0],[0.3016249082180403,160.0],[0.307935262564549,160.0],[0.31424561691105773,160.0],[0.32055597125756646,160.0],[0.3268663256040752,160.0],[0.3331766799505839,160.0],[0.33948703429709265,160.0],[0.3457973886436014,160.0],[0.3521077429901101,160.0],[0.35841809733661883,160.0],[0.36472845168312756,160.0],[0.3710388060296363,160.0],[0.377349160376145,160.0],[0.38365951472265375,160.0]],\"label\":\"4 \\u2192 1\"},{\"points\":[[0.0010882980730348001,148.0],[0.001092456909358666,151.7475],[0.0010967205483754473,155.495],[0.0011010916218881785,159.2425],[0.0011055729626624515,162.99],[0.0011101676141508914,166.7375],[0.00111487884133088,170.485],[0.001119710142742429,174.23250000000002],[0.0011246652638280735,177.98000000000002],[0.0011297482116939682,181.72750000000002],[0.001134963271431766,185.47500000000002],[0.001140315024165028,189.22250000000003],[0.0011458083670127948,192.97000000000003],[0.0011514485351975482,196.71749999999997],[0.001157241126566267,200.46500000000003],[0.0011631921288432618,204.21249999999998],[0.0011693079499932172,207.96000000000004],[0.001175595452144692,211.70749999999998],[0.0011820619896099518,215.45499999999998],[0.001188715451639367,219.2025],[0.0011955643106703626,222.95],[0.0012026176769760106,226.6975],[0.001209885360791137,230.445],[0.0012173779432000913,234.1925],[0.0012251068573174804,237.94],[0.0012330844815900512,241.6875],[0.0012413242474061802,245.43500000000006],[0.0012498407636318731,249.1825],[0.0012586499612137142,252.93000000000006],[0.0012677692616137302,256.6775],[0.0012772177735804915,260.42500000000007],[0.001287016523619291,264.1725],[0.0012971887264973296,267.91999999999996],[0.0013077601031893991,271.6675],[0.0013187592548119876,275.41499999999996],[0.0013302181022970198,279.1625],[0.001342172402870321,282.90999999999997],[0.0013546623560297519,286.6575],[0.0013677333141949566,290.4050000000001],[0.0013814366176503267,294.15250000000003],[0.0013958305819433536,297.9],[0.0014109816821663884,301.64750000000004],[0.001426966008305941,305.395],[0.00144387111754215,309.14250000000004],[0.0014617984943864815,312.89],[0.0014808669615003454,316.63750000000005],[0.0015012175765787405,320.385],[0.0015230208123561035,324.13250000000005],[0.001546487141793437,327.88],[0.0015718825037983532,331.62750000000005],[0.0015995504208291514,335.375],[0.0016299426151578104,339.12250000000006],[0.0016636595552028666,342.87],[0.001701501057010207,346.61749999999995],[0.0017445968227264683,350.365],[0.0017946539795321854,354.11250000000007],[0.0018543939923964306,357.86],[0.0019284942348708907,361.60749999999996],[0.002026356456842852,365.355],[0.0021725509374408815,369.1025000000001],[0.00249839289745156,372.85]],\"dashed\":true},{\"points\":[[0.4129314855811818,148.0],[0.3756374732370627,151.7475],[0.3423098907326494,155.495],[0.3124659526804745,159.2425],[0.28568843393086407,162.99],[0.2616159059222548,166.7375],[0.2399345472990945,170.485],[0.22037125678368452,174.23250000000002],[0.2026878462231337,177.98000000000002],[0.18667613199391833,181.72750000000002],[0.17215377550478156,185.47500000000002],[0.15896074994270934,189.22250000000003],[0.14695633187842375,192.97000000000003],[0.13601653385413093,196.71749999999997],[0.1260319083851224,200.46500000000003],[0.11690566553037114,204.21249999999998],[0.10855205581475645,207.96000000000004],[0.10089497821002072,211.70749999999998],[0.09386677941909383,215.45499999999998],[0.08740721611466082,219.2025],[0.08146255626463661,222.95],[0.0759847994025141,226.6975],[0.07093099880583083,230.445],[0.0662626711422375,234.1925],[0.061945281319987236,237.94],[0.057947792111427567,241.6875],[0.05424226966375142,245.43500000000006],[0.05080353731930941,249.1825],[0.04760887127760627,252.93000000000006],[0.04463773257497451,256.6775],[0.04187153066208908,260.42500000000007],[0.039293414545264894,264.1725],[0.03688808804161034,267.91999999999996],[0.03464164619323415,271.6675],[0.03254143030053123,275.41499999999996],[0.030575899374440794,279.1625],[0.028734516075366444,282.90999999999997],[0.02700764540412884,286.6575],[0.025386464541212694,290.4050000000001],[0.023862882301792395,294.15250000000003],[0.022429466699218387,297.9],[0.02107937911055045,301.64750000000004],[0.019806313544587142,305.395],[0.018604439562221443,309.14250000000004],[0.01746834752924013,312.89],[0.01639299512561474,316.63750000000005],[0.015373654411093658,320.385],[0.014405859247942857,324.13250000000005],[0.013485353468097976,327.88],[0.012608040763361127,331.62750000000005],[0.011769937749168149,335.375],[0.010967131833148258,339.12250000000006],[0.010195745182632004,342.87],[0.009451904918015007,346.61749999999995],[0.00873256416217401,350.365],[0.008030354140809218,354.11250000000007],[0.00733895253810889,357.86],[0.006647186906314706,361.60749999999996],[0.0059351309113802745,365.355],[0.005155889044727293,369.1025000000001],[0.004087581805569491,372.85]],\"dashed\":true}]",
          "xLabel": "v\\;(\\mathrm{m^3/kg})",
          "yLabel": "T\\;(^\\circ\\mathrm C)"
        }
      }
    ]
  },
  {
    "id": "termo-2025-up2-q1",
    "kind": "problem",
    "slug": "termo-2025-up2-q1",
    "title": "Saring keadaan keluar turbin dengan entropi",
    "source": "UP2 2025 · Soal 1",
    "exam": {
      "term": "UP2",
      "year": 2025,
      "number": 1
    },
    "analysisFormat": "thermal-fluid",
    "difficulty": "lanjut",
    "estimatedMinutes": 35,
    "tags": [
      "m05",
      "essay"
    ],
    "known": "Uap mengembang dalam turbin adiabatik. Dua keadaan keluar yang diajukan sama-sama memenuhi tekanan akhir, tetapi belum tentu memenuhi Hukum II.",
    "statement": "Air masuk turbin tunak pada 3 MPa dan 400°C, lalu keluar pada 1 bar. Abaikan kalor serta perubahan energi kinetik dan potensial. Nilai dua kasus keluar: (a) kualitas 90%; (b) uap jenuh. Untuk setiap kasus, gunakan neraca entropi untuk memutuskan mungkin atau tidak. Jika mungkin, hitung kerja spesifik dan efisiensi isentropik.",
    "given": [
      "$p_1=3\\,\\mathrm{MPa}$; $T_1=400^\\circ C$; $p_2=1\\,\\mathrm{bar}$; $x_{2a}=0.90$; $x_{2b}=1$."
    ],
    "asked": "Kelayakan tiap kasus dari entropi; kerja dan efisiensi hanya untuk kasus yang mungkin.",
    "assumptions": [
      "Turbin tunak, adiabatik, satu masuk dan satu keluar. Tidak ada perubahan energi kinetik atau potensial.",
      "Acuan isentropik memakai keadaan masuk dan tekanan keluar yang sama."
    ],
    "steps": [
      {
        "title": "Mulai dari neraca entropi",
        "content": "Neraca entropi umum adalah\n\n$$\\frac{dS_{cv}}{dt}=\\sum_j\\frac{\\dot Q_j}{T_j}+\\dot m s_1-\\dot m s_2+\\dot S_{gen}.$$\n\nKeadaan tunak dan adiabatik memberi $s_{gen}=s_2-s_1\\ge0$. Data IF97 pada keadaan masuk: $h_1=3231.571\\,\\mathrm{kJ/kg}$ dan $s_1=6.923259\\,\\mathrm{kJ/(kg\\,K)}$.",
        "formulaSources": [
          {
            "label": "MS2103 UP2 2025 · Q1",
            "url": "https://drive.google.com/file/d/1HYJDUc8aG11Sc_KQIx-zderxI4sNb6ci/view",
            "pages": [
              1
            ],
            "note": "Data dan target mengikuti nomor ini pada naskah sumber."
          },
          {
            "label": "Chapter 6 Moran.pdf",
            "url": "https://drive.google.com/file/d/1eQaTh9tSbRKvB0Ht2qaWBQgJo_qaMfKE/view",
            "pages": [
              28,
              29
            ],
            "note": "Penurunan memakai hukum atau model pada halaman ini. Angka hasil merupakan hitungan pembahasan."
          },
          {
            "label": "CoolProp 8.1.0 · IAPWS-IF97",
            "url": "https://coolprop.org/fluid_properties/IF97.html",
            "note": "Data sifat tambahan dari IAPWS-IF97; bukan salinan tabel atau kunci jawaban dosen."
          }
        ],
        "rationale": {
          "whyThisMethod": "Hukum II menolak keadaan yang memerlukan produksi entropi negatif."
        },
        "id": "termo-2025-up2-q1-s1"
      },
      {
        "title": "Uji kasus kualitas 90%",
        "content": "Pada 1 bar dan x=0.90, IF97 memberi $s_{2a}=6.753182\\,\\mathrm{kJ/(kg\\,K)}$. Maka\n\n$$s_{gen,a}=6.753182-6.923259=-0.170077\\,\\mathrm{kJ/(kg\\,K)}.$$\n\nKasus (a) tidak mungkin untuk model yang diberikan. Neraca energi saja akan menghasilkan kerja 782.373 kJ/kg, tetapi angka itu memerlukan efisiensi isentropik 108.82%. Jangan menerima angka kerja itu sebagai hasil turbin nyata.",
        "formulaSources": [
          {
            "label": "MS2103 UP2 2025 · Q1",
            "url": "https://drive.google.com/file/d/1HYJDUc8aG11Sc_KQIx-zderxI4sNb6ci/view",
            "pages": [
              1
            ],
            "note": "Data dan target mengikuti nomor ini pada naskah sumber."
          },
          {
            "label": "Copy of Chapter 3 Moran-TH v1.pdf",
            "url": "https://drive.google.com/file/d/1no7MayH0xkGZQKMD5dJ1A5MCqDhGPT5v/view",
            "pages": [
              5
            ],
            "note": "Penurunan memakai hukum atau model pada halaman ini. Angka hasil merupakan hitungan pembahasan."
          },
          {
            "label": "Chapter 6 Moran.pdf",
            "url": "https://drive.google.com/file/d/1eQaTh9tSbRKvB0Ht2qaWBQgJo_qaMfKE/view",
            "pages": [
              28,
              29,
              40
            ],
            "note": "Penurunan memakai hukum atau model pada halaman ini. Angka hasil merupakan hitungan pembahasan."
          },
          {
            "label": "CoolProp 8.1.0 · IAPWS-IF97",
            "url": "https://coolprop.org/fluid_properties/IF97.html",
            "note": "Data sifat tambahan dari IAPWS-IF97; bukan salinan tabel atau kunci jawaban dosen."
          }
        ],
        "id": "termo-2025-up2-q1-s2"
      },
      {
        "title": "Uji uap jenuh dan hitung kerjanya",
        "content": "Pada 1 bar dan x=1, $s_{2b}=7.358807\\,\\mathrm{kJ/(kg\\,K)}$. Produksi entropi spesifik $0.435547\\,\\mathrm{kJ/(kg\\,K)}$ positif, jadi kasus (b) mungkin.\n\nNeraca energi memberi $w_t=h_1-h_2$. Dengan $h_{2b}=2674.950\\,\\mathrm{kJ/kg}$,\n\n$$w_{t,b}=3231.571-2674.950=556.621\\,\\mathrm{kJ/kg}.$$",
        "formulaSources": [
          {
            "label": "MS2103 UP2 2025 · Q1",
            "url": "https://drive.google.com/file/d/1HYJDUc8aG11Sc_KQIx-zderxI4sNb6ci/view",
            "pages": [
              1
            ],
            "note": "Data dan target mengikuti nomor ini pada naskah sumber."
          },
          {
            "label": "Chapter 4 Moran.pdf",
            "url": "https://drive.google.com/file/d/1lUetvfzmJmnzMD-3sQwc21wGFApTmXyR/view",
            "pages": [
              13,
              18
            ],
            "note": "Penurunan memakai hukum atau model pada halaman ini. Angka hasil merupakan hitungan pembahasan."
          },
          {
            "label": "Chapter 6 Moran.pdf",
            "url": "https://drive.google.com/file/d/1eQaTh9tSbRKvB0Ht2qaWBQgJo_qaMfKE/view",
            "pages": [
              28,
              29
            ],
            "note": "Penurunan memakai hukum atau model pada halaman ini. Angka hasil merupakan hitungan pembahasan."
          },
          {
            "label": "CoolProp 8.1.0 · IAPWS-IF97",
            "url": "https://coolprop.org/fluid_properties/IF97.html",
            "note": "Data sifat tambahan dari IAPWS-IF97; bukan salinan tabel atau kunci jawaban dosen."
          }
        ],
        "id": "termo-2025-up2-q1-s3"
      },
      {
        "title": "Bandingkan dengan keadaan isentropik",
        "content": "Pada 1 bar dengan $s_{2s}=s_1$, IF97 memberi $h_{2s}=2512.605\\,\\mathrm{kJ/kg}$. Jadi,\n\n$$\\eta_t=\\frac{h_1-h_{2b}}{h_1-h_{2s}}=\\frac{556.621}{718.966}=0.77420.$$\n\nPada T-s, kasus (a) berada di kiri garis isentropik dan kasus (b) di kanan. Keduanya memiliki suhu jenuh yang sama, sekitar 99.606°C.",
        "formulaSources": [
          {
            "label": "MS2103 UP2 2025 · Q1",
            "url": "https://drive.google.com/file/d/1HYJDUc8aG11Sc_KQIx-zderxI4sNb6ci/view",
            "pages": [
              1
            ],
            "note": "Data dan target mengikuti nomor ini pada naskah sumber."
          },
          {
            "label": "Chapter 6 Moran.pdf",
            "url": "https://drive.google.com/file/d/1eQaTh9tSbRKvB0Ht2qaWBQgJo_qaMfKE/view",
            "pages": [
              40,
              41
            ],
            "note": "Penurunan memakai hukum atau model pada halaman ini. Angka hasil merupakan hitungan pembahasan."
          },
          {
            "label": "CoolProp 8.1.0 · IAPWS-IF97",
            "url": "https://coolprop.org/fluid_properties/IF97.html",
            "note": "Data sifat tambahan dari IAPWS-IF97; bukan salinan tabel atau kunci jawaban dosen."
          }
        ],
        "id": "termo-2025-up2-q1-s4"
      }
    ],
    "finalAnswer": "(a) Tidak mungkin karena $s_{gen}<0$. (b) Mungkin; $w_t=556.62\\,\\mathrm{kJ/kg}$ dan $\\eta_t=77.42\\%$.",
    "takeaway": "Cek kemungkinan proses sebelum melaporkan hasil kerja sebagai jawaban fisik.",
    "sourceNotes": [
      "Kutipan sumber memuat pembuka soal. Pernyataan di atas menata data dan seluruh subsoal agar mudah dibaca; gambar serta notasi asli tetap dapat diperiksa lewat berkas sumber."
    ],
    "sourceDetails": {
      "url": "https://drive.google.com/file/d/1HYJDUc8aG11Sc_KQIx-zderxI4sNb6ci/view",
      "file": "1HYJDUc8aG11Sc_KQIx-zderxI4sNb6ci.pdf",
      "pages": [
        1
      ],
      "original": "Water enters a steady-flow turbine at 3.0 MPa and 400°C. It expands to an exit pressure of 1 bar. Neglect kinetic and potential energy changes and stray heat transfer.",
      "originalLanguage": "en"
    },
    "simulation": {
      "id": "termo-2025-up2-q1-schematic",
      "type": "thermo-schematic",
      "params": [],
      "playback": false,
      "title": "Skema sistem",
      "caption": "Batas sistem dan arah aliran mengikuti analisis. Bentuk gambar tidak berskala.",
      "data": {
        "kind": "turbine",
        "labels": "{\"in\": \"1:\\\\;3\\\\,\\\\mathrm{MPa},\\\\;400^\\\\circ C\", \"out\": \"2:\\\\;1\\\\,\\\\mathrm{bar}\", \"work\": \"w_t\"}"
      }
    },
    "simulations": [
      {
        "id": "termo-2025-up2-q1-ts",
        "type": "thermo-state-plot",
        "title": "Dua calon keadaan keluar pada T-s",
        "caption": "Titik 2a berada di kiri 2s dan membutuhkan entropi berkurang dalam turbin adiabatik. Titik 2b berada di kanan dan memenuhi batas entropi. Garis vertikal hanya acuan isentropik.",
        "params": [],
        "playback": false,
        "data": {
          "plot": "ts",
          "points": [
            6.923259254971665,
            400,
            6.7531819943398785,
            99.60591861133776,
            7.358806641069354,
            99.60591861133776,
            6.923259254971665,
            99.60591861133776
          ],
          "stateLabels": "[\"1\", \"2a\", \"2b\", \"2s\"]",
          "paths": "[{\"points\":[[6.923259254971665,400],[6.923259254971665,99.60591861133776]],\"dashed\":true,\"label\":\"s = s\\u2081\"}]",
          "xLabel": "s\\;(\\mathrm{kJ/(kg\\,K)})",
          "yLabel": "T\\;(^\\circ\\mathrm C)"
        }
      }
    ]
  },
  {
    "id": "termo-2025-up2-q2",
    "kind": "problem",
    "slug": "termo-2025-up2-q2",
    "title": "Kerja dan eksergi kompresor dengan kalor jenis berubah",
    "source": "UP2 2025 · Soal 2",
    "exam": {
      "term": "UP2",
      "year": 2025,
      "number": 2
    },
    "analysisFormat": "thermal-fluid",
    "difficulty": "lanjut",
    "estimatedMinutes": 35,
    "tags": [
      "m06",
      "essay"
    ],
    "known": "Kompresor menaikkan tekanan, suhu, dan kecepatan udara. Kerja masuk harus memasok kenaikan entalpi serta energi kinetik.",
    "statement": "Udara masuk kompresor adiabatik tunak pada 320 K, 1.5 bar, dan 70 m/s. Udara keluar pada 550 K, 6 bar, dan 150 m/s. Gunakan gas ideal dengan kalor jenis berubah. Lingkungan 300 K dan 1 bar; abaikan energi potensial. (a) Gambar T-s. (b) Hitung kerja aktual. (c) Hitung kehancuran eksergi. (d) Hitung efisiensi eksergi. Naskah meminta “power/rate” tetapi memakai kJ/kg; tanpa laju massa, hasilnya spesifik.",
    "given": [
      "$T_1=320\\,K$; $p_1=150\\,kPa$; $V_1=70\\,m/s$; $T_2=550\\,K$; $p_2=600\\,kPa$; $V_2=150\\,m/s$; $T_0=300\\,K$; $p_0=100\\,kPa$.",
      "Data tambahan gas ideal: Δh=234.5348 kJ/kg; Δs=0.1535276 kJ/(kg·K), dihitung dengan kalor jenis bergantung suhu."
    ],
    "asked": "T-s dengan arah perubahan entropi; kerja dan kehancuran eksergi dalam kJ/kg; efisiensi eksergi.",
    "assumptions": [
      "Tunak dan adiabatik, satu masuk satu keluar. Soal meminta kalor jenis yang berubah terhadap suhu; pakai model itu pada entalpi dan entropi.",
      "Energi potensial diabaikan; energi kinetik tetap dihitung karena dua kecepatan diberikan.",
      "Efisiensi eksergi adalah kenaikan eksergi aliran dibagi kerja masuk."
    ],
    "steps": [
      {
        "title": "Hitung perubahan sifat dengan cp(T)",
        "content": "Untuk gas ideal dengan kalor jenis berubah,\n\n$$\\Delta h=\\int_{T_1}^{T_2}c_p(T)\\,dT,$$\n\n$$\\Delta s=\\int_{T_1}^{T_2}\\frac{c_p(T)}{T}\\,dT-R\\ln\\frac{p_2}{p_1}.$$\n\nData gas ideal tambahan memberi $\\Delta h=234.5348\\,\\mathrm{kJ/kg}$ dan $\\Delta s=0.1535276\\,\\mathrm{kJ/(kg\\,K)}$. Entropi naik, sehingga keadaan 2 terletak di kanan dan di atas keadaan 1 pada T-s. Dua keadaan ujung tidak menentukan seluruh lintasan internal kompresor.",
        "formulaSources": [
          {
            "label": "MS2103 UP2 2025 · Q2",
            "url": "https://drive.google.com/file/d/1HYJDUc8aG11Sc_KQIx-zderxI4sNb6ci/view",
            "pages": [
              1
            ],
            "note": "Data dan target mengikuti nomor ini pada naskah sumber."
          },
          {
            "label": "Copy of Chapter 3 Moran-TH v1.pdf",
            "url": "https://drive.google.com/file/d/1no7MayH0xkGZQKMD5dJ1A5MCqDhGPT5v/view",
            "pages": [
              39,
              41
            ],
            "note": "Penurunan memakai hukum atau model pada halaman ini. Angka hasil merupakan hitungan pembahasan."
          },
          {
            "label": "Chapter 6 Moran.pdf",
            "url": "https://drive.google.com/file/d/1eQaTh9tSbRKvB0Ht2qaWBQgJo_qaMfKE/view",
            "pages": [
              12,
              13
            ],
            "note": "Penurunan memakai hukum atau model pada halaman ini. Angka hasil merupakan hitungan pembahasan."
          },
          {
            "label": "CoolProp 8.1.0 · ideal-gas properties",
            "url": "https://coolprop.org/coolprop/IdealGas.html",
            "note": "Data tambahan h(T), u(T), dan s gas ideal. Gunakan selisih sifat dalam datum yang sama."
          }
        ],
        "id": "termo-2025-up2-q2-s1"
      },
      {
        "title": "Pertahankan kenaikan energi kinetik",
        "content": "Neraca energi tunak adiabatik memberi\n\n$$w_{in}=h_2-h_1+\\frac{V_2^2-V_1^2}{2000}.$$\n\nPenyebut 2000 menggabungkan faktor setengah dengan konversi J/kg ke kJ/kg. Maka $\\Delta ke=(150^2-70^2)/2000=8.800\\,\\mathrm{kJ/kg}$, sehingga $w_{in}=243.3348\\,\\mathrm{kJ/kg}$.",
        "formulaSources": [
          {
            "label": "MS2103 UP2 2025 · Q2",
            "url": "https://drive.google.com/file/d/1HYJDUc8aG11Sc_KQIx-zderxI4sNb6ci/view",
            "pages": [
              1
            ],
            "note": "Data dan target mengikuti nomor ini pada naskah sumber."
          },
          {
            "label": "Chapter 4 Moran.pdf",
            "url": "https://drive.google.com/file/d/1lUetvfzmJmnzMD-3sQwc21wGFApTmXyR/view",
            "pages": [
              13,
              20
            ],
            "note": "Penurunan memakai hukum atau model pada halaman ini. Angka hasil merupakan hitungan pembahasan."
          }
        ],
        "rationale": {
          "whyThisMethod": "Poros juga mempercepat aliran. Menghapus suku kecepatan akan merendahkan kerja masuk."
        },
        "id": "termo-2025-up2-q2-s2"
      },
      {
        "title": "Cari eksergi yang hancur",
        "content": "Neraca entropi adiabatik memberi $s_{gen}=s_2-s_1$. Eksergi yang hancur per kg adalah\n\n$$e_D=T_0s_{gen}=300(0.1535276)=46.0583\\,\\mathrm{kJ/kg}.$$\n\nAngka positif sesuai Hukum II. Tanpa $\\dot m$, kita tidak dapat mengubah hasil ini menjadi kW.",
        "formulaSources": [
          {
            "label": "MS2103 UP2 2025 · Q2",
            "url": "https://drive.google.com/file/d/1HYJDUc8aG11Sc_KQIx-zderxI4sNb6ci/view",
            "pages": [
              1
            ],
            "note": "Data dan target mengikuti nomor ini pada naskah sumber."
          },
          {
            "label": "Chapter 6 Moran.pdf",
            "url": "https://drive.google.com/file/d/1eQaTh9tSbRKvB0Ht2qaWBQgJo_qaMfKE/view",
            "pages": [
              28,
              29
            ],
            "note": "Penurunan memakai hukum atau model pada halaman ini. Angka hasil merupakan hitungan pembahasan."
          }
        ],
        "id": "termo-2025-up2-q2-s3"
      },
      {
        "title": "Bandingkan manfaat eksergi dengan kerja",
        "content": "Perubahan eksergi aliran mengikuti persamaan pada lembar soal:\n\n$$\\Delta e_f=\\Delta h-T_0\\Delta s+\\Delta ke=w_{in}-e_D=197.2765\\,\\mathrm{kJ/kg}.$$\n\nJadi,\n\n$$\\eta_{ex}=\\frac{\\Delta e_f}{w_{in}}=1-\\frac{46.0583}{243.3348}=0.81072.$$\n\nTekanan acuan p0 hilang saat dua eksergi aliran dikurangkan. Suhu acuan T0 tetap menentukan penalti entropi.",
        "formulaSources": [
          {
            "label": "MS2103 UP2 2025 · Q2",
            "url": "https://drive.google.com/file/d/1HYJDUc8aG11Sc_KQIx-zderxI4sNb6ci/view",
            "pages": [
              1
            ],
            "note": "Data dan target mengikuti nomor ini pada naskah sumber."
          },
          {
            "label": "Chapter 6 Moran.pdf",
            "url": "https://drive.google.com/file/d/1eQaTh9tSbRKvB0Ht2qaWBQgJo_qaMfKE/view",
            "pages": [
              28,
              29
            ],
            "note": "Penurunan memakai hukum atau model pada halaman ini. Angka hasil merupakan hitungan pembahasan."
          },
          {
            "label": "CoolProp 8.1.0 · ideal-gas properties",
            "url": "https://coolprop.org/coolprop/IdealGas.html",
            "note": "Data tambahan h(T), u(T), dan s gas ideal. Gunakan selisih sifat dalam datum yang sama."
          }
        ],
        "id": "termo-2025-up2-q2-s4"
      }
    ],
    "finalAnswer": "$w_{in}=243.33\\,\\mathrm{kJ/kg}$; $e_D=46.06\\,\\mathrm{kJ/kg}$; $\\eta_{ex}=81.07\\%$.",
    "takeaway": "Satuan kJ/kg menyatakan besaran per massa. Daya memerlukan satu faktor laju massa lagi.",
    "sourceNotes": [
      "Lampiran sifat gas ideal lengkap tidak ada pada folder. Perbedaan sifat memakai bagian gas ideal model Air pada CoolProp; model tidak memakai cp tetap.",
      "Kutipan sumber memuat pembuka soal. Pernyataan di atas menata data dan seluruh subsoal agar mudah dibaca; gambar serta notasi asli tetap dapat diperiksa lewat berkas sumber."
    ],
    "sourceDetails": {
      "url": "https://drive.google.com/file/d/1HYJDUc8aG11Sc_KQIx-zderxI4sNb6ci/view",
      "file": "1HYJDUc8aG11Sc_KQIx-zderxI4sNb6ci.pdf",
      "pages": [
        1
      ],
      "original": "Air enters an adiabatic compressor operating at steady state at T₁ = 320 K, p₁ = 1.5 bar, with a velocity of 70 m/s. At the exit, T₂ = 550 K, p₂ = 6 bar, and the velocity is 150 m/s.",
      "originalLanguage": "en"
    },
    "simulation": {
      "id": "termo-2025-up2-q2-schematic",
      "type": "thermo-schematic",
      "params": [],
      "playback": false,
      "title": "Skema sistem",
      "caption": "Batas sistem dan arah aliran mengikuti analisis. Bentuk gambar tidak berskala.",
      "data": {
        "kind": "compressor",
        "labels": "{\"in\": \"1:\\\\;320\\\\,\\\\mathrm K,\\\\;70\\\\,\\\\mathrm{m/s}\", \"out\": \"2:\\\\;550\\\\,\\\\mathrm K,\\\\;150\\\\,\\\\mathrm{m/s}\", \"work\": \"w_{in}\"}"
      }
    },
    "simulations": [
      {
        "id": "termo-2025-up2-q2-ts",
        "type": "thermo-state-plot",
        "title": "Perubahan keadaan kompresor pada T-s",
        "caption": "Sumbu entropi memakai s₁ sebagai nol. Hanya dua keadaan ujung yang diketahui; grafik tidak menganggap lintasan internal berupa garis lurus.",
        "params": [],
        "playback": false,
        "data": {
          "plot": "ts",
          "points": [
            0,
            320,
            0.15352764366089242,
            550
          ],
          "stateLabels": "[\"1\", \"2\"]",
          "paths": "[]",
          "xLabel": "s-s_1\\;(\\mathrm{kJ/(kg\\,K)})",
          "yLabel": "T\\;(\\mathrm K)"
        }
      }
    ]
  },
  {
    "id": "termo-2025-up2-q3",
    "kind": "problem",
    "slug": "termo-2025-up2-q3",
    "title": "Pompa kalor, pemanas listrik, dan AC",
    "source": "UP2 2025 · Soal 3",
    "exam": {
      "term": "UP2",
      "year": 2025,
      "number": 3
    },
    "analysisFormat": "thermal-fluid",
    "difficulty": "lanjut",
    "estimatedMinutes": 35,
    "tags": [
      "m05",
      "essay"
    ],
    "known": "Rumah menerima kalor dari pompa kalor. Listrik hanya memasok sebagian kalor itu; alat memindahkan sisanya dari udara luar.",
    "statement": "Pompa kalor menyediakan 30000 Btu/h untuk rumah pada 68°F ketika suhu luar 35°F. Daya masuk 5 hp. (a) Hitung daya minimum teoritis dan nilai apakah 5 hp cukup. (b) Hitung daya pemanas listrik yang setara dan jelaskan perbedaannya. (c) Saat suhu dalam dan luar dibalik pada musim panas, hitung COP aktual serta maksimum AC dan bandingkan dengan COP pemanasan.",
    "given": [
      "$\\dot Q_H=30000\\,\\mathrm{Btu/h}$; $\\dot W_{in}=5\\,\\mathrm{hp}$; $T_H=68^\\circ F=527.67^\\circ R$; $T_C=35^\\circ F=494.67^\\circ R$.",
      "Konversi: 1 hp=2544.43358 Btu/h=0.745699872 kW."
    ],
    "asked": "Daya minimum, kelayakan 5 hp, daya pemanas listrik, serta COP pemanasan dan pendinginan.",
    "assumptions": [
      "Operasi siklik tunak antara dua reservoir. Batas terbaik memakai siklus reversibel.",
      "Pemanas listrik mengubah seluruh daya masuk menjadi kalor ruang, tanpa rugi keluar.",
      "Untuk COP aktual AC, pertahankan siklus dengan QH dan W yang sama pada dua suhu reservoir yang sama. Perubahan beban atau kinerja alat lain memerlukan data baru."
    ],
    "steps": [
      {
        "title": "Hitung batas reversibel dengan suhu absolut",
        "content": "Pompa kalor reversibel memiliki\n\n$$\\mathrm{COP}_{HP,max}=\\frac{T_H}{T_H-T_C}=\\frac{527.67}{33}=15.99.$$\n\nDaya minimum adalah\n\n$$\\dot W_{min}=\\frac{30000}{15.99}=1876.17\\,\\mathrm{Btu/h}=0.73736\\,\\mathrm{hp}.$$\n\nDaya 5 hp melampaui minimum; operasi mungkin menurut batas termodinamika. Batas ini tidak menjamin setiap alat nyata mampu memenuhi beban tersebut.",
        "formulaSources": [
          {
            "label": "MS2103 UP2 2025 · Q3",
            "url": "https://drive.google.com/file/d/1HYJDUc8aG11Sc_KQIx-zderxI4sNb6ci/view",
            "pages": [
              1
            ],
            "note": "Data dan target mengikuti nomor ini pada naskah sumber."
          },
          {
            "label": "Chapter 5 Moran.pdf",
            "url": "https://drive.google.com/file/d/1OxaT7GGoaTS-H1VI1rowju5D28buJPAb/view",
            "pages": [
              24,
              26
            ],
            "note": "Penurunan memakai hukum atau model pada halaman ini. Angka hasil merupakan hitungan pembahasan."
          }
        ],
        "rationale": {
          "whyThisMethod": "Rasio suhu pada batas Carnot memerlukan skala absolut, bukan Fahrenheit langsung."
        },
        "id": "termo-2025-up2-q3-s1"
      },
      {
        "title": "Bandingkan pompa kalor dengan pemanas listrik",
        "content": "Daya 5 hp sama dengan 12722.168 Btu/h. COP pemanasan aktual:\n\n$$\\mathrm{COP}_{HP}=\\frac{30000}{12722.168}=2.35809.$$\n\nPemanas listrik tidak mengambil kalor dari luar. Untuk beban yang sama, $\\dot W_{el}=30000\\,\\mathrm{Btu/h}=8.79213\\,\\mathrm{kW}=11.7904\\,\\mathrm{hp}$. Pompa kalor memakai 3.72850 kW dan mengambil sisanya, 17277.832 Btu/h, dari luar.",
        "formulaSources": [
          {
            "label": "MS2103 UP2 2025 · Q3",
            "url": "https://drive.google.com/file/d/1HYJDUc8aG11Sc_KQIx-zderxI4sNb6ci/view",
            "pages": [
              1
            ],
            "note": "Data dan target mengikuti nomor ini pada naskah sumber."
          },
          {
            "label": "Copy of Chapter 2 Moran-TH v1.pdf",
            "url": "https://drive.google.com/file/d/1nEJkfX4wIVj2MOK4O9GNFtD9vAoGNgfF/view",
            "pages": [
              33
            ],
            "note": "Penurunan memakai hukum atau model pada halaman ini. Angka hasil merupakan hitungan pembahasan."
          },
          {
            "label": "Chapter 5 Moran.pdf",
            "url": "https://drive.google.com/file/d/1OxaT7GGoaTS-H1VI1rowju5D28buJPAb/view",
            "pages": [
              26
            ],
            "note": "Penurunan memakai hukum atau model pada halaman ini. Angka hasil merupakan hitungan pembahasan."
          }
        ],
        "id": "termo-2025-up2-q3-s2"
      },
      {
        "title": "Ubah manfaat dari pemanasan ke pendinginan",
        "content": "Untuk siklus yang sama, neraca energi $Q_H=Q_C+W$ memberi\n\n$$\\mathrm{COP}_R=\\frac{Q_C}{W}=\\frac{Q_H}{W}-1=1.35809.$$\n\nBatas AC reversibel adalah\n\n$$\\mathrm{COP}_{R,max}=\\frac{T_C}{T_H-T_C}=\\frac{494.67}{33}=14.99.$$\n\nCOP pendinginan satu lebih kecil daripada COP pemanasan untuk siklus yang sama. Beban pendinginan 30000 Btu/h pada musim panas akan menjadi kasus lain. Naskah belum memberi daya atau COP aktual untuk beban baru itu.",
        "formulaSources": [
          {
            "label": "MS2103 UP2 2025 · Q3",
            "url": "https://drive.google.com/file/d/1HYJDUc8aG11Sc_KQIx-zderxI4sNb6ci/view",
            "pages": [
              1
            ],
            "note": "Data dan target mengikuti nomor ini pada naskah sumber."
          },
          {
            "label": "Chapter 5 Moran.pdf",
            "url": "https://drive.google.com/file/d/1OxaT7GGoaTS-H1VI1rowju5D28buJPAb/view",
            "pages": [
              26
            ],
            "note": "Penurunan memakai hukum atau model pada halaman ini. Angka hasil merupakan hitungan pembahasan."
          },
          {
            "label": "Copy of Chapter 2 Moran-TH v1.pdf",
            "url": "https://drive.google.com/file/d/1nEJkfX4wIVj2MOK4O9GNFtD9vAoGNgfF/view",
            "pages": [
              33
            ],
            "note": "Penurunan memakai hukum atau model pada halaman ini. Angka hasil merupakan hitungan pembahasan."
          }
        ],
        "id": "termo-2025-up2-q3-s3"
      }
    ],
    "finalAnswer": "$\\dot W_{min}=0.7374\\,hp$; 5 hp memenuhi batas minimum. Pemanas listrik perlu 8.792 kW. $\\mathrm{COP}_{HP}=2.3581$, batas 15.99. Untuk siklus sama, $\\mathrm{COP}_R=1.3581$, batas 14.99.",
    "takeaway": "Perbandingan COP memerlukan siklus serta manfaat kalor yang jelas.",
    "sourceNotes": [
      "Kutipan sumber memuat pembuka soal. Pernyataan di atas menata data dan seluruh subsoal agar mudah dibaca; gambar serta notasi asli tetap dapat diperiksa lewat berkas sumber."
    ],
    "sourceDetails": {
      "url": "https://drive.google.com/file/d/1HYJDUc8aG11Sc_KQIx-zderxI4sNb6ci/view",
      "file": "1HYJDUc8aG11Sc_KQIx-zderxI4sNb6ci.pdf",
      "pages": [
        1
      ],
      "original": "In winter, a steady state heat pump is expected to provide 30000 Btu/h to maintain a dwelling at 68°F on a day when the outside temperature is 35°F. The input power required by the heat pump is 5 hp.",
      "originalLanguage": "en"
    },
    "simulation": {
      "id": "termo-2025-up2-q3-schematic",
      "type": "thermo-schematic",
      "params": [],
      "playback": false,
      "title": "Skema sistem",
      "caption": "Batas sistem dan arah aliran mengikuti analisis. Bentuk gambar tidak berskala.",
      "data": {
        "kind": "heat-pump",
        "labels": "{\"in\": \"T_H=527.67^\\\\circ R\", \"out\": \"T_C=494.67^\\\\circ R\", \"work\": \"\\\\dot W=5\\\\,\\\\mathrm{hp}\"}"
      }
    }
  }
];

const english = {
  "termo-2023-up1-q1": {
    "title": "Read pressure with an inclined manometer",
    "source": "UP1 2023 · Question 1",
    "known": "Stationary oil fills a U-tube. A pressure difference holds the two surfaces at different heights. Tilting one branch extends the reading length.",
    "statement": "A U-tube manometer contains oil of density 800 kg/m³ and shows a 30 cm height difference. Find the gauge pressure. If the right branch is inclined 30° to the horizontal, find the column length L and explain the benefit.",
    "given": [
      "$\\rho=800\\,\\mathrm{kg/m^3}$; $h=0.30\\,\\mathrm m$; $\\theta=30^\\circ$ from the paper.",
      "Calculation constant: $g=9.81\\,\\mathrm{m/s^2}$."
    ],
    "asked": "(a) Gauge pressure; (b) length L; (c) why the reading becomes more sensitive.",
    "assumptions": [
      "The oil is stationary with constant density, so hydrostatic balance applies.",
      "Neglect gas-column pressure differences and capillary effects. Both drawings use the same vertical height difference."
    ],
    "steps": [
      {
        "title": "Relate pressure to vertical height",
        "content": "We start with $dp/dz=-\\rho g$. Two points in the oil at the same height have equal pressure. Integrating between the surfaces gives\n\n$$p_{\\mathrm{gauge}}=\\rho gh=(800)(9.81)(0.30)=2354.4\\,\\mathrm{Pa}.$$\n\nThe pressure is positive on the side pushing the oil surface lower.",
        "formulaSources": [
          {
            "label": "MS2120 UP1 2023 · Q1",
            "url": "https://drive.google.com/file/d/13knkhJscEi9HRqeSEnWmljDjuzpnc2yT/view",
            "pages": [
              1
            ],
            "note": "Data and targets follow this question in the source paper."
          },
          {
            "label": "Chapter 1 Moran.pdf",
            "url": "https://drive.google.com/file/d/1fXnqa6z9HR5eSglvrs7x7Tt3EexFc_g2/view",
            "pages": [
              14
            ],
            "note": "The derivation uses the law or model on these pages. Numerical results are calculations for this solution."
          }
        ],
        "rationale": {
          "whyThisMethod": "Vertical height determines the column weight per unit area."
        },
        "id": "termo-2023-up1-q1-s1"
      },
      {
        "title": "Convert height to reading length",
        "content": "The inclined branch forms a triangle with $h=L\\sin\\theta$. Thus\n\n$$L=\\frac{0.30}{\\sin30^\\circ}=0.60\\,\\mathrm m.$$\n\nThe distance along the tube is twice the vertical height. We are still measuring the same pressure.",
        "formulaSources": [
          {
            "label": "MS2120 UP1 2023 · Q1",
            "url": "https://drive.google.com/file/d/13knkhJscEi9HRqeSEnWmljDjuzpnc2yT/view",
            "pages": [
              1
            ],
            "note": "Data and targets follow this question in the source paper."
          },
          {
            "label": "Chapter 1 Moran.pdf",
            "url": "https://drive.google.com/file/d/1fXnqa6z9HR5eSglvrs7x7Tt3EexFc_g2/view",
            "pages": [
              14
            ],
            "note": "The derivation uses the law or model on these pages. Numerical results are calculations for this solution."
          }
        ],
        "checkpoint": {
          "prompt": "Which distance belongs in $\\rho gh$?",
          "options": [
            {
              "id": "a",
              "label": "The vertical height difference h",
              "feedback": "Yes. Gravity acts vertically."
            },
            {
              "id": "b",
              "label": "The inclined length L",
              "feedback": "Multiply L by the sine of the angle first.",
              "misconceptionTag": "model-choice"
            }
          ],
          "correctOptionId": "a"
        },
        "id": "termo-2023-up1-q1-s2"
      },
      {
        "title": "Explain the inclined scale",
        "content": "For the same pressure change, $\\Delta L=\\Delta p/(\\rho g\\sin\\theta)$. A smaller angle produces a longer, easier-to-read displacement. The inclined tube increases scale sensitivity; capillary effects and angle errors still need control.",
        "formulaSources": [
          {
            "label": "MS2120 UP1 2023 · Q1",
            "url": "https://drive.google.com/file/d/13knkhJscEi9HRqeSEnWmljDjuzpnc2yT/view",
            "pages": [
              1
            ],
            "note": "Data and targets follow this question in the source paper."
          },
          {
            "label": "Chapter 1 Moran.pdf",
            "url": "https://drive.google.com/file/d/1fXnqa6z9HR5eSglvrs7x7Tt3EexFc_g2/view",
            "pages": [
              14
            ],
            "note": "The derivation uses the law or model on these pages. Numerical results are calculations for this solution."
          }
        ],
        "id": "termo-2023-up1-q1-s3"
      }
    ],
    "finalAnswer": "$p_\\mathrm{gauge}=2.354\\,\\mathrm{kPa}$ and $L=0.600\\,\\mathrm m$. At 30°, the scale displacement is twice the vertical displacement.",
    "takeaway": "Use vertical height for pressure and inclined length for the scale reading.",
    "sourceNotes": [
      "The source excerpt contains the opening of the problem. The statement above organizes the data and all subparts for reading; the original figure and notation remain available in the source file."
    ],
    "simulation": {
      "id": "termo-2023-up1-q1-schematic",
      "title": "System schematic",
      "caption": "The boundary and flow directions follow the analysis. The drawing is not to scale."
    },
    "exam": {
      "term": "UP1"
    },
    "tags": [
      "m01",
      "essay"
    ]
  },
  "termo-2023-up1-q2": {
    "title": "Separate gas work from piston work",
    "source": "UP1 2023 · Question 2",
    "known": "Slow heating raises a frictionless piston. We choose two system boundaries: the gas, then the piston. Gas pressure balances atmospheric pressure and piston weight.",
    "statement": "Gas expands at 2 bar from 3.53 ft³ to 4.23 ft³. Its internal energy increases by 0.25 kJ. Atmospheric pressure is 1 bar. The piston moves smoothly as heat enters through the base. Find gas work and heat, then net piston work and potential-energy change.",
    "given": [
      "$V_1=3.53\\,\\mathrm{ft^3}$; $V_2=4.23\\,\\mathrm{ft^3}$; $p_g=200\\,\\mathrm{kPa}$; $p_a=100\\,\\mathrm{kPa}$.",
      "$\\Delta U_g=0.25\\,\\mathrm{kJ}$; conversion $1\\,\\mathrm{ft}=0.3048\\,\\mathrm m$."
    ],
    "asked": "(a) $W_g,Q_g$ in kJ. (b) Net work leaving the piston and $\\Delta PE_p$ in kJ.",
    "assumptions": [
      "Slow motion gives mechanical equilibrium and negligible kinetic-energy change.",
      "The gas is closed with negligible potential-energy change. The piston receives no heat and has no internal-energy change.",
      "Use Q positive inward and W positive outward for each chosen system."
    ],
    "steps": [
      {
        "title": "Calculate the volume change",
        "content": "We convert the volume before calculating work:\n\n$$\\Delta V=(4.23-3.53)(0.3048)^3=0.0198218\\,\\mathrm{m^3}.$$\n\nOne kPa·m³ equals one kJ.",
        "formulaSources": [
          {
            "label": "MS2120 UP1 2023 · Q2",
            "url": "https://drive.google.com/file/d/13knkhJscEi9HRqeSEnWmljDjuzpnc2yT/view",
            "pages": [
              1
            ],
            "note": "Data and targets follow this question in the source paper."
          },
          {
            "label": "Copy of Chapter 2 Moran-TH v1.pdf",
            "url": "https://drive.google.com/file/d/1nEJkfX4wIVj2MOK4O9GNFtD9vAoGNgfF/view",
            "pages": [
              11,
              12
            ],
            "note": "The derivation uses the law or model on these pages. Numerical results are calculations for this solution."
          }
        ],
        "id": "termo-2023-up1-q2-s1"
      },
      {
        "title": "Apply the gas energy balance",
        "content": "Gas pressure is constant, so\n\n$$W_g=\\int p_g\\,dV=p_g\\Delta V=3.9644\\,\\mathrm{kJ}.$$\n\nThe closed-system balance $\\Delta U_g=Q_g-W_g$ gives\n\n$$Q_g=0.25+3.9644=4.2144\\,\\mathrm{kJ}.$$\n\nIncoming heat supplies piston work and the gas internal-energy rise.",
        "formulaSources": [
          {
            "label": "MS2120 UP1 2023 · Q2",
            "url": "https://drive.google.com/file/d/13knkhJscEi9HRqeSEnWmljDjuzpnc2yT/view",
            "pages": [
              1
            ],
            "note": "Data and targets follow this question in the source paper."
          },
          {
            "label": "Copy of Chapter 2 Moran-TH v1.pdf",
            "url": "https://drive.google.com/file/d/1nEJkfX4wIVj2MOK4O9GNFtD9vAoGNgfF/view",
            "pages": [
              11,
              22,
              25
            ],
            "note": "The derivation uses the law or model on these pages. Numerical results are calculations for this solution."
          }
        ],
        "rationale": {
          "whyThisMethod": "The gas boundary receives heat through the base and transfers work through the piston."
        },
        "id": "termo-2023-up1-q2-s2"
      },
      {
        "title": "Move the boundary to the piston",
        "content": "Now choose **the piston alone** as the closed system, and apply our sign convention: work **leaving** the system is positive ($+$) and work **entering** the system is negative ($-$).\n\n1. On the bottom face, the gas pushes the piston upward, so the piston **receives** $p_g\\Delta V = 3.9644\\,\\mathrm{kJ}$ of work (entering the piston $\\implies -p_g\\Delta V$).\n2. On the top face, the piston pushes atmospheric air upward, so the piston **does** $p_a\\Delta V = 1.9822\\,\\mathrm{kJ}$ of work (leaving the piston $\\implies +p_a\\Delta V$).\n\nAdding both gives the net work **leaving** the piston:\n\n$$W_p = W_{\\text{piston}\\to\\text{atm}} + W_{\\text{gas}\\to\\text{piston}} = p_a\\Delta V - p_g\\Delta V = (p_a-p_g)\\Delta V = -1.9822\\,\\mathrm{kJ}.$$\n\nThe minus sign means the piston receives $1.9822\\,\\mathrm{kJ}$ of net work. With $Q_p=0$, $\\Delta U_p\\approx0$, and $\\Delta KE_p\\approx0$, the piston energy balance $\\Delta PE_p = Q_p - W_p$ gives $\\Delta PE_p = -(-1.9822) = +1.9822\\,\\mathrm{kJ}$.",
        "hint": "Track the work direction on the bottom and top faces separately: work entering the piston is negative, while work leaving the piston is positive.",
        "formulaSources": [
          {
            "label": "MS2120 UP1 2023 · Q2",
            "url": "https://drive.google.com/file/d/13knkhJscEi9HRqeSEnWmljDjuzpnc2yT/view",
            "pages": [
              1
            ],
            "note": "Data and targets follow this question in the source paper."
          },
          {
            "label": "Copy of Chapter 2 Moran-TH v1.pdf",
            "url": "https://drive.google.com/file/d/1nEJkfX4wIVj2MOK4O9GNFtD9vAoGNgfF/view",
            "pages": [
              26,
              27
            ],
            "note": "The derivation uses the law or model on these pages. Numerical results are calculations for this solution."
          }
        ],
        "rationale": {
          "whyThisMethod": "The piston exchanges pressure work on two opposite faces. Separating incoming work ($-p_g\\Delta V$) from outgoing work ($+p_a\\Delta V$) makes the minus sign in $W_p$ immediately clear.",
          "whyNotAlternative": "Taking gas plus piston as one combined system eliminates the interface work $p_g\\Delta V$, but does not directly answer the subpart asking for net work on the piston alone.",
          "commonPitfall": "The 3.9644 kJ gas work is not the net piston work because part of it pushes back the atmosphere."
        },
        "id": "termo-2023-up1-q2-s3"
      },
      {
        "title": "Check forces and signs",
        "content": "Force balance gives $(p_g-p_a)A=mg$. Multiply by the piston rise $\\Delta z=\\Delta V/A$:\n\n$$mg\\Delta z=(p_g-p_a)\\Delta V=1.9822\\,\\mathrm{kJ}.$$\n\nThe positive result agrees with an upward piston motion.",
        "formulaSources": [
          {
            "label": "MS2120 UP1 2023 · Q2",
            "url": "https://drive.google.com/file/d/13knkhJscEi9HRqeSEnWmljDjuzpnc2yT/view",
            "pages": [
              1
            ],
            "note": "Data and targets follow this question in the source paper."
          },
          {
            "label": "Copy of Chapter 2 Moran-TH v1.pdf",
            "url": "https://drive.google.com/file/d/1nEJkfX4wIVj2MOK4O9GNFtD9vAoGNgfF/view",
            "pages": [
              26,
              27
            ],
            "note": "The derivation uses the law or model on these pages. Numerical results are calculations for this solution."
          }
        ],
        "id": "termo-2023-up1-q2-s4"
      }
    ],
    "finalAnswer": "Gas: $W_g=3.964\\,\\mathrm{kJ}$ outward; $Q_g=4.214\\,\\mathrm{kJ}$ inward. Piston: $W_{p,\\mathrm{out}}=-1.982\\,\\mathrm{kJ}$, or 1.982 kJ net work inward; $\\Delta PE_p=+1.982\\,\\mathrm{kJ}$.",
    "takeaway": "Choose the system boundary before assigning work signs.",
    "sourceNotes": [
      "The source excerpt contains the opening of the problem. The statement above organizes the data and all subparts for reading; the original figure and notation remain available in the source file."
    ],
    "simulation": {
      "id": "termo-2023-up1-q2-schematic",
      "title": "System schematic",
      "caption": "The boundary and flow directions follow the analysis. The drawing is not to scale."
    },
    "exam": {
      "term": "UP1"
    },
    "tags": [
      "m02",
      "essay"
    ]
  },
  "termo-2023-up1-q3": {
    "title": "Convert a new temperature scale",
    "source": "UP1 2023 · Question 3",
    "known": "Two reference points connect scale S to Celsius. We use a linear relationship between the freezing and boiling points of water.",
    "statement": "On scale S, water freezes at 40°S and boils at 123°S. Convert 89°S to °C, °F, K, and °R.",
    "given": [
      "$40^\\circ S\\leftrightarrow0^\\circ C$; $123^\\circ S\\leftrightarrow100^\\circ C$; reading $89^\\circ S$."
    ],
    "asked": "Four temperature values for the same state.",
    "assumptions": [
      "The new scale is linear. Both water reference points use the same reference pressure. The task converts scales without an energy-transfer system."
    ],
    "steps": [
      {
        "title": "Match the fraction of the temperature interval",
        "content": "The 89°S reading lies 49°S above freezing. The freezing-to-boiling span is 83°S. The same fraction applies on Celsius:\n\n$$\\frac{T_C}{100}=\\frac{89-40}{123-40},\\qquad T_C=59.036^\\circ\\mathrm C.$$",
        "formulaSources": [
          {
            "label": "MS2120 UP1 2023 · Q3",
            "url": "https://drive.google.com/file/d/13knkhJscEi9HRqeSEnWmljDjuzpnc2yT/view",
            "pages": [
              1
            ],
            "note": "Data and targets follow this question in the source paper."
          },
          {
            "label": "Chapter 1 Moran.pdf",
            "url": "https://drive.google.com/file/d/1fXnqa6z9HR5eSglvrs7x7Tt3EexFc_g2/view",
            "pages": [
              18,
              19
            ],
            "note": "The derivation uses the law or model on these pages. Numerical results are calculations for this solution."
          }
        ],
        "rationale": {
          "whyThisMethod": "Two points determine the slope and offset of the linear conversion."
        },
        "id": "termo-2023-up1-q3-s1"
      },
      {
        "title": "Convert to the other scales",
        "content": "Now we use the standard scale relations:\n\n$$T_F=\\tfrac95T_C+32=138.265^\\circ\\mathrm F,$$\n\n$$T_K=T_C+273.15=332.186\\,\\mathrm K,$$\n\n$$T_R=\\tfrac95T_K=597.935^\\circ\\mathrm R.$$\n\nCheck the two reference points: the first formula returns 0°C and 100°C.",
        "formulaSources": [
          {
            "label": "MS2120 UP1 2023 · Q3",
            "url": "https://drive.google.com/file/d/13knkhJscEi9HRqeSEnWmljDjuzpnc2yT/view",
            "pages": [
              1
            ],
            "note": "Data and targets follow this question in the source paper."
          },
          {
            "label": "Chapter 1 Moran.pdf",
            "url": "https://drive.google.com/file/d/1fXnqa6z9HR5eSglvrs7x7Tt3EexFc_g2/view",
            "pages": [
              18,
              19
            ],
            "note": "The derivation uses the law or model on these pages. Numerical results are calculations for this solution."
          }
        ],
        "rationale": {
          "whyThisMethod": "Kelvin and Rankine measure temperature from absolute zero.",
          "commonPitfall": "Absolute temperatures and temperature differences use different conversion rules."
        },
        "id": "termo-2023-up1-q3-s2"
      }
    ],
    "finalAnswer": "$89^\\circ S=59.04^\\circ C=138.27^\\circ F=332.19\\,K=597.94^\\circ R$.",
    "takeaway": "Subtract the scale offset before comparing intervals.",
    "sourceNotes": [
      "The source excerpt contains the opening of the problem. The statement above organizes the data and all subparts for reading; the original figure and notation remain available in the source file."
    ],
    "exam": {
      "term": "UP1"
    },
    "tags": [
      "m01",
      "essay"
    ]
  },
  "termo-2023-up1-q4": {
    "title": "Freezing time and refrigerator COP",
    "source": "UP1 2023 · Question 4",
    "known": "The refrigerator receives electrical power and removes heat from meat. It rejects their sum to the room.",
    "statement": "A refrigerator uses an average power of 0.15 kW and rejects heat at 0.60 kW. It must remove 5000 kJ from meat. Draw the energy flows, calculate the cooling time in hours, and find the COP.",
    "given": [
      "$\\dot W_{in}=0.15\\,\\mathrm{kW}$; $\\dot Q_H=0.60\\,\\mathrm{kW}$; $Q_L=5000\\,\\mathrm{kJ}$."
    ],
    "asked": "(a) Energy schematic; (b) time; (c) refrigeration COP.",
    "assumptions": [
      "The machine operates cyclically, so its stored-energy change per cycle is zero. Use average rates over the process.",
      "All cooling load comes from the meat; neglect heat leakage and other loads."
    ],
    "steps": [
      {
        "title": "Write the cycle energy balance",
        "content": "The schematic has $\\dot Q_L$ from the meat to the machine, inward $\\dot W_{in}$, and $\\dot Q_H$ to the room. With no average stored-energy change,\n\n$$0=\\dot Q_L+\\dot W_{in}-\\dot Q_H.$$\n\nThus $\\dot Q_L=0.60-0.15=0.45$ kW.",
        "formulaSources": [
          {
            "label": "MS2120 UP1 2023 · Q4",
            "url": "https://drive.google.com/file/d/13knkhJscEi9HRqeSEnWmljDjuzpnc2yT/view",
            "pages": [
              1
            ],
            "note": "Data and targets follow this question in the source paper."
          },
          {
            "label": "Copy of Chapter 2 Moran-TH v1.pdf",
            "url": "https://drive.google.com/file/d/1nEJkfX4wIVj2MOK4O9GNFtD9vAoGNgfF/view",
            "pages": [
              33
            ],
            "note": "The derivation uses the law or model on these pages. Numerical results are calculations for this solution."
          }
        ],
        "rationale": {
          "whyThisMethod": "Cooling capacity is the heat entering from the cold load."
        },
        "id": "termo-2023-up1-q4-s1"
      },
      {
        "title": "Find time from the load energy",
        "content": "We divide energy by its removal rate:\n\n$$t=\\frac{Q_L}{\\dot Q_L}=\\frac{5000\\,\\mathrm{kJ}}{0.45\\,\\mathrm{kJ/s}}=11111.1\\,\\mathrm s=3.086\\,\\mathrm h.$$\n\nUsing 0.60 kW would mix the meat cooling load with electrical energy.",
        "formulaSources": [
          {
            "label": "MS2120 UP1 2023 · Q4",
            "url": "https://drive.google.com/file/d/13knkhJscEi9HRqeSEnWmljDjuzpnc2yT/view",
            "pages": [
              1
            ],
            "note": "Data and targets follow this question in the source paper."
          },
          {
            "label": "Copy of Chapter 2 Moran-TH v1.pdf",
            "url": "https://drive.google.com/file/d/1nEJkfX4wIVj2MOK4O9GNFtD9vAoGNgfF/view",
            "pages": [
              33
            ],
            "note": "The derivation uses the law or model on these pages. Numerical results are calculations for this solution."
          }
        ],
        "id": "termo-2023-up1-q4-s2"
      },
      {
        "title": "Compare cooling benefit with work input",
        "content": "For a refrigerator, the benefit is heat removed from the cold region:\n\n$$\\mathrm{COP}_R=\\frac{\\dot Q_L}{\\dot W_{in}}=\\frac{0.45}{0.15}=3.00.$$\n\nCOP is dimensionless. It can exceed one because the work transfers heat.",
        "formulaSources": [
          {
            "label": "MS2120 UP1 2023 · Q4",
            "url": "https://drive.google.com/file/d/13knkhJscEi9HRqeSEnWmljDjuzpnc2yT/view",
            "pages": [
              1
            ],
            "note": "Data and targets follow this question in the source paper."
          },
          {
            "label": "Copy of Chapter 2 Moran-TH v1.pdf",
            "url": "https://drive.google.com/file/d/1nEJkfX4wIVj2MOK4O9GNFtD9vAoGNgfF/view",
            "pages": [
              33
            ],
            "note": "The derivation uses the law or model on these pages. Numerical results are calculations for this solution."
          }
        ],
        "id": "termo-2023-up1-q4-s3"
      }
    ],
    "finalAnswer": "$\\dot Q_L=0.450\\,\\mathrm{kW}$; $t=3.086\\,\\mathrm h$; $\\mathrm{COP}_R=3.00$.",
    "takeaway": "Separate the cold-load heat, rejected heat, and electrical work.",
    "sourceNotes": [
      "The source excerpt contains the opening of the problem. The statement above organizes the data and all subparts for reading; the original figure and notation remain available in the source file."
    ],
    "simulation": {
      "id": "termo-2023-up1-q4-schematic",
      "title": "System schematic",
      "caption": "The boundary and flow directions follow the analysis. The drawing is not to scale."
    },
    "exam": {
      "term": "UP1"
    },
    "tags": [
      "m02",
      "essay"
    ]
  },
  "termo-2024-up1-q1": {
    "title": "Distinguish three stored-energy forms",
    "source": "UP1 2024 · Question 1",
    "known": "A body can store energy in its overall motion, position, and internal state. The question asks us to separate these three contributions.",
    "statement": "In classical thermodynamics, a substance’s energy includes internal energy U, kinetic energy KE, and potential energy PE. Explain how U differs conceptually from KE and PE.",
    "given": [
      "Concept question; no numerical data or particular flow system are specified."
    ],
    "asked": "The physical meanings of U, KE, and PE, including the observer’s reference frame.",
    "assumptions": [
      "Consider a macroscopic body and separate center-of-mass motion from microscopic motion within it."
    ],
    "steps": [
      {
        "title": "Separate whole-body motion and position",
        "content": "Macroscopic kinetic energy follows center-of-mass speed: $KE=mV^2/2$. Near Earth’s surface, gravitational potential energy follows elevation: $PE=mgz$. Both need a motion or elevation reference. Lifting a vessel increases PE even if its contents stay at the same temperature.",
        "formulaSources": [
          {
            "label": "MS2103 UP1 2024 · Q1",
            "url": "https://drive.google.com/file/d/1118-cIxqeR5F6SPucrQKvLjecnieQBFg/view",
            "pages": [
              1
            ],
            "note": "Data and targets follow this question in the source paper."
          },
          {
            "label": "Copy of Chapter 2 Moran-TH v1.pdf",
            "url": "https://drive.google.com/file/d/1nEJkfX4wIVj2MOK4O9GNFtD9vAoGNgfF/view",
            "pages": [
              3,
              4,
              5
            ],
            "note": "The derivation uses the law or model on these pages. Numerical results are calculations for this solution."
          }
        ],
        "id": "termo-2024-up1-q1-s1"
      },
      {
        "title": "Explain energy within the substance",
        "content": "Internal energy U includes microscopic motion and interactions between particles. Random translation, rotation, vibration, and bonding can contribute. U remains when the center of mass is at rest. Heating can raise U without moving the vessel.\n\nWe write $E=U+KE+PE$ without counting center-of-mass motion twice. For real substances, U can depend on more than temperature; $u=u(T)$ is an ideal-gas result.",
        "formulaSources": [
          {
            "label": "MS2103 UP1 2024 · Q1",
            "url": "https://drive.google.com/file/d/1118-cIxqeR5F6SPucrQKvLjecnieQBFg/view",
            "pages": [
              1
            ],
            "note": "Data and targets follow this question in the source paper."
          },
          {
            "label": "Copy of Chapter 2 Moran-TH v1.pdf",
            "url": "https://drive.google.com/file/d/1nEJkfX4wIVj2MOK4O9GNFtD9vAoGNgfF/view",
            "pages": [
              15
            ],
            "note": "The derivation uses the law or model on these pages. Numerical results are calculations for this solution."
          },
          {
            "label": "Copy of Chapter 3 Moran-TH v1.pdf",
            "url": "https://drive.google.com/file/d/1no7MayH0xkGZQKMD5dJ1A5MCqDhGPT5v/view",
            "pages": [
              39
            ],
            "note": "The derivation uses the law or model on these pages. Numerical results are calculations for this solution."
          }
        ],
        "rationale": {
          "whyThisMethod": "This separation keeps the energy balance consistent when the motion reference changes."
        },
        "id": "termo-2024-up1-q1-s2"
      }
    ],
    "finalAnswer": "U describes microscopic energy within the substance. KE describes whole-body motion, and PE describes position in a force field.",
    "takeaway": "Constant temperature does not imply constant total energy when the body moves or rises.",
    "sourceNotes": [
      "The source excerpt contains the opening of the problem. The statement above organizes the data and all subparts for reading; the original figure and notation remain available in the source file."
    ],
    "exam": {
      "term": "UP1"
    },
    "tags": [
      "m02",
      "essay"
    ]
  },
  "termo-2024-up1-q2": {
    "title": "Find the energy change during gas compression",
    "source": "UP1 2024 · Question 2",
    "known": "A piston compresses gas that remains inside a cylinder. Work input adds energy, while heat loss removes it.",
    "statement": "A piston compresses gas. Draw the system and classify it as a closed system or control volume. Work input is 50 kJ and the gas loses 10 kJ of heat. Find the internal-energy change and whether it increases or decreases.",
    "given": [
      "$W_{in}=50\\,\\mathrm{kJ}$; $Q_{out}=10\\,\\mathrm{kJ}$."
    ],
    "asked": "(a) Schematic; (b) system type; (c) $\\Delta U$ in kJ.",
    "assumptions": [
      "No mass crosses the piston or cylinder walls. A closed system may still have a moving boundary.",
      "Neglect the gas kinetic- and potential-energy changes."
    ],
    "steps": [
      {
        "title": "Choose the gas as a closed system",
        "content": "We draw the boundary along the wall, base, and piston face. The work arrow points inward during compression, and the heat arrow points outward. No gas leaves, so the system is **closed**.",
        "formulaSources": [
          {
            "label": "MS2103 UP1 2024 · Q2",
            "url": "https://drive.google.com/file/d/1118-cIxqeR5F6SPucrQKvLjecnieQBFg/view",
            "pages": [
              1
            ],
            "note": "Data and targets follow this question in the source paper."
          },
          {
            "label": "Chapter 1 Moran.pdf",
            "url": "https://drive.google.com/file/d/1fXnqa6z9HR5eSglvrs7x7Tt3EexFc_g2/view",
            "pages": [
              5,
              6
            ],
            "note": "The derivation uses the law or model on these pages. Numerical results are calculations for this solution."
          }
        ],
        "id": "termo-2024-up1-q2-s1"
      },
      {
        "title": "Use one sign convention",
        "content": "Take Q positive inward and W positive outward. The data become $Q=-10$ kJ and $W=-50$ kJ. The energy balance\n\n$$\\Delta U+\\Delta KE+\\Delta PE=Q-W$$\n\nreduces to $\\Delta U=Q-W$.",
        "formulaSources": [
          {
            "label": "MS2103 UP1 2024 · Q2",
            "url": "https://drive.google.com/file/d/1118-cIxqeR5F6SPucrQKvLjecnieQBFg/view",
            "pages": [
              1
            ],
            "note": "Data and targets follow this question in the source paper."
          },
          {
            "label": "Copy of Chapter 2 Moran-TH v1.pdf",
            "url": "https://drive.google.com/file/d/1nEJkfX4wIVj2MOK4O9GNFtD9vAoGNgfF/view",
            "pages": [
              22
            ],
            "note": "The derivation uses the law or model on these pages. Numerical results are calculations for this solution."
          }
        ],
        "rationale": {
          "whyThisMethod": "One sign convention prevents work input from being counted as energy loss."
        },
        "id": "termo-2024-up1-q2-s2"
      },
      {
        "title": "Calculate the internal-energy increase",
        "content": "Substitution gives\n\n$$\\Delta U=(-10)-(-50)=+40\\,\\mathrm{kJ}.$$\n\nThe gas receives 50 kJ as work and loses 10 kJ as heat. The remaining 40 kJ increases internal energy.",
        "formulaSources": [
          {
            "label": "MS2103 UP1 2024 · Q2",
            "url": "https://drive.google.com/file/d/1118-cIxqeR5F6SPucrQKvLjecnieQBFg/view",
            "pages": [
              1
            ],
            "note": "Data and targets follow this question in the source paper."
          },
          {
            "label": "Copy of Chapter 2 Moran-TH v1.pdf",
            "url": "https://drive.google.com/file/d/1nEJkfX4wIVj2MOK4O9GNFtD9vAoGNgfF/view",
            "pages": [
              22,
              25
            ],
            "note": "The derivation uses the law or model on these pages. Numerical results are calculations for this solution."
          }
        ],
        "id": "termo-2024-up1-q2-s3"
      }
    ],
    "finalAnswer": "The gas is a closed system; $\\Delta U=+40\\,\\mathrm{kJ}$, so internal energy increases.",
    "takeaway": "A moving boundary does not make a system open; mass crossing determines that choice.",
    "sourceNotes": [
      "The source excerpt contains the opening of the problem. The statement above organizes the data and all subparts for reading; the original figure and notation remain available in the source file."
    ],
    "simulation": {
      "id": "termo-2024-up1-q2-schematic",
      "title": "System schematic",
      "caption": "The boundary and flow directions follow the analysis. The drawing is not to scale."
    },
    "exam": {
      "term": "UP1"
    },
    "tags": [
      "m02",
      "essay"
    ]
  },
  "termo-2024-up1-q3": {
    "title": "From phase heights to vapor mass quality",
    "source": "UP1 2024 · Question 3",
    "known": "A rigid cylinder contains saturated liquid water and vapor. The figure gives the phase heights. We must convert volume to mass before finding quality.",
    "statement": "A liquid-vapor water mixture at 150°C occupies a closed cylinder with uniform cross-sectional area. The figure’s scale marks the base at 0, the liquid-vapor boundary at 20, and the top at 50. Find mixture quality as a percentage.",
    "given": [
      "$T=150^\\circ C$; liquid height 20 scale units; vapor height $50-20=30$ units. The length unit cancels in the ratio."
    ],
    "asked": "$x=m_g/(m_f+m_g)$ as a mass percentage.",
    "assumptions": [
      "The phases are in equilibrium at 150°C and share a uniform cross-sectional area. Neglect interface thickness."
    ],
    "steps": [
      {
        "title": "Read phase volumes from the figure",
        "content": "For cross-sectional area A, liquid volume is $V_f=20A$ and vapor volume is $V_g=30A$ in common scale units. The vapor occupies $30/50=60\\%$ of the volume. **Quality**, however, uses vapor mass rather than vapor volume.",
        "formulaSources": [
          {
            "label": "MS2103 UP1 2024 · Q3",
            "url": "https://drive.google.com/file/d/1118-cIxqeR5F6SPucrQKvLjecnieQBFg/view",
            "pages": [
              1
            ],
            "note": "Data and targets follow this question in the source paper."
          },
          {
            "label": "Copy of Chapter 3 Moran-TH v1.pdf",
            "url": "https://drive.google.com/file/d/1no7MayH0xkGZQKMD5dJ1A5MCqDhGPT5v/view",
            "pages": [
              5
            ],
            "note": "The derivation uses the law or model on these pages. Numerical results are calculations for this solution."
          }
        ],
        "id": "termo-2024-up1-q3-s1"
      },
      {
        "title": "Convert each phase volume to mass",
        "content": "Supplementary IF97 data at 150°C give\n\n$$v_f=0.00109050,\\qquad v_g=0.392502\\quad\\mathrm{m^3/kg}.$$\n\nThe phase masses are $m_f=V_f/v_f$ and $m_g=V_g/v_g$. Therefore,\n\n$$x=\\frac{30A/v_g}{20A/v_f+30A/v_g}=0.0041502.$$\n\nArea A and the height unit cancel.",
        "formulaSources": [
          {
            "label": "MS2103 UP1 2024 · Q3",
            "url": "https://drive.google.com/file/d/1118-cIxqeR5F6SPucrQKvLjecnieQBFg/view",
            "pages": [
              1
            ],
            "note": "Data and targets follow this question in the source paper."
          },
          {
            "label": "Copy of Chapter 3 Moran-TH v1.pdf",
            "url": "https://drive.google.com/file/d/1no7MayH0xkGZQKMD5dJ1A5MCqDhGPT5v/view",
            "pages": [
              5,
              7
            ],
            "note": "The derivation uses the law or model on these pages. Numerical results are calculations for this solution."
          },
          {
            "label": "CoolProp 8.1.0 · IAPWS-IF97",
            "url": "https://coolprop.org/fluid_properties/IF97.html",
            "note": "Supplementary IAPWS-IF97 property data, not a copy of the course tables or an official answer key."
          }
        ],
        "rationale": {
          "whyThisMethod": "Vapor is much less dense than liquid, so a large volume can carry little mass."
        },
        "id": "termo-2024-up1-q3-s2"
      },
      {
        "title": "Check what the percentage means",
        "content": "Multiply the mass fraction by 100: $x=0.4150\\%$. The small value makes sense because $v_g/v_f\\approx360$. Vapor occupies 60% of the volume but only about 0.415% of the total mass.",
        "formulaSources": [
          {
            "label": "MS2103 UP1 2024 · Q3",
            "url": "https://drive.google.com/file/d/1118-cIxqeR5F6SPucrQKvLjecnieQBFg/view",
            "pages": [
              1
            ],
            "note": "Data and targets follow this question in the source paper."
          },
          {
            "label": "Copy of Chapter 3 Moran-TH v1.pdf",
            "url": "https://drive.google.com/file/d/1no7MayH0xkGZQKMD5dJ1A5MCqDhGPT5v/view",
            "pages": [
              5
            ],
            "note": "The derivation uses the law or model on these pages. Numerical results are calculations for this solution."
          },
          {
            "label": "CoolProp 8.1.0 · IAPWS-IF97",
            "url": "https://coolprop.org/fluid_properties/IF97.html",
            "note": "Supplementary IAPWS-IF97 property data, not a copy of the course tables or an official answer key."
          }
        ],
        "checkpoint": {
          "prompt": "Does 60% directly give the quality?",
          "options": [
            {
              "id": "a",
              "label": "No; we need each phase mass",
              "feedback": "Correct. Mass requires each phase’s specific volume."
            },
            {
              "id": "b",
              "label": "Yes; vapor height is quality",
              "feedback": "Height gives volume fraction for a uniform cross-section.",
              "misconceptionTag": "model-choice"
            }
          ],
          "correctOptionId": "a"
        },
        "id": "termo-2024-up1-q3-s3"
      }
    ],
    "finalAnswer": "$x\\approx0.004150=0.4150\\%$ vapor by mass.",
    "takeaway": "Quality, volume fraction, and height ratio are different quantities.",
    "sourceNotes": [
      "The source excerpt contains the opening of the problem. The statement above organizes the data and all subparts for reading; the original figure and notation remain available in the source file."
    ],
    "simulation": {
      "id": "termo-2024-up1-q3-schematic",
      "title": "System schematic",
      "caption": "The boundary and flow directions follow the analysis. The drawing is not to scale."
    },
    "exam": {
      "term": "UP1"
    },
    "tags": [
      "m03",
      "essay"
    ]
  },
  "termo-2024-up1-q4": {
    "title": "A CO₂ cycle with polytropic expansion",
    "source": "UP1 2024 · Question 4",
    "known": "Two kilograms of CO₂ follow three processes and return to their initial state. The enclosed p-v area determines net cycle work.",
    "statement": "CO₂ initially occupies state 1 at 1 bar and 300 K, with a mass of 2 kg. Process 1 to 2 is constant-volume heating to 4 bar. Process 2 to 3 expands with constant $pv^{1.28}$. Process 3 to 1 is constant-pressure compression. Use an ideal gas and neglect kinetic and potential energy. Draw the p-v cycle and find thermal efficiency.",
    "given": [
      "$m=2\\,\\mathrm{kg}$; $p_1=p_3=100\\,\\mathrm{kPa}$; $p_2=400\\,\\mathrm{kPa}$; $T_1=300\\,\\mathrm K$; $n=1.28$.",
      "CO₂ gas constant: $R=0.188924\\,\\mathrm{kJ/(kg\\,K)}$ from the supplementary property model."
    ],
    "asked": "(a) A p-v diagram with process directions; (b) $\\eta_{th}$.",
    "assumptions": [
      "Ideal gas with temperature-dependent specific heats. The wide temperature range makes a single 300 K cp unsuitable without qualification.",
      "Quasi-static processes allow $W=\\int p\\,dV$; Q is positive inward and W outward."
    ],
    "steps": [
      {
        "title": "Determine the three states",
        "content": "At constant volume, $T_2/T_1=p_2/p_1$, so $T_2=1200$ K. For the polytropic process,\n\n$$\\frac{v_3}{v_2}=\\left(\\frac{p_2}{p_3}\\right)^{1/n}=4^{1/1.28}=2.95365.$$\n\nSince $p_3=p_1$ and $v_2=v_1$, $T_3=300(2.95365)=886.096$ K. With $v_1=RT_1/p_1$, we obtain $v_1=v_2=0.566772$ and $v_3=1.674048$ m³/kg.",
        "formulaSources": [
          {
            "label": "MS2103 UP1 2024 · Q4",
            "url": "https://drive.google.com/file/d/1118-cIxqeR5F6SPucrQKvLjecnieQBFg/view",
            "pages": [
              2
            ],
            "note": "Data and targets follow this question in the source paper."
          },
          {
            "label": "Copy of Chapter 3 Moran-TH v1.pdf",
            "url": "https://drive.google.com/file/d/1no7MayH0xkGZQKMD5dJ1A5MCqDhGPT5v/view",
            "pages": [
              36,
              45
            ],
            "note": "The derivation uses the law or model on these pages. Numerical results are calculations for this solution."
          }
        ],
        "id": "termo-2024-up1-q4-s1"
      },
      {
        "title": "Calculate each process work",
        "content": "The 1-to-2 line is vertical on p-v, so $W_{12}=0$. Integrating $pV^n=C$ gives\n\n$$W_{23}=\\frac{mR(T_3-T_2)}{1-n}=423.601\\,\\mathrm{kJ}.$$\n\nAt constant pressure,\n\n$$W_{31}=mR(T_1-T_3)=-221.455\\,\\mathrm{kJ}.$$\n\nNet work $W_{net}=202.145$ kJ is positive, matching the clockwise cycle.",
        "formulaSources": [
          {
            "label": "MS2103 UP1 2024 · Q4",
            "url": "https://drive.google.com/file/d/1118-cIxqeR5F6SPucrQKvLjecnieQBFg/view",
            "pages": [
              2
            ],
            "note": "Data and targets follow this question in the source paper."
          },
          {
            "label": "Copy of Chapter 2 Moran-TH v1.pdf",
            "url": "https://drive.google.com/file/d/1nEJkfX4wIVj2MOK4O9GNFtD9vAoGNgfF/view",
            "pages": [
              11,
              12,
              13
            ],
            "note": "The derivation uses the law or model on these pages. Numerical results are calculations for this solution."
          }
        ],
        "rationale": {
          "whyThisMethod": "Work follows the p-v path, while the change in U depends only on the endpoints."
        },
        "id": "termo-2024-up1-q4-s2"
      },
      {
        "title": "Find heat from changes in u(T)",
        "content": "We use $Q_{ij}=m(u_j-u_i)+W_{ij}$. Supplementary ideal-gas data give the energy differences within one reference convention:\n\n| Process | $\\Delta U$ (kJ) | W (kJ) | Q (kJ) |\n| --- | ---: | ---: | ---: |\n| 1 to 2 | 1678.253 | 0 | 1678.253 |\n| 2 to 3 | −662.131 | 423.601 | −238.530 |\n| 3 to 1 | −1016.122 | −221.455 | −1237.577 |\n\nOnly process 1 to 2 receives heat. Do not count the magnitude of every Q as heat input.",
        "formulaSources": [
          {
            "label": "MS2103 UP1 2024 · Q4",
            "url": "https://drive.google.com/file/d/1118-cIxqeR5F6SPucrQKvLjecnieQBFg/view",
            "pages": [
              2
            ],
            "note": "Data and targets follow this question in the source paper."
          },
          {
            "label": "Copy of Chapter 2 Moran-TH v1.pdf",
            "url": "https://drive.google.com/file/d/1nEJkfX4wIVj2MOK4O9GNFtD9vAoGNgfF/view",
            "pages": [
              22
            ],
            "note": "The derivation uses the law or model on these pages. Numerical results are calculations for this solution."
          },
          {
            "label": "Copy of Chapter 3 Moran-TH v1.pdf",
            "url": "https://drive.google.com/file/d/1no7MayH0xkGZQKMD5dJ1A5MCqDhGPT5v/view",
            "pages": [
              39,
              41
            ],
            "note": "The derivation uses the law or model on these pages. Numerical results are calculations for this solution."
          },
          {
            "label": "CoolProp 8.1.0 · ideal-gas properties",
            "url": "https://coolprop.org/coolprop/IdealGas.html",
            "note": "Supplementary ideal-gas h(T), u(T), and s data. Take property differences within one reference convention."
          }
        ],
        "id": "termo-2024-up1-q4-s3"
      },
      {
        "title": "Calculate efficiency and close the balance",
        "content": "Thermal efficiency is\n\n$$\\eta_{th}=\\frac{W_{net}}{Q_{in}}=\\frac{202.145}{1678.253}=0.12045.$$\n\nThe sum of Q is 202.145 kJ, matching net work because $\\Delta U_{cycle}=0$. The result of about 12.0% uses temperature-dependent specific heats.",
        "formulaSources": [
          {
            "label": "MS2103 UP1 2024 · Q4",
            "url": "https://drive.google.com/file/d/1118-cIxqeR5F6SPucrQKvLjecnieQBFg/view",
            "pages": [
              2
            ],
            "note": "Data and targets follow this question in the source paper."
          },
          {
            "label": "Copy of Chapter 2 Moran-TH v1.pdf",
            "url": "https://drive.google.com/file/d/1nEJkfX4wIVj2MOK4O9GNFtD9vAoGNgfF/view",
            "pages": [
              33
            ],
            "note": "The derivation uses the law or model on these pages. Numerical results are calculations for this solution."
          },
          {
            "label": "CoolProp 8.1.0 · ideal-gas properties",
            "url": "https://coolprop.org/coolprop/IdealGas.html",
            "note": "Supplementary ideal-gas h(T), u(T), and s data. Take property differences within one reference convention."
          }
        ],
        "id": "termo-2024-up1-q4-s4"
      }
    ],
    "finalAnswer": "$W_{net}\\approx202.15\\,\\mathrm{kJ}$; $Q_{in}\\approx1678.25\\,\\mathrm{kJ}$; $\\eta_{th}\\approx12.04\\%$.",
    "takeaway": "Find each process Q sign before choosing the efficiency denominator.",
    "sourceNotes": [
      "Supplementary u(T) values use the ideal-gas part of the CO₂ property model. The folder does not contain the full A-23 table.",
      "The source excerpt contains the opening of the problem. The statement above organizes the data and all subparts for reading; the original figure and notation remain available in the source file."
    ],
    "simulation": {
      "id": "termo-2024-up1-q4-schematic",
      "title": "System schematic",
      "caption": "The boundary and flow directions follow the analysis. The drawing is not to scale."
    },
    "simulations": [
      {
        "id": "termo-2024-up1-q4-pv",
        "title": "CO₂-cycle p-v diagram",
        "caption": "Curves use the stated constant-volume, constant pressure-times-volume-to-the-power-1.28, and constant-pressure relations. Follow states 1 → 2 → 3 → 1."
      }
    ],
    "exam": {
      "term": "UP1"
    },
    "tags": [
      "m02",
      "essay"
    ]
  },
  "termo-2024-up1-q5": {
    "title": "Compressor heat in an R22 air conditioner",
    "source": "UP1 2024 · Question 5",
    "known": "Refrigerant flows through a compressor, condenser, valve, and evaporator. The compressor receives work but may reject heat to its surroundings.",
    "statement": "An R22 air conditioner absorbs 600 Btu/min in its evaporator. Compressor input is 200 Btu/min. State 1 is saturated vapor at 120 psi. State 2 is at 225 psi with h₂=130 Btu/lb. State 3 is saturated liquid at 225 psi. The valve leads to state 4 at 62°F. Find compressor heat transfer and COP.",
    "given": [
      "$\\dot Q_L=600$; $\\dot W_{in}=200\\,\\mathrm{Btu/min}$; $p_1=120$; $p_2=p_3=225\\,\\mathrm{psi}$.",
      "$h_2=130\\,\\mathrm{Btu/lb}$; state 1 saturated vapor; state 3 saturated liquid; $T_4=62^\\circ F$.",
      "Outdoor air is 90°F and room return air is 75°F. These temperatures are not needed for the two requested calculations."
    ],
    "asked": "(a) Compressor heat transfer, Btu/min, including direction. (b) Cooling COP.",
    "assumptions": [
      "All components are steady with negligible kinetic and potential changes.",
      "The adiabatic, work-free valve gives $h_4=h_3$. The compressor is not assumed adiabatic because its heat transfer is the unknown."
    ],
    "steps": [
      {
        "title": "Connect the valve and evaporator",
        "content": "Valve balance gives $h_4=h_3$. Evaporator balance gives\n\n$$\\dot Q_L=\\dot m(h_1-h_4)=\\dot m(h_1-h_3).$$\n\nSupplementary R22 data with the ASHRAE datum give $h_1\\approx109.965$ and $h_3\\approx41.009$ Btu/lb. These values come from the property model, not the lecturer’s table.",
        "formulaSources": [
          {
            "label": "MS2103 UP1 2024 · Q5",
            "url": "https://drive.google.com/file/d/1118-cIxqeR5F6SPucrQKvLjecnieQBFg/view",
            "pages": [
              2
            ],
            "note": "Data and targets follow this question in the source paper."
          },
          {
            "label": "Chapter 4 Moran.pdf",
            "url": "https://drive.google.com/file/d/1lUetvfzmJmnzMD-3sQwc21wGFApTmXyR/view",
            "pages": [
              13,
              30
            ],
            "note": "The derivation uses the law or model on these pages. Numerical results are calculations for this solution."
          },
          {
            "label": "Copy of Chapter 3 Moran-TH v1.pdf",
            "url": "https://drive.google.com/file/d/1no7MayH0xkGZQKMD5dJ1A5MCqDhGPT5v/view",
            "pages": [
              8
            ],
            "note": "The derivation uses the law or model on these pages. Numerical results are calculations for this solution."
          },
          {
            "label": "CoolProp 8.1.0 · property interface",
            "url": "https://coolprop.org/coolprop/HighLevelAPI.html",
            "note": "Supplementary equation-of-state properties. Refrigerant calculations use the ASHRAE datum: saturated-liquid h and s at −40°C are zero."
          }
        ],
        "id": "termo-2024-up1-q5-s1"
      },
      {
        "title": "Find refrigerant mass flow",
        "content": "We use evaporator load to find mass flow:\n\n$$\\dot m=\\frac{600}{109.965-41.009}=8.701\\,\\mathrm{lb/min}.$$\n\nAt 120 psi, saturation temperature is about 61.94°F. It agrees with the rounded 62°F value on the low-pressure side.",
        "formulaSources": [
          {
            "label": "MS2103 UP1 2024 · Q5",
            "url": "https://drive.google.com/file/d/1118-cIxqeR5F6SPucrQKvLjecnieQBFg/view",
            "pages": [
              2
            ],
            "note": "Data and targets follow this question in the source paper."
          },
          {
            "label": "Chapter 4 Moran.pdf",
            "url": "https://drive.google.com/file/d/1lUetvfzmJmnzMD-3sQwc21wGFApTmXyR/view",
            "pages": [
              13
            ],
            "note": "The derivation uses the law or model on these pages. Numerical results are calculations for this solution."
          },
          {
            "label": "CoolProp 8.1.0 · property interface",
            "url": "https://coolprop.org/coolprop/HighLevelAPI.html",
            "note": "Supplementary equation-of-state properties. Refrigerant calculations use the ASHRAE datum: saturated-liquid h and s at −40°C are zero."
          }
        ],
        "id": "termo-2024-up1-q5-s2"
      },
      {
        "title": "Retain heat in the compressor balance",
        "content": "With Q positive into the compressor,\n\n$$\\dot Q_c+\\dot W_{in}=\\dot m(h_2-h_1).$$\n\nThus\n\n$$\\dot Q_c=8.701(130-109.965)-200\\approx-25.7\\,\\mathrm{Btu/min}.$$\n\nThe negative sign means the compressor rejects about 26 Btu/min. For another property table, use the same equation with a consistent enthalpy reference.",
        "formulaSources": [
          {
            "label": "MS2103 UP1 2024 · Q5",
            "url": "https://drive.google.com/file/d/1118-cIxqeR5F6SPucrQKvLjecnieQBFg/view",
            "pages": [
              2
            ],
            "note": "Data and targets follow this question in the source paper."
          },
          {
            "label": "Chapter 4 Moran.pdf",
            "url": "https://drive.google.com/file/d/1lUetvfzmJmnzMD-3sQwc21wGFApTmXyR/view",
            "pages": [
              20,
              21
            ],
            "note": "The derivation uses the law or model on these pages. Numerical results are calculations for this solution."
          },
          {
            "label": "CoolProp 8.1.0 · property interface",
            "url": "https://coolprop.org/coolprop/HighLevelAPI.html",
            "note": "Supplementary equation-of-state properties. Refrigerant calculations use the ASHRAE datum: saturated-liquid h and s at −40°C are zero."
          }
        ],
        "rationale": {
          "whyThisMethod": "The difference between work input and enthalpy rise must leave as heat."
        },
        "id": "termo-2024-up1-q5-s3"
      },
      {
        "title": "Find COP from the supplied rates",
        "content": "Cooling COP does not require supplementary properties:\n\n$$\\mathrm{COP}_R=\\frac{\\dot Q_L}{\\dot W_{in}}=\\frac{600}{200}=3.00.$$\n\nWe use evaporator load as the benefit, not condenser heat.",
        "formulaSources": [
          {
            "label": "MS2103 UP1 2024 · Q5",
            "url": "https://drive.google.com/file/d/1118-cIxqeR5F6SPucrQKvLjecnieQBFg/view",
            "pages": [
              2
            ],
            "note": "Data and targets follow this question in the source paper."
          },
          {
            "label": "Copy of Chapter 2 Moran-TH v1.pdf",
            "url": "https://drive.google.com/file/d/1nEJkfX4wIVj2MOK4O9GNFtD9vAoGNgfF/view",
            "pages": [
              33
            ],
            "note": "The derivation uses the law or model on these pages. Numerical results are calculations for this solution."
          }
        ],
        "id": "termo-2024-up1-q5-s4"
      }
    ],
    "finalAnswer": "The compressor rejects about $26\\,\\mathrm{Btu/min}$ using supplementary property data. $\\mathrm{COP}_R=3.00$ follows directly from the supplied rates.",
    "takeaway": "Do not delete heat transfer from a device when heat transfer is the question’s target.",
    "sourceNotes": [
      "The paper supplies h₂; supplementary h₁ and h₃ use an R22 model with the ASHRAE datum. Heat transfer is rounded because classroom tables can differ slightly.",
      "The source excerpt contains the opening of the problem. The statement above organizes the data and all subparts for reading; the original figure and notation remain available in the source file."
    ],
    "simulation": {
      "id": "termo-2024-up1-q5-schematic",
      "title": "System schematic",
      "caption": "The boundary and flow directions follow the analysis. The drawing is not to scale."
    },
    "exam": {
      "term": "UP1"
    },
    "tags": [
      "m04",
      "essay"
    ]
  },
  "termo-2024-up2-q1": {
    "title": "Identify sources of irreversibility",
    "source": "UP2 2024 · Question 1",
    "known": "Real processes generate entropy. Locating the cause relative to the system boundary helps distinguish two types of irreversibility.",
    "statement": "Identify and describe two types of irreversibility in thermodynamic systems.",
    "given": [
      "Concept question with no numerical data or specified device."
    ],
    "asked": "Two types of irreversibility, each with an example and an entropy connection.",
    "assumptions": [
      "Choose the system boundary before classifying a cause as internal or external."
    ],
    "steps": [
      {
        "title": "Find causes within the system",
        "content": "**Internal irreversibility** occurs within the system boundary. Examples include flow friction, free expansion, mixing across unequal states, and electrical resistance. These processes generate entropy inside the system, $S_{gen,int}>0$. Insulation removes heat transfer but does not remove friction or mixing.",
        "formulaSources": [
          {
            "label": "MS2103 UP2 2024 · Q1",
            "url": "https://drive.google.com/file/d/1HbXykHoZKURS-OfZhEm6LehsyXgXyXx-/view",
            "pages": [
              1
            ],
            "note": "Data and targets follow this question in the source paper."
          },
          {
            "label": "Chapter 5 Moran.pdf",
            "url": "https://drive.google.com/file/d/1OxaT7GGoaTS-H1VI1rowju5D28buJPAb/view",
            "pages": [
              8,
              9,
              10,
              11
            ],
            "note": "The derivation uses the law or model on these pages. Numerical results are calculations for this solution."
          }
        ],
        "id": "termo-2024-up2-q1-s1"
      },
      {
        "title": "Find causes in the interaction with surroundings",
        "content": "**External irreversibility** occurs in interactions with the surroundings. For example, heat passes from a reservoir at $T_H$ to a colder surface at $T_C$. Their combination generates\n\n$$S_{gen}=Q\\left(\\frac1{T_C}-\\frac1{T_H}\\right)>0.$$\n\nAn internally reversible system can still exchange heat across a finite temperature difference. The overall process then remains irreversible.",
        "formulaSources": [
          {
            "label": "MS2103 UP2 2024 · Q1",
            "url": "https://drive.google.com/file/d/1HbXykHoZKURS-OfZhEm6LehsyXgXyXx-/view",
            "pages": [
              1
            ],
            "note": "Data and targets follow this question in the source paper."
          },
          {
            "label": "Chapter 5 Moran.pdf",
            "url": "https://drive.google.com/file/d/1OxaT7GGoaTS-H1VI1rowju5D28buJPAb/view",
            "pages": [
              10,
              11,
              12
            ],
            "note": "The derivation uses the law or model on these pages. Numerical results are calculations for this solution."
          },
          {
            "label": "Chapter 6 Moran.pdf",
            "url": "https://drive.google.com/file/d/1eQaTh9tSbRKvB0Ht2qaWBQgJo_qaMfKE/view",
            "pages": [
              17,
              18
            ],
            "note": "The derivation uses the law or model on these pages. Numerical results are calculations for this solution."
          }
        ],
        "rationale": {
          "whyThisMethod": "The boundary determines the classification, but total generated entropy does not disappear."
        },
        "id": "termo-2024-up2-q1-s2"
      }
    ],
    "finalAnswer": "Internal: causes within the system, such as friction. External: causes in interaction with the surroundings, such as heat transfer across a finite temperature difference.",
    "takeaway": "Adiabatic and reversible are different conditions.",
    "sourceNotes": [
      "The source excerpt contains the opening of the problem. The statement above organizes the data and all subparts for reading; the original figure and notation remain available in the source file."
    ],
    "exam": {
      "term": "UP2"
    },
    "tags": [
      "m05",
      "essay"
    ]
  },
  "termo-2024-up2-q2": {
    "title": "COP limits between two reservoirs",
    "source": "UP2 2024 · Question 2",
    "known": "A refrigerator removes heat from a cold reservoir and rejects heat to a hot reservoir. Temperatures determine a performance limit unless reversibility is also specified.",
    "statement": "A refrigerator operates between TH=300 K and TC=270 K and extracts 200 kJ from the cold reservoir. Find COP, work input, and heat rejected to the hot reservoir. The paper does not state that the refrigerator is reversible.",
    "given": [
      "$T_H=300\\,\\mathrm K$; $T_C=270\\,\\mathrm K$; $Q_C=200\\,\\mathrm{kJ}$."
    ],
    "asked": "(a) COP; (b) input W; (c) QH. Distinguish reversible bounds from actual values.",
    "assumptions": [
      "The machine operates cyclically between two reservoirs. A single numerical result requires an explicit reversible assumption."
    ],
    "steps": [
      {
        "title": "Combine the first and second laws",
        "content": "Energy gives $Q_H=Q_C+W_{in}$. The combined machine-and-reservoir entropy balance gives\n\n$$S_{gen}=\\frac{Q_H}{T_H}-\\frac{Q_C}{T_C}\\ge0.$$\n\nCombining them gives\n\n$$W_{in}\\ge Q_C\\left(\\frac{T_H}{T_C}-1\\right).$$",
        "formulaSources": [
          {
            "label": "MS2103 UP2 2024 · Q2",
            "url": "https://drive.google.com/file/d/1HbXykHoZKURS-OfZhEm6LehsyXgXyXx-/view",
            "pages": [
              1
            ],
            "note": "Data and targets follow this question in the source paper."
          },
          {
            "label": "Chapter 5 Moran.pdf",
            "url": "https://drive.google.com/file/d/1OxaT7GGoaTS-H1VI1rowju5D28buJPAb/view",
            "pages": [
              26
            ],
            "note": "The derivation uses the law or model on these pages. Numerical results are calculations for this solution."
          },
          {
            "label": "Chapter 6 Moran.pdf",
            "url": "https://drive.google.com/file/d/1eQaTh9tSbRKvB0Ht2qaWBQgJo_qaMfKE/view",
            "pages": [
              17,
              18
            ],
            "note": "The derivation uses the law or model on these pages. Numerical results are calculations for this solution."
          }
        ],
        "rationale": {
          "whyThisMethod": "Reservoir temperatures bound minimum work without specifying real-machine losses."
        },
        "id": "termo-2024-up2-q2-s1"
      },
      {
        "title": "Calculate the reversible values",
        "content": "Equality holds when $S_{gen}=0$. Therefore,\n\n$$\\mathrm{COP}_{R,max}=\\frac{T_C}{T_H-T_C}=9.00,$$\n\n$$W_{in,min}=\\frac{200}{9}=22.222\\,\\mathrm{kJ},$$\n\n$$Q_{H,rev}=200+22.222=222.222\\,\\mathrm{kJ}.$$",
        "formulaSources": [
          {
            "label": "MS2103 UP2 2024 · Q2",
            "url": "https://drive.google.com/file/d/1HbXykHoZKURS-OfZhEm6LehsyXgXyXx-/view",
            "pages": [
              1
            ],
            "note": "Data and targets follow this question in the source paper."
          },
          {
            "label": "Chapter 5 Moran.pdf",
            "url": "https://drive.google.com/file/d/1OxaT7GGoaTS-H1VI1rowju5D28buJPAb/view",
            "pages": [
              26
            ],
            "note": "The derivation uses the law or model on these pages. Numerical results are calculations for this solution."
          }
        ],
        "id": "termo-2024-up2-q2-s2"
      },
      {
        "title": "State what the data determine",
        "content": "Without reversibility, we can only establish $\\mathrm{COP}_R\\le9$, $W_{in}\\ge22.222$ kJ, and $Q_H\\ge222.222$ kJ. Actual values need another datum, such as work input or actual COP.",
        "formulaSources": [
          {
            "label": "MS2103 UP2 2024 · Q2",
            "url": "https://drive.google.com/file/d/1HbXykHoZKURS-OfZhEm6LehsyXgXyXx-/view",
            "pages": [
              1
            ],
            "note": "Data and targets follow this question in the source paper."
          },
          {
            "label": "Chapter 5 Moran.pdf",
            "url": "https://drive.google.com/file/d/1OxaT7GGoaTS-H1VI1rowju5D28buJPAb/view",
            "pages": [
              26
            ],
            "note": "The derivation uses the law or model on these pages. Numerical results are calculations for this solution."
          }
        ],
        "id": "termo-2024-up2-q2-s3"
      }
    ],
    "finalAnswer": "If reversible: COP=9.00, input W=22.222 kJ, QH=222.222 kJ. For a real machine, these are the maximum COP and minimum input work and rejected heat.",
    "takeaway": "Do not present a Carnot bound as actual performance without reversibility.",
    "sourceNotes": [
      "The paper does not say reversible or Carnot. The solution states this limitation before calculating the bounds.",
      "The source excerpt contains the opening of the problem. The statement above organizes the data and all subparts for reading; the original figure and notation remain available in the source file."
    ],
    "simulation": {
      "id": "termo-2024-up2-q2-schematic",
      "title": "System schematic",
      "caption": "The boundary and flow directions follow the analysis. The drawing is not to scale."
    },
    "exam": {
      "term": "UP2"
    },
    "tags": [
      "m05",
      "essay"
    ]
  },
  "termo-2024-up2-q3": {
    "title": "Check turbine efficiency and entropy generation",
    "source": "UP2 2024 · Question 3",
    "known": "The turbine produces a specified power. Energy balance determines actual outlet enthalpy; entropy balance checks whether that state is possible.",
    "statement": "A steady steam turbine produces 3950 kW. Steam enters at 8 MPa and 600°C at 3 kg/s, and leaves at 10 kPa. Neglect heat transfer, kinetic energy, and potential energy. Draw T-s, find isentropic efficiency and entropy-generation rate, and assess the result using the second law.",
    "given": [
      "$\\dot W=3950\\,\\mathrm{kW}$; $\\dot m=3\\,\\mathrm{kg/s}$; $p_1=8\\,\\mathrm{MPa}$; $T_1=600^\\circ C$; $p_2=10\\,\\mathrm{kPa}$."
    ],
    "asked": "(a) Actual and isentropic T-s paths; (b) $\\eta_t$, $\\dot S_{gen}$; (c) physical admissibility.",
    "assumptions": [
      "One inlet and one outlet, at steady adiabatic operation.",
      "Reference state 2s uses s1 and the same p2 as the actual outlet."
    ],
    "steps": [
      {
        "title": "Use power to find the actual outlet state",
        "content": "The energy balance gives $\\dot W=\\dot m(h_1-h_2)$. IF97 gives $h_1=3642.42$ kJ/kg and $s_1=7.02210$ kJ/(kg·K). Thus\n\n$$h_2=3642.42-\\frac{3950}{3}=2325.76\\,\\mathrm{kJ/kg}.$$\n\nAt 10 kPa, the p2,h2 pair gives $x_2\\approx0.89209$ and $s_2=7.33958$ kJ/(kg·K).",
        "formulaSources": [
          {
            "label": "MS2103 UP2 2024 · Q3",
            "url": "https://drive.google.com/file/d/1HbXykHoZKURS-OfZhEm6LehsyXgXyXx-/view",
            "pages": [
              1
            ],
            "note": "Data and targets follow this question in the source paper."
          },
          {
            "label": "Chapter 4 Moran.pdf",
            "url": "https://drive.google.com/file/d/1lUetvfzmJmnzMD-3sQwc21wGFApTmXyR/view",
            "pages": [
              17,
              18
            ],
            "note": "The derivation uses the law or model on these pages. Numerical results are calculations for this solution."
          },
          {
            "label": "Copy of Chapter 3 Moran-TH v1.pdf",
            "url": "https://drive.google.com/file/d/1no7MayH0xkGZQKMD5dJ1A5MCqDhGPT5v/view",
            "pages": [
              13,
              14
            ],
            "note": "The derivation uses the law or model on these pages. Numerical results are calculations for this solution."
          },
          {
            "label": "CoolProp 8.1.0 · IAPWS-IF97",
            "url": "https://coolprop.org/fluid_properties/IF97.html",
            "note": "Supplementary IAPWS-IF97 property data, not a copy of the course tables or an official answer key."
          }
        ],
        "id": "termo-2024-up2-q3-s1"
      },
      {
        "title": "Build the isentropic reference",
        "content": "At state 2s, $s_{2s}=s_1$ and $p_{2s}=10$ kPa. IF97 gives $h_{2s}=2224.47$ kJ/kg. Therefore,\n\n$$\\eta_t=\\frac{h_1-h_2}{h_1-h_{2s}}=\\frac{1316.667}{1417.950}=0.92857.$$\n\nOn T-s, 2s lies directly below 1. Actual state 2 lies to the right of 2s because its entropy is higher.",
        "formulaSources": [
          {
            "label": "MS2103 UP2 2024 · Q3",
            "url": "https://drive.google.com/file/d/1HbXykHoZKURS-OfZhEm6LehsyXgXyXx-/view",
            "pages": [
              1
            ],
            "note": "Data and targets follow this question in the source paper."
          },
          {
            "label": "Chapter 6 Moran.pdf",
            "url": "https://drive.google.com/file/d/1eQaTh9tSbRKvB0Ht2qaWBQgJo_qaMfKE/view",
            "pages": [
              40,
              41
            ],
            "note": "The derivation uses the law or model on these pages. Numerical results are calculations for this solution."
          },
          {
            "label": "CoolProp 8.1.0 · IAPWS-IF97",
            "url": "https://coolprop.org/fluid_properties/IF97.html",
            "note": "Supplementary IAPWS-IF97 property data, not a copy of the course tables or an official answer key."
          }
        ],
        "rationale": {
          "whyThisMethod": "The reference compares work at the same inlet state and exit pressure."
        },
        "id": "termo-2024-up2-q3-s2"
      },
      {
        "title": "Calculate generated entropy",
        "content": "The steady adiabatic entropy balance gives\n\n$$0=\\dot m s_1-\\dot m s_2+\\dot S_{gen}.$$\n\nThus\n\n$$\\dot S_{gen}=3(7.33958-7.02210)=0.95243\\,\\mathrm{kW/K}.$$\n\nPositive entropy production and efficiency below one satisfy the second law. The turbine is still irreversible; insulation does not ensure constant entropy.",
        "formulaSources": [
          {
            "label": "MS2103 UP2 2024 · Q3",
            "url": "https://drive.google.com/file/d/1HbXykHoZKURS-OfZhEm6LehsyXgXyXx-/view",
            "pages": [
              1
            ],
            "note": "Data and targets follow this question in the source paper."
          },
          {
            "label": "Chapter 6 Moran.pdf",
            "url": "https://drive.google.com/file/d/1eQaTh9tSbRKvB0Ht2qaWBQgJo_qaMfKE/view",
            "pages": [
              28,
              29
            ],
            "note": "The derivation uses the law or model on these pages. Numerical results are calculations for this solution."
          }
        ],
        "id": "termo-2024-up2-q3-s3"
      }
    ],
    "finalAnswer": "$\\eta_t\\approx92.86\\%$; $\\dot S_{gen}\\approx0.9524\\,\\mathrm{kW/K}$. The power data satisfy the second law.",
    "takeaway": "Find the actual state from power, then construct state 2s as the reference.",
    "sourceNotes": [
      "The source excerpt contains the opening of the problem. The statement above organizes the data and all subparts for reading; the original figure and notation remain available in the source file."
    ],
    "simulation": {
      "id": "termo-2024-up2-q3-schematic",
      "title": "System schematic",
      "caption": "The boundary and flow directions follow the analysis. The drawing is not to scale."
    },
    "simulations": [
      {
        "id": "termo-2024-up2-q3-ts",
        "title": "Actual and reference states on T-s",
        "caption": "States 1 and 2 are actual endpoints. The dashed vertical line to 2s is the isentropic reference. Two endpoints do not determine the actual internal path."
      }
    ],
    "exam": {
      "term": "UP2"
    },
    "tags": [
      "m05",
      "essay"
    ]
  },
  "termo-2024-up2-q4": {
    "title": "Exergy of electrically heated air",
    "source": "UP2 2024 · Question 4",
    "known": "An electrical heater supplies energy to air in an insulated duct. Only part of that energy becomes work potential relative to the surroundings.",
    "statement": "A 0.1 kW electrical heater raises air temperature from 60°F to 140°F. Inlet pressure is 1 atm and outlet pressure is slightly lower. The duct is insulated; flow is steady with negligible kinetic and potential effects. The environment is T0=60°F, p0=1 atm. Find exergy-destruction rate and exergetic efficiency.",
    "given": [
      "$\\dot W_{el}=0.100\\,\\mathrm{kW}$; $T_1=T_0=288.706\\,\\mathrm K$; $T_2=333.150\\,\\mathrm K$.",
      "$p_1=p_0=1\\,\\mathrm{atm}$; p2 is only described as slightly lower. Calculation values: $c_p=1.005$ and $R=0.287\\,\\mathrm{kJ/(kg\\,K)}$."
    ],
    "asked": "$\\dot E_D$ in kW and $\\eta_{ex}$ as flow-exergy increase divided by electrical input.",
    "assumptions": [
      "Air is ideal with constant cp. Energy balance gives mass flow from the enthalpy rise.",
      "For the main numerical estimate, take $p_2\\approx p_1$. Keep p2 in the general expression because the pressure drop is unspecified.",
      "Electrical work carries exergy equal to its energy. Insulation removes heat transfer across the outer boundary."
    ],
    "steps": [
      {
        "title": "Find mass flow from energy",
        "content": "The steady energy balance gives $\\dot W_{el}=\\dot m(h_2-h_1)$. With $\\Delta h=c_p(T_2-T_1)$,\n\n$$\\dot m=\\frac{0.100}{1.005(333.150-288.706)}=0.0022388\\,\\mathrm{kg/s}.$$",
        "formulaSources": [
          {
            "label": "MS2103 UP2 2024 · Q4",
            "url": "https://drive.google.com/file/d/1HbXykHoZKURS-OfZhEm6LehsyXgXyXx-/view",
            "pages": [
              1
            ],
            "note": "Data and targets follow this question in the source paper."
          },
          {
            "label": "Chapter 4 Moran.pdf",
            "url": "https://drive.google.com/file/d/1lUetvfzmJmnzMD-3sQwc21wGFApTmXyR/view",
            "pages": [
              13
            ],
            "note": "The derivation uses the law or model on these pages. Numerical results are calculations for this solution."
          },
          {
            "label": "Copy of Chapter 3 Moran-TH v1.pdf",
            "url": "https://drive.google.com/file/d/1no7MayH0xkGZQKMD5dJ1A5MCqDhGPT5v/view",
            "pages": [
              43
            ],
            "note": "The derivation uses the law or model on these pages. Numerical results are calculations for this solution."
          }
        ],
        "id": "termo-2024-up2-q4-s1"
      },
      {
        "title": "Connect entropy production to exergy",
        "content": "For ideal air,\n\n$$s_2-s_1=c_p\\ln\\frac{T_2}{T_1}-R\\ln\\frac{p_2}{p_1}.$$\n\nBecause the device is adiabatic, $\\dot S_{gen}=\\dot m(s_2-s_1)$. The Gouy-Stodola relation gives $\\dot E_D=T_0\\dot S_{gen}$. At approximately equal pressure,\n\n$$\\dot E_D=288.706(0.0022388)(1.005)\\ln\\frac{333.150}{288.706}=0.093012\\,\\mathrm{kW}.$$",
        "formulaSources": [
          {
            "label": "MS2103 UP2 2024 · Q4",
            "url": "https://drive.google.com/file/d/1HbXykHoZKURS-OfZhEm6LehsyXgXyXx-/view",
            "pages": [
              1
            ],
            "note": "Data and targets follow this question in the source paper."
          },
          {
            "label": "Chapter 6 Moran.pdf",
            "url": "https://drive.google.com/file/d/1eQaTh9tSbRKvB0Ht2qaWBQgJo_qaMfKE/view",
            "pages": [
              13,
              28,
              29
            ],
            "note": "The derivation uses the law or model on these pages. Numerical results are calculations for this solution."
          },
          {
            "label": "MS2103 UP2 2025 · formula sheet",
            "url": "https://drive.google.com/file/d/1HYJDUc8aG11Sc_KQIx-zderxI4sNb6ci/view",
            "pages": [
              1
            ],
            "note": "The paper gives flow exergy and the exergy balance; E_D=T0 S_gen follows by combining energy and entropy balances."
          }
        ],
        "id": "termo-2024-up2-q4-s2"
      },
      {
        "title": "Calculate efficiency from the exergy increase",
        "content": "The flow-exergy increase is\n\n$$\\Delta e_f=(h_2-h_1)-T_0(s_2-s_1).$$\n\nExergy balance gives $\\dot m\\Delta e_f=\\dot W_{el}-\\dot E_D$. Thus\n\n$$\\eta_{ex}=1-\\frac{0.093012}{0.100}=0.069885\\approx6.99\\%.$$\n\nAll electrical energy reaches the air, but air only moderately above ambient temperature gains little work potential.",
        "formulaSources": [
          {
            "label": "MS2103 UP2 2024 · Q4",
            "url": "https://drive.google.com/file/d/1HbXykHoZKURS-OfZhEm6LehsyXgXyXx-/view",
            "pages": [
              1
            ],
            "note": "Data and targets follow this question in the source paper."
          },
          {
            "label": "Chapter 6 Moran.pdf",
            "url": "https://drive.google.com/file/d/1eQaTh9tSbRKvB0Ht2qaWBQgJo_qaMfKE/view",
            "pages": [
              10,
              13
            ],
            "note": "The derivation uses the law or model on these pages. Numerical results are calculations for this solution."
          },
          {
            "label": "MS2103 UP2 2025 · exergy equations",
            "url": "https://drive.google.com/file/d/1HYJDUc8aG11Sc_KQIx-zderxI4sNb6ci/view",
            "pages": [
              1
            ],
            "note": "Derived from flow exergy and the exergy balance printed on the paper."
          }
        ],
        "rationale": {
          "whyThisMethod": "Exergetic efficiency assesses energy quality relative to the reference environment."
        },
        "id": "termo-2024-up2-q4-s3"
      },
      {
        "title": "Retain the pressure-drop effect",
        "content": "If p2 becomes available, use\n\n$$\\dot E_D=0.093012-T_0\\dot mR\\ln(p_2/p_1).$$\n\nSince $p_2<p_1$, the added term is positive. Thus 0.0930 kW neglects pressure loss; actual efficiency is slightly lower than 6.99% within the same model.",
        "formulaSources": [
          {
            "label": "MS2103 UP2 2024 · Q4",
            "url": "https://drive.google.com/file/d/1HbXykHoZKURS-OfZhEm6LehsyXgXyXx-/view",
            "pages": [
              1
            ],
            "note": "Data and targets follow this question in the source paper."
          },
          {
            "label": "Chapter 6 Moran.pdf",
            "url": "https://drive.google.com/file/d/1eQaTh9tSbRKvB0Ht2qaWBQgJo_qaMfKE/view",
            "pages": [
              13,
              28,
              29
            ],
            "note": "The derivation uses the law or model on these pages. Numerical results are calculations for this solution."
          }
        ],
        "id": "termo-2024-up2-q4-s4"
      }
    ],
    "finalAnswer": "With $p_2\\approx p_1$: $\\dot E_D\\approx0.0930\\,\\mathrm{kW}$ and $\\eta_{ex}\\approx6.99\\%$. Exact values require p2.",
    "takeaway": "Conserving all the energy does not preserve all its work potential.",
    "sourceNotes": [
      "The folder lacks a separate exergy chapter. Exergy equations refer to the 2025 exam formula sheet; entropy equations refer to Chapter 6.",
      "The source excerpt contains the opening of the problem. The statement above organizes the data and all subparts for reading; the original figure and notation remain available in the source file."
    ],
    "simulation": {
      "id": "termo-2024-up2-q4-schematic",
      "title": "System schematic",
      "caption": "The boundary and flow directions follow the analysis. The drawing is not to scale."
    },
    "exam": {
      "term": "UP2"
    },
    "tags": [
      "m06",
      "essay"
    ]
  },
  "termo-2023-up3-q1": {
    "title": "Rankine energy balance from component data",
    "source": "UP3 2023 · Question 1",
    "known": "Steam passes through a turbine, condenser, pump, and steam generator. The paper supplies pump work and heat input per unit mass.",
    "statement": "A water Rankine cycle admits steam to its turbine at 4 MPa and 600°C. Steam leaves as saturated vapor at 0.2 bar. Heat input is 3400 kJ/kg and pump work input is 4 kJ/kg. Cooling water enters at 15°C and leaves at 35°C. Find turbine work per kg and thermal efficiency.",
    "given": [
      "$p_1=4\\,\\mathrm{MPa}$; $T_1=600^\\circ C$; $p_2=0.2\\,\\mathrm{bar}$; $x_2=1$.",
      "$q_{in}=3400\\,\\mathrm{kJ/kg}$; $w_{p,in}=4\\,\\mathrm{kJ/kg}$; cooling water 15°C to 35°C."
    ],
    "asked": "(a) $w_t$ in kJ/kg. (b) Cycle thermal efficiency.",
    "assumptions": [
      "Each component is steady, and one water stream connects all components.",
      "The turbine is adiabatic with negligible kinetic and potential changes. Do not add an isentropic assumption: its actual outlet state is specified."
    ],
    "steps": [
      {
        "title": "Find the two turbine enthalpies",
        "content": "State 1 is superheated vapor. State 2 lies on the saturated-vapor boundary. Supplementary IAPWS-IF97 data give\n\n| State | $h$ (kJ/kg) |\n| --- | ---: |\n| 4 MPa, 600°C | 3674.85 |\n| 0.2 bar, saturated vapor | 2608.95 |\n\nWe use $p,T$ for state 1 and $p,x$ for state 2.",
        "formulaSources": [
          {
            "label": "MS2120 UP3 2023 · Q1",
            "url": "https://drive.google.com/file/d/1Yv74hY84EtFiQATVjJqU1BhfsF9M1n9G/view",
            "pages": [
              1
            ],
            "note": "Data and targets follow this question in the source paper."
          },
          {
            "label": "Copy of Chapter 3 Moran-TH v1.pdf",
            "url": "https://drive.google.com/file/d/1no7MayH0xkGZQKMD5dJ1A5MCqDhGPT5v/view",
            "pages": [
              7,
              12
            ],
            "note": "The derivation uses the law or model on these pages. Numerical results are calculations for this solution."
          },
          {
            "label": "CoolProp 8.1.0 · IAPWS-IF97",
            "url": "https://coolprop.org/fluid_properties/IF97.html",
            "note": "Supplementary IAPWS-IF97 property data, not a copy of the course tables or an official answer key."
          }
        ],
        "id": "termo-2023-up3-q1-s1"
      },
      {
        "title": "Derive work from the turbine balance",
        "content": "The steady single-stream balance is\n\n$$0=\\dot Q-\\dot W+\\dot m\\left(h_1-h_2+\\frac{V_1^2-V_2^2}{2}+g(z_1-z_2)\\right).$$\n\nThe stated assumptions remove heat transfer and kinetic/potential changes. Therefore,\n\n$$w_t=h_1-h_2=1065.90\\,\\mathrm{kJ/kg}.$$",
        "formulaSources": [
          {
            "label": "MS2120 UP3 2023 · Q1",
            "url": "https://drive.google.com/file/d/1Yv74hY84EtFiQATVjJqU1BhfsF9M1n9G/view",
            "pages": [
              1
            ],
            "note": "Data and targets follow this question in the source paper."
          },
          {
            "label": "Chapter 4 Moran.pdf",
            "url": "https://drive.google.com/file/d/1lUetvfzmJmnzMD-3sQwc21wGFApTmXyR/view",
            "pages": [
              13,
              17,
              18
            ],
            "note": "The derivation uses the law or model on these pages. Numerical results are calculations for this solution."
          }
        ],
        "rationale": {
          "whyThisMethod": "The enthalpy drop supplies turbine shaft work."
        },
        "id": "termo-2023-up3-q1-s2"
      },
      {
        "title": "Subtract pump input from turbine output",
        "content": "The pump consumes part of the turbine output. Thus\n\n$$w_{net}=1065.90-4=1061.90\\,\\mathrm{kJ/kg},$$\n\n$$\\eta_{th}=\\frac{w_{net}}{q_{in}}=\\frac{1061.90}{3400}=0.31232.$$\n\nCooling-water temperatures are not needed for these two targets. They would help determine cooling-water flow.",
        "formulaSources": [
          {
            "label": "MS2120 UP3 2023 · Q1",
            "url": "https://drive.google.com/file/d/1Yv74hY84EtFiQATVjJqU1BhfsF9M1n9G/view",
            "pages": [
              1
            ],
            "note": "Data and targets follow this question in the source paper."
          },
          {
            "label": "Copy of Chapter 2 Moran-TH v1.pdf",
            "url": "https://drive.google.com/file/d/1nEJkfX4wIVj2MOK4O9GNFtD9vAoGNgfF/view",
            "pages": [
              33
            ],
            "note": "The derivation uses the law or model on these pages. Numerical results are calculations for this solution."
          },
          {
            "label": "Chapter 4 Moran.pdf",
            "url": "https://drive.google.com/file/d/1lUetvfzmJmnzMD-3sQwc21wGFApTmXyR/view",
            "pages": [
              18,
              22,
              23
            ],
            "note": "The derivation uses the law or model on these pages. Numerical results are calculations for this solution."
          }
        ],
        "id": "termo-2023-up3-q1-s3"
      }
    ],
    "finalAnswer": "$w_t\\approx1065.9\\,\\mathrm{kJ/kg}$; $\\eta_{th}\\approx31.23\\%$.",
    "takeaway": "Cycle efficiency uses net work after the pump load.",
    "sourceNotes": [
      "The 2023 MS2120 paper uses the earlier curriculum. Its UP3 covers control volumes, rather than the MS2103 UP3 gas-cycle syllabus.",
      "Supplementary properties use IF97; the paper does not include its steam-table appendix.",
      "The source excerpt contains the opening of the problem. The statement above organizes the data and all subparts for reading; the original figure and notation remain available in the source file."
    ],
    "simulation": {
      "id": "termo-2023-up3-q1-schematic",
      "title": "System schematic",
      "caption": "The boundary and flow directions follow the analysis. The drawing is not to scale."
    },
    "exam": {
      "term": "UP3"
    },
    "tags": [
      "m04",
      "essay"
    ]
  },
  "termo-2023-up3-q2": {
    "title": "Mix steam and water in an ejector",
    "source": "UP3 2023 · Question 2",
    "known": "Hot steam entrains colder water. We enclose the entire ejector in one control volume to find the mixed outlet state.",
    "statement": "An ejector receives steam at 3 MPa, 400°C, and 0.5 kg/s, plus water at 70 kPa, 40°C, and 1 kg/s. The mixture leaves at 150 kPa. Flow is steady and the device is adiabatic. Find the outlet temperature and vapor quality.",
    "given": [
      "$\\dot m_1=0.5$, $\\dot m_2=1\\,\\mathrm{kg/s}$; $p_1=3\\,\\mathrm{MPa}$; $T_1=400^\\circ C$.",
      "$p_2=70\\,\\mathrm{kPa}$; $T_2=40^\\circ C$; $p_3=150\\,\\mathrm{kPa}$."
    ],
    "asked": "$T_3$ in °C and vapor mass fraction $x_3$.",
    "assumptions": [
      "Steady, adiabatic, with no shaft work. Place the boundary away from the jet region so the overall kinetic-energy difference is small.",
      "Neglect elevation changes. Assume the mixture reaches equilibrium at 150 kPa."
    ],
    "steps": [
      {
        "title": "Combine mass and energy balances",
        "content": "Mass balance gives $\\dot m_3=0.5+1=1.5$ kg/s. The energy balance reduces to\n\n$$\\dot m_1h_1+\\dot m_2h_2=\\dot m_3h_3.$$\n\nWe average **enthalpy with mass weights**, not temperature.",
        "formulaSources": [
          {
            "label": "MS2120 UP3 2023 · Q2",
            "url": "https://drive.google.com/file/d/1Yv74hY84EtFiQATVjJqU1BhfsF9M1n9G/view",
            "pages": [
              1
            ],
            "note": "Data and targets follow this question in the source paper."
          },
          {
            "label": "Chapter 4 Moran.pdf",
            "url": "https://drive.google.com/file/d/1lUetvfzmJmnzMD-3sQwc21wGFApTmXyR/view",
            "pages": [
              6,
              13,
              23,
              24
            ],
            "note": "The derivation uses the law or model on these pages. Numerical results are calculations for this solution."
          }
        ],
        "rationale": {
          "whyThisMethod": "Phase change carries latent energy that a temperature average cannot represent."
        },
        "id": "termo-2023-up3-q2-s1"
      },
      {
        "title": "Calculate mixture enthalpy",
        "content": "Supplementary IF97 data give $h_1=3231.57$ and $h_2=167.60$ kJ/kg. Thus\n\n$$h_3=\\frac{0.5(3231.57)+1(167.60)}{1.5}=1188.92\\,\\mathrm{kJ/kg}.$$\n\nThe compressed-liquid approximation $h_2\\approx h_f(40^\\circ C)$ gives nearly the same result.",
        "formulaSources": [
          {
            "label": "MS2120 UP3 2023 · Q2",
            "url": "https://drive.google.com/file/d/1Yv74hY84EtFiQATVjJqU1BhfsF9M1n9G/view",
            "pages": [
              1
            ],
            "note": "Data and targets follow this question in the source paper."
          },
          {
            "label": "Copy of Chapter 3 Moran-TH v1.pdf",
            "url": "https://drive.google.com/file/d/1no7MayH0xkGZQKMD5dJ1A5MCqDhGPT5v/view",
            "pages": [
              7,
              12
            ],
            "note": "The derivation uses the law or model on these pages. Numerical results are calculations for this solution."
          },
          {
            "label": "CoolProp 8.1.0 · IAPWS-IF97",
            "url": "https://coolprop.org/fluid_properties/IF97.html",
            "note": "Supplementary IAPWS-IF97 property data, not a copy of the course tables or an official answer key."
          }
        ],
        "id": "termo-2023-up3-q2-s2"
      },
      {
        "title": "Find the outlet phase and quality",
        "content": "At 150 kPa, IF97 gives $T_{sat}=111.35^\\circ C$, $h_f=467.08$, and $h_g=2693.11$ kJ/kg. Since $h_f<h_3<h_g$, the outlet is two-phase.\n\n$$x_3=\\frac{h_3-h_f}{h_g-h_f}=\\frac{1188.92-467.08}{2693.11-467.08}=0.3243.$$\n\nThe mixture temperature equals the saturation temperature at the outlet pressure.",
        "formulaSources": [
          {
            "label": "MS2120 UP3 2023 · Q2",
            "url": "https://drive.google.com/file/d/1Yv74hY84EtFiQATVjJqU1BhfsF9M1n9G/view",
            "pages": [
              1
            ],
            "note": "Data and targets follow this question in the source paper."
          },
          {
            "label": "Copy of Chapter 3 Moran-TH v1.pdf",
            "url": "https://drive.google.com/file/d/1no7MayH0xkGZQKMD5dJ1A5MCqDhGPT5v/view",
            "pages": [
              5,
              13,
              14
            ],
            "note": "The derivation uses the law or model on these pages. Numerical results are calculations for this solution."
          },
          {
            "label": "CoolProp 8.1.0 · IAPWS-IF97",
            "url": "https://coolprop.org/fluid_properties/IF97.html",
            "note": "Supplementary IAPWS-IF97 property data, not a copy of the course tables or an official answer key."
          }
        ],
        "id": "termo-2023-up3-q2-s3"
      }
    ],
    "finalAnswer": "$T_3\\approx111.35^\\circ C$; $x_3\\approx0.3243$, or 32.43% vapor by mass.",
    "takeaway": "Find mixture enthalpy first, then use pressure to identify its phase.",
    "sourceNotes": [
      "The 2023 MS2120 paper uses the earlier curriculum. Its UP3 covers control volumes, rather than the MS2103 UP3 gas-cycle syllabus.",
      "Boundary velocities are unavailable. The result assumes a small overall kinetic-energy difference; local jet velocity can still be high.",
      "The source excerpt contains the opening of the problem. The statement above organizes the data and all subparts for reading; the original figure and notation remain available in the source file."
    ],
    "simulation": {
      "id": "termo-2023-up3-q2-schematic",
      "title": "System schematic",
      "caption": "The boundary and flow directions follow the analysis. The drawing is not to scale."
    },
    "exam": {
      "term": "UP3"
    },
    "tags": [
      "m04",
      "essay"
    ]
  },
  "termo-2023-up3-q3": {
    "title": "Combine two air ducts",
    "source": "UP3 2023 · Question 3",
    "known": "Two air streams enter an insulated junction. Their pressures are nearly equal, but their temperatures and mass flow rates differ.",
    "statement": "Air stream 1 flows through a 4 ft diameter duct at 400 ft/min and 85°F. Stream 2 has a volume flow of 1950 ft³/min, velocity 600 ft/min, and temperature 40°F. Pressure is nearly 1 atm. Outlet velocity is 400 ft/min. Find outlet temperature and diameter. Use the universal gas constant 1545 ft·lbf/(lbmol·°R).",
    "given": [
      "$D_1=4\\,\\mathrm{ft}$; $V_1=400$; $V_2=600$; $V_3=400\\,\\mathrm{ft/min}$.",
      "$T_1=85^\\circ F$; $T_2=40^\\circ F$; $\\dot{\\mathcal V}_2=1950\\,\\mathrm{ft^3/min}$.",
      "Chosen constants: $M_{air}=28.97\\,\\mathrm{lbm/lbmol}$; $1\\,\\mathrm{atm}=14.6959\\,\\mathrm{lbf/in^2}$."
    ],
    "asked": "$T_3$ in °F and $D_3$ in ft.",
    "assumptions": [
      "Air is an ideal gas, with nearly constant cp over this range.",
      "Steady, adiabatic, with no shaft work or relevant elevation change. Speeds are only 2 to 3 m/s, so kinetic-energy changes are very small."
    ],
    "steps": [
      {
        "title": "Find inlet volume and mass flow rates",
        "content": "The first volume flow follows from duct area:\n\n$$\\dot{\\mathcal V}_1=\\frac{\\pi D_1^2}{4}V_1=5026.55\\,\\mathrm{ft^3/min}.$$\n\nUse absolute temperatures $T_1=544.67^\\circ R$ and $T_2=499.67^\\circ R$. With $R=1545/28.97=53.331$ ft·lbf/(lbm·°R),\n\n$$\\dot m_i=\\frac{p\\dot{\\mathcal V}_i}{RT_i}.$$\n\nWe obtain $\\dot m_1=366.20$ and $\\dot m_2=154.86$ lbm/min.",
        "formulaSources": [
          {
            "label": "MS2120 UP3 2023 · Q3",
            "url": "https://drive.google.com/file/d/1Yv74hY84EtFiQATVjJqU1BhfsF9M1n9G/view",
            "pages": [
              1
            ],
            "note": "Data and targets follow this question in the source paper."
          },
          {
            "label": "Copy of Chapter 3 Moran-TH v1.pdf",
            "url": "https://drive.google.com/file/d/1no7MayH0xkGZQKMD5dJ1A5MCqDhGPT5v/view",
            "pages": [
              36
            ],
            "note": "The derivation uses the law or model on these pages. Numerical results are calculations for this solution."
          },
          {
            "label": "Chapter 4 Moran.pdf",
            "url": "https://drive.google.com/file/d/1lUetvfzmJmnzMD-3sQwc21wGFApTmXyR/view",
            "pages": [
              3,
              4
            ],
            "note": "The derivation uses the law or model on these pages. Numerical results are calculations for this solution."
          }
        ],
        "id": "termo-2023-up3-q3-s1"
      },
      {
        "title": "Find temperature from the energy balance",
        "content": "Mass balance gives $\\dot m_3=\\dot m_1+\\dot m_2$. Energy balance gives $\\dot m_1h_1+\\dot m_2h_2=\\dot m_3h_3$. With the same cp,\n\n$$T_3=\\frac{\\dot m_1T_1+\\dot m_2T_2}{\\dot m_1+\\dot m_2}=531.296^\\circ R=71.626^\\circ F.$$\n\nThe temperature lies between 40°F and 85°F, closer to the stream carrying more mass.",
        "formulaSources": [
          {
            "label": "MS2120 UP3 2023 · Q3",
            "url": "https://drive.google.com/file/d/1Yv74hY84EtFiQATVjJqU1BhfsF9M1n9G/view",
            "pages": [
              1
            ],
            "note": "Data and targets follow this question in the source paper."
          },
          {
            "label": "Chapter 4 Moran.pdf",
            "url": "https://drive.google.com/file/d/1lUetvfzmJmnzMD-3sQwc21wGFApTmXyR/view",
            "pages": [
              13,
              23,
              24
            ],
            "note": "The derivation uses the law or model on these pages. Numerical results are calculations for this solution."
          },
          {
            "label": "Copy of Chapter 3 Moran-TH v1.pdf",
            "url": "https://drive.google.com/file/d/1no7MayH0xkGZQKMD5dJ1A5MCqDhGPT5v/view",
            "pages": [
              43
            ],
            "note": "The derivation uses the law or model on these pages. Numerical results are calculations for this solution."
          }
        ],
        "rationale": {
          "whyThisMethod": "Mass flow determines each stream’s energy weight."
        },
        "id": "termo-2023-up3-q3-s2"
      },
      {
        "title": "Calculate outlet duct size",
        "content": "The ideal-gas relation gives\n\n$$\\dot{\\mathcal V}_3=\\frac{\\dot m_3RT_3}{p}=6976.55\\,\\mathrm{ft^3/min}.$$\n\nSince $\\dot{\\mathcal V}_3=A_3V_3$,\n\n$$D_3=\\sqrt{\\frac{4\\dot{\\mathcal V}_3}{\\pi V_3}}=4.7124\\,\\mathrm{ft}.$$\n\nFor this equal-pressure, constant-cp model, outlet volume flow also equals the sum of the inlet volume flows.",
        "formulaSources": [
          {
            "label": "MS2120 UP3 2023 · Q3",
            "url": "https://drive.google.com/file/d/1Yv74hY84EtFiQATVjJqU1BhfsF9M1n9G/view",
            "pages": [
              1
            ],
            "note": "Data and targets follow this question in the source paper."
          },
          {
            "label": "Chapter 4 Moran.pdf",
            "url": "https://drive.google.com/file/d/1lUetvfzmJmnzMD-3sQwc21wGFApTmXyR/view",
            "pages": [
              3,
              4
            ],
            "note": "The derivation uses the law or model on these pages. Numerical results are calculations for this solution."
          },
          {
            "label": "Copy of Chapter 3 Moran-TH v1.pdf",
            "url": "https://drive.google.com/file/d/1no7MayH0xkGZQKMD5dJ1A5MCqDhGPT5v/view",
            "pages": [
              36
            ],
            "note": "The derivation uses the law or model on these pages. Numerical results are calculations for this solution."
          }
        ],
        "id": "termo-2023-up3-q3-s3"
      }
    ],
    "finalAnswer": "$T_3\\approx71.63^\\circ F$ and $D_3\\approx4.712\\,\\mathrm{ft}$.",
    "takeaway": "Use absolute temperature when calculating gas density.",
    "sourceNotes": [
      "The 2023 MS2120 paper uses the earlier curriculum. Its UP3 covers control volumes, rather than the MS2103 UP3 gas-cycle syllabus.",
      "The source excerpt contains the opening of the problem. The statement above organizes the data and all subparts for reading; the original figure and notation remain available in the source file."
    ],
    "simulation": {
      "id": "termo-2023-up3-q3-schematic",
      "title": "System schematic",
      "caption": "The boundary and flow directions follow the analysis. The drawing is not to scale."
    },
    "exam": {
      "term": "UP3"
    },
    "tags": [
      "m04",
      "essay"
    ]
  },
  "termo-2023-up4-q1": {
    "title": "Two tanks approach one final state",
    "source": "UP4 2023 · Question 1",
    "known": "A valve connects two insulated air tanks. Air moves until temperature and pressure are uniform. Total volume stays fixed.",
    "statement": "Tank A contains 0.5 kg of air at 100°C and 1 bar. Tank B contains 1.5 kg at 50°C and 1.5 bar. Open the valve until equilibrium. The system is insulated. Use constant cp and cv at an average temperature. Find final temperature, final pressure, and entropy production.",
    "given": [
      "$m_A=0.5$, $m_B=1.5\\,\\mathrm{kg}$; $T_A=373.15$, $T_B=323.15\\,\\mathrm K$.",
      "$p_A=100$, $p_B=150\\,\\mathrm{kPa}$. Chosen constants: $R=0.287$, $c_v=0.718\\,\\mathrm{kJ/(kg\\,K)}$."
    ],
    "asked": "$T_f$, $p_f$, and $S_{gen}$ for the full process.",
    "assumptions": [
      "Take both tanks and the pipe as one closed, rigid, adiabatic system. Boundary Q and W are zero.",
      "Air is ideal with constant cv. Initial/final motion and elevation have negligible energy effects."
    ],
    "steps": [
      {
        "title": "Use internal energy for final temperature",
        "content": "The overall energy balance gives $\\Delta U=0$. For ideal gas with the same cv,\n\n$$m_Ac_vT_A+m_Bc_vT_B=(m_A+m_B)c_vT_f.$$\n\nTherefore,\n\n$$T_f=\\frac{0.5(373.15)+1.5(323.15)}{2}=335.65\\,\\mathrm K=62.50^\\circ C.$$",
        "formulaSources": [
          {
            "label": "MS2120 UP4 2023 · Q1",
            "url": "https://drive.google.com/file/d/1mWhvoGXYNs631gH9nMCJQEWNyoDvustX/view",
            "pages": [
              1
            ],
            "note": "Data and targets follow this question in the source paper."
          },
          {
            "label": "Copy of Chapter 2 Moran-TH v1.pdf",
            "url": "https://drive.google.com/file/d/1nEJkfX4wIVj2MOK4O9GNFtD9vAoGNgfF/view",
            "pages": [
              22
            ],
            "note": "The derivation uses the law or model on these pages. Numerical results are calculations for this solution."
          },
          {
            "label": "Copy of Chapter 3 Moran-TH v1.pdf",
            "url": "https://drive.google.com/file/d/1no7MayH0xkGZQKMD5dJ1A5MCqDhGPT5v/view",
            "pages": [
              43
            ],
            "note": "The derivation uses the law or model on these pages. Numerical results are calculations for this solution."
          }
        ],
        "rationale": {
          "whyThisMethod": "Total energy stays fixed, although each tank can exchange mass and energy with the other."
        },
        "id": "termo-2023-up4-q1-s1"
      },
      {
        "title": "Keep the total volume fixed",
        "content": "Find each volume from its initial state:\n\n$$V_A=\\frac{m_ART_A}{p_A}=0.53547\\,\\mathrm{m^3},\\quad V_B=0.92744\\,\\mathrm{m^3}.$$\n\nThe total volume stays at 1.46291 m³. Thus,\n\n$$p_f=\\frac{(m_A+m_B)RT_f}{V_A+V_B}=131.698\\,\\mathrm{kPa}.$$",
        "formulaSources": [
          {
            "label": "MS2120 UP4 2023 · Q1",
            "url": "https://drive.google.com/file/d/1mWhvoGXYNs631gH9nMCJQEWNyoDvustX/view",
            "pages": [
              1
            ],
            "note": "Data and targets follow this question in the source paper."
          },
          {
            "label": "Copy of Chapter 3 Moran-TH v1.pdf",
            "url": "https://drive.google.com/file/d/1no7MayH0xkGZQKMD5dJ1A5MCqDhGPT5v/view",
            "pages": [
              36
            ],
            "note": "The derivation uses the law or model on these pages. Numerical results are calculations for this solution."
          }
        ],
        "id": "termo-2023-up4-q1-s2"
      },
      {
        "title": "Calculate each initial mass’s entropy change",
        "content": "We can follow the air initially in A and B. Both portions end at the same specific state, $v_f=(V_A+V_B)/2=0.731455$ m³/kg. For each portion,\n\n$$\\Delta S_i=m_i\\left[c_v\\ln\\frac{T_f}{T_i}+R\\ln\\frac{v_f}{v_i}\\right],\\qquad v_i=\\frac{V_i}{m_i}.$$\n\nAdding the two changes gives $\\Delta S=0.02050$ kJ/K.",
        "formulaSources": [
          {
            "label": "MS2120 UP4 2023 · Q1",
            "url": "https://drive.google.com/file/d/1mWhvoGXYNs631gH9nMCJQEWNyoDvustX/view",
            "pages": [
              1
            ],
            "note": "Data and targets follow this question in the source paper."
          },
          {
            "label": "Chapter 6 Moran.pdf",
            "url": "https://drive.google.com/file/d/1eQaTh9tSbRKvB0Ht2qaWBQgJo_qaMfKE/view",
            "pages": [
              12,
              13
            ],
            "note": "The derivation uses the law or model on these pages. Numerical results are calculations for this solution."
          }
        ],
        "rationale": {
          "whyThisMethod": "Entropy is a state property, so we can compare endpoints without following the jet details.",
          "commonPitfall": "Do not assign the full final volume to each portion in v=V/m. The final specific state is uniform."
        },
        "id": "termo-2023-up4-q1-s3"
      },
      {
        "title": "Check the second law",
        "content": "The closed-system entropy balance is $\\Delta S=\\int\\delta Q/T_b+S_{gen}$. Insulation removes heat-associated entropy transfer. Thus\n\n$$S_{gen}=\\Delta S=0.02050\\,\\mathrm{kJ/K}>0.$$\n\nThe positive result agrees with flow driven by pressure and temperature differences. An adiabatic process need not be isentropic.",
        "formulaSources": [
          {
            "label": "MS2120 UP4 2023 · Q1",
            "url": "https://drive.google.com/file/d/1mWhvoGXYNs631gH9nMCJQEWNyoDvustX/view",
            "pages": [
              1
            ],
            "note": "Data and targets follow this question in the source paper."
          },
          {
            "label": "Chapter 6 Moran.pdf",
            "url": "https://drive.google.com/file/d/1eQaTh9tSbRKvB0Ht2qaWBQgJo_qaMfKE/view",
            "pages": [
              17,
              18,
              19
            ],
            "note": "The derivation uses the law or model on these pages. Numerical results are calculations for this solution."
          }
        ],
        "id": "termo-2023-up4-q1-s4"
      }
    ],
    "finalAnswer": "$T_f=62.50^\\circ C$; $p_f=131.70\\,\\mathrm{kPa}$; $S_{gen}=0.02050\\,\\mathrm{kJ/K}$.",
    "takeaway": "An isolated system keeps its total energy while its total entropy can increase.",
    "sourceNotes": [
      "The 2023 MS2120 UP4 covers Chapters 5 and 6. Its historical label is retained; its scope differs from the 2024 and 2025 MS2103 final exams.",
      "The source excerpt contains the opening of the problem. The statement above organizes the data and all subparts for reading; the original figure and notation remain available in the source file."
    ],
    "simulation": {
      "id": "termo-2023-up4-q1-schematic",
      "title": "System schematic",
      "caption": "The boundary and flow directions follow the analysis. The drawing is not to scale."
    },
    "exam": {
      "term": "UP4"
    },
    "tags": [
      "m05",
      "essay"
    ]
  },
  "termo-2023-up4-q2": {
    "title": "Combine two heat engines in series",
    "source": "UP4 2023 · Question 2",
    "known": "The first engine receives heat from a hot reservoir. Its rejected heat supplies the second engine. Both engines produce work.",
    "statement": "Two heat engines operate in series between reservoirs TH, T, and TC. Heat rejected by engine 1 equals heat supplied to engine 2. (a) Derive total efficiency from individual efficiencies. (b) For reversible engines, express total efficiency using reservoir temperatures. (c) Find the intermediate temperature when both efficiencies are equal.",
    "given": [
      "$Q_H$ enters engine 1, $Q$ passes between engines, and $Q_C$ leaves engine 2. Heat and work magnitudes are positive along the source arrows."
    ],
    "asked": "(a) $\\eta_{tot}(\\eta_1,\\eta_2)$; (b) reversible limit; (c) $T(T_H,T_C)$.",
    "assumptions": [
      "Both devices are cyclic, with no energy accumulation at their connection.",
      "Part (a) uses actual efficiencies. Only parts (b) and (c) assume reversible cycles and absolute temperatures."
    ],
    "steps": [
      {
        "title": "Write each engine’s work",
        "content": "Efficiency gives $W_1=\\eta_1Q_H$. Heat entering the second engine remains after the first engine’s work:\n\n$$Q=Q_H-W_1=(1-\\eta_1)Q_H.$$\n\nThen $W_2=\\eta_2Q=\\eta_2(1-\\eta_1)Q_H$.",
        "formulaSources": [
          {
            "label": "MS2120 UP4 2023 · Q2",
            "url": "https://drive.google.com/file/d/1mWhvoGXYNs631gH9nMCJQEWNyoDvustX/view",
            "pages": [
              1
            ],
            "note": "Data and targets follow this question in the source paper."
          },
          {
            "label": "Copy of Chapter 2 Moran-TH v1.pdf",
            "url": "https://drive.google.com/file/d/1nEJkfX4wIVj2MOK4O9GNFtD9vAoGNgfF/view",
            "pages": [
              33
            ],
            "note": "The derivation uses the law or model on these pages. Numerical results are calculations for this solution."
          },
          {
            "label": "Chapter 5 Moran.pdf",
            "url": "https://drive.google.com/file/d/1OxaT7GGoaTS-H1VI1rowju5D28buJPAb/view",
            "pages": [
              24
            ],
            "note": "The derivation uses the law or model on these pages. Numerical results are calculations for this solution."
          }
        ],
        "rationale": {
          "whyThisMethod": "The second engine receives leftover heat, so the two efficiencies cannot be added directly."
        },
        "id": "termo-2023-up4-q2-s1"
      },
      {
        "title": "Combine the actual efficiencies",
        "content": "Divide total work by heat from the hot reservoir:\n\n$$\\eta_{tot}=\\frac{W_1+W_2}{Q_H}=\\eta_1+\\eta_2-\\eta_1\\eta_2.$$\n\nEquivalently, $\\eta_{tot}=1-(1-\\eta_1)(1-\\eta_2)$. This step does not require reversibility.",
        "formulaSources": [
          {
            "label": "MS2120 UP4 2023 · Q2",
            "url": "https://drive.google.com/file/d/1mWhvoGXYNs631gH9nMCJQEWNyoDvustX/view",
            "pages": [
              1
            ],
            "note": "Data and targets follow this question in the source paper."
          },
          {
            "label": "Copy of Chapter 2 Moran-TH v1.pdf",
            "url": "https://drive.google.com/file/d/1nEJkfX4wIVj2MOK4O9GNFtD9vAoGNgfF/view",
            "pages": [
              33
            ],
            "note": "The derivation uses the law or model on these pages. Numerical results are calculations for this solution."
          }
        ],
        "id": "termo-2023-up4-q2-s2"
      },
      {
        "title": "Insert the Carnot limits",
        "content": "For reversible engines, $1-\\eta_1=T/T_H$ and $1-\\eta_2=T_C/T$. Substitution eliminates the intermediate temperature:\n\n$$\\eta_{tot,rev}=1-\\frac{T}{T_H}\\frac{T_C}{T}=1-\\frac{T_C}{T_H}.$$\n\nTwo reversible stages have the same efficiency limit as one reversible engine between the outer reservoirs.",
        "formulaSources": [
          {
            "label": "MS2120 UP4 2023 · Q2",
            "url": "https://drive.google.com/file/d/1mWhvoGXYNs631gH9nMCJQEWNyoDvustX/view",
            "pages": [
              1
            ],
            "note": "Data and targets follow this question in the source paper."
          },
          {
            "label": "Chapter 5 Moran.pdf",
            "url": "https://drive.google.com/file/d/1OxaT7GGoaTS-H1VI1rowju5D28buJPAb/view",
            "pages": [
              17,
              21,
              24
            ],
            "note": "The derivation uses the law or model on these pages. Numerical results are calculations for this solution."
          }
        ],
        "id": "termo-2023-up4-q2-s3"
      },
      {
        "title": "Set the stage efficiencies equal",
        "content": "The condition $\\eta_1=\\eta_2$ gives\n\n$$1-\\frac{T}{T_H}=1-\\frac{T_C}{T}\\quad\\Rightarrow\\quad T^2=T_HT_C.$$\n\nAbsolute temperature is positive, so\n\n$$T=\\sqrt{T_HT_C}.$$\n\nThe result is the geometric mean of absolute temperatures, not their Celsius average.",
        "formulaSources": [
          {
            "label": "MS2120 UP4 2023 · Q2",
            "url": "https://drive.google.com/file/d/1mWhvoGXYNs631gH9nMCJQEWNyoDvustX/view",
            "pages": [
              1
            ],
            "note": "Data and targets follow this question in the source paper."
          },
          {
            "label": "Chapter 5 Moran.pdf",
            "url": "https://drive.google.com/file/d/1OxaT7GGoaTS-H1VI1rowju5D28buJPAb/view",
            "pages": [
              21,
              24
            ],
            "note": "The derivation uses the law or model on these pages. Numerical results are calculations for this solution."
          }
        ],
        "id": "termo-2023-up4-q2-s4"
      }
    ],
    "finalAnswer": "(a) $\\eta_{tot}=\\eta_1+\\eta_2-\\eta_1\\eta_2$. (b) $\\eta_{tot,rev}=1-T_C/T_H$. (c) $T=\\sqrt{T_HT_C}$.",
    "takeaway": "Find the heat entering each stage before combining outputs.",
    "sourceNotes": [
      "The 2023 MS2120 UP4 covers Chapters 5 and 6. Its historical label is retained; its scope differs from the 2024 and 2025 MS2103 final exams.",
      "The source excerpt contains the opening of the problem. The statement above organizes the data and all subparts for reading; the original figure and notation remain available in the source file."
    ],
    "simulation": {
      "id": "termo-2023-up4-q2-schematic",
      "title": "System schematic",
      "caption": "The boundary and flow directions follow the analysis. The drawing is not to scale."
    },
    "exam": {
      "term": "UP4"
    },
    "tags": [
      "m05",
      "essay"
    ]
  },
  "termo-2023-up4-q3": {
    "title": "Choose the physically possible turbine power",
    "source": "UP4 2023 · Question 3",
    "known": "The power reading on a test sheet is blurred. We use the isentropic limit to choose between two possible readings.",
    "statement": "A steady turbine receives steam at 100 lbf/in² and 500°F at 30000 lb/h. Exit pressure is 2 lbf/in². Heat transfer, kinetic energy, and potential energy are negligible. The blurred power is either 3060 or 3600 hp. Choose the possible value and calculate isentropic efficiency.",
    "given": [
      "$p_1=100$; $p_2=2\\,\\mathrm{lbf/in^2}$; $T_1=500^\\circ F$; $\\dot m=30000\\,\\mathrm{lb/h}$.",
      "Conversions: 1 psi = 6894.757 Pa; 1 lbm = 0.45359237 kg; 1 hp = 745.6999 W."
    ],
    "asked": "(a) Physically possible power; (b) $\\eta_t$.",
    "assumptions": [
      "Table pressures are absolute. The turbine is adiabatic and steady, with one inlet and one outlet.",
      "The isentropic reference uses the same inlet state and outlet pressure."
    ],
    "steps": [
      {
        "title": "Find the isentropic work limit",
        "content": "IF97 gives $h_1=2975.70$ kJ/kg and $s_1=7.15481$ kJ/(kg·K). At the outlet pressure with $s_{2s}=s_1$, we obtain $h_{2s}=2308.37$ kJ/kg.\n\n$$w_{t,s}=h_1-h_{2s}=667.33\\,\\mathrm{kJ/kg}.$$",
        "formulaSources": [
          {
            "label": "MS2120 UP4 2023 · Q3",
            "url": "https://drive.google.com/file/d/1mWhvoGXYNs631gH9nMCJQEWNyoDvustX/view",
            "pages": [
              1
            ],
            "note": "Data and targets follow this question in the source paper."
          },
          {
            "label": "Chapter 6 Moran.pdf",
            "url": "https://drive.google.com/file/d/1eQaTh9tSbRKvB0Ht2qaWBQgJo_qaMfKE/view",
            "pages": [
              40,
              41
            ],
            "note": "The derivation uses the law or model on these pages. Numerical results are calculations for this solution."
          },
          {
            "label": "CoolProp 8.1.0 · IAPWS-IF97",
            "url": "https://coolprop.org/fluid_properties/IF97.html",
            "note": "Supplementary IAPWS-IF97 property data, not a copy of the course tables or an official answer key."
          }
        ],
        "rationale": {
          "whyThisMethod": "The second law bounds adiabatic turbine work by the isentropic process."
        },
        "id": "termo-2023-up4-q3-s1"
      },
      {
        "title": "Compare both readings with the limit",
        "content": "The SI mass flow is 3.77994 kg/s. Maximum power is\n\n$$\\dot W_{max}=\\dot m(h_1-h_{2s})=2522.5\\,\\mathrm{kW}\\approx3382.7\\,\\mathrm{hp}.$$\n\nThe 3600 hp reading exceeds this limit. The 3060 hp reading lies below it and is physically possible.",
        "formulaSources": [
          {
            "label": "MS2120 UP4 2023 · Q3",
            "url": "https://drive.google.com/file/d/1mWhvoGXYNs631gH9nMCJQEWNyoDvustX/view",
            "pages": [
              1
            ],
            "note": "Data and targets follow this question in the source paper."
          },
          {
            "label": "Chapter 4 Moran.pdf",
            "url": "https://drive.google.com/file/d/1lUetvfzmJmnzMD-3sQwc21wGFApTmXyR/view",
            "pages": [
              17,
              18
            ],
            "note": "The derivation uses the law or model on these pages. Numerical results are calculations for this solution."
          },
          {
            "label": "Chapter 6 Moran.pdf",
            "url": "https://drive.google.com/file/d/1eQaTh9tSbRKvB0Ht2qaWBQgJo_qaMfKE/view",
            "pages": [
              40,
              41
            ],
            "note": "The derivation uses the law or model on these pages. Numerical results are calculations for this solution."
          }
        ],
        "id": "termo-2023-up4-q3-s2"
      },
      {
        "title": "Calculate efficiency and check entropy",
        "content": "Efficiency is actual power divided by the isentropic limit:\n\n$$\\eta_t=\\frac{3060}{3382.7}=0.9046.$$\n\nFor 3060 hp, the energy balance gives $h_2=2372.03$ kJ/kg. IF97 gives $s_2=7.35039$ kJ/(kg·K), so $\\dot S_{gen}=\\dot m(s_2-s_1)=0.7393$ kW/K. The positive sign supports the result. A 3600 hp reading would give negative entropy production.",
        "formulaSources": [
          {
            "label": "MS2120 UP4 2023 · Q3",
            "url": "https://drive.google.com/file/d/1mWhvoGXYNs631gH9nMCJQEWNyoDvustX/view",
            "pages": [
              1
            ],
            "note": "Data and targets follow this question in the source paper."
          },
          {
            "label": "Chapter 6 Moran.pdf",
            "url": "https://drive.google.com/file/d/1eQaTh9tSbRKvB0Ht2qaWBQgJo_qaMfKE/view",
            "pages": [
              28,
              29,
              40,
              41
            ],
            "note": "The derivation uses the law or model on these pages. Numerical results are calculations for this solution."
          },
          {
            "label": "CoolProp 8.1.0 · IAPWS-IF97",
            "url": "https://coolprop.org/fluid_properties/IF97.html",
            "note": "Supplementary IAPWS-IF97 property data, not a copy of the course tables or an official answer key."
          }
        ],
        "id": "termo-2023-up4-q3-s3"
      }
    ],
    "finalAnswer": "Choose 3060 hp. Isentropic efficiency is $\\eta_t\\approx90.46\\%$.",
    "takeaway": "Energy balance alone can produce a number that violates the second law.",
    "sourceNotes": [
      "The 2023 MS2120 UP4 covers Chapters 5 and 6. Its historical label is retained; its scope differs from the 2024 and 2025 MS2103 final exams.",
      "The source excerpt contains the opening of the problem. The statement above organizes the data and all subparts for reading; the original figure and notation remain available in the source file."
    ],
    "simulation": {
      "id": "termo-2023-up4-q3-schematic",
      "title": "System schematic",
      "caption": "The boundary and flow directions follow the analysis. The drawing is not to scale."
    },
    "exam": {
      "term": "UP4"
    },
    "tags": [
      "m05",
      "essay"
    ]
  },
  "termo-2025-up1-q1": {
    "title": "Measure R134a quality with a valve",
    "source": "UP1 2025 · Question 1",
    "known": "A small sample leaves a two-phase supply line through a valve. Downstream measurements determine its enthalpy and then the supply-line quality.",
    "statement": "A supply line carries 4 lb/s of two-phase R134a at 200 lbf/in². A small sample passes through a valve and exits at 15 lbf/in² and 70°F. (a) Derive the valve relation from the general energy balance. (b) Draw the process on p-h. (c) Find the supply-line quality. (d) Find the supply-line liquid mass flow.",
    "given": [
      "$\\dot m=4\\,\\mathrm{lb/s}$; $p_1=200\\,\\mathrm{lbf/in^2}$; $p_2=15\\,\\mathrm{lbf/in^2}$; $T_2=70^\\circ F$.",
      "Supplementary R134a properties use the same ASHRAE reference for all enthalpies."
    ],
    "asked": "(a) Valve balance; (b) p-h plot; (c) x; (d) liquid mass flow, lb/s.",
    "assumptions": [
      "The valve is steady, adiabatic, and work-free, with negligible kinetic and potential changes.",
      "The sample represents the supply-line mixture. Listed pressures are treated as absolute."
    ],
    "steps": [
      {
        "title": "Reduce the valve balance",
        "content": "The single-stream control-volume energy balance is\n\n$$\\frac{dE_{cv}}{dt}=\\dot Q-\\dot W+\\dot m\\left[h_1-h_2+\\frac{V_1^2-V_2^2}{2}+g(z_1-z_2)\\right].$$\n\nSteady operation removes storage. Insulation, no shaft, and small kinetic/potential changes give $h_1=h_2$. The pressure drop does not require constant temperature or entropy.",
        "formulaSources": [
          {
            "label": "MS2103 UP1 2025 · Q1",
            "url": "https://drive.google.com/file/d/1RNeR0Bp6G9SeSwWo2IptWk80u21pNrs4/view",
            "pages": [
              1
            ],
            "note": "Data and targets follow this question in the source paper."
          },
          {
            "label": "Chapter 4 Moran.pdf",
            "url": "https://drive.google.com/file/d/1lUetvfzmJmnzMD-3sQwc21wGFApTmXyR/view",
            "pages": [
              11,
              13,
              30
            ],
            "note": "The derivation uses the law or model on these pages. Numerical results are calculations for this solution."
          }
        ],
        "rationale": {
          "whyThisMethod": "The calorimeter uses the property preserved across the valve to connect the two states."
        },
        "id": "termo-2025-up1-q1-s1"
      },
      {
        "title": "Find the outlet-sample enthalpy",
        "content": "The $p_2,T_2$ pair lies in the superheated region. The supplementary property model gives $h_2=117.387\\,\\mathrm{Btu/lb}$. At the 200 psi supply pressure, saturation data give $h_f=54.300$ and $h_g=118.633\\,\\mathrm{Btu/lb}$. Both points have the same h on p-h; point 2 lies below point 1.",
        "formulaSources": [
          {
            "label": "MS2103 UP1 2025 · Q1",
            "url": "https://drive.google.com/file/d/1RNeR0Bp6G9SeSwWo2IptWk80u21pNrs4/view",
            "pages": [
              1
            ],
            "note": "Data and targets follow this question in the source paper."
          },
          {
            "label": "Copy of Chapter 3 Moran-TH v1.pdf",
            "url": "https://drive.google.com/file/d/1no7MayH0xkGZQKMD5dJ1A5MCqDhGPT5v/view",
            "pages": [
              5,
              7,
              12
            ],
            "note": "The derivation uses the law or model on these pages. Numerical results are calculations for this solution."
          },
          {
            "label": "CoolProp 8.1.0 · property interface",
            "url": "https://coolprop.org/coolprop/HighLevelAPI.html",
            "note": "Supplementary equation-of-state properties. Refrigerant calculations use the ASHRAE datum: saturated-liquid h and s at −40°C are zero."
          }
        ],
        "id": "termo-2025-up1-q1-s2"
      },
      {
        "title": "Determine mixture quality",
        "content": "Use the two-phase relation $h_1=h_f+x(h_g-h_f)$ with $h_1=h_2$:\n\n$$x=\\frac{117.387-54.300}{118.633-54.300}=0.98064.$$\n\nThe value lies between zero and one. About 98.06% of the mass is vapor; this does not state its volume fraction.",
        "formulaSources": [
          {
            "label": "MS2103 UP1 2025 · Q1",
            "url": "https://drive.google.com/file/d/1RNeR0Bp6G9SeSwWo2IptWk80u21pNrs4/view",
            "pages": [
              1
            ],
            "note": "Data and targets follow this question in the source paper."
          },
          {
            "label": "Copy of Chapter 3 Moran-TH v1.pdf",
            "url": "https://drive.google.com/file/d/1no7MayH0xkGZQKMD5dJ1A5MCqDhGPT5v/view",
            "pages": [
              5,
              7
            ],
            "note": "The derivation uses the law or model on these pages. Numerical results are calculations for this solution."
          },
          {
            "label": "CoolProp 8.1.0 · property interface",
            "url": "https://coolprop.org/coolprop/HighLevelAPI.html",
            "note": "Supplementary equation-of-state properties. Refrigerant calculations use the ASHRAE datum: saturated-liquid h and s at −40°C are zero."
          }
        ],
        "id": "termo-2025-up1-q1-s3"
      },
      {
        "title": "Calculate the liquid share of the main flow",
        "content": "Liquid mass fraction is $1-x$. The main line carries 4 lb/s, so\n\n$$\\dot m_f=(1-x)\\dot m=(1-0.98064)(4)=0.07746\\,\\mathrm{lb/s}.$$\n\nUse the main-line flow here. The small sampling flow is neither given nor needed.",
        "formulaSources": [
          {
            "label": "MS2103 UP1 2025 · Q1",
            "url": "https://drive.google.com/file/d/1RNeR0Bp6G9SeSwWo2IptWk80u21pNrs4/view",
            "pages": [
              1
            ],
            "note": "Data and targets follow this question in the source paper."
          },
          {
            "label": "Copy of Chapter 3 Moran-TH v1.pdf",
            "url": "https://drive.google.com/file/d/1no7MayH0xkGZQKMD5dJ1A5MCqDhGPT5v/view",
            "pages": [
              5
            ],
            "note": "The derivation uses the law or model on these pages. Numerical results are calculations for this solution."
          },
          {
            "label": "Chapter 4 Moran.pdf",
            "url": "https://drive.google.com/file/d/1lUetvfzmJmnzMD-3sQwc21wGFApTmXyR/view",
            "pages": [
              4
            ],
            "note": "The derivation uses the law or model on these pages. Numerical results are calculations for this solution."
          }
        ],
        "id": "termo-2025-up1-q1-s4"
      }
    ],
    "finalAnswer": "$x\\approx0.98064$; $\\dot m_f\\approx0.07746\\,\\mathrm{lb/s}$. The valve reduces p at constant h.",
    "takeaway": "The valve preserves enthalpy in this model, not temperature.",
    "sourceNotes": [
      "Property calculations use CoolProp HEOS R134a with the ASHRAE datum. Small differences from printed tables can change rounding.",
      "The source excerpt contains the opening of the problem. The statement above organizes the data and all subparts for reading; the original figure and notation remain available in the source file."
    ],
    "simulation": {
      "id": "termo-2025-up1-q1-schematic",
      "title": "System schematic",
      "caption": "The boundary and flow directions follow the analysis. The drawing is not to scale."
    },
    "simulations": [
      {
        "id": "termo-2025-up1-q1-ph",
        "title": "Isenthalpic relation on p-h",
        "caption": "Pressure falls from 200 to 15 psi at equal enthalpy. The line connects inlet and outlet states for the valve model."
      }
    ],
    "exam": {
      "term": "UP1"
    },
    "tags": [
      "m03",
      "essay"
    ]
  },
  "termo-2025-up1-q2": {
    "title": "Check the ideal-gas model before finding mass",
    "source": "UP1 2025 · Question 2",
    "known": "A rigid tank receives air, then the valve closes and the air cools. Mass changes during filling but stays fixed during cooling.",
    "statement": "A 1 m³ tank initially contains air at 1 MPa and 400 K. Filling stops at 5 MPa and 450 K. The tank then cools to 300 K. (a) Assess ideal-gas behavior before and after filling. (b) Find both masses. (c) Assess the ideal-gas model at the cooled state. (d) Find the final pressure.",
    "given": [
      "$V=1\\,\\mathrm{m^3}$; $p_1=1000\\,\\mathrm{kPa}$; $T_1=400\\,\\mathrm K$; $p_2=5000\\,\\mathrm{kPa}$; $T_2=450\\,\\mathrm K$; $T_3=300\\,\\mathrm K$.",
      "Supplementary air constant $R=0.287049\\,\\mathrm{kJ/(kg\\,K)}$. HEOS supplies Z; the 2% tolerance below is a stated solution choice."
    ],
    "asked": "(a,c) Ideal-gas assessment with a stated tolerance. (b) Masses in kg. (d) Pressure in kPa.",
    "assumptions": [
      "Air is uniform at each endpoint. Tank volume stays fixed.",
      "The main solution uses ideal gas after checking its error. A comparison uses HEOS; do not mix masses from the two models."
    ],
    "steps": [
      {
        "title": "Assess departure from ideal-gas behavior",
        "content": "Compressibility is $Z=pv/(RT)$, with $Z=1$ for an ideal gas. Supplementary evaluation gives $Z_1=1.00196$ and $Z_2=1.01605$. Since $m=pV/(ZRT)$, ideal-mass error relative to the property model is $Z-1$: about 0.20% and 1.60%.\n\nBoth states meet a 2% tolerance for the ideal-gas approximation. A 1% tolerance rejects state 2, so model acceptance depends on required accuracy.",
        "formulaSources": [
          {
            "label": "MS2103 UP1 2025 · Q2",
            "url": "https://drive.google.com/file/d/1RNeR0Bp6G9SeSwWo2IptWk80u21pNrs4/view",
            "pages": [
              1
            ],
            "note": "Data and targets follow this question in the source paper."
          },
          {
            "label": "Copy of Chapter 3 Moran-TH v1.pdf",
            "url": "https://drive.google.com/file/d/1no7MayH0xkGZQKMD5dJ1A5MCqDhGPT5v/view",
            "pages": [
              35,
              36
            ],
            "note": "The derivation uses the law or model on these pages. Numerical results are calculations for this solution."
          },
          {
            "label": "CoolProp Air equation of state",
            "url": "https://coolprop.org/fluid_properties/fluids/Air.html",
            "note": "Supplementary Z evaluation at the stated conditions, not an exam-table value."
          }
        ],
        "id": "termo-2025-up1-q2-s1"
      },
      {
        "title": "Calculate the two masses",
        "content": "For the ideal model,\n\n$$m_1=\\frac{1000(1)}{0.287049(400)}=8.7093\\,\\mathrm{kg},\\qquad m_2=\\frac{5000(1)}{0.287049(450)}=38.7080\\,\\mathrm{kg}.$$\n\nMass increases by 29.9987 kg. HEOS gives 8.6923 kg and 38.0967 kg instead. These pairs belong to different models and must not be interchanged.",
        "formulaSources": [
          {
            "label": "MS2103 UP1 2025 · Q2",
            "url": "https://drive.google.com/file/d/1RNeR0Bp6G9SeSwWo2IptWk80u21pNrs4/view",
            "pages": [
              1
            ],
            "note": "Data and targets follow this question in the source paper."
          },
          {
            "label": "Copy of Chapter 3 Moran-TH v1.pdf",
            "url": "https://drive.google.com/file/d/1no7MayH0xkGZQKMD5dJ1A5MCqDhGPT5v/view",
            "pages": [
              35,
              36
            ],
            "note": "The derivation uses the law or model on these pages. Numerical results are calculations for this solution."
          }
        ],
        "id": "termo-2025-up1-q2-s2"
      },
      {
        "title": "Use fixed mass during cooling",
        "content": "After closure, $m_3=m_2$ and $V_3=V_2$. In the ideal model, $p/T$ stays fixed:\n\n$$p_3=p_2\\frac{T_3}{T_2}=5000\\frac{300}{450}=3333.3\\,\\mathrm{kPa}.$$\n\nA filling energy balance is unnecessary for these endpoint masses because p, T, and V already define each state.",
        "formulaSources": [
          {
            "label": "MS2103 UP1 2025 · Q2",
            "url": "https://drive.google.com/file/d/1RNeR0Bp6G9SeSwWo2IptWk80u21pNrs4/view",
            "pages": [
              1
            ],
            "note": "Data and targets follow this question in the source paper."
          },
          {
            "label": "Copy of Chapter 3 Moran-TH v1.pdf",
            "url": "https://drive.google.com/file/d/1no7MayH0xkGZQKMD5dJ1A5MCqDhGPT5v/view",
            "pages": [
              36
            ],
            "note": "The derivation uses the law or model on these pages. Numerical results are calculations for this solution."
          },
          {
            "label": "Chapter 4 Moran.pdf",
            "url": "https://drive.google.com/file/d/1lUetvfzmJmnzMD-3sQwc21wGFApTmXyR/view",
            "pages": [
              4
            ],
            "note": "The derivation uses the law or model on these pages. Numerical results are calculations for this solution."
          }
        ],
        "rationale": {
          "whyThisMethod": "Closing the valve changes a filling problem into a fixed-mass problem."
        },
        "id": "termo-2025-up1-q2-s3"
      },
      {
        "title": "Recheck the approximation at 300 K",
        "content": "The HEOS comparison keeps its state-2 mass of 38.0967 kg. At 300 K it gives $p_3=3256.49\\,\\mathrm{kPa}$ and $Z_3=0.99262$. The cooled state itself is close to ideal, but the fully ideal process differs by 2.36% because the state-2 mass error carries forward.\n\nFor 2% accuracy across the process, use one property model consistently. For a classroom estimate with roughly 3% tolerance, 3333 kPa is acceptable when that limit is stated.",
        "formulaSources": [
          {
            "label": "MS2103 UP1 2025 · Q2",
            "url": "https://drive.google.com/file/d/1RNeR0Bp6G9SeSwWo2IptWk80u21pNrs4/view",
            "pages": [
              1
            ],
            "note": "Data and targets follow this question in the source paper."
          },
          {
            "label": "Copy of Chapter 3 Moran-TH v1.pdf",
            "url": "https://drive.google.com/file/d/1no7MayH0xkGZQKMD5dJ1A5MCqDhGPT5v/view",
            "pages": [
              35,
              36
            ],
            "note": "The derivation uses the law or model on these pages. Numerical results are calculations for this solution."
          },
          {
            "label": "CoolProp Air equation of state",
            "url": "https://coolprop.org/fluid_properties/fluids/Air.html",
            "note": "P(D,T) evaluation keeps the state-2 mass from the same model."
          }
        ],
        "id": "termo-2025-up1-q2-s4"
      }
    ],
    "finalAnswer": "Ideal model: $m_1=8.709\\,\\mathrm{kg}$, $m_2=38.708\\,\\mathrm{kg}$, $p_3=3333.3\\,\\mathrm{kPa}$. HEOS comparison: 8.692 kg, 38.097 kg, and 3256.5 kPa.",
    "takeaway": "Closeness of Z to one estimates error; it does not justify mixing models.",
    "sourceNotes": [
      "The source excerpt contains the opening of the problem. The statement above organizes the data and all subparts for reading; the original figure and notation remain available in the source file."
    ],
    "simulation": {
      "id": "termo-2025-up1-q2-schematic",
      "title": "System schematic",
      "caption": "The boundary and flow directions follow the analysis. The drawing is not to scale."
    },
    "exam": {
      "term": "UP1"
    },
    "tags": [
      "m03",
      "essay"
    ]
  },
  "termo-2025-up1-q3": {
    "title": "Check the net-work direction of a water cycle",
    "source": "UP1 2025 · Question 3",
    "known": "One kilogram of water follows two constant-volume processes, one constant-pressure process, and an isothermal process. Some states lie in the two-phase region.",
    "statement": "A 1 kg water system follows four processes. Process 1 to 2 heats the water at constant volume from 5 bar and 160°C to 10 bar. Process 2 to 3 cools it at constant pressure to saturated vapor. Process 3 to 4 cools it at constant volume to 160°C. Process 4 to 1 is isothermal expansion with $Q_{41}=815.8\\,\\mathrm{kJ}$. (a) Draw T-v and p-v. (b) Explain the p-T dependence in the two-phase region. (c) Classify it as a power or refrigeration cycle. (d) Find its appropriate performance measure. Neglect kinetic and potential effects.",
    "given": [
      "$m=1\\,\\mathrm{kg}$; $p_1=5\\,\\mathrm{bar}$; $T_1=T_4=160^\\circ C$; $p_2=p_3=10\\,\\mathrm{bar}$; $x_3=1$; $Q_{41}=815.8\\\\,\\\\mathrm{kJ}$."
    ],
    "asked": "(a) Two state diagrams; (b) property dependence; (c) net-work direction; (d) COP with the chosen cooling benefit stated.",
    "assumptions": [
      "Mass stays fixed; each process follows a uniform system pressure so boundary-work integration applies.",
      "Use real-water IF97 properties. Isothermal water behavior is not the ideal-gas isotherm.",
      "The paper specifies neither one cooling load nor two fixed reservoirs. The heat benefit used for COP must therefore be stated."
    ],
    "steps": [
      {
        "title": "Identify each state region",
        "content": "At 5 bar the saturation temperature is below 160°C, so state 1 is superheated vapor. IF97 gives $v_1=v_2=0.383660\\,\\mathrm{m^3/kg}$. At 10 bar and this volume, $T_2=562.781^\\circ C$. State 3 is saturated vapor: $T_3=179.886^\\circ C$, $v_3=v_4=0.194349\\,\\mathrm{m^3/kg}$.\n\nAt 160°C, state-4 volume lies between $v_f$ and $v_g$. Thus $p_4=p_{sat}=6.18139$ bar and $x_4=0.63211$.",
        "formulaSources": [
          {
            "label": "MS2103 UP1 2025 · Q3",
            "url": "https://drive.google.com/file/d/1RNeR0Bp6G9SeSwWo2IptWk80u21pNrs4/view",
            "pages": [
              2
            ],
            "note": "Data and targets follow this question in the source paper."
          },
          {
            "label": "Copy of Chapter 3 Moran-TH v1.pdf",
            "url": "https://drive.google.com/file/d/1no7MayH0xkGZQKMD5dJ1A5MCqDhGPT5v/view",
            "pages": [
              5,
              7,
              12
            ],
            "note": "The derivation uses the law or model on these pages. Numerical results are calculations for this solution."
          },
          {
            "label": "CoolProp 8.1.0 · IAPWS-IF97",
            "url": "https://coolprop.org/fluid_properties/IF97.html",
            "note": "Supplementary IAPWS-IF97 property data, not a copy of the course tables or an official answer key."
          }
        ],
        "id": "termo-2025-up1-q3-s1"
      },
      {
        "title": "Connect the plots to two-phase properties",
        "content": "At two-phase equilibrium, $p=p_{sat}(T)$. Knowing p and T does not determine x; another property such as v is required.\n\nOn T-v, processes 1 to 2 and 3 to 4 are vertical, while 4 to 1 is horizontal. On p-v, 2 to 3 is horizontal. Process 4 to 1 first follows the saturation plateau, then pressure falls as the water becomes superheated. The curves follow water properties and use specific rather than total volume.",
        "formulaSources": [
          {
            "label": "MS2103 UP1 2025 · Q3",
            "url": "https://drive.google.com/file/d/1RNeR0Bp6G9SeSwWo2IptWk80u21pNrs4/view",
            "pages": [
              2
            ],
            "note": "Data and targets follow this question in the source paper."
          },
          {
            "label": "Copy of Chapter 3 Moran-TH v1.pdf",
            "url": "https://drive.google.com/file/d/1no7MayH0xkGZQKMD5dJ1A5MCqDhGPT5v/view",
            "pages": [
              5,
              7
            ],
            "note": "The derivation uses the law or model on these pages. Numerical results are calculations for this solution."
          },
          {
            "label": "CoolProp 8.1.0 · IAPWS-IF97",
            "url": "https://coolprop.org/fluid_properties/IF97.html",
            "note": "Supplementary IAPWS-IF97 property data, not a copy of the course tables or an official answer key."
          }
        ],
        "id": "termo-2025-up1-q3-s2"
      },
      {
        "title": "Calculate each process heat",
        "content": "The closed-system balance gives $Q=\\Delta U+W$. At constant volume W is zero; at constant pressure $Q=\\Delta H$. IF97 data and the supplied isothermal heat give:\n\n| Process | Relation | Q (kJ) |\n| --- | --- | ---: |\n| 1 to 2 | $u_2-u_1$ | +656.969 |\n| 2 to 3 | $h_3-h_2$ | −839.057 |\n| 3 to 4 | $u_4-u_3$ | −711.366 |\n| 4 to 1 | Given in the paper | +815.800 |\n\nState 1, 2, 3, 4 values of u are 2575.548, 3232.517, 2582.771, and 1871.405 kJ/kg. All differences use one reference convention.",
        "formulaSources": [
          {
            "label": "MS2103 UP1 2025 · Q3",
            "url": "https://drive.google.com/file/d/1RNeR0Bp6G9SeSwWo2IptWk80u21pNrs4/view",
            "pages": [
              2
            ],
            "note": "Data and targets follow this question in the source paper."
          },
          {
            "label": "Copy of Chapter 2 Moran-TH v1.pdf",
            "url": "https://drive.google.com/file/d/1nEJkfX4wIVj2MOK4O9GNFtD9vAoGNgfF/view",
            "pages": [
              11,
              22
            ],
            "note": "The derivation uses the law or model on these pages. Numerical results are calculations for this solution."
          },
          {
            "label": "Copy of Chapter 3 Moran-TH v1.pdf",
            "url": "https://drive.google.com/file/d/1no7MayH0xkGZQKMD5dJ1A5MCqDhGPT5v/view",
            "pages": [
              39
            ],
            "note": "The derivation uses the law or model on these pages. Numerical results are calculations for this solution."
          },
          {
            "label": "CoolProp 8.1.0 · IAPWS-IF97",
            "url": "https://coolprop.org/fluid_properties/IF97.html",
            "note": "Supplementary IAPWS-IF97 property data, not a copy of the course tables or an official answer key."
          }
        ],
        "id": "termo-2025-up1-q3-s3"
      },
      {
        "title": "Find net work and define performance",
        "content": "The system returns to its initial state, so $\\Delta U_{cycle}=0$ and\n\n$$W_{net}=\\sum Q=-77.653\\,\\mathrm{kJ}.$$\n\nThe cycle requires work input. Of the paper’s choices, it is a reversed/refrigeration cycle rather than a power cycle. If all absorbed heat counts as cooling benefit,\n\n$$\\mathrm{COP}_{\\Sigma Q_{in}}=\\frac{656.969+815.800}{77.653}=18.9659.$$\n\nIf the cooling load supplies heat only during process 4 to 1, $\\mathrm{COP}_{41}=815.8/77.653=10.5057$. The paper does not define that load, so state the definition when reporting COP. A negative thermal efficiency is not a power-cycle performance measure.",
        "formulaSources": [
          {
            "label": "MS2103 UP1 2025 · Q3",
            "url": "https://drive.google.com/file/d/1RNeR0Bp6G9SeSwWo2IptWk80u21pNrs4/view",
            "pages": [
              2
            ],
            "note": "Data and targets follow this question in the source paper."
          },
          {
            "label": "Copy of Chapter 2 Moran-TH v1.pdf",
            "url": "https://drive.google.com/file/d/1nEJkfX4wIVj2MOK4O9GNFtD9vAoGNgfF/view",
            "pages": [
              33
            ],
            "note": "The derivation uses the law or model on these pages. Numerical results are calculations for this solution."
          },
          {
            "label": "CoolProp 8.1.0 · IAPWS-IF97",
            "url": "https://coolprop.org/fluid_properties/IF97.html",
            "note": "Supplementary IAPWS-IF97 property data, not a copy of the course tables or an official answer key."
          }
        ],
        "rationale": {
          "whyThisMethod": "Net-work sign classifies the cycle; the chosen heat benefit defines the COP numerator."
        },
        "id": "termo-2025-up1-q3-s4"
      }
    ],
    "finalAnswer": "$W_{net}=-77.653\\,\\mathrm{kJ}$, so work input is 77.653 kJ. COP counting all absorbed heat is about 18.966; COP counting only the process-4-to-1 load is about 10.506.",
    "takeaway": "Define the useful heat boundary before giving COP for a cycle with several heat-input processes.",
    "sourceNotes": [
      "The source excerpt contains the opening of the problem. The statement above organizes the data and all subparts for reading; the original figure and notation remain available in the source file."
    ],
    "simulation": {
      "id": "termo-2025-up1-q3-schematic",
      "title": "System schematic",
      "caption": "The boundary and flow directions follow the analysis. The drawing is not to scale."
    },
    "simulations": [
      {
        "id": "termo-2025-up1-q3-pv",
        "title": "Water cycle on p-v",
        "caption": "Process curves use IF97 and the stated process constraints. Dashed lines show the visible saturation boundaries, not an extra process."
      },
      {
        "id": "termo-2025-up1-q3-tv",
        "title": "Water cycle on T-v",
        "caption": "Process curves use IF97 and the stated process constraints. Dashed lines show the visible saturation boundaries, not an extra process."
      }
    ],
    "exam": {
      "term": "UP1"
    },
    "tags": [
      "m03",
      "essay"
    ]
  },
  "termo-2025-up2-q1": {
    "title": "Screen turbine exit states using entropy",
    "source": "UP2 2025 · Question 1",
    "known": "Steam expands through an adiabatic turbine. Two proposed outlets share the final pressure but may not both satisfy the second law.",
    "statement": "Water enters a steady turbine at 3 MPa and 400°C and exits at 1 bar. Neglect heat transfer and kinetic/potential changes. Evaluate two outlets: (a) 90% quality; (b) saturated vapor. Use entropy balance to decide whether each is possible. For a possible case, find specific work and isentropic efficiency.",
    "given": [
      "$p_1=3\\,\\mathrm{MPa}$; $T_1=400^\\circ C$; $p_2=1\\,\\mathrm{bar}$; $x_{2a}=0.90$; $x_{2b}=1$."
    ],
    "asked": "Entropy-based feasibility for both cases; work and efficiency for physically possible cases.",
    "assumptions": [
      "A steady, adiabatic turbine has one inlet and one outlet, with negligible kinetic and potential changes.",
      "The isentropic reference uses the same inlet state and outlet pressure."
    ],
    "steps": [
      {
        "title": "Start with entropy balance",
        "content": "The general entropy balance is\n\n$$\\frac{dS_{cv}}{dt}=\\sum_j\\frac{\\dot Q_j}{T_j}+\\dot m s_1-\\dot m s_2+\\dot S_{gen}.$$\n\nSteady adiabatic operation gives $s_{gen}=s_2-s_1\\ge0$. IF97 inlet data are $h_1=3231.571\\,\\mathrm{kJ/kg}$ and $s_1=6.923259\\,\\mathrm{kJ/(kg\\,K)}$.",
        "formulaSources": [
          {
            "label": "MS2103 UP2 2025 · Q1",
            "url": "https://drive.google.com/file/d/1HYJDUc8aG11Sc_KQIx-zderxI4sNb6ci/view",
            "pages": [
              1
            ],
            "note": "Data and targets follow this question in the source paper."
          },
          {
            "label": "Chapter 6 Moran.pdf",
            "url": "https://drive.google.com/file/d/1eQaTh9tSbRKvB0Ht2qaWBQgJo_qaMfKE/view",
            "pages": [
              28,
              29
            ],
            "note": "The derivation uses the law or model on these pages. Numerical results are calculations for this solution."
          },
          {
            "label": "CoolProp 8.1.0 · IAPWS-IF97",
            "url": "https://coolprop.org/fluid_properties/IF97.html",
            "note": "Supplementary IAPWS-IF97 property data, not a copy of the course tables or an official answer key."
          }
        ],
        "rationale": {
          "whyThisMethod": "The second law rejects a state requiring negative entropy production."
        },
        "id": "termo-2025-up2-q1-s1"
      },
      {
        "title": "Check the 90% quality case",
        "content": "At 1 bar and x=0.90, IF97 gives $s_{2a}=6.753182\\,\\mathrm{kJ/(kg\\,K)}$. Thus\n\n$$s_{gen,a}=6.753182-6.923259=-0.170077\\,\\mathrm{kJ/(kg\\,K)}.$$\n\nCase (a) is impossible under the stated model. Energy balance alone would give 782.373 kJ/kg, but that requires 108.82% isentropic efficiency. Do not accept that work as a real turbine result.",
        "formulaSources": [
          {
            "label": "MS2103 UP2 2025 · Q1",
            "url": "https://drive.google.com/file/d/1HYJDUc8aG11Sc_KQIx-zderxI4sNb6ci/view",
            "pages": [
              1
            ],
            "note": "Data and targets follow this question in the source paper."
          },
          {
            "label": "Copy of Chapter 3 Moran-TH v1.pdf",
            "url": "https://drive.google.com/file/d/1no7MayH0xkGZQKMD5dJ1A5MCqDhGPT5v/view",
            "pages": [
              5
            ],
            "note": "The derivation uses the law or model on these pages. Numerical results are calculations for this solution."
          },
          {
            "label": "Chapter 6 Moran.pdf",
            "url": "https://drive.google.com/file/d/1eQaTh9tSbRKvB0Ht2qaWBQgJo_qaMfKE/view",
            "pages": [
              28,
              29,
              40
            ],
            "note": "The derivation uses the law or model on these pages. Numerical results are calculations for this solution."
          },
          {
            "label": "CoolProp 8.1.0 · IAPWS-IF97",
            "url": "https://coolprop.org/fluid_properties/IF97.html",
            "note": "Supplementary IAPWS-IF97 property data, not a copy of the course tables or an official answer key."
          }
        ],
        "id": "termo-2025-up2-q1-s2"
      },
      {
        "title": "Check saturated vapor and calculate its work",
        "content": "At 1 bar and x=1, $s_{2b}=7.358807\\,\\mathrm{kJ/(kg\\,K)}$. Specific entropy production is positive at $0.435547\\,\\mathrm{kJ/(kg\\,K)}$, so case (b) is possible.\n\nEnergy balance gives $w_t=h_1-h_2$. With $h_{2b}=2674.950\\,\\mathrm{kJ/kg}$,\n\n$$w_{t,b}=3231.571-2674.950=556.621\\,\\mathrm{kJ/kg}.$$",
        "formulaSources": [
          {
            "label": "MS2103 UP2 2025 · Q1",
            "url": "https://drive.google.com/file/d/1HYJDUc8aG11Sc_KQIx-zderxI4sNb6ci/view",
            "pages": [
              1
            ],
            "note": "Data and targets follow this question in the source paper."
          },
          {
            "label": "Chapter 4 Moran.pdf",
            "url": "https://drive.google.com/file/d/1lUetvfzmJmnzMD-3sQwc21wGFApTmXyR/view",
            "pages": [
              13,
              18
            ],
            "note": "The derivation uses the law or model on these pages. Numerical results are calculations for this solution."
          },
          {
            "label": "Chapter 6 Moran.pdf",
            "url": "https://drive.google.com/file/d/1eQaTh9tSbRKvB0Ht2qaWBQgJo_qaMfKE/view",
            "pages": [
              28,
              29
            ],
            "note": "The derivation uses the law or model on these pages. Numerical results are calculations for this solution."
          },
          {
            "label": "CoolProp 8.1.0 · IAPWS-IF97",
            "url": "https://coolprop.org/fluid_properties/IF97.html",
            "note": "Supplementary IAPWS-IF97 property data, not a copy of the course tables or an official answer key."
          }
        ],
        "id": "termo-2025-up2-q1-s3"
      },
      {
        "title": "Compare with the isentropic state",
        "content": "At 1 bar and $s_{2s}=s_1$, IF97 gives $h_{2s}=2512.605\\,\\mathrm{kJ/kg}$. Therefore,\n\n$$\\eta_t=\\frac{h_1-h_{2b}}{h_1-h_{2s}}=\\frac{556.621}{718.966}=0.77420.$$\n\nOn T-s, case (a) lies left of the isentropic line and case (b) lies right. Both share the saturation temperature of about 99.606°C.",
        "formulaSources": [
          {
            "label": "MS2103 UP2 2025 · Q1",
            "url": "https://drive.google.com/file/d/1HYJDUc8aG11Sc_KQIx-zderxI4sNb6ci/view",
            "pages": [
              1
            ],
            "note": "Data and targets follow this question in the source paper."
          },
          {
            "label": "Chapter 6 Moran.pdf",
            "url": "https://drive.google.com/file/d/1eQaTh9tSbRKvB0Ht2qaWBQgJo_qaMfKE/view",
            "pages": [
              40,
              41
            ],
            "note": "The derivation uses the law or model on these pages. Numerical results are calculations for this solution."
          },
          {
            "label": "CoolProp 8.1.0 · IAPWS-IF97",
            "url": "https://coolprop.org/fluid_properties/IF97.html",
            "note": "Supplementary IAPWS-IF97 property data, not a copy of the course tables or an official answer key."
          }
        ],
        "id": "termo-2025-up2-q1-s4"
      }
    ],
    "finalAnswer": "(a) Impossible because $s_{gen}<0$. (b) Possible; $w_t=556.62\\,\\mathrm{kJ/kg}$ and $\\eta_t=77.42\\%$.",
    "takeaway": "Check process feasibility before reporting work as a physical result.",
    "sourceNotes": [
      "The source excerpt contains the opening of the problem. The statement above organizes the data and all subparts for reading; the original figure and notation remain available in the source file."
    ],
    "simulation": {
      "id": "termo-2025-up2-q1-schematic",
      "title": "System schematic",
      "caption": "The boundary and flow directions follow the analysis. The drawing is not to scale."
    },
    "simulations": [
      {
        "id": "termo-2025-up2-q1-ts",
        "title": "Two candidate outlet states on T-s",
        "caption": "State 2a lies left of 2s and requires entropy to decrease in the adiabatic turbine. State 2b lies right and satisfies the entropy bound. The vertical line is only the isentropic reference."
      }
    ],
    "exam": {
      "term": "UP2"
    },
    "tags": [
      "m05",
      "essay"
    ]
  },
  "termo-2025-up2-q2": {
    "title": "Compressor work and exergy with variable specific heat",
    "source": "UP2 2025 · Question 2",
    "known": "The compressor raises air pressure, temperature, and speed. Work input must supply both the enthalpy and kinetic-energy increases.",
    "statement": "Air enters a steady adiabatic compressor at 320 K, 1.5 bar, and 70 m/s. It exits at 550 K, 6 bar, and 150 m/s. Use an ideal gas with variable specific heat. The environment is 300 K and 1 bar; neglect potential energy. (a) Draw T-s. (b) Find actual work. (c) Find exergy destruction. (d) Find exergetic efficiency. The paper says “power/rate” but asks for kJ/kg; without mass flow, the results are specific quantities.",
    "given": [
      "$T_1=320\\,K$; $p_1=150\\,kPa$; $V_1=70\\,m/s$; $T_2=550\\,K$; $p_2=600\\,kPa$; $V_2=150\\,m/s$; $T_0=300\\,K$; $p_0=100\\,kPa$.",
      "Supplementary ideal-gas data: Δh=234.5348 kJ/kg; Δs=0.1535276 kJ/(kg·K), calculated with temperature-dependent specific heat."
    ],
    "asked": "T-s with entropy-change direction; work and exergy destruction in kJ/kg; exergetic efficiency.",
    "assumptions": [
      "Steady and adiabatic, with one inlet and outlet. Respect the requested variable-specific-heat model.",
      "Neglect potential energy but retain kinetic energy because both velocities are supplied.",
      "Exergetic efficiency is the flow-exergy increase divided by work input."
    ],
    "steps": [
      {
        "title": "Find property changes with cp(T)",
        "content": "For an ideal gas with variable specific heat,\n\n$$\\Delta h=\\int_{T_1}^{T_2}c_p(T)\\,dT,$$\n\n$$\\Delta s=\\int_{T_1}^{T_2}\\frac{c_p(T)}{T}\\,dT-R\\ln\\frac{p_2}{p_1}.$$\n\nSupplementary ideal-gas data give $\\Delta h=234.5348\\,\\mathrm{kJ/kg}$ and $\\Delta s=0.1535276\\,\\mathrm{kJ/(kg\\,K)}$. Entropy rises, so state 2 lies above and right of state 1 on T-s. Two endpoint states do not determine the compressor’s full internal path.",
        "formulaSources": [
          {
            "label": "MS2103 UP2 2025 · Q2",
            "url": "https://drive.google.com/file/d/1HYJDUc8aG11Sc_KQIx-zderxI4sNb6ci/view",
            "pages": [
              1
            ],
            "note": "Data and targets follow this question in the source paper."
          },
          {
            "label": "Copy of Chapter 3 Moran-TH v1.pdf",
            "url": "https://drive.google.com/file/d/1no7MayH0xkGZQKMD5dJ1A5MCqDhGPT5v/view",
            "pages": [
              39,
              41
            ],
            "note": "The derivation uses the law or model on these pages. Numerical results are calculations for this solution."
          },
          {
            "label": "Chapter 6 Moran.pdf",
            "url": "https://drive.google.com/file/d/1eQaTh9tSbRKvB0Ht2qaWBQgJo_qaMfKE/view",
            "pages": [
              12,
              13
            ],
            "note": "The derivation uses the law or model on these pages. Numerical results are calculations for this solution."
          },
          {
            "label": "CoolProp 8.1.0 · ideal-gas properties",
            "url": "https://coolprop.org/coolprop/IdealGas.html",
            "note": "Supplementary ideal-gas h(T), u(T), and s data. Take property differences within one reference convention."
          }
        ],
        "id": "termo-2025-up2-q2-s1"
      },
      {
        "title": "Retain the kinetic-energy increase",
        "content": "The steady adiabatic energy balance gives\n\n$$w_{in}=h_2-h_1+\\frac{V_2^2-V_1^2}{2000}.$$\n\nThe denominator combines the factor one-half with conversion from J/kg to kJ/kg. Thus $\\Delta ke=(150^2-70^2)/2000=8.800\\,\\mathrm{kJ/kg}$ and $w_{in}=243.3348\\,\\mathrm{kJ/kg}$.",
        "formulaSources": [
          {
            "label": "MS2103 UP2 2025 · Q2",
            "url": "https://drive.google.com/file/d/1HYJDUc8aG11Sc_KQIx-zderxI4sNb6ci/view",
            "pages": [
              1
            ],
            "note": "Data and targets follow this question in the source paper."
          },
          {
            "label": "Chapter 4 Moran.pdf",
            "url": "https://drive.google.com/file/d/1lUetvfzmJmnzMD-3sQwc21wGFApTmXyR/view",
            "pages": [
              13,
              20
            ],
            "note": "The derivation uses the law or model on these pages. Numerical results are calculations for this solution."
          }
        ],
        "rationale": {
          "whyThisMethod": "The shaft also accelerates the flow. Dropping velocity terms would understate required work."
        },
        "id": "termo-2025-up2-q2-s2"
      },
      {
        "title": "Find destroyed exergy",
        "content": "The adiabatic entropy balance gives $s_{gen}=s_2-s_1$. Destroyed exergy per kg is\n\n$$e_D=T_0s_{gen}=300(0.1535276)=46.0583\\,\\mathrm{kJ/kg}.$$\n\nThe positive result satisfies the second law. Without $\\dot m$, we cannot turn it into kW.",
        "formulaSources": [
          {
            "label": "MS2103 UP2 2025 · Q2",
            "url": "https://drive.google.com/file/d/1HYJDUc8aG11Sc_KQIx-zderxI4sNb6ci/view",
            "pages": [
              1
            ],
            "note": "Data and targets follow this question in the source paper."
          },
          {
            "label": "Chapter 6 Moran.pdf",
            "url": "https://drive.google.com/file/d/1eQaTh9tSbRKvB0Ht2qaWBQgJo_qaMfKE/view",
            "pages": [
              28,
              29
            ],
            "note": "The derivation uses the law or model on these pages. Numerical results are calculations for this solution."
          }
        ],
        "id": "termo-2025-up2-q2-s3"
      },
      {
        "title": "Compare the exergy benefit with work",
        "content": "The flow-exergy change follows the equation printed on the paper:\n\n$$\\Delta e_f=\\Delta h-T_0\\Delta s+\\Delta ke=w_{in}-e_D=197.2765\\,\\mathrm{kJ/kg}.$$\n\nTherefore,\n\n$$\\eta_{ex}=\\frac{\\Delta e_f}{w_{in}}=1-\\frac{46.0583}{243.3348}=0.81072.$$\n\nReference pressure p0 cancels when the two flow exergies are subtracted. Reference temperature T0 still weights the entropy term.",
        "formulaSources": [
          {
            "label": "MS2103 UP2 2025 · Q2",
            "url": "https://drive.google.com/file/d/1HYJDUc8aG11Sc_KQIx-zderxI4sNb6ci/view",
            "pages": [
              1
            ],
            "note": "Data and targets follow this question in the source paper."
          },
          {
            "label": "Chapter 6 Moran.pdf",
            "url": "https://drive.google.com/file/d/1eQaTh9tSbRKvB0Ht2qaWBQgJo_qaMfKE/view",
            "pages": [
              28,
              29
            ],
            "note": "The derivation uses the law or model on these pages. Numerical results are calculations for this solution."
          },
          {
            "label": "CoolProp 8.1.0 · ideal-gas properties",
            "url": "https://coolprop.org/coolprop/IdealGas.html",
            "note": "Supplementary ideal-gas h(T), u(T), and s data. Take property differences within one reference convention."
          }
        ],
        "id": "termo-2025-up2-q2-s4"
      }
    ],
    "finalAnswer": "$w_{in}=243.33\\,\\mathrm{kJ/kg}$; $e_D=46.06\\,\\mathrm{kJ/kg}$; $\\eta_{ex}=81.07\\%$.",
    "takeaway": "The unit kJ/kg denotes a per-mass quantity. Power needs one more mass-flow factor.",
    "sourceNotes": [
      "The folder lacks the full ideal-gas property appendix. Property differences use the ideal-gas part of the CoolProp Air model, not constant cp.",
      "The source excerpt contains the opening of the problem. The statement above organizes the data and all subparts for reading; the original figure and notation remain available in the source file."
    ],
    "simulation": {
      "id": "termo-2025-up2-q2-schematic",
      "title": "System schematic",
      "caption": "The boundary and flow directions follow the analysis. The drawing is not to scale."
    },
    "simulations": [
      {
        "id": "termo-2025-up2-q2-ts",
        "title": "Compressor state change on T-s",
        "caption": "The entropy axis takes s₁ as zero. Only the endpoints are known; the plot does not assume a straight internal path."
      }
    ],
    "exam": {
      "term": "UP2"
    },
    "tags": [
      "m06",
      "essay"
    ]
  },
  "termo-2025-up2-q3": {
    "title": "Heat pump, electric heater, and air conditioner",
    "source": "UP2 2025 · Question 3",
    "known": "A heat pump heats a dwelling. Electrical work supplies only part of the delivered heat; the device transfers the rest from outdoors.",
    "statement": "A heat pump supplies 30000 Btu/h to a dwelling at 68°F when outdoors is 35°F. Input is 5 hp. (a) Find minimum theoretical power and assess whether 5 hp is enough. (b) Find equivalent electrical-resistance heating power and explain the difference. (c) With indoor and outdoor temperatures reversed in summer, find actual and maximum AC COP and compare with heating COP.",
    "given": [
      "$\\dot Q_H=30000\\,\\mathrm{Btu/h}$; $\\dot W_{in}=5\\,\\mathrm{hp}$; $T_H=68^\\circ F=527.67^\\circ R$; $T_C=35^\\circ F=494.67^\\circ R$.",
      "Conversion: 1 hp=2544.43358 Btu/h=0.745699872 kW."
    ],
    "asked": "Minimum power, feasibility of 5 hp, resistance-heater power, and heating/cooling COP values.",
    "assumptions": [
      "Steady cyclic operation between two reservoirs. The best limit is a reversible cycle.",
      "The resistance heater turns all input power into room heat, with no outward losses.",
      "For actual AC COP, retain the same cycle with the same QH and W between the same reservoir temperatures. A different load or equipment performance requires new data."
    ],
    "steps": [
      {
        "title": "Find the reversible limit using absolute temperatures",
        "content": "A reversible heat pump has\n\n$$\\mathrm{COP}_{HP,max}=\\frac{T_H}{T_H-T_C}=\\frac{527.67}{33}=15.99.$$\n\nMinimum power is\n\n$$\\dot W_{min}=\\frac{30000}{15.99}=1876.17\\,\\mathrm{Btu/h}=0.73736\\,\\mathrm{hp}.$$\n\nFive hp exceeds the minimum, so operation is thermodynamically possible. That bound does not guarantee every real device can meet the load.",
        "formulaSources": [
          {
            "label": "MS2103 UP2 2025 · Q3",
            "url": "https://drive.google.com/file/d/1HYJDUc8aG11Sc_KQIx-zderxI4sNb6ci/view",
            "pages": [
              1
            ],
            "note": "Data and targets follow this question in the source paper."
          },
          {
            "label": "Chapter 5 Moran.pdf",
            "url": "https://drive.google.com/file/d/1OxaT7GGoaTS-H1VI1rowju5D28buJPAb/view",
            "pages": [
              24,
              26
            ],
            "note": "The derivation uses the law or model on these pages. Numerical results are calculations for this solution."
          }
        ],
        "rationale": {
          "whyThisMethod": "Carnot temperature ratios require an absolute scale, not Fahrenheit values directly."
        },
        "id": "termo-2025-up2-q3-s1"
      },
      {
        "title": "Compare heat-pump and resistance heating",
        "content": "Five hp equals 12722.168 Btu/h. Actual heating COP is\n\n$$\\mathrm{COP}_{HP}=\\frac{30000}{12722.168}=2.35809.$$\n\nA resistance heater transfers no heat from outdoors. For the same load it needs $\\dot W_{el}=30000\\,\\mathrm{Btu/h}=8.79213\\,\\mathrm{kW}=11.7904\\,\\mathrm{hp}$. The heat pump uses 3.72850 kW and draws the remaining 17277.832 Btu/h from outdoors.",
        "formulaSources": [
          {
            "label": "MS2103 UP2 2025 · Q3",
            "url": "https://drive.google.com/file/d/1HYJDUc8aG11Sc_KQIx-zderxI4sNb6ci/view",
            "pages": [
              1
            ],
            "note": "Data and targets follow this question in the source paper."
          },
          {
            "label": "Copy of Chapter 2 Moran-TH v1.pdf",
            "url": "https://drive.google.com/file/d/1nEJkfX4wIVj2MOK4O9GNFtD9vAoGNgfF/view",
            "pages": [
              33
            ],
            "note": "The derivation uses the law or model on these pages. Numerical results are calculations for this solution."
          },
          {
            "label": "Chapter 5 Moran.pdf",
            "url": "https://drive.google.com/file/d/1OxaT7GGoaTS-H1VI1rowju5D28buJPAb/view",
            "pages": [
              26
            ],
            "note": "The derivation uses the law or model on these pages. Numerical results are calculations for this solution."
          }
        ],
        "id": "termo-2025-up2-q3-s2"
      },
      {
        "title": "Change the useful output from heating to cooling",
        "content": "For the same cycle, energy balance $Q_H=Q_C+W$ gives\n\n$$\\mathrm{COP}_R=\\frac{Q_C}{W}=\\frac{Q_H}{W}-1=1.35809.$$\n\nThe reversible AC limit is\n\n$$\\mathrm{COP}_{R,max}=\\frac{T_C}{T_H-T_C}=\\frac{494.67}{33}=14.99.$$\n\nCooling COP is one less than heating COP for the same cycle. If summer instead requires a 30000 Btu/h cooling load, the paper has not supplied actual power or COP for that new load.",
        "formulaSources": [
          {
            "label": "MS2103 UP2 2025 · Q3",
            "url": "https://drive.google.com/file/d/1HYJDUc8aG11Sc_KQIx-zderxI4sNb6ci/view",
            "pages": [
              1
            ],
            "note": "Data and targets follow this question in the source paper."
          },
          {
            "label": "Chapter 5 Moran.pdf",
            "url": "https://drive.google.com/file/d/1OxaT7GGoaTS-H1VI1rowju5D28buJPAb/view",
            "pages": [
              26
            ],
            "note": "The derivation uses the law or model on these pages. Numerical results are calculations for this solution."
          },
          {
            "label": "Copy of Chapter 2 Moran-TH v1.pdf",
            "url": "https://drive.google.com/file/d/1nEJkfX4wIVj2MOK4O9GNFtD9vAoGNgfF/view",
            "pages": [
              33
            ],
            "note": "The derivation uses the law or model on these pages. Numerical results are calculations for this solution."
          }
        ],
        "id": "termo-2025-up2-q3-s3"
      }
    ],
    "finalAnswer": "$\\dot W_{min}=0.7374\\,hp$; 5 hp meets the minimum bound. Resistance heating needs 8.792 kW. $\\mathrm{COP}_{HP}=2.3581$, maximum 15.99. For the same cycle, $\\mathrm{COP}_R=1.3581$, maximum 14.99.",
    "takeaway": "COP comparison requires a stated cycle and useful heat transfer.",
    "sourceNotes": [
      "The source excerpt contains the opening of the problem. The statement above organizes the data and all subparts for reading; the original figure and notation remain available in the source file."
    ],
    "simulation": {
      "id": "termo-2025-up2-q3-schematic",
      "title": "System schematic",
      "caption": "The boundary and flow directions follow the analysis. The drawing is not to scale."
    },
    "exam": {
      "term": "UP2"
    },
    "tags": [
      "m05",
      "essay"
    ]
  }
};
export const foundationTranslations: Record<string, LessonTranslation> = Object.fromEntries(
  Object.entries(english).map(([id, value]) => [id, textOverlay(value) as LessonTranslation]),
);
