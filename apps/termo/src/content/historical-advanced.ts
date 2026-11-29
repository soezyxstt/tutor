import type { LessonTranslation, ProblemItem } from '@tutor/core';

// Historical exam text is separate from source-grounded worked solutions.
export const advancedProblems: ProblemItem[] = [
  {
    "id": "termo-2024-up4-q1",
    "kind": "problem",
    "slug": "termo-2024-up4-q1",
    "title": "Dalton, kondensat AC, dan suhu nyala adiabatik",
    "source": "UAS / UP4 2024 · Soal 1",
    "sourceDetails": {
      "url": "https://drive.google.com/file/d/1vTXKq8annPXhD4Bms9rmE5-cxe5PEyeR/view",
      "file": "UAS_Termo_2024.jpg",
      "pages": [
        1
      ],
      "original": "1. (10%) Theoretical understanding assessment\na. What is Dalton’s Model, and how is it applied to analyze gas mixtures?\nb. In an air conditioning system, condensation occurs in the condensate drain line. Explain the thermodynamic processes in the cooling cycle that lead to condensate formation.\nc. What is the adiabatic flame temperature, and how is it calculated for an ideal combustion process? Why is it important for analyzing the combustion process?",
      "originalLanguage": "en",
      "references": [
        {
          "url": "https://drive.google.com/file/d/1Byx8orxljiD5ricgGc7N4NTAvr_K3Q8o/view",
          "title": "Chapter 12 Moran.pdf",
          "pages": [
            6,
            8,
            9
          ]
        },
        {
          "url": "https://drive.google.com/file/d/1Byx8orxljiD5ricgGc7N4NTAvr_K3Q8o/view",
          "title": "Chapter 12 Moran.pdf",
          "pages": [
            21,
            22,
            37
          ]
        },
        {
          "url": "https://drive.google.com/file/d/1mi2OLPwJ8UFxyp0QEwIBSIezUXPvS47g/view",
          "title": "Chapter 13 Moran.pdf",
          "pages": [
            13,
            15,
            31,
            32
          ]
        },
        {
          "url": "https://drive.google.com/file/d/1mi2OLPwJ8UFxyp0QEwIBSIezUXPvS47g/view",
          "title": "Chapter 13 Moran.pdf",
          "pages": [
            35
          ]
        }
      ]
    },
    "sourceNotes": [
      "Folder sumber menamai paket ini 2024. Header mencetak 7 Januari 2024, tetapi catatan pada foto menulis 7 Januari 2025. Katalog memakai tahun paket 2024 dan menyimpan kedua bukti tanggal."
    ],
    "analysisFormat": "thermal-fluid",
    "known": "Soal menguji tiga pilihan model: campuran gas, pendinginan udara lembap, dan pembakaran tanpa kalor keluar.",
    "assumptions": [
      "Dalton berlaku saat campuran dan tiap komponen mendekati gas ideal.",
      "Udara AC mendingin pada tekanan hampir tetap; uap dapat berubah menjadi cair.",
      "Suhu nyala dihitung untuk reaktor tunak adiabatik tanpa kerja, dengan komposisi produk yang dinyatakan."
    ],
    "exam": {
      "term": "UAS",
      "year": 2024,
      "number": 1
    },
    "difficulty": "menengah",
    "estimatedMinutes": 25,
    "tags": [
      "m11",
      "up4",
      "essay"
    ],
    "statement": "a. Jelaskan model Dalton dan pemakaiannya untuk campuran gas.\n\nb. Jelaskan proses termal yang membentuk kondensat pada sistem AC. Naskah menyebut kondensasi pada pipa buang kondensat.\n\nc. Jelaskan suhu nyala adiabatik, cara menghitungnya pada pembakaran ideal, dan kegunaannya.",
    "given": [
      "Tidak ada data angka. Pilih batas sistem untuk setiap bagian.",
      "Definisikan $y_i=n_i/n$, $p_i$ tekanan parsial, dan $T_{dp}$ suhu titik embun."
    ],
    "asked": "a. Model campuran. b. Mekanisme kondensat. c. Definisi, neraca, dan batas suhu nyala.",
    "simulation": {
      "id": "termo-2024-up4-q1-scheme",
      "type": "thermo-schematic",
      "title": "Skema sistem dan titik keadaan",
      "caption": "Skema pendinginan: udara lembap masuk → koil dingin → udara lebih kering keluar, sementara air cair menuju saluran buang. Batas reaktor adiabatik pada bagian c tidak bertukar kalor dengan sekitar.",
      "params": [],
      "playback": false,
      "data": {
        "kind": "dehumidifier"
      }
    },
    "steps": [
      {
        "id": "s1",
        "title": "Gunakan tekanan parsial Dalton",
        "content": "Kita memperlakukan tiap gas seolah mengisi seluruh volume campuran pada suhu yang sama. Tekanan yang disumbangkan komponen $i$ disebut **tekanan parsial**.\n\n$$p_i=y_i p,\\qquad p=\\sum_i p_i,\\qquad y_i=\\frac{n_i}{\\sum_j n_j}.$$\n\nUntuk gas ideal, $U=\\sum_i n_i\\bar u_i(T)$ dan $H=\\sum_i n_i\\bar h_i(T)$. Entropi setiap komponen harus memakai $T$ dan $p_i$, sehingga kita tidak mengabaikan pengaruh pencampuran.",
        "formulaSources": [
          {
            "label": "Chapter 12 Moran.pdf",
            "url": "https://drive.google.com/file/d/1Byx8orxljiD5ricgGc7N4NTAvr_K3Q8o/view",
            "pages": [
              6,
              8,
              9
            ],
            "note": "Model Dalton dan penjumlahan sifat campuran tertulis pada materi."
          }
        ],
        "checkpoint": {
          "prompt": "Komponen gas ideal memakai volume yang mana?",
          "options": [
            {
              "id": "a",
              "label": "Seluruh volume campuran",
              "feedback": "Benar. Komponen menempati ruang yang sama dan memberi tekanan parsial."
            },
            {
              "id": "b",
              "label": "Hanya fraksi volumenya sebagai ruang terpisah",
              "feedback": "Dalton tidak membagi wadah menjadi ruang fisik terpisah.",
              "misconceptionTag": "model-choice"
            }
          ],
          "correctOptionId": "a"
        }
      },
      {
        "id": "s2",
        "title": "Ikuti udara sampai titik embun",
        "content": "Koil mengambil kalor dari udara lembap. Sebelum mencapai titik embun, suhu turun dengan rasio kelembapan $\\omega$ hampir tetap. Kondensasi mulai saat tekanan uap memenuhi $p_v=p_{sat}(T)$.\n\nJika permukaan koil lebih dingin daripada $T_{dp}$, sebagian uap menjadi air cair. Udara keluar memiliki $\\omega$ lebih kecil. Air cair berkumpul pada penampung lalu mengalir melalui pipa buang. Dalam operasi biasa, koil membentuk kondensat; pipa buang terutama mengalirkannya.",
        "formulaSources": [
          {
            "label": "Chapter 12 Moran.pdf",
            "url": "https://drive.google.com/file/d/1Byx8orxljiD5ricgGc7N4NTAvr_K3Q8o/view",
            "pages": [
              21,
              22,
              37
            ],
            "note": "Titik embun serta pendinginan dengan dehumidifikasi berasal dari materi. Kalimat tentang saluran buang memperjelas lokasi proses pada soal."
          }
        ]
      },
      {
        "id": "s3",
        "title": "Tutup neraca reaktor adiabatik",
        "content": "**Suhu nyala adiabatik** adalah suhu produk saat reaksi berlangsung tanpa kalor keluar, untuk keadaan reaktan dan model produk yang dipilih. Untuk reaktor tunak tanpa kerja,\n$$\\sum_R n_i(\\bar h_{f,i}^{\\circ}+\\Delta\\bar h_i)=\\sum_P n_j(\\bar h_{f,j}^{\\circ}+\\Delta\\bar h_j(T_{ad})).$$\n\nPertama, setarakan atom dan tentukan jumlah udara. Kedua, gunakan entalpi pembentukan serta perubahan entalpi terhadap suhu. Ketiga, cari $T_{ad}$ yang menutup neraca. Kita tidak cukup memakai $mc_p\\Delta T$ tanpa energi reaksi.",
        "formulaSources": [
          {
            "label": "Chapter 13 Moran.pdf",
            "url": "https://drive.google.com/file/d/1mi2OLPwJ8UFxyp0QEwIBSIezUXPvS47g/view",
            "pages": [
              13,
              15,
              31,
              32
            ],
            "note": "Definisi entalpi pembentukan dan cara menentukan suhu nyala berasal dari bagian pembakaran materi."
          }
        ],
        "rationale": {
          "whyThisMethod": "Reaktan berubah jenis menjadi produk, jadi datum entalpi tiap zat harus saling konsisten."
        }
      },
      {
        "id": "s4",
        "title": "Nyatakan kegunaan dan batas suhu nyala",
        "content": "Suhu nyala membantu kita menilai kebutuhan pendinginan, batas suhu bahan, dan kecenderungan pembentukan emisi. Nilainya adalah hasil model, bukan jaminan suhu nyala terukur.\n\nKalor keluar, udara berlebih, pembakaran tidak lengkap, dan disosiasi dapat menurunkan suhu nyata. Pada suhu tinggi, produk hanya $\\mathrm{CO_2}$ dan $\\mathrm{H_2O}$ sering memberi taksiran yang terlalu tinggi karena sebagian molekul pecah.",
        "formulaSources": [
          {
            "label": "Chapter 13 Moran.pdf",
            "url": "https://drive.google.com/file/d/1mi2OLPwJ8UFxyp0QEwIBSIezUXPvS47g/view",
            "pages": [
              35
            ],
            "note": "Batas perbandingan suhu ideal dan nyata serta pengaruh kondisi pembakaran berasal dari materi."
          }
        ]
      }
    ],
    "finalAnswer": "a. Dalton: $p_i=y_i p$ dan $p=\\sum p_i$ untuk campuran ideal.\n\nb. Koil mendinginkan udara melewati titik embun, lalu uap mengembun dan air mengalir ke saluran buang.\n\nc. Cari $T_{ad}$ dari neraca entalpi reaktan-produk dengan $\\dot Q=\\dot W=0$; sebutkan komposisi produk dan batas disosiasi.",
    "takeaway": "Setiap bagian memerlukan batas sistem sendiri. Jangan memakai satu neraca untuk tiga proses yang berbeda."
  },
  {
    "id": "termo-2024-up4-q2",
    "kind": "problem",
    "slug": "termo-2024-up4-q2",
    "title": "Nosel campuran CO₂ dan O₂: tiga evaluasi suhu",
    "source": "UAS / UP4 2024 · Soal 2",
    "sourceDetails": {
      "url": "https://drive.google.com/file/d/1vTXKq8annPXhD4Bms9rmE5-cxe5PEyeR/view",
      "file": "UAS_Termo_2024.jpg",
      "pages": [
        1
      ],
      "original": "2. (25%) A gas mixture consisting of CO2 and O2 with mole fractions of 0.8 and 0.2, respectively, undergoes isentropic expansion at steady state through a nozzle. The process starts at 700 K and 5 atm, and the exit pressure is 1 atm. Calculate the temperature at the nozzle exit [K]. Perform a maximum of three iterations to determine the correct temperature.",
      "originalLanguage": "en",
      "references": [
        {
          "url": "https://drive.google.com/file/d/1Byx8orxljiD5ricgGc7N4NTAvr_K3Q8o/view",
          "title": "Chapter 12 Moran.pdf",
          "pages": [
            9,
            12
          ]
        },
        {
          "url": "https://drive.google.com/file/d/1Byx8orxljiD5ricgGc7N4NTAvr_K3Q8o/view",
          "title": "Chapter 12 Moran.pdf",
          "pages": [
            12,
            13
          ]
        },
        {
          "url": "https://drive.google.com/file/d/1Byx8orxljiD5ricgGc7N4NTAvr_K3Q8o/view",
          "title": "Chapter 12 Moran.pdf",
          "pages": [
            13
          ]
        }
      ]
    },
    "sourceNotes": [
      "Folder sumber menamai paket ini 2024. Header mencetak 7 Januari 2024, tetapi catatan pada foto menulis 7 Januari 2025. Katalog memakai tahun paket 2024 dan menyimpan kedua bukti tanggal."
    ],
    "analysisFormat": "thermal-fluid",
    "known": "Campuran tetap mengembang secara isentropik melalui nosel. Suhu keluar harus memenuhi neraca entropi campuran.",
    "assumptions": [
      "Campuran ideal menurut Dalton; komposisi mol tetap sepanjang nosel.",
      "Proses tunak isentropik. Kalor jenis boleh berubah dengan suhu.",
      "Kecepatan tidak diperlukan karena target hanya suhu dari hubungan entropi."
    ],
    "exam": {
      "term": "UAS",
      "year": 2024,
      "number": 2
    },
    "difficulty": "menengah",
    "estimatedMinutes": 25,
    "tags": [
      "m11",
      "up4",
      "essay"
    ],
    "statement": "Campuran memiliki fraksi mol $y_{CO_2}=0.8$ dan $y_{O_2}=0.2$. Aliran tunak mengembang secara isentropik dari $700\\,\\mathrm K$, $5\\,\\mathrm{atm}$ ke $1\\,\\mathrm{atm}$. Tentukan suhu keluar dengan paling banyak tiga evaluasi suhu.",
    "given": [
      "Soal: $y_{CO_2}=0.8$, $y_{O_2}=0.2$, $T_1=700\\,\\mathrm K$, $p_1=5\\,\\mathrm{atm}$, $p_2=1\\,\\mathrm{atm}$.",
      "Materi Ch 12 hlm. 12sampai 13 memuat contoh dengan data sama dan nilai $\\bar s_i^\\circ(T)$ tabel A23."
    ],
    "asked": "Suhu keluar $T_2$ dalam K dan jejak maksimal tiga evaluasi.",
    "simulation": {
      "id": "termo-2024-up4-q2-scheme",
      "type": "thermo-schematic",
      "title": "Skema sistem dan titik keadaan",
      "caption": "Volume kendali hanya mencakup nosel: inlet 1 $700\\,\\mathrm K$, $5\\,\\mathrm{atm}$; outlet 2 $1\\,\\mathrm{atm}$ dan suhu lebih rendah. Tidak ada kompresor atau reaksi pada sistem ini.",
      "params": [],
      "playback": false,
      "data": {
        "kind": "nozzle"
      }
    },
    "steps": [
      {
        "id": "s1",
        "title": "Tulis perubahan entropi campuran",
        "content": "Kita memakai basis satu kmol campuran. Karena komposisi tetap, $p_{i2}/p_{i1}=p_2/p_1$. Syarat isentropik memberi\n$$0=\\sum_i y_i[\\bar s_i^\\circ(T_2)-\\bar s_i^\\circ(T_1)]-\\bar R\\ln\\frac{p_2}{p_1}.$$\n\nDefinisikan $F(T)=0.8\\bar s_{CO_2}^\\circ(T)+0.2\\bar s_{O_2}^\\circ(T)$. Maka $F(T_2)=F(700)+\\bar R\\ln(1/5)$. Tekanan parsial tidak menambah faktor $y_i$ lagi karena rasionya sudah saling membatalkan.",
        "formulaSources": [
          {
            "label": "Chapter 12 Moran.pdf",
            "url": "https://drive.google.com/file/d/1Byx8orxljiD5ricgGc7N4NTAvr_K3Q8o/view",
            "pages": [
              9,
              12
            ],
            "note": "Rumus perubahan entropi dan kasus campuran nosel sama dengan sumber."
          }
        ],
        "rationale": {
          "whyThisMethod": "Fraksi mol cocok dengan entropi molar. Mencampur fraksi massa dengan tabel molar akan mengubah hasil."
        }
      },
      {
        "id": "s2",
        "title": "Ambil dua tebakan dari tabel sumber",
        "content": "Materi menunjukkan target $F(T_2)$ sekitar $233.42\\,\\mathrm{kJ/(kmol\\,K)}$. Dua evaluasi tabelnya adalah:\n\n| Evaluasi | $T$ (K) | $\\bar s_{O_2}^\\circ$ | $\\bar s_{CO_2}^\\circ$ | $F(T)$ |\n|---|---:|---:|---:|---:|\n| 1 | 510 | 221.206 | 235.700 | 232.80 |\n| 2 | 520 | 221.812 | 236.575 | 233.62 |\n\nSemua entropi memakai $\\mathrm{kJ/(kmol\\,K)}$. Target berada di antara dua nilai, jadi akar berada antara 510 dan 520 K. Kolom $F(T)$ mengikuti pembulatan pada halaman sumber.",
        "formulaSources": [
          {
            "label": "Chapter 12 Moran.pdf",
            "url": "https://drive.google.com/file/d/1Byx8orxljiD5ricgGc7N4NTAvr_K3Q8o/view",
            "pages": [
              12,
              13
            ],
            "note": "Dua nilai tabel dan hasil interpolasi berasal langsung dari contoh materi."
          }
        ]
      },
      {
        "id": "s3",
        "title": "Lakukan evaluasi ketiga dan cek arah suhu",
        "content": "Interpolasi memakai nilai $F(T)$ yang tercetak pada materi:\n$$T_2\\approx510+\\frac{233.42-232.80}{233.62-232.80}(520-510)\\approx517.56\\,\\mathrm K.$$\n\nPembulatan memberi $517.6\\,\\mathrm K$, sama dengan hasil materi. Pada suhu ini, materi mencantumkan $\\bar s_{O_2}^\\circ=221.667$ dan $\\bar s_{CO_2}^\\circ=236.365\\,\\mathrm{kJ/(kmol\\,K)}$. Evaluasi ketiga memberi\n$$F(517.6)=0.2(221.667)+0.8(236.365)=233.4254\\,\\mathrm{kJ/(kmol\\,K)}.$$\n\nSelisih terhadap target tercetak hanya $0.0054\\,\\mathrm{kJ/(kmol\\,K)}$, sesuai ketelitian tabel. Kita telah memakai tiga evaluasi.\n\nCek arah: ekspansi isentropik menurunkan suhu, sehingga hasil harus di bawah 700 K.",
        "formulaSources": [
          {
            "label": "Chapter 12 Moran.pdf",
            "url": "https://drive.google.com/file/d/1Byx8orxljiD5ricgGc7N4NTAvr_K3Q8o/view",
            "pages": [
              13
            ],
            "note": "Halaman 13 mencetak F(510)=232.80, F(520)=233.62, hasil 517.6 K, serta entropi komponen pada suhu hasil."
          }
        ],
        "checkpoint": {
          "prompt": "Bolehkah kita memakai $k=1.4$ untuk seluruh campuran?",
          "options": [
            {
              "id": "a",
              "label": "Tidak tanpa model tambahan; gunakan sifat komponennya",
              "feedback": "Benar. Campuran kaya CO₂ memiliki kalor jenis yang berbeda dari udara."
            },
            {
              "id": "b",
              "label": "Boleh karena setiap gas memiliki $k=1.4$",
              "feedback": "Nilai 1.4 bukan konstanta universal gas ideal.",
              "misconceptionTag": "model-choice"
            }
          ],
          "correctOptionId": "a"
        }
      }
    ],
    "finalAnswer": "$\\boxed{T_2\\approx517.6\\,\\mathrm K}$, dengan dua tebakan 510 K dan 520 K lalu evaluasi hasil interpolasi.",
    "takeaway": "Gunakan fraksi mol dengan tabel molar. Simpan angka tabel cukup lama sebelum membulatkan."
  },
  {
    "id": "termo-2024-up4-q3",
    "kind": "problem",
    "slug": "termo-2024-up4-q3",
    "title": "Udara pengering mendingin sampai mengembun",
    "source": "UAS / UP4 2024 · Soal 3",
    "sourceDetails": {
      "url": "https://drive.google.com/file/d/1vTXKq8annPXhD4Bms9rmE5-cxe5PEyeR/view",
      "file": "UAS_Termo_2024.jpg",
      "pages": [
        1
      ],
      "original": "3. (30%) The moist air exits an atmospheric clothes dryer at 40 °C with a relative humidity of 80%. The flow is then directed through a pipe that leads up to the roof and exits via a vent into the atmosphere. As a result of heat transfer within the pipe, the flow cools to 24 °C by the time it reaches the vent.\na. Plot the entire process of the moist air as it flows through the pipe, from the clothes dryer to the vent, on a psychrometric chart provided on the next page. Include the chart in your answer sheet. Note that the units on the psychrometric chart may differ from those on your usual chart.\nFor question b to e: Determine the following, from your plotted chart:\nb. The humidity ratio of the air exiting the clothes dryer [%]\nc. The humidity ratio of the air at the vent [%]\nd. Whether condensation occurs in the pipe, along with your justification.\ne. The amount of heat transfer in the pipe [kJ per kg of dry air]",
      "originalLanguage": "en",
      "references": [
        {
          "url": "https://drive.google.com/file/d/1Byx8orxljiD5ricgGc7N4NTAvr_K3Q8o/view",
          "title": "Chapter 12 Moran.pdf",
          "pages": [
            21
          ]
        },
        {
          "url": "https://drive.google.com/file/d/1Byx8orxljiD5ricgGc7N4NTAvr_K3Q8o/view",
          "title": "Chapter 12 Moran.pdf",
          "pages": [
            22,
            31,
            37
          ]
        },
        {
          "url": "https://drive.google.com/file/d/1Byx8orxljiD5ricgGc7N4NTAvr_K3Q8o/view",
          "title": "Chapter 12 Moran.pdf",
          "pages": [
            21,
            37
          ]
        },
        {
          "url": "https://drive.google.com/file/d/1Byx8orxljiD5ricgGc7N4NTAvr_K3Q8o/view",
          "title": "Chapter 12 Moran.pdf",
          "pages": [
            21,
            39
          ]
        },
        {
          "url": "https://drive.google.com/file/d/1Byx8orxljiD5ricgGc7N4NTAvr_K3Q8o/view",
          "title": "Chapter 12 Moran.pdf",
          "pages": [
            39
          ]
        }
      ]
    },
    "sourceNotes": [
      "Folder sumber menamai paket ini 2024. Header mencetak 7 Januari 2024, tetapi catatan pada foto menulis 7 Januari 2025. Katalog memakai tahun paket 2024 dan menyimpan kedua bukti tanggal.",
      "Chart yang disebut halaman berikut tidak ada dalam berkas sumber. Grafik dan angka di sini adalah rekonstruksi model pada 1 atm, bukan pembacaan chart asli."
    ],
    "analysisFormat": "thermal-fluid",
    "known": "Udara lembap keluar pengering lalu melepas kalor sepanjang pipa. Suhu turun cukup jauh sehingga sebagian uap dapat menjadi air cair.",
    "assumptions": [
      "Udara lembap ideal pada tekanan hampir tetap; tidak ada udara bocor dari pipa.",
      "Kondensasi menjaga udara akhir jenuh pada 24 °C. Kalor dan perubahan fase cukup lambat untuk model kesetimbangan setempat.",
      "Energi gerak dan ketinggian kecil pada neraca kalor.",
      "Jawaban chart dasar mengabaikan entalpi aliran cair. Koreksi terpisah mengasumsikan semua kondensat keluar pada 24 °C."
    ],
    "exam": {
      "term": "UAS",
      "year": 2024,
      "number": 3
    },
    "difficulty": "lanjut",
    "estimatedMinutes": 35,
    "tags": [
      "m11",
      "up4",
      "essay"
    ],
    "statement": "Udara keluar pengering atmosferik pada $40^\\circ\\mathrm C$ dan kelembapan relatif 80%. Udara melewati pipa ke atap lalu keluar ke atmosfer pada $24^\\circ\\mathrm C$.\n\na. Plot seluruh proses pada chart psikrometri. b. Tentukan rasio kelembapan di pengering. c. Tentukan rasio kelembapan di vent. d. Tentukan apakah kondensasi terjadi dan berikan alasan. e. Tentukan kalor yang keluar per kilogram udara kering dari pembacaan chart.",
    "given": [
      "Soal: $T_1=40^\\circ\\mathrm C$, $\\phi_1=0.80$, $T_2=24^\\circ\\mathrm C$, aliran atmosferik.",
      "Asumsi tekanan untuk hitungan ulang: $p=101.325\\,\\mathrm{kPa}$.",
      "Sifat tambahan air: $p_{sat}(40^\\circ\\mathrm C)=7.38494\\,\\mathrm{kPa}$ dan $p_{sat}(24^\\circ\\mathrm C)=2.98580\\,\\mathrm{kPa}$."
    ],
    "asked": "Lintasan chart, $\\omega_1$, $\\omega_2$, pembentukan kondensat, dan kalor per kg udara kering.",
    "simulation": {
      "id": "termo-2024-up4-q3-scheme",
      "type": "thermo-schematic",
      "title": "Skema sistem dan titik keadaan",
      "caption": "Udara mendingin dari titik 1 pada 40 °C dan 80% RH. Lintasan bergerak ke kiri pada rasio kelembapan tetap sampai titik embun, lalu mengikuti garis jenuh ke 24 °C. Grafik tambahan berasal dari model, bukan chart asli ujian.",
      "params": [],
      "playback": false,
      "data": {
        "kind": "psychrometry"
      }
    },
    "steps": [
      {
        "id": "s1",
        "title": "Hitung kadar uap awal",
        "content": "Tekanan parsial uap awal adalah\n$$p_{v1}=\\phi_1p_{sat}(40)=0.8(7.38494)=5.90795\\,\\mathrm{kPa}.$$\n\nHubungan Dalton memberi\n$$\\omega_1=0.622\\frac{p_{v1}}{p-p_{v1}}=0.038512\\,\\frac{\\mathrm{kg\\,uap}}{\\mathrm{kg\\,udara\\,kering}}.$$\n\nJadi, nilainya $38.51\\,\\mathrm{g/kg}$ atau 3.851% pada basis massa udara kering. Angka ini bukan kelembapan relatif 80%.",
        "formulaSources": [
          {
            "label": "Chapter 12 Moran.pdf",
            "url": "https://drive.google.com/file/d/1Byx8orxljiD5ricgGc7N4NTAvr_K3Q8o/view",
            "pages": [
              21
            ],
            "note": "Rasio kelembapan dan kelembapan relatif mengikuti persamaan 12.43 dan 12.44."
          },
          {
            "label": "CoolProp: water properties",
            "url": "https://coolprop.org/fluid_properties/fluids/Water.html",
            "note": "Tekanan jenuh dan entalpi air cair tambahan untuk hitungan ulang, bukan pembacaan chart ujian yang tidak ikut berkas."
          }
        ],
        "hint": "Cari tekanan uap sebelum memakai rasio kelembapan."
      },
      {
        "id": "s2",
        "title": "Temukan titik embun dan plot lintasan",
        "content": "Sebelum kondensasi, $\\omega$ dan $p_v$ tetap. Titik embun memenuhi\n$$p_{sat}(T_{dp})=5.90795\\,\\mathrm{kPa},\\qquad T_{dp}\\approx35.88^\\circ\\mathrm C.$$\n\nPlot titik 1 $(40,0.03851)$, titik embun $(35.88,0.03851)$, dan titik 2 pada garis jenuh pada 24 °C. Gunakan sumbu suhu kering horizontal dan $\\omega$ vertikal. Karena 24 °C lebih rendah daripada 35.88 °C, kondensasi pasti terjadi dalam model ini.",
        "formulaSources": [
          {
            "label": "Chapter 12 Moran.pdf",
            "url": "https://drive.google.com/file/d/1Byx8orxljiD5ricgGc7N4NTAvr_K3Q8o/view",
            "pages": [
              22,
              31,
              37
            ],
            "note": "Lintasan pendinginan sampai jenuh lalu dehumidifikasi mengikuti materi."
          },
          {
            "label": "CoolProp: water properties",
            "url": "https://coolprop.org/fluid_properties/fluids/Water.html",
            "note": "Tekanan jenuh dan entalpi air cair tambahan untuk hitungan ulang, bukan pembacaan chart ujian yang tidak ikut berkas."
          }
        ],
        "checkpoint": {
          "prompt": "Apa yang tetap sebelum mencapai titik embun?",
          "options": [
            {
              "id": "a",
              "label": "Rasio kelembapan $\\omega$",
              "feedback": "Benar. Belum ada uap yang menjadi cair."
            },
            {
              "id": "b",
              "label": "Kelembapan relatif $\\phi$",
              "feedback": "RH justru naik saat tekanan jenuh turun.",
              "misconceptionTag": "model-choice"
            }
          ],
          "correctOptionId": "a"
        }
      },
      {
        "id": "s3",
        "title": "Hitung udara jenuh dan kondensat",
        "content": "Pada titik 2, $p_{v2}=p_{sat}(24)=2.98580\\,\\mathrm{kPa}$. Maka\n$$\\omega_2=0.622\\frac{2.98580}{101.325-2.98580}=0.018885\\,\\mathrm{kg/kg_{da}}.$$\n\nHasilnya $18.89\\,\\mathrm{g/kg_{da}}$ atau 1.889% pada basis udara kering. Massa yang mengembun per kg udara kering adalah\n$$\\omega_1-\\omega_2=0.019627\\,\\mathrm{kg/kg_{da}}.$$",
        "formulaSources": [
          {
            "label": "Chapter 12 Moran.pdf",
            "url": "https://drive.google.com/file/d/1Byx8orxljiD5ricgGc7N4NTAvr_K3Q8o/view",
            "pages": [
              21,
              37
            ],
            "note": "Rasio kelembapan dan neraca massa air berasal dari materi."
          },
          {
            "label": "CoolProp: water properties",
            "url": "https://coolprop.org/fluid_properties/fluids/Water.html",
            "note": "Tekanan jenuh dan entalpi air cair tambahan untuk hitungan ulang, bukan pembacaan chart ujian yang tidak ikut berkas."
          }
        ]
      },
      {
        "id": "s4",
        "title": "Baca perubahan entalpi udara lembap",
        "content": "Untuk menaksir pembacaan chart yang tidak ikut berkas, gunakan bentuk dekat suhu ruang:\n$$h\\simeq1.006T+\\omega(2501+1.86T)\\quad[\\mathrm{kJ/kg_{da}}],$$\n\ndengan $T$ dalam°C. Koefisien ini merupakan pendekatan sifat, bukan data soal. Kita dapat $h_1\\approx139.42$ dan $h_2\\approx72.22\\,\\mathrm{kJ/kg_{da}}$.\n\nJika entalpi cair diabaikan, kalor keluar dari pembacaan chart adalah $q_{out}\\approx h_1-h_2=67.21\\,\\mathrm{kJ/kg_{da}}$.",
        "formulaSources": [
          {
            "label": "Chapter 12 Moran.pdf",
            "url": "https://drive.google.com/file/d/1Byx8orxljiD5ricgGc7N4NTAvr_K3Q8o/view",
            "pages": [
              21,
              39
            ],
            "note": "Bentuk h=ha+ωhv dan pembacaan h dari chart berasal dari materi; koefisien suhu ruang adalah pendekatan yang dinyatakan."
          }
        ]
      },
      {
        "id": "s5",
        "title": "Nyatakan koreksi entalpi air cair",
        "content": "Neraca lengkap perlu menghitung energi yang ikut kondensat:\n$$q_{in}=h_2-h_1+(\\omega_1-\\omega_2)\\bar h_l.$$\n\nJika semua kondensat keluar pada 24 °C, $\\bar h_l\\approx100.65\\,\\mathrm{kJ/kg}$ dan $q_{out}\\approx65.23\\,\\mathrm{kJ/kg_{da}}$.\n\nSoal tidak menyatakan suhu aliran cair secara terpisah. Jadi, tulis asumsi yang dipakai. Jawaban chart sekitar 67.2 dan koreksi 65.2 tidak boleh dipertukarkan tanpa menjelaskan energi kondensat.",
        "formulaSources": [
          {
            "label": "Chapter 12 Moran.pdf",
            "url": "https://drive.google.com/file/d/1Byx8orxljiD5ricgGc7N4NTAvr_K3Q8o/view",
            "pages": [
              39
            ],
            "note": "Neraca dehumidifier pada materi memuat entalpi kondensat; ini koreksi atas pendekatan selisih entalpi udara saja."
          },
          {
            "label": "CoolProp: water properties",
            "url": "https://coolprop.org/fluid_properties/fluids/Water.html",
            "note": "Tekanan jenuh dan entalpi air cair tambahan untuk hitungan ulang, bukan pembacaan chart ujian yang tidak ikut berkas."
          }
        ]
      }
    ],
    "finalAnswer": "a. Lintasan: $(40^\\circ\\mathrm C,\\omega_1)$ → titik embun 35.88 °C → garis jenuh sampai 24 °C.\n\nb. $\\boxed{\\omega_1\\approx0.03851\\,\\mathrm{kg/kg_{da}}=3.851\\%}$. c. $\\boxed{\\omega_2\\approx0.01889\\,\\mathrm{kg/kg_{da}}=1.889\\%}$.\n\nd. Ada kondensasi, sekitar $0.01963\\,\\mathrm{kg/kg_{da}}$. e. Kalor keluar pendekatan chart $\\boxed{67.2\\,\\mathrm{kJ/kg_{da}}}$; jika kondensat ikut keluar pada 24 °C, neraca lengkap memberi sekitar $65.2\\,\\mathrm{kJ/kg_{da}}$.",
    "takeaway": "Satuan rasio kelembapan dan RH berbeda. Neraca kalor juga harus menjelaskan nasib kondensat.",
    "simulations": [
      {
        "id": "termo-2024-up4-q3-psych",
        "type": "thermo-state-plot",
        "title": "Pendinginan sampai titik embun dan kondensasi",
        "caption": "Chart tambahan pada 1 atm. Jalur model menahan rasio kelembapan sampai titik embun, lalu mengikuti garis jenuh sampai 24°C. Chart asli yang disebut naskah tidak ikut berkas.",
        "playback": false,
        "params": [],
        "data": {
          "plot": "psychrometric",
          "points": [
            40,
            0.038512458760938194,
            35.87732103565374,
            0.038512458760938194,
            24,
            0.018885309814566528
          ],
          "stateLabels": "[\"1\", \"dp\", \"2\"]",
          "paths": "[{\"points\":[[0.0,0.0007513093690275661],[1.0,0.0008077730876869904],[2.0,0.0008679710130535277],[3.0,0.0009321148741348675],[4.0,0.001000426296084563],[5.0,0.001073137159889529],[6.0,0.0011504899717736414],[7.0,0.0012327382426093921],[8.0,0.0013201468776537443],[9.0,0.0014129925769506891],[10.0,0.0015115642467717332],[11.0,0.001616163422496724],[12.0,0.0017271047033712435],[13.0,0.0018447161996134667],[14.0,0.0019693399923829662],[15.0,0.0021013326071667674],[16.0,0.0022410655011841103],[17.0,0.0023889255654611307],[18.0,0.0025453156422802345],[19.0,0.002710655058766562],[20.0,0.002885380177435863],[21.0,0.003069944964594638],[22.0,0.003264821577554831],[23.0,0.003470500971702231],[24.0,0.003687493528539446],[25.0,0.003916329705913347],[26.0,0.004157560711730632],[27.0,0.004411759202567168],[28.0,0.004679520008685454],[29.0,0.004961460887090525],[30.0,0.005258223304380602],[31.0,0.005570473251281929],[32.0,0.005898902090901526],[33.0,0.0062442274428859326],[34.0,0.006607194105838929],[35.0,0.006988575020529931],[36.0,0.007389172276615086],[37.0,0.007809818165798469],[38.0,0.008251376284581936],[39.0,0.008714742689988765],[40.0,0.00920084711190312]],\"label\":\"RH 20%\",\"dashed\":true},{\"points\":[[0.0,0.0015044359355044026],[1.0,0.0016176469658633747],[2.0,0.0017383678346126318],[3.0,0.0018670276328791042],[4.0,0.002004075952751897],[5.0,0.0021499836885722464],[6.0,0.002305243866297553],[7.0,0.002470372502352451],[8.0,0.0026459094935010574],[9.0,0.002832419539406187],[10.0,0.0030304930996842565],[11.0,0.0032407473874196523],[12.0,0.003463827401270462],[13.0,0.0037004069984797605],[14.0,0.00395119001130414],[15.0,0.004216911409585134],[16.0,0.004498338512421009],[17.0,0.004796272252147449],[18.0,0.005111548494107617],[19.0,0.005445039415986706],[20.0,0.005797654950805274],[21.0,0.006170344298011617],[22.0,0.006564097507488476],[23.0,0.006979947141696565],[24.0,0.007418970021617707],[25.0,0.007882289062641192],[26.0,0.008371075207055793],[27.0,0.008886549460376918],[28.0,0.00942998503935364],[29.0,0.010002709640169189],[30.0,0.010606107836080257],[31.0,0.011241623614534506],[32.0,0.01191076306467515],[33.0,0.012615097227090305],[34.0,0.013356265118700854],[35.0,0.014135976946817605],[36.0,0.014956017527641453],[37.0,0.01581824992584453],[38.0,0.016724619333369706],[39.0,0.01767715720723074],[40.0,0.018677985687910383]],\"label\":\"RH 40%\",\"dashed\":true},{\"points\":[[0.0,0.0022593863003163967],[1.0,0.002429629840547258],[2.0,0.002611200648395547],[3.0,0.002804750892582155],[4.0,0.003010964573578405],[5.0,0.003230558851858746],[6.0,0.0034642854318763417],[7.0,0.0037129320052399694],[8.0,0.003977323756881054],[9.0,0.004258324938337969],[10.0,0.0045568405126533585],[11.0,0.004873817875781969],[12.0,0.005210248659844117],[13.0,0.005567170624037098],[14.0,0.005945669639536798],[15.0,0.006346881775288877],[16.0,0.0067719954922075085],[17.0,0.007222253953974718],[18.0,0.0076989574633705],[19.0,0.008203466033869228],[20.0,0.008737202107118296],[21.0,0.009301653427878188],[22.0,0.009898376089057767],[23.0,0.010528997760635098],[24.0,0.011195221117520018],[25.0,0.011898827482809054],[26.0,0.012641680704410218],[27.0,0.013425731284699791],[28.0,0.014253020784726251],[29.0,0.015125686526518238],[30.0,0.016045966619312162],[31.0,0.01701620533800553],[32.0,0.018038858884902746],[33.0,0.019116501568877592],[34.0,0.02025183243946689],[35.0,0.02144768241718134],[36.0,0.02270702196551099],[37.0,0.024032969354774822],[38.0,0.025428799573178323],[39.0,0.026897953946264895],[40.0,0.028444050532469806]],\"label\":\"RH 60%\",\"dashed\":true},{\"points\":[[0.0,0.0030161670963580775],[1.0,0.003243729960551131],[2.0,0.00348647969520303],[3.0,0.0037452973455612813],[4.0,0.004021107863014548],[5.0,0.00431488204920866],[6.0,0.004627638593500425],[7.0,0.004960446210360001],[8.0,0.005314425883945587],[9.0,0.005690753227745178],[10.0,0.006090660967914786],[11.0,0.00651544155974708],[12.0,0.006966449947585983],[13.0,0.007445106479469257],[14.0,0.007952899988841093],[15.0,0.008491391056840427],[16.0,0.009062215469948655],[17.0,0.009667087889185527],[18.0,0.01030780574858782],[19.0,0.010986253402407702],[20.0,0.011704406542344408],[21.0,0.012464336908193601],[22.0,0.013268217317586576],[23.0,0.014118327043022523],[24.0,0.015017057567196733],[25.0,0.015966918750737396],[26.0,0.016970545449908926],[27.0,0.018030704625675888],[28.0,0.01915030298978895],[29.0,0.02033239523830939],[30.0,0.02158019292830361],[31.0,0.02289707405937384],[32.0,0.0242865934283424],[33.0,0.025752493832864914],[34.0,0.027298718208122595],[35.0,0.028929422790173197],[36.0,0.0306489914101622],[37.0,0.03246205103559016],[38.0,0.034373488688400816],[39.0,0.036388469885021126],[40.0,0.038512458760938194]],\"label\":\"RH 80%\",\"dashed\":true},{\"points\":[[0.0,0.0037747849887268667],[1.0,0.004059955617761196],[2.0,0.004364215273318868],[3.0,0.004688679760674206],[4.0,0.005034521627201327],[5.0,0.005402972814891586],[6.0,0.005795327454492244],[7.0,0.006212944812205984],[8.0,0.006657252400943048],[9.0,0.007129749269274373],[10.0,0.007632009482506769],[11.0,0.008165685811702097],[12.0,0.008732513648005567],[13.0,0.009334315161349903],[14.0,0.009973003724479472],[15.0,0.010650588625312214],[16.0,0.01136918009294987],[17.0,0.01213099466518431],[18.0,0.012938360928159446],[19.0,0.013793725661966884],[20.0,0.014699660429417775],[21.0,0.01565886864908579],[22.0,0.01667419319800676],[23.0,0.01774862459420614],[24.0,0.018885309814566528],[25.0,0.02008756180952832],[26.0,0.021358869782807308],[27.0,0.022702910311827886],[28.0,0.024123559393011244],[29.0,0.025624905505556878],[30.0,0.027211263798074613],[31.0,0.028887191514520877],[32.0,0.030657504789588844],[33.0,0.03252729695922511],[34.0,0.03450195854957168],[35.0,0.03658719912769778],[36.0,0.03878907122035582],[37.0,0.04111399653312735],[38.0,0.043568794732243794],[39.0,0.046160715085684145],[40.0,0.04889747129962164]],\"label\":\"RH 100%\",\"dashed\":true},{\"points\":[[40,0.038512458760938194],[35.87732103565374,0.038512458760938194],[35.87732103565374,0.03851245876093812],[35.506154753289564,0.03768671645694182],[35.134988470925386,0.03687747922246853],[34.76382218856121,0.03608442234045543],[34.39265590619703,0.03530722816420009],[34.02148962383285,0.03454558592514198],[33.65032334146866,0.03379919154715623],[33.279157059104485,0.033067747467103475],[32.907990776740306,0.03235096246139167],[32.53682449437613,0.031648551478315516],[32.16565821201195,0.0309602354759504],[31.79449192964777,0.030285741265386048],[31.42332564728359,0.02962480135909685],[31.05215936491941,0.028977153824250954],[30.680993082555233,0.02834254214077209],[30.30982680019105,0.02772071506397402],[29.93866051782687,0.0271114264915958],[29.567494235462693,0.026514435335073052],[29.19632795309851,0.025929505394887573],[28.82516167073433,0.025356405239844015],[28.453995388370153,0.024794908090128288],[28.082829106005974,0.024244791704009942],[27.711662823641795,0.023705838268053413],[27.340496541277616,0.02317783429071189],[26.969330258913438,0.022660570499179973],[26.59816397654926,0.02215384173938849],[26.226997694185076,0.021657446879027573],[25.855831411820898,0.021171188713490222],[25.48466512945672,0.020694873874632116],[25.113498847092536,0.020228312742247078],[24.742332564728358,0.019771319358163404],[24.37116628236418,0.019323711342867405],[24.0,0.018885309814566528]],\"label\":\"1 \\u2192 dp \\u2192 2\"}]",
          "xLabel": "T\\;({}^\\circ\\mathrm C)",
          "yLabel": "\\omega\\;(\\mathrm{kg/kg_{da}})"
        }
      }
    ]
  },
  {
    "id": "termo-2024-up4-q4",
    "kind": "problem",
    "slug": "termo-2024-up4-q4",
    "title": "Pembakaran oktana gas dan laju bahan bakar",
    "source": "UAS / UP4 2024 · Soal 4",
    "sourceDetails": {
      "url": "https://drive.google.com/file/d/1vTXKq8annPXhD4Bms9rmE5-cxe5PEyeR/view",
      "file": "UAS_Termo_2024.jpg",
      "pages": [
        1
      ],
      "original": "4. (35%) A steady-state combustion process occurs in a combustion chamber where octane gas (C8 H18) at 25 °C and 1 atm is burned with stoichiometric air under the same conditions. The combustion products, consisting of CO2, H2 O, and N2, exit at 1200 K. Given that the heat transfer from the combustion chamber to the surroundings is 2500 kW, calculate the mass flow rate of the fuel [kg/s].",
      "originalLanguage": "en",
      "references": [
        {
          "url": "https://drive.google.com/file/d/1mi2OLPwJ8UFxyp0QEwIBSIezUXPvS47g/view",
          "title": "Chapter 13 Moran.pdf",
          "pages": [
            4,
            6
          ]
        },
        {
          "url": "https://drive.google.com/file/d/1mi2OLPwJ8UFxyp0QEwIBSIezUXPvS47g/view",
          "title": "Chapter 13 Moran.pdf",
          "pages": [
            15,
            16
          ]
        },
        {
          "url": "https://drive.google.com/file/d/1mi2OLPwJ8UFxyp0QEwIBSIezUXPvS47g/view",
          "title": "Chapter 13 Moran.pdf",
          "pages": [
            20,
            21,
            22
          ]
        },
        {
          "url": "https://drive.google.com/file/d/1mi2OLPwJ8UFxyp0QEwIBSIezUXPvS47g/view",
          "title": "Chapter 13 Moran.pdf",
          "pages": [
            16,
            21,
            22
          ]
        }
      ]
    },
    "sourceNotes": [
      "Folder sumber menamai paket ini 2024. Header mencetak 7 Januari 2024, tetapi catatan pada foto menulis 7 Januari 2025. Katalog memakai tahun paket 2024 dan menyimpan kedua bukti tanggal.",
      "Foto asli memberi 25 °C. Angka 35 °C pada hasil OCR tidak dipakai. Properti pembentukan berasal dari Ch 13 p 16; perubahan entalpi suhu berasal dari NISTShomate."
    ],
    "analysisFormat": "thermal-fluid",
    "known": "Oktana gas terbakar sempurna dengan udara stoikiometrik. Produk tetap panas saat keluar, sehingga sebagian energi reaksi masih ikut aliran produk.",
    "assumptions": [
      "Pembakaran sempurna; nitrogen tidak bereaksi; air produk tetap uap pada 1200 K.",
      "Ruang bakar tunak tanpa kerja poros. Energi gerak dan ketinggian diabaikan.",
      "Gunakan oktana gas sesuai soal, bukan entalpi pembentukan oktana cair."
    ],
    "exam": {
      "term": "UAS",
      "year": 2024,
      "number": 4
    },
    "difficulty": "lanjut",
    "estimatedMinutes": 35,
    "tags": [
      "m12",
      "up4",
      "essay"
    ],
    "statement": "Oktana gas $\\mathrm{C_8H_{18}}$ pada 25 °C dan 1 atm terbakar tunak dengan udara stoikiometrik pada keadaan yang sama. Produk $\\mathrm{CO_2}$, $\\mathrm{H_2O}$, dan $\\mathrm{N_2}$ keluar pada 1200 K. Kalor keluar ke sekitar sebesar 2500 kW. Tentukan laju massa bahan bakar.",
    "given": [
      "Soal: oktana fase gas, $T_R=298.15\\,\\mathrm K$, $T_P=1200\\,\\mathrm K$, $p=1\\,\\mathrm{atm}$, $\\dot Q_{out}=2500\\,\\mathrm{kW}$.",
      "Tabel Ch 13 hlm. 16: $M_F=114.22\\,\\mathrm{kg/kmol}$; $\\bar h_f^\\circ$ oktana gas $=-208450$, CO₂ $=-393520$, H₂O(g)$=-241820\\,\\mathrm{kJ/kmol}$.",
      "Model udara kering: $1\\,\\mathrm{kmol}\\,O_2$ disertai $3.76\\,\\mathrm{kmol}\\,N_2$."
    ],
    "asked": "Laju oktana $\\dot m_F$ dalamkg/s.",
    "simulation": {
      "id": "termo-2024-up4-q4-scheme",
      "type": "thermo-schematic",
      "title": "Skema sistem dan titik keadaan",
      "caption": "Batas sistem mencakup ruang bakar. Oktana dan udara masuk pada 25 °C, produk keluar pada 1200 K, dan panah kalor 2500 kW mengarah keluar.",
      "params": [],
      "playback": false,
      "data": {
        "kind": "combustion",
        "heat": "out",
        "labels": "{\"in\": \"\\\\mathrm{C_8H_{18}(g)}\", \"out\": \"\\\\mathrm{CO_2,H_2O,N_2}\", \"heat\": \"\\\\dot Q_{out}=2500\\\\,\\\\mathrm{kW}\"}"
      }
    },
    "steps": [
      {
        "id": "s1",
        "title": "Setarakan satu kmol oktana",
        "content": "Kita mulai dari atom karbon dan hidrogen, lalu menghitung oksigen:\n$$\\mathrm{C_8H_{18}}+12.5(\\mathrm{O_2}+3.76\\mathrm{N_2})\\to8\\mathrm{CO_2}+9\\mathrm{H_2O}+47\\mathrm{N_2}.$$\n\nKarbon 8 menjadi 8 CO₂; hidrogen 18 menjadi 9 H₂O. Produk memerlukan 25 atomO, jadi udara menyuplai 12.5 kmolO₂.",
        "formulaSources": [
          {
            "label": "Chapter 13 Moran.pdf",
            "url": "https://drive.google.com/file/d/1mi2OLPwJ8UFxyp0QEwIBSIezUXPvS47g/view",
            "pages": [
              4,
              6
            ],
            "note": "Reaksi stoikiometrik oktana dan model udara berasal dari materi."
          }
        ]
      },
      {
        "id": "s2",
        "title": "Pisahkan energi reaksi dan pemanasan produk",
        "content": "Untuk tiap zat, $\\bar h=\\bar h_f^\\circ+\\Delta\\bar h$. Reaktan masuk pada suhu acuan, jadi $\\bar H_R=-208450\\,\\mathrm{kJ/kmol_F}$.\n\nSifat peka suhu tambahan NIST pada 1200 K memberi:\n\n| Produk | $\\Delta\\bar h$ (kJ/kmol) |\n|---|---:|\n| CO₂ |44474.41|\n| H₂O(g) |34505.91|\n| N₂ |28108.14|\n\nEntalpi pembentukan tetap memakai tabel kuliah. NIST hanya melengkapi perubahan entalpi karena suhu.",
        "formulaSources": [
          {
            "label": "Chapter 13 Moran.pdf",
            "url": "https://drive.google.com/file/d/1mi2OLPwJ8UFxyp0QEwIBSIezUXPvS47g/view",
            "pages": [
              15,
              16
            ],
            "note": "Dekomposisi entalpi serta nilai pembentukan gas mengikuti persamaan 13.9 dan tabel A25 materi."
          },
          {
            "label": "NIST Chemistry WebBook: CO2",
            "url": "https://webbook.nist.gov/cgi/cbook.cgi?ID=C124389&Mask=1",
            "note": "Bagian Gas Phase Heat Capacity (Shomate Equation): perubahan entalpi peka suhu tambahan. Entalpi pembentukan tetap memakai tabel materi."
          },
          {
            "label": "NIST Chemistry WebBook: H2 O(g)",
            "url": "https://webbook.nist.gov/cgi/cbook.cgi?ID=C7732185&Mask=1",
            "note": "Bagian Gas Phase Heat Capacity (Shomate Equation): perubahan entalpi peka suhu tambahan. Entalpi pembentukan tetap memakai tabel materi."
          },
          {
            "label": "NIST Chemistry WebBook: N2",
            "url": "https://webbook.nist.gov/cgi/cbook.cgi?ID=C7727379&Mask=1",
            "note": "Bagian Gas Phase Heat Capacity (Shomate Equation): perubahan entalpi peka suhu tambahan. Entalpi pembentukan tetap memakai tabel materi."
          }
        ],
        "checkpoint": {
          "prompt": "Nilai pembentukan oktana mana yang dipilih?",
          "options": [
            {
              "id": "a",
              "label": "Oktana gas, sesuai naskah",
              "feedback": "Benar. Fase merupakan bagian dari data termokimia."
            },
            {
              "id": "b",
              "label": "Oktana cair karena bahan bakar biasanya cair",
              "feedback": "Mengganti fase juga mengganti entalpi reaktan.",
              "misconceptionTag": "model-choice"
            }
          ],
          "correctOptionId": "a"
        }
      },
      {
        "id": "s3",
        "title": "Hitung kalor yang keluar per kmol",
        "content": "Jumlahkan produk pada basis satu kmol bahan bakar.\n\n$$\\bar H_P=8(-393520+44474.41)+9(-241820+34505.91)+47(28108.14)$$\n$$\\bar H_P\\approx-3337109\\,\\mathrm{kJ/kmol_F}.$$\n\nNeraca tunak tanpa kerja memberi $\\bar q_{in}=\\bar H_P-\\bar H_R$. Dengan kalor keluar positif,\n\n$$\\bar q_{out}=\\bar H_R-\\bar H_P\\approx3128659\\,\\mathrm{kJ/kmol_F}.$$",
        "formulaSources": [
          {
            "label": "Chapter 13 Moran.pdf",
            "url": "https://drive.google.com/file/d/1mi2OLPwJ8UFxyp0QEwIBSIezUXPvS47g/view",
            "pages": [
              20,
              21,
              22
            ],
            "note": "Neraca reaksi tunak diturunkan dari materi; angka akhir merupakan hitungan pembahasan."
          },
          {
            "label": "NIST Chemistry WebBook: CO2",
            "url": "https://webbook.nist.gov/cgi/cbook.cgi?ID=C124389&Mask=1",
            "note": "Bagian Gas Phase Heat Capacity (Shomate Equation): perubahan entalpi peka suhu tambahan. Entalpi pembentukan tetap memakai tabel materi."
          },
          {
            "label": "NIST Chemistry WebBook: H2 O(g)",
            "url": "https://webbook.nist.gov/cgi/cbook.cgi?ID=C7732185&Mask=1",
            "note": "Bagian Gas Phase Heat Capacity (Shomate Equation): perubahan entalpi peka suhu tambahan. Entalpi pembentukan tetap memakai tabel materi."
          },
          {
            "label": "NIST Chemistry WebBook: N2",
            "url": "https://webbook.nist.gov/cgi/cbook.cgi?ID=C7727379&Mask=1",
            "note": "Bagian Gas Phase Heat Capacity (Shomate Equation): perubahan entalpi peka suhu tambahan. Entalpi pembentukan tetap memakai tabel materi."
          }
        ]
      },
      {
        "id": "s4",
        "title": "Ubah laju kalor menjadi laju bahan bakar",
        "content": "Sekarang kita tahu energi yang dilepas per kmol. Laju mol bahan bakar adalah\n$$\\dot n_F=\\frac{2500\\,\\mathrm{kJ/s}}{3128659\\,\\mathrm{kJ/kmol}}=7.9906\\times10^{-4}\\,\\mathrm{kmol/s}.$$\n\nMaka\n$$\\dot m_F=\\dot n_FM_F\\approx0.09127\\,\\mathrm{kg/s}.$$\n\nCek satuan memberi kg/s. Jangan membagi 2500 kW langsung dengan entalpi pembentukan bahan bakar; reaksi dan produk panas sama-sama masuk neraca.",
        "formulaSources": [
          {
            "label": "Chapter 13 Moran.pdf",
            "url": "https://drive.google.com/file/d/1mi2OLPwJ8UFxyp0QEwIBSIezUXPvS47g/view",
            "pages": [
              16,
              21,
              22
            ],
            "note": "Massa molar berasal dari tabel; hubungan laju mol-massa dan neraca kalor diturunkan dari basis satu kmol."
          }
        ]
      }
    ],
    "finalAnswer": "$\\boxed{\\dot m_F\\approx0.0913\\,\\mathrm{kg/s}}$ untuk oktana gas, udara stoikiometrik, dan produk pada 1200 K.",
    "takeaway": "Fase bahan bakar dan suhu produk ikut menentukan kalor yang tersedia."
  },
  {
    "id": "termo-2024-up3-q1",
    "kind": "problem",
    "slug": "termo-2024-up3-q1",
    "title": "Bandingkan Otto dan Diesel pada rasio kompresi sama",
    "source": "UP3 2024 · Soal 1",
    "sourceDetails": {
      "url": "https://drive.google.com/file/d/1_SNEM8cXQqmfFrAE2x_9iPex-4lp_OWJ/view",
      "file": "UP3 (1)_Termo_2024.jpg",
      "pages": [
        1
      ],
      "original": "1. (10%) Otto-Diesel Cycle Comparison\na) What is the main difference between the Otto cycle and the Diesel cycle in terms of heat addition?\nb) Compare the efficiencies of the Diesel cycle and Otto cycle for the same compression ratio, using p-v diagram. Which one is higher, and why?",
      "originalLanguage": "en",
      "references": [
        {
          "url": "https://drive.google.com/file/d/1yXqotqF0M3R9sk0pwN0gAq_FVmXUHfyV/view",
          "title": "Chapter 9 Moran.pptx",
          "pages": [
            6,
            10
          ]
        },
        {
          "url": "https://drive.google.com/file/d/1yXqotqF0M3R9sk0pwN0gAq_FVmXUHfyV/view",
          "title": "Chapter 9 Moran.pptx",
          "pages": [
            7,
            10,
            11
          ]
        },
        {
          "url": "https://drive.google.com/file/d/1yXqotqF0M3R9sk0pwN0gAq_FVmXUHfyV/view",
          "title": "Chapter 9 Moran.pptx",
          "pages": [
            11
          ]
        }
      ]
    },
    "sourceNotes": [],
    "analysisFormat": "thermal-fluid",
    "known": "Dua model mesin memakai udara dalam silinder. Kita membandingkan cara memasukkan kalor pada rasio kompresi yang sama.",
    "assumptions": [
      "Udara ideal dalam sistem tertutup; pembakaran diganti proses kalor masuk.",
      "Kompresi dan ekspansi isentropik; kalor jenis konstan untuk bukti aljabar.",
      "Kalor keluar pada volume tetap untuk kedua model. Hasil ini tidak langsung membandingkan mesin nyata dengan rasio kompresi berbeda."
    ],
    "exam": {
      "term": "UP3",
      "year": 2024,
      "number": 1
    },
    "difficulty": "menengah",
    "estimatedMinutes": 20,
    "tags": [
      "m08",
      "up3",
      "essay"
    ],
    "statement": "a. Jelaskan beda utama proses pemasukan kalor pada siklus Otto dan Diesel.\n\nb. Bandingkan efisiensinya pada rasio kompresi yang sama melalui diagram $p-v$. Tentukan siklus yang lebih efisien dan alasannya.",
    "given": [
      "Data soal: rasio kompresi $r=V_1/V_2$ sama; nilai angka tidak diberikan.",
      "Untuk perbandingan tertutup, gunakan udara yang sama, keadaan awal yang sama, dan $k=c_p/c_v>1$ konstan. Pilihan ini merupakan model perbandingan.",
      "Definisikan rasio cut-off Diesel $r_c=V_3/V_2>1$."
    ],
    "asked": "a. Proses kalor masuk. b. Bentuk $p-v$, urutan efisiensi, serta syarat perbandingannya.",
    "simulation": {
      "id": "termo-2024-up3-q1-scheme",
      "type": "thermo-schematic",
      "title": "Skema sistem dan titik keadaan",
      "caption": "Bandingkan empat proses. Otto memasukkan kalor pada garis volume tetap; Diesel pada garis tekanan tetap. Kurva ini menunjukkan urutan proses, tanpa angka contoh yang dianggap data soal.",
      "params": [],
      "playback": false,
      "data": {
        "kind": "diesel"
      }
    },
    "steps": [
      {
        "id": "s1",
        "title": "Tandai proses kalor masuk",
        "content": "Pada kedua siklus, $1\\to2$ memampatkan udara secara isentropik. Perbedaan muncul pada $2\\to3$: Otto menahan volume, sedangkan Diesel menahan tekanan.\n\nPada diagram $p-v$, garis Otto naik vertikal. Garis Diesel bergerak ke kanan secara mendatar. Setelah itu, $3\\to4$ menjadi ekspansi isentropik dan $4\\to1$ membuang kalor pada volume tetap.",
        "formulaSources": [
          {
            "label": "Chapter 9 Moran.pptx",
            "url": "https://drive.google.com/file/d/1yXqotqF0M3R9sk0pwN0gAq_FVmXUHfyV/view",
            "pages": [
              6,
              10
            ],
            "note": "Proses Otto dan Diesel tertulis pada slide ini; urutan diagram mengikuti model sumber."
          }
        ],
        "hint": "Lihat besaran yang tetap selama $2\\to3$.",
        "checkpoint": {
          "prompt": "Saat Diesel memasukkan kalor, volume silinder bagaimana?",
          "options": [
            {
              "id": "a",
              "label": "Bertambah pada tekanan tetap",
              "feedback": "Benar. Ekspansi berlangsung selama kalor masuk."
            },
            {
              "id": "b",
              "label": "Tetap pada tekanan yang naik",
              "feedback": "Proses itu milik model Otto.",
              "misconceptionTag": "model-choice"
            }
          ],
          "correctOptionId": "a"
        }
      },
      {
        "id": "s2",
        "title": "Turunkan efisiensi dua siklus",
        "content": "Mulai dari neraca satu siklus, $w_{net}=q_{in}-q_{out}$. Karena itu, $\\eta=1-q_{out}/q_{in}$.\n\nUntuk model kalor jenis konstan, hubungan isentropik memberi\n$$\\eta_O=1-\\frac{1}{r^{k-1}},\\qquad\\eta_D=1-\\frac{1}{r^{k-1}}\\frac{r_c^k-1}{k(r_c-1)}.$$\n\nKita memakai $q_{in}=c_v(T_3-T_2)$ pada Otto dan $q_{in}=c_p(T_3-T_2)$ pada Diesel.",
        "formulaSources": [
          {
            "label": "Chapter 9 Moran.pptx",
            "url": "https://drive.google.com/file/d/1yXqotqF0M3R9sk0pwN0gAq_FVmXUHfyV/view",
            "pages": [
              7,
              10,
              11
            ],
            "note": "Efisiensi dan kalor tiap siklus berasal dari model pada slide; langkah ini menyusun ulang neraca satu siklus."
          }
        ],
        "rationale": {
          "whyThisMethod": "Volume tetap memakai perubahan energi dalam. Tekanan tetap memakai perubahan entalpi."
        }
      },
      {
        "id": "s3",
        "title": "Buktikan urutan dan cek batas",
        "content": "Untuk $r_c>1$ dan $k>1$, fungsi $r_c^k$ melengkung ke atas, sehingga $r_c^k>1+k(r_c-1)$. Maka faktor tambahan pada $\\eta_D$ lebih besar dari satu.\n\nJadi, pada syarat tadi, $\\eta_O>\\eta_D$. Saat $r_c\\to1$, faktor itu mendekati satu dan kedua rumus bertemu. Hati-hati: luas bersih kurva $p-v$ menyatakan kerja, tetapi efisiensi juga perlu membagi kerja dengan kalor masuk.",
        "formulaSources": [
          {
            "label": "Chapter 9 Moran.pptx",
            "url": "https://drive.google.com/file/d/1yXqotqF0M3R9sk0pwN0gAq_FVmXUHfyV/view",
            "pages": [
              11
            ],
            "note": "Kesimpulan efisiensi sama-r tertulis di sumber; ketaksamaan dan limit merupakan penurunan tambahan."
          }
        ]
      }
    ],
    "finalAnswer": "a. Otto: kalor masuk pada volume tetap. Diesel: kalor masuk pada tekanan tetap.\n\nb. Pada $r$ yang sama dan model udara dengan $k$ konstan, $\\boxed{\\eta_O>\\eta_D}$ untuk $r_c>1$. Diagram harus menunjukkan garis $2\\to3$ vertikal pada Otto dan mendatar pada Diesel.",
    "takeaway": "Sebutkan syarat perbandingan sebelum menyimpulkan mesin mana yang lebih efisien.",
    "simulations": [
      {
        "id": "termo-2024-up3-q1-pv",
        "type": "thermo-state-plot",
        "title": "Otto dan Diesel pada rasio kompresi sama",
        "caption": "Grafik contoh tanpa dimensi: r = 8, k = 1.4, rasio cut-off = 2, dan kalor masuk sama. Angka ini hanya memperjelas bentuk lintasan, bukan data ujian. Garis penuh: Otto; garis putus: Diesel.",
        "playback": false,
        "params": [],
        "data": {
          "plot": "pv",
          "points": [
            8.0,
            1,
            1,
            18.379173679952558,
            1,
            44.11001683188614,
            8.0,
            2.4000000000000004,
            2.0,
            18.379173679952558,
            8.0,
            2.6390158215457884
          ],
          "stateLabels": "[\"1\", \"2\", \"3_O\", \"4_O\", \"3_D\", \"4_D\"]",
          "paths": "[{\"points\":[[8.0,1.0],[7.78125,1.0395774860794362],[7.5625,1.0819182311862798],[7.34375,1.1273037306941645],[7.125,1.1760537353239073],[6.90625,1.2285328347639843],[6.6875,1.2851584282838395],[6.46875,1.3464104316856174],[6.25,1.412843173336284],[6.03125,1.4851000709132078],[5.8125,1.5639318688734767],[5.59375,1.6502194747954668],[5.375,1.745002790393625],[5.15625,1.8495174344312881],[4.9375,1.9652419667463474],[4.71875,2.093959247559376],[4.5,2.237837063810138],[4.28125,2.399535377998943],[4.0625,2.5823509156019875],[3.84375,2.7904149845370085],[3.625,3.028968567252868],[3.40625,3.3047518495805726],[3.1875,3.626567046815334],[2.96875,4.006110313887575],[2.75,4.459233463105481],[2.53125,5.0079147241623785],[2.3125,5.683443458782425],[2.09375,6.531775172532612],[1.875,7.622969829402008],[1.65625,9.068798115723448],[1.4375,11.057959298572662],[1.21875,13.933027734478175],[1.0,18.379173679952558]],\"label\":\"1 \\u2192 2\"},{\"points\":[[1,18.379173679952558],[1,44.11001683188614]],\"label\":\"2 \\u2192 3O\"},{\"points\":[[1.0,44.11001683188614],[1.21875,33.439266562747626],[1.4375,26.539102316574393],[1.65625,21.76511547773628],[1.875,18.29512759056482],[2.09375,15.676260414078271],[2.3125,13.64026430107782],[2.53125,12.018995337989711],[2.75,10.702160311453156],[2.96875,9.61466475333018],[3.1875,8.703760912356802],[3.40625,7.931404438993375],[3.625,7.269524561406884],[3.84375,6.6969959628888205],[4.0625,6.197642197444771],[4.28125,5.758884907197464],[4.5,5.370808953144332],[4.71875,5.025502194142503],[4.9375,4.716580720191235],[5.15625,4.438841842635092],[5.375,4.188006696944701],[5.59375,3.9605267395091204],[5.8125,3.7534364852963438],[6.03125,3.5642401701916993],[6.25,3.390823616007082],[6.46875,3.231385036045482],[6.6875,3.084380227881216],[6.90625,2.9484788034335625],[7.125,2.822528964777378],[7.34375,2.705528953665995],[7.5625,2.596603754847072],[7.78125,2.4949859665906478],[8.0,2.4000000000000004]],\"label\":\"3O \\u2192 4O\"},{\"points\":[[8.0,2.4000000000000004],[8.0,1]],\"label\":\"4O \\u2192 1\"},{\"points\":[[1,18.379173679952558],[2.0,18.379173679952558]],\"label\":\"2 \\u2192 3D\",\"dashed\":true},{\"points\":[[2.0,18.379173679952558],[2.1875,16.21215283805584],[2.375,14.449037432248803],[2.5625,12.99087942942256],[2.75,11.767987661101783],[2.9375,10.72998093532525],[3.125,9.839611363175884],[3.3125,9.06879811572345],[3.5,8.396005484972509],[3.6875,7.804464960894383],[3.875,7.280942245849443],[4.0625,6.8148649230568985],[4.25,6.397694141308155],[4.4375,6.022464701668782],[4.625,5.683443458782425],[4.8125,5.375872205695073],[5.0,5.095771783084765],[5.1875,4.839791161543289],[5.375,4.605089972490325],[5.5625,4.389246203209143],[5.75,4.190183025161072],[5.9375,4.006110313887575],[6.125,3.8354775536279933],[6.3125,3.676935639732268],[6.5,3.5293056909148905],[6.6875,3.3915534254339716],[6.875,3.2627679846424376],[7.0625,3.142144334983298],[7.25,3.028968567252868],[7.4375,2.9226055554494557],[7.625,2.8224885480206185],[7.8125,2.7281103500144583],[8.0,2.6390158215457884]],\"label\":\"3D \\u2192 4D\",\"dashed\":true},{\"points\":[[8.0,2.6390158215457884],[8.0,1]],\"label\":\"4D \\u2192 1\",\"dashed\":true}]",
          "xLabel": "V/V_2",
          "yLabel": "p/p_1"
        }
      }
    ]
  },
  {
    "id": "termo-2024-up3-q2",
    "kind": "problem",
    "slug": "termo-2024-up3-q2",
    "title": "Rankine dengan pemanasan ulang 470 °C",
    "source": "UP3 2024 · Soal 2",
    "sourceDetails": {
      "url": "https://drive.google.com/file/d/1_SNEM8cXQqmfFrAE2x_9iPex-4lp_OWJ/view",
      "file": "UP3 (1)_Termo_2024.jpg",
      "pages": [
        1
      ],
      "original": "2. (30%) A reheated Rankine cycle steam power generation system, using water as the working fluid. Superheated vapor enters the first-stage turbine at 10 MPa, 480 °C, and the condenser pressure is 6 kPa. Steam expands through the first-stage turbine to 0.7 MPa and then is reheated to 470 °C. Both stages of the turbine and pump operate isentropically. For the cycle:\na) Draw the process flow diagram of the system and the process on the T-s diagram\nb) The rate of heat addition per kg of steam flowing [kJ/kg]\nc) The thermal efficiency [%]\nd) Explain one main advantage and two other advantages of reheated steam power generation system compared to the non-reheated system?",
      "originalLanguage": "en",
      "references": [
        {
          "url": "https://drive.google.com/file/d/1_SNEM8cXQqmfFrAE2x_9iPex-4lp_OWJ/view",
          "title": "UP3 (1)_Termo_2024.jpg",
          "pages": [
            1
          ]
        },
        {
          "url": "https://drive.google.com/file/d/1zKVEs9LlXsjyLFlitC3F7RO-egpxS-yo/view",
          "title": "Copy of Chapter Applic Termo 1 (1).pdf",
          "pages": [
            9,
            10
          ]
        },
        {
          "url": "https://drive.google.com/file/d/1zKVEs9LlXsjyLFlitC3F7RO-egpxS-yo/view",
          "title": "Copy of Chapter Applic Termo 1 (1).pdf",
          "pages": [
            10
          ]
        }
      ]
    },
    "sourceNotes": [
      "Perhitungan memakai sifat tambahan IAPWS-IF97 dan pompa cair tak termampatkan. Interpolasi tabel kuliah dapat memberi selisih pembulatan kecil."
    ],
    "analysisFormat": "thermal-fluid",
    "known": "Air mengalir melalui dua turbin dengan pemanas ulang di antaranya. Kedua turbin dan pompa mengikuti model isentropik.",
    "assumptions": [
      "Aliran tunak; perubahan energi gerak dan ketinggian kecil.",
      "Turbin dan pompa adiabatik serta reversibel; kalor masuk dan keluar pada tekanan tetap.",
      "Kondensor mengeluarkan cair jenuh. Pompa memakai pendekatan cair tak termampatkan.",
      "Tekanan turun di pipa dan penukar kalor diabaikan."
    ],
    "exam": {
      "term": "UP3",
      "year": 2024,
      "number": 2
    },
    "difficulty": "lanjut",
    "estimatedMinutes": 40,
    "tags": [
      "m07",
      "up3",
      "essay"
    ],
    "statement": "Uap memasuki turbin tinggi pada $10\\,\\mathrm{MPa}$ dan $480^\\circ\\mathrm C$. Tekanan kondensor $6\\,\\mathrm{kPa}$. Uap mengembang sampai $0.7\\,\\mathrm{MPa}$, lalu pemanas ulang menaikkan suhunya ke $470^\\circ\\mathrm C$.\n\na. Gambar alur alat dan diagram $T-s$. b. Hitung kalor masuk per kilogram. c. Hitung efisiensi termal. d. Jelaskan satu manfaat utama dan dua manfaat lain reheat.",
    "given": [
      "Dari soal: $p_1=10\\,\\mathrm{MPa}$, $T_1=480^\\circ\\mathrm C$, $p_2=p_3=0.7\\,\\mathrm{MPa}$, $p_4=p_5=6\\,\\mathrm{kPa}$.",
      "Dari soal: $T_3=470^\\circ\\mathrm C$. Basis analisis: $1\\,\\mathrm{kg}$ uap.",
      "Sifat tambahan: IAPWS-IF97, tercantum pada langkah yang memakainya. Tidak ada tabel uap lengkap dalam naskah soal."
    ],
    "asked": "Diagram alur dan $T-s$, kalor masuk, efisiensi, dan manfaat reheat.",
    "simulation": {
      "id": "termo-2024-up3-q2-scheme",
      "type": "thermo-schematic",
      "title": "Skema sistem dan titik keadaan",
      "caption": "Urutan alat: boiler → turbin tinggi → reheat → turbin rendah → kondensor → pompa. Titik 1 sampai 6 mengikuti definisi pembahasan. Garis pada diagram sifat menunjukkan model proses, bukan lintasan pipa dalam ruang.",
      "params": [],
      "playback": false,
      "data": {
        "kind": "rankine",
        "reheat": 1
      }
    },
    "steps": [
      {
        "id": "s1",
        "title": "Nomori enam keadaan dan gambar siklus",
        "content": "Kita menambah dua titik untuk pemanasan ulang. Titik 1 dan 2 menandai masuk serta keluar turbin tinggi. Titik 3 keluar dari pemanas ulang, lalu titik 4 keluar dari turbin rendah. Titik 5 keluar kondensor dan titik 6 keluar pompa.\n\nPada diagram $T-s$, $1\\to2$ dan $3\\to4$ tegak turun karena $s$ tetap. Jalur $2\\to3$ memanas pada $0.7\\,\\mathrm{MPa}$. Jalur $4\\to5$ membuang kalor pada $6\\,\\mathrm{kPa}$; $5\\to6$ menaikkan tekanan; $6\\to1$ memasukkan kalor pada $10\\,\\mathrm{MPa}$.",
        "formulaSources": [
          {
            "label": "UP3 (1)_Termo_2024.jpg",
            "url": "https://drive.google.com/file/d/1_SNEM8cXQqmfFrAE2x_9iPex-4lp_OWJ/view",
            "pages": [
              1
            ],
            "note": "Data dan susunan reheat mengikuti soal; penomoran enam keadaan dijelaskan di langkah ini."
          },
          {
            "label": "Copy of Chapter Applic Termo 1 (1).pdf",
            "url": "https://drive.google.com/file/d/1zKVEs9LlXsjyLFlitC3F7RO-egpxS-yo/view",
            "pages": [
              9,
              10
            ],
            "note": "Model Rankine dasar diperluas dengan turbin kedua dan pemanas ulang; bukan gambar reheat yang disalin dari materi."
          }
        ],
        "hint": "Setiap alat memiliki satu masuk dan satu keluar."
      },
      {
        "id": "s2",
        "title": "Cari sifat sebelum dan sesudah turbin tinggi",
        "content": "Pada keadaan 1, $p_1=10\\,\\mathrm{MPa}$ dan $T_1=480^\\circ\\mathrm C$. Sifat tambahan IAPWS-IF97 memberi\n$$h_1=3322.89\\,\\mathrm{kJ/kg},\\qquad s_1=6.53096\\,\\mathrm{kJ/(kg\\,K)}.$$\n\nKarena turbin tinggi isentropik, $s_2=s_1$. Dengan $p_2=0.7\\,\\mathrm{MPa}$, kita dapat $h_2=2685.62\\,\\mathrm{kJ/kg}$. Jangan mencari keadaan 2 hanya dari tekanan; satu sifat bebas lagi tetap perlu.",
        "formulaSources": [
          {
            "label": "Copy of Chapter Applic Termo 1 (1).pdf",
            "url": "https://drive.google.com/file/d/1zKVEs9LlXsjyLFlitC3F7RO-egpxS-yo/view",
            "pages": [
              9,
              10
            ],
            "note": "Ekspansi isentropik dan beda entalpi berasal dari model sumber."
          },
          {
            "label": "CoolProp: IAPWS-IF97 steam/water",
            "url": "https://coolprop.org/fluid_properties/IF97.html",
            "note": "Sifat air/uap tambahan memakai IAPWS-IF97. Neraca dan data soal tetap mengikuti sumber kuliah."
          }
        ],
        "checkpoint": {
          "prompt": "Sifat apa yang tetap melintasi turbin ideal?",
          "options": [
            {
              "id": "a",
              "label": "Entropi spesifik",
              "feedback": "Benar. Kerja turbin berasal dari turunnya entalpi pada entropi tetap."
            },
            {
              "id": "b",
              "label": "Entalpi spesifik",
              "feedback": "Entalpi tetap berlaku untuk katup adiabatik, bukan turbin yang memberi kerja.",
              "misconceptionTag": "model-choice"
            }
          ],
          "correctOptionId": "a"
        }
      },
      {
        "id": "s3",
        "title": "Cari keadaan cair dan kerja pompa",
        "content": "Kondensor mengeluarkan cair jenuh pada $6\\,\\mathrm{kPa}$. Nilai tambahannya $h_5=151.494\\,\\mathrm{kJ/kg}$ dan $v_5=0.00100645\\,\\mathrm{m^3/kg}$.\n\nUntuk cair hampir tak termampatkan,\n$$w_p\\simeq v_5(p_6-p_5)=0.00100645(10000-6)=10.0584\\,\\mathrm{kJ/kg}.$$\n\nMaka $h_6=h_5+w_p=161.552\\,\\mathrm{kJ/kg}$. Cek satuan: $\\mathrm{kPa\\,m^3/kg}=\\mathrm{kJ/kg}$.\n\nJika sifat cair dihitung secara isentropik penuh dengan IAPWS-IF97, $h_6=161.51807\\,\\mathrm{kJ/kg}$ dan $w_p=10.02408\\,\\mathrm{kJ/kg}$. Langkah berikut dan grafik memakai nilai ini. Pendekatan tadi berbeda hanya 0.03436 kJ/kg.",
        "formulaSources": [
          {
            "label": "Copy of Chapter Applic Termo 1 (1).pdf",
            "url": "https://drive.google.com/file/d/1zKVEs9LlXsjyLFlitC3F7RO-egpxS-yo/view",
            "pages": [
              10
            ],
            "note": "Neraca pompa diturunkan dengan pendekatan cair tak termampatkan; sumber memuat kerja pompa sebagai kenaikan entalpi."
          },
          {
            "label": "CoolProp: IAPWS-IF97 steam/water",
            "url": "https://coolprop.org/fluid_properties/IF97.html",
            "note": "Sifat air/uap tambahan memakai IAPWS-IF97. Neraca dan data soal tetap mengikuti sumber kuliah."
          }
        ],
        "rationale": {
          "whyThisMethod": "Pompa menerima cair, jadi kenaikan tekanannya butuh kerja yang jauh lebih kecil daripada turbin uap."
        }
      },
      {
        "id": "s4",
        "title": "Jumlahkan dua masukan kalor",
        "content": "Pemanas ulang memberi keadaan 3 pada $0.7\\,\\mathrm{MPa}$ dan $470^\\circ\\mathrm C$. Sifat tambahannya $h_3=3417.79\\,\\mathrm{kJ/kg}$.\n\nUntuk alat tunak tanpa kerja poros dan perubahan energi gerak, neraca energi memberi $q=h_{out}-h_{in}$. Jadi,\n$$q_{in}=(h_1-h_6)+(h_3-h_2)=3893.55\\,\\mathrm{kJ/kg}.$$\n\nAngka ini kalor per kilogram, bukan laju kalor dalam kW. Kita baru dapat laju kalor setelah mengetahui laju massa.",
        "formulaSources": [
          {
            "label": "UP3 (1)_Termo_2024.jpg",
            "url": "https://drive.google.com/file/d/1_SNEM8cXQqmfFrAE2x_9iPex-4lp_OWJ/view",
            "pages": [
              1
            ],
            "note": "Soal memakai satuan kJ/kg meskipun menyebut rate; pembahasan mempertahankan basis per kilogram."
          },
          {
            "label": "Copy of Chapter Applic Termo 1 (1).pdf",
            "url": "https://drive.google.com/file/d/1zKVEs9LlXsjyLFlitC3F7RO-egpxS-yo/view",
            "pages": [
              10
            ],
            "note": "Jumlah dua kenaikan entalpi diturunkan dari neraca boiler sumber."
          },
          {
            "label": "CoolProp: IAPWS-IF97 steam/water",
            "url": "https://coolprop.org/fluid_properties/IF97.html",
            "note": "Sifat air/uap tambahan memakai IAPWS-IF97. Neraca dan data soal tetap mengikuti sumber kuliah."
          }
        ]
      },
      {
        "id": "s5",
        "title": "Hitung kerja bersih dan efisiensi",
        "content": "Turbin rendah mengikuti $s_4=s_3=7.84670\\,\\mathrm{kJ/(kg\\,K)}$. Pada $p_4=6\\,\\mathrm{kPa}$, kita dapat $h_4=2417.43\\,\\mathrm{kJ/kg}$ dan kualitas uap $x_4\\approx0.9382$.\n\n$$w_t=(h_1-h_2)+(h_3-h_4)=1637.64\\,\\mathrm{kJ/kg}.$$\n$$w_{net}=w_t-w_p=1627.62\\,\\mathrm{kJ/kg},\\qquad\\eta=\\frac{w_{net}}{q_{in}}=0.4180.$$\n\nCek neraca: $q_{out}=h_4-h_5=2265.93\\,\\mathrm{kJ/kg}$, sehingga $q_{in}-q_{out}=w_{net}$.",
        "formulaSources": [
          {
            "label": "Copy of Chapter Applic Termo 1 (1).pdf",
            "url": "https://drive.google.com/file/d/1zKVEs9LlXsjyLFlitC3F7RO-egpxS-yo/view",
            "pages": [
              10
            ],
            "note": "Efisiensi mengikuti rasio kerja bersih terhadap kalor masuk; dua turbin dijumlahkan."
          },
          {
            "label": "CoolProp: IAPWS-IF97 steam/water",
            "url": "https://coolprop.org/fluid_properties/IF97.html",
            "note": "Sifat air/uap tambahan memakai IAPWS-IF97. Neraca dan data soal tetap mengikuti sumber kuliah."
          }
        ]
      },
      {
        "id": "s6",
        "title": "Nilai manfaat reheat tanpa klaim berlebih",
        "content": "Manfaat utama reheat adalah mengurangi kadar air saat uap keluar turbin rendah. Uap yang lebih kering menekan risiko erosi sudu.\n\nDua manfaat lain: kerja spesifik turbin bertambah, dan efisiensi dapat naik bila tekanan reheat dipilih dengan tepat. Kenaikan efisiensi tidak otomatis untuk semua tekanan reheat. Kita menambah kalor sekaligus kerja, jadi keduanya harus masuk perbandingan.",
        "formulaSources": [
          {
            "label": "UP3 (1)_Termo_2024.jpg",
            "url": "https://drive.google.com/file/d/1_SNEM8cXQqmfFrAE2x_9iPex-4lp_OWJ/view",
            "pages": [
              1
            ],
            "note": "Subsoal meminta manfaat reheat; penjelasan diturunkan dari perubahan keadaan turbin dan definisi efisiensi, bukan kutipan jawaban resmi."
          },
          {
            "label": "Copy of Chapter Applic Termo 1 (1).pdf",
            "url": "https://drive.google.com/file/d/1zKVEs9LlXsjyLFlitC3F7RO-egpxS-yo/view",
            "pages": [
              9,
              10
            ],
            "note": "Dasar kerja turbin, kadar dua fase, dan efisiensi Rankine."
          }
        ]
      }
    ],
    "finalAnswer": "a. Diagram memakai urutan $1\\to2\\to3\\to4\\to5\\to6\\to1$ yang dijelaskan di atas.\n\nb. $\\boxed{q_{in}\\approx3893.55\\,\\mathrm{kJ/kg}}$.\n\nc. $\\boxed{\\eta\\approx41.80\\%}$. d. Reheat mengurangi kelembapan buang, menaikkan kerja spesifik, dan dapat menaikkan efisiensi pada tekanan reheat yang tepat.",
    "takeaway": "Jangan hanya menghitung boiler. Pemanas ulang memasukkan kalor pada lintasan yang berbeda.",
    "simulations": [
      {
        "id": "termo-2024-up3-q2-ts",
        "type": "thermo-state-plot",
        "title": "Enam keadaan siklus Rankine dengan reheat",
        "caption": "Kurva memakai sifat IAPWS-IF97 pada tekanan dan suhu soal. Dua ekspansi serta pompa isentropik; tiga jalur kalor mengikuti tekanan tetap. Pembesaran memudahkan membaca keadaan 5 dan 6 yang berdekatan.",
        "playback": false,
        "params": [],
        "data": {
          "plot": "ts",
          "points": [
            6.530962366469698,
            753.1518879625785,
            6.530962366469698,
            438.10275255074157,
            7.846695910541305,
            743.1436974952019,
            7.846695910541305,
            309.31025915111593,
            0.520873325178042,
            309.31025915111593,
            0.520873325178042,
            309.5786142120526
          ],
          "stateLabels": "[\"1\", \"2\", \"3\", \"4\", \"5\", \"6\"]",
          "paths": "[{\"points\":[[6.530962366469698,753.1488856813575],[6.530962366469698,739.0186313030188],[6.530962366469698,725.1251919221203],[6.530962366469698,711.4660704521204],[6.530962366469698,698.0389272882093],[6.530962366469698,684.8419085627014],[6.530962366469698,671.873908690192],[6.530962366469698,659.1345101363801],[6.530962366469698,646.6233211205324],[6.530962366469698,634.3387466393914],[6.530962366469698,622.2774539416318],[6.530962366469698,610.4391499672741],[6.530962366469698,598.8180736547182],[6.530962366469698,587.4152899503847],[6.530962366469698,576.2301605549409],[6.530962366469698,565.2602638471335],[6.530962366469698,554.5030953876945],[6.530962366469698,543.956186786205],[6.530962366469698,533.6172840125327],[6.530962366469698,523.4846019066239],[6.530962366469698,513.5571753618764],[6.530962366469698,503.83533208733866],[6.530962366469698,494.32131711571617],[6.530962366469698,485.0201054608745],[6.530962366469698,475.9404467062482],[6.530962366469698,467.0961940174446],[6.530962366469698,459.2977848875746],[6.530962366469698,455.60836644757296],[6.530962366469698,451.9837912478484],[6.530962366469698,448.4224691276943],[6.530962366469698,444.9228524445557],[6.530962366469698,441.48343527250654],[6.530962366469698,438.10275255074157]],\"label\":\"1 \\u2192 2\"},{\"points\":[[6.5308927827835275,438.10275255074157],[6.583116198988455,438.10275255074157],[6.635339615193383,438.10275255074157],[6.687563031398311,438.10275255074157],[6.7396408637012115,443.881027452341],[6.790625899160126,453.42339693921434],[6.8405295134157225,463.27697814808243],[6.889388969689059,473.36545788205774],[6.937214359481807,483.64007621897196],[6.984024759428638,494.06582537289165],[7.029848484390692,504.6151980697817],[7.0747179087920005,515.2653065751147],[7.1186660145625265,525.9965484565083],[7.161724955352665,536.7919737162738],[7.203925738096661,547.6369469509953],[7.24529832158928,558.518913150602],[7.285871774946323,569.4271863479431],[7.325674368340805,580.3527360735903],[7.364733582398837,591.2879717014426],[7.403076064083256,602.2265332226551],[7.440727562134262,613.1630972709822],[7.477712866546386,624.0932043567992],[7.514055765540543,635.0131099045586],[7.549779024661132,645.9196589839146],[7.584904387060945,656.8101828831826],[7.619452591270477,667.682414794281],[7.653443401893359,678.5344216216537],[7.686895648900637,689.3645490530099],[7.719827271918638,700.1713773492766],[7.752255366752455,710.9536856995409],[7.78419623217132,721.7104233711415],[7.815665415627331,732.4406862296245],[7.84667775707214,743.1436974952019]],\"label\":\"2 \\u2192 3\"},{\"points\":[[7.846695910541305,743.148763134113],[7.846695910541305,719.1864271533811],[7.846695910541305,695.8299202026444],[7.846695910541305,673.0742816910139],[7.846695910541305,650.91421182374],[7.846695910541305,629.34406284477],[7.846695910541305,608.357839290741],[7.846695910541305,587.9492040313124],[7.846695910541305,568.1114872591505],[7.846695910541305,548.8376961199953],[7.846695910541305,530.120523398908],[7.846695910541305,511.95235469398136],[7.846695910541305,494.3252749429097],[7.846695910541305,477.2310771999663],[7.846695910541305,460.6612794342328],[7.846695910541305,444.6071591609907],[7.846695910541305,429.0598213627268],[7.846695910541305,414.0103229819191],[7.846695910541305,399.44988803766586],[7.846695910541305,385.3702621360285],[7.846695910541305,371.76427512601674],[7.846695910541305,358.62670762054563],[7.846695910541305,345.9555932990627],[7.846695910541305,336.1471310743152],[7.846695910541305,332.9032692643439],[7.846695910541305,329.73019887412556],[7.846695910541305,326.6254947972517],[7.846695910541305,323.58684132530243],[7.846695910541305,320.6120265429945],[7.846695910541305,317.6989370190914],[7.846695910541305,314.84555277658535],[7.846695910541305,312.04994252657036],[7.846695910541305,309.310259151116]],\"label\":\"3 \\u2192 4\"},{\"points\":[[7.846616258344828,309.31025915111593],[7.617694522031487,309.31025915111593],[7.388772785718141,309.31025915111593],[7.159851049404796,309.31025915111593],[6.930929313091454,309.31025915111593],[6.702007576778108,309.31025915111593],[6.473085840464765,309.31025915111593],[6.24416410415142,309.31025915111593],[6.015242367838075,309.31025915111593],[5.786320631524733,309.31025915111593],[5.557398895211388,309.31025915111593],[5.3284771588980435,309.31025915111593],[5.099555422584701,309.31025915111593],[4.870633686271354,309.31025915111593],[4.641711949958011,309.31025915111593],[4.4127902136446675,309.31025915111593],[4.183868477331323,309.31025915111593],[3.954946741017979,309.31025915111593],[3.726025004704635,309.31025915111593],[3.4971032683912897,309.31025915111593],[3.2681815320779455,309.31025915111593],[3.0392597957646026,309.31025915111593],[2.810338059451259,309.31025915111593],[2.5814163231379132,309.31025915111593],[2.3524945868245695,309.31025915111593],[2.1235728505112257,309.31025915111593],[1.8946511141978815,309.31025915111593],[1.665729377884537,309.31025915111593],[1.4368076415711937,309.31025915111593],[1.2078859052578486,309.31025915111593],[0.9789641689445052,309.31025915111593],[0.7500424326311602,309.31025915111593],[0.5211206963178172,309.31025815111593]],\"label\":\"4 \\u2192 5\"},{\"points\":[[0.520873325178042,309.3067029762504],[0.520873325178042,309.3067444720373],[0.520873325178042,309.30679679451174],[0.520873325178042,309.3068627685303],[0.520873325178042,309.3069459560343],[0.520873325178042,309.30705084839764],[0.520873325178042,309.3071831089801],[0.520873325178042,309.3073498789996],[0.520873325178042,309.3075601632631],[0.520873325178042,309.30782531662544],[0.520873325178042,309.30815965750776],[0.520873325178042,309.3085812417088],[0.520873325178042,309.30911283846035],[0.520873325178042,309.30978316170524],[0.520873325178042,309.31062842351247],[0.520873325178042,309.31169429421],[0.520873325178042,309.31303837618094],[0.520873325178042,309.3147333266785],[0.520873325178042,309.3168708011012],[0.520873325178042,309.31956643416436],[0.520873325178042,309.3229661351052],[0.520873325178042,309.32725404827147],[0.520873325178042,309.3326626271341],[0.520873325178042,309.33948539464205],[0.520873325178042,309.3480931250292],[0.520873325178042,309.3589543941846],[0.520873325178042,309.3726617249688],[0.520873325178042,309.3899649250147],[0.520873325178042,309.411813712843],[0.520873325178042,309.4394124046844],[0.520873325178042,309.47429036445254],[0.520873325178042,309.51839321477155],[0.520873325178042,309.57420163643894]],\"label\":\"5 \\u2192 6\"},{\"points\":[[0.5208911710288827,309.5786142120526],[0.8282275168419369,333.3330520907374],[1.1144871195129824,357.02703584952525],[1.3824901646629295,380.6107193735837],[1.6344932845335314,404.02540445379805],[1.8723482910848042,427.2029456553367],[2.0976357536035186,450.0646878469431],[2.3117549305307805,472.5195314237177],[2.515974847411481,494.46041339072417],[2.711455627786049,515.7579578844003],[2.8992474959441354,536.2491141281714],[3.0802796883746555,555.7169546077347],[3.2553638071540156,573.8549015144197],[3.425500475610263,584.1494879985264],[3.5945989012513326,584.1494879985264],[3.763697326892404,584.1494879985264],[3.9327957525334742,584.1494879985264],[4.101894178174544,584.1494879985264],[4.270992603815616,584.1494879985264],[4.440091029456686,584.1494879985264],[4.609189455097756,584.1494879985264],[4.778287880738827,584.1494879985264],[4.947386306379897,584.1494879985264],[5.116484732020967,584.1494879985264],[5.285583157662039,584.1494879985264],[5.454681583303108,584.1494879985264],[5.623870869434808,584.8091656578755],[5.790427438023573,601.7816091133341],[5.951823803840914,624.0904605240958],[6.106903199884758,651.1928968571211],[6.255165951732552,682.3096179422857],[6.396476863753173,716.5730441970013],[6.530968972835892,753.1518879625785]],\"label\":\"6 \\u2192 1\"}]",
          "xLabel": "s\\;(\\mathrm{kJ/(kg\\,K)})",
          "yLabel": "T\\;(\\mathrm K)"
        }
      }
    ]
  },
  {
    "id": "termo-2024-up3-q3",
    "kind": "problem",
    "slug": "termo-2024-up3-q3",
    "title": "Turbojet: pemulihan tekanan dan kecepatan nosel",
    "source": "UP3 2024 · Soal 3",
    "sourceDetails": {
      "url": "https://drive.google.com/file/d/1_SNEM8cXQqmfFrAE2x_9iPex-4lp_OWJ/view",
      "file": "UP3 (1)_Termo_2024.jpg",
      "pages": [
        1
      ],
      "original": "3. (35%) A turbojet aircraft is flying at an altitude of 5 km where the ambient pressure is approximately 50 kPa and the ambient temperature is -20 °C. The velocity of the aircraft is 280 m/s. The pressure ratio across the compressor is 14, and the cycle maximum temperature is 1450 K. Turbine, nozzle, and diffuser operate isentropically, while the isentropic efficiency of the compressor is 85%. For the turbojet engine:\na) Draw the schematic of the process in the turbojet engine, including the diffuser and nozzle\nb) Draw the T-s diagram for the processes in the turbojet engine\nc) Calculate the maximum pressure in the turbojet system [kPa]\nd) Determine the rate of heat addition per kg of air flowing [kJ/kg]\ne) Estimate the velocity of air exit from the nozzle [m/s]",
      "originalLanguage": "en",
      "references": [
        {
          "url": "https://drive.google.com/file/d/1yXqotqF0M3R9sk0pwN0gAq_FVmXUHfyV/view",
          "title": "Chapter 9 Moran.pptx",
          "pages": [
            52,
            53
          ]
        },
        {
          "url": "https://drive.google.com/file/d/1yXqotqF0M3R9sk0pwN0gAq_FVmXUHfyV/view",
          "title": "Chapter 9 Moran.pptx",
          "pages": [
            53,
            54
          ]
        },
        {
          "url": "https://drive.google.com/file/d/1yXqotqF0M3R9sk0pwN0gAq_FVmXUHfyV/view",
          "title": "Chapter 9 Moran.pptx",
          "pages": [
            27,
            28,
            53
          ]
        },
        {
          "url": "https://drive.google.com/file/d/1yXqotqF0M3R9sk0pwN0gAq_FVmXUHfyV/view",
          "title": "Chapter 9 Moran.pptx",
          "pages": [
            53,
            55
          ]
        }
      ]
    },
    "sourceNotes": [
      "Nilai numerik memakai properti gas ideal tambahan CoolProp. Kalor jenis tidak dibekukan pada suhu ruang; tabel kuliah dapat memberi selisih kecil."
    ],
    "analysisFormat": "thermal-fluid",
    "known": "Pesawat bergerak melalui udara dingin. Diffuser memperlambat aliran sebelum kompresor, lalu nosel mempercepat gas setelah turbin.",
    "assumptions": [
      "Aliran tunak; udara ideal dengan kalor jenis berubah terhadap suhu. Pembakaran diganti kalor masuk.",
      "Turbin hanya memasok kerja kompresor, $w_t=w_c$; daya alat bantu dan perubahan massa bahan bakar diabaikan.",
      "Kecepatan kecil pada titik 1 sampai 4; pertahankan energi gerak di inlet a dan outlet 5.",
      "Nosel mengembang sampai tekanan sekitar, $p_5=p_a$. Kalor bocor dan rugi tekanan ruang bakar diabaikan."
    ],
    "exam": {
      "term": "UP3",
      "year": 2024,
      "number": 3
    },
    "difficulty": "lanjut",
    "estimatedMinutes": 45,
    "tags": [
      "m08",
      "up3",
      "essay"
    ],
    "statement": "Pesawat terbang pada ketinggian $5\\,\\mathrm{km}$, tekanan sekitar $50\\,\\mathrm{kPa}$, dan suhu $-20^\\circ\\mathrm C$. Kecepatan pesawat $280\\,\\mathrm{m/s}$. Rasio tekanan kompresor 14 dan suhu tertinggi siklus $1450\\,\\mathrm K$. Turbin, diffuser, dan nosel isentropik; efisiensi isentropik kompresor 85%.\n\na. Gambar alur alat termasuk diffuser dan nosel. b. Gambar proses pada $T-s$. c. Hitung tekanan tertinggi. d. Hitung kalor masuk per kilogram udara. e. Taksir kecepatan keluar nosel.",
    "given": [
      "Soal: $T_a=253.15\\,\\mathrm K$, $p_a=50\\,\\mathrm{kPa}$, $V_a=280\\,\\mathrm{m/s}$.",
      "Soal: $p_2/p_1=14$, $T_3=1450\\,\\mathrm K$, $\\eta_c=0.85$.",
      "Sifat tambahan: udara ideal dengan $c_p(T)$, $R=0.287049\\,\\mathrm{kJ/(kg\\,K)}$."
    ],
    "asked": "a-b. Dua diagram berlabel. c. $p_{max}$. d. $q_{in}$. e. $V_5$.",
    "simulation": {
      "id": "termo-2024-up3-q3-scheme",
      "type": "thermo-schematic",
      "title": "Skema sistem dan titik keadaan",
      "caption": "Turbojet memakai alur terbuka: udara a → diffuser 1 → kompresor 2 → pemanas/ruang bakar 3 → turbin 4 → nosel 5. Turbin menggerakkan kompresor; panah kerja bukan daya keluaran bersih.",
      "params": [],
      "playback": false,
      "data": {
        "kind": "turbojet"
      }
    },
    "steps": [
      {
        "id": "s1",
        "title": "Tetapkan alur dan arah pada diagram",
        "content": "Gunakan urutan $a\\to1\\to2\\to3\\to4\\to5$ sesuai skema. Pada $T-s$, diffuser $a\\to1$ naik vertikal. Kompresor nyata $1\\to2$ naik ke kanan, sedangkan titik bantu $2s$ berada tepat di atas 1.\n\nPemanasan $2\\to3$ bergerak ke kanan pada tekanan tetap. Turbin $3\\to4$ dan nosel $4\\to5$ turun pada entropi tetap. Nosel mengubah entalpi menjadi energi gerak, bukan kerja poros.",
        "formulaSources": [
          {
            "label": "Chapter 9 Moran.pptx",
            "url": "https://drive.google.com/file/d/1yXqotqF0M3R9sk0pwN0gAq_FVmXUHfyV/view",
            "pages": [
              52,
              53
            ],
            "note": "Alur turbojet dan hubungan kerja turbin-kompresor tertulis pada slide."
          }
        ]
      },
      {
        "id": "s2",
        "title": "Pulihkan tekanan di diffuser",
        "content": "Neraca energi diffuser adiabatik memberi\n$$h_1-h_a=\\frac{V_a^2-V_1^2}{2000}\\simeq\\frac{280^2}{2000}=39.20\\,\\mathrm{kJ/kg}.$$\n\nDengan $c_p(T)$, kita memperoleh $T_1\\approx292.21\\,\\mathrm K$. Syarat $s_1=s_a$ memberi\n$$\\ln\\frac{p_1}{p_a}=\\frac{s^\\circ(T_1)-s^\\circ(T_a)}{R},\\qquad p_1\\approx82.574\\,\\mathrm{kPa}.$$\n\nFaktor 2000 mengubah $V^2/2$ dari J/kg ke kJ/kg.",
        "formulaSources": [
          {
            "label": "Chapter 9 Moran.pptx",
            "url": "https://drive.google.com/file/d/1yXqotqF0M3R9sk0pwN0gAq_FVmXUHfyV/view",
            "pages": [
              53,
              54
            ],
            "note": "Neraca diffuser dan hubungan isentropik mengikuti contoh turbojet sumber."
          },
          {
            "label": "CoolProp: ideal-gas properties",
            "url": "https://coolprop.org/coolprop/IdealGas.html",
            "note": "Sifat gas ideal tambahan dengan kalor jenis berubah terhadap suhu; hanya selisih h, u, dan s yang dipakai. Bukan angka tabel atau kunci resmi dosen."
          }
        ],
        "rationale": {
          "whyThisMethod": "Tekanan udara naik sebelum kompresor. Karena itu, rasio 14 mengalikan tekanan setelah diffuser."
        },
        "checkpoint": {
          "prompt": "Tekanan masuk kompresor mana yang dipakai?",
          "options": [
            {
              "id": "a",
              "label": "$p_1$ setelah diffuser",
              "feedback": "Benar. Diffuser telah menaikkan tekanan statik."
            },
            {
              "id": "b",
              "label": "$p_a$ langsung dari udara sekitar",
              "feedback": "Pilihan itu membuang pemulihan tekanan dari energi gerak pesawat.",
              "misconceptionTag": "model-choice"
            }
          ],
          "correctOptionId": "a"
        }
      },
      {
        "id": "s3",
        "title": "Hitung kompresor dan tekanan tertinggi",
        "content": "Tekanan tertinggi ada setelah kompresor dan sepanjang pemanas:\n$$p_{max}=p_2=p_3=14p_1\\approx1156.03\\,\\mathrm{kPa}.$$\n\nCari $T_{2s}$ dari $s_{2s}=s_1$ pada tekanan ini. Hasilnya $T_{2s}\\approx613.73\\,\\mathrm K$. Efisiensi kompresor menghubungkan kerja ideal dan nyata:\n$$w_c=h_2-h_1=\\frac{h_{2s}-h_1}{0.85}\\approx387.27\\,\\mathrm{kJ/kg}.$$\n\nMaka $T_2\\approx668.50\\,\\mathrm K$, lebih tinggi daripada $T_{2s}$.",
        "formulaSources": [
          {
            "label": "Chapter 9 Moran.pptx",
            "url": "https://drive.google.com/file/d/1yXqotqF0M3R9sk0pwN0gAq_FVmXUHfyV/view",
            "pages": [
              27,
              28,
              53
            ],
            "note": "Kerja kompresor nyata diturunkan memakai efisiensi isentropik; rasio tekanan berasal dari soal."
          },
          {
            "label": "CoolProp: ideal-gas properties",
            "url": "https://coolprop.org/coolprop/IdealGas.html",
            "note": "Sifat gas ideal tambahan dengan kalor jenis berubah terhadap suhu; hanya selisih h, u, dan s yang dipakai. Bukan angka tabel atau kunci resmi dosen."
          }
        ]
      },
      {
        "id": "s4",
        "title": "Hitung kalor dan keadaan keluar turbin",
        "content": "Pemanas tidak memberi kerja poros, jadi\n$$q_{in}=h(1450\\,\\mathrm K)-h(668.50\\,\\mathrm K)\\approx895.90\\,\\mathrm{kJ/kg}.$$\n\nTurbin memasok kerja kompresor. Karena $h_3-h_4=w_c$, kita dapat $T_4\\approx1123.38\\,\\mathrm K$. Hubungan isentropik $s_4=s_3$ lalu memberi $p_4\\approx403.16\\,\\mathrm{kPa}$.\n\nTekanan ini masih di atas tekanan sekitar. Sisa penurunan tekanan terjadi di nosel.",
        "formulaSources": [
          {
            "label": "Chapter 9 Moran.pptx",
            "url": "https://drive.google.com/file/d/1yXqotqF0M3R9sk0pwN0gAq_FVmXUHfyV/view",
            "pages": [
              52,
              53
            ],
            "note": "Turbin hanya menyuplai kompresor; neraca kalor adalah selisih entalpi pemanas."
          },
          {
            "label": "CoolProp: ideal-gas properties",
            "url": "https://coolprop.org/coolprop/IdealGas.html",
            "note": "Sifat gas ideal tambahan dengan kalor jenis berubah terhadap suhu; hanya selisih h, u, dan s yang dipakai. Bukan angka tabel atau kunci resmi dosen."
          }
        ]
      },
      {
        "id": "s5",
        "title": "Ubah entalpi nosel menjadi kecepatan",
        "content": "Dengan $p_5=50\\,\\mathrm{kPa}$ dan $s_5=s_4$, suhu keluar nosel sekitar $655.50\\,\\mathrm K$. Neraca nosel memberi\n$$V_5=\\sqrt{V_4^2+2000(h_4-h_5)}\\simeq\\sqrt{2000(522.487)}\\approx1022.24\\,\\mathrm{m/s}.$$\n\nCek: $V_5>V_a$ dan $h_5<h_4$. Hasil bergantung pada asumsi ekspansi sampai tekanan sekitar; nosel yang tidak mencapai tekanan itu perlu analisis berbeda.",
        "formulaSources": [
          {
            "label": "Chapter 9 Moran.pptx",
            "url": "https://drive.google.com/file/d/1yXqotqF0M3R9sk0pwN0gAq_FVmXUHfyV/view",
            "pages": [
              53,
              55
            ],
            "note": "Kecepatan keluar diturunkan dari neraca energi nosel dalam model turbojet sumber."
          },
          {
            "label": "CoolProp: ideal-gas properties",
            "url": "https://coolprop.org/coolprop/IdealGas.html",
            "note": "Sifat gas ideal tambahan dengan kalor jenis berubah terhadap suhu; hanya selisih h, u, dan s yang dipakai. Bukan angka tabel atau kunci resmi dosen."
          }
        ]
      }
    ],
    "finalAnswer": "a-b. Alur alat dan arah $T-s$ mengikuti $a\\to1\\to2\\to3\\to4\\to5$.\n\nc. $\\boxed{p_{max}\\approx1156\\,\\mathrm{kPa}}$.\n\nd. $\\boxed{q_{in}\\approx895.9\\,\\mathrm{kJ/kg}}$.\n\ne. $\\boxed{V_5\\approx1022\\,\\mathrm{m/s}}$ dengan udara ideal $c_p(T)$ dan nosel mengembang sampai $50\\,\\mathrm{kPa}$.",
    "takeaway": "Diffuser memengaruhi tekanan maksimum. Nosel memerlukan energi gerak meskipun alat inti tidak.",
    "simulations": [
      {
        "id": "termo-2024-up3-q3-ts",
        "type": "thermo-state-plot",
        "title": "Turbojet: proses terbuka dari a sampai 5",
        "caption": "Urutan diffuser, kompresor, pemanas, turbin, dan nosel mengikuti skema. Garis putus kompresor hanya menandai keadaan ujung yang diketahui. Tidak ada proses pendinginan kembali ke a pada mesin terbuka ini.",
        "playback": false,
        "params": [],
        "data": {
          "plot": "ts",
          "points": [
            0.0,
            253.15,
            0.0,
            292.20546116357065,
            0.09065627075544835,
            668.5022433782011,
            0.9712661533983544,
            1450,
            0.9712661533983553,
            1123.3815380310848,
            0.9712661533983553,
            655.4978223285675
          ],
          "stateLabels": "[\"a\", \"1\", \"2\", \"3\", \"4\", \"5\"]",
          "paths": "[{\"points\":[[0.0,253.15],[0.0,292.20546116357065]],\"label\":\"a \\u2192 1\"},{\"points\":[[0.0,292.20546116357065],[0.09065627075544835,668.5022433782011]],\"label\":\"1 \\u2192 2\",\"dashed\":true},{\"points\":[[0.09065627075544835,668.5022433782011],[0.12905123672370866,692.9240482726324],[0.166320379269699,717.3458531670635],[0.20253856495998335,741.7676580614948],[0.237772564775244,766.1894629559259],[0.2720821863132086,790.6112678503572],[0.30552122599119613,815.0330727447883],[0.3381382721042536,839.4548776392196],[0.36997738396296675,863.8766825336509],[0.4010786678122642,888.298487428082],[0.4314787665748767,912.7202923225133],[0.46121127748933066,937.1420972169444],[0.49030710928404186,961.5639021113757],[0.5187947885397799,985.985707005807],[0.5467007232585512,1010.4075119002382],[0.5740494303115362,1034.8293167946695],[0.600863732328957,1059.2511216891005],[0.6271649286776846,1083.6729265835318],[0.6529729444136221,1108.094731477963],[0.6783064604668034,1132.5165363723943],[0.7031830277951583,1156.9383412668253],[0.7276191678088386,1181.3601461612566],[0.751630461005627,1205.7819510556878],[0.7752316254567111,1230.203755950119],[0.7984365865303946,1254.6255608445504],[0.8212585390308096,1279.0473657389816],[0.843710002752295,1303.4691706334127],[0.8658028723020035,1327.890975527844],[0.8875484619187208,1352.3127804222752],[0.9089575459110382,1376.7345853167062],[0.9300403952494047,1401.1563902111375],[0.9508068107716676,1425.5781951055687],[0.9712661533983544,1450.0]],\"label\":\"2 \\u2192 3\"},{\"points\":[[0.9712661533983544,1450],[0.9712661533983553,1123.3815380310848]],\"label\":\"3 \\u2192 4\"},{\"points\":[[0.9712661533983553,1123.3815380310848],[0.9712661533983553,655.4978223285675]],\"label\":\"4 \\u2192 5\"}]",
          "xLabel": "s-s_a\\;(\\mathrm{kJ/(kg\\,K)})",
          "yLabel": "T\\;(\\mathrm K)"
        }
      }
    ]
  },
  {
    "id": "termo-2024-up3-q4",
    "kind": "problem",
    "slug": "termo-2024-up3-q4",
    "title": "Refrigerator R134a dan dampak kebocoran",
    "source": "UP3 2024 · Soal 4",
    "sourceDetails": {
      "url": "https://drive.google.com/file/d/1_SNEM8cXQqmfFrAE2x_9iPex-4lp_OWJ/view",
      "file": "UP3 (1)_Termo_2024.jpg",
      "pages": [
        1
      ],
      "original": "4. (25%) A vapor-compression refrigerator is using R-134 a as its working fluid. The refrigerant enters the compressor as saturated vapor at a temperature of -8 °C and exits the compressor at 10 bar, 50 °C. The refrigerant exits the condenser as saturated liquid. The refrigerant mass flow rate is 0.2 kg/s. Calculate:\na) The compressor power [kW]\nb) The isentropic efficiency of the compressor [%]\nc) The refrigeration capacity [ton] (1 ton of refrigeration is equal to 211 kJ/min)\nd) The Coefficient of Performance (COP).\ne) What will happen when the refrigerant is leaking so that its mass flow rate is reduced? Focus your explanation based on the effect to the compressor and the refrigerant states in the system.",
      "originalLanguage": "en",
      "references": [
        {
          "url": "https://drive.google.com/file/d/1x1WpM61cp3jd5RbFSv5UckFWnU9qRnWk/view",
          "title": "Chapter 10 Moran.pdf",
          "pages": [
            21,
            22
          ]
        },
        {
          "url": "https://drive.google.com/file/d/1x1WpM61cp3jd5RbFSv5UckFWnU9qRnWk/view",
          "title": "Chapter 10 Moran.pdf",
          "pages": [
            7,
            22
          ]
        },
        {
          "url": "https://drive.google.com/file/d/1x1WpM61cp3jd5RbFSv5UckFWnU9qRnWk/view",
          "title": "Chapter 10 Moran.pdf",
          "pages": [
            5,
            6,
            22
          ]
        },
        {
          "url": "https://drive.google.com/file/d/1_SNEM8cXQqmfFrAE2x_9iPex-4lp_OWJ/view",
          "title": "UP3 (1)_Termo_2024.jpg",
          "pages": [
            1
          ]
        },
        {
          "url": "https://drive.google.com/file/d/1x1WpM61cp3jd5RbFSv5UckFWnU9qRnWk/view",
          "title": "Chapter 10 Moran.pdf",
          "pages": [
            22
          ]
        },
        {
          "url": "https://drive.google.com/file/d/1FBveZVfpmNIucrCidKFmMQL-esZb-yNc/view",
          "title": "UP3 (2)_Termo_2024.jpg",
          "pages": [
            1
          ]
        },
        {
          "url": "https://drive.google.com/file/d/1x1WpM61cp3jd5RbFSv5UckFWnU9qRnWk/view",
          "title": "Chapter 10 Moran.pdf",
          "pages": [
            7,
            12
          ]
        }
      ]
    },
    "sourceNotes": [
      "Data keadaan sama dengan contoh pompa kalor pada Ch 10 hlm.21 sampai 22. Pembahasan menghitung ulang kapasitas dan COP untuk fungsi refrigerator.",
      "Subsoal e berada pada foto kedua UP3 (2)_Termo_2024.jpg. Tautannya tersedia pada rujukan langkah kebocoran.",
      "Subsoal e berada pada foto UP3 (2); tautannya tersedia pada rujukan langkah terakhir. Halaman utama dan foto lanjutan bersama-sama memuat seluruh soal."
    ],
    "analysisFormat": "thermal-fluid",
    "known": "R134a masuk kompresor sebagai uap jenuh. Setelah mengembun, refrigeran melewati katup ekspansi lalu menyerap kalor di evaporator.",
    "assumptions": [
      "Setiap alat tunak, dengan perubahan energi gerak dan ketinggian kecil.",
      "Kompresor adiabatik. Katup adiabatik tanpa kerja, sehingga $h_4=h_3$.",
      "Rugi tekanan di kondensor dan evaporator diabaikan untuk hitungan awal.",
      "Pembahasan kebocoran membedakan keadaan tetap sebagai uji matematis dari perubahan keadaan pada mesin nyata."
    ],
    "exam": {
      "term": "UP3",
      "year": 2024,
      "number": 4
    },
    "difficulty": "lanjut",
    "estimatedMinutes": 35,
    "tags": [
      "m09",
      "up3",
      "essay"
    ],
    "statement": "Refrigerator memakai R134a. Uap jenuh masuk kompresor pada $-8^\\circ\\mathrm C$ dan keluar pada $10\\,\\mathrm{bar}$, $50^\\circ\\mathrm C$. Refrigeran keluar kondensor sebagai cair jenuh, dengan laju massa $0.2\\,\\mathrm{kg/s}$.\n\na. Hitung daya kompresor. b. Hitung efisiensi isentropik kompresor. c. Hitung kapasitas dalam ton refrigerasi, dengan $1\\,\\mathrm{ton}=211\\,\\mathrm{kJ/min}$. d. Hitung COP. e. Jelaskan dampak kebocoran yang menurunkan laju massa, termasuk kerja kompresor dan keadaan refrigeran.",
    "given": [
      "Soal: R134a; $T_1=-8^\\circ\\mathrm C$, uap jenuh; $p_2=p_3=10\\,\\mathrm{bar}$; $T_2=50^\\circ\\mathrm C$; keadaan 3 cair jenuh.",
      "Soal: $\\dot m=0.2\\,\\mathrm{kg/s}$; $1\\,\\mathrm{ton}=211\\,\\mathrm{kJ/min}$.",
      "Tabel materi Ch 10 hlm. 22: $h_1=242.54$, $h_2=280.19$, $h_3=105.29$, $h_{2s}=274.18\\,\\mathrm{kJ/kg}$; $s_1=0.9239\\,\\mathrm{kJ/(kg\\,K)}$, $p_1=2.1704\\,\\mathrm{bar}$."
    ],
    "asked": "a. $\\dot W_c$; b. $\\eta_c$; c. kapasitas refrigerasi; d. $COP_R$; e. dampak kebocoran.",
    "simulation": {
      "id": "termo-2024-up3-q4-scheme",
      "type": "thermo-schematic",
      "title": "Skema sistem dan titik keadaan",
      "caption": "Titik 1 masuk kompresor, 2 keluar kompresor, 3 keluar kondensor, dan 4 keluar katup. Kalor masuk di evaporator; kalor keluar di kondensor; kompresor menerima kerja.",
      "params": [],
      "playback": false,
      "data": {
        "kind": "refrigeration"
      }
    },
    "steps": [
      {
        "id": "s1",
        "title": "Tentukan sifat empat keadaan",
        "content": "Kita dapat memakai tabel materi karena keadaan R134a sama persis dengan soal. Tabel memberi $h_1=242.54$, $h_2=280.19$, dan $h_3=105.29\\,\\mathrm{kJ/kg}$.\n\nKatup tidak menghasilkan kerja dan hampir tidak bertukar kalor. Neraca energi menyisakan $h_4=h_3=105.29\\,\\mathrm{kJ/kg}$. Untuk pembanding kompresor ideal, $p_{2s}=p_2$ dan $s_{2s}=s_1$ memberi $h_{2s}=274.18\\,\\mathrm{kJ/kg}$.",
        "formulaSources": [
          {
            "label": "Chapter 10 Moran.pdf",
            "url": "https://drive.google.com/file/d/1x1WpM61cp3jd5RbFSv5UckFWnU9qRnWk/view",
            "pages": [
              21,
              22
            ],
            "note": "Angka h, s, dan tekanan berasal langsung dari contoh materi dengan keadaan sama. Contoh sumber menghitung pompa kalor; soal ini meminta refrigerator."
          }
        ],
        "hint": "Pisahkan keadaan nyata 2 dari keadaan ideal 2s."
      },
      {
        "id": "s2",
        "title": "Hitung daya dan efisiensi kompresor",
        "content": "Neraca kompresor tunak adiabatik memberi $\\dot W_c=\\dot m(h_2-h_1)$. Jadi,\n$$\\dot W_c=0.2(280.19-242.54)=7.53\\,\\mathrm{kW}.$$\n\nKerja ideal lebih kecil daripada kerja nyata:\n$$\\eta_c=\\frac{h_{2s}-h_1}{h_2-h_1}=\\frac{274.18-242.54}{280.19-242.54}=0.8404.$$\n\nHasil 84.04% berada antara nol dan satu.",
        "formulaSources": [
          {
            "label": "Chapter 10 Moran.pdf",
            "url": "https://drive.google.com/file/d/1x1WpM61cp3jd5RbFSv5UckFWnU9qRnWk/view",
            "pages": [
              7,
              22
            ],
            "note": "Persamaan daya dan efisiensi kompresor tertulis pada materi; substitusi memakai data soal."
          }
        ]
      },
      {
        "id": "s3",
        "title": "Hitung kapasitas dan COP refrigerator",
        "content": "Evaporator menyerap kalor dari ruang dingin:\n$$\\dot Q_L=\\dot m(h_1-h_4)=0.2(242.54-105.29)=27.45\\,\\mathrm{kW}.$$\n\nKonversi kapasitas memberi\n$$\\frac{27.45(60)}{211}=7.806\\,\\mathrm{ton},\\qquad COP_R=\\frac{27.45}{7.53}=3.645.$$\n\nHati-hati, COP pompa kalor memakai kalor kondensor. Nilainya berbeda dari COP refrigerator yang diminta.",
        "formulaSources": [
          {
            "label": "Chapter 10 Moran.pdf",
            "url": "https://drive.google.com/file/d/1x1WpM61cp3jd5RbFSv5UckFWnU9qRnWk/view",
            "pages": [
              5,
              6,
              22
            ],
            "note": "Neraca evaporator dan COP refrigerator; tabel keadaan tetap sama meski contoh hlm. 22 memakai COP pompa kalor."
          },
          {
            "label": "UP3 (1)_Termo_2024.jpg",
            "url": "https://drive.google.com/file/d/1_SNEM8cXQqmfFrAE2x_9iPex-4lp_OWJ/view",
            "pages": [
              1
            ],
            "note": "Konversi 1 ton = 211 kJ/min diberikan pada soal."
          }
        ],
        "checkpoint": {
          "prompt": "Kalor mana masuk pembilang $COP_R$?",
          "options": [
            {
              "id": "a",
              "label": "Kalor yang diserap evaporator",
              "feedback": "Benar. Fungsi refrigerator adalah mengambil kalor dari ruang dingin."
            },
            {
              "id": "b",
              "label": "Kalor yang dibuang kondensor",
              "feedback": "Itu pembilang COP pompa kalor.",
              "misconceptionTag": "model-choice"
            }
          ],
          "correctOptionId": "a"
        }
      },
      {
        "id": "s4",
        "title": "Cek neraca energi satu siklus",
        "content": "Kondensor membuang\n$$\\dot Q_H=\\dot m(h_2-h_3)=34.98\\,\\mathrm{kW}.$$\n\nCek silang: $\\dot Q_H=\\dot Q_L+\\dot W_c=27.45+7.53$. Neraca cocok. Hubungan $COP_{HP}=COP_R+1$ juga memberi $4.645$, sesuai contoh pompa kalor pada materi setelah pembulatan.",
        "formulaSources": [
          {
            "label": "Chapter 10 Moran.pdf",
            "url": "https://drive.google.com/file/d/1x1WpM61cp3jd5RbFSv5UckFWnU9qRnWk/view",
            "pages": [
              22
            ],
            "note": "Pemeriksaan memakai angka kondensor pada sumber dan neraca siklus; bukan target COP sumber yang disalin ke refrigerator."
          }
        ]
      },
      {
        "id": "s5",
        "title": "Bedakan dua dampak kebocoran",
        "content": "Jika semua keadaan 1 sampai 4 tetap, $\\dot Q_L$ dan $\\dot W_c$ turun sebanding dengan $\\dot m$. Rasio COP tidak berubah dalam uji terbatas ini.\n\nPada mesin nyata, kebocoran juga mengubah tekanan evaporator, derajat panas lanjut, dan aliran ke kompresor. Pendinginan motor oleh refrigeran dapat berkurang; suhu buang dapat naik. Jadi, kita tidak boleh memastikan daya atau COP hanya dari turunnya laju massa. Kita perlu keadaan baru dan karakteristik kompresor.",
        "formulaSources": [
          {
            "label": "UP3 (2)_Termo_2024.jpg",
            "url": "https://drive.google.com/file/d/1FBveZVfpmNIucrCidKFmMQL-esZb-yNc/view",
            "pages": [
              1
            ],
            "note": "Subsoal e meminta dampak kebocoran. Foto lanjutan menjadi sumber subsoal e untuk paket 2024. Hubungan laju dan keadaan dijelaskan sebagai analisis bersyarat."
          },
          {
            "label": "Chapter 10 Moran.pdf",
            "url": "https://drive.google.com/file/d/1x1WpM61cp3jd5RbFSv5UckFWnU9qRnWk/view",
            "pages": [
              7,
              12
            ],
            "note": "Materi membahas pengaruh keadaan nyata dan kompresor; dampak kebocoran tidak dianggap memiliki satu angka tanpa data baru."
          }
        ]
      }
    ],
    "finalAnswer": "a. $\\boxed{\\dot W_c=7.53\\,\\mathrm{kW}}$. b. $\\boxed{\\eta_c\\approx84.04\\%}$. c. $\\boxed{\\dot Q_L=27.45\\,\\mathrm{kW}=7.806\\,\\mathrm{ton}}$. d. $\\boxed{COP_R\\approx3.645}$.\n\ne. Pada keadaan tetap, daya dan kapasitas turun sebanding dengan laju massa. Kebocoran nyata dapat mengubah keadaan dan membebani pendinginan kompresor; data yang ada belum menentukan COP baru.",
    "takeaway": "Gunakan kalor evaporator untuk COP refrigerator. Saat laju berubah, periksa apakah keadaan juga berubah.",
    "simulations": [
      {
        "id": "termo-2024-up3-q4-ph",
        "type": "thermo-state-plot",
        "title": "Keadaan refrigeran pada diagram p-h",
        "caption": "Koordinat memakai tabel materi Chapter 10, bukan data contoh baru. Garis putus kompresor hanya menghubungkan keadaan ujung; katup mempertahankan entalpi, sedangkan evaporator dan kondensor mempertahankan tekanan.",
        "playback": false,
        "params": [],
        "data": {
          "plot": "ph",
          "points": [
            242.54,
            2.1704,
            280.19,
            10,
            105.29,
            10,
            105.29,
            2.1704
          ],
          "stateLabels": "[\"1\", \"2\", \"3\", \"4\"]",
          "paths": "[{\"points\":[[242.54,2.1704],[280.19,10]],\"label\":\"1 \\u2192 2\",\"dashed\":true},{\"points\":[[280.19,10],[105.29,10]],\"label\":\"2 \\u2192 3\"},{\"points\":[[105.29,10],[105.29,2.1704]],\"label\":\"3 \\u2192 4\"},{\"points\":[[105.29,2.1704],[242.54,2.1704]],\"label\":\"4 \\u2192 1\"}]",
          "xLabel": "h\\;(\\mathrm{kJ/kg})",
          "yLabel": "p\\;(\\mathrm{bar})"
        }
      }
    ]
  },
  {
    "id": "termo-2025-up4-q1",
    "kind": "problem",
    "slug": "termo-2025-up4-q1",
    "title": "Campur dua aliran udara lembap",
    "source": "UAS / UP4 2025 · Soal 1",
    "sourceDetails": {
      "url": "https://drive.google.com/file/d/1Jcj0-ayY2csp6hLKTbxWCZnEnKZIDVvW/view",
      "file": "UAS MS2103 Sem 1 20252026.pdf",
      "pages": [
        1
      ],
      "original": "1. Air at 10 °C and a humidity ratio of 0.003 flowing at a flow rate of 90 m³/min is mixed adiabatically with air at 30 °C and a relative humidity of 60% flowing at a flow rate of 60 m³/min.\na. Calculate the resulting humidity ratio of the mixture.\nb. Plot the initial state, final state, and the processes involved on the psychrometric chart provided.\nc. Determine the temperature of the resulting mixture graphically on the psychrometric chart provided.",
      "originalLanguage": "en",
      "references": [
        {
          "url": "https://drive.google.com/file/d/1Byx8orxljiD5ricgGc7N4NTAvr_K3Q8o/view",
          "title": "Chapter 12 Moran.pdf",
          "pages": [
            21
          ]
        },
        {
          "url": "https://drive.google.com/file/d/1Byx8orxljiD5ricgGc7N4NTAvr_K3Q8o/view",
          "title": "Chapter 12 Moran.pdf",
          "pages": [
            20,
            21,
            46
          ]
        },
        {
          "url": "https://drive.google.com/file/d/1Byx8orxljiD5ricgGc7N4NTAvr_K3Q8o/view",
          "title": "Chapter 12 Moran.pdf",
          "pages": [
            21,
            45,
            46,
            47
          ]
        },
        {
          "url": "https://drive.google.com/file/d/1Byx8orxljiD5ricgGc7N4NTAvr_K3Q8o/view",
          "title": "Chapter 12 Moran.pdf",
          "pages": [
            45,
            47
          ]
        }
      ]
    },
    "sourceNotes": [
      "Chart ujian tidak ikut dalam berkas. Plot tambahan memakai model 1 atm; tekanan yang berbeda akan mengubah hasil."
    ],
    "analysisFormat": "thermal-fluid",
    "known": "Dua aliran udara dengan suhu dan kadar uap berbeda bertemu tanpa pertukaran kalor. Kita harus membobotkan sifat dengan laju massa udara kering.",
    "assumptions": [
      "Pencampur tunak adiabatik tanpa kerja poros.",
      "Ketiga aliran memiliki tekanan 1 atm; udara dan uap mengikuti model gas ideal.",
      "Energi gerak dan ketinggian kecil. Tidak ada kondensasi karena campuran akhir tidak jenuh.",
      "Pendekatan entalpi dekat suhu ruang memakai $h=1.006T+\\omega(2501+1.86T)$ dalam kJ/kg udara kering."
    ],
    "exam": {
      "term": "UAS",
      "year": 2025,
      "number": 1
    },
    "difficulty": "lanjut",
    "estimatedMinutes": 30,
    "tags": [
      "m11",
      "up4",
      "essay"
    ],
    "statement": "Aliran 1 pada 10 °C memiliki rasio kelembapan 0.003 dan laju volume 90 m³/min. Aliran 2 pada 30 °C memiliki kelembapan relatif 60% dan laju volume 60 m³/min. Kedua aliran bercampur secara adiabatik.\n\na. Hitung rasio kelembapan campuran. b. Plot dua keadaan awal, keadaan akhir, dan proses pada chart psikrometri. c. Tentukan suhu campuran secara grafis.",
    "given": [
      "Soal: $T_1=10^\\circ\\mathrm C$, $\\omega_1=0.003\\,\\mathrm{kg/kg_{da}}$, $\\dot V_1=90\\,\\mathrm{m^3/min}$.",
      "Soal: $T_2=30^\\circ\\mathrm C$, $\\phi_2=0.60$, $\\dot V_2=60\\,\\mathrm{m^3/min}$.",
      "Tekanan tidak tertulis. Hitungan dan grafik memakai asumsi $p=101.325\\,\\mathrm{kPa}$; $R_a=0.287055\\,\\mathrm{kJ/(kg\\,K)}$."
    ],
    "asked": "a. $\\omega_3$. b. Tiga titik serta garis campur. c. $T_3$.",
    "simulation": {
      "id": "termo-2025-up4-q1-scheme",
      "type": "thermo-schematic",
      "title": "Skema sistem dan titik keadaan",
      "caption": "Dua aliran 1 dan 2 masuk ruang campur; satu aliran 3 keluar. Pada chart, titik 3 berada dekat garis yang menghubungkan dua keadaan awal. Bobotnya laju massa udara kering, bukan laju volume.",
      "params": [],
      "playback": false,
      "data": {
        "kind": "mixing"
      }
    },
    "steps": [
      {
        "id": "s1",
        "title": "Ubah RH aliran 2 menjadi rasio kelembapan",
        "content": "Pada 30 °C, tekanan jenuh air sekitar $4.24697\\,\\mathrm{kPa}$. Maka\n$$p_{v2}=0.60(4.24697)=2.54818\\,\\mathrm{kPa},$$\n$$\\omega_2=0.622\\frac{p_{v2}}{p-p_{v2}}\\approx0.016046\\,\\mathrm{kg/kg_{da}}.$$\n\nSekarang kedua aliran memakai besaran yang sama. Kita tidak dapat langsung merata-ratakan 0.003 dengan 60% karena satuannya berbeda.",
        "formulaSources": [
          {
            "label": "Chapter 12 Moran.pdf",
            "url": "https://drive.google.com/file/d/1Byx8orxljiD5ricgGc7N4NTAvr_K3Q8o/view",
            "pages": [
              21
            ],
            "note": "Hubungan RH, tekanan parsial, dan rasio kelembapan mengikuti materi."
          },
          {
            "label": "CoolProp: water properties",
            "url": "https://coolprop.org/fluid_properties/fluids/Water.html",
            "note": "Tekanan jenuh dan entalpi air cair tambahan untuk hitungan ulang, bukan pembacaan chart ujian yang tidak ikut berkas."
          }
        ]
      },
      {
        "id": "s2",
        "title": "Cari laju massa udara kering",
        "content": "Volume spesifik per kg udara kering adalah\n$$v=\\frac{R_a(T+273.15)(1+1.60786\\omega)}{p}.$$\n\nHasilnya $v_1\\approx0.80604$ dan $v_2\\approx0.88099\\,\\mathrm{m^3/kg_{da}}$. Jadi,\n$$\\dot m_{a1}=90/v_1\\approx111.66\\,\\mathrm{kg_{da}/min},$$\n$$\\dot m_{a2}=60/v_2\\approx68.11\\,\\mathrm{kg_{da}/min}.$$\n\nUdara hangat memiliki volume spesifik lebih besar, jadi bobot 60:90 bukan bobot massa yang tepat.",
        "formulaSources": [
          {
            "label": "Chapter 12 Moran.pdf",
            "url": "https://drive.google.com/file/d/1Byx8orxljiD5ricgGc7N4NTAvr_K3Q8o/view",
            "pages": [
              20,
              21,
              46
            ],
            "note": "Volume spesifik diturunkan dari model Dalton dan gas ideal; contoh materi mengubah laju volume menjadi laju udara kering dengan cara ini."
          }
        ],
        "checkpoint": {
          "prompt": "Bobot pencampuran harus memakai apa?",
          "options": [
            {
              "id": "a",
              "label": "Laju massa udara kering",
              "feedback": "Benar. Neraca air dan entalpi memakai basis kg udara kering."
            },
            {
              "id": "b",
              "label": "Laju volume tanpa koreksi",
              "feedback": "Dua suhu memberi volume spesifik berbeda.",
              "misconceptionTag": "model-choice"
            }
          ],
          "correctOptionId": "a"
        }
      },
      {
        "id": "s3",
        "title": "Tutup neraca uap dan energi",
        "content": "Neraca udara kering memberi $\\dot m_{a3}=\\dot m_{a1}+\\dot m_{a2}$. Neraca uap lalu memberi\n$$\\omega_3=\\frac{\\dot m_{a1}\\omega_1+\\dot m_{a2}\\omega_2}{\\dot m_{a1}+\\dot m_{a2}}\\approx0.0079426.$$\n\nEntalpi aliran awal sekitar $h_1=17.619$ dan $h_2=71.206\\,\\mathrm{kJ/kg_{da}}$. Karena pencampur adiabatik,\n$$h_3=\\frac{\\dot m_{a1}h_1+\\dot m_{a2}h_2}{\\dot m_{a1}+\\dot m_{a2}}\\approx37.921\\,\\mathrm{kJ/kg_{da}}.$$",
        "formulaSources": [
          {
            "label": "Chapter 12 Moran.pdf",
            "url": "https://drive.google.com/file/d/1Byx8orxljiD5ricgGc7N4NTAvr_K3Q8o/view",
            "pages": [
              21,
              45,
              46,
              47
            ],
            "note": "Neraca campuran adiabatik dan entalpi per kg udara kering berasal dari materi."
          }
        ]
      },
      {
        "id": "s4",
        "title": "Plot campuran dan baca suhu",
        "content": "Plot titik 1 $(10,0.003)$ dan titik 2 $(30,0.016046)$. Titik 3 memiliki $\\omega_3=0.0079426$ dan $h_3=37.921$. Pada chart, kedua nilai itu memberi suhu sekitar 17.7 °C.\n\nCek hitungan memberi\n$$T_3=\\frac{h_3-2501\\omega_3}{1.006+1.86\\omega_3}\\approx17.69^\\circ\\mathrm C.$$\n\nTitik 3 berada di antara dua keadaan awal dan masih tidak jenuh, dengan RH sekitar 63.1%. Garis lurus pada grafik merupakan representasi campur yang lazim; pendekatan entalpi yang dipakai memberi lengkung sangat kecil pada koordinat $T-\\omega$.",
        "formulaSources": [
          {
            "label": "Chapter 12 Moran.pdf",
            "url": "https://drive.google.com/file/d/1Byx8orxljiD5ricgGc7N4NTAvr_K3Q8o/view",
            "pages": [
              45,
              47
            ],
            "note": "Letak campuran pada chart dan cara membaca T3 mengikuti materi; angka dihitung ulang untuk data soal."
          }
        ]
      }
    ],
    "finalAnswer": "a. $\\boxed{\\omega_3\\approx0.00794\\,\\mathrm{kg/kg_{da}}}$ atau 7.94 g/kg.\n\nb. Plot 1 $(10,0.003)$,2 $(30,0.01605)$, dan 3 $(17.69,0.00794)$ pada grafik $T-\\omega$.\n\nc. $\\boxed{T_3\\approx17.7^\\circ\\mathrm C}$ pada asumsi 1 atm.",
    "takeaway": "Ubah laju volume menjadi laju massa udara kering sebelum mencampur suhu dan kadar uap.",
    "simulations": [
      {
        "id": "termo-2025-up4-q1-psych",
        "type": "thermo-state-plot",
        "title": "Chart psikrometri: pencampuran pada 1 atm",
        "caption": "Chart hitung tambahan pada 101.325 kPa. Kurva campur memakai neraca massa uap dan entalpi; tidak mengganti tekanan yang belum tercantum pada naskah. Keadaan 3 memakai laju massa udara kering dari soal.",
        "playback": false,
        "params": [],
        "data": {
          "plot": "psychrometric",
          "points": [
            10,
            0.003,
            30,
            0.016045966619312162,
            17.68914413157211,
            0.007942635555235254
          ],
          "stateLabels": "[\"1\", \"2\", \"3\"]",
          "paths": "[{\"points\":[[0.0,0.0007513093690275661],[1.0,0.0008077730876869904],[2.0,0.0008679710130535277],[3.0,0.0009321148741348675],[4.0,0.001000426296084563],[5.0,0.001073137159889529],[6.0,0.0011504899717736414],[7.0,0.0012327382426093921],[8.0,0.0013201468776537443],[9.0,0.0014129925769506891],[10.0,0.0015115642467717332],[11.0,0.001616163422496724],[12.0,0.0017271047033712435],[13.0,0.0018447161996134667],[14.0,0.0019693399923829662],[15.0,0.0021013326071667674],[16.0,0.0022410655011841103],[17.0,0.0023889255654611307],[18.0,0.0025453156422802345],[19.0,0.002710655058766562],[20.0,0.002885380177435863],[21.0,0.003069944964594638],[22.0,0.003264821577554831],[23.0,0.003470500971702231],[24.0,0.003687493528539446],[25.0,0.003916329705913347],[26.0,0.004157560711730632],[27.0,0.004411759202567168],[28.0,0.004679520008685454],[29.0,0.004961460887090525],[30.0,0.005258223304380602],[31.0,0.005570473251281929],[32.0,0.005898902090901526],[33.0,0.0062442274428859326],[34.0,0.006607194105838929],[35.0,0.006988575020529931],[36.0,0.007389172276615086],[37.0,0.007809818165798469],[38.0,0.008251376284581936],[39.0,0.008714742689988765],[40.0,0.00920084711190312]],\"label\":\"RH 20%\",\"dashed\":true},{\"points\":[[0.0,0.0015044359355044026],[1.0,0.0016176469658633747],[2.0,0.0017383678346126318],[3.0,0.0018670276328791042],[4.0,0.002004075952751897],[5.0,0.0021499836885722464],[6.0,0.002305243866297553],[7.0,0.002470372502352451],[8.0,0.0026459094935010574],[9.0,0.002832419539406187],[10.0,0.0030304930996842565],[11.0,0.0032407473874196523],[12.0,0.003463827401270462],[13.0,0.0037004069984797605],[14.0,0.00395119001130414],[15.0,0.004216911409585134],[16.0,0.004498338512421009],[17.0,0.004796272252147449],[18.0,0.005111548494107617],[19.0,0.005445039415986706],[20.0,0.005797654950805274],[21.0,0.006170344298011617],[22.0,0.006564097507488476],[23.0,0.006979947141696565],[24.0,0.007418970021617707],[25.0,0.007882289062641192],[26.0,0.008371075207055793],[27.0,0.008886549460376918],[28.0,0.00942998503935364],[29.0,0.010002709640169189],[30.0,0.010606107836080257],[31.0,0.011241623614534506],[32.0,0.01191076306467515],[33.0,0.012615097227090305],[34.0,0.013356265118700854],[35.0,0.014135976946817605],[36.0,0.014956017527641453],[37.0,0.01581824992584453],[38.0,0.016724619333369706],[39.0,0.01767715720723074],[40.0,0.018677985687910383]],\"label\":\"RH 40%\",\"dashed\":true},{\"points\":[[0.0,0.0022593863003163967],[1.0,0.002429629840547258],[2.0,0.002611200648395547],[3.0,0.002804750892582155],[4.0,0.003010964573578405],[5.0,0.003230558851858746],[6.0,0.0034642854318763417],[7.0,0.0037129320052399694],[8.0,0.003977323756881054],[9.0,0.004258324938337969],[10.0,0.0045568405126533585],[11.0,0.004873817875781969],[12.0,0.005210248659844117],[13.0,0.005567170624037098],[14.0,0.005945669639536798],[15.0,0.006346881775288877],[16.0,0.0067719954922075085],[17.0,0.007222253953974718],[18.0,0.0076989574633705],[19.0,0.008203466033869228],[20.0,0.008737202107118296],[21.0,0.009301653427878188],[22.0,0.009898376089057767],[23.0,0.010528997760635098],[24.0,0.011195221117520018],[25.0,0.011898827482809054],[26.0,0.012641680704410218],[27.0,0.013425731284699791],[28.0,0.014253020784726251],[29.0,0.015125686526518238],[30.0,0.016045966619312162],[31.0,0.01701620533800553],[32.0,0.018038858884902746],[33.0,0.019116501568877592],[34.0,0.02025183243946689],[35.0,0.02144768241718134],[36.0,0.02270702196551099],[37.0,0.024032969354774822],[38.0,0.025428799573178323],[39.0,0.026897953946264895],[40.0,0.028444050532469806]],\"label\":\"RH 60%\",\"dashed\":true},{\"points\":[[0.0,0.0030161670963580775],[1.0,0.003243729960551131],[2.0,0.00348647969520303],[3.0,0.0037452973455612813],[4.0,0.004021107863014548],[5.0,0.00431488204920866],[6.0,0.004627638593500425],[7.0,0.004960446210360001],[8.0,0.005314425883945587],[9.0,0.005690753227745178],[10.0,0.006090660967914786],[11.0,0.00651544155974708],[12.0,0.006966449947585983],[13.0,0.007445106479469257],[14.0,0.007952899988841093],[15.0,0.008491391056840427],[16.0,0.009062215469948655],[17.0,0.009667087889185527],[18.0,0.01030780574858782],[19.0,0.010986253402407702],[20.0,0.011704406542344408],[21.0,0.012464336908193601],[22.0,0.013268217317586576],[23.0,0.014118327043022523],[24.0,0.015017057567196733],[25.0,0.015966918750737396],[26.0,0.016970545449908926],[27.0,0.018030704625675888],[28.0,0.01915030298978895],[29.0,0.02033239523830939],[30.0,0.02158019292830361],[31.0,0.02289707405937384],[32.0,0.0242865934283424],[33.0,0.025752493832864914],[34.0,0.027298718208122595],[35.0,0.028929422790173197],[36.0,0.0306489914101622],[37.0,0.03246205103559016],[38.0,0.034373488688400816],[39.0,0.036388469885021126],[40.0,0.038512458760938194]],\"label\":\"RH 80%\",\"dashed\":true},{\"points\":[[0.0,0.0037747849887268667],[1.0,0.004059955617761196],[2.0,0.004364215273318868],[3.0,0.004688679760674206],[4.0,0.005034521627201327],[5.0,0.005402972814891586],[6.0,0.005795327454492244],[7.0,0.006212944812205984],[8.0,0.006657252400943048],[9.0,0.007129749269274373],[10.0,0.007632009482506769],[11.0,0.008165685811702097],[12.0,0.008732513648005567],[13.0,0.009334315161349903],[14.0,0.009973003724479472],[15.0,0.010650588625312214],[16.0,0.01136918009294987],[17.0,0.01213099466518431],[18.0,0.012938360928159446],[19.0,0.013793725661966884],[20.0,0.014699660429417775],[21.0,0.01565886864908579],[22.0,0.01667419319800676],[23.0,0.01774862459420614],[24.0,0.018885309814566528],[25.0,0.02008756180952832],[26.0,0.021358869782807308],[27.0,0.022702910311827886],[28.0,0.024123559393011244],[29.0,0.025624905505556878],[30.0,0.027211263798074613],[31.0,0.028887191514520877],[32.0,0.030657504789588844],[33.0,0.03252729695922511],[34.0,0.03450195854957168],[35.0,0.03658719912769778],[36.0,0.03878907122035582],[37.0,0.04111399653312735],[38.0,0.043568794732243794],[39.0,0.046160715085684145],[40.0,0.04889747129962164]],\"label\":\"RH 100%\",\"dashed\":true},{\"points\":[[10.0,0.003],[10.63951293577963,0.003407686456853505],[11.278068528257444,0.0038153729137070103],[11.915668925523024,0.004223059370560516],[12.552316269244216,0.0046307458274140205],[13.188012694691135,0.005038432284267525],[13.822760330760033,0.005446118741121031],[14.456561299997063,0.005853805197974535],[15.089417718621934,0.006261491654828041],[15.721331696551468,0.0066691781116815455],[16.35230533742305,0.007076864568535051],[16.982340738617953,0.007484551025388556],[17.611439991284627,0.00789223748224206],[18.23960518036175,0.008299923939095566],[18.86683838460136,0.008707610395949071],[19.493141676591716,0.009115296852802577],[20.118517122780137,0.00952298330965608],[20.742966783495753,0.009930669766509586],[21.366492712972125,0.01033835622336309],[21.98909695936973,0.010746042680216596],[22.610781564798454,0.011153729137070103],[23.231548565339878,0.011561415593923607],[23.851399991069506,0.01196910205077711],[24.470337866078893,0.012376788507630618],[25.088364208497712,0.012784474964484122],[25.705481030515635,0.013192161421337627],[26.32169033840422,0.013599847878191133],[26.93699413253862,0.014007534335044638],[27.551394407419235,0.014415220791898142],[28.16489315169329,0.014822907248751648],[28.777492348176224,0.015230593705605153],[29.389193973873144,0.015638280162458655],[30.0,0.016045966619312162]],\"label\":\"1 \\u2192 3 \\u2190 2\"}]",
          "xLabel": "T\\;({}^\\circ\\mathrm C)",
          "yLabel": "\\omega\\;(\\mathrm{kg/kg_{da}})"
        }
      }
    ]
  },
  {
    "id": "termo-2025-up4-q2",
    "kind": "problem",
    "slug": "termo-2025-up4-q2",
    "title": "Dehumidifier: kalor keluar dan air kondensat",
    "source": "UAS / UP4 2025 · Soal 2",
    "sourceDetails": {
      "url": "https://drive.google.com/file/d/1Jcj0-ayY2csp6hLKTbxWCZnEnKZIDVvW/view",
      "file": "UAS MS2103 Sem 1 20252026.pdf",
      "pages": [
        1
      ],
      "original": "2. Air at 35 °C,1 atm, and 50% relative humidity enters a dehumidifier operating at steady state. Saturated moist air and condensate exit in separate streams, each at 15 °C. Neglecting kinetic and potential energy effects, determine\na. Plot and label the inlet and outlet states on a psychrometric chart provided.\nb. The heat transfer from the moist air, in kJ per kg of dry air.\nc. The amount of water condensed, in kg per kg of dry air.",
      "originalLanguage": "en",
      "references": [
        {
          "url": "https://drive.google.com/file/d/1Byx8orxljiD5ricgGc7N4NTAvr_K3Q8o/view",
          "title": "Chapter 12 Moran.pdf",
          "pages": [
            21,
            37
          ]
        },
        {
          "url": "https://drive.google.com/file/d/1Byx8orxljiD5ricgGc7N4NTAvr_K3Q8o/view",
          "title": "Chapter 12 Moran.pdf",
          "pages": [
            37,
            39
          ]
        },
        {
          "url": "https://drive.google.com/file/d/1Byx8orxljiD5ricgGc7N4NTAvr_K3Q8o/view",
          "title": "Chapter 12 Moran.pdf",
          "pages": [
            21,
            39
          ]
        }
      ]
    },
    "sourceNotes": [
      "Chart asli tidak ikut berkas. Plot rekonstruksi dan sifat air tambahan melengkapi neraca dari materi, dengan hasil yang dibulatkan."
    ],
    "analysisFormat": "thermal-fluid",
    "known": "Udara lembap melewati alat yang mendinginkan sekaligus mengurangi uap air. Udara jenuh dan cairan keluar lewat dua aliran terpisah.",
    "assumptions": [
      "Aliran tunak, tanpa kerja poros, dengan massa udara kering tetap.",
      "Campuran gas ideal; outlet jenuh sesuai soal. Kondensat keluar sebagai cair pada 15 °C.",
      "Entalpi udara lembap didekati dengan $h=1.006T+\\omega(2501+1.86T)$; datum cair dekat 0 °C konsisten dengan bentuk ini."
    ],
    "exam": {
      "term": "UAS",
      "year": 2025,
      "number": 2
    },
    "difficulty": "lanjut",
    "estimatedMinutes": 30,
    "tags": [
      "m11",
      "up4",
      "essay"
    ],
    "statement": "Udara pada 35 °C,1 atm, dan RH50% masuk dehumidifier tunak. Udara lembap jenuh dan kondensat keluar terpisah, keduanya pada 15 °C. Abaikan perubahan energi gerak dan ketinggian.\n\na. Plot dan beri label keadaan masuk serta keluar pada chart psikrometri. b. Hitung kalor keluar dari udara lembap per kg udara kering. c. Hitung massa air yang mengembun per kg udara kering.",
    "given": [
      "Soal: $T_1=35^\\circ\\mathrm C$, $\\phi_1=0.50$, $p=101.325\\,\\mathrm{kPa}$, $T_2=T_l=15^\\circ\\mathrm C$, $\\phi_2=1$.",
      "Sifat tambahan air: $p_{sat}(35)=5.62902$, $p_{sat}(15)=1.70579\\,\\mathrm{kPa}$; $h_l(15)\\approx62.98\\,\\mathrm{kJ/kg}$."
    ],
    "asked": "a. Dua titik pada chart. b. $q_{out}$ dalam kJ/kg udara kering. c. $m_l/m_a$.",
    "simulation": {
      "id": "termo-2025-up4-q2-scheme",
      "type": "thermo-schematic",
      "title": "Skema sistem dan titik keadaan",
      "caption": "Satu inlet udara 1; outlet udara 2 dan outlet cairl terpisah. Kedua outlet 15 °C. Panah kalor mengarah keluar dari volume kendali; aliran cair membawa entalpi sendiri.",
      "params": [],
      "playback": false,
      "data": {
        "kind": "dehumidifier"
      }
    },
    "steps": [
      {
        "id": "s1",
        "title": "Tentukan dua rasio kelembapan",
        "content": "Dari $p_v=\\phi p_{sat}$ dan $\\omega=0.622p_v/(p-p_v)$,\n$$p_{v1}=0.50(5.62902)=2.81451\\,\\mathrm{kPa},\\qquad\\omega_1\\approx0.0177709,$$\n$$p_{v2}=1.70579\\,\\mathrm{kPa},\\qquad\\omega_2\\approx0.0106506\\,\\mathrm{kg/kg_{da}}.$$\n\nPlot titik 1 pada 35 °C danRH50%, lalu titik 2 pada 15 °C di garis jenuh. Kedua titik memiliki rasio kelembapan berbeda.",
        "formulaSources": [
          {
            "label": "Chapter 12 Moran.pdf",
            "url": "https://drive.google.com/file/d/1Byx8orxljiD5ricgGc7N4NTAvr_K3Q8o/view",
            "pages": [
              21,
              37
            ],
            "note": "Rasio kelembapan dan penempatan dua keadaan dehumidifier mengikuti materi."
          },
          {
            "label": "CoolProp: water properties",
            "url": "https://coolprop.org/fluid_properties/fluids/Water.html",
            "note": "Tekanan jenuh dan entalpi air cair tambahan untuk hitungan ulang, bukan pembacaan chart ujian yang tidak ikut berkas."
          }
        ]
      },
      {
        "id": "s2",
        "title": "Tutup neraca massa air",
        "content": "Udara kering tidak berubah jumlah. Neraca air pada basis satu kg udara kering memberi\n$$\\omega_1=\\omega_2+\\frac{m_l}{m_a}.$$\n\nJadi,\n$$\\frac{m_l}{m_a}=\\omega_1-\\omega_2\\approx0.00712035\\,\\mathrm{kg/kg_{da}}.$$\n\nSekitar 7.12 g air cair keluar untuk tiapkg udara kering yang masuk. Kita tidak membagi hasil ini dengan massa total udara lembap.",
        "formulaSources": [
          {
            "label": "Chapter 12 Moran.pdf",
            "url": "https://drive.google.com/file/d/1Byx8orxljiD5ricgGc7N4NTAvr_K3Q8o/view",
            "pages": [
              37,
              39
            ],
            "note": "Neraca massa kondensat mengikuti skema dua outlet pada sumber."
          }
        ],
        "checkpoint": {
          "prompt": "Apa dasar massa pada $\\omega$?",
          "options": [
            {
              "id": "a",
              "label": "Massa udara kering",
              "feedback": "Benar. Gunakan dasar yang sama pada semua suku neraca."
            },
            {
              "id": "b",
              "label": "Massa udara lembap total",
              "feedback": "Basis total menghasilkan fraksi massa, bukan rasio kelembapan.",
              "misconceptionTag": "model-choice"
            }
          ],
          "correctOptionId": "a"
        }
      },
      {
        "id": "s3",
        "title": "Masukkan entalpi aliran cair",
        "content": "Pendekatan entalpi memberi $h_1\\approx80.812$ dan $h_2\\approx42.024\\,\\mathrm{kJ/kg_{da}}$. Untuk panas masuk positif, neraca tunak adalah\n$$q_{in}+h_1=h_2+(\\omega_1-\\omega_2)h_l.$$\n\nSubstitusi memberi\n$$q_{in}=42.024-80.812+(0.00712035)(62.981)\\approx-38.339\\,\\mathrm{kJ/kg_{da}}.$$\n\nTanda negatif berarti kalor keluar. Maka $q_{out}\\approx38.34\\,\\mathrm{kJ/kg_{da}}$.",
        "formulaSources": [
          {
            "label": "Chapter 12 Moran.pdf",
            "url": "https://drive.google.com/file/d/1Byx8orxljiD5ricgGc7N4NTAvr_K3Q8o/view",
            "pages": [
              21,
              39
            ],
            "note": "Neraca energi sumber memasukkan entalpi air cair; tidak cukup hanya menghitung h 1-h 2."
          },
          {
            "label": "CoolProp: water properties",
            "url": "https://coolprop.org/fluid_properties/fluids/Water.html",
            "note": "Tekanan jenuh dan entalpi air cair tambahan untuk hitungan ulang, bukan pembacaan chart ujian yang tidak ikut berkas."
          }
        ],
        "rationale": {
          "whyThisMethod": "Air cair meninggalkan batas sistem, jadi energinya juga meninggalkan sistem."
        }
      },
      {
        "id": "s4",
        "title": "Periksa lintasan dan besar koreksi",
        "content": "Kondensat membawa sekitar $0.448\\,\\mathrm{kJ/kg_{da}}$. Karena itu, selisih entalpi udara $h_1-h_2\\approx38.788$ sedikit lebih besar daripada kalor yang keluar.\n\nGaris chart yang menghubungkan keadaan 1 dan 2 menunjukkan perubahan keadaan, bukan rincian suhu semua bagian koil. Jika kita menggambar lintasan setimbang, udara mendingin pada $\\omega$ tetap sampai titik embun lalu mengikuti garis jenuh.",
        "formulaSources": [
          {
            "label": "Chapter 12 Moran.pdf",
            "url": "https://drive.google.com/file/d/1Byx8orxljiD5ricgGc7N4NTAvr_K3Q8o/view",
            "pages": [
              37,
              39
            ],
            "note": "Materi membedakan penghubung keadaan pada chart dari lintasan rinci proses."
          }
        ]
      }
    ],
    "finalAnswer": "a. Titik 1 $(35^\\circ\\mathrm C,0.01777)$; titik 2 $(15^\\circ\\mathrm C,0.01065)$ pada garis jenuh.\n\nb. $\\boxed{q_{out}\\approx38.34\\,\\mathrm{kJ/kg_{da}}}$.\n\nc. $\\boxed{m_l/m_a\\approx0.00712\\,\\mathrm{kg/kg_{da}}}$ atau 7.12 g/kg.",
    "takeaway": "Outlet cair punya massa dan energi. Sertakan keduanya walau koreksi energinya kecil.",
    "simulations": [
      {
        "id": "termo-2025-up4-q2-psych",
        "type": "thermo-state-plot",
        "title": "Keadaan masuk dan keluar dehumidifier",
        "caption": "Chart hitung pada 1 atm menampilkan keadaan masuk dan keluar saja. Data soal tidak menetapkan rincian lintasan udara di sepanjang koil. Titik 2 berada pada kurva jenuh.",
        "playback": false,
        "params": [],
        "data": {
          "plot": "psychrometric",
          "points": [
            35,
            0.017770939669652833,
            15,
            0.010650588625312214
          ],
          "stateLabels": "[\"1\", \"2\"]",
          "paths": "[{\"points\":[[0.0,0.0007513093690275661],[1.0,0.0008077730876869904],[2.0,0.0008679710130535277],[3.0,0.0009321148741348675],[4.0,0.001000426296084563],[5.0,0.001073137159889529],[6.0,0.0011504899717736414],[7.0,0.0012327382426093921],[8.0,0.0013201468776537443],[9.0,0.0014129925769506891],[10.0,0.0015115642467717332],[11.0,0.001616163422496724],[12.0,0.0017271047033712435],[13.0,0.0018447161996134667],[14.0,0.0019693399923829662],[15.0,0.0021013326071667674],[16.0,0.0022410655011841103],[17.0,0.0023889255654611307],[18.0,0.0025453156422802345],[19.0,0.002710655058766562],[20.0,0.002885380177435863],[21.0,0.003069944964594638],[22.0,0.003264821577554831],[23.0,0.003470500971702231],[24.0,0.003687493528539446],[25.0,0.003916329705913347],[26.0,0.004157560711730632],[27.0,0.004411759202567168],[28.0,0.004679520008685454],[29.0,0.004961460887090525],[30.0,0.005258223304380602],[31.0,0.005570473251281929],[32.0,0.005898902090901526],[33.0,0.0062442274428859326],[34.0,0.006607194105838929],[35.0,0.006988575020529931],[36.0,0.007389172276615086],[37.0,0.007809818165798469],[38.0,0.008251376284581936],[39.0,0.008714742689988765],[40.0,0.00920084711190312]],\"label\":\"RH 20%\",\"dashed\":true},{\"points\":[[0.0,0.0015044359355044026],[1.0,0.0016176469658633747],[2.0,0.0017383678346126318],[3.0,0.0018670276328791042],[4.0,0.002004075952751897],[5.0,0.0021499836885722464],[6.0,0.002305243866297553],[7.0,0.002470372502352451],[8.0,0.0026459094935010574],[9.0,0.002832419539406187],[10.0,0.0030304930996842565],[11.0,0.0032407473874196523],[12.0,0.003463827401270462],[13.0,0.0037004069984797605],[14.0,0.00395119001130414],[15.0,0.004216911409585134],[16.0,0.004498338512421009],[17.0,0.004796272252147449],[18.0,0.005111548494107617],[19.0,0.005445039415986706],[20.0,0.005797654950805274],[21.0,0.006170344298011617],[22.0,0.006564097507488476],[23.0,0.006979947141696565],[24.0,0.007418970021617707],[25.0,0.007882289062641192],[26.0,0.008371075207055793],[27.0,0.008886549460376918],[28.0,0.00942998503935364],[29.0,0.010002709640169189],[30.0,0.010606107836080257],[31.0,0.011241623614534506],[32.0,0.01191076306467515],[33.0,0.012615097227090305],[34.0,0.013356265118700854],[35.0,0.014135976946817605],[36.0,0.014956017527641453],[37.0,0.01581824992584453],[38.0,0.016724619333369706],[39.0,0.01767715720723074],[40.0,0.018677985687910383]],\"label\":\"RH 40%\",\"dashed\":true},{\"points\":[[0.0,0.0022593863003163967],[1.0,0.002429629840547258],[2.0,0.002611200648395547],[3.0,0.002804750892582155],[4.0,0.003010964573578405],[5.0,0.003230558851858746],[6.0,0.0034642854318763417],[7.0,0.0037129320052399694],[8.0,0.003977323756881054],[9.0,0.004258324938337969],[10.0,0.0045568405126533585],[11.0,0.004873817875781969],[12.0,0.005210248659844117],[13.0,0.005567170624037098],[14.0,0.005945669639536798],[15.0,0.006346881775288877],[16.0,0.0067719954922075085],[17.0,0.007222253953974718],[18.0,0.0076989574633705],[19.0,0.008203466033869228],[20.0,0.008737202107118296],[21.0,0.009301653427878188],[22.0,0.009898376089057767],[23.0,0.010528997760635098],[24.0,0.011195221117520018],[25.0,0.011898827482809054],[26.0,0.012641680704410218],[27.0,0.013425731284699791],[28.0,0.014253020784726251],[29.0,0.015125686526518238],[30.0,0.016045966619312162],[31.0,0.01701620533800553],[32.0,0.018038858884902746],[33.0,0.019116501568877592],[34.0,0.02025183243946689],[35.0,0.02144768241718134],[36.0,0.02270702196551099],[37.0,0.024032969354774822],[38.0,0.025428799573178323],[39.0,0.026897953946264895],[40.0,0.028444050532469806]],\"label\":\"RH 60%\",\"dashed\":true},{\"points\":[[0.0,0.0030161670963580775],[1.0,0.003243729960551131],[2.0,0.00348647969520303],[3.0,0.0037452973455612813],[4.0,0.004021107863014548],[5.0,0.00431488204920866],[6.0,0.004627638593500425],[7.0,0.004960446210360001],[8.0,0.005314425883945587],[9.0,0.005690753227745178],[10.0,0.006090660967914786],[11.0,0.00651544155974708],[12.0,0.006966449947585983],[13.0,0.007445106479469257],[14.0,0.007952899988841093],[15.0,0.008491391056840427],[16.0,0.009062215469948655],[17.0,0.009667087889185527],[18.0,0.01030780574858782],[19.0,0.010986253402407702],[20.0,0.011704406542344408],[21.0,0.012464336908193601],[22.0,0.013268217317586576],[23.0,0.014118327043022523],[24.0,0.015017057567196733],[25.0,0.015966918750737396],[26.0,0.016970545449908926],[27.0,0.018030704625675888],[28.0,0.01915030298978895],[29.0,0.02033239523830939],[30.0,0.02158019292830361],[31.0,0.02289707405937384],[32.0,0.0242865934283424],[33.0,0.025752493832864914],[34.0,0.027298718208122595],[35.0,0.028929422790173197],[36.0,0.0306489914101622],[37.0,0.03246205103559016],[38.0,0.034373488688400816],[39.0,0.036388469885021126],[40.0,0.038512458760938194]],\"label\":\"RH 80%\",\"dashed\":true},{\"points\":[[0.0,0.0037747849887268667],[1.0,0.004059955617761196],[2.0,0.004364215273318868],[3.0,0.004688679760674206],[4.0,0.005034521627201327],[5.0,0.005402972814891586],[6.0,0.005795327454492244],[7.0,0.006212944812205984],[8.0,0.006657252400943048],[9.0,0.007129749269274373],[10.0,0.007632009482506769],[11.0,0.008165685811702097],[12.0,0.008732513648005567],[13.0,0.009334315161349903],[14.0,0.009973003724479472],[15.0,0.010650588625312214],[16.0,0.01136918009294987],[17.0,0.01213099466518431],[18.0,0.012938360928159446],[19.0,0.013793725661966884],[20.0,0.014699660429417775],[21.0,0.01565886864908579],[22.0,0.01667419319800676],[23.0,0.01774862459420614],[24.0,0.018885309814566528],[25.0,0.02008756180952832],[26.0,0.021358869782807308],[27.0,0.022702910311827886],[28.0,0.024123559393011244],[29.0,0.025624905505556878],[30.0,0.027211263798074613],[31.0,0.028887191514520877],[32.0,0.030657504789588844],[33.0,0.03252729695922511],[34.0,0.03450195854957168],[35.0,0.03658719912769778],[36.0,0.03878907122035582],[37.0,0.04111399653312735],[38.0,0.043568794732243794],[39.0,0.046160715085684145],[40.0,0.04889747129962164]],\"label\":\"RH 100%\",\"dashed\":true}]",
          "xLabel": "T\\;({}^\\circ\\mathrm C)",
          "yLabel": "\\omega\\;(\\mathrm{kg/kg_{da}})"
        }
      }
    ]
  },
  {
    "id": "termo-2025-up4-q3",
    "kind": "problem",
    "slug": "termo-2025-up4-q3",
    "title": "Neraca seluruh pembangkit gas berbahan bakar metana",
    "source": "UAS / UP4 2025 · Soal 3",
    "sourceDetails": {
      "url": "https://drive.google.com/file/d/1Jcj0-ayY2csp6hLKTbxWCZnEnKZIDVvW/view",
      "file": "UAS MS2103 Sem 1 20252026.pdf",
      "pages": [
        1
      ],
      "original": "3. Methane (gas) at 25 °C, 1 atm enters the combustor of a simple open gas turbine power plant and burns completely with 300% of theoretical air entering the compressor at 25 °C, 1 atm. Products of combustion exit the gas turbine at 647 °C, 1 atm.\na. Write the chemical reaction at theoretical air and 300% of theoretical air.\nb. Draw the main components of the simple open gas turbine and define the system boundary.\nc. If the rate of heat transfer from the gas turbine is 10% of the net power developed, determine the net power developed [kJ/kmol of fuel]",
      "originalLanguage": "en",
      "references": [
        {
          "url": "https://drive.google.com/file/d/1mi2OLPwJ8UFxyp0QEwIBSIezUXPvS47g/view",
          "title": "Chapter 13 Moran.pdf",
          "pages": [
            4,
            5,
            6,
            7
          ]
        },
        {
          "url": "https://drive.google.com/file/d/1Jcj0-ayY2csp6hLKTbxWCZnEnKZIDVvW/view",
          "title": "UAS MS2103 Sem 1 20252026.pdf",
          "pages": [
            2
          ]
        },
        {
          "url": "https://drive.google.com/file/d/1mi2OLPwJ8UFxyp0QEwIBSIezUXPvS47g/view",
          "title": "Chapter 13 Moran.pdf",
          "pages": [
            20,
            21
          ]
        },
        {
          "url": "https://drive.google.com/file/d/1mi2OLPwJ8UFxyp0QEwIBSIezUXPvS47g/view",
          "title": "Chapter 13 Moran.pdf",
          "pages": [
            15,
            16,
            17
          ]
        },
        {
          "url": "https://drive.google.com/file/d/1Jcj0-ayY2csp6hLKTbxWCZnEnKZIDVvW/view",
          "title": "UAS MS2103 Sem 1 20252026.pdf",
          "pages": [
            1,
            2
          ]
        }
      ]
    },
    "sourceNotes": [
      "Angka entalpi suhu memakai NIST sebagai tambahan pada tabel materi. Hasil bukan kunci resmi. Soal meminta kJ/kmol meski menyebut daya."
    ],
    "analysisFormat": "thermal-fluid",
    "known": "Udara memasuki kompresor, lalu bertemu metana di ruang bakar. Gas hasil pembakaran menggerakkan turbin dan keluar ke atmosfer. Kita menghitung kerja bersih dari batas yang mencakup ketiga alat.",
    "assumptions": [
      "Aliran tunak; batas mencakup kompresor, ruang bakar, serta turbin. Kerja antaralat di dalam batas saling menghapus.",
      "Pembakaran sempurna sesuai soal; produk berupa karbon dioksida, uap air, oksigen sisa, dan nitrogen. Abaikan disosiasi serta perubahan energi gerak dan ketinggian.",
      "Gas ideal memakai entalpi yang bergantung suhu. Ambil kalor masuk dan kerja keluar positif."
    ],
    "exam": {
      "term": "UAS",
      "year": 2025,
      "number": 3
    },
    "difficulty": "lanjut",
    "estimatedMinutes": 45,
    "tags": [
      "m12",
      "up4",
      "essay"
    ],
    "statement": "Metana gas masuk ruang bakar pembangkit turbin gas terbuka pada $25^\\circ\\mathrm C$ dan $1\\,\\mathrm{atm}$. Metana terbakar sempurna dengan 300% udara teoretis. Udara memasuki kompresor pada suhu dan tekanan yang sama. Produk keluar dari turbin pada $647^\\circ\\mathrm C$ dan $1\\,\\mathrm{atm}$.\n\na. Tulis reaksi untuk udara teoretis dan 300% udara teoretis.\n\nb. Gambar komponen utama serta batas sistem.\n\nc. Jika kalor keluar dari pembangkit sebesar 10% kerja bersih, hitung kerja bersih per kmol bahan bakar.",
    "given": [
      "Soal: $T_R=298.15\\,\\mathrm K$, $T_P=920.15\\,\\mathrm K$, $p=1\\,\\mathrm{atm}$, $\\lambda=3$, $q_{out}=0.10w_{net}$.",
      "Tabel A-25 pada materi: $\\bar h_f^\\circ(\\mathrm{CH_4})=-74850$, $\\bar h_f^\\circ(\\mathrm{CO_2})=-393520$, $\\bar h_f^\\circ(\\mathrm{H_2O(g)})=-241820\\,\\mathrm{kJ/kmol}$; unsur $\\mathrm{O_2}$ dan $\\mathrm{N_2}$ bernilai nol.",
      "Udara kering memakai $\\mathrm{O_2}+3.76\\mathrm{N_2}$. Kenaikan entalpi gas dari 298.15 K ke 920.15 K dihitung dari persamaan Shomate NIST, lalu dicantumkan pada analisis."
    ],
    "asked": "a. Dua reaksi setara. b. Skema dan batas seluruh pembangkit. c. $w_{net}$ dalam $\\mathrm{kJ/kmol}$ bahan bakar.",
    "simulation": {
      "id": "termo-2025-up4-q3-scheme",
      "type": "thermo-schematic",
      "title": "Skema sistem dan titik keadaan",
      "caption": "Udara masuk kompresor, bahan bakar masuk ruang bakar, lalu gas melewati turbin. Batas mencakup seluruh pembangkit. Panah kerja menunjukkan selisih kerja turbin dan kompresor; panah kalor menunjukkan rugi keluar.",
      "params": [],
      "playback": false,
      "data": {
        "kind": "gas-turbine"
      }
    },
    "steps": [
      {
        "id": "s1",
        "title": "Setarakan reaksi dan hitung udara sisa",
        "content": "Pilih basis satu kmol metana. Empat atom hidrogen membentuk dua kmol uap air; satu atom karbon membentuk satu kmol karbon dioksida. Maka kebutuhan oksigen teoretis dua kmol.\n\n$$\\mathrm{CH_4}+2(\\mathrm{O_2}+3.76\\mathrm{N_2})\\to\\mathrm{CO_2}+2\\mathrm{H_2O}+7.52\\mathrm{N_2}.$$\n\nPada 300% udara teoretis, masukan oksigen menjadi enam kmol. Empat kmol tersisa pada produk:\n\n$$\\mathrm{CH_4}+6(\\mathrm{O_2}+3.76\\mathrm{N_2})\\to\\mathrm{CO_2}+2\\mathrm{H_2O}+4\\mathrm{O_2}+22.56\\mathrm{N_2}.$$\n\nCek jumlah atom C, H, O, serta N pada kedua sisi.",
        "formulaSources": [
          {
            "label": "Chapter 13 Moran.pdf",
            "url": "https://drive.google.com/file/d/1mi2OLPwJ8UFxyp0QEwIBSIezUXPvS47g/view",
            "pages": [
              4,
              5,
              6,
              7
            ],
            "note": "Persamaan reaksi mengikuti neraca unsur dan definisi persen udara teoretis pada materi."
          }
        ],
        "checkpoint": {
          "prompt": "300% udara teoretis berarti berapa kali kebutuhan minimum?",
          "options": [
            {
              "id": "a",
              "label": "Tiga kali",
              "feedback": "Benar. Udara berlebihnya 200%, sedangkan totalnya 300%."
            },
            {
              "id": "b",
              "label": "Empat kali",
              "feedback": "Empat kali berlaku untuk 300% udara berlebih, bukan 300% udara teoretis.",
              "misconceptionTag": "model-choice"
            }
          ],
          "correctOptionId": "a"
        }
      },
      {
        "id": "s2",
        "title": "Tetapkan batas seluruh pembangkit",
        "content": "Gunakan skema kompresor, ruang bakar, lalu turbin. Masukan batas luar berupa udara dan metana pada 298.15 K. Keluaran massa berupa produk pada 920.15 K.\n\nBatas ini menghilangkan kebutuhan suhu internal antaralat. Pada keadaan tunak,\n\n$$q_{in}-w_{net}=\\bar H_P-\\bar H_R.$$\n\nSoal menetapkan kalor keluar $0.10w_{net}$, sehingga $q_{in}=-0.10w_{net}$. Jadi,\n\n$$1.10w_{net}=\\bar H_R-\\bar H_P.$$\n\nKita memakai besaran per kmol bahan bakar di semua suku.",
        "formulaSources": [
          {
            "label": "UAS MS2103 Sem 1 20252026.pdf",
            "url": "https://drive.google.com/file/d/1Jcj0-ayY2csp6hLKTbxWCZnEnKZIDVvW/view",
            "pages": [
              2
            ],
            "note": "Neraca reaksi tunak tertulis pada lembar rumus; hubungan 1.10 diturunkan dari ketentuan rugi kalor soal."
          },
          {
            "label": "Chapter 13 Moran.pdf",
            "url": "https://drive.google.com/file/d/1mi2OLPwJ8UFxyp0QEwIBSIezUXPvS47g/view",
            "pages": [
              20,
              21
            ],
            "note": "Neraca energi pembakaran memakai entalpi pembentukan dan perubahan entalpi suhu."
          }
        ],
        "rationale": {
          "whyThisMethod": "Batas ruang bakar saja akan menyisakan kerja kompresor dan turbin yang tidak diketahui. Batas seluruh alat langsung memberi kerja bersih."
        }
      },
      {
        "id": "s3",
        "title": "Jumlahkan entalpi tiap produk",
        "content": "Untuk setiap zat, gunakan $\\bar h=\\bar h_f^\\circ+\\Delta\\bar h$. Reaktan masuk pada suhu acuan, jadi $\\bar H_R=-74850\\,\\mathrm{kJ/kmol_{fuel}}$.\n\nKenaikan entalpi tambahan dari NIST pada 920.15 K adalah:\n\n| Zat | Jumlah kmol per kmol bahan bakar | $\\Delta\\bar h$ (kJ/kmol zat) |\n|---|---:|---:|\n| $\\mathrm{CO_2}$ | 1 | 29102.62 |\n| $\\mathrm{H_2O(g)}$ | 2 | 22747.72 |\n| $\\mathrm{O_2}$ | 4 | 19935.07 |\n| $\\mathrm{N_2}$ | 22.56 | 18871.18 |\n\nMaka\n\n$$\\bar H_P=(-393520+29102.62)+2(-241820+22747.72)+4(19935.07)+22.56(18871.18)$$\n$$\\bar H_P\\approx-297087.80\\,\\mathrm{kJ/kmol_{fuel}}.$$\n\nNitrogen dan oksigen punya entalpi pembentukan nol, tetapi entalpi suhunya tidak nol.",
        "formulaSources": [
          {
            "label": "Chapter 13 Moran.pdf",
            "url": "https://drive.google.com/file/d/1mi2OLPwJ8UFxyp0QEwIBSIezUXPvS47g/view",
            "pages": [
              15,
              16,
              17
            ],
            "note": "Hubungan entalpi dan tabel A-25 memberi entalpi pembentukan; nilai suhu tambahan memakai NIST."
          },
          {
            "label": "NIST Chemistry WebBook: CO2",
            "url": "https://webbook.nist.gov/cgi/cbook.cgi?ID=C124389&Mask=1",
            "note": "Bagian Gas Phase Heat Capacity (Shomate Equation): perubahan entalpi peka suhu tambahan. Entalpi pembentukan tetap memakai tabel materi."
          },
          {
            "label": "NIST Chemistry WebBook: H2 O(g)",
            "url": "https://webbook.nist.gov/cgi/cbook.cgi?ID=C7732185&Mask=1",
            "note": "Bagian Gas Phase Heat Capacity (Shomate Equation): perubahan entalpi peka suhu tambahan. Entalpi pembentukan tetap memakai tabel materi."
          },
          {
            "label": "NIST Chemistry WebBook: N2",
            "url": "https://webbook.nist.gov/cgi/cbook.cgi?ID=C7727379&Mask=1",
            "note": "Bagian Gas Phase Heat Capacity (Shomate Equation): perubahan entalpi peka suhu tambahan. Entalpi pembentukan tetap memakai tabel materi."
          },
          {
            "label": "NIST Chemistry WebBook: O2",
            "url": "https://webbook.nist.gov/cgi/cbook.cgi?ID=C7782447&Mask=1",
            "note": "Bagian Gas Phase Heat Capacity (Shomate Equation): perubahan entalpi peka suhu tambahan. Entalpi pembentukan tetap memakai tabel materi."
          }
        ]
      },
      {
        "id": "s4",
        "title": "Hitung kerja bersih dan cek satuan",
        "content": "Substitusi ke neraca seluruh pembangkit memberi\n\n$$w_{net}=\\frac{-74850-(-297087.80)}{1.10}\\approx202034.37\\,\\mathrm{kJ/kmol_{fuel}}.$$\n\nKalor keluar sekitar $20203.44\\,\\mathrm{kJ/kmol_{fuel}}$. Jumlah keduanya, $222237.80\\,\\mathrm{kJ/kmol_{fuel}}$, sama dengan penurunan entalpi total.\n\nSoal menulis kata daya, tetapi satuan yang diminta kJ/kmol. Hasil ini kerja per jumlah bahan bakar. Kalikan dengan laju bahan bakar dalam kmol/s jika ingin daya dalam kW.",
        "formulaSources": [
          {
            "label": "UAS MS2103 Sem 1 20252026.pdf",
            "url": "https://drive.google.com/file/d/1Jcj0-ayY2csp6hLKTbxWCZnEnKZIDVvW/view",
            "pages": [
              1,
              2
            ],
            "note": "Ketentuan kalor keluar, target satuan, dan neraca pada sumber; hasil angka merupakan hitungan ulang."
          }
        ]
      }
    ],
    "finalAnswer": "a. Udara teoretis memakai $2\\mathrm{O_2}+7.52\\mathrm{N_2}$; 300% udara teoretis memakai $6\\mathrm{O_2}+22.56\\mathrm{N_2}$ dan menyisakan $4\\mathrm{O_2}$.\n\nb. Batas mencakup kompresor, ruang bakar, dan turbin.\n\nc. $\\boxed{w_{net}\\approx2.0203\\times10^5\\,\\mathrm{kJ/kmol_{fuel}}}$.",
    "takeaway": "Persen udara dan batas sistem menentukan neraca sebelum tabel sifat masuk hitungan."
  },
  {
    "id": "termo-2025-up4-q4",
    "kind": "problem",
    "slug": "termo-2025-up4-q4",
    "title": "Suhu nyala adiabatik etana: udara atau oksigen",
    "source": "UAS / UP4 2025 · Soal 4",
    "sourceDetails": {
      "url": "https://drive.google.com/file/d/1Jcj0-ayY2csp6hLKTbxWCZnEnKZIDVvW/view",
      "file": "UAS MS2103 Sem 1 20252026.pdf",
      "pages": [
        1
      ],
      "original": "4. Determining Adiabatic Flame Temperature in combustion. Ethane gas (C2 H6) at 77 °F, 1 atm enters an insulated reactor operating at steady state and burns completely with theoretical Oxygen entering at 77 °F, 1 atm. Determine the temperature of the exiting combustion products, in °R. Neglect kinetic and potential energy effects.\n[Handwritten source correction: Oxygen is crossed out and replaced with Air.]",
      "originalLanguage": "en",
      "references": [
        {
          "url": "https://drive.google.com/file/d/1mi2OLPwJ8UFxyp0QEwIBSIezUXPvS47g/view",
          "title": "Chapter 13 Moran.pdf",
          "pages": [
            4,
            5,
            6,
            7
          ]
        },
        {
          "url": "https://drive.google.com/file/d/1mi2OLPwJ8UFxyp0QEwIBSIezUXPvS47g/view",
          "title": "Chapter 13 Moran.pdf",
          "pages": [
            15,
            16,
            20,
            21,
            30,
            31
          ]
        },
        {
          "url": "https://drive.google.com/file/d/1mi2OLPwJ8UFxyp0QEwIBSIezUXPvS47g/view",
          "title": "Chapter 13 Moran.pdf",
          "pages": [
            30,
            31,
            32
          ]
        },
        {
          "url": "https://drive.google.com/file/d/1Jcj0-ayY2csp6hLKTbxWCZnEnKZIDVvW/view",
          "title": "UAS MS2103 Sem 1 20252026.pdf",
          "pages": [
            1
          ]
        },
        {
          "url": "https://drive.google.com/file/d/1mi2OLPwJ8UFxyp0QEwIBSIezUXPvS47g/view",
          "title": "Chapter 13 Moran.pdf",
          "pages": [
            30,
            31
          ]
        }
      ]
    },
    "sourceNotes": [
      "Pembahasan menjaga teks cetak dan koreksi tangan pada foto. Jawaban utama mengikuti udara teoretis. Angka tambahan memakai NIST dan bukan kunci resmi."
    ],
    "analysisFormat": "thermal-fluid",
    "known": "Etana dan oksidator masuk reaktor berisolasi pada suhu ruang. Catatan tangan mengganti oksigen dengan udara. Kita memakai koreksi udara sebagai jawaban utama, lalu memeriksa arti teks cetak asli.",
    "assumptions": [
      "Aliran tunak adiabatik tanpa kerja poros; reaktan masuk pada suhu acuan entalpi pembentukan.",
      "Pembakaran sempurna tanpa disosiasi mengikuti model ideal soal. Semua air produk berupa uap.",
      "Udara kering memakai satu mol oksigen per 3.76 mol nitrogen. Produk mengikuti entalpi gas ideal yang bergantung suhu."
    ],
    "exam": {
      "term": "UAS",
      "year": 2025,
      "number": 4
    },
    "difficulty": "lanjut",
    "estimatedMinutes": 45,
    "tags": [
      "m12",
      "up4",
      "essay"
    ],
    "statement": "Gas etana $\\mathrm{C_2H_6}$ pada $77^\\circ\\mathrm F$ dan $1\\,\\mathrm{atm}$ masuk reaktor tunak berisolasi. Etana terbakar sempurna dengan udara teoretis pada keadaan masuk yang sama. Tentukan suhu produk keluar dalam $^\\circ\\mathrm R$. Abaikan perubahan energi gerak dan ketinggian.\n\n**Catatan sumber:** naskah mencetak Oxygen, lalu mencoretnya dan menulis Air. Jawaban utama mengikuti koreksi tersebut. Nilai untuk oksigen murni muncul sebagai pembanding, bukan jawaban yang dicampur dengan kasus udara.",
    "given": [
      "Soal: $77^\\circ\\mathrm F=25^\\circ\\mathrm C=298.15\\,\\mathrm K$, $p=1\\,\\mathrm{atm}$, $q=0$. Udara teoretis berarti $\\lambda=1$.",
      "Tabel A-25 materi: $\\bar h_f^\\circ(\\mathrm{C_2H_6})=-84680$, $\\bar h_f^\\circ(\\mathrm{CO_2})=-393520$, $\\bar h_f^\\circ(\\mathrm{H_2O(g)})=-241820\\,\\mathrm{kJ/kmol}$.",
      "Sifat tambahan: perubahan entalpi gas memakai persamaan Shomate NIST. Konversi suhu absolut $T[{}^\\circ\\mathrm R]=1.8T[\\mathrm K]$."
    ],
    "asked": "Suhu produk untuk udara teoretis sesuai koreksi pada foto, dalam rankine. Jelaskan perbedaan jika teks oksigen murni dipakai.",
    "simulation": {
      "id": "termo-2025-up4-q4-scheme",
      "type": "thermo-schematic",
      "title": "Skema sistem dan titik keadaan",
      "caption": "Etana dan udara masuk reaktor; karbon dioksida, uap air, dan nitrogen keluar. Dinding berisolasi: kalor nol. Tidak ada poros. Catatan koreksi pada foto menentukan apakah nitrogen masuk neraca.",
      "params": [],
      "playback": false,
      "data": {
        "kind": "combustion",
        "heat": "none",
        "labels": "{\"in\": \"\\\\mathrm{C_2H_6}\", \"out\": \"\\\\mathrm{CO_2,H_2O,N_2}\", \"heat\": \"\\\\dot Q=0\"}"
      }
    },
    "steps": [
      {
        "id": "s1",
        "title": "Tetapkan reaksi untuk udara teoretis",
        "content": "Basis satu kmol etana memberi dua kmol karbon dioksida dan tiga kmol uap air. Jumlah atom oksigen produk adalah tujuh, sehingga kebutuhan oksigen $3.5\\,\\mathrm{kmol}$.\n\n$$\\mathrm{C_2H_6}+3.5(\\mathrm{O_2}+3.76\\mathrm{N_2})\\to2\\mathrm{CO_2}+3\\mathrm{H_2O}+13.16\\mathrm{N_2}.$$\n\nTidak ada oksigen sisa pada pembakaran teoretis sempurna. Nitrogen tetap harus masuk neraca energi walau tidak bereaksi.",
        "formulaSources": [
          {
            "label": "Chapter 13 Moran.pdf",
            "url": "https://drive.google.com/file/d/1mi2OLPwJ8UFxyp0QEwIBSIezUXPvS47g/view",
            "pages": [
              4,
              5,
              6,
              7
            ],
            "note": "Neraca unsur dan udara teoretis mengikuti materi; komposisi etana mengikuti naskah ujian."
          }
        ],
        "checkpoint": {
          "prompt": "Apa pengaruh nitrogen pada neraca adiabatik?",
          "options": [
            {
              "id": "a",
              "label": "Membawa energi sebagai gas panas",
              "feedback": "Benar. Nitrogen memakai sebagian energi untuk naik suhu."
            },
            {
              "id": "b",
              "label": "Tidak punya pengaruh karena tidak bereaksi",
              "feedback": "Tidak bereaksi tidak berarti entalpinya tetap.",
              "misconceptionTag": "model-choice"
            }
          ],
          "correctOptionId": "a"
        }
      },
      {
        "id": "s2",
        "title": "Turunkan persamaan suhu nyala",
        "content": "Neraca tunak memberi $q-w=\\bar H_P-\\bar H_R$. Karena reaktor adiabatik tanpa poros, $\\bar H_P=\\bar H_R$. Reaktan masuk pada 298.15 K, sehingga $\\bar H_R=-84680\\,\\mathrm{kJ/kmol_{fuel}}$.\n\nEntalpi pembentukan produk adalah\n\n$$2(-393520)+3(-241820)=-1512500\\,\\mathrm{kJ/kmol_{fuel}}.$$\n\nJadi, kenaikan entalpi suhu produk harus memenuhi\n\n$$2\\Delta\\bar h_{CO_2}(T)+3\\Delta\\bar h_{H_2O}(T)+13.16\\Delta\\bar h_{N_2}(T)=1427820\\,\\mathrm{kJ/kmol_{fuel}}.$$\n\nKita mencari satu suhu yang memenuhi persamaan ini untuk semua zat.",
        "formulaSources": [
          {
            "label": "Chapter 13 Moran.pdf",
            "url": "https://drive.google.com/file/d/1mi2OLPwJ8UFxyp0QEwIBSIezUXPvS47g/view",
            "pages": [
              15,
              16,
              20,
              21,
              30,
              31
            ],
            "note": "Tabel A-25 memberi entalpi pembentukan; suhu adiabatik diperoleh dari neraca produk sama dengan reaktan."
          }
        ],
        "rationale": {
          "whyThisMethod": "Kalor jenis berubah banyak pada suhu nyala. Kita memakai tabel atau fungsi entalpi, bukan satu nilai kalor jenis suhu ruang."
        }
      },
      {
        "id": "s3",
        "title": "Cari suhu yang menutup neraca",
        "content": "Gunakan fungsi entalpi Shomate pada rentang suhu tiap zat. Jumlah entalpi suhu meningkat saat suhu naik. Kita kurung akar, lalu interpolasi atau bagi dua rentangnya sampai residual kecil.\n\nPada $T=2380.877\\,\\mathrm K$, nilai tambahannya:\n\n| Zat | $\\Delta\\bar h$ (kJ/kmol zat) | Faktor reaksi |\n|---|---:|---:|\n| $\\mathrm{CO_2}$ | 114605.64 | 2 |\n| $\\mathrm{H_2O(g)}$ | 92723.31 | 3 |\n| $\\mathrm{N_2}$ | 69942.16 | 13.16 |\n\nJumlah berbobotnya sekitar $1427820\\,\\mathrm{kJ/kmol_{fuel}}$, sesuai target. Konversi satuannya memberi\n\n$$T_{ad}=1.8(2380.877)\\approx4285.58^\\circ\\mathrm R.$$\n\nPembulatan ke sekitar $4.29\\times10^3\\,{}^\\circ\\mathrm R$ cukup untuk tabel kuliah.",
        "formulaSources": [
          {
            "label": "Chapter 13 Moran.pdf",
            "url": "https://drive.google.com/file/d/1mi2OLPwJ8UFxyp0QEwIBSIezUXPvS47g/view",
            "pages": [
              30,
              31,
              32
            ],
            "note": "Materi menunjukkan pencarian suhu saat entalpi produk sama dengan reaktan; nilai fungsi tambahan berasal dari NIST."
          },
          {
            "label": "NIST Chemistry WebBook: CO2",
            "url": "https://webbook.nist.gov/cgi/cbook.cgi?ID=C124389&Mask=1",
            "note": "Bagian Gas Phase Heat Capacity (Shomate Equation): perubahan entalpi peka suhu tambahan. Entalpi pembentukan tetap memakai tabel materi."
          },
          {
            "label": "NIST Chemistry WebBook: H2 O(g)",
            "url": "https://webbook.nist.gov/cgi/cbook.cgi?ID=C7732185&Mask=1",
            "note": "Bagian Gas Phase Heat Capacity (Shomate Equation): perubahan entalpi peka suhu tambahan. Entalpi pembentukan tetap memakai tabel materi."
          },
          {
            "label": "NIST Chemistry WebBook: N2",
            "url": "https://webbook.nist.gov/cgi/cbook.cgi?ID=C7727379&Mask=1",
            "note": "Bagian Gas Phase Heat Capacity (Shomate Equation): perubahan entalpi peka suhu tambahan. Entalpi pembentukan tetap memakai tabel materi."
          }
        ]
      },
      {
        "id": "s4",
        "title": "Pisahkan versi oksigen dan batas model",
        "content": "Jika kata Oxygen dibaca tanpa koreksi tangan, reaksi menjadi\n\n$$\\mathrm{C_2H_6}+3.5\\mathrm{O_2}\\to2\\mathrm{CO_2}+3\\mathrm{H_2O}.$$\n\nHilangkan suku nitrogen dari persamaan energi. Model produk tetap tanpa disosiasi lalu memberi sekitar $5462.8\\,\\mathrm K$ atau $9833.0^\\circ\\mathrm R$. Nilai itu jauh lebih tinggi karena nitrogen tidak ikut menerima energi.\n\nAngka oksigen tersebut hanya hasil model ideal dengan komposisi produk tetap. Disosiasi sangat penting pada suhu setinggi itu, sehingga angka tersebut bukan prediksi suhu api nyata. Kasus udara juga memakai batas model tanpa disosiasi sesuai soal.",
        "formulaSources": [
          {
            "label": "UAS MS2103 Sem 1 20252026.pdf",
            "url": "https://drive.google.com/file/d/1Jcj0-ayY2csp6hLKTbxWCZnEnKZIDVvW/view",
            "pages": [
              1
            ],
            "note": "Perbedaan kasus berasal dari koreksi Oxygen menjadi Air pada foto sumber."
          },
          {
            "label": "Chapter 13 Moran.pdf",
            "url": "https://drive.google.com/file/d/1mi2OLPwJ8UFxyp0QEwIBSIezUXPvS47g/view",
            "pages": [
              30,
              31
            ],
            "note": "Batas suhu adiabatik ideal mengikuti asumsi pembakaran sempurna dan neraca energi."
          },
          {
            "label": "NIST Chemistry WebBook: CO2",
            "url": "https://webbook.nist.gov/cgi/cbook.cgi?ID=C124389&Mask=1",
            "note": "Bagian Gas Phase Heat Capacity (Shomate Equation): perubahan entalpi peka suhu tambahan. Entalpi pembentukan tetap memakai tabel materi."
          },
          {
            "label": "NIST Chemistry WebBook: H2 O(g)",
            "url": "https://webbook.nist.gov/cgi/cbook.cgi?ID=C7732185&Mask=1",
            "note": "Bagian Gas Phase Heat Capacity (Shomate Equation): perubahan entalpi peka suhu tambahan. Entalpi pembentukan tetap memakai tabel materi."
          },
          {
            "label": "NIST Chemistry WebBook: N2",
            "url": "https://webbook.nist.gov/cgi/cbook.cgi?ID=C7727379&Mask=1",
            "note": "Bagian Gas Phase Heat Capacity (Shomate Equation): perubahan entalpi peka suhu tambahan. Entalpi pembentukan tetap memakai tabel materi."
          }
        ]
      }
    ],
    "finalAnswer": "Mengikuti koreksi **Air**: $\\boxed{T_{ad}\\approx2380.9\\,\\mathrm K\\approx4285.6^\\circ\\mathrm R}$.\n\nJika teks cetak **Oxygen** dipakai tanpa koreksi, model ideal tanpa disosiasi memberi sekitar $9833^\\circ\\mathrm R$. Kedua hasil memakai reaksi berbeda.",
    "takeaway": "Pastikan jenis oksidator sebelum membuka tabel. Nitrogen mengubah suhu nyala walau tidak ikut bereaksi."
  },
  {
    "id": "termo-2025-up3-q1",
    "kind": "problem",
    "slug": "termo-2025-up3-q1",
    "title": "Siklus Diesel dengan kalor jenis berubah",
    "source": "UP3 2025 · Soal 1",
    "sourceDetails": {
      "url": "https://drive.google.com/file/d/1fmEH3wmJdl6_zxlJIJj_Yf2F9iPNKCiH/view",
      "file": "UP 3 MS2103 Sem 1 20252026.pdf",
      "pages": [
        1
      ],
      "original": "1. The state of the air at the beginning of compression in a Diesel cycle is fixed by p 1 = 95 kPa, T1 = 27 °C, and V1 = 3.3 liters. The displacement volume of the engine is 3 liters, with a cut-off ratio of 2.5. The specific heat of air is not constant.\na. Draw the p-V diagram of the cycle\nb. Calculate the net work per cycle, in kJ\nc. Calculate the thermal efficiency of the cycle [%]\nc. If the engine type is 4-stroke with a rotation of 2000 revolutions per minute, calculate the power developed by the engine, in kW",
      "originalLanguage": "en",
      "references": [
        {
          "url": "https://drive.google.com/file/d/1yXqotqF0M3R9sk0pwN0gAq_FVmXUHfyV/view",
          "title": "Chapter 9 Moran.pptx",
          "pages": [
            3,
            10
          ]
        },
        {
          "url": "https://drive.google.com/file/d/1yXqotqF0M3R9sk0pwN0gAq_FVmXUHfyV/view",
          "title": "Chapter 9 Moran.pptx",
          "pages": [
            10,
            12
          ]
        },
        {
          "url": "https://drive.google.com/file/d/1yXqotqF0M3R9sk0pwN0gAq_FVmXUHfyV/view",
          "title": "Chapter 9 Moran.pptx",
          "pages": [
            10,
            11,
            12
          ]
        },
        {
          "url": "https://drive.google.com/file/d/1yXqotqF0M3R9sk0pwN0gAq_FVmXUHfyV/view",
          "title": "Chapter 9 Moran.pptx",
          "pages": [
            4,
            17
          ]
        }
      ]
    },
    "sourceNotes": [
      "Naskah mengulang huruf c untuk subsoal daya. Pembahasan menamainya d agar urutannya jelas, tanpa mengubah isi.",
      "Nilai numerik memakai sifat gas ideal tambahan CoolProp. Entalpi absolut tidak dicampur dengan datum tabel Moran; hanya selisih sifat yang dipakai."
    ],
    "analysisFormat": "thermal-fluid",
    "known": "Udara menjalani satu siklus Diesel dalam silinder. Volume awal dan volume langkah menentukan volume sisa sebelum kita menghitung suhu.",
    "assumptions": [
      "Model udara standar: massa udara tertutup dan tetap; pembakaran diganti kalor masuk pada tekanan tetap.",
      "Kompresi 1→2 dan ekspansi 3→4 isentropik. Kalor keluar 4→1 pada volume tetap.",
      "Kalor jenis berubah terhadap suhu sesuai soal; rumus $T_2/T_1=r^{k-1}$ dengan satu $k$ tetap tidak dipakai."
    ],
    "exam": {
      "term": "UP3",
      "year": 2025,
      "number": 1
    },
    "difficulty": "lanjut",
    "estimatedMinutes": 40,
    "tags": [
      "m08",
      "up3",
      "essay"
    ],
    "statement": "Pada awal kompresi, udara memiliki $p_1=95\\,\\mathrm{kPa}$, $T_1=27^\\circ\\mathrm C$, dan $V_1=3.3\\,\\mathrm L$. Volume langkah mesin $3\\,\\mathrm L$ dan rasio cut-off 2.5. Kalor jenis udara tidak konstan.\n\na. Gambar diagram $p-V$. b. Hitung kerja bersih per siklus. c. Hitung efisiensi termal. d. Hitung daya mesin 4 langkah pada 2000 rpm.",
    "given": [
      "Soal: $p_1=95\\,\\mathrm{kPa}$, $T_1=300.15\\,\\mathrm K$, $V_1=0.0033\\,\\mathrm{m^3}$, $V_d=0.0030\\,\\mathrm{m^3}$, $r_c=2.5$.",
      "Soal:4 langkah dan 2000 rpm. Sifat tambahan udara ideal: $R=0.287049\\,\\mathrm{kJ/(kg\\,K)}$ dan fungsi $c_p(T)$."
    ],
    "asked": "a. Diagram $p-V$. b. $W_{net}$ dalam kJ/siklus. c. $\\eta$. d. Daya dalamkW.",
    "simulation": {
      "id": "termo-2025-up3-q1-scheme",
      "type": "thermo-schematic",
      "title": "Skema sistem dan titik keadaan",
      "caption": "Kompresi dan ekspansi piston berlangsung isentropik. Kalor masuk pada tekanan tetap, lalu kalor keluar pada volume tetap. Titik grafik memakai hasil hitung soal.",
      "params": [],
      "playback": false,
      "data": {
        "kind": "diesel"
      }
    },
    "steps": [
      {
        "id": "s1",
        "title": "Cari volume sisa, rasio kompresi, dan massa",
        "content": "Volume langkah adalah selisih volume terbesar dan terkecil:\n$$V_2=V_1-V_d=3.3-3.0=0.3\\,\\mathrm L,\\qquad r=\\frac{3.3}{0.3}=11.$$\n\nKarena $r_c=V_3/V_2=2.5$, kita dapat $V_3=0.75\\,\\mathrm L$ dan $V_4=V_1=3.3\\,\\mathrm L$. Massa udara mengikuti\n$$m=\\frac{p_1V_1}{RT_1}=\\frac{95(0.0033)}{0.287049(300.15)}\\approx0.0036387\\,\\mathrm{kg}.$$",
        "formulaSources": [
          {
            "label": "Chapter 9 Moran.pptx",
            "url": "https://drive.google.com/file/d/1yXqotqF0M3R9sk0pwN0gAq_FVmXUHfyV/view",
            "pages": [
              3,
              10
            ],
            "note": "Definisi volume langkah, rasio kompresi, dan cut-off mengikuti materi."
          },
          {
            "label": "CoolProp: ideal-gas properties",
            "url": "https://coolprop.org/coolprop/IdealGas.html",
            "note": "Sifat gas ideal tambahan dengan kalor jenis berubah terhadap suhu; hanya selisih h, u, dan s yang dipakai. Bukan angka tabel atau kunci resmi dosen."
          }
        ],
        "checkpoint": {
          "prompt": "Penyebut rasio kompresi adalah berapa?",
          "options": [
            {
              "id": "a",
              "label": "$0.3\\,\\mathrm L$, volume sisa",
              "feedback": "Benar. Rasio membandingkan volume maksimum dengan minimum."
            },
            {
              "id": "b",
              "label": "$3.0\\,\\mathrm L$, volume langkah",
              "feedback": "Volume langkah adalah selisih, bukan volume minimum.",
              "misconceptionTag": "model-choice"
            }
          ],
          "correctOptionId": "a"
        }
      },
      {
        "id": "s2",
        "title": "Cari suhu akhir kompresi dari entropi",
        "content": "Untuk gas ideal dengan $c_v(T)$, bentuk volume hubungan isentropik adalah\n$$\\int_{T_1}^{T_2}\\frac{c_v(T)}{T}\\,dT=R\\ln\\frac{V_1}{V_2}=R\\ln11.$$\n\nEvaluasi sifat berubah memberi $T_2\\approx755.72\\,\\mathrm K$. Dari $pV=mRT$,\n$$p_2=p_1r\\frac{T_2}{T_1}\\approx2631.10\\,\\mathrm{kPa}.$$\n\nMateri menggunakan tabel volume relatif $v_r$ untuk langkah yang setara. Kita melengkapi tabel yang tidak tersedia penuh dengan sifat gas ideal tambahan.",
        "formulaSources": [
          {
            "label": "Chapter 9 Moran.pptx",
            "url": "https://drive.google.com/file/d/1yXqotqF0M3R9sk0pwN0gAq_FVmXUHfyV/view",
            "pages": [
              10,
              12
            ],
            "note": "Kompresi isentropik dengan kalor jenis berubah diturunkan dari model sumber; metode tabel vr setara."
          },
          {
            "label": "CoolProp: ideal-gas properties",
            "url": "https://coolprop.org/coolprop/IdealGas.html",
            "note": "Sifat gas ideal tambahan dengan kalor jenis berubah terhadap suhu; hanya selisih h, u, dan s yang dipakai. Bukan angka tabel atau kunci resmi dosen."
          }
        ],
        "rationale": {
          "whyThisMethod": "Suhu naik jauh dari suhu ruang, dan soal secara tegas melarang kalor jenis tetap."
        }
      },
      {
        "id": "s3",
        "title": "Tentukan akhir pemanasan dan ekspansi",
        "content": "Pemanasan 2→3 berlangsung pada tekanan tetap, sehingga\n$$T_3=T_2\\frac{V_3}{V_2}=2.5T_2\\approx1889.29\\,\\mathrm K,\\qquad p_3=p_2.$$\n\nEkspansi 3→4 isentropik dengan $V_4/V_3=11/2.5=4.4$ memenuhi\n$$\\int_{T_3}^{T_4}\\frac{c_v(T)}{T}\\,dT=-R\\ln4.4.$$\n\nHasilnya $T_4\\approx1191.76\\,\\mathrm K$ dan $p_4=p_1T_4/T_1\\approx377.20\\,\\mathrm{kPa}$. Plot titik-titik ini dengan dua kurva isentropik, satu garis mendatar, dan satu garis vertikal.",
        "formulaSources": [
          {
            "label": "Chapter 9 Moran.pptx",
            "url": "https://drive.google.com/file/d/1yXqotqF0M3R9sk0pwN0gAq_FVmXUHfyV/view",
            "pages": [
              10,
              11,
              12
            ],
            "note": "Hubungan rasio cut-off serta ekspansi dari model Diesel sumber; koordinat merupakan hasil hitung soal."
          },
          {
            "label": "CoolProp: ideal-gas properties",
            "url": "https://coolprop.org/coolprop/IdealGas.html",
            "note": "Sifat gas ideal tambahan dengan kalor jenis berubah terhadap suhu; hanya selisih h, u, dan s yang dipakai. Bukan angka tabel atau kunci resmi dosen."
          }
        ]
      },
      {
        "id": "s4",
        "title": "Hitung kalor, kerja, dan efisiensi",
        "content": "Kalor masuk pada tekanan tetap memakai selisih entalpi. Kalor keluar pada volume tetap memakai selisih energi dalam:\n$$q_{in}=h_3-h_2\\approx1340.41\\,\\mathrm{kJ/kg},$$\n$$q_{out}=u_4-u_1\\approx711.85\\,\\mathrm{kJ/kg}.$$\n\nNeraca satu siklus memberi $w_{net}=628.56\\,\\mathrm{kJ/kg}$. Dengan massa udara tadi,\n$$W_{net}=mw_{net}\\approx2.2871\\,\\mathrm{kJ/siklus},\\qquad\\eta=\\frac{628.56}{1340.41}\\approx46.89\\%.$$",
        "formulaSources": [
          {
            "label": "Chapter 9 Moran.pptx",
            "url": "https://drive.google.com/file/d/1yXqotqF0M3R9sk0pwN0gAq_FVmXUHfyV/view",
            "pages": [
              10,
              12
            ],
            "note": "Kalor siklus Diesel dan efisiensi berasal dari neraca energi pada sumber."
          },
          {
            "label": "CoolProp: ideal-gas properties",
            "url": "https://coolprop.org/coolprop/IdealGas.html",
            "note": "Sifat gas ideal tambahan dengan kalor jenis berubah terhadap suhu; hanya selisih h, u, dan s yang dipakai. Bukan angka tabel atau kunci resmi dosen."
          }
        ]
      },
      {
        "id": "s5",
        "title": "Ubah kerja siklus menjadi daya empat langkah",
        "content": "Mesin 4 langkah menyelesaikan satu siklus setiap dua putaran poros. Maka frekuensi siklus\n$$f=\\frac{2000}{2(60)}=16.667\\,\\mathrm{siklus/s}.$$\n\nDaya untuk volume mesin yang diberikan adalah\n$$\\dot W=W_{net}f\\approx2.2871(16.667)=38.12\\,\\mathrm{kW}.$$\n\nCek satuan:$\\mathrm{kJ/s}=\\mathrm{kW}$. Menggunakan 2000/60 akan menggandakan hasil karena mengabaikan dua putaran per siklus.",
        "formulaSources": [
          {
            "label": "Chapter 9 Moran.pptx",
            "url": "https://drive.google.com/file/d/1yXqotqF0M3R9sk0pwN0gAq_FVmXUHfyV/view",
            "pages": [
              4,
              17
            ],
            "note": "Urutan empat langkah berasal dari materi; konversi daya diturunkan dari kerja per siklus dan putaran soal."
          }
        ]
      }
    ],
    "finalAnswer": "a. Titik $p-V$:1 $(3.30\\,\\mathrm L,95\\,\\mathrm{kPa})$,2 $(0.30,2631.1)$,3 $(0.75,2631.1)$,4 $(3.30,377.2)$.\n\nb. $\\boxed{W_{net}\\approx2.287\\,\\mathrm{kJ/siklus}}$. c. $\\boxed{\\eta\\approx46.89\\%}$. d. $\\boxed{\\dot W\\approx38.12\\,\\mathrm{kW}}$.",
    "takeaway": "Cari volume sisa dahulu. Pilih sifat berubah, lalu bedakan kerja per kilogram, per siklus, dan per detik.",
    "simulations": [
      {
        "id": "termo-2025-up3-q1-pv",
        "type": "thermo-state-plot",
        "title": "Siklus Diesel dengan data soal",
        "caption": "Kurva isentropik memakai sifat udara ideal dengan kalor jenis berubah. Sumbu volume memakai liter untuk volume mesin pada soal; luas kurva menyatakan kerja per siklus.",
        "playback": false,
        "params": [],
        "data": {
          "plot": "pv",
          "points": [
            3.3,
            95,
            0.3,
            2631.097322444428,
            0.75,
            2631.097322444428,
            3.3,
            377.20153128071195
          ],
          "stateLabels": "[\"1\", \"2\", \"3\", \"4\"]",
          "paths": "[{\"points\":[[3.3,95.00000000000011],[3.20625,98.91118483795607],[3.1125,103.10646623104113],[3.01875,107.61596630740237],[2.9250000000000003,112.4740705481929],[2.83125,117.72019254713894],[2.7375,123.39970687168294],[2.64375,129.56509425470938],[2.5500000000000003,136.27735703923568],[2.4562500000000003,143.6077814167888],[2.3625,151.64014858103008],[2.26875,160.47353246137808],[2.175,170.22587168467172],[2.08125,181.03857461994156],[1.9874999999999996,193.08251923428264],[1.89375,206.56596038029437],[1.8,221.7450821435276],[1.7062499999999998,238.93827450173424],[1.6125,258.5457425627818],[1.5187499999999998,281.07689384296054],[1.425,307.189306210067],[1.33125,337.74533890084194],[1.2374999999999998,373.8963263614523],[1.1437499999999998,417.2111765818491],[1.0499999999999998,469.87889051066685],[0.95625,535.0389983568987],[0.8624999999999999,617.3436074970693],[0.7687499999999999,723.9619783287521],[0.6749999999999998,866.4873452404336],[0.5812499999999997,1064.8368797759435],[0.4875000000000001,1356.0270793311474],[0.39375,1816.5934811576328],[0.29999999999999993,2631.0973224444288]],\"label\":\"1 \\u2192 2\"},{\"points\":[[0.3,2631.097322444428],[0.75,2631.097322444428]],\"label\":\"2 \\u2192 3\"},{\"points\":[[0.75,2631.097322444429],[0.8296875,2307.2184843191785],[0.909375,2047.522518360916],[0.9890625,1835.2135123202356],[1.06875,1658.8020026950112],[1.1484375000000002,1510.179936806465],[1.2281250000000001,1383.4725997551607],[1.3078125,1274.3260088608217],[1.3875,1179.449247152727],[1.4671875,1096.3117285969695],[1.546875,1022.9377188381167],[1.6265625,957.7636635622654],[1.70625,899.5371078299817],[1.7859375,847.2437783840127],[1.865625,800.0541215153343],[1.9453125000000002,757.2835257193601],[2.025,718.3623285948071],[2.1046875,682.8129240287491],[2.184375,650.2320925162867],[2.2640625000000005,620.2772220123328],[2.3437500000000004,592.655460233381],[2.4234375000000004,567.1150993679981],[2.5031250000000003,543.43867769224],[2.5828125,521.4374137837461],[2.6625,500.9466839250025],[2.7421875,481.82232268520505],[2.821875,463.9375779458699],[2.9015625000000007,447.18058988648255],[2.98125,431.4522922398741],[3.0609375,416.6646559853916],[3.140625,402.7392123746874],[3.2203125,389.60580508145244],[3.3,377.2015312807121]],\"label\":\"3 \\u2192 4\"},{\"points\":[[3.3,377.20153128071195],[3.3,95]],\"label\":\"4 \\u2192 1\"}]",
          "xLabel": "V\\;(\\mathrm L)",
          "yLabel": "p\\;(\\mathrm{kPa})"
        }
      }
    ]
  },
  {
    "id": "termo-2025-up3-q2",
    "kind": "problem",
    "slug": "termo-2025-up3-q2",
    "title": "Brayton dengan efisiensi turbin 90%",
    "source": "UP3 2025 · Soal 2",
    "sourceDetails": {
      "url": "https://drive.google.com/file/d/1fmEH3wmJdl6_zxlJIJj_Yf2F9iPNKCiH/view",
      "file": "UP 3 MS2103 Sem 1 20252026.pdf",
      "pages": [
        1
      ],
      "original": "2. An ideal air-standard Brayton cycle operates at steady state. Air enters the compressor at 100 kPa and 32 °C, with a volumetric air flowrate of 3 m²/s. The air pressure at the compressor exit is 1011 kPa, while the turbine inlet temperature is 1207 °C. The deviation from the ideal process occur only in the turbine, which operates with an isentropic efficiency of 90%.\na. Sketch the Brayton cycle process on a T-s diagram.\nb. Determine the thermal efficiency of the cycle.\nc. Calculate the back work ratio.\nd. Calculate the net work of the Brayton cycle per unit mass of working fluid.",
      "originalLanguage": "en",
      "references": [
        {
          "url": "https://drive.google.com/file/d/1yXqotqF0M3R9sk0pwN0gAq_FVmXUHfyV/view",
          "title": "Chapter 9 Moran.pptx",
          "pages": [
            22,
            27,
            28
          ]
        },
        {
          "url": "https://drive.google.com/file/d/1yXqotqF0M3R9sk0pwN0gAq_FVmXUHfyV/view",
          "title": "Chapter 9 Moran.pptx",
          "pages": [
            22,
            23
          ]
        },
        {
          "url": "https://drive.google.com/file/d/1yXqotqF0M3R9sk0pwN0gAq_FVmXUHfyV/view",
          "title": "Chapter 9 Moran.pptx",
          "pages": [
            27,
            28
          ]
        },
        {
          "url": "https://drive.google.com/file/d/1yXqotqF0M3R9sk0pwN0gAq_FVmXUHfyV/view",
          "title": "Chapter 9 Moran.pptx",
          "pages": [
            22,
            28
          ]
        }
      ]
    },
    "sourceNotes": [
      "Satuan laju volume pada foto tercetak m²/s. Besaran volume/waktu seharusnyam³/s, tetapi tidak diperlukan untuk empat target soal. Pembahasan tidak mengubah data itu diam-diam.",
      "Hasil memakai sifat udara ideal tambahan dengan kalor jenis berubah."
    ],
    "analysisFormat": "thermal-fluid",
    "known": "Kompresor mengikuti proses ideal, tetapi turbin menghasilkan kerja lebih kecil daripada ekspansi isentropik pada tekanan akhir yang sama.",
    "assumptions": [
      "Aliran tunak; udara ideal dengan kalor jenis berubah.",
      "Kompresor isentropik; turbin adiabatik dengan $\\eta_t=0.90$. Pernyataan khusus ini mengatasi kata ideal pada kalimat awal soal.",
      "Tidak ada rugi tekanan pada pemanas dan pendingin; energi gerak dan ketinggian diabaikan."
    ],
    "exam": {
      "term": "UP3",
      "year": 2025,
      "number": 2
    },
    "difficulty": "lanjut",
    "estimatedMinutes": 35,
    "tags": [
      "m08",
      "up3",
      "essay"
    ],
    "statement": "Udara masuk kompresor pada 100 kPa dan 32 °C. Tekanan keluar kompresor 1011 kPa; suhu masuk turbin 1207 °C. Hanya turbin yang menyimpang dari proses ideal, dengan efisiensi isentropik 90%. Naskah juga memberi laju volume bernilai 3 dengan satuan tercetak $m^2/s$.\n\na. Gambar diagram $T-s$. b. Hitung efisiensi termal. c. Hitung back-work ratio. d. Hitung kerja bersih per kilogram fluida.",
    "given": [
      "Soal: $p_1=p_4=100\\,\\mathrm{kPa}$, $T_1=305.15\\,\\mathrm K$, $p_2=p_3=1011\\,\\mathrm{kPa}$, $T_3=1480.15\\,\\mathrm K$, $\\eta_t=0.90$.",
      "Laju volume tercetak $3\\,\\mathrm{m^2/s}$, tidak sesuai dimensi volume/waktu. Target yang diminta semuanya spesifik atau berupa rasio, jadi angka ini tidak diperlukan.",
      "Sifat tambahan: udara ideal dengan $c_p(T)$ berubah terhadap suhu."
    ],
    "asked": "a. Diagram $T-s$. b. $\\eta$. c. $bwr=w_c/w_t$. d. $w_{net}$ dalam kJ/kg.",
    "simulation": {
      "id": "termo-2025-up3-q2-scheme",
      "type": "thermo-schematic",
      "title": "Skema sistem dan titik keadaan",
      "caption": "Titik 1 masuk kompresor,2 keluar kompresor,3 masuk turbin,4 keluar turbin nyata. Titik 4s adalah pembanding isentropik pada tekanan 100 kPa.",
      "params": [],
      "playback": false,
      "data": {
        "kind": "brayton"
      }
    },
    "steps": [
      {
        "id": "s1",
        "title": "Tandai proses ideal dan nyata",
        "content": "Pada $T-s$, kompresi 1→2 tegak naik karena $s_2=s_1$. Pemanasan 2→3 mengikuti tekanan tinggi. Ekspansi ideal 3→4s tegak turun, tetapi turbin nyata berakhir di 4 dengan $s_4>s_3$.\n\nPendinginan 4→1 berlangsung pada tekanan rendah. Kedua tekanan memberi rasio $r_p=1011/100=10.11$. Garis penghubung turbin nyata hanya menunjukkan keadaan ujung; bentuk rinci lintasannya tidak diberikan.",
        "formulaSources": [
          {
            "label": "Chapter 9 Moran.pptx",
            "url": "https://drive.google.com/file/d/1yXqotqF0M3R9sk0pwN0gAq_FVmXUHfyV/view",
            "pages": [
              22,
              27,
              28
            ],
            "note": "Susunan Brayton dan penyimpangan turbin mengikuti materi."
          }
        ]
      },
      {
        "id": "s2",
        "title": "Cari kompresor dan ekspansi acuan",
        "content": "Gunakan hubungan gas ideal dengan sifat berubah:\n$$s^\\circ(T_2)-s^\\circ(T_1)=R\\ln10.11,$$\n$$s^\\circ(T_{4s})-s^\\circ(T_3)=R\\ln(1/10.11).$$\n\nSifat tambahan memberi $T_2\\approx585.27\\,\\mathrm K$ dan $T_{4s}\\approx834.83\\,\\mathrm K$. Selisih entalpi menghasilkan\n$$w_c=h_2-h_1\\approx286.27\\,\\mathrm{kJ/kg},\\quad w_{t,s}=h_3-h_{4s}\\approx751.50\\,\\mathrm{kJ/kg}.$$",
        "formulaSources": [
          {
            "label": "Chapter 9 Moran.pptx",
            "url": "https://drive.google.com/file/d/1yXqotqF0M3R9sk0pwN0gAq_FVmXUHfyV/view",
            "pages": [
              22,
              23
            ],
            "note": "Hubungan isentropik dan beda entalpi mengikuti contoh Brayton materi."
          },
          {
            "label": "CoolProp: ideal-gas properties",
            "url": "https://coolprop.org/coolprop/IdealGas.html",
            "note": "Sifat gas ideal tambahan dengan kalor jenis berubah terhadap suhu; hanya selisih h, u, dan s yang dipakai. Bukan angka tabel atau kunci resmi dosen."
          }
        ]
      },
      {
        "id": "s3",
        "title": "Terapkan efisiensi turbin pada kerja",
        "content": "Efisiensi turbin membandingkan kerja nyata dengan kerja ideal:\n$$\\eta_t=\\frac{h_3-h_4}{h_3-h_{4s}},\\qquad w_t=0.90(751.50)=676.35\\,\\mathrm{kJ/kg}.$$\n\nKeadaan 4 memiliki $T_4\\approx902.29\\,\\mathrm K$, lebih panas daripada 4s. Udara masih membawa energi yang tidak berubah menjadi kerja. Jangan membagi kerja ideal dengan 0.90; langkah itu akan membuat turbin nyata lebih kuat daripada turbin ideal.",
        "formulaSources": [
          {
            "label": "Chapter 9 Moran.pptx",
            "url": "https://drive.google.com/file/d/1yXqotqF0M3R9sk0pwN0gAq_FVmXUHfyV/view",
            "pages": [
              27,
              28
            ],
            "note": "Definisi efisiensi turbin serta hubungannya dengan kerja aktual berasal dari materi."
          },
          {
            "label": "CoolProp: ideal-gas properties",
            "url": "https://coolprop.org/coolprop/IdealGas.html",
            "note": "Sifat gas ideal tambahan dengan kalor jenis berubah terhadap suhu; hanya selisih h, u, dan s yang dipakai. Bukan angka tabel atau kunci resmi dosen."
          }
        ],
        "checkpoint": {
          "prompt": "Pada tekanan keluar sama, suhu 4 nyata dibanding 4s bagaimana?",
          "options": [
            {
              "id": "a",
              "label": "Lebih tinggi",
              "feedback": "Benar. Turbin nyata mengambil lebih sedikit entalpi sebagai kerja."
            },
            {
              "id": "b",
              "label": "Lebih rendah",
              "feedback": "Suhu lebih rendah akan memberi kerja melebihi acuan isentropik.",
              "misconceptionTag": "model-choice"
            }
          ],
          "correctOptionId": "a"
        }
      },
      {
        "id": "s4",
        "title": "Hitung tiga ukuran kinerja",
        "content": "Pemanas memasukkan $q_{in}=h_3-h_2\\approx1020.30\\,\\mathrm{kJ/kg}$. Maka\n$$w_{net}=w_t-w_c\\approx390.08\\,\\mathrm{kJ/kg},$$\n$$\\eta=\\frac{390.08}{1020.30}\\approx38.23\\%,\\qquad bwr=\\frac{286.27}{676.35}\\approx0.4233.$$\n\nSekitar 42.33% kerja turbin kembali ke kompresor. Cek energi:$q_{out}=h_4-h_1\\approx630.22\\,\\mathrm{kJ/kg}$, dan $q_{in}-q_{out}=w_{net}$. Laju volume tidak masuk ketiga hasil ini.",
        "formulaSources": [
          {
            "label": "Chapter 9 Moran.pptx",
            "url": "https://drive.google.com/file/d/1yXqotqF0M3R9sk0pwN0gAq_FVmXUHfyV/view",
            "pages": [
              22,
              28
            ],
            "note": "Definisi efisiensi, back-work ratio, dan kerja bersih berasal dari sumber."
          },
          {
            "label": "CoolProp: ideal-gas properties",
            "url": "https://coolprop.org/coolprop/IdealGas.html",
            "note": "Sifat gas ideal tambahan dengan kalor jenis berubah terhadap suhu; hanya selisih h, u, dan s yang dipakai. Bukan angka tabel atau kunci resmi dosen."
          }
        ]
      }
    ],
    "finalAnswer": "a. Diagram membedakan 4s dan 4 nyata. b. $\\boxed{\\eta\\approx38.23\\%}$. c. $\\boxed{bwr\\approx0.4233}$ atau 42.33%. d. $\\boxed{w_{net}\\approx390.08\\,\\mathrm{kJ/kg}}$.",
    "takeaway": "Turbin nyata menghasilkan kerja lebih kecil. Back-work ratio memakai kerja turbin nyata sebagai penyebut.",
    "simulations": [
      {
        "id": "termo-2025-up3-q2-ts",
        "type": "thermo-state-plot",
        "title": "Brayton: ekspansi ideal dan nyata",
        "caption": "Entropi memakai keadaan 1 sebagai nol. Kurva pemanasan dan pendinginan mengikuti tekanan tetap. Garis putus 3 ke 4 hanya menghubungkan keadaan turbin nyata; bentuk proses di dalam turbin tidak diketahui.",
        "playback": false,
        "params": [],
        "data": {
          "plot": "ts",
          "points": [
            0.0,
            305.15,
            -4.440892098500626e-16,
            585.2689437608882,
            1.0460071552680357,
            1480.15,
            1.1325662837705477,
            902.2892099404302,
            1.0460071552680357,
            834.8271684849332
          ],
          "stateLabels": "[\"1\", \"2\", \"3\", \"4\", \"4s\"]",
          "paths": "[{\"points\":[[0.0,305.15],[-4.440892098500626e-16,585.2689437608882]],\"label\":\"1 \\u2192 2\"},{\"points\":[[-4.440892098500626e-16,585.2689437608882],[0.04904119191571432,613.2339767683604],[0.09618734960550634,641.1990097758327],[0.1416054257151429,669.1640427833049],[0.18543955220196695,697.1290757907772],[0.22781489791320153,725.0941087982494],[0.26884079862961974,753.0591418057217],[0.30861330800180875,781.0241748131939],[0.34721728483036207,808.9892078206661],[0.3847281073737414,836.9542408281384],[0.42121308645005984,864.9192738356107],[0.45673263445726286,892.8843068430829],[0.49134123598814616,920.8493398505552],[0.5250882566961566,948.8143728580274],[0.5580186199193045,976.7794058654997],[0.5901733748786504,1004.7444388729718],[0.6215901757223397,1032.7094718804442],[0.6523036870447441,1060.6745048879163],[0.6823459285867197,1088.6395378953887],[0.7117465694702712,1116.6045709028608],[0.7405331804241526,1144.5696039103332],[0.7687314509245105,1172.5346369178055],[0.7963653769342822,1200.4996699252777],[0.8234574239191148,1228.4647029327498],[0.8500286689998311,1256.4297359402221],[0.8760989254356404,1284.3947689476945],[0.9016868520886256,1312.3598019551666],[0.926810050075423,1340.3248349626388],[0.951485148447262,1368.2898679701111],[0.9757278804398468,1396.2549009775835],[0.9995531515875222,1424.2199339850556],[1.0229751007921375,1452.1849669925277],[1.0460071552680357,1480.15]],\"label\":\"2 \\u2192 3\"},{\"points\":[[1.0460071552680357,1480.15],[1.0460071552680357,834.8271684849332]],\"label\":\"3 \\u2192 4s\"},{\"points\":[[1.0460071552680357,1480.15],[1.1325662837705477,902.2892099404302]],\"label\":\"3 \\u2192 4\",\"dashed\":true},{\"points\":[[1.1325662837705477,902.2892099404302],[1.109175349929472,883.6286096297918],[1.0853711510840012,864.9680093191532],[1.061137243656741,846.3074090085148],[1.0364560120584208,827.6468086978764],[1.0113085447219397,808.986208387238],[0.9856744938842472,790.3256080765996],[0.9595319167270424,771.665007765961],[0.9328570951081763,753.0044074553226],[0.9056243306709875,734.3438071446842],[0.8778057115958364,715.6832068340457],[0.8493708466404439,697.0226065234073],[0.8202865613827188,678.3620062127688],[0.7905165507051506,659.7014059021304],[0.7600209805089588,641.040805591492],[0.7287560303739622,622.3802052808535],[0.6966733673257735,603.7196049702151],[0.6637195389538912,585.0590046595767],[0.629835271731261,566.3984043489381],[0.5949546573646187,547.7378040382997],[0.5590042061430069,529.0772037276613],[0.5219017412525484,510.4166034170229],[0.4835551014717745,491.7560031063844],[0.44386061096425466,473.09540279574594],[0.40270126320607025,454.4348024851075],[0.35994455022684635,435.7742021744691],[0.315439846579022,417.11360186383064],[0.2690152272742439,398.45300155319217],[0.22047355665692647,379.79240124255375],[0.16958762534101224,361.13180093191534],[0.11609402661071977,342.4712006212768],[0.05968533922658681,323.8106003106384],[0.0,305.15]],\"label\":\"4 \\u2192 1\"}]",
          "xLabel": "s-s_1\\;(\\mathrm{kJ/(kg\\,K)})",
          "yLabel": "T\\;(\\mathrm K)"
        }
      }
    ]
  },
  {
    "id": "termo-2025-up3-q3",
    "kind": "problem",
    "slug": "termo-2025-up3-q3",
    "title": "Rankine dengan pemanasan ulang 440 °C",
    "source": "UP3 2025 · Soal 3",
    "sourceDetails": {
      "url": "https://drive.google.com/file/d/1fmEH3wmJdl6_zxlJIJj_Yf2F9iPNKCiH/view",
      "file": "UP 3 MS2103 Sem 1 20252026.pdf",
      "pages": [
        1
      ],
      "original": "3. Water is the working fluid in an ideal Rankine cycle with reheat. Superheated vapor enters the turbine at 10 MPa, 480 °C, and the condenser pressure is 6 kPa. Steam expands through the first-stage turbine to 0.7 MPa and then is reheated to 440 °C.\na. Sketch the ideal Rankine cycle on a T-s diagram.\nb. Calculate the total rate of heat transfer to the working fluid as it flows through the boiler-superheater and the reheater, in kJ per kg of steam.",
      "originalLanguage": "en",
      "references": [
        {
          "url": "https://drive.google.com/file/d/1fmEH3wmJdl6_zxlJIJj_Yf2F9iPNKCiH/view",
          "title": "UP 3 MS2103 Sem 1 20252026.pdf",
          "pages": [
            1
          ]
        },
        {
          "url": "https://drive.google.com/file/d/1zKVEs9LlXsjyLFlitC3F7RO-egpxS-yo/view",
          "title": "Copy of Chapter Applic Termo 1 (1).pdf",
          "pages": [
            9,
            10
          ]
        },
        {
          "url": "https://drive.google.com/file/d/1zKVEs9LlXsjyLFlitC3F7RO-egpxS-yo/view",
          "title": "Copy of Chapter Applic Termo 1 (1).pdf",
          "pages": [
            10
          ]
        }
      ]
    },
    "sourceNotes": [
      "Perhitungan memakai sifat tambahan IAPWS-IF97 dan pompa cair tak termampatkan. Interpolasi tabel kuliah dapat memberi selisih pembulatan kecil."
    ],
    "analysisFormat": "thermal-fluid",
    "known": "Air mengalir melalui dua turbin dengan pemanas ulang di antaranya. Kedua turbin dan pompa mengikuti model isentropik.",
    "assumptions": [
      "Aliran tunak; perubahan energi gerak dan ketinggian kecil.",
      "Turbin dan pompa adiabatik serta reversibel; kalor masuk dan keluar pada tekanan tetap.",
      "Kondensor mengeluarkan cair jenuh. Pompa memakai pendekatan cair tak termampatkan.",
      "Tekanan turun di pipa dan penukar kalor diabaikan."
    ],
    "exam": {
      "term": "UP3",
      "year": 2025,
      "number": 3
    },
    "difficulty": "lanjut",
    "estimatedMinutes": 25,
    "tags": [
      "m07",
      "up3",
      "essay"
    ],
    "statement": "Uap memasuki turbin tinggi pada $10\\,\\mathrm{MPa}$ dan $480^\\circ\\mathrm C$. Tekanan kondensor $6\\,\\mathrm{kPa}$. Uap mengembang sampai $0.7\\,\\mathrm{MPa}$, lalu pemanas ulang menaikkan suhunya ke $440^\\circ\\mathrm C$.\n\na. Gambar siklus pada diagram $T-s$. b. Hitung total kalor dari boiler, superheater, dan pemanas ulang per kilogram uap.",
    "given": [
      "Dari soal: $p_1=10\\,\\mathrm{MPa}$, $T_1=480^\\circ\\mathrm C$, $p_2=p_3=0.7\\,\\mathrm{MPa}$, $p_4=p_5=6\\,\\mathrm{kPa}$.",
      "Dari soal: $T_3=440^\\circ\\mathrm C$. Basis analisis: $1\\,\\mathrm{kg}$ uap.",
      "Sifat tambahan: IAPWS-IF97, tercantum pada langkah yang memakainya. Tidak ada tabel uap lengkap dalam naskah soal."
    ],
    "asked": "Diagram $T-s$ dan total kalor masuk per kilogram uap.",
    "simulation": {
      "id": "termo-2025-up3-q3-scheme",
      "type": "thermo-schematic",
      "title": "Skema sistem dan titik keadaan",
      "caption": "Urutan alat: boiler → turbin tinggi → reheat → turbin rendah → kondensor → pompa. Titik 1 sampai 6 mengikuti definisi pembahasan. Garis pada diagram sifat menunjukkan model proses, bukan lintasan pipa dalam ruang.",
      "params": [],
      "playback": false,
      "data": {
        "kind": "rankine",
        "reheat": 1
      }
    },
    "steps": [
      {
        "id": "s1",
        "title": "Nomori enam keadaan dan gambar siklus",
        "content": "Kita menambah dua titik untuk pemanasan ulang. Titik 1 dan 2 menandai masuk serta keluar turbin tinggi. Titik 3 keluar dari pemanas ulang, lalu titik 4 keluar dari turbin rendah. Titik 5 keluar kondensor dan titik 6 keluar pompa.\n\nPada diagram $T-s$, $1\\to2$ dan $3\\to4$ tegak turun karena $s$ tetap. Jalur $2\\to3$ memanas pada $0.7\\,\\mathrm{MPa}$. Jalur $4\\to5$ membuang kalor pada $6\\,\\mathrm{kPa}$; $5\\to6$ menaikkan tekanan; $6\\to1$ memasukkan kalor pada $10\\,\\mathrm{MPa}$.",
        "formulaSources": [
          {
            "label": "UP 3 MS2103 Sem 1 20252026.pdf",
            "url": "https://drive.google.com/file/d/1fmEH3wmJdl6_zxlJIJj_Yf2F9iPNKCiH/view",
            "pages": [
              1
            ],
            "note": "Data dan susunan reheat mengikuti soal; penomoran enam keadaan dijelaskan di langkah ini."
          },
          {
            "label": "Copy of Chapter Applic Termo 1 (1).pdf",
            "url": "https://drive.google.com/file/d/1zKVEs9LlXsjyLFlitC3F7RO-egpxS-yo/view",
            "pages": [
              9,
              10
            ],
            "note": "Model Rankine dasar diperluas dengan turbin kedua dan pemanas ulang; bukan gambar reheat yang disalin dari materi."
          }
        ],
        "hint": "Setiap alat memiliki satu masuk dan satu keluar."
      },
      {
        "id": "s2",
        "title": "Cari sifat sebelum dan sesudah turbin tinggi",
        "content": "Pada keadaan 1, $p_1=10\\,\\mathrm{MPa}$ dan $T_1=480^\\circ\\mathrm C$. Sifat tambahan IAPWS-IF97 memberi\n$$h_1=3322.89\\,\\mathrm{kJ/kg},\\qquad s_1=6.53096\\,\\mathrm{kJ/(kg\\,K)}.$$\n\nKarena turbin tinggi isentropik, $s_2=s_1$. Dengan $p_2=0.7\\,\\mathrm{MPa}$, kita dapat $h_2=2685.62\\,\\mathrm{kJ/kg}$. Jangan mencari keadaan 2 hanya dari tekanan; satu sifat bebas lagi tetap perlu.",
        "formulaSources": [
          {
            "label": "Copy of Chapter Applic Termo 1 (1).pdf",
            "url": "https://drive.google.com/file/d/1zKVEs9LlXsjyLFlitC3F7RO-egpxS-yo/view",
            "pages": [
              9,
              10
            ],
            "note": "Ekspansi isentropik dan beda entalpi berasal dari model sumber."
          },
          {
            "label": "CoolProp: IAPWS-IF97 steam/water",
            "url": "https://coolprop.org/fluid_properties/IF97.html",
            "note": "Sifat air/uap tambahan memakai IAPWS-IF97. Neraca dan data soal tetap mengikuti sumber kuliah."
          }
        ],
        "checkpoint": {
          "prompt": "Sifat apa yang tetap melintasi turbin ideal?",
          "options": [
            {
              "id": "a",
              "label": "Entropi spesifik",
              "feedback": "Benar. Kerja turbin berasal dari turunnya entalpi pada entropi tetap."
            },
            {
              "id": "b",
              "label": "Entalpi spesifik",
              "feedback": "Entalpi tetap berlaku untuk katup adiabatik, bukan turbin yang memberi kerja.",
              "misconceptionTag": "model-choice"
            }
          ],
          "correctOptionId": "a"
        }
      },
      {
        "id": "s3",
        "title": "Cari keadaan cair dan kerja pompa",
        "content": "Kondensor mengeluarkan cair jenuh pada $6\\,\\mathrm{kPa}$. Nilai tambahannya $h_5=151.494\\,\\mathrm{kJ/kg}$ dan $v_5=0.00100645\\,\\mathrm{m^3/kg}$.\n\nUntuk cair hampir tak termampatkan,\n$$w_p\\simeq v_5(p_6-p_5)=0.00100645(10000-6)=10.0584\\,\\mathrm{kJ/kg}.$$\n\nMaka $h_6=h_5+w_p=161.552\\,\\mathrm{kJ/kg}$. Cek satuan: $\\mathrm{kPa\\,m^3/kg}=\\mathrm{kJ/kg}$.\n\nJika sifat cair dihitung secara isentropik penuh dengan IAPWS-IF97, $h_6=161.51807\\,\\mathrm{kJ/kg}$ dan $w_p=10.02408\\,\\mathrm{kJ/kg}$. Langkah berikut dan grafik memakai nilai ini. Pendekatan tadi berbeda hanya 0.03436 kJ/kg.",
        "formulaSources": [
          {
            "label": "Copy of Chapter Applic Termo 1 (1).pdf",
            "url": "https://drive.google.com/file/d/1zKVEs9LlXsjyLFlitC3F7RO-egpxS-yo/view",
            "pages": [
              10
            ],
            "note": "Neraca pompa diturunkan dengan pendekatan cair tak termampatkan; sumber memuat kerja pompa sebagai kenaikan entalpi."
          },
          {
            "label": "CoolProp: IAPWS-IF97 steam/water",
            "url": "https://coolprop.org/fluid_properties/IF97.html",
            "note": "Sifat air/uap tambahan memakai IAPWS-IF97. Neraca dan data soal tetap mengikuti sumber kuliah."
          }
        ],
        "rationale": {
          "whyThisMethod": "Pompa menerima cair, jadi kenaikan tekanannya butuh kerja yang jauh lebih kecil daripada turbin uap."
        }
      },
      {
        "id": "s4",
        "title": "Jumlahkan dua masukan kalor",
        "content": "Pemanas ulang memberi keadaan 3 pada $0.7\\,\\mathrm{MPa}$ dan $440^\\circ\\mathrm C$. Sifat tambahannya $h_3=3353.81\\,\\mathrm{kJ/kg}$.\n\nUntuk alat tunak tanpa kerja poros dan perubahan energi gerak, neraca energi memberi $q=h_{out}-h_{in}$. Jadi,\n$$q_{in}=(h_1-h_6)+(h_3-h_2)=3829.57\\,\\mathrm{kJ/kg}.$$\n\nAngka ini kalor per kilogram, bukan laju kalor dalam kW. Kita baru dapat laju kalor setelah mengetahui laju massa.",
        "formulaSources": [
          {
            "label": "UP 3 MS2103 Sem 1 20252026.pdf",
            "url": "https://drive.google.com/file/d/1fmEH3wmJdl6_zxlJIJj_Yf2F9iPNKCiH/view",
            "pages": [
              1
            ],
            "note": "Soal memakai satuan kJ/kg meskipun menyebut rate; pembahasan mempertahankan basis per kilogram."
          },
          {
            "label": "Copy of Chapter Applic Termo 1 (1).pdf",
            "url": "https://drive.google.com/file/d/1zKVEs9LlXsjyLFlitC3F7RO-egpxS-yo/view",
            "pages": [
              10
            ],
            "note": "Jumlah dua kenaikan entalpi diturunkan dari neraca boiler sumber."
          },
          {
            "label": "CoolProp: IAPWS-IF97 steam/water",
            "url": "https://coolprop.org/fluid_properties/IF97.html",
            "note": "Sifat air/uap tambahan memakai IAPWS-IF97. Neraca dan data soal tetap mengikuti sumber kuliah."
          }
        ]
      }
    ],
    "finalAnswer": "a. Diagram memakai urutan $1\\to2\\to3\\to4\\to5\\to6\\to1$ yang dijelaskan di atas.\n\nb. $\\boxed{q_{in}\\approx3829.57\\,\\mathrm{kJ/kg}}$.",
    "takeaway": "Jangan hanya menghitung boiler. Pemanas ulang memasukkan kalor pada lintasan yang berbeda.",
    "simulations": [
      {
        "id": "termo-2025-up3-q3-ts",
        "type": "thermo-state-plot",
        "title": "Enam keadaan siklus Rankine dengan reheat",
        "caption": "Kurva memakai sifat IAPWS-IF97 pada tekanan dan suhu soal. Dua ekspansi serta pompa isentropik; tiga jalur kalor mengikuti tekanan tetap. Pembesaran memudahkan membaca keadaan 5 dan 6 yang berdekatan.",
        "playback": false,
        "params": [],
        "data": {
          "plot": "ts",
          "points": [
            6.530962366469698,
            753.1518879625785,
            6.530962366469698,
            438.10275255074157,
            7.758809845023726,
            713.1441024413042,
            7.758809845023726,
            309.31025915111593,
            0.520873325178042,
            309.31025915111593,
            0.520873325178042,
            309.5786142120526
          ],
          "stateLabels": "[\"1\", \"2\", \"3\", \"4\", \"5\", \"6\"]",
          "paths": "[{\"points\":[[6.530962366469698,753.1488856813575],[6.530962366469698,739.0186313030188],[6.530962366469698,725.1251919221203],[6.530962366469698,711.4660704521204],[6.530962366469698,698.0389272882093],[6.530962366469698,684.8419085627014],[6.530962366469698,671.873908690192],[6.530962366469698,659.1345101363801],[6.530962366469698,646.6233211205324],[6.530962366469698,634.3387466393914],[6.530962366469698,622.2774539416318],[6.530962366469698,610.4391499672741],[6.530962366469698,598.8180736547182],[6.530962366469698,587.4152899503847],[6.530962366469698,576.2301605549409],[6.530962366469698,565.2602638471335],[6.530962366469698,554.5030953876945],[6.530962366469698,543.956186786205],[6.530962366469698,533.6172840125327],[6.530962366469698,523.4846019066239],[6.530962366469698,513.5571753618764],[6.530962366469698,503.83533208733866],[6.530962366469698,494.32131711571617],[6.530962366469698,485.0201054608745],[6.530962366469698,475.9404467062482],[6.530962366469698,467.0961940174446],[6.530962366469698,459.2977848875746],[6.530962366469698,455.60836644757296],[6.530962366469698,451.9837912478484],[6.530962366469698,448.4224691276943],[6.530962366469698,444.9228524445557],[6.530962366469698,441.48343527250654],[6.530962366469698,438.10275255074157]],\"label\":\"1 \\u2192 2\"},{\"points\":[[6.5308927827835275,438.10275255074157],[6.57855225843968,438.10275255074157],[6.626211734095832,438.10275255074157],[6.673871209751986,438.10275255074157],[6.721534566285255,440.64082217500265],[6.768486037455272,449.20937374267186],[6.814493259522325,458.0769601600563],[6.859622801587654,467.169046137289],[6.903885790066495,476.4388820551702],[6.947291162912278,485.8539588851794],[6.989855642403818,495.38952624409296],[7.031601622098304,505.0254207359035],[7.072553872144376,514.7444985784813],[7.112737483557683,524.5318589951954],[7.152176976671412,534.374450643738],[7.190896072699727,544.2608513139838],[7.228917739666913,554.181115063928],[7.266264298542138,564.1266378477279],[7.302957500073327,574.0900234398065],[7.339018551658862,584.0649468291944],[7.374468103838509,594.0460186426027],[7.409326214445701,604.028655638835],[7.443612306738603,614.0089614878976],[7.477345132666011,623.9836204361563],[7.510542747183862,633.9498048674158],[7.543222495529348,643.9050965377664],[7.575401012815517,653.8474204634437],[7.607094233992199,663.774990020955],[7.638317411760352,673.6862616781772],[7.669085140083736,683.579897814538],[7.699411381257826,693.4547362276984],[7.729309494902376,703.309765106654],[7.758792267645075,713.1441024413042]],\"label\":\"2 \\u2192 3\"},{\"points\":[[7.758809845023726,713.149257930031],[7.758809845023726,689.9316179255115],[7.758809845023726,667.3158241454139],[7.758809845023726,645.2964061402228],[7.758809845023726,623.8675717982859],[7.758809845023726,603.0232051236263],[7.758809845023726,582.7568685137701],[7.758809845023726,563.0618067852623],[7.758809845023726,543.9309508856808],[7.758809845023726,525.3569201992149],[7.758809845023726,507.3320237251012],[7.758809845023726,489.8482623613032],[7.758809845023726,472.8973373012629],[7.758809845023726,456.47067347501815],[7.758809845023726,440.55947247315464],[7.758809845023726,425.1548170620912],[7.758809845023726,410.2478599986785],[7.758809845023726,395.8301443912542],[7.758809845023726,381.894122660335],[7.758809845023726,368.43396796299965],[7.758809845023726,355.44680803042604],[7.758809845023726,342.9345596845322],[7.758809845023726,339.464324726506],[7.758809845023726,336.1471310743152],[7.758809845023726,332.9032692643439],[7.758809845023726,329.73019887412556],[7.758809845023726,326.6254947972517],[7.758809845023726,323.58684132530243],[7.758809845023726,320.6120265429945],[7.758809845023726,317.6989370190914],[7.758809845023726,314.84555277658535],[7.758809845023726,312.04994252657036],[7.758809845023726,309.310259151116]],\"label\":\"3 \\u2192 4\"},{\"points\":[[7.758733539658769,309.31025915111593],[7.5325581383043625,309.31025915111593],[7.306382736949955,309.31025915111593],[7.080207335595555,309.31025915111593],[6.854031934241149,309.31025915111593],[6.627856532886744,309.31025915111593],[6.4016811315323405,309.31025915111593],[6.175505730177934,309.31025915111593],[5.94933032882353,309.31025915111593],[5.723154927469126,309.31025915111593],[5.496979526114721,309.31025915111593],[5.270804124760316,309.31025915111593],[5.04462872340591,309.31025915111593],[4.818453322051506,309.31025915111593],[4.592277920697101,309.31025915111593],[4.3661025193426966,309.31025915111593],[4.139927117988292,309.31025915111593],[3.9137517166338878,309.31025915111593],[3.687576315279483,309.31025915111593],[3.461400913925079,309.31025915111593],[3.2352255125706733,309.31025915111593],[3.009050111216269,309.31025915111593],[2.7828747098618636,309.31025915111593],[2.556699308507459,309.31025915111593],[2.330523907153055,309.31025915111593],[2.10434850579865,309.31025915111593],[1.8781731044442447,309.31025915111593],[1.65199770308984,309.31025915111593],[1.4258223017354357,309.31025915111593],[1.199646900381031,309.31025915111593],[0.9734714990266267,309.31025915111593],[0.7472960976722217,309.31025915111593],[0.5211206963178172,309.31025815111593]],\"label\":\"4 \\u2192 5\"},{\"points\":[[0.520873325178042,309.3067029762504],[0.520873325178042,309.3067444720373],[0.520873325178042,309.30679679451174],[0.520873325178042,309.3068627685303],[0.520873325178042,309.3069459560343],[0.520873325178042,309.30705084839764],[0.520873325178042,309.3071831089801],[0.520873325178042,309.3073498789996],[0.520873325178042,309.3075601632631],[0.520873325178042,309.30782531662544],[0.520873325178042,309.30815965750776],[0.520873325178042,309.3085812417088],[0.520873325178042,309.30911283846035],[0.520873325178042,309.30978316170524],[0.520873325178042,309.31062842351247],[0.520873325178042,309.31169429421],[0.520873325178042,309.31303837618094],[0.520873325178042,309.3147333266785],[0.520873325178042,309.3168708011012],[0.520873325178042,309.31956643416436],[0.520873325178042,309.3229661351052],[0.520873325178042,309.32725404827147],[0.520873325178042,309.3326626271341],[0.520873325178042,309.33948539464205],[0.520873325178042,309.3480931250292],[0.520873325178042,309.3589543941846],[0.520873325178042,309.3726617249688],[0.520873325178042,309.3899649250147],[0.520873325178042,309.411813712843],[0.520873325178042,309.4394124046844],[0.520873325178042,309.47429036445254],[0.520873325178042,309.51839321477155],[0.520873325178042,309.57420163643894]],\"label\":\"5 \\u2192 6\"},{\"points\":[[0.5208911710288827,309.5786142120526],[0.8282275168419369,333.3330520907374],[1.1144871195129824,357.02703584952525],[1.3824901646629295,380.6107193735837],[1.6344932845335314,404.02540445379805],[1.8723482910848042,427.2029456553367],[2.0976357536035186,450.0646878469431],[2.3117549305307805,472.5195314237177],[2.515974847411481,494.46041339072417],[2.711455627786049,515.7579578844003],[2.8992474959441354,536.2491141281714],[3.0802796883746555,555.7169546077347],[3.2553638071540156,573.8549015144197],[3.425500475610263,584.1494879985264],[3.5945989012513326,584.1494879985264],[3.763697326892404,584.1494879985264],[3.9327957525334742,584.1494879985264],[4.101894178174544,584.1494879985264],[4.270992603815616,584.1494879985264],[4.440091029456686,584.1494879985264],[4.609189455097756,584.1494879985264],[4.778287880738827,584.1494879985264],[4.947386306379897,584.1494879985264],[5.116484732020967,584.1494879985264],[5.285583157662039,584.1494879985264],[5.454681583303108,584.1494879985264],[5.623870869434808,584.8091656578755],[5.790427438023573,601.7816091133341],[5.951823803840914,624.0904605240958],[6.106903199884758,651.1928968571211],[6.255165951732552,682.3096179422857],[6.396476863753173,716.5730441970013],[6.530968972835892,753.1518879625785]],\"label\":\"6 \\u2192 1\"}]",
          "xLabel": "s\\;(\\mathrm{kJ/(kg\\,K)})",
          "yLabel": "T\\;(\\mathrm K)"
        }
      }
    ]
  },
  {
    "id": "termo-2025-up3-q4",
    "kind": "problem",
    "slug": "termo-2025-up3-q4",
    "title": "Refrigerator R134a dan dampak kebocoran",
    "source": "UP3 2025 · Soal 4",
    "sourceDetails": {
      "url": "https://drive.google.com/file/d/1fmEH3wmJdl6_zxlJIJj_Yf2F9iPNKCiH/view",
      "file": "UP 3 MS2103 Sem 1 20252026.pdf",
      "pages": [
        1
      ],
      "original": "4. A vapor-compression refrigerator is using R-134 a as its working fluid. The refrigerant enters the compressor as saturated vapor at a temperature of -8 °C and exits the compressor at 10 bar, 50 °C. The refrigerant exits the condenser as saturated liquid. The refrigerant mass flow rate is 0.2 kg/s. Calculate:\na) The compressor power [kW]\nb) The isentropic efficiency of the compressor [%]\nc) The refrigeration capacity [ton] (1 ton of refrigeration is equal to 211 kJ/min)\nd) The Coefficient of Performance (COP).\ne) What will happen when the refrigerant is leaking so that its mass flow rate is reduced? Focus your explanation based on the effect to the compressor and the refrigerant states in the system.",
      "originalLanguage": "en",
      "references": [
        {
          "url": "https://drive.google.com/file/d/1x1WpM61cp3jd5RbFSv5UckFWnU9qRnWk/view",
          "title": "Chapter 10 Moran.pdf",
          "pages": [
            21,
            22
          ]
        },
        {
          "url": "https://drive.google.com/file/d/1x1WpM61cp3jd5RbFSv5UckFWnU9qRnWk/view",
          "title": "Chapter 10 Moran.pdf",
          "pages": [
            7,
            22
          ]
        },
        {
          "url": "https://drive.google.com/file/d/1x1WpM61cp3jd5RbFSv5UckFWnU9qRnWk/view",
          "title": "Chapter 10 Moran.pdf",
          "pages": [
            5,
            6,
            22
          ]
        },
        {
          "url": "https://drive.google.com/file/d/1fmEH3wmJdl6_zxlJIJj_Yf2F9iPNKCiH/view",
          "title": "UP 3 MS2103 Sem 1 20252026.pdf",
          "pages": [
            1
          ]
        },
        {
          "url": "https://drive.google.com/file/d/1x1WpM61cp3jd5RbFSv5UckFWnU9qRnWk/view",
          "title": "Chapter 10 Moran.pdf",
          "pages": [
            22
          ]
        },
        {
          "url": "https://drive.google.com/file/d/1x1WpM61cp3jd5RbFSv5UckFWnU9qRnWk/view",
          "title": "Chapter 10 Moran.pdf",
          "pages": [
            7,
            12
          ]
        }
      ]
    },
    "sourceNotes": [
      "Data keadaan sama dengan contoh pompa kalor pada Ch 10 hlm.21 sampai 22. Pembahasan menghitung ulang kapasitas dan COP untuk fungsi refrigerator."
    ],
    "analysisFormat": "thermal-fluid",
    "known": "R134a masuk kompresor sebagai uap jenuh. Setelah mengembun, refrigeran melewati katup ekspansi lalu menyerap kalor di evaporator.",
    "assumptions": [
      "Setiap alat tunak, dengan perubahan energi gerak dan ketinggian kecil.",
      "Kompresor adiabatik. Katup adiabatik tanpa kerja, sehingga $h_4=h_3$.",
      "Rugi tekanan di kondensor dan evaporator diabaikan untuk hitungan awal.",
      "Pembahasan kebocoran membedakan keadaan tetap sebagai uji matematis dari perubahan keadaan pada mesin nyata."
    ],
    "exam": {
      "term": "UP3",
      "year": 2025,
      "number": 4
    },
    "difficulty": "lanjut",
    "estimatedMinutes": 35,
    "tags": [
      "m09",
      "up3",
      "essay"
    ],
    "statement": "Refrigerator memakai R134a. Uap jenuh masuk kompresor pada $-8^\\circ\\mathrm C$ dan keluar pada $10\\,\\mathrm{bar}$, $50^\\circ\\mathrm C$. Refrigeran keluar kondensor sebagai cair jenuh, dengan laju massa $0.2\\,\\mathrm{kg/s}$.\n\na. Hitung daya kompresor. b. Hitung efisiensi isentropik kompresor. c. Hitung kapasitas dalam ton refrigerasi, dengan $1\\,\\mathrm{ton}=211\\,\\mathrm{kJ/min}$. d. Hitung COP. e. Jelaskan dampak kebocoran yang menurunkan laju massa, termasuk kerja kompresor dan keadaan refrigeran.",
    "given": [
      "Soal: R134a; $T_1=-8^\\circ\\mathrm C$, uap jenuh; $p_2=p_3=10\\,\\mathrm{bar}$; $T_2=50^\\circ\\mathrm C$; keadaan 3 cair jenuh.",
      "Soal: $\\dot m=0.2\\,\\mathrm{kg/s}$; $1\\,\\mathrm{ton}=211\\,\\mathrm{kJ/min}$.",
      "Tabel materi Ch 10 hlm. 22: $h_1=242.54$, $h_2=280.19$, $h_3=105.29$, $h_{2s}=274.18\\,\\mathrm{kJ/kg}$; $s_1=0.9239\\,\\mathrm{kJ/(kg\\,K)}$, $p_1=2.1704\\,\\mathrm{bar}$."
    ],
    "asked": "a. $\\dot W_c$; b. $\\eta_c$; c. kapasitas refrigerasi; d. $COP_R$; e. dampak kebocoran.",
    "simulation": {
      "id": "termo-2025-up3-q4-scheme",
      "type": "thermo-schematic",
      "title": "Skema sistem dan titik keadaan",
      "caption": "Titik 1 masuk kompresor, 2 keluar kompresor, 3 keluar kondensor, dan 4 keluar katup. Kalor masuk di evaporator; kalor keluar di kondensor; kompresor menerima kerja.",
      "params": [],
      "playback": false,
      "data": {
        "kind": "refrigeration"
      }
    },
    "steps": [
      {
        "id": "s1",
        "title": "Tentukan sifat empat keadaan",
        "content": "Kita dapat memakai tabel materi karena keadaan R134a sama persis dengan soal. Tabel memberi $h_1=242.54$, $h_2=280.19$, dan $h_3=105.29\\,\\mathrm{kJ/kg}$.\n\nKatup tidak menghasilkan kerja dan hampir tidak bertukar kalor. Neraca energi menyisakan $h_4=h_3=105.29\\,\\mathrm{kJ/kg}$. Untuk pembanding kompresor ideal, $p_{2s}=p_2$ dan $s_{2s}=s_1$ memberi $h_{2s}=274.18\\,\\mathrm{kJ/kg}$.",
        "formulaSources": [
          {
            "label": "Chapter 10 Moran.pdf",
            "url": "https://drive.google.com/file/d/1x1WpM61cp3jd5RbFSv5UckFWnU9qRnWk/view",
            "pages": [
              21,
              22
            ],
            "note": "Angka h, s, dan tekanan berasal langsung dari contoh materi dengan keadaan sama. Contoh sumber menghitung pompa kalor; soal ini meminta refrigerator."
          }
        ],
        "hint": "Pisahkan keadaan nyata 2 dari keadaan ideal 2s."
      },
      {
        "id": "s2",
        "title": "Hitung daya dan efisiensi kompresor",
        "content": "Neraca kompresor tunak adiabatik memberi $\\dot W_c=\\dot m(h_2-h_1)$. Jadi,\n$$\\dot W_c=0.2(280.19-242.54)=7.53\\,\\mathrm{kW}.$$\n\nKerja ideal lebih kecil daripada kerja nyata:\n$$\\eta_c=\\frac{h_{2s}-h_1}{h_2-h_1}=\\frac{274.18-242.54}{280.19-242.54}=0.8404.$$\n\nHasil 84.04% berada antara nol dan satu.",
        "formulaSources": [
          {
            "label": "Chapter 10 Moran.pdf",
            "url": "https://drive.google.com/file/d/1x1WpM61cp3jd5RbFSv5UckFWnU9qRnWk/view",
            "pages": [
              7,
              22
            ],
            "note": "Persamaan daya dan efisiensi kompresor tertulis pada materi; substitusi memakai data soal."
          }
        ]
      },
      {
        "id": "s3",
        "title": "Hitung kapasitas dan COP refrigerator",
        "content": "Evaporator menyerap kalor dari ruang dingin:\n$$\\dot Q_L=\\dot m(h_1-h_4)=0.2(242.54-105.29)=27.45\\,\\mathrm{kW}.$$\n\nKonversi kapasitas memberi\n$$\\frac{27.45(60)}{211}=7.806\\,\\mathrm{ton},\\qquad COP_R=\\frac{27.45}{7.53}=3.645.$$\n\nHati-hati, COP pompa kalor memakai kalor kondensor. Nilainya berbeda dari COP refrigerator yang diminta.",
        "formulaSources": [
          {
            "label": "Chapter 10 Moran.pdf",
            "url": "https://drive.google.com/file/d/1x1WpM61cp3jd5RbFSv5UckFWnU9qRnWk/view",
            "pages": [
              5,
              6,
              22
            ],
            "note": "Neraca evaporator dan COP refrigerator; tabel keadaan tetap sama meski contoh hlm. 22 memakai COP pompa kalor."
          },
          {
            "label": "UP 3 MS2103 Sem 1 20252026.pdf",
            "url": "https://drive.google.com/file/d/1fmEH3wmJdl6_zxlJIJj_Yf2F9iPNKCiH/view",
            "pages": [
              1
            ],
            "note": "Konversi 1 ton = 211 kJ/min diberikan pada soal."
          }
        ],
        "checkpoint": {
          "prompt": "Kalor mana masuk pembilang $COP_R$?",
          "options": [
            {
              "id": "a",
              "label": "Kalor yang diserap evaporator",
              "feedback": "Benar. Fungsi refrigerator adalah mengambil kalor dari ruang dingin."
            },
            {
              "id": "b",
              "label": "Kalor yang dibuang kondensor",
              "feedback": "Itu pembilang COP pompa kalor.",
              "misconceptionTag": "model-choice"
            }
          ],
          "correctOptionId": "a"
        }
      },
      {
        "id": "s4",
        "title": "Cek neraca energi satu siklus",
        "content": "Kondensor membuang\n$$\\dot Q_H=\\dot m(h_2-h_3)=34.98\\,\\mathrm{kW}.$$\n\nCek silang: $\\dot Q_H=\\dot Q_L+\\dot W_c=27.45+7.53$. Neraca cocok. Hubungan $COP_{HP}=COP_R+1$ juga memberi $4.645$, sesuai contoh pompa kalor pada materi setelah pembulatan.",
        "formulaSources": [
          {
            "label": "Chapter 10 Moran.pdf",
            "url": "https://drive.google.com/file/d/1x1WpM61cp3jd5RbFSv5UckFWnU9qRnWk/view",
            "pages": [
              22
            ],
            "note": "Pemeriksaan memakai angka kondensor pada sumber dan neraca siklus; bukan target COP sumber yang disalin ke refrigerator."
          }
        ]
      },
      {
        "id": "s5",
        "title": "Bedakan dua dampak kebocoran",
        "content": "Jika semua keadaan 1 sampai 4 tetap, $\\dot Q_L$ dan $\\dot W_c$ turun sebanding dengan $\\dot m$. Rasio COP tidak berubah dalam uji terbatas ini.\n\nPada mesin nyata, kebocoran juga mengubah tekanan evaporator, derajat panas lanjut, dan aliran ke kompresor. Pendinginan motor oleh refrigeran dapat berkurang; suhu buang dapat naik. Jadi, kita tidak boleh memastikan daya atau COP hanya dari turunnya laju massa. Kita perlu keadaan baru dan karakteristik kompresor.",
        "formulaSources": [
          {
            "label": "UP 3 MS2103 Sem 1 20252026.pdf",
            "url": "https://drive.google.com/file/d/1fmEH3wmJdl6_zxlJIJj_Yf2F9iPNKCiH/view",
            "pages": [
              1
            ],
            "note": "Subsoal e meminta dampak kebocoran. Foto lanjutan menjadi sumber subsoal e untuk paket 2024. Hubungan laju dan keadaan dijelaskan sebagai analisis bersyarat."
          },
          {
            "label": "Chapter 10 Moran.pdf",
            "url": "https://drive.google.com/file/d/1x1WpM61cp3jd5RbFSv5UckFWnU9qRnWk/view",
            "pages": [
              7,
              12
            ],
            "note": "Materi membahas pengaruh keadaan nyata dan kompresor; dampak kebocoran tidak dianggap memiliki satu angka tanpa data baru."
          }
        ]
      }
    ],
    "finalAnswer": "a. $\\boxed{\\dot W_c=7.53\\,\\mathrm{kW}}$. b. $\\boxed{\\eta_c\\approx84.04\\%}$. c. $\\boxed{\\dot Q_L=27.45\\,\\mathrm{kW}=7.806\\,\\mathrm{ton}}$. d. $\\boxed{COP_R\\approx3.645}$.\n\ne. Pada keadaan tetap, daya dan kapasitas turun sebanding dengan laju massa. Kebocoran nyata dapat mengubah keadaan dan membebani pendinginan kompresor; data yang ada belum menentukan COP baru.",
    "takeaway": "Gunakan kalor evaporator untuk COP refrigerator. Saat laju berubah, periksa apakah keadaan juga berubah.",
    "simulations": [
      {
        "id": "termo-2025-up3-q4-ph",
        "type": "thermo-state-plot",
        "title": "Keadaan refrigeran pada diagram p-h",
        "caption": "Koordinat memakai tabel materi Chapter 10, bukan data contoh baru. Garis putus kompresor hanya menghubungkan keadaan ujung; katup mempertahankan entalpi, sedangkan evaporator dan kondensor mempertahankan tekanan.",
        "playback": false,
        "params": [],
        "data": {
          "plot": "ph",
          "points": [
            242.54,
            2.1704,
            280.19,
            10,
            105.29,
            10,
            105.29,
            2.1704
          ],
          "stateLabels": "[\"1\", \"2\", \"3\", \"4\"]",
          "paths": "[{\"points\":[[242.54,2.1704],[280.19,10]],\"label\":\"1 \\u2192 2\",\"dashed\":true},{\"points\":[[280.19,10],[105.29,10]],\"label\":\"2 \\u2192 3\"},{\"points\":[[105.29,10],[105.29,2.1704]],\"label\":\"3 \\u2192 4\"},{\"points\":[[105.29,2.1704],[242.54,2.1704]],\"label\":\"4 \\u2192 1\"}]",
          "xLabel": "h\\;(\\mathrm{kJ/kg})",
          "yLabel": "p\\;(\\mathrm{bar})"
        }
      }
    ]
  }
];

export const advancedTranslations: Record<string, LessonTranslation> = {
  "termo-2024-up4-q1": {
    "title": "Dalton, AC condensate, and adiabatic flame temperature",
    "source": "UAS / UP4 2024 · Problem 1",
    "sourceNotes": [
      "The source folder labels this package 2024. The header prints 7 January 2024, but a handwritten note says 7 January 2025. The catalog uses package year 2024 and preserves both date cues."
    ],
    "known": "This problem checks three model choices: gas mixtures, moist-air cooling, and combustion without heat loss.",
    "assumptions": [
      "Dalton’s model applies when the mixture and its components behave as ideal gases.",
      "AC air cools at nearly constant pressure; water vapor can turn into liquid.",
      "Flame temperature uses a steady adiabatic reactor without work and with stated product composition."
    ],
    "statement": "a. Explain the Dalton model and how to use it for gas mixtures.\n\nb. Explain the thermal process that produces condensate in an air conditioner. The source describes condensation in the condensate drain line.\n\nc. Explain adiabatic flame temperature, how to calculate it for ideal combustion, and why it matters.",
    "given": [
      "No numerical data are supplied. Choose a system boundary for each part.",
      "Define $y_i=n_i/n$, partial pressure $p_i$, and dew-point temperature $T_{dp}$."
    ],
    "asked": "a. Mixture model. b. Condensate mechanism. c. Flame-temperature definition, balance, and limits.",
    "finalAnswer": "a. Dalton: $p_i=y_i p$ and $p=\\sum p_i$ for an ideal mixture.\n\nb. The coil cools air below its dew point, vapor condenses, and the liquid drains away.\n\nc. Find $T_{ad}$ from the reactant-product enthalpy balance with $\\dot Q=\\dot W=0$; state product composition and dissociation limits.",
    "takeaway": "Each part needs its own system boundary. Don't use one balance for three different processes.",
    "simulation": {
      "title": "System schematic and state points",
      "caption": "Cooling schematic: moist air enters → cold coil → drier air exits, while liquid water drains away. The adiabatic reactor boundary in part c transfers no heat to its surroundings."
    },
    "steps": [
      {
        "id": "s1",
        "title": "Use Dalton partial pressures",
        "content": "We treat each gas as if it filled the whole mixture volume at the same temperature. Its contribution is the **partial pressure**.\n\n$$p_i=y_i p,\\qquad p=\\sum_i p_i,\\qquad y_i=\\frac{n_i}{\\sum_j n_j}.$$\n\nFor ideal gases, $U=\\sum_i n_i\\bar u_i(T)$ and $H=\\sum_i n_i\\bar h_i(T)$. Evaluate each component’s entropy at $T$ and $p_i$ so we retain the effect of mixing.",
        "formulaSources": [
          {
            "label": "Chapter 12 Moran.pdf",
            "note": "The lecture gives the Dalton model and mixture-property sums."
          }
        ],
        "checkpoint": {
          "prompt": "Which volume does an ideal-gas component occupy?",
          "options": [
            {
              "id": "a",
              "label": "The whole mixture volume",
              "feedback": "Correct. Components share the same space and contribute partial pressures."
            },
            {
              "id": "b",
              "label": "Only its volume fraction as a separate compartment",
              "feedback": "Dalton’s model doesn't divide the vessel into separate physical spaces."
            }
          ]
        }
      },
      {
        "id": "s2",
        "title": "Follow the air to its dew point",
        "content": "The coil removes heat from moist air. Before the dew point, temperature falls while humidity ratio $\\omega$ stays nearly fixed. Condensation starts when vapor pressure satisfies $p_v=p_{sat}(T)$.\n\nIf the coil surface is colder than $T_{dp}$, some vapor turns into liquid. The outlet air then has a smaller $\\omega$. Liquid collects in the pan and flows through the drain. In normal operation, the coil forms condensate; the drain mainly carries it away.",
        "formulaSources": [
          {
            "label": "Chapter 12 Moran.pdf",
            "note": "Dew point and cooling with dehumidification follow the lecture. The drain explanation clarifies the process location in the prompt."
          }
        ]
      },
      {
        "id": "s3",
        "title": "Close the adiabatic reactor balance",
        "content": "**Adiabatic flame temperature** is the product temperature with no heat loss for the chosen reactant states and product model. For a steady reactor without work,\n$$\\sum_R n_i(\\bar h_{f,i}^{\\circ}+\\Delta\\bar h_i)=\\sum_P n_j(\\bar h_{f,j}^{\\circ}+\\Delta\\bar h_j(T_{ad})).$$\n\nFirst, balance atoms and set the air amount. Next, use formation enthalpies and temperature-dependent enthalpy changes. Finally, find $T_{ad}$ that closes the balance. Using only $mc_p\\Delta T$ would omit reaction energy.",
        "formulaSources": [
          {
            "label": "Chapter 13 Moran.pdf",
            "note": "Formation enthalpy and flame-temperature calculation follow the combustion lecture."
          }
        ],
        "rationale": {
          "whyThisMethod": "Reactants become different substances, so all species need consistent enthalpy reference states."
        }
      },
      {
        "id": "s4",
        "title": "State the use and limits of flame temperature",
        "content": "Flame temperature helps us assess cooling needs, material temperature limits, and emission trends. It is a model result, not a guaranteed measured flame temperature.\n\nHeat loss, excess air, incomplete combustion, and dissociation can lower the actual temperature. At high temperature, a product model containing only $\\mathrm{CO_2}$ and $\\mathrm{H_2O}$ can overpredict temperature because some molecules break apart.",
        "formulaSources": [
          {
            "label": "Chapter 13 Moran.pdf",
            "note": "The lecture discusses ideal versus actual temperature and combustion-condition effects."
          }
        ]
      }
    ],
    "exam": {
      "term": "UAS"
    },
    "tags": [
      "m11",
      "up4",
      "essay"
    ]
  },
  "termo-2024-up4-q2": {
    "title": "CO₂ and O₂ nozzle: three temperature evaluations",
    "source": "UAS / UP4 2024 · Problem 2",
    "sourceNotes": [
      "The source folder labels this package 2024. The header prints 7 January 2024, but a handwritten note says 7 January 2025. The catalog uses package year 2024 and preserves both date cues."
    ],
    "known": "A fixed-composition mixture expands isentropically through a nozzle. Its exit temperature must satisfy the mixture entropy balance.",
    "assumptions": [
      "An ideal mixture under Dalton’s model; mole fractions stay fixed through the nozzle.",
      "Steady isentropic flow. Heat capacities may vary with temperature.",
      "Velocity is unnecessary because the target temperature follows from the entropy relation."
    ],
    "statement": "A mixture has mole fractions $y_{CO_2}=0.8$ and $y_{O_2}=0.2$. It expands steadily and isentropically from $700\\,\\mathrm K$, $5\\,\\mathrm{atm}$ to $1\\,\\mathrm{atm}$. Find the exit temperature using no more than three temperature evaluations.",
    "given": [
      "Exam: $y_{CO_2}=0.8$, $y_{O_2}=0.2$, $T_1=700\\,\\mathrm K$, $p_1=5\\,\\mathrm{atm}$, $p_2=1\\,\\mathrm{atm}$.",
      "Ch 12 pp.12 to 13 contains an example with the same data and A23 values of $\\bar s_i^\\circ(T)$."
    ],
    "asked": "Exit temperature $T_2$ in K, with at most three evaluations.",
    "finalAnswer": " $\\boxed{T_2\\approx517.6\\,\\mathrm K}$, using trials at 510 K and 520 K followed by an interpolated evaluation.",
    "takeaway": "Use mole fractions with molar tables. Retain table precision until the final rounding.",
    "simulation": {
      "title": "System schematic and state points",
      "caption": "The control volume contains only a nozzle: inlet 1 at $700\\,\\mathrm K$, $5\\,\\mathrm{atm}$; outlet 2 at $1\\,\\mathrm{atm}$ and lower temperature. This system has no compressor or reaction."
    },
    "steps": [
      {
        "id": "s1",
        "title": "Write the mixture entropy change",
        "content": "We use one kmol of mixture. Fixed composition gives $p_{i2}/p_{i1}=p_2/p_1$. Isentropic expansion requires\n$$0=\\sum_i y_i[\\bar s_i^\\circ(T_2)-\\bar s_i^\\circ(T_1)]-\\bar R\\ln\\frac{p_2}{p_1}.$$\n\nDefine $F(T)=0.8\\bar s_{CO_2}^\\circ(T)+0.2\\bar s_{O_2}^\\circ(T)$. Then $F(T_2)=F(700)+\\bar R\\ln(1/5)$. We don't add another mole-fraction factor inside the pressure ratio because those fractions cancel.",
        "formulaSources": [
          {
            "label": "Chapter 12 Moran.pdf",
            "note": "The entropy-change relation and mixture-nozzle case match the source."
          }
        ],
        "rationale": {
          "whyThisMethod": "Mole fractions match molar entropy. Mixing mass fractions with molar tables would change the result."
        }
      },
      {
        "id": "s2",
        "title": "Take two trials from the source table",
        "content": "The lecture gives a target $F(T_2)$ of about $233.42\\,\\mathrm{kJ/(kmol\\,K)}$. Its two table evaluations are:\n\n| Evaluation | $T$ (K) | $\\bar s_{O_2}^\\circ$ | $\\bar s_{CO_2}^\\circ$ | $F(T)$ |\n|---|---:|---:|---:|---:|\n| 1 | 510 | 221.206 | 235.700 | 232.80 |\n| 2 | 520 | 221.812 | 236.575 | 233.62 |\n\nAll entropies use $\\mathrm{kJ/(kmol\\,K)}$. The target lies between these values, so the root lies between 510 and 520 K. The $F(T)$ column follows the rounding printed on the source page.",
        "formulaSources": [
          {
            "label": "Chapter 12 Moran.pdf",
            "note": "Both tabular trials and the interpolation result come directly from the lecture example."
          }
        ]
      },
      {
        "id": "s3",
        "title": "Make the third evaluation and check the temperature direction",
        "content": "Interpolate using the $F(T)$ values printed in the lecture:\n$$T_2\\approx510+\\frac{233.42-232.80}{233.62-232.80}(520-510)\\approx517.56\\,\\mathrm K.$$\n\nRounding gives $517.6\\,\\mathrm K$, matching the lecture result. At this temperature, the lecture lists $\\bar s_{O_2}^\\circ=221.667$ and $\\bar s_{CO_2}^\\circ=236.365\\,\\mathrm{kJ/(kmol\\,K)}$. The third evaluation gives\n$$F(517.6)=0.2(221.667)+0.8(236.365)=233.4254\\,\\mathrm{kJ/(kmol\\,K)}.$$\n\nThe residual against the printed target is only $0.0054\\,\\mathrm{kJ/(kmol\\,K)}$, consistent with the table precision. We have used three evaluations.\n\nCheck the direction: isentropic expansion lowers temperature, so the result must be below 700 K.",
        "formulaSources": [
          {
            "label": "Chapter 12 Moran.pdf",
            "note": "Page 13 prints F(510)=232.80, F(520)=233.62, the result 517.6 K, and component entropies at that temperature."
          }
        ],
        "checkpoint": {
          "prompt": "May we use $k=1.4$ for the whole mixture?",
          "options": [
            {
              "id": "a",
              "label": "Not without an added model; use component properties",
              "feedback": "Correct. A CO₂-rich mixture has different heat capacities from air."
            },
            {
              "id": "b",
              "label": "Yes, because every gas has $k=1.4$",
              "feedback": "The value 1.4 isn't a universal ideal-gas constant."
            }
          ]
        }
      }
    ],
    "exam": {
      "term": "UAS"
    },
    "tags": [
      "m11",
      "up4",
      "essay"
    ]
  },
  "termo-2024-up4-q3": {
    "title": "Dryer air cools until it condenses",
    "source": "UAS / UP4 2024 · Problem 3",
    "sourceNotes": [
      "The source folder labels this package 2024. The header prints 7 January 2024, but a handwritten note says 7 January 2025. The catalog uses package year 2024 and preserves both date cues.",
      "The chart mentioned on the next page is absent from the source file. The graph and numbers here reconstruct a 1 atm model, not readings from the original chart."
    ],
    "known": "Moist air leaves a dryer and loses heat along a pipe. Its temperature falls far enough that some vapor can become liquid.",
    "assumptions": [
      "Ideal moist air at nearly fixed pressure; no dry-air leakage from the pipe.",
      "Condensation leaves saturated outlet air at 24 °C. Local equilibrium describes the heat and phase changes.",
      "Kinetic- and potential-energy changes are small in the heat balance.",
      "The basic chart answer neglects liquid-stream enthalpy. A separate correction assumes all condensate exits at 24 °C."
    ],
    "statement": "Air leaves an atmospheric dryer at $40^\\circ\\mathrm C$ and 80% relative humidity. It flows through a pipe to the roof and exits to the atmosphere at $24^\\circ\\mathrm C$.\n\na. Plot the full process on a psychrometric chart. b. Find the dryer-exit humidity ratio. c. Find the vent humidity ratio. d. Decide whether condensation occurs and explain why. e. Find heat loss per kilogram of dry air from the chart.",
    "given": [
      "Exam: $T_1=40^\\circ\\mathrm C$, $\\phi_1=0.80$, $T_2=24^\\circ\\mathrm C$, atmospheric flow.",
      "Pressure assumed for recalculation: $p=101.325\\,\\mathrm{kPa}$.",
      "Supplemental water properties: $p_{sat}(40^\\circ\\mathrm C)=7.38494\\,\\mathrm{kPa}$ and $p_{sat}(24^\\circ\\mathrm C)=2.98580\\,\\mathrm{kPa}$."
    ],
    "asked": "Chart path, $\\omega_1$, $\\omega_2$, condensate formation, and heat per kg of dry air.",
    "finalAnswer": "a. Path: $(40^\\circ\\mathrm C,\\omega_1)$ → dew point 35.88 °C → saturation curve to 24 °C.\n\nb. $\\boxed{\\omega_1\\approx0.03851\\,\\mathrm{kg/kg_{da}}=3.851\\%}$. c. $\\boxed{\\omega_2\\approx0.01889\\,\\mathrm{kg/kg_{da}}=1.889\\%}$.\n\nd. Condensation occurs, about $0.01963\\,\\mathrm{kg/kg_{da}}$. e. Chart-approximation heat loss is $\\boxed{67.2\\,\\mathrm{kJ/kg_{da}}}$; if condensate also exits at 24 °C, the full balance gives about $65.2\\,\\mathrm{kJ/kg_{da}}$.",
    "takeaway": "Humidity-ratio units differ from relative humidity. The heat balance must also explain what happens to condensate.",
    "simulation": {
      "title": "System schematic and state points",
      "caption": "Air cools from state 1 at 40 °C and 80% RH. The path moves left at fixed humidity ratio to the dew point, then follows saturation to 24 °C. The added plot is model-based, not the original exam chart."
    },
    "steps": [
      {
        "id": "s1",
        "title": "Calculate inlet vapor content",
        "content": "Inlet vapor partial pressure is\n$$p_{v1}=\\phi_1p_{sat}(40)=0.8(7.38494)=5.90795\\,\\mathrm{kPa}.$$\n\nDalton’s relation gives\n$$\\omega_1=0.622\\frac{p_{v1}}{p-p_{v1}}=0.038512\\,\\frac{\\mathrm{kg\\,vapor}}{\\mathrm{kg\\,dry\\,air}}.$$\n\nThat ratio is $38.51\\,\\mathrm{g/kg}$, or 3.851% on a dry-air mass basis. It isn't the 80% relative humidity.",
        "formulaSources": [
          {
            "label": "Chapter 12 Moran.pdf",
            "note": "Humidity ratio and relative humidity follow equations 12.43 and 12.44."
          },
          {
            "label": "CoolProp: water properties",
            "note": "Supplemental saturation pressure and liquid-water enthalpy for recalculation, not readings from the missing exam chart."
          }
        ],
        "hint": "Find vapor pressure before humidity ratio."
      },
      {
        "id": "s2",
        "title": "Locate the dew point and plot the path",
        "content": "Before condensation, $\\omega$ and $p_v$ stay fixed. The dew point satisfies\n$$p_{sat}(T_{dp})=5.90795\\,\\mathrm{kPa},\\qquad T_{dp}\\approx35.88^\\circ\\mathrm C.$$\n\nPlot state 1 $(40,0.03851)$, dew point $(35.88,0.03851)$, and state 2 on saturation at 24 °C. Use horizontal dry-bulb temperature and vertical $\\omega$. Since 24 °C is below 35.88 °C, condensation occurs in this model.",
        "formulaSources": [
          {
            "label": "Chapter 12 Moran.pdf",
            "note": "Cooling to saturation followed by dehumidification follows the lecture."
          },
          {
            "label": "CoolProp: water properties",
            "note": "Supplemental saturation pressure and liquid-water enthalpy for recalculation, not readings from the missing exam chart."
          }
        ],
        "checkpoint": {
          "prompt": "What stays fixed before the dew point?",
          "options": [
            {
              "id": "a",
              "label": "Humidity ratio $\\omega$",
              "feedback": "Correct. No vapor has condensed yet."
            },
            {
              "id": "b",
              "label": "Relative humidity $\\phi$",
              "feedback": "Relative humidity rises as saturation pressure falls."
            }
          ]
        }
      },
      {
        "id": "s3",
        "title": "Find saturated outlet air and condensate",
        "content": "At state 2, $p_{v2}=p_{sat}(24)=2.98580\\,\\mathrm{kPa}$. Thus\n$$\\omega_2=0.622\\frac{2.98580}{101.325-2.98580}=0.018885\\,\\mathrm{kg/kg_{da}}.$$\n\nThe result is $18.89\\,\\mathrm{g/kg_{da}}$, or 1.889% on a dry-air basis. Condensate per kg of dry air is\n$$\\omega_1-\\omega_2=0.019627\\,\\mathrm{kg/kg_{da}}.$$",
        "formulaSources": [
          {
            "label": "Chapter 12 Moran.pdf",
            "note": "Humidity ratio and water-mass balance follow the lecture."
          },
          {
            "label": "CoolProp: water properties",
            "note": "Supplemental saturation pressure and liquid-water enthalpy for recalculation, not readings from the missing exam chart."
          }
        ]
      },
      {
        "id": "s4",
        "title": "Read the moist-air enthalpy change",
        "content": "To estimate readings from the missing chart, use the near-room-temperature form\n$$h\\simeq1.006T+\\omega(2501+1.86T)\\quad[\\mathrm{kJ/kg_{da}}],$$\n\nwith $T$ in°C. These coefficients approximate properties; they aren't exam data. We obtain $h_1\\approx139.42$ and $h_2\\approx72.22\\,\\mathrm{kJ/kg_{da}}$.\n\nIf liquid enthalpy is neglected, the chart heat loss is $q_{out}\\approx h_1-h_2=67.21\\,\\mathrm{kJ/kg_{da}}$.",
        "formulaSources": [
          {
            "label": "Chapter 12 Moran.pdf",
            "note": "The relation h=ha+ωhv and chart enthalpy reading follow the lecture; the room-temperature coefficients are an explicit approximation."
          }
        ]
      },
      {
        "id": "s5",
        "title": "State the liquid-water enthalpy correction",
        "content": "The full balance includes energy carried by condensate:\n$$q_{in}=h_2-h_1+(\\omega_1-\\omega_2)\\bar h_l.$$\n\nIf all condensate exits at 24 °C, $\\bar h_l\\approx100.65\\,\\mathrm{kJ/kg}$ and $q_{out}\\approx65.23\\,\\mathrm{kJ/kg_{da}}$.\n\nThe prompt doesn't separately specify the liquid-stream temperature. State the assumption you use. A chart answer near 67.2 and a corrected answer near 65.2 aren't interchangeable without explaining condensate energy.",
        "formulaSources": [
          {
            "label": "Chapter 12 Moran.pdf",
            "note": "The lecture dehumidifier balance includes condensate enthalpy; this corrects the moist-air enthalpy-difference approximation."
          },
          {
            "label": "CoolProp: water properties",
            "note": "Supplemental saturation pressure and liquid-water enthalpy for recalculation, not readings from the missing exam chart."
          }
        ]
      }
    ],
    "exam": {
      "term": "UAS"
    },
    "tags": [
      "m11",
      "up4",
      "essay"
    ],
    "simulations": [
      {
        "id": "termo-2024-up4-q3-psych",
        "title": "Cooling to the dew point and condensation",
        "caption": "Supplemental chart at 1 atm. The model keeps humidity ratio fixed until the dew point, then follows saturation to 24°C. The original chart mentioned in the exam is absent from the supplied file."
      }
    ]
  },
  "termo-2024-up4-q4": {
    "title": "Gaseous octane combustion and fuel flow",
    "source": "UAS / UP4 2024 · Problem 4",
    "sourceNotes": [
      "The source folder labels this package 2024. The header prints 7 January 2024, but a handwritten note says 7 January 2025. The catalog uses package year 2024 and preserves both date cues.",
      "The source photo says 25 °C. The OCR reading 35 °C isn't used. Formation data come from Ch 13 p 16; sensible enthalpy changes use NISTShomate."
    ],
    "known": "Gaseous octane burns completely with stoichiometric air. Hot products leave with part of the released reaction energy.",
    "assumptions": [
      "Complete combustion; nitrogen is inert; product water remains vapor at 1200 K.",
      "A steady combustor without shaft work; kinetic and potential energy are neglected.",
      "Use gaseous octane as stated, not liquid-octane formation enthalpy."
    ],
    "statement": "Gaseous octane $\\mathrm{C_8H_{18}}$ at 25 °C and 1 atm burns steadily with stoichiometric air at the same state. Products $\\mathrm{CO_2}$, $\\mathrm{H_2O}$, and $\\mathrm{N_2}$ leave at 1200 K. Heat loss is 2500 kW. Find the fuel mass flow.",
    "given": [
      "Exam: gaseous octane, $T_R=298.15\\,\\mathrm K$, $T_P=1200\\,\\mathrm K$, $p=1\\,\\mathrm{atm}$, $\\dot Q_{out}=2500\\,\\mathrm{kW}$.",
      "Ch 13 p.16: $M_F=114.22\\,\\mathrm{kg/kmol}$; $\\bar h_f^\\circ$ for gaseous octane $=-208450$, CO₂ $=-393520$, H₂O(g)$=-241820\\,\\mathrm{kJ/kmol}$.",
      "Dry-air model: each $1\\,\\mathrm{kmol}\\,O_2$ comes with $3.76\\,\\mathrm{kmol}\\,N_2$."
    ],
    "asked": "Octane mass flow $\\dot m_F$ inkg/s.",
    "finalAnswer": " $\\boxed{\\dot m_F\\approx0.0913\\,\\mathrm{kg/s}}$ for gaseous octane, stoichiometric air, and products at 1200 K.",
    "takeaway": "Fuel phase and product temperature both determine the available heat.",
    "simulation": {
      "title": "System schematic and state points",
      "caption": "The boundary encloses the combustor. Octane and air enter at 25 °C, products leave at 1200 K, and the 2500 kW heat arrow points outward."
    },
    "steps": [
      {
        "id": "s1",
        "title": "Balance one kmol of octane",
        "content": "We balance carbon and hydrogen first, then oxygen:\n$$\\mathrm{C_8H_{18}}+12.5(\\mathrm{O_2}+3.76\\mathrm{N_2})\\to8\\mathrm{CO_2}+9\\mathrm{H_2O}+47\\mathrm{N_2}.$$\n\nEight carbon atoms form 8 CO₂; eighteen hydrogen atoms form 9 H₂O. The products require 25 oxygen atoms, so air supplies 12.5 kmolO₂.",
        "formulaSources": [
          {
            "label": "Chapter 13 Moran.pdf",
            "note": "Octane stoichiometry and the air model follow the lecture."
          }
        ]
      },
      {
        "id": "s2",
        "title": "Separate reaction energy and product heating",
        "content": "For each species, $\\bar h=\\bar h_f^\\circ+\\Delta\\bar h$. Reactants enter at the reference temperature, so $\\bar H_R=-208450\\,\\mathrm{kJ/kmol_F}$.\n\nSupplemental NIST sensible enthalpies at 1200 K are:\n\n| Product | $\\Delta\\bar h$ (kJ/kmol) |\n|---|---:|\n| CO₂ |44474.41|\n| H₂O(g) |34505.91|\n| N₂ |28108.14|\n\nFormation enthalpies still use the course table. NIST supplies only the temperature-related enthalpy changes.",
        "formulaSources": [
          {
            "label": "Chapter 13 Moran.pdf",
            "note": "Enthalpy decomposition and gas formation values follow equation 13.9 and the lecture’s A25 table."
          },
          {
            "label": "NIST Chemistry WebBook: CO2",
            "note": "Gas Phase Heat Capacity (Shomate Equation): supplemental sensible-enthalpy changes. Formation enthalpies still use the course table."
          },
          {
            "label": "NIST Chemistry WebBook: H2 O(g)",
            "note": "Gas Phase Heat Capacity (Shomate Equation): supplemental sensible-enthalpy changes. Formation enthalpies still use the course table."
          },
          {
            "label": "NIST Chemistry WebBook: N2",
            "note": "Gas Phase Heat Capacity (Shomate Equation): supplemental sensible-enthalpy changes. Formation enthalpies still use the course table."
          }
        ],
        "checkpoint": {
          "prompt": "Which octane formation value should we choose?",
          "options": [
            {
              "id": "a",
              "label": "Gaseous octane, as stated",
              "feedback": "Correct. Phase is part of thermochemical data."
            },
            {
              "id": "b",
              "label": "Liquid octane because fuels are usually liquid",
              "feedback": "Changing phase also changes reactant enthalpy."
            }
          ]
        }
      },
      {
        "id": "s3",
        "title": "Calculate heat loss per kmol",
        "content": "Sum the products on a one-kmol-of-fuel basis.\n\n$$\\bar H_P=8(-393520+44474.41)+9(-241820+34505.91)+47(28108.14)$$\n$$\\bar H_P\\approx-3337109\\,\\mathrm{kJ/kmol_F}.$$\n\nThe steady balance without work gives $\\bar q_{in}=\\bar H_P-\\bar H_R$. With outward heat positive,\n\n$$\\bar q_{out}=\\bar H_R-\\bar H_P\\approx3128659\\,\\mathrm{kJ/kmol_F}.$$",
        "formulaSources": [
          {
            "label": "Chapter 13 Moran.pdf",
            "note": "The steady reaction balance follows the lecture; the final numbers are worked-solution calculations."
          },
          {
            "label": "NIST Chemistry WebBook: CO2",
            "note": "Gas Phase Heat Capacity (Shomate Equation): supplemental sensible-enthalpy changes. Formation enthalpies still use the course table."
          },
          {
            "label": "NIST Chemistry WebBook: H2 O(g)",
            "note": "Gas Phase Heat Capacity (Shomate Equation): supplemental sensible-enthalpy changes. Formation enthalpies still use the course table."
          },
          {
            "label": "NIST Chemistry WebBook: N2",
            "note": "Gas Phase Heat Capacity (Shomate Equation): supplemental sensible-enthalpy changes. Formation enthalpies still use the course table."
          }
        ]
      },
      {
        "id": "s4",
        "title": "Convert heat rate to fuel flow",
        "content": "We now know heat released per kmol. Fuel molar flow is\n$$\\dot n_F=\\frac{2500\\,\\mathrm{kJ/s}}{3128659\\,\\mathrm{kJ/kmol}}=7.9906\\times10^{-4}\\,\\mathrm{kmol/s}.$$\n\nTherefore,\n$$\\dot m_F=\\dot n_FM_F\\approx0.09127\\,\\mathrm{kg/s}.$$\n\nThe units reduce tokg/s. Don't divide 2500 kW directly by fuel formation enthalpy; reaction products and their sensible energy both belong in the balance.",
        "formulaSources": [
          {
            "label": "Chapter 13 Moran.pdf",
            "note": "Molar mass comes from the table; flow conversion and heat balance follow the one-kmol basis."
          }
        ]
      }
    ],
    "exam": {
      "term": "UAS"
    },
    "tags": [
      "m12",
      "up4",
      "essay"
    ]
  },
  "termo-2024-up3-q1": {
    "title": "Compare Otto and Diesel at the same compression ratio",
    "source": "UP3 2024 · Problem 1",
    "sourceNotes": [],
    "known": "Two engine models use air in a cylinder. We compare how they add heat at the same compression ratio.",
    "assumptions": [
      "Ideal air in a closed system; a heat-addition process replaces combustion.",
      "Compression and expansion are isentropic; constant heat capacities support the algebraic proof.",
      "Both models reject heat at constant volume. The result doesn't directly compare real engines with different compression ratios."
    ],
    "statement": "a. Explain the main difference between heat addition in the Otto and Diesel cycles.\n\nb. Compare their efficiencies at the same compression ratio using a $p-v$ diagram. State which is more efficient and why.",
    "given": [
      "Source data: both cycles have the same compression ratio $r=V_1/V_2$; no numerical value is supplied.",
      "For a closed-form comparison, use the same air, initial state, and constant $k=c_p/c_v>1$. These assumptions define the comparison model.",
      "Define the Diesel cutoff ratio $r_c=V_3/V_2>1$."
    ],
    "asked": "a. Heat-addition processes. b. The $p-v$ paths, efficiency ordering, and comparison assumptions.",
    "finalAnswer": "a. Otto adds heat at fixed volume. Diesel adds heat at fixed pressure.\n\nb. At the same $r$ with constant-$k$ air, $\\boxed{\\eta_O>\\eta_D}$ for $r_c>1$. Show a vertical $2\\to3$ line for Otto and a horizontal one for Diesel.",
    "takeaway": "State the comparison assumptions before deciding which engine is more efficient.",
    "simulation": {
      "title": "System schematic and state points",
      "caption": "Compare the four processes. Otto adds heat along a constant-volume line; Diesel along a constant-pressure line. The curves show process order without treating sample values as exam data."
    },
    "steps": [
      {
        "id": "s1",
        "title": "Mark the heat-addition process",
        "content": "In both cycles, $1\\to2$ compresses air isentropically. The difference appears during $2\\to3$: Otto holds volume fixed, while Diesel holds pressure fixed.\n\nOn a $p-v$ diagram, the Otto line rises vertically. The Diesel line moves horizontally to the right. Then $3\\to4$ is isentropic expansion and $4\\to1$ rejects heat at fixed volume.",
        "formulaSources": [
          {
            "label": "Chapter 9 Moran.pptx",
            "note": "These slides state the Otto and Diesel processes; the diagram follows the source models."
          }
        ],
        "hint": "Look for the quantity held fixed during $2\\to3$.",
        "checkpoint": {
          "prompt": "What happens to cylinder volume during Diesel heat addition?",
          "options": [
            {
              "id": "a",
              "label": "It increases at constant pressure",
              "feedback": "Correct. Expansion occurs while heat enters."
            },
            {
              "id": "b",
              "label": "It stays fixed while pressure rises",
              "feedback": "That process belongs to the Otto model."
            }
          ]
        }
      },
      {
        "id": "s2",
        "title": "Derive both cycle efficiencies",
        "content": "Start with the cycle balance, $w_{net}=q_{in}-q_{out}$. Hence $\\eta=1-q_{out}/q_{in}$.\n\nFor constant heat capacities, the isentropic relations give\n$$\\eta_O=1-\\frac{1}{r^{k-1}},\\qquad\\eta_D=1-\\frac{1}{r^{k-1}}\\frac{r_c^k-1}{k(r_c-1)}.$$\n\nWe use $q_{in}=c_v(T_3-T_2)$ for Otto and $q_{in}=c_p(T_3-T_2)$ for Diesel.",
        "formulaSources": [
          {
            "label": "Chapter 9 Moran.pptx",
            "note": "Cycle heat and efficiency follow the slide models; this step rearranges the cycle balance."
          }
        ],
        "rationale": {
          "whyThisMethod": "Fixed-volume heating uses an internal-energy change. Fixed-pressure heating uses an enthalpy change."
        }
      },
      {
        "id": "s3",
        "title": "Prove the ordering and check the limit",
        "content": "For $r_c>1$ and $k>1$, the convex function $r_c^k$ satisfies $r_c^k>1+k(r_c-1)$. The extra factor in $\\eta_D$ therefore exceeds one.\n\nThus $\\eta_O>\\eta_D$ under these assumptions. As $r_c\\to1$, the factor approaches one and the formulas meet. Watch the distinction: the enclosed $p-v$ area gives net work, but efficiency also divides that work by heat input.",
        "formulaSources": [
          {
            "label": "Chapter 9 Moran.pptx",
            "note": "The source states the same-r efficiency ordering; the inequality and limit are additional derivations."
          }
        ]
      }
    ],
    "exam": {
      "term": "UP3"
    },
    "tags": [
      "m08",
      "up3",
      "essay"
    ],
    "simulations": [
      {
        "id": "termo-2024-up3-q1-pv",
        "title": "Otto and Diesel at the same compression ratio",
        "caption": "Dimensionless illustration: r = 8, k = 1.4, cutoff ratio = 2, and equal heat input. These example values clarify path shapes; they are not exam data. Solid: Otto; dashed: Diesel."
      }
    ]
  },
  "termo-2024-up3-q2": {
    "title": "Rankine cycle with 470 °C reheat",
    "source": "UP3 2024 · Problem 2",
    "sourceNotes": [
      "The calculation uses supplemental IAPWS-IF97 properties and an incompressible pump model. Interpolating course tables can produce small rounding differences."
    ],
    "known": "Water passes through two turbines with a reheater between them. Both turbines and the pump follow an isentropic model.",
    "assumptions": [
      "Steady flow; negligible kinetic- and potential-energy changes.",
      "Turbines and pump are adiabatic and reversible; heat transfer occurs at fixed pressure.",
      "The condenser releases saturated liquid. The pump uses an incompressible-liquid approximation.",
      "Pressure losses in pipes and heat exchangers are neglected."
    ],
    "statement": "Steam enters the high-pressure turbine at $10\\,\\mathrm{MPa}$ and $480^\\circ\\mathrm C$. Condenser pressure is $6\\,\\mathrm{kPa}$. Steam expands to $0.7\\,\\mathrm{MPa}$, then reheats to $470^\\circ\\mathrm C$.\n\na. Draw the component flow and $T-s$ diagrams. b. Find heat input per kilogram. c. Find thermal efficiency. d. Explain one main and two further reheat benefits.",
    "given": [
      "From the exam: $p_1=10\\,\\mathrm{MPa}$, $T_1=480^\\circ\\mathrm C$, $p_2=p_3=0.7\\,\\mathrm{MPa}$, $p_4=p_5=6\\,\\mathrm{kPa}$.",
      "From the exam: $T_3=470^\\circ\\mathrm C$. Analysis basis: $1\\,\\mathrm{kg}$ of steam.",
      "Supplemental properties: IAPWS-IF97, listed in the steps that use them. The exam sheet doesn't include a full steam table."
    ],
    "asked": "Component and $T-s$ diagrams, heat input, efficiency, and reheat benefits.",
    "finalAnswer": "a. Use the state sequence $1\\to2\\to3\\to4\\to5\\to6\\to1$ described above.\n\nb. $\\boxed{q_{in}\\approx3893.55\\,\\mathrm{kJ/kg}}$.\n\nc. $\\boxed{\\eta\\approx41.80\\%}$. d. Reheat reduces exhaust moisture, increases specific work, and can improve efficiency at a suitable reheat pressure.",
    "takeaway": "Don't count only boiler heat. The reheater adds heat along a separate path.",
    "simulation": {
      "title": "System schematic and state points",
      "caption": "Device order: boiler → high-pressure turbine → reheater → low-pressure turbine → condenser → pump. States 1 to 6 follow the solution definitions. Property-diagram lines describe thermodynamic processes, not spatial pipe paths."
    },
    "steps": [
      {
        "id": "s1",
        "title": "Number six states and draw the cycle",
        "content": "We add two state points for reheat. The order is: 1 high-pressure turbine inlet, 2 its outlet, 3 reheater outlet, 4 low-pressure turbine outlet, 5 condenser outlet, and 6 pump outlet.\n\nOn the $T-s$ diagram, $1\\to2$ and $3\\to4$ drop vertically because entropy stays fixed. Path $2\\to3$ heats at $0.7\\,\\mathrm{MPa}$. Path $4\\to5$ rejects heat at $6\\,\\mathrm{kPa}$; $5\\to6$ raises pressure; $6\\to1$ adds heat at $10\\,\\mathrm{MPa}$.",
        "formulaSources": [
          {
            "label": "UP3 (1)_Termo_2024.jpg",
            "note": "Problem data and reheat arrangement follow the exam; this step defines the six-state numbering."
          },
          {
            "label": "Copy of Chapter Applic Termo 1 (1).pdf",
            "note": "The basic Rankine model is extended with a second turbine and reheater; this isn't a copied reheat diagram."
          }
        ],
        "hint": "Give each device one inlet and one outlet."
      },
      {
        "id": "s2",
        "title": "Find the high-pressure turbine states",
        "content": "At state 1, $p_1=10\\,\\mathrm{MPa}$ and $T_1=480^\\circ\\mathrm C$. Supplemental IAPWS-IF97 properties give\n$$h_1=3322.89\\,\\mathrm{kJ/kg},\\qquad s_1=6.53096\\,\\mathrm{kJ/(kg\\,K)}.$$\n\nThe high-pressure turbine is isentropic, so $s_2=s_1$. With $p_2=0.7\\,\\mathrm{MPa}$, we obtain $h_2=2685.62\\,\\mathrm{kJ/kg}$. Pressure alone doesn't fix state 2; we still need a second independent property.",
        "formulaSources": [
          {
            "label": "Copy of Chapter Applic Termo 1 (1).pdf",
            "note": "Isentropic expansion and enthalpy differences follow the source model."
          },
          {
            "label": "CoolProp: IAPWS-IF97 steam/water",
            "note": "Supplemental water/steam properties use IAPWS-IF97. Balances and problem data follow the course sources."
          }
        ],
        "checkpoint": {
          "prompt": "Which property stays fixed across an ideal turbine?",
          "options": [
            {
              "id": "a",
              "label": "Specific entropy",
              "feedback": "Correct. The turbine produces work as enthalpy falls at fixed entropy."
            },
            {
              "id": "b",
              "label": "Specific enthalpy",
              "feedback": "Constant enthalpy fits an adiabatic valve, not a work-producing turbine."
            }
          ]
        }
      },
      {
        "id": "s3",
        "title": "Find the liquid state and pump work",
        "content": "The condenser releases saturated liquid at $6\\,\\mathrm{kPa}$. Supplemental values are $h_5=151.494\\,\\mathrm{kJ/kg}$ and $v_5=0.00100645\\,\\mathrm{m^3/kg}$.\n\nFor nearly incompressible liquid,\n$$w_p\\simeq v_5(p_6-p_5)=0.00100645(10000-6)=10.0584\\,\\mathrm{kJ/kg}.$$\n\nThus $h_6=h_5+w_p=161.552\\,\\mathrm{kJ/kg}$. Check the units: $\\mathrm{kPa\\,m^3/kg}=\\mathrm{kJ/kg}$.\n\nFull isentropic IAPWS-IF97 liquid properties give $h_6=161.51807\\,\\mathrm{kJ/kg}$ and $w_p=10.02408\\,\\mathrm{kJ/kg}$. The next steps and graph use these values. The earlier approximation differs by only 0.03436 kJ/kg.",
        "formulaSources": [
          {
            "label": "Copy of Chapter Applic Termo 1 (1).pdf",
            "note": "The pump balance uses the incompressible-liquid approximation; the source expresses pump work as an enthalpy rise."
          },
          {
            "label": "CoolProp: IAPWS-IF97 steam/water",
            "note": "Supplemental water/steam properties use IAPWS-IF97. Balances and problem data follow the course sources."
          }
        ],
        "rationale": {
          "whyThisMethod": "The pump handles liquid, so its pressure rise needs much less work than the steam turbine produces."
        }
      },
      {
        "id": "s4",
        "title": "Add both heat inputs",
        "content": "The reheater sets state 3 at $0.7\\,\\mathrm{MPa}$ and $470^\\circ\\mathrm C$. The supplemental property is $h_3=3417.79\\,\\mathrm{kJ/kg}$.\n\nFor a steady device without shaft work or kinetic-energy change, the energy balance gives $q=h_{out}-h_{in}$. Therefore,\n$$q_{in}=(h_1-h_6)+(h_3-h_2)=3893.55\\,\\mathrm{kJ/kg}.$$\n\nThis value is heat per kilogram, not a heat-transfer rate in kW. We need mass flow to calculate that rate.",
        "formulaSources": [
          {
            "label": "UP3 (1)_Termo_2024.jpg",
            "note": "The source says rate but specifies kJ/kg; the solution retains the per-kilogram basis."
          },
          {
            "label": "Copy of Chapter Applic Termo 1 (1).pdf",
            "note": "The two enthalpy rises extend the source boiler balance."
          },
          {
            "label": "CoolProp: IAPWS-IF97 steam/water",
            "note": "Supplemental water/steam properties use IAPWS-IF97. Balances and problem data follow the course sources."
          }
        ]
      },
      {
        "id": "s5",
        "title": "Calculate net work and efficiency",
        "content": "The low-pressure turbine follows $s_4=s_3=7.84670\\,\\mathrm{kJ/(kg\\,K)}$. At $p_4=6\\,\\mathrm{kPa}$, we obtain $h_4=2417.43\\,\\mathrm{kJ/kg}$ and vapor quality $x_4\\approx0.9382$.\n\n$$w_t=(h_1-h_2)+(h_3-h_4)=1637.64\\,\\mathrm{kJ/kg}.$$\n$$w_{net}=w_t-w_p=1627.62\\,\\mathrm{kJ/kg},\\qquad\\eta=\\frac{w_{net}}{q_{in}}=0.4180.$$\n\nCheck the balance: $q_{out}=h_4-h_5=2265.93\\,\\mathrm{kJ/kg}$, so $q_{in}-q_{out}=w_{net}$.",
        "formulaSources": [
          {
            "label": "Copy of Chapter Applic Termo 1 (1).pdf",
            "note": "Efficiency is net work divided by heat input; both turbines contribute."
          },
          {
            "label": "CoolProp: IAPWS-IF97 steam/water",
            "note": "Supplemental water/steam properties use IAPWS-IF97. Balances and problem data follow the course sources."
          }
        ]
      },
      {
        "id": "s6",
        "title": "Assess reheat without overclaiming",
        "content": "The main benefit of reheat is lower moisture at the low-pressure turbine outlet. Drier steam helps limit blade erosion.\n\nTwo other benefits are greater specific turbine work and a possible efficiency gain when reheat pressure is chosen well. Efficiency doesn't automatically improve at every reheat pressure. Reheat adds both heat and work, so we must compare both.",
        "formulaSources": [
          {
            "label": "UP3 (1)_Termo_2024.jpg",
            "note": "The subpart asks for reheat benefits; the explanation follows turbine-state changes and efficiency, not an official answer key."
          },
          {
            "label": "Copy of Chapter Applic Termo 1 (1).pdf",
            "note": "Basis: turbine work, two-phase states, and Rankine efficiency."
          }
        ]
      }
    ],
    "exam": {
      "term": "UP3"
    },
    "tags": [
      "m07",
      "up3",
      "essay"
    ],
    "simulations": [
      {
        "id": "termo-2024-up3-q2-ts",
        "title": "Six states of the reheat Rankine cycle",
        "caption": "Curves use IAPWS-IF97 at the stated pressures and temperatures. Both expansions and the pump are isentropic; all three heat-transfer paths have fixed pressure. Fullscreen helps distinguish the nearby states 5 and 6."
      }
    ]
  },
  "termo-2024-up3-q3": {
    "title": "Turbojet: pressure recovery and nozzle speed",
    "source": "UP3 2024 · Problem 3",
    "sourceNotes": [
      "Numerical values use supplemental CoolProp ideal-gas properties. Heat capacities aren't frozen at room temperature; course tables may give small differences."
    ],
    "known": "The aircraft moves through cold air. A diffuser slows the flow before the compressor, and a nozzle accelerates gas after the turbine.",
    "assumptions": [
      "Steady flow; ideal air with temperature-dependent heat capacities. Heat addition replaces combustion.",
      "The turbine supplies only compressor work, $w_t=w_c$; accessory power and added fuel mass are neglected.",
      "Speeds are small at states 1 to 4; retain kinetic energy at inlet a and outlet 5.",
      "The nozzle expands to ambient pressure, $p_5=p_a$. Heat leakage and combustor pressure loss are neglected."
    ],
    "statement": "The aircraft flies at $5\\,\\mathrm{km}$ altitude, about $50\\,\\mathrm{kPa}$ and $-20^\\circ\\mathrm C$, at $280\\,\\mathrm{m/s}$. Compressor pressure ratio is 14, and maximum cycle temperature is $1450\\,\\mathrm K$. The turbine, diffuser, and nozzle are isentropic; compressor isentropic efficiency is 85%.\n\na. Draw the component sequence, including diffuser and nozzle. b. Draw the $T-s$ processes. c. Find maximum pressure. d. Find heat input per kilogram of air. e. Estimate nozzle exit speed.",
    "given": [
      "Exam: $T_a=253.15\\,\\mathrm K$, $p_a=50\\,\\mathrm{kPa}$, $V_a=280\\,\\mathrm{m/s}$.",
      "Exam: $p_2/p_1=14$, $T_3=1450\\,\\mathrm K$, $\\eta_c=0.85$.",
      "Supplemental properties: ideal air with $c_p(T)$ and $R=0.287049\\,\\mathrm{kJ/(kg\\,K)}$."
    ],
    "asked": "a-b. Two labeled diagrams. c. $p_{max}$. d. $q_{in}$. e. $V_5$.",
    "finalAnswer": "a-b. The component sequence and $T-s$ directions follow $a\\to1\\to2\\to3\\to4\\to5$.\n\nc. $\\boxed{p_{max}\\approx1156\\,\\mathrm{kPa}}$.\n\nd. $\\boxed{q_{in}\\approx895.9\\,\\mathrm{kJ/kg}}$.\n\ne. $\\boxed{V_5\\approx1022\\,\\mathrm{m/s}}$ using ideal air with $c_p(T)$ and nozzle expansion to $50\\,\\mathrm{kPa}$.",
    "takeaway": "The diffuser changes maximum pressure. The nozzle requires kinetic energy even when the core devices don't.",
    "simulation": {
      "title": "System schematic and state points",
      "caption": "The turbojet has an open flow path: air a → diffuser 1 → compressor 2 → heater/combustor 3 → turbine 4 → nozzle 5. The turbine drives the compressor; its work arrow isn't net shaft output."
    },
    "steps": [
      {
        "id": "s1",
        "title": "Set the flow path and diagram directions",
        "content": "Use $a\\to1\\to2\\to3\\to4\\to5$ as labeled. On $T-s$, diffuser path $a\\to1$ rises vertically. Actual compression $1\\to2$ rises to the right, while reference state $2s$ lies directly above 1.\n\nHeating $2\\to3$ moves right at fixed pressure. Turbine path $3\\to4$ and nozzle path $4\\to5$ fall at fixed entropy. The nozzle converts enthalpy into kinetic energy, not shaft work.",
        "formulaSources": [
          {
            "label": "Chapter 9 Moran.pptx",
            "note": "The slides state the turbojet sequence and turbine-compressor work relation."
          }
        ]
      },
      {
        "id": "s2",
        "title": "Recover pressure in the diffuser",
        "content": "The adiabatic diffuser balance gives\n$$h_1-h_a=\\frac{V_a^2-V_1^2}{2000}\\simeq\\frac{280^2}{2000}=39.20\\,\\mathrm{kJ/kg}.$$\n\nUsing $c_p(T)$ gives $T_1\\approx292.21\\,\\mathrm K$. The condition $s_1=s_a$ gives\n$$\\ln\\frac{p_1}{p_a}=\\frac{s^\\circ(T_1)-s^\\circ(T_a)}{R},\\qquad p_1\\approx82.574\\,\\mathrm{kPa}.$$\n\nThe factor 2000 converts $V^2/2$ from J/kg to kJ/kg.",
        "formulaSources": [
          {
            "label": "Chapter 9 Moran.pptx",
            "note": "The diffuser balance and isentropic relation follow the source turbojet example."
          },
          {
            "label": "CoolProp: ideal-gas properties",
            "note": "Supplemental ideal-gas properties with temperature-dependent heat capacities; only h, u, and s differences are used. The values supplement the lecturer’s tables and aren't an official answer key."
          }
        ],
        "rationale": {
          "whyThisMethod": "Air pressure rises before the compressor, so the ratio 14 multiplies the diffuser-exit pressure."
        },
        "checkpoint": {
          "prompt": "Which compressor-inlet pressure should we use?",
          "options": [
            {
              "id": "a",
              "label": "$p_1$ after the diffuser",
              "feedback": "Correct. The diffuser has already raised static pressure."
            },
            {
              "id": "b",
              "label": "$p_a$ directly from ambient air",
              "feedback": "That choice drops pressure recovery from the aircraft’s incoming kinetic energy."
            }
          ]
        }
      },
      {
        "id": "s3",
        "title": "Calculate the compressor and maximum pressure",
        "content": "Maximum pressure occurs after compression and through the heater:\n$$p_{max}=p_2=p_3=14p_1\\approx1156.03\\,\\mathrm{kPa}.$$\n\nFind $T_{2s}$ from $s_{2s}=s_1$ at this pressure. The result is $T_{2s}\\approx613.73\\,\\mathrm K$. Compressor efficiency links ideal and actual work:\n$$w_c=h_2-h_1=\\frac{h_{2s}-h_1}{0.85}\\approx387.27\\,\\mathrm{kJ/kg}.$$\n\nThus $T_2\\approx668.50\\,\\mathrm K$, above $T_{2s}$.",
        "formulaSources": [
          {
            "label": "Chapter 9 Moran.pptx",
            "note": "Actual compressor work follows isentropic efficiency; the exam supplies the pressure ratio."
          },
          {
            "label": "CoolProp: ideal-gas properties",
            "note": "Supplemental ideal-gas properties with temperature-dependent heat capacities; only h, u, and s differences are used. The values supplement the lecturer’s tables and aren't an official answer key."
          }
        ]
      },
      {
        "id": "s4",
        "title": "Find heat input and turbine outlet",
        "content": "The heater produces no shaft work, so\n$$q_{in}=h(1450\\,\\mathrm K)-h(668.50\\,\\mathrm K)\\approx895.90\\,\\mathrm{kJ/kg}.$$\n\nThe turbine supplies compressor work. Since $h_3-h_4=w_c$, we obtain $T_4\\approx1123.38\\,\\mathrm K$. The isentropic condition $s_4=s_3$ then gives $p_4\\approx403.16\\,\\mathrm{kPa}$.\n\nThis pressure remains above ambient. The remaining pressure drop occurs in the nozzle.",
        "formulaSources": [
          {
            "label": "Chapter 9 Moran.pptx",
            "note": "The turbine supplies the compressor; heater heat is the enthalpy increase."
          },
          {
            "label": "CoolProp: ideal-gas properties",
            "note": "Supplemental ideal-gas properties with temperature-dependent heat capacities; only h, u, and s differences are used. The values supplement the lecturer’s tables and aren't an official answer key."
          }
        ]
      },
      {
        "id": "s5",
        "title": "Convert nozzle enthalpy into speed",
        "content": "With $p_5=50\\,\\mathrm{kPa}$ and $s_5=s_4$, nozzle exit temperature is about $655.50\\,\\mathrm K$. The nozzle balance gives\n$$V_5=\\sqrt{V_4^2+2000(h_4-h_5)}\\simeq\\sqrt{2000(522.487)}\\approx1022.24\\,\\mathrm{m/s}.$$\n\nCheck: $V_5>V_a$ and $h_5<h_4$. The result assumes expansion to ambient pressure; a nozzle that doesn't reach that pressure needs a different analysis.",
        "formulaSources": [
          {
            "label": "Chapter 9 Moran.pptx",
            "note": "Exit speed follows the nozzle energy balance in the source turbojet model."
          },
          {
            "label": "CoolProp: ideal-gas properties",
            "note": "Supplemental ideal-gas properties with temperature-dependent heat capacities; only h, u, and s differences are used. The values supplement the lecturer’s tables and aren't an official answer key."
          }
        ]
      }
    ],
    "exam": {
      "term": "UP3"
    },
    "tags": [
      "m08",
      "up3",
      "essay"
    ],
    "simulations": [
      {
        "id": "termo-2024-up3-q3-ts",
        "title": "Turbojet: open process from a through 5",
        "caption": "Diffuser, compressor, heater, turbine, and nozzle follow the schematic. The dashed compressor connector marks known endpoints only. This open engine has no cooling process returning the exhaust to a."
      }
    ]
  },
  "termo-2024-up3-q4": {
    "title": "R134a refrigerator and the effect of leakage",
    "source": "UP3 2024 · Problem 4",
    "sourceNotes": [
      "State data match the heat-pump example on Ch 10 pp.21 to 22. Capacity and COP are recalculated for refrigeration.",
      "Subpart e appears in the second photo, UP3 (2)_Termo_2024.jpg. The leakage step links to that source.",
      "Part e appears in the UP3 (2) photo, linked in the last step. The main page and continuation photo together contain the complete question."
    ],
    "known": "R134a enters the compressor as saturated vapor. After condensation, it crosses an expansion valve and absorbs heat in the evaporator.",
    "assumptions": [
      "Each device operates steadily with negligible kinetic- and potential-energy changes.",
      "The compressor is adiabatic. The valve is adiabatic with no work, so $h_4=h_3$.",
      "Condenser and evaporator pressure losses are neglected in the baseline calculation.",
      "The leakage discussion separates a fixed-state mathematical comparison from state changes in a real machine."
    ],
    "statement": "A refrigerator uses R134a. Saturated vapor enters the compressor at $-8^\\circ\\mathrm C$ and leaves at $10\\,\\mathrm{bar}$, $50^\\circ\\mathrm C$. Saturated liquid leaves the condenser, and refrigerant mass flow is $0.2\\,\\mathrm{kg/s}$.\n\na. Find compressor power. b. Find compressor isentropic efficiency. c. Find capacity in refrigeration tons, using $1\\,\\mathrm{ton}=211\\,\\mathrm{kJ/min}$. d. Find COP. e. Explain how a leak that reduces mass flow affects compressor work and refrigerant states.",
    "given": [
      "Exam: R134a; $T_1=-8^\\circ\\mathrm C$, saturated vapor; $p_2=p_3=10\\,\\mathrm{bar}$; $T_2=50^\\circ\\mathrm C$; state 3 saturated liquid.",
      "Exam: $\\dot m=0.2\\,\\mathrm{kg/s}$; $1\\,\\mathrm{ton}=211\\,\\mathrm{kJ/min}$.",
      "Course table, Ch 10 p.22: $h_1=242.54$, $h_2=280.19$, $h_3=105.29$, $h_{2s}=274.18\\,\\mathrm{kJ/kg}$; $s_1=0.9239\\,\\mathrm{kJ/(kg\\,K)}$, $p_1=2.1704\\,\\mathrm{bar}$."
    ],
    "asked": "a. $\\dot W_c$; b. $\\eta_c$; c. refrigeration capacity; d. $COP_R$; e. leakage effects.",
    "finalAnswer": "a. $\\boxed{\\dot W_c=7.53\\,\\mathrm{kW}}$. b. $\\boxed{\\eta_c\\approx84.04\\%}$. c. $\\boxed{\\dot Q_L=27.45\\,\\mathrm{kW}=7.806\\,\\mathrm{ton}}$. d. $\\boxed{COP_R\\approx3.645}$.\n\ne. At fixed states, power and capacity decrease with mass flow. Real leakage can alter states and weaken compressor cooling; the available data don't fix a new COP.",
    "takeaway": "Use evaporator heat for refrigerator COP. When flow changes, check whether the states change too.",
    "simulation": {
      "title": "System schematic and state points",
      "caption": "State 1 enters the compressor, 2 leaves it, 3 leaves the condenser, and 4 leaves the valve. Heat enters at the evaporator and leaves at the condenser; the compressor receives work."
    },
    "steps": [
      {
        "id": "s1",
        "title": "Fix the four state properties",
        "content": "We can use the course table because its R134a states match this problem exactly. It gives $h_1=242.54$, $h_2=280.19$, and $h_3=105.29\\,\\mathrm{kJ/kg}$.\n\nThe valve produces no work and transfers negligible heat. Its energy balance leaves $h_4=h_3=105.29\\,\\mathrm{kJ/kg}$. For the ideal compressor reference, $p_{2s}=p_2$ and $s_{2s}=s_1$ give $h_{2s}=274.18\\,\\mathrm{kJ/kg}$.",
        "formulaSources": [
          {
            "label": "Chapter 10 Moran.pdf",
            "note": "The h, s, and pressure values come directly from the lecture example with identical states. That example analyzes a heat pump; this exam asks for a refrigerator."
          }
        ],
        "hint": "Keep actual state 2separate from ideal state 2s."
      },
      {
        "id": "s2",
        "title": "Find compressor power and efficiency",
        "content": "The steady adiabatic compressor balance gives $\\dot W_c=\\dot m(h_2-h_1)$. Hence,\n$$\\dot W_c=0.2(280.19-242.54)=7.53\\,\\mathrm{kW}.$$\n\nIdeal work is smaller than actual work:\n$$\\eta_c=\\frac{h_{2s}-h_1}{h_2-h_1}=\\frac{274.18-242.54}{280.19-242.54}=0.8404.$$\n\nThe result, 84.04%, lies between zero and one.",
        "formulaSources": [
          {
            "label": "Chapter 10 Moran.pdf",
            "note": "The source gives the compressor power and efficiency equations; substitution uses the exam data."
          }
        ]
      },
      {
        "id": "s3",
        "title": "Find refrigeration capacity and COP",
        "content": "The evaporator absorbs heat from the cold space:\n$$\\dot Q_L=\\dot m(h_1-h_4)=0.2(242.54-105.29)=27.45\\,\\mathrm{kW}.$$\n\nConverting capacity gives\n$$\\frac{27.45(60)}{211}=7.806\\,\\mathrm{ton},\\qquad COP_R=\\frac{27.45}{7.53}=3.645.$$\n\nWatch the COP definition. Heat-pump COP uses condenser heat, so it differs from the refrigerator COP requested here.",
        "formulaSources": [
          {
            "label": "Chapter 10 Moran.pdf",
            "note": "Evaporator balance and refrigerator COP; state data remain the same even though p.22 calculates heat-pump COP."
          },
          {
            "label": "UP3 (1)_Termo_2024.jpg",
            "note": "The exam gives 1 ton = 211 kJ/min."
          }
        ],
        "checkpoint": {
          "prompt": "Which heat rate belongs in the numerator of $COP_R$?",
          "options": [
            {
              "id": "a",
              "label": "Heat absorbed by the evaporator",
              "feedback": "Correct. A refrigerator removes heat from the cold space."
            },
            {
              "id": "b",
              "label": "Heat rejected by the condenser",
              "feedback": "That heat transfer is the heat-pump COP numerator."
            }
          ]
        }
      },
      {
        "id": "s4",
        "title": "Check the cycle energy balance",
        "content": "The condenser rejects\n$$\\dot Q_H=\\dot m(h_2-h_3)=34.98\\,\\mathrm{kW}.$$\n\nCross-check: $\\dot Q_H=\\dot Q_L+\\dot W_c=27.45+7.53$. The balance closes. The relation $COP_{HP}=COP_R+1$ also gives $4.645$, matching the course heat-pump example after rounding.",
        "formulaSources": [
          {
            "label": "Chapter 10 Moran.pdf",
            "note": "The check uses source condenser data and the cycle balance; it doesn't copy heat-pump COP into the refrigerator answer."
          }
        ]
      },
      {
        "id": "s5",
        "title": "Separate two leakage effects",
        "content": "If states 1 to 4stay fixed, both $\\dot Q_L$ and $\\dot W_c$ fall in proportion to $\\dot m$. COP stays unchanged in this limited comparison.\n\nIn a real machine, a leak also changes evaporator pressure, superheat, and flow into the compressor. Refrigerant cooling of the motor can weaken, and discharge temperature can rise. We can't determine actual power or COP from lower mass flow alone. We need the new states and compressor characteristics.",
        "formulaSources": [
          {
            "label": "UP3 (2)_Termo_2024.jpg",
            "note": "Subpart e asks about leakage. The continuation photo supplies subpart e for package 2024. Flow-rate and state effects are distinguished as conditional analyses."
          },
          {
            "label": "Chapter 10 Moran.pdf",
            "note": "The lecture covers real states and compressors; leakage isn't assigned one numerical outcome without new data."
          }
        ]
      }
    ],
    "exam": {
      "term": "UP3"
    },
    "tags": [
      "m09",
      "up3",
      "essay"
    ],
    "simulations": [
      {
        "id": "termo-2024-up3-q4-ph",
        "title": "Refrigerant states on a p-h diagram",
        "caption": "Coordinates use the Chapter 10 property table, not new example data. The dashed compressor line connects endpoints only; the valve preserves enthalpy, while evaporator and condenser preserve pressure."
      }
    ]
  },
  "termo-2025-up4-q1": {
    "title": "Mix two moist-air streams",
    "source": "UAS / UP4 2025 · Problem 1",
    "sourceNotes": [
      "The exam chart is absent from the file. The added plot uses a 1 atm model; a different pressure would change the result."
    ],
    "known": "Two air streams with different temperatures and vapor contents mix without heat transfer. We must weight properties by dry-air mass flow.",
    "assumptions": [
      "A steady adiabatic mixer without shaft work.",
      "All three streams have 1 atm pressure; air and vapor follow ideal-gas models.",
      "Kinetic and potential energy are negligible. No condensation occurs because the outlet is unsaturated.",
      "A near-room-temperature enthalpy approximation uses $h=1.006T+\\omega(2501+1.86T)$ in kJ/kg dry air."
    ],
    "statement": "Stream 1 at 10 °C has humidity ratio 0.003 and volume flow 90 m³/min. Stream 2 at 30 °C has 60% relative humidity and volume flow 60 m³/min. The streams mix adiabatically.\n\na. Find mixture humidity ratio. b. Plot both inlet states, the outlet, and the process on a psychrometric chart. c. Determine mixture temperature graphically.",
    "given": [
      "Exam: $T_1=10^\\circ\\mathrm C$, $\\omega_1=0.003\\,\\mathrm{kg/kg_{da}}$, $\\dot V_1=90\\,\\mathrm{m^3/min}$.",
      "Exam: $T_2=30^\\circ\\mathrm C$, $\\phi_2=0.60$, $\\dot V_2=60\\,\\mathrm{m^3/min}$.",
      "Pressure isn't stated. The calculation and graph assume $p=101.325\\,\\mathrm{kPa}$; $R_a=0.287055\\,\\mathrm{kJ/(kg\\,K)}$."
    ],
    "asked": "a. $\\omega_3$. b. Three state points and the mixing line. c. $T_3$.",
    "finalAnswer": "a. $\\boxed{\\omega_3\\approx0.00794\\,\\mathrm{kg/kg_{da}}}$, or 7.94 g/kg.\n\nb. Plot 1 $(10,0.003)$,2 $(30,0.01605)$, and 3 $(17.69,0.00794)$ on the $T-\\omega$ graph.\n\nc. $\\boxed{T_3\\approx17.7^\\circ\\mathrm C}$ assuming 1 atm.",
    "takeaway": "Convert volume flow to dry-air mass flow before mixing temperature and vapor content.",
    "simulation": {
      "title": "System schematic and state points",
      "caption": "Streams 1 and 2 enter a mixer; stream 3 leaves. On the chart, state 3 lies near the line connecting the inlet states. Dry-air mass flow sets the weighting, not volume flow."
    },
    "steps": [
      {
        "id": "s1",
        "title": "Convert stream 2 relative humidity to humidity ratio",
        "content": "At 30 °C, water saturation pressure is about $4.24697\\,\\mathrm{kPa}$. Thus\n$$p_{v2}=0.60(4.24697)=2.54818\\,\\mathrm{kPa},$$\n$$\\omega_2=0.622\\frac{p_{v2}}{p-p_{v2}}\\approx0.016046\\,\\mathrm{kg/kg_{da}}.$$\n\nBoth streams now use the same moisture measure. We can't average 0.003 directly with 60%, because those quantities have different meanings.",
        "formulaSources": [
          {
            "label": "Chapter 12 Moran.pdf",
            "note": "Relative humidity, partial pressure, and humidity ratio follow the lecture."
          },
          {
            "label": "CoolProp: water properties",
            "note": "Supplemental saturation pressure and liquid-water enthalpy for recalculation, not readings from the missing exam chart."
          }
        ]
      },
      {
        "id": "s2",
        "title": "Find dry-air mass flow rates",
        "content": "Specific volume per kg of dry air is\n$$v=\\frac{R_a(T+273.15)(1+1.60786\\omega)}{p}.$$\n\nThe results are $v_1\\approx0.80604$ and $v_2\\approx0.88099\\,\\mathrm{m^3/kg_{da}}$. Therefore,\n$$\\dot m_{a1}=90/v_1\\approx111.66\\,\\mathrm{kg_{da}/min},$$\n$$\\dot m_{a2}=60/v_2\\approx68.11\\,\\mathrm{kg_{da}/min}.$$\n\nWarm air has a larger specific volume, so 60:90 isn't the correct mass weighting.",
        "formulaSources": [
          {
            "label": "Chapter 12 Moran.pdf",
            "note": "Specific volume follows Dalton’s model and the ideal-gas law; the lecture example converts volume flow to dry-air flow this way."
          }
        ],
        "checkpoint": {
          "prompt": "Which weighting should the mixing balance use?",
          "options": [
            {
              "id": "a",
              "label": "Dry-air mass flow",
              "feedback": "Correct. Water and enthalpy balances use a dry-air mass basis."
            },
            {
              "id": "b",
              "label": "Uncorrected volume flow",
              "feedback": "The two temperatures give different specific volumes."
            }
          ]
        }
      },
      {
        "id": "s3",
        "title": "Close vapor and energy balances",
        "content": "Dry-air conservation gives $\\dot m_{a3}=\\dot m_{a1}+\\dot m_{a2}$. The vapor balance then gives\n$$\\omega_3=\\frac{\\dot m_{a1}\\omega_1+\\dot m_{a2}\\omega_2}{\\dot m_{a1}+\\dot m_{a2}}\\approx0.0079426.$$\n\nInlet enthalpies are about $h_1=17.619$ and $h_2=71.206\\,\\mathrm{kJ/kg_{da}}$. Since the mixer is adiabatic,\n$$h_3=\\frac{\\dot m_{a1}h_1+\\dot m_{a2}h_2}{\\dot m_{a1}+\\dot m_{a2}}\\approx37.921\\,\\mathrm{kJ/kg_{da}}.$$",
        "formulaSources": [
          {
            "label": "Chapter 12 Moran.pdf",
            "note": "Adiabatic mixing balances and enthalpy per kg dry air follow the lecture."
          }
        ]
      },
      {
        "id": "s4",
        "title": "Plot the mixture and read temperature",
        "content": "Plot state 1 $(10,0.003)$ and state 2 $(30,0.016046)$. State 3 has $\\omega_3=0.0079426$ and $h_3=37.921$. On the chart, these values give about 17.7 °C.\n\nAn algebraic check gives\n$$T_3=\\frac{h_3-2501\\omega_3}{1.006+1.86\\omega_3}\\approx17.69^\\circ\\mathrm C.$$\n\nState 3 lies between the inlets and remains unsaturated, at about 63.1% RH. A straight mixing line is the usual chart representation; this enthalpy approximation gives very slight curvature in $T-\\omega$ coordinates.",
        "formulaSources": [
          {
            "label": "Chapter 12 Moran.pdf",
            "note": "The mixture location and chart reading method follow the lecture; numbers are recalculated for the exam data."
          }
        ]
      }
    ],
    "exam": {
      "term": "UAS"
    },
    "tags": [
      "m11",
      "up4",
      "essay"
    ],
    "simulations": [
      {
        "id": "termo-2025-up4-q1-psych",
        "title": "Psychrometric chart: mixing at 1 atm",
        "caption": "Supplemental calculated chart at 101.325 kPa. The mixing curve follows vapor and enthalpy balances; pressure is an explicit assumption absent from the exam. State 3 uses the stated flows converted to dry-air mass."
      }
    ]
  },
  "termo-2025-up4-q2": {
    "title": "Dehumidifier: heat loss and condensate",
    "source": "UAS / UP4 2025 · Problem 2",
    "sourceNotes": [
      "The original chart is absent. A reconstructed plot and supplemental water properties complete the course balance, with rounded results."
    ],
    "known": "Moist air passes through a device that both cools it and removes water vapor. Saturated air and liquid leave in separate streams.",
    "assumptions": [
      "Steady flow without shaft work; dry-air mass flow is conserved.",
      "Ideal-gas mixture; saturated outlet as stated. Condensate leaves as liquid at 15 °C.",
      "Moist-air enthalpy uses $h=1.006T+\\omega(2501+1.86T)$; the liquid datum near 0 °C is consistent with this form."
    ],
    "statement": "Air at 35 °C,1 atm, and 50% RH enters a steady dehumidifier. Saturated moist air and condensate leave in separate streams, both at 15 °C. Neglect kinetic- and potential-energy changes.\n\na. Plot and label inlet and outlet states on a psychrometric chart. b. Find heat removed per kg of dry air. c. Find condensed water per kg of dry air.",
    "given": [
      "Exam: $T_1=35^\\circ\\mathrm C$, $\\phi_1=0.50$, $p=101.325\\,\\mathrm{kPa}$, $T_2=T_l=15^\\circ\\mathrm C$, $\\phi_2=1$.",
      "Supplemental water properties: $p_{sat}(35)=5.62902$, $p_{sat}(15)=1.70579\\,\\mathrm{kPa}$; $h_l(15)\\approx62.98\\,\\mathrm{kJ/kg}$."
    ],
    "asked": "a. Two chart states. b. $q_{out}$ in kJ/kg dry air. c. $m_l/m_a$.",
    "finalAnswer": "a. State 1 $(35^\\circ\\mathrm C,0.01777)$; state 2 $(15^\\circ\\mathrm C,0.01065)$ on saturation.\n\nb. $\\boxed{q_{out}\\approx38.34\\,\\mathrm{kJ/kg_{da}}}$.\n\nc. $\\boxed{m_l/m_a\\approx0.00712\\,\\mathrm{kg/kg_{da}}}$, or 7.12 g/kg.",
    "takeaway": "A liquid outlet carries both mass and energy. Include both even when the energy correction is small.",
    "simulation": {
      "title": "System schematic and state points",
      "caption": "One air inlet 1; separate air outlet 2 and liquid outletl. Both outlets are 15 °C. Heat leaves the control volume, and liquid carries its own enthalpy."
    },
    "steps": [
      {
        "id": "s1",
        "title": "Determine both humidity ratios",
        "content": "Using $p_v=\\phi p_{sat}$ and $\\omega=0.622p_v/(p-p_v)$,\n$$p_{v1}=0.50(5.62902)=2.81451\\,\\mathrm{kPa},\\qquad\\omega_1\\approx0.0177709,$$\n$$p_{v2}=1.70579\\,\\mathrm{kPa},\\qquad\\omega_2\\approx0.0106506\\,\\mathrm{kg/kg_{da}}.$$\n\nPlot state 1 at 35 °C and 50% RH, then state 2 at 15 °C on saturation. The two states have different humidity ratios.",
        "formulaSources": [
          {
            "label": "Chapter 12 Moran.pdf",
            "note": "Humidity ratio and dehumidifier state placement follow the lecture."
          },
          {
            "label": "CoolProp: water properties",
            "note": "Supplemental saturation pressure and liquid-water enthalpy for recalculation, not readings from the missing exam chart."
          }
        ]
      },
      {
        "id": "s2",
        "title": "Close the water mass balance",
        "content": "Dry-air mass stays unchanged. On a one-kg-dry-air basis, the water balance gives\n$$\\omega_1=\\omega_2+\\frac{m_l}{m_a}.$$\n\nTherefore,\n$$\\frac{m_l}{m_a}=\\omega_1-\\omega_2\\approx0.00712035\\,\\mathrm{kg/kg_{da}}.$$\n\nAbout 7.12 g of liquid leaves per kg of incoming dry air. We don't divide this result by total moist-air mass.",
        "formulaSources": [
          {
            "label": "Chapter 12 Moran.pdf",
            "note": "The condensate balance follows the source’s two-outlet schematic."
          }
        ],
        "checkpoint": {
          "prompt": "What is the mass basis of $\\omega$?",
          "options": [
            {
              "id": "a",
              "label": "Dry-air mass",
              "feedback": "Correct. Use the same basis throughout the balance."
            },
            {
              "id": "b",
              "label": "Total moist-air mass",
              "feedback": "A total-mass basis gives a mass fraction, not humidity ratio."
            }
          ]
        }
      },
      {
        "id": "s3",
        "title": "Include the liquid-stream enthalpy",
        "content": "The enthalpy approximation gives $h_1\\approx80.812$ and $h_2\\approx42.024\\,\\mathrm{kJ/kg_{da}}$. Taking inward heat as positive, the steady balance is\n$$q_{in}+h_1=h_2+(\\omega_1-\\omega_2)h_l.$$\n\nSubstitution gives\n$$q_{in}=42.024-80.812+(0.00712035)(62.981)\\approx-38.339\\,\\mathrm{kJ/kg_{da}}.$$\n\nThe negative sign means heat leaves. Thus $q_{out}\\approx38.34\\,\\mathrm{kJ/kg_{da}}$.",
        "formulaSources": [
          {
            "label": "Chapter 12 Moran.pdf",
            "note": "The source energy balance includes liquid-water enthalpy; h 1-h 2 alone is incomplete."
          },
          {
            "label": "CoolProp: water properties",
            "note": "Supplemental saturation pressure and liquid-water enthalpy for recalculation, not readings from the missing exam chart."
          }
        ],
        "rationale": {
          "whyThisMethod": "Liquid leaves the system boundary, so its energy leaves too."
        }
      },
      {
        "id": "s4",
        "title": "Check the path and correction size",
        "content": "Condensate carries about $0.448\\,\\mathrm{kJ/kg_{da}}$. Thus the moist-air enthalpy difference $h_1-h_2\\approx38.788$ is slightly larger than heat loss.\n\nA chart connector between states 1 and 2 indicates a state change, not the temperature history across every part of the coil. An equilibrium path cools at fixed $\\omega$ to the dew point, then follows saturation.",
        "formulaSources": [
          {
            "label": "Chapter 12 Moran.pdf",
            "note": "The lecture distinguishes a chart state connector from a detailed process path."
          }
        ]
      }
    ],
    "exam": {
      "term": "UAS"
    },
    "tags": [
      "m11",
      "up4",
      "essay"
    ],
    "simulations": [
      {
        "id": "termo-2025-up4-q2-psych",
        "title": "Dehumidifier inlet and outlet states",
        "caption": "The calculated chart at 1 atm shows inlet and outlet states only. Exam data do not determine the detailed path through the coil. State 2 lies on saturation."
      }
    ]
  },
  "termo-2025-up4-q3": {
    "title": "Balance the complete methane-fired gas plant",
    "source": "UAS / UP4 2025 · Problem 3",
    "sourceNotes": [
      "Sensible enthalpies use NIST to supplement the lecture table. The result isn't an official answer key. The requested unit is kJ/kmol even though the question says power."
    ],
    "known": "Air enters a compressor, then meets methane in the combustor. Combustion gases drive the turbine and leave for the atmosphere. We calculate net work across a boundary enclosing all three devices.",
    "assumptions": [
      "Steady flow; the boundary encloses compressor, combustor, and turbine. Internal shaft transfers cancel.",
      "Complete combustion as stated; products are carbon dioxide, water vapor, excess oxygen, and nitrogen. Neglect dissociation and kinetic- and potential-energy changes.",
      "Ideal-gas enthalpy depends on temperature. Take inward heat and outward work as positive."
    ],
    "statement": "Methane gas enters the combustor of an open gas-turbine plant at $25^\\circ\\mathrm C$ and $1\\,\\mathrm{atm}$. It burns completely with 300% theoretical air. Air enters the compressor at the same temperature and pressure. Products leave the turbine at $647^\\circ\\mathrm C$ and $1\\,\\mathrm{atm}$.\n\na. Write the reactions for theoretical air and 300% theoretical air.\n\nb. Draw the main components and system boundary.\n\nc. If heat loss is 10% of net work, find net work per kmol of fuel.",
    "given": [
      "Exam: $T_R=298.15\\,\\mathrm K$, $T_P=920.15\\,\\mathrm K$, $p=1\\,\\mathrm{atm}$, $\\lambda=3$, $q_{out}=0.10w_{net}$.",
      "Lecture Table A-25: $\\bar h_f^\\circ(\\mathrm{CH_4})=-74850$, $\\bar h_f^\\circ(\\mathrm{CO_2})=-393520$, $\\bar h_f^\\circ(\\mathrm{H_2O(g)})=-241820\\,\\mathrm{kJ/kmol}$; elemental $\\mathrm{O_2}$ and $\\mathrm{N_2}$ are zero.",
      "Dry air uses $\\mathrm{O_2}+3.76\\mathrm{N_2}$. Gas enthalpy rises from 298.15 K to 920.15 K use the NIST Shomate equations, listed in the analysis."
    ],
    "asked": "a. Two balanced reactions. b. A schematic and whole-plant boundary. c. $w_{net}$ in $\\mathrm{kJ/kmol}$ of fuel.",
    "finalAnswer": "a. Theoretical air uses $2\\mathrm{O_2}+7.52\\mathrm{N_2}$; 300% theoretical air uses $6\\mathrm{O_2}+22.56\\mathrm{N_2}$ and leaves $4\\mathrm{O_2}$.\n\nb. The boundary encloses compressor, combustor, and turbine.\n\nc. $\\boxed{w_{net}\\approx2.0203\\times10^5\\,\\mathrm{kJ/kmol_{fuel}}}$.",
    "takeaway": "Air percentage and the system boundary determine the balance before property tables enter the calculation.",
    "simulation": {
      "title": "System schematic and state points",
      "caption": "Air enters the compressor, fuel enters the combustor, and gas passes through the turbine. The boundary encloses the entire plant. Net work subtracts compressor work from turbine work, and heat loss leaves the boundary."
    },
    "steps": [
      {
        "id": "s1",
        "title": "Balance the reaction and excess air",
        "content": "Use one kmol of methane. Four hydrogen atoms form two kmol of water vapor; one carbon atom forms one kmol of carbon dioxide. The theoretical oxygen demand is therefore two kmol.\n\n$$\\mathrm{CH_4}+2(\\mathrm{O_2}+3.76\\mathrm{N_2})\\to\\mathrm{CO_2}+2\\mathrm{H_2O}+7.52\\mathrm{N_2}.$$\n\nAt 300% theoretical air, oxygen input is six kmol. Four kmol remain in the products:\n\n$$\\mathrm{CH_4}+6(\\mathrm{O_2}+3.76\\mathrm{N_2})\\to\\mathrm{CO_2}+2\\mathrm{H_2O}+4\\mathrm{O_2}+22.56\\mathrm{N_2}.$$\n\nCheck C, H, O, and N atom counts on both sides.",
        "formulaSources": [
          {
            "label": "Chapter 13 Moran.pdf",
            "note": "The reactions follow elemental balances and the lecture definition of percent theoretical air."
          }
        ],
        "checkpoint": {
          "prompt": "How many times the minimum demand is 300% theoretical air?",
          "options": [
            {
              "id": "a",
              "label": "Three times",
              "feedback": "Correct. Excess air is 200%, while total air is 300%."
            },
            {
              "id": "b",
              "label": "Four times",
              "feedback": "Four times would mean 300% excess air, not 300% theoretical air."
            }
          ]
        }
      },
      {
        "id": "s2",
        "title": "Set the whole-plant boundary",
        "content": "Use the compressor, combustor, and turbine schematic. The outer-boundary inputs are air and methane at 298.15 K. Products leave at 920.15 K.\n\nThis boundary removes the need for temperatures between devices. At steady state,\n\n$$q_{in}-w_{net}=\\bar H_P-\\bar H_R.$$\n\nThe stated heat loss is $0.10w_{net}$, so $q_{in}=-0.10w_{net}$. Hence\n\n$$1.10w_{net}=\\bar H_R-\\bar H_P.$$\n\nEvery term uses a per-kmol-of-fuel basis.",
        "formulaSources": [
          {
            "label": "UAS MS2103 Sem 1 20252026.pdf",
            "note": "The formula sheet states the steady reacting-flow balance; the factor 1.10 follows from the specified heat loss."
          },
          {
            "label": "Chapter 13 Moran.pdf",
            "note": "The combustion energy balance uses formation and sensible enthalpies."
          }
        ],
        "rationale": {
          "whyThisMethod": "A combustor-only boundary leaves compressor and turbine work unknown. The whole-plant boundary directly gives net work."
        }
      },
      {
        "id": "s3",
        "title": "Sum the enthalpy of every product",
        "content": "For each species, use $\\bar h=\\bar h_f^\\circ+\\Delta\\bar h$. Reactants enter at the reference temperature, so $\\bar H_R=-74850\\,\\mathrm{kJ/kmol_{fuel}}$.\n\nSupplemental NIST enthalpy rises at 920.15 K are:\n\n| Species | kmol per kmol of fuel | $\\Delta\\bar h$ (kJ/kmol of species) |\n|---|---:|---:|\n| $\\mathrm{CO_2}$ | 1 | 29102.62 |\n| $\\mathrm{H_2O(g)}$ | 2 | 22747.72 |\n| $\\mathrm{O_2}$ | 4 | 19935.07 |\n| $\\mathrm{N_2}$ | 22.56 | 18871.18 |\n\nThus\n\n$$\\bar H_P=(-393520+29102.62)+2(-241820+22747.72)+4(19935.07)+22.56(18871.18)$$\n$$\\bar H_P\\approx-297087.80\\,\\mathrm{kJ/kmol_{fuel}}.$$\n\nNitrogen and oxygen have zero formation enthalpy, but their sensible enthalpies aren't zero.",
        "formulaSources": [
          {
            "label": "Chapter 13 Moran.pdf",
            "note": "The enthalpy relation and Table A-25 supply formation enthalpies; supplemental sensible values use NIST."
          },
          {
            "label": "NIST Chemistry WebBook: CO2",
            "note": "Gas Phase Heat Capacity (Shomate Equation): supplemental sensible-enthalpy changes. Formation enthalpies still use the course table."
          },
          {
            "label": "NIST Chemistry WebBook: H2 O(g)",
            "note": "Gas Phase Heat Capacity (Shomate Equation): supplemental sensible-enthalpy changes. Formation enthalpies still use the course table."
          },
          {
            "label": "NIST Chemistry WebBook: N2",
            "note": "Gas Phase Heat Capacity (Shomate Equation): supplemental sensible-enthalpy changes. Formation enthalpies still use the course table."
          },
          {
            "label": "NIST Chemistry WebBook: O2",
            "note": "Gas Phase Heat Capacity (Shomate Equation): supplemental sensible-enthalpy changes. Formation enthalpies still use the course table."
          }
        ]
      },
      {
        "id": "s4",
        "title": "Calculate net work and check units",
        "content": "Substitution into the whole-plant balance gives\n\n$$w_{net}=\\frac{-74850-(-297087.80)}{1.10}\\approx202034.37\\,\\mathrm{kJ/kmol_{fuel}}.$$\n\nHeat loss is about $20203.44\\,\\mathrm{kJ/kmol_{fuel}}$. Their sum, $222237.80\\,\\mathrm{kJ/kmol_{fuel}}$, equals the total enthalpy decrease.\n\nThe exam says power, but requests kJ/kmol. This result is work per amount of fuel. Multiply by fuel flow in kmol/s to obtain power in kW.",
        "formulaSources": [
          {
            "label": "UAS MS2103 Sem 1 20252026.pdf",
            "note": "The source gives heat loss, requested units, and the balance; the numerical result is a recalculation."
          }
        ]
      }
    ],
    "exam": {
      "term": "UAS"
    },
    "tags": [
      "m12",
      "up4",
      "essay"
    ]
  },
  "termo-2025-up4-q4": {
    "title": "Ethane adiabatic flame temperature: air or oxygen",
    "source": "UAS / UP4 2025 · Problem 4",
    "sourceNotes": [
      "The solution preserves both printed wording and handwritten correction. The main answer uses theoretical air. Supplemental NIST values aren't an official answer key."
    ],
    "known": "Ethane and oxidizer enter an insulated reactor at room temperature. A handwritten correction changes oxygen to air. We use air for the main answer, then check the literal printed version.",
    "assumptions": [
      "Steady adiabatic flow without shaft work; reactants enter at the formation-enthalpy reference temperature.",
      "Complete combustion without dissociation follows the problem’s ideal model. Product water remains vapor.",
      "Dry air contains one mole of oxygen per 3.76 moles of nitrogen. Products use temperature-dependent ideal-gas enthalpy."
    ],
    "statement": "Ethane gas, $\\mathrm{C_2H_6}$, enters a steady insulated reactor at $77^\\circ\\mathrm F$ and $1\\,\\mathrm{atm}$. It burns completely with theoretical air entering at the same conditions. Determine product temperature in $^\\circ\\mathrm R$. Neglect kinetic- and potential-energy changes.\n\n**Source note:** the sheet prints Oxygen, crosses it out, and writes Air. The main answer follows that correction. A pure-oxygen result is shown separately as a comparison.",
    "given": [
      "Exam: $77^\\circ\\mathrm F=25^\\circ\\mathrm C=298.15\\,\\mathrm K$, $p=1\\,\\mathrm{atm}$, $q=0$. Theoretical air means $\\lambda=1$.",
      "Lecture Table A-25: $\\bar h_f^\\circ(\\mathrm{C_2H_6})=-84680$, $\\bar h_f^\\circ(\\mathrm{CO_2})=-393520$, $\\bar h_f^\\circ(\\mathrm{H_2O(g)})=-241820\\,\\mathrm{kJ/kmol}$.",
      "Supplemental properties: gas enthalpy changes use the NIST Shomate equations. Absolute-temperature conversion is $T[{}^\\circ\\mathrm R]=1.8T[\\mathrm K]$."
    ],
    "asked": "Product temperature for theoretical air, following the handwritten correction, in rankine. Explain the difference for the printed pure-oxygen case.",
    "finalAnswer": "Following the **Air** correction: $\\boxed{T_{ad}\\approx2380.9\\,\\mathrm K\\approx4285.6^\\circ\\mathrm R}$.\n\nReading the printed **Oxygen** without correction gives about $9833^\\circ\\mathrm R$ in the ideal no-dissociation model. The two results use different reactions.",
    "takeaway": "Identify the oxidizer before opening property tables. Nitrogen changes flame temperature even though it doesn't react.",
    "simulation": {
      "title": "System schematic and state points",
      "caption": "Ethane and air enter the reactor; carbon dioxide, water vapor, and nitrogen leave. Insulated walls give zero heat transfer. No shaft crosses the boundary. The handwritten correction determines whether nitrogen belongs in the balance."
    },
    "steps": [
      {
        "id": "s1",
        "title": "Set the theoretical-air reaction",
        "content": "One kmol of ethane forms two kmol of carbon dioxide and three kmol of water vapor. The products contain seven oxygen atoms, so oxygen demand is $3.5\\,\\mathrm{kmol}$.\n\n$$\\mathrm{C_2H_6}+3.5(\\mathrm{O_2}+3.76\\mathrm{N_2})\\to2\\mathrm{CO_2}+3\\mathrm{H_2O}+13.16\\mathrm{N_2}.$$\n\nComplete theoretical combustion leaves no excess oxygen. Nitrogen still belongs in the energy balance even though it doesn't react.",
        "formulaSources": [
          {
            "label": "Chapter 13 Moran.pdf",
            "note": "Element balances and theoretical air follow the lecture; ethane follows the exam."
          }
        ],
        "checkpoint": {
          "prompt": "What does nitrogen do in the adiabatic balance?",
          "options": [
            {
              "id": "a",
              "label": "It carries energy as hot gas",
              "feedback": "Correct. Heating nitrogen uses part of the released energy."
            },
            {
              "id": "b",
              "label": "It has no effect because it doesn't react",
              "feedback": "No chemical reaction doesn't mean no enthalpy change."
            }
          ]
        }
      },
      {
        "id": "s2",
        "title": "Derive the flame-temperature equation",
        "content": "The steady balance is $q-w=\\bar H_P-\\bar H_R$. An adiabatic reactor without shaft work gives $\\bar H_P=\\bar H_R$. Reactants enter at 298.15 K, so $\\bar H_R=-84680\\,\\mathrm{kJ/kmol_{fuel}}$.\n\nProduct formation enthalpy is\n\n$$2(-393520)+3(-241820)=-1512500\\,\\mathrm{kJ/kmol_{fuel}}.$$\n\nThus the product sensible-enthalpy rise must satisfy\n\n$$2\\Delta\\bar h_{CO_2}(T)+3\\Delta\\bar h_{H_2O}(T)+13.16\\Delta\\bar h_{N_2}(T)=1427820\\,\\mathrm{kJ/kmol_{fuel}}.$$\n\nWe seek one temperature satisfying this equation for all species.",
        "formulaSources": [
          {
            "label": "Chapter 13 Moran.pdf",
            "note": "Table A-25 provides formation enthalpies; the adiabatic temperature equates product and reactant enthalpy."
          }
        ],
        "rationale": {
          "whyThisMethod": "Heat capacity changes greatly near flame temperature. We use enthalpy tables or functions, rather than one room-temperature heat capacity."
        }
      },
      {
        "id": "s3",
        "title": "Find the temperature that closes the balance",
        "content": "Use each species’ Shomate enthalpy function within its stated temperature range. Total sensible enthalpy rises with temperature. Bracket the root, then interpolate or bisect until the residual is small.\n\nAt $T=2380.877\\,\\mathrm K$, the supplemental values are:\n\n| Species | $\\Delta\\bar h$ (kJ/kmol of species) | Reaction coefficient |\n|---|---:|---:|\n| $\\mathrm{CO_2}$ | 114605.64 | 2 |\n| $\\mathrm{H_2O(g)}$ | 92723.31 | 3 |\n| $\\mathrm{N_2}$ | 69942.16 | 13.16 |\n\nTheir weighted sum is about $1427820\\,\\mathrm{kJ/kmol_{fuel}}$, matching the target. Unit conversion gives\n\n$$T_{ad}=1.8(2380.877)\\approx4285.58^\\circ\\mathrm R.$$\n\nAbout $4.29\\times10^3\\,{}^\\circ\\mathrm R$ is enough precision for a lecture-table result.",
        "formulaSources": [
          {
            "label": "Chapter 13 Moran.pdf",
            "note": "The lecture finds temperature by matching product and reactant enthalpy; supplemental functions come from NIST."
          },
          {
            "label": "NIST Chemistry WebBook: CO2",
            "note": "Gas Phase Heat Capacity (Shomate Equation): supplemental sensible-enthalpy changes. Formation enthalpies still use the course table."
          },
          {
            "label": "NIST Chemistry WebBook: H2 O(g)",
            "note": "Gas Phase Heat Capacity (Shomate Equation): supplemental sensible-enthalpy changes. Formation enthalpies still use the course table."
          },
          {
            "label": "NIST Chemistry WebBook: N2",
            "note": "Gas Phase Heat Capacity (Shomate Equation): supplemental sensible-enthalpy changes. Formation enthalpies still use the course table."
          }
        ]
      },
      {
        "id": "s4",
        "title": "Separate the oxygen version and model limits",
        "content": "If Oxygen is read without the handwritten correction, the reaction becomes\n\n$$\\mathrm{C_2H_6}+3.5\\mathrm{O_2}\\to2\\mathrm{CO_2}+3\\mathrm{H_2O}.$$\n\nRemove nitrogen from the energy equation. The fixed-product, no-dissociation model then gives about $5462.8\\,\\mathrm K$, or $9833.0^\\circ\\mathrm R$. The temperature is much higher because nitrogen no longer absorbs energy.\n\nThat oxygen result belongs only to an ideal fixed-composition model. Dissociation matters greatly at such a high temperature, so it isn't a prediction of an actual flame. The air case also follows the problem’s no-dissociation limit.",
        "formulaSources": [
          {
            "label": "UAS MS2103 Sem 1 20252026.pdf",
            "note": "The two cases come from the source photo’s correction of Oxygen to Air."
          },
          {
            "label": "Chapter 13 Moran.pdf",
            "note": "The ideal adiabatic limit follows the complete-combustion model and energy balance."
          },
          {
            "label": "NIST Chemistry WebBook: CO2",
            "note": "Gas Phase Heat Capacity (Shomate Equation): supplemental sensible-enthalpy changes. Formation enthalpies still use the course table."
          },
          {
            "label": "NIST Chemistry WebBook: H2 O(g)",
            "note": "Gas Phase Heat Capacity (Shomate Equation): supplemental sensible-enthalpy changes. Formation enthalpies still use the course table."
          },
          {
            "label": "NIST Chemistry WebBook: N2",
            "note": "Gas Phase Heat Capacity (Shomate Equation): supplemental sensible-enthalpy changes. Formation enthalpies still use the course table."
          }
        ]
      }
    ],
    "exam": {
      "term": "UAS"
    },
    "tags": [
      "m12",
      "up4",
      "essay"
    ]
  },
  "termo-2025-up3-q1": {
    "title": "Diesel cycle with variable heat capacities",
    "source": "UP3 2025 · Problem 1",
    "sourceNotes": [
      "The source repeats label c for the power subpart. The solution calls it d to keep the order clear without changing its content.",
      "Numerical results use supplemental CoolProp ideal-gas properties. Absolute enthalpies aren't mixed with the Moran table datum; only property differences are used."
    ],
    "known": "Air completes one Diesel cycle in a cylinder. Initial volume and displacement determine clearance volume before we calculate temperature.",
    "assumptions": [
      "Air-standard model: fixed closed-system air mass; fixed-pressure heat addition replaces combustion.",
      "Compression 1→2 and expansion 3→4 are isentropic. Heat rejection 4→1 occurs at fixed volume.",
      "Heat capacities vary with temperature as required; a single constant-$k$ formula $T_2/T_1=r^{k-1}$ isn't used."
    ],
    "statement": "At the start of compression, air has $p_1=95\\,\\mathrm{kPa}$, $T_1=27^\\circ\\mathrm C$, and $V_1=3.3\\,\\mathrm L$. Engine displacement is $3\\,\\mathrm L$, and cutoff ratio is 2.5. Air heat capacities aren't constant.\n\na. Draw the $p-V$ diagram. b. Find net work per cycle. c. Find thermal efficiency. d. Find power for a 4-stroke engine at 2000 rpm.",
    "given": [
      "Exam: $p_1=95\\,\\mathrm{kPa}$, $T_1=300.15\\,\\mathrm K$, $V_1=0.0033\\,\\mathrm{m^3}$, $V_d=0.0030\\,\\mathrm{m^3}$, $r_c=2.5$.",
      "Exam:4-stroke and 2000 rpm. Supplemental ideal-air properties: $R=0.287049\\,\\mathrm{kJ/(kg\\,K)}$ and $c_p(T)$."
    ],
    "asked": "a. The $p-V$ diagram. b. $W_{net}$ in kJ/cycle. c. $\\eta$. d. Power inkW.",
    "finalAnswer": "a. The $p-V$ states are 1 $(3.30\\,\\mathrm L,95\\,\\mathrm{kPa})$,2 $(0.30,2631.1)$,3 $(0.75,2631.1)$,4 $(3.30,377.2)$.\n\nb. $\\boxed{W_{net}\\approx2.287\\,\\mathrm{kJ/cycle}}$. c. $\\boxed{\\eta\\approx46.89\\%}$. d. $\\boxed{\\dot W\\approx38.12\\,\\mathrm{kW}}$.",
    "takeaway": "Find clearance volume first. Use variable properties, then distinguish work per kilogram, per cycle, and per second.",
    "simulation": {
      "title": "System schematic and state points",
      "caption": "Piston compression and expansion are isentropic. Heat enters at fixed pressure, then leaves at fixed volume. Plot coordinates follow the worked solution."
    },
    "steps": [
      {
        "id": "s1",
        "title": "Find clearance volume, compression ratio, and mass",
        "content": "Displacement is maximum volume minus minimum volume:\n$$V_2=V_1-V_d=3.3-3.0=0.3\\,\\mathrm L,\\qquad r=\\frac{3.3}{0.3}=11.$$\n\nSince $r_c=V_3/V_2=2.5$, we obtain $V_3=0.75\\,\\mathrm L$ and $V_4=V_1=3.3\\,\\mathrm L$. Air mass follows\n$$m=\\frac{p_1V_1}{RT_1}=\\frac{95(0.0033)}{0.287049(300.15)}\\approx0.0036387\\,\\mathrm{kg}.$$",
        "formulaSources": [
          {
            "label": "Chapter 9 Moran.pptx",
            "note": "Displacement, compression ratio, and cutoff definitions follow the lecture."
          },
          {
            "label": "CoolProp: ideal-gas properties",
            "note": "Supplemental ideal-gas properties with temperature-dependent heat capacities; only h, u, and s differences are used. The values supplement the lecturer’s tables and aren't an official answer key."
          }
        ],
        "checkpoint": {
          "prompt": "What is the denominator of the compression ratio?",
          "options": [
            {
              "id": "a",
              "label": "$0.3\\,\\mathrm L$, the clearance volume",
              "feedback": "Correct. The ratio compares maximum with minimum volume."
            },
            {
              "id": "b",
              "label": "$3.0\\,\\mathrm L$, the displacement",
              "feedback": "Displacement is a difference, not the minimum volume."
            }
          ]
        }
      },
      {
        "id": "s2",
        "title": "Find compression-exit temperature from entropy",
        "content": "For an ideal gas with $c_v(T)$, the volume form of the isentropic relation is\n$$\\int_{T_1}^{T_2}\\frac{c_v(T)}{T}\\,dT=R\\ln\\frac{V_1}{V_2}=R\\ln11.$$\n\nVariable-property evaluation gives $T_2\\approx755.72\\,\\mathrm K$. From $pV=mRT$,\n$$p_2=p_1r\\frac{T_2}{T_1}\\approx2631.10\\,\\mathrm{kPa}.$$\n\nThe lecture uses relative-volume tables $v_r$ for an equivalent calculation. Supplemental ideal-gas properties fill the gap left by the missing full table.",
        "formulaSources": [
          {
            "label": "Chapter 9 Moran.pptx",
            "note": "Variable-property isentropic compression follows the source model; the relative-volume table method is equivalent."
          },
          {
            "label": "CoolProp: ideal-gas properties",
            "note": "Supplemental ideal-gas properties with temperature-dependent heat capacities; only h, u, and s differences are used. The values supplement the lecturer’s tables and aren't an official answer key."
          }
        ],
        "rationale": {
          "whyThisMethod": "Temperature rises far above room temperature, and the prompt explicitly rules out constant heat capacities."
        }
      },
      {
        "id": "s3",
        "title": "Find the heating and expansion endpoints",
        "content": "Heating 2→3 occurs at fixed pressure, so\n$$T_3=T_2\\frac{V_3}{V_2}=2.5T_2\\approx1889.29\\,\\mathrm K,\\qquad p_3=p_2.$$\n\nIsentropic expansion 3→4 has $V_4/V_3=11/2.5=4.4$ and satisfies\n$$\\int_{T_3}^{T_4}\\frac{c_v(T)}{T}\\,dT=-R\\ln4.4.$$\n\nThe result is $T_4\\approx1191.76\\,\\mathrm K$ and $p_4=p_1T_4/T_1\\approx377.20\\,\\mathrm{kPa}$. Plot these states with two isentropic curves, one horizontal line, and one vertical line.",
        "formulaSources": [
          {
            "label": "Chapter 9 Moran.pptx",
            "note": "Cutoff and expansion relations follow the source Diesel model; coordinates are calculated for this problem."
          },
          {
            "label": "CoolProp: ideal-gas properties",
            "note": "Supplemental ideal-gas properties with temperature-dependent heat capacities; only h, u, and s differences are used. The values supplement the lecturer’s tables and aren't an official answer key."
          }
        ]
      },
      {
        "id": "s4",
        "title": "Calculate heat, work, and efficiency",
        "content": "Fixed-pressure heat input uses an enthalpy difference. Fixed-volume heat rejection uses an internal-energy difference:\n$$q_{in}=h_3-h_2\\approx1340.41\\,\\mathrm{kJ/kg},$$\n$$q_{out}=u_4-u_1\\approx711.85\\,\\mathrm{kJ/kg}.$$\n\nThe cycle balance gives $w_{net}=628.56\\,\\mathrm{kJ/kg}$. With the air mass found earlier,\n$$W_{net}=mw_{net}\\approx2.2871\\,\\mathrm{kJ/cycle},\\qquad\\eta=\\frac{628.56}{1340.41}\\approx46.89\\%.$$",
        "formulaSources": [
          {
            "label": "Chapter 9 Moran.pptx",
            "note": "Diesel cycle heat and efficiency follow the source energy balances."
          },
          {
            "label": "CoolProp: ideal-gas properties",
            "note": "Supplemental ideal-gas properties with temperature-dependent heat capacities; only h, u, and s differences are used. The values supplement the lecturer’s tables and aren't an official answer key."
          }
        ]
      },
      {
        "id": "s5",
        "title": "Convert cycle work to four-stroke power",
        "content": "A four-stroke engine completes one cycle every two shaft revolutions. Thus cycle frequency is\n$$f=\\frac{2000}{2(60)}=16.667\\,\\mathrm{cycles/s}.$$\n\nPower for the stated engine volume is\n$$\\dot W=W_{net}f\\approx2.2871(16.667)=38.12\\,\\mathrm{kW}.$$\n\nCheck the units:$\\mathrm{kJ/s}=\\mathrm{kW}$. Using 2000/60 would double the result by omitting the two revolutions per cycle.",
        "formulaSources": [
          {
            "label": "Chapter 9 Moran.pptx",
            "note": "The four-stroke sequence follows the lecture; power follows cycle work and the given shaft speed."
          }
        ]
      }
    ],
    "exam": {
      "term": "UP3"
    },
    "tags": [
      "m08",
      "up3",
      "essay"
    ],
    "simulations": [
      {
        "id": "termo-2025-up3-q1-pv",
        "title": "Diesel cycle from the exam data",
        "caption": "Isentropic curves use ideal-air properties with variable heat capacities. Volume is in liters for the stated engine; enclosed area represents work per cycle."
      }
    ]
  },
  "termo-2025-up3-q2": {
    "title": "Brayton cycle with 90% turbine efficiency",
    "source": "UP3 2025 · Problem 2",
    "sourceNotes": [
      "The photo prints m²/s for volumetric flow. Volume/time would require m³/s, but none of the four targets needs that value. The solution doesn't silently change it.",
      "Results use supplemental ideal-air properties with variable heat capacities."
    ],
    "known": "The compressor follows an ideal process, but the turbine produces less work than isentropic expansion to the same exit pressure.",
    "assumptions": [
      "Steady flow; ideal air with variable heat capacities.",
      "The compressor is isentropic; the turbine is adiabatic with $\\eta_t=0.90$. This specific statement qualifies the opening use of ideal.",
      "No pressure loss in heater or cooler; kinetic and potential energy are neglected."
    ],
    "statement": "Air enters the compressor at 100 kPa and 32 °C. Compressor exit pressure is 1011 kPa; turbine inlet temperature is 1207 °C. Only the turbine departs from ideal behavior, with 90% isentropic efficiency. The source also gives a volumetric-flow value of 3 with printed units $m^2/s$.\n\na. Draw the $T-s$ diagram. b. Find thermal efficiency. c. Find the back-work ratio. d. Find net work per kilogram of fluid.",
    "given": [
      "Exam: $p_1=p_4=100\\,\\mathrm{kPa}$, $T_1=305.15\\,\\mathrm K$, $p_2=p_3=1011\\,\\mathrm{kPa}$, $T_3=1480.15\\,\\mathrm K$, $\\eta_t=0.90$.",
      "Printed volumetric flow is $3\\,\\mathrm{m^2/s}$, which isn't volume/time. All requested targets are specific quantities or ratios, so this value is unnecessary.",
      "Supplemental properties: ideal air with temperature-dependent $c_p(T)$."
    ],
    "asked": "a. The $T-s$ diagram. b. $\\eta$. c. $bwr=w_c/w_t$. d. $w_{net}$ in kJ/kg.",
    "finalAnswer": "a. The diagram separates 4s from actual state 4. b. $\\boxed{\\eta\\approx38.23\\%}$. c. $\\boxed{bwr\\approx0.4233}$, or 42.33%. d. $\\boxed{w_{net}\\approx390.08\\,\\mathrm{kJ/kg}}$.",
    "takeaway": "An actual turbine produces less work. Back-work ratio uses actual turbine work in its denominator.",
    "simulation": {
      "title": "System schematic and state points",
      "caption": "State 1 enters the compressor,2 leaves it,3 enters the turbine, and 4 leaves the actual turbine. State 4s is the isentropic reference at 100 kPa."
    },
    "steps": [
      {
        "id": "s1",
        "title": "Mark ideal and actual paths",
        "content": "On $T-s$, compression 1→2 rises vertically because $s_2=s_1$. Heating 2→3 follows the high pressure. Ideal expansion 3→4s drops vertically, but the actual turbine ends at 4 with $s_4>s_3$.\n\nCooling 4→1 occurs at low pressure. The pressure ratio is $r_p=1011/100=10.11$. The actual-turbine connector marks endpoints only; its detailed path isn't given.",
        "formulaSources": [
          {
            "label": "Chapter 9 Moran.pptx",
            "note": "Brayton arrangement and turbine irreversibility follow the lecture."
          }
        ]
      },
      {
        "id": "s2",
        "title": "Find compression and reference expansion",
        "content": "Use the ideal-gas relation with variable properties:\n$$s^\\circ(T_2)-s^\\circ(T_1)=R\\ln10.11,$$\n$$s^\\circ(T_{4s})-s^\\circ(T_3)=R\\ln(1/10.11).$$\n\nSupplemental properties give $T_2\\approx585.27\\,\\mathrm K$ and $T_{4s}\\approx834.83\\,\\mathrm K$. Enthalpy differences give\n$$w_c=h_2-h_1\\approx286.27\\,\\mathrm{kJ/kg},\\quad w_{t,s}=h_3-h_{4s}\\approx751.50\\,\\mathrm{kJ/kg}.$$",
        "formulaSources": [
          {
            "label": "Chapter 9 Moran.pptx",
            "note": "Isentropic relations and enthalpy differences follow the course Brayton example."
          },
          {
            "label": "CoolProp: ideal-gas properties",
            "note": "Supplemental ideal-gas properties with temperature-dependent heat capacities; only h, u, and s differences are used. The values supplement the lecturer’s tables and aren't an official answer key."
          }
        ]
      },
      {
        "id": "s3",
        "title": "Apply turbine efficiency to work",
        "content": "Turbine efficiency compares actual work with ideal work:\n$$\\eta_t=\\frac{h_3-h_4}{h_3-h_{4s}},\\qquad w_t=0.90(751.50)=676.35\\,\\mathrm{kJ/kg}.$$\n\nState 4 has $T_4\\approx902.29\\,\\mathrm K$, hotter than 4s. The air retains energy that did not become work. Don't divide ideal work by 0.90; that would make the actual turbine outperform the ideal one.",
        "formulaSources": [
          {
            "label": "Chapter 9 Moran.pptx",
            "note": "Turbine efficiency and its actual-work relation follow the lecture."
          },
          {
            "label": "CoolProp: ideal-gas properties",
            "note": "Supplemental ideal-gas properties with temperature-dependent heat capacities; only h, u, and s differences are used. The values supplement the lecturer’s tables and aren't an official answer key."
          }
        ],
        "checkpoint": {
          "prompt": "At the same exit pressure, how does actual state 4 compare with 4s?",
          "options": [
            {
              "id": "a",
              "label": "It has a higher temperature",
              "feedback": "Correct. The actual turbine converts less enthalpy into work."
            },
            {
              "id": "b",
              "label": "It has a lower temperature",
              "feedback": "A lower temperature would give more work than the isentropic reference."
            }
          ]
        }
      },
      {
        "id": "s4",
        "title": "Calculate the three performance measures",
        "content": "The heater adds $q_{in}=h_3-h_2\\approx1020.30\\,\\mathrm{kJ/kg}$. Therefore,\n$$w_{net}=w_t-w_c\\approx390.08\\,\\mathrm{kJ/kg},$$\n$$\\eta=\\frac{390.08}{1020.30}\\approx38.23\\%,\\qquad bwr=\\frac{286.27}{676.35}\\approx0.4233.$$\n\nAbout 42.33% of turbine work returns to the compressor. Check energy:$q_{out}=h_4-h_1\\approx630.22\\,\\mathrm{kJ/kg}$, and $q_{in}-q_{out}=w_{net}$. Volumetric flow doesn't enter these results.",
        "formulaSources": [
          {
            "label": "Chapter 9 Moran.pptx",
            "note": "Efficiency, back-work ratio, and net-work definitions follow the source."
          },
          {
            "label": "CoolProp: ideal-gas properties",
            "note": "Supplemental ideal-gas properties with temperature-dependent heat capacities; only h, u, and s differences are used. The values supplement the lecturer’s tables and aren't an official answer key."
          }
        ]
      }
    ],
    "exam": {
      "term": "UP3"
    },
    "tags": [
      "m08",
      "up3",
      "essay"
    ],
    "simulations": [
      {
        "id": "termo-2025-up3-q2-ts",
        "title": "Brayton: ideal and actual expansion",
        "caption": "Entropy is relative to state 1. Heating and cooling curves follow fixed pressures. The dashed 3-to-4 connector marks actual turbine endpoints; the internal process path is unknown."
      }
    ]
  },
  "termo-2025-up3-q3": {
    "title": "Rankine cycle with 440 °C reheat",
    "source": "UP3 2025 · Problem 3",
    "sourceNotes": [
      "The calculation uses supplemental IAPWS-IF97 properties and an incompressible pump model. Interpolating course tables can produce small rounding differences."
    ],
    "known": "Water passes through two turbines with a reheater between them. Both turbines and the pump follow an isentropic model.",
    "assumptions": [
      "Steady flow; negligible kinetic- and potential-energy changes.",
      "Turbines and pump are adiabatic and reversible; heat transfer occurs at fixed pressure.",
      "The condenser releases saturated liquid. The pump uses an incompressible-liquid approximation.",
      "Pressure losses in pipes and heat exchangers are neglected."
    ],
    "statement": "Steam enters the high-pressure turbine at $10\\,\\mathrm{MPa}$ and $480^\\circ\\mathrm C$. Condenser pressure is $6\\,\\mathrm{kPa}$. Steam expands to $0.7\\,\\mathrm{MPa}$, then reheats to $440^\\circ\\mathrm C$.\n\na. Draw the cycle on a $T-s$ diagram. b. Find total heat input through the boiler, superheater, and reheater per kilogram of steam.",
    "given": [
      "From the exam: $p_1=10\\,\\mathrm{MPa}$, $T_1=480^\\circ\\mathrm C$, $p_2=p_3=0.7\\,\\mathrm{MPa}$, $p_4=p_5=6\\,\\mathrm{kPa}$.",
      "From the exam: $T_3=440^\\circ\\mathrm C$. Analysis basis: $1\\,\\mathrm{kg}$ of steam.",
      "Supplemental properties: IAPWS-IF97, listed in the steps that use them. The exam sheet doesn't include a full steam table."
    ],
    "asked": "The $T-s$ diagram and total heat input per kilogram of steam.",
    "finalAnswer": "a. Use the state sequence $1\\to2\\to3\\to4\\to5\\to6\\to1$ described above.\n\nb. $\\boxed{q_{in}\\approx3829.57\\,\\mathrm{kJ/kg}}$.",
    "takeaway": "Don't count only boiler heat. The reheater adds heat along a separate path.",
    "simulation": {
      "title": "System schematic and state points",
      "caption": "Device order: boiler → high-pressure turbine → reheater → low-pressure turbine → condenser → pump. States 1 to 6 follow the solution definitions. Property-diagram lines describe thermodynamic processes, not spatial pipe paths."
    },
    "steps": [
      {
        "id": "s1",
        "title": "Number six states and draw the cycle",
        "content": "We add two state points for reheat. The order is: 1 high-pressure turbine inlet, 2 its outlet, 3 reheater outlet, 4 low-pressure turbine outlet, 5 condenser outlet, and 6 pump outlet.\n\nOn the $T-s$ diagram, $1\\to2$ and $3\\to4$ drop vertically because entropy stays fixed. Path $2\\to3$ heats at $0.7\\,\\mathrm{MPa}$. Path $4\\to5$ rejects heat at $6\\,\\mathrm{kPa}$; $5\\to6$ raises pressure; $6\\to1$ adds heat at $10\\,\\mathrm{MPa}$.",
        "formulaSources": [
          {
            "label": "UP 3 MS2103 Sem 1 20252026.pdf",
            "note": "Problem data and reheat arrangement follow the exam; this step defines the six-state numbering."
          },
          {
            "label": "Copy of Chapter Applic Termo 1 (1).pdf",
            "note": "The basic Rankine model is extended with a second turbine and reheater; this isn't a copied reheat diagram."
          }
        ],
        "hint": "Give each device one inlet and one outlet."
      },
      {
        "id": "s2",
        "title": "Find the high-pressure turbine states",
        "content": "At state 1, $p_1=10\\,\\mathrm{MPa}$ and $T_1=480^\\circ\\mathrm C$. Supplemental IAPWS-IF97 properties give\n$$h_1=3322.89\\,\\mathrm{kJ/kg},\\qquad s_1=6.53096\\,\\mathrm{kJ/(kg\\,K)}.$$\n\nThe high-pressure turbine is isentropic, so $s_2=s_1$. With $p_2=0.7\\,\\mathrm{MPa}$, we obtain $h_2=2685.62\\,\\mathrm{kJ/kg}$. Pressure alone doesn't fix state 2; we still need a second independent property.",
        "formulaSources": [
          {
            "label": "Copy of Chapter Applic Termo 1 (1).pdf",
            "note": "Isentropic expansion and enthalpy differences follow the source model."
          },
          {
            "label": "CoolProp: IAPWS-IF97 steam/water",
            "note": "Supplemental water/steam properties use IAPWS-IF97. Balances and problem data follow the course sources."
          }
        ],
        "checkpoint": {
          "prompt": "Which property stays fixed across an ideal turbine?",
          "options": [
            {
              "id": "a",
              "label": "Specific entropy",
              "feedback": "Correct. The turbine produces work as enthalpy falls at fixed entropy."
            },
            {
              "id": "b",
              "label": "Specific enthalpy",
              "feedback": "Constant enthalpy fits an adiabatic valve, not a work-producing turbine."
            }
          ]
        }
      },
      {
        "id": "s3",
        "title": "Find the liquid state and pump work",
        "content": "The condenser releases saturated liquid at $6\\,\\mathrm{kPa}$. Supplemental values are $h_5=151.494\\,\\mathrm{kJ/kg}$ and $v_5=0.00100645\\,\\mathrm{m^3/kg}$.\n\nFor nearly incompressible liquid,\n$$w_p\\simeq v_5(p_6-p_5)=0.00100645(10000-6)=10.0584\\,\\mathrm{kJ/kg}.$$\n\nThus $h_6=h_5+w_p=161.552\\,\\mathrm{kJ/kg}$. Check the units: $\\mathrm{kPa\\,m^3/kg}=\\mathrm{kJ/kg}$.\n\nFull isentropic IAPWS-IF97 liquid properties give $h_6=161.51807\\,\\mathrm{kJ/kg}$ and $w_p=10.02408\\,\\mathrm{kJ/kg}$. The next steps and graph use these values. The earlier approximation differs by only 0.03436 kJ/kg.",
        "formulaSources": [
          {
            "label": "Copy of Chapter Applic Termo 1 (1).pdf",
            "note": "The pump balance uses the incompressible-liquid approximation; the source expresses pump work as an enthalpy rise."
          },
          {
            "label": "CoolProp: IAPWS-IF97 steam/water",
            "note": "Supplemental water/steam properties use IAPWS-IF97. Balances and problem data follow the course sources."
          }
        ],
        "rationale": {
          "whyThisMethod": "The pump handles liquid, so its pressure rise needs much less work than the steam turbine produces."
        }
      },
      {
        "id": "s4",
        "title": "Add both heat inputs",
        "content": "The reheater sets state 3 at $0.7\\,\\mathrm{MPa}$ and $440^\\circ\\mathrm C$. The supplemental property is $h_3=3353.81\\,\\mathrm{kJ/kg}$.\n\nFor a steady device without shaft work or kinetic-energy change, the energy balance gives $q=h_{out}-h_{in}$. Therefore,\n$$q_{in}=(h_1-h_6)+(h_3-h_2)=3829.57\\,\\mathrm{kJ/kg}.$$\n\nThis value is heat per kilogram, not a heat-transfer rate in kW. We need mass flow to calculate that rate.",
        "formulaSources": [
          {
            "label": "UP 3 MS2103 Sem 1 20252026.pdf",
            "note": "The source says rate but specifies kJ/kg; the solution retains the per-kilogram basis."
          },
          {
            "label": "Copy of Chapter Applic Termo 1 (1).pdf",
            "note": "The two enthalpy rises extend the source boiler balance."
          },
          {
            "label": "CoolProp: IAPWS-IF97 steam/water",
            "note": "Supplemental water/steam properties use IAPWS-IF97. Balances and problem data follow the course sources."
          }
        ]
      }
    ],
    "exam": {
      "term": "UP3"
    },
    "tags": [
      "m07",
      "up3",
      "essay"
    ],
    "simulations": [
      {
        "id": "termo-2025-up3-q3-ts",
        "title": "Six states of the reheat Rankine cycle",
        "caption": "Curves use IAPWS-IF97 at the stated pressures and temperatures. Both expansions and the pump are isentropic; all three heat-transfer paths have fixed pressure. Fullscreen helps distinguish the nearby states 5 and 6."
      }
    ]
  },
  "termo-2025-up3-q4": {
    "title": "R134a refrigerator and the effect of leakage",
    "source": "UP3 2025 · Problem 4",
    "sourceNotes": [
      "State data match the heat-pump example on Ch 10 pp.21 to 22. Capacity and COP are recalculated for refrigeration."
    ],
    "known": "R134a enters the compressor as saturated vapor. After condensation, it crosses an expansion valve and absorbs heat in the evaporator.",
    "assumptions": [
      "Each device operates steadily with negligible kinetic- and potential-energy changes.",
      "The compressor is adiabatic. The valve is adiabatic with no work, so $h_4=h_3$.",
      "Condenser and evaporator pressure losses are neglected in the baseline calculation.",
      "The leakage discussion separates a fixed-state mathematical comparison from state changes in a real machine."
    ],
    "statement": "A refrigerator uses R134a. Saturated vapor enters the compressor at $-8^\\circ\\mathrm C$ and leaves at $10\\,\\mathrm{bar}$, $50^\\circ\\mathrm C$. Saturated liquid leaves the condenser, and refrigerant mass flow is $0.2\\,\\mathrm{kg/s}$.\n\na. Find compressor power. b. Find compressor isentropic efficiency. c. Find capacity in refrigeration tons, using $1\\,\\mathrm{ton}=211\\,\\mathrm{kJ/min}$. d. Find COP. e. Explain how a leak that reduces mass flow affects compressor work and refrigerant states.",
    "given": [
      "Exam: R134a; $T_1=-8^\\circ\\mathrm C$, saturated vapor; $p_2=p_3=10\\,\\mathrm{bar}$; $T_2=50^\\circ\\mathrm C$; state 3 saturated liquid.",
      "Exam: $\\dot m=0.2\\,\\mathrm{kg/s}$; $1\\,\\mathrm{ton}=211\\,\\mathrm{kJ/min}$.",
      "Course table, Ch 10 p.22: $h_1=242.54$, $h_2=280.19$, $h_3=105.29$, $h_{2s}=274.18\\,\\mathrm{kJ/kg}$; $s_1=0.9239\\,\\mathrm{kJ/(kg\\,K)}$, $p_1=2.1704\\,\\mathrm{bar}$."
    ],
    "asked": "a. $\\dot W_c$; b. $\\eta_c$; c. refrigeration capacity; d. $COP_R$; e. leakage effects.",
    "finalAnswer": "a. $\\boxed{\\dot W_c=7.53\\,\\mathrm{kW}}$. b. $\\boxed{\\eta_c\\approx84.04\\%}$. c. $\\boxed{\\dot Q_L=27.45\\,\\mathrm{kW}=7.806\\,\\mathrm{ton}}$. d. $\\boxed{COP_R\\approx3.645}$.\n\ne. At fixed states, power and capacity decrease with mass flow. Real leakage can alter states and weaken compressor cooling; the available data don't fix a new COP.",
    "takeaway": "Use evaporator heat for refrigerator COP. When flow changes, check whether the states change too.",
    "simulation": {
      "title": "System schematic and state points",
      "caption": "State 1 enters the compressor, 2 leaves it, 3 leaves the condenser, and 4 leaves the valve. Heat enters at the evaporator and leaves at the condenser; the compressor receives work."
    },
    "steps": [
      {
        "id": "s1",
        "title": "Fix the four state properties",
        "content": "We can use the course table because its R134a states match this problem exactly. It gives $h_1=242.54$, $h_2=280.19$, and $h_3=105.29\\,\\mathrm{kJ/kg}$.\n\nThe valve produces no work and transfers negligible heat. Its energy balance leaves $h_4=h_3=105.29\\,\\mathrm{kJ/kg}$. For the ideal compressor reference, $p_{2s}=p_2$ and $s_{2s}=s_1$ give $h_{2s}=274.18\\,\\mathrm{kJ/kg}$.",
        "formulaSources": [
          {
            "label": "Chapter 10 Moran.pdf",
            "note": "The h, s, and pressure values come directly from the lecture example with identical states. That example analyzes a heat pump; this exam asks for a refrigerator."
          }
        ],
        "hint": "Keep actual state 2separate from ideal state 2s."
      },
      {
        "id": "s2",
        "title": "Find compressor power and efficiency",
        "content": "The steady adiabatic compressor balance gives $\\dot W_c=\\dot m(h_2-h_1)$. Hence,\n$$\\dot W_c=0.2(280.19-242.54)=7.53\\,\\mathrm{kW}.$$\n\nIdeal work is smaller than actual work:\n$$\\eta_c=\\frac{h_{2s}-h_1}{h_2-h_1}=\\frac{274.18-242.54}{280.19-242.54}=0.8404.$$\n\nThe result, 84.04%, lies between zero and one.",
        "formulaSources": [
          {
            "label": "Chapter 10 Moran.pdf",
            "note": "The source gives the compressor power and efficiency equations; substitution uses the exam data."
          }
        ]
      },
      {
        "id": "s3",
        "title": "Find refrigeration capacity and COP",
        "content": "The evaporator absorbs heat from the cold space:\n$$\\dot Q_L=\\dot m(h_1-h_4)=0.2(242.54-105.29)=27.45\\,\\mathrm{kW}.$$\n\nConverting capacity gives\n$$\\frac{27.45(60)}{211}=7.806\\,\\mathrm{ton},\\qquad COP_R=\\frac{27.45}{7.53}=3.645.$$\n\nWatch the COP definition. Heat-pump COP uses condenser heat, so it differs from the refrigerator COP requested here.",
        "formulaSources": [
          {
            "label": "Chapter 10 Moran.pdf",
            "note": "Evaporator balance and refrigerator COP; state data remain the same even though p.22 calculates heat-pump COP."
          },
          {
            "label": "UP 3 MS2103 Sem 1 20252026.pdf",
            "note": "The exam gives 1 ton = 211 kJ/min."
          }
        ],
        "checkpoint": {
          "prompt": "Which heat rate belongs in the numerator of $COP_R$?",
          "options": [
            {
              "id": "a",
              "label": "Heat absorbed by the evaporator",
              "feedback": "Correct. A refrigerator removes heat from the cold space."
            },
            {
              "id": "b",
              "label": "Heat rejected by the condenser",
              "feedback": "That heat transfer is the heat-pump COP numerator."
            }
          ]
        }
      },
      {
        "id": "s4",
        "title": "Check the cycle energy balance",
        "content": "The condenser rejects\n$$\\dot Q_H=\\dot m(h_2-h_3)=34.98\\,\\mathrm{kW}.$$\n\nCross-check: $\\dot Q_H=\\dot Q_L+\\dot W_c=27.45+7.53$. The balance closes. The relation $COP_{HP}=COP_R+1$ also gives $4.645$, matching the course heat-pump example after rounding.",
        "formulaSources": [
          {
            "label": "Chapter 10 Moran.pdf",
            "note": "The check uses source condenser data and the cycle balance; it doesn't copy heat-pump COP into the refrigerator answer."
          }
        ]
      },
      {
        "id": "s5",
        "title": "Separate two leakage effects",
        "content": "If states 1 to 4stay fixed, both $\\dot Q_L$ and $\\dot W_c$ fall in proportion to $\\dot m$. COP stays unchanged in this limited comparison.\n\nIn a real machine, a leak also changes evaporator pressure, superheat, and flow into the compressor. Refrigerant cooling of the motor can weaken, and discharge temperature can rise. We can't determine actual power or COP from lower mass flow alone. We need the new states and compressor characteristics.",
        "formulaSources": [
          {
            "label": "UP 3 MS2103 Sem 1 20252026.pdf",
            "note": "Subpart e asks about leakage. The continuation photo supplies subpart e for package 2024. Flow-rate and state effects are distinguished as conditional analyses."
          },
          {
            "label": "Chapter 10 Moran.pdf",
            "note": "The lecture covers real states and compressors; leakage isn't assigned one numerical outcome without new data."
          }
        ]
      }
    ],
    "exam": {
      "term": "UP3"
    },
    "tags": [
      "m09",
      "up3",
      "essay"
    ],
    "simulations": [
      {
        "id": "termo-2025-up3-q4-ph",
        "title": "Refrigerant states on a p-h diagram",
        "caption": "Coordinates use the Chapter 10 property table, not new example data. The dashed compressor line connects endpoints only; the valve preserves enthalpy, while evaporator and condenser preserve pressure."
      }
    ]
  }
};
