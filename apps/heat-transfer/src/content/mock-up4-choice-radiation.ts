import type { UasChoiceSeed } from './mock-up4-choice-shared';

/** New UAS practice questions; historical references document patterns only. */
export const radiationChoiceSeeds: UasChoiceSeed[] = [
  {
    "number": 1,
    "module": 14,
    "difficulty": "dasar",
    "points": 2,
    "demand": "reasoning",
    "correct": "b",
    "diagram": "surface",
    "id": {
      "title": "Emisi saat setimbang",
      "prompt": "Permukaan opak dengan $\\varepsilon>0$ berada dalam ruang tertutup yang seluruh dindingnya bersuhu sama dengan permukaan itu. Detektor tetap membaca radiasi yang keluar, tetapi perpindahan panas radiasi netonya nol. Apa penjelasannya?",
      "options": [
        {
          "label": "Permukaan berhenti memancarkan radiasi; detektor pasti keliru.",
          "feedback": "Suhu di atas nol mutlak tetap menghasilkan emisi. Kesetimbangan hanya menuntut pertukaran neto nol."
        },
        {
          "label": "Permukaan tetap memancarkan radiasi; radiasi keluar total $J$ seimbang dengan iradiasi $G$.",
          "feedback": "Radiasi keluar dan radiasi datang saling mengimbangi, sehingga radiasi neto nol meskipun emisi tetap ada."
        },
        {
          "label": "Udara di dalam ruang menghasilkan seluruh radiasi yang terukur.",
          "feedback": "Radiasi tidak memerlukan udara. Data soal tidak memberi dasar untuk menganggap gas sebagai satu-satunya sumber."
        },
        {
          "label": "Setiap radiasi yang keluar pasti menurunkan suhu permukaan.",
          "feedback": "Suhu tidak harus turun jika energi yang masuk menyeimbangkan energi yang keluar."
        }
      ],
      "hint": "Bedakan radiasi yang keluar dari selisih radiasi keluar dan masuk.",
      "explanation": "Pada kesetimbangan, $J=G$ sehingga $q_{\\mathrm{rad}}^{\\prime\\prime}=J-G=0$. Permukaan tetap memancarkan radiasi pada suhu $T>0$.",
      "known": "Permukaan opak dengan emisivitas positif dan seluruh lingkungan tertutupnya berada pada suhu yang sama, pada kesetimbangan termal.",
      "asked": "Jelaskan mengapa detektor membaca radiasi keluar ketika pertukaran radiasi neto nol.",
      "given": [
        "$T_s=T_{\\mathrm{sur}}>0\\,\\mathrm{K}$; suhu seragam berasal dari kondisi soal.",
        "Permukaan opak memiliki emisivitas positif. Detektor membaca radiasi keluar; laju panas radiasi neto nol."
      ],
      "assumptions": [
        "Permukaan opak; radiasi tidak menembusnya.",
        "Ruang berada pada kesetimbangan termal, tanpa sumber radiasi luar pada suhu lain."
      ],
      "diagramCaption": "$G$ masuk ke permukaan, sedangkan $J$ keluar. Kedua arah tetap ada saat suhunya setimbang.",
      "steps": [
        {
          "title": "Pisahkan emisi dan pertukaran neto",
          "content": "Emisi $E$ merupakan radiasi yang permukaan hasilkan. Radiasi keluar total $J$ juga dapat memuat pantulan. Neraca radiasi per luas adalah $$q_{\\mathrm{rad}}^{\\prime\\prime}=J-G.$$",
          "formulaSources": [
            {
              "label": "MS3103_PindahPanasMassa-14-2024.pdf",
              "url": "https://drive.google.com/file/d/1Km_DDAlEDRP2WwcxUHOIftPFiUJlKuUi/view",
              "pages": [
                8
              ],
              "note": "Hubungan J, E, G, dan fluks neto tertulis pada slide 15; pemisahan besaran mengikuti hubungan itu."
            }
          ]
        },
        {
          "title": "Terapkan kesetimbangan",
          "content": "Dalam ruang isotermal pada kesetimbangan, $J=G$. Maka $q_{\\mathrm{rad}}^{\\prime\\prime}=0$. Namun, $E=\\varepsilon\\sigma T^4$ tetap dapat positif. Tidak ada pertentangan antara emisi dan panas neto nol.",
          "formulaSources": [
            {
              "label": "MS3103_PindahPanasMassa-14-2024.pdf",
              "url": "https://drive.google.com/file/d/1Km_DDAlEDRP2WwcxUHOIftPFiUJlKuUi/view",
              "pages": [
                16,
                20,
                21
              ],
              "note": "Hukum Stefan-Boltzmann dan argumen kesetimbangan rongga mendasari kesimpulan; hasil nol berasal dari neraca."
            }
          ]
        }
      ],
      "conclusion": "Emisi tetap berlangsung; radiasi datang dan keluar seimbang.",
      "takeaway": "Panas neto nol tidak berarti setiap laju pertukaran energi bernilai nol.",
      "topic": "Proses dan sifat radiasi",
      "sources": [
        {
          "label": "MS3103_PindahPanasMassa-14-2024.pdf",
          "url": "https://drive.google.com/file/d/1Km_DDAlEDRP2WwcxUHOIftPFiUJlKuUi/view",
          "pages": [
            8
          ],
          "note": "Hubungan J, E, G, dan fluks neto tertulis pada slide 15; pemisahan besaran mengikuti hubungan itu."
        },
        {
          "label": "MS3103_PindahPanasMassa-14-2024.pdf",
          "url": "https://drive.google.com/file/d/1Km_DDAlEDRP2WwcxUHOIftPFiUJlKuUi/view",
          "pages": [
            16,
            20,
            21
          ],
          "note": "Hukum Stefan-Boltzmann dan argumen kesetimbangan rongga mendasari kesimpulan; hasil nol berasal dari neraca."
        },
        {
          "label": "UP1_Perpan_PG_2024.pdf",
          "url": "https://drive.google.com/file/d/1aber6SW5ThoW0OEh6Gfs5hYekLHMohFt/view",
          "pages": [
            6
          ],
          "note": "Acuan pola saja: UP-1 2024 soal 22, menilai pernyataan tentang radiasi permukaan. Soal latihan ini baru, bukan soal atau kunci UAS resmi."
        }
      ]
    },
    "en": {
      "title": "Emission at equilibrium",
      "prompt": "An opaque surface with $\\varepsilon>0$ sits inside a closed enclosure whose walls all have the same temperature as the surface. A detector still records outgoing radiation, but the net radiative heat transfer is zero. What explains the observation?",
      "options": [
        {
          "label": "The surface stops emitting radiation, so the detector must be wrong.",
          "feedback": "A temperature above absolute zero still permits emission. Equilibrium requires zero net exchange, not zero emission."
        },
        {
          "label": "The surface keeps emitting, while total outgoing radiation $J$ balances irradiation $G$.",
          "feedback": "Outgoing and incoming radiation balance, so net radiation is zero while emission continues."
        },
        {
          "label": "The air inside the enclosure produces all the measured radiation.",
          "feedback": "Radiation does not require air. The stated data do not identify the gas as the only source."
        },
        {
          "label": "Any outgoing radiation must lower the surface temperature.",
          "feedback": "The temperature need not fall when incoming energy balances outgoing energy."
        }
      ],
      "hint": "Distinguish outgoing radiation from the difference between outgoing and incoming radiation.",
      "explanation": "At equilibrium, $J=G$, so $q_{\\mathrm{rad}}^{\\prime\\prime}=J-G=0$. The surface still emits at a temperature $T>0$.",
      "known": "An opaque surface with positive emissivity and all parts of its closed surroundings share one temperature at thermal equilibrium.",
      "asked": "Explain why the detector records outgoing radiation when net radiative exchange is zero.",
      "given": [
        "$T_s=T_{\\mathrm{sur}}>0\\,\\mathrm{K}$; the uniform temperature is stated in the question.",
        "The opaque surface has positive emissivity. The detector records outgoing radiation; the net radiative heat rate is zero."
      ],
      "assumptions": [
        "The surface is opaque, so radiation does not pass through it.",
        "The enclosure is in thermal equilibrium, without an external radiation source at another temperature."
      ],
      "diagramCaption": "$G$ enters the surface and $J$ leaves it. Both directions remain present at thermal equilibrium.",
      "steps": [
        {
          "title": "Separate emission from net exchange",
          "content": "Emission $E$ is radiation produced by the surface. Total outgoing radiation $J$ may also include reflection. The radiation balance per unit area is $$q_{\\mathrm{rad}}^{\\prime\\prime}=J-G.$$",
          "formulaSources": [
            {
              "label": "MS3103_PindahPanasMassa-14-2024.pdf",
              "url": "https://drive.google.com/file/d/1Km_DDAlEDRP2WwcxUHOIftPFiUJlKuUi/view",
              "pages": [
                8
              ],
              "note": "The relations among J, E, G, and net flux appear on slide 15; the distinction follows those relations."
            }
          ]
        },
        {
          "title": "Apply equilibrium",
          "content": "In an isothermal enclosure at equilibrium, $J=G$. Thus, $q_{\\mathrm{rad}}^{\\prime\\prime}=0$. However, $E=\\varepsilon\\sigma T^4$ can remain positive. Emission and zero net heat transfer are consistent.",
          "formulaSources": [
            {
              "label": "MS3103_PindahPanasMassa-14-2024.pdf",
              "url": "https://drive.google.com/file/d/1Km_DDAlEDRP2WwcxUHOIftPFiUJlKuUi/view",
              "pages": [
                16,
                20,
                21
              ],
              "note": "The Stefan-Boltzmann law and the cavity-equilibrium argument support the conclusion; the zero result follows from the balance."
            }
          ]
        }
      ],
      "conclusion": "Emission continues while incoming and outgoing radiation balance.",
      "takeaway": "Zero net heat transfer does not require every individual energy-transfer rate to be zero.",
      "topic": "Radiation processes and properties",
      "sources": [
        {
          "label": "MS3103_PindahPanasMassa-14-2024.pdf",
          "url": "https://drive.google.com/file/d/1Km_DDAlEDRP2WwcxUHOIftPFiUJlKuUi/view",
          "pages": [
            8
          ],
          "note": "The relations among J, E, G, and net flux appear on slide 15; the distinction follows those relations."
        },
        {
          "label": "MS3103_PindahPanasMassa-14-2024.pdf",
          "url": "https://drive.google.com/file/d/1Km_DDAlEDRP2WwcxUHOIftPFiUJlKuUi/view",
          "pages": [
            16,
            20,
            21
          ],
          "note": "The Stefan-Boltzmann law and the cavity-equilibrium argument support the conclusion; the zero result follows from the balance."
        },
        {
          "label": "UP1_Perpan_PG_2024.pdf",
          "url": "https://drive.google.com/file/d/1aber6SW5ThoW0OEh6Gfs5hYekLHMohFt/view",
          "pages": [
            6
          ],
          "note": "Pattern reference only: UP-1 2024 question 22, assessing statements about surface radiation. The question is a new practice item, not an official UAS question or key."
        }
      ]
    }
  },
  {
    "number": 2,
    "module": 14,
    "difficulty": "dasar",
    "points": 2,
    "demand": "reasoning",
    "correct": "c",
    "diagram": "surface",
    "id": {
      "title": "Lapisan yang tidak tembus radiasi",
      "prompt": "Lapisan opak menerima radiasi. Tinjau tiga pernyataan berikut untuk radiasi datang tersebut.\n\nI. $\\tau=0$.\n\nII. $\\alpha+\\rho=1$.\n\nIII. Setiap lapisan opak memiliki $\\varepsilon=1$.\n\nKombinasi mana yang benar?",
      "options": [
        {
          "label": "I saja",
          "feedback": "Sifat opak memang memberi transmisi nol, tetapi neraca energi juga mengharuskan absorpsi dan refleksi berjumlah satu."
        },
        {
          "label": "II saja",
          "feedback": "Neraca energi benar, tetapi sifat opak juga langsung memberi transmisi nol."
        },
        {
          "label": "I dan II",
          "feedback": "Tidak ada transmisi. Seluruh radiasi datang harus terserap atau terpantul; sifat opak tidak memaksa emisi benda hitam."
        },
        {
          "label": "I, II, dan III",
          "feedback": "Pernyataan III keliru. Permukaan opak dapat memantulkan sebagian radiasi dan memiliki emisivitas di bawah satu."
        }
      ],
      "hint": "Tulis pembagian radiasi datang menjadi bagian yang terserap, terpantul, dan diteruskan.",
      "explanation": "Neraca radiasi datang memberi $\\alpha+\\rho+\\tau=1$. Opak berarti $\\tau=0$, bukan $\\varepsilon=1$.",
      "known": "Lapisan tidak meneruskan radiasi pada rentang spektrum yang soal tinjau.",
      "asked": "Pilih pernyataan yang mengikuti sifat opak dan neraca radiasi datang.",
      "given": [
        "Lapisan opak pada seluruh rentang spektrum yang ditinjau.",
        "$\\alpha$, $\\rho$, dan $\\tau$ adalah fraksi energi radiasi datang."
      ],
      "assumptions": [
        "Semua fraksi memakai radiasi datang yang sama, sehingga neraca energi memakai satu dasar.",
        "Tidak ada sumber energi tambahan yang masuk dalam pembagian radiasi datang."
      ],
      "diagramCaption": "Radiasi datang terbagi menjadi absorpsi dan refleksi pada permukaan opak.",
      "steps": [
        {
          "title": "Tutup neraca radiasi datang",
          "content": "Pembagian energi memberi $$\\alpha+\\rho+\\tau=1.$$ Semua fraksi mengacu pada berkas radiasi datang yang sama.",
          "formulaSources": [
            {
              "label": "MS3103_PindahPanasMassa-14-2024.pdf",
              "url": "https://drive.google.com/file/d/1Km_DDAlEDRP2WwcxUHOIftPFiUJlKuUi/view",
              "pages": [
                7,
                8
              ],
              "note": "Neraca absorpsi, refleksi, dan transmisi tertulis pada slide 14-15."
            }
          ]
        },
        {
          "title": "Gunakan syarat opak",
          "content": "Karena $\\tau=0$, neraca menjadi $\\alpha+\\rho=1$. Tidak ada syarat yang memaksa $\\varepsilon=1$. Jadi, I dan II benar, sedangkan III salah.",
          "formulaSources": [
            {
              "label": "MS3103_PindahPanasMassa-14-2024.pdf",
              "url": "https://drive.google.com/file/d/1Km_DDAlEDRP2WwcxUHOIftPFiUJlKuUi/view",
              "pages": [
                8,
                14
              ],
              "note": "Syarat opak pada slide 15 berbeda dari sifat benda hitam pada slide 27-28; kesimpulan berasal dari perbandingan keduanya."
            }
          ]
        }
      ],
      "conclusion": "Pernyataan I dan II benar.",
      "takeaway": "Opak membatasi transmisi. Benda hitam juga harus menyerap sempurna.",
      "topic": "Proses dan sifat radiasi",
      "sources": [
        {
          "label": "MS3103_PindahPanasMassa-14-2024.pdf",
          "url": "https://drive.google.com/file/d/1Km_DDAlEDRP2WwcxUHOIftPFiUJlKuUi/view",
          "pages": [
            7,
            8
          ],
          "note": "Neraca absorpsi, refleksi, dan transmisi tertulis pada slide 14-15."
        },
        {
          "label": "MS3103_PindahPanasMassa-14-2024.pdf",
          "url": "https://drive.google.com/file/d/1Km_DDAlEDRP2WwcxUHOIftPFiUJlKuUi/view",
          "pages": [
            8,
            14
          ],
          "note": "Syarat opak pada slide 15 berbeda dari sifat benda hitam pada slide 27-28; kesimpulan berasal dari perbandingan keduanya."
        },
        {
          "label": "UP1_Perpan_PG_2024.pdf",
          "url": "https://drive.google.com/file/d/1aber6SW5ThoW0OEh6Gfs5hYekLHMohFt/view",
          "pages": [
            6
          ],
          "note": "Acuan pola saja: UP-1 2024 soal 22, memilah beberapa pernyataan sifat permukaan. Soal latihan ini baru, bukan soal atau kunci UAS resmi."
        }
      ]
    },
    "en": {
      "title": "A coating that blocks transmission",
      "prompt": "An opaque coating receives radiation. Consider three statements about that incident radiation.\n\nI. $\\tau=0$.\n\nII. $\\alpha+\\rho=1$.\n\nIII. Every opaque coating has $\\varepsilon=1$.\n\nWhich combination is correct?",
      "options": [
        {
          "label": "I only",
          "feedback": "Opacity gives zero transmission, but the energy balance also requires absorption and reflection to sum to one."
        },
        {
          "label": "II only",
          "feedback": "The energy balance is valid, but opacity also directly gives zero transmission."
        },
        {
          "label": "I and II",
          "feedback": "No radiation is transmitted. All incident radiation must be absorbed or reflected; opacity does not require blackbody emission."
        },
        {
          "label": "I, II, and III",
          "feedback": "Statement III is false. An opaque surface can reflect part of the radiation and have emissivity below one."
        }
      ],
      "hint": "Divide incident radiation into absorbed, reflected, and transmitted parts.",
      "explanation": "The incident-radiation balance gives $\\alpha+\\rho+\\tau=1$. Opaque means $\\tau=0$, not $\\varepsilon=1$.",
      "known": "The coating does not transmit radiation over the spectral range considered in the question.",
      "asked": "Select the statements that follow from opacity and the incident-radiation balance.",
      "given": [
        "The coating is opaque over the full spectral range being considered.",
        "$\\alpha$, $\\rho$, and $\\tau$ are fractions of incident radiant energy."
      ],
      "assumptions": [
        "All fractions refer to the same incident radiation, so the energy balance uses one basis.",
        "No additional energy source enters the partition of incident radiation."
      ],
      "diagramCaption": "Incident radiation splits into absorption and reflection at the opaque surface.",
      "steps": [
        {
          "title": "Close the incident-radiation balance",
          "content": "Partitioning the energy gives $$\\alpha+\\rho+\\tau=1.$$ Every fraction refers to the same incident radiation.",
          "formulaSources": [
            {
              "label": "MS3103_PindahPanasMassa-14-2024.pdf",
              "url": "https://drive.google.com/file/d/1Km_DDAlEDRP2WwcxUHOIftPFiUJlKuUi/view",
              "pages": [
                7,
                8
              ],
              "note": "The absorption, reflection, and transmission balance appears on slides 14-15."
            }
          ]
        },
        {
          "title": "Apply opacity",
          "content": "Since $\\tau=0$, the balance becomes $\\alpha+\\rho=1$. No condition forces $\\varepsilon=1$. Hence I and II are true, while III is false.",
          "formulaSources": [
            {
              "label": "MS3103_PindahPanasMassa-14-2024.pdf",
              "url": "https://drive.google.com/file/d/1Km_DDAlEDRP2WwcxUHOIftPFiUJlKuUi/view",
              "pages": [
                8,
                14
              ],
              "note": "Opacity on slide 15 differs from the blackbody properties on slides 27-28; the conclusion follows by comparing them."
            }
          ]
        }
      ],
      "conclusion": "Statements I and II are correct.",
      "takeaway": "Opacity restricts transmission. A blackbody must also absorb perfectly.",
      "topic": "Radiation processes and properties",
      "sources": [
        {
          "label": "MS3103_PindahPanasMassa-14-2024.pdf",
          "url": "https://drive.google.com/file/d/1Km_DDAlEDRP2WwcxUHOIftPFiUJlKuUi/view",
          "pages": [
            7,
            8
          ],
          "note": "The absorption, reflection, and transmission balance appears on slides 14-15."
        },
        {
          "label": "MS3103_PindahPanasMassa-14-2024.pdf",
          "url": "https://drive.google.com/file/d/1Km_DDAlEDRP2WwcxUHOIftPFiUJlKuUi/view",
          "pages": [
            8,
            14
          ],
          "note": "Opacity on slide 15 differs from the blackbody properties on slides 27-28; the conclusion follows by comparing them."
        },
        {
          "label": "UP1_Perpan_PG_2024.pdf",
          "url": "https://drive.google.com/file/d/1aber6SW5ThoW0OEh6Gfs5hYekLHMohFt/view",
          "pages": [
            6
          ],
          "note": "Pattern reference only: UP-1 2024 question 22, selecting valid statements about surface properties. The question is a new practice item, not an official UAS question or key."
        }
      ]
    }
  },
  {
    "number": 3,
    "module": 14,
    "difficulty": "dasar",
    "points": 2,
    "demand": "reasoning",
    "correct": "d",
    "diagram": "spectrum",
    "id": {
      "title": "Pisahkan pengaruh panjang gelombang dan arah",
      "prompt": "Hasil ukur pada rentang kerja menunjukkan bahwa emisivitas A tetap terhadap panjang gelombang, tetapi berubah terhadap arah. Emisivitas B tetap terhadap arah, tetapi berubah terhadap panjang gelombang. Model mana yang sesuai?",
      "options": [
        {
          "label": "A dan B sama-sama abu-abu dan difus.",
          "feedback": "Masing-masing hasil ukur masih berubah terhadap salah satu variabel; dua syarat itu belum terpenuhi sekaligus."
        },
        {
          "label": "A difus saja; B abu-abu saja.",
          "feedback": "Opsi ini menukar dua syarat: abu-abu berkaitan dengan panjang gelombang, sedangkan difus berkaitan dengan arah."
        },
        {
          "label": "A dan B harus berupa benda hitam.",
          "feedback": "Ketidakbergantungan pada satu variabel tidak memberi nilai emisivitas satu."
        },
        {
          "label": "A abu-abu tetapi tidak difus; B difus tetapi tidak abu-abu.",
          "feedback": "Data A memenuhi syarat spektral dan melanggar syarat arah. Data B menunjukkan keadaan sebaliknya."
        }
      ],
      "hint": "Uji ketergantungan pada panjang gelombang dan arah secara terpisah.",
      "explanation": "Model abu-abu memakai sifat yang tidak berubah terhadap panjang gelombang. Model difus memakai intensitas atau sifat emisi yang tidak berubah terhadap arah pada kondisi tersebut.",
      "known": "Pengukuran memisahkan variasi emisivitas terhadap panjang gelombang dan arah bagi dua permukaan.",
      "asked": "Pilih model permukaan yang sesuai dengan dua hasil ukur.",
      "given": [
        "A: emisivitas tetap terhadap panjang gelombang, tetapi berubah terhadap arah.",
        "B: emisivitas tetap terhadap arah, tetapi berubah terhadap panjang gelombang.",
        "Kedua pernyataan berlaku pada rentang kerja yang sama."
      ],
      "assumptions": [
        "Suhu dan kondisi permukaan tetap selama tiap pengukuran.",
        "Klasifikasi hanya berlaku pada rentang spektrum dan arah yang soal nyatakan."
      ],
      "diagramCaption": "Kurva spektral menunjukkan bahwa variasi terhadap panjang gelombang harus diperiksa terpisah dari variasi terhadap arah.",
      "steps": [
        {
          "title": "Uji syarat spektral",
          "content": "Pada model abu-abu, $\\varepsilon_\\lambda$ tidak bergantung pada $\\lambda$ dalam rentang model. A memenuhi syarat ini; B tidak.",
          "formulaSources": [
            {
              "label": "MS3103_PindahPanasMassa-14-2024.pdf",
              "url": "https://drive.google.com/file/d/1Km_DDAlEDRP2WwcxUHOIftPFiUJlKuUi/view",
              "pages": [
                5,
                19,
                23
              ],
              "note": "Materi membedakan ketergantungan spektral dan arah; contoh sifat spektral ada pada slide 37-38 dan 45-46."
            }
          ]
        },
        {
          "title": "Uji syarat arah",
          "content": "Pada model difus, intensitas emisi tidak bergantung pada arah. B memenuhi syarat ini, sedangkan A tidak. Tidak satu pun hasil ukur menuntut $\\varepsilon=1$.",
          "formulaSources": [
            {
              "label": "MS3103_PindahPanasMassa-14-2024.pdf",
              "url": "https://drive.google.com/file/d/1Km_DDAlEDRP2WwcxUHOIftPFiUJlKuUi/view",
              "pages": [
                10,
                14
              ],
              "note": "Hubungan emisi difus pada slide 19-20 dan sifat benda hitam pada slide 27-28 menjadi dasar pemisahan model."
            }
          ]
        }
      ],
      "conclusion": "A abu-abu tetapi tidak difus; B difus tetapi tidak abu-abu.",
      "takeaway": "Sifat abu-abu dan difus merupakan dua syarat yang berbeda.",
      "topic": "Proses dan sifat radiasi",
      "sources": [
        {
          "label": "MS3103_PindahPanasMassa-14-2024.pdf",
          "url": "https://drive.google.com/file/d/1Km_DDAlEDRP2WwcxUHOIftPFiUJlKuUi/view",
          "pages": [
            5,
            19,
            23
          ],
          "note": "Materi membedakan ketergantungan spektral dan arah; contoh sifat spektral ada pada slide 37-38 dan 45-46."
        },
        {
          "label": "MS3103_PindahPanasMassa-14-2024.pdf",
          "url": "https://drive.google.com/file/d/1Km_DDAlEDRP2WwcxUHOIftPFiUJlKuUi/view",
          "pages": [
            10,
            14
          ],
          "note": "Hubungan emisi difus pada slide 19-20 dan sifat benda hitam pada slide 27-28 menjadi dasar pemisahan model."
        },
        {
          "label": "UP1_Perpan_PG_2024.pdf",
          "url": "https://drive.google.com/file/d/1aber6SW5ThoW0OEh6Gfs5hYekLHMohFt/view",
          "pages": [
            8
          ],
          "note": "Acuan pola saja: UP-1 2024 soal 29, menafsirkan ketergantungan sifat pada variabel. Soal latihan ini baru, bukan soal atau kunci UAS resmi."
        }
      ]
    },
    "en": {
      "title": "Separate wavelength and direction effects",
      "prompt": "Measurements over the working range show that surface A has emissivity independent of wavelength but dependent on direction. Surface B has emissivity independent of direction but dependent on wavelength. Which model matches the data?",
      "options": [
        {
          "label": "Both A and B are gray and diffuse.",
          "feedback": "Each measurement still varies with one variable, so neither surface meets both conditions."
        },
        {
          "label": "A is diffuse only; B is gray only.",
          "feedback": "The conditions are reversed: gray concerns wavelength, while diffuse concerns direction."
        },
        {
          "label": "A and B must both be blackbodies.",
          "feedback": "Independence from one variable does not set emissivity to one."
        },
        {
          "label": "A is gray but not diffuse; B is diffuse but not gray.",
          "feedback": "A meets the spectral condition and fails the directional condition. B shows the opposite behavior."
        }
      ],
      "hint": "Test wavelength dependence and direction dependence separately.",
      "explanation": "A gray model uses properties independent of wavelength. A diffuse model uses emission intensity or emissive properties independent of direction under the stated conditions.",
      "known": "Measurements isolate the wavelength and direction dependence of emissivity for two surfaces.",
      "asked": "Select the surface models that match the two measurements.",
      "given": [
        "A: emissivity is independent of wavelength but varies with direction.",
        "B: emissivity is independent of direction but varies with wavelength.",
        "Both statements apply over the same working range."
      ],
      "assumptions": [
        "Temperature and surface condition remain fixed during each measurement.",
        "The classification applies only over the spectral and directional ranges stated in the question."
      ],
      "diagramCaption": "A spectral curve shows that wavelength dependence must be checked separately from direction dependence.",
      "steps": [
        {
          "title": "Test the spectral condition",
          "content": "In a gray model, $\\varepsilon_\\lambda$ does not depend on $\\lambda$ over the modeled range. A meets this condition; B does not.",
          "formulaSources": [
            {
              "label": "MS3103_PindahPanasMassa-14-2024.pdf",
              "url": "https://drive.google.com/file/d/1Km_DDAlEDRP2WwcxUHOIftPFiUJlKuUi/view",
              "pages": [
                5,
                19,
                23
              ],
              "note": "The lecture distinguishes spectral and directional dependence; spectral-property examples appear on slides 37-38 and 45-46."
            }
          ]
        },
        {
          "title": "Test the directional condition",
          "content": "For diffuse emission, intensity does not depend on direction. B meets this condition, while A does not. Neither measurement requires $\\varepsilon=1$.",
          "formulaSources": [
            {
              "label": "MS3103_PindahPanasMassa-14-2024.pdf",
              "url": "https://drive.google.com/file/d/1Km_DDAlEDRP2WwcxUHOIftPFiUJlKuUi/view",
              "pages": [
                10,
                14
              ],
              "note": "Diffuse emission on slides 19-20 and blackbody properties on slides 27-28 support the distinction."
            }
          ]
        }
      ],
      "conclusion": "A is gray but not diffuse; B is diffuse but not gray.",
      "takeaway": "Gray and diffuse are separate conditions.",
      "topic": "Radiation processes and properties",
      "sources": [
        {
          "label": "MS3103_PindahPanasMassa-14-2024.pdf",
          "url": "https://drive.google.com/file/d/1Km_DDAlEDRP2WwcxUHOIftPFiUJlKuUi/view",
          "pages": [
            5,
            19,
            23
          ],
          "note": "The lecture distinguishes spectral and directional dependence; spectral-property examples appear on slides 37-38 and 45-46."
        },
        {
          "label": "MS3103_PindahPanasMassa-14-2024.pdf",
          "url": "https://drive.google.com/file/d/1Km_DDAlEDRP2WwcxUHOIftPFiUJlKuUi/view",
          "pages": [
            10,
            14
          ],
          "note": "Diffuse emission on slides 19-20 and blackbody properties on slides 27-28 support the distinction."
        },
        {
          "label": "UP1_Perpan_PG_2024.pdf",
          "url": "https://drive.google.com/file/d/1aber6SW5ThoW0OEh6Gfs5hYekLHMohFt/view",
          "pages": [
            8
          ],
          "note": "Pattern reference only: UP-1 2024 question 29, interpreting how a property depends on a variable. The question is a new practice item, not an official UAS question or key."
        }
      ]
    }
  },
  {
    "number": 4,
    "module": 14,
    "difficulty": "menengah",
    "points": 2,
    "demand": "reasoning",
    "correct": "a",
    "diagram": "surface",
    "id": {
      "title": "Naikkan radiasi datang pada suhu tetap",
      "prompt": "Permukaan opak, difus, dan abu-abu memiliki $0<\\varepsilon<1$. Suhu dan sifat permukaan tetap. Iradiasi $G$ meningkat tanpa mengubah bentuk spektrum atau sebaran arahnya.\n\nI. Emisi $E$ tetap.\n\nII. Radiasi keluar total $J$ meningkat.\n\nIII. Fluks panas radiasi neto ke luar meningkat.\n\nKombinasi mana yang benar?",
      "options": [
        {
          "label": "I dan II",
          "feedback": "Emisi hanya bergantung pada suhu dan emisivitas yang tetap. Pantulan bertambah, tetapi panas neto ke luar justru berkurang."
        },
        {
          "label": "II dan III",
          "feedback": "Radiasi keluar bertambah karena pantulan, tetapi radiasi yang terserap juga bertambah sehingga panas neto ke luar turun."
        },
        {
          "label": "I dan III",
          "feedback": "Emisi tetap, tetapi kenaikan energi yang terserap menurunkan panas neto ke luar."
        },
        {
          "label": "I, II, dan III",
          "feedback": "Pernyataan III salah. Kenaikan radiositas tidak sama dengan kenaikan fluks neto."
        }
      ],
      "hint": "Tuliskan $E$, $J$, dan $J-G$ sebagai tiga besaran yang berbeda.",
      "explanation": "$E=\\varepsilon\\sigma T^4$ tetap. $J=E+(1-\\varepsilon)G$ naik, sedangkan $q^{\\prime\\prime}=E-\\varepsilon G$ turun.",
      "known": "Iradiasi permukaan meningkat, sedangkan suhu, sifat, spektrum relatif, dan sebaran arah tetap.",
      "asked": "Tentukan perubahan emisi, radiositas, dan fluks radiasi neto ke luar.",
      "given": [
        "$0<\\varepsilon<1$; permukaan opak, difus, dan abu-abu.",
        "$T$ tetap dan $G$ meningkat."
      ],
      "assumptions": [
        "Sifat abu-abu dan difus berlaku pada seluruh rentang radiasi sehingga absorptivitas total sama dengan emisivitas.",
        "Pengendali suhu memasok atau mengambil energi agar perubahan iradiasi tidak mengubah suhu."
      ],
      "diagramCaption": "$E$ berasal dari permukaan, sedangkan bagian $(1-\\varepsilon)G$ memantul. $J$ memuat keduanya.",
      "steps": [
        {
          "title": "Pertahankan emisi pada suhu tetap",
          "content": "Emisi permukaan abu-abu adalah $$E=\\varepsilon\\sigma T^4.$$ Karena $\\varepsilon$ dan $T$ tetap, $E$ tidak berubah.",
          "formulaSources": [
            {
              "label": "MS3103_PindahPanasMassa-14-2024.pdf",
              "url": "https://drive.google.com/file/d/1Km_DDAlEDRP2WwcxUHOIftPFiUJlKuUi/view",
              "pages": [
                16,
                21
              ],
              "note": "Hukum Stefan-Boltzmann dan hubungan sifat abu-abu mendasari kesimpulan pada suhu tetap."
            }
          ]
        },
        {
          "title": "Bandingkan radiositas dan fluks neto",
          "content": "Untuk permukaan ini, $$J=E+(1-\\varepsilon)G,\\qquad q^{\\prime\\prime}=J-G=E-\\varepsilon G.$$ Maka $\\Delta J=(1-\\varepsilon)\\Delta G>0$, tetapi $\\Delta q^{\\prime\\prime}=-\\varepsilon\\Delta G<0$. I dan II benar.",
          "formulaSources": [
            {
              "label": "MS3103_PindahPanasMassa-14-2024.pdf",
              "url": "https://drive.google.com/file/d/1Km_DDAlEDRP2WwcxUHOIftPFiUJlKuUi/view",
              "pages": [
                8,
                21
              ],
              "note": "Bentuk perubahan diturunkan dari radiositas dan neraca fluks pada slide 15 serta sifat abu-abu."
            }
          ]
        }
      ],
      "conclusion": "Emisi tetap, radiositas naik, dan fluks panas neto ke luar turun.",
      "takeaway": "Pantulan dapat menaikkan radiositas tanpa menaikkan panas neto yang keluar.",
      "topic": "Proses dan sifat radiasi",
      "sources": [
        {
          "label": "MS3103_PindahPanasMassa-14-2024.pdf",
          "url": "https://drive.google.com/file/d/1Km_DDAlEDRP2WwcxUHOIftPFiUJlKuUi/view",
          "pages": [
            16,
            21
          ],
          "note": "Hukum Stefan-Boltzmann dan hubungan sifat abu-abu mendasari kesimpulan pada suhu tetap."
        },
        {
          "label": "MS3103_PindahPanasMassa-14-2024.pdf",
          "url": "https://drive.google.com/file/d/1Km_DDAlEDRP2WwcxUHOIftPFiUJlKuUi/view",
          "pages": [
            8,
            21
          ],
          "note": "Bentuk perubahan diturunkan dari radiositas dan neraca fluks pada slide 15 serta sifat abu-abu."
        },
        {
          "label": "UP1_Perpan_PG_2024.pdf",
          "url": "https://drive.google.com/file/d/1aber6SW5ThoW0OEh6Gfs5hYekLHMohFt/view",
          "pages": [
            8
          ],
          "note": "Acuan pola saja: UP-1 2024 soal 27, menilai pengaruh perubahan satu variabel. Soal latihan ini baru, bukan soal atau kunci UAS resmi."
        }
      ]
    },
    "en": {
      "title": "Increase irradiation at fixed temperature",
      "prompt": "An opaque, diffuse, gray surface has $0<\\varepsilon<1$. Its temperature and properties remain fixed. Irradiation $G$ increases without changing its relative spectral or directional distribution.\n\nI. Emission $E$ stays constant.\n\nII. Total outgoing radiation $J$ increases.\n\nIII. Net outward radiative heat flux increases.\n\nWhich combination is correct?",
      "options": [
        {
          "label": "I and II",
          "feedback": "Emission depends on the fixed temperature and emissivity. Reflection increases, but net outward heat flux decreases."
        },
        {
          "label": "II and III",
          "feedback": "Outgoing radiation increases through reflection, but greater absorption reduces net outward heat flux."
        },
        {
          "label": "I and III",
          "feedback": "Emission stays constant, but increased absorbed energy reduces net outward heat flux."
        },
        {
          "label": "I, II, and III",
          "feedback": "Statement III is false. An increase in radiosity is not the same as an increase in net flux."
        }
      ],
      "hint": "Write separate expressions for $E$, $J$, and $J-G$.",
      "explanation": "$E=\\varepsilon\\sigma T^4$ stays constant. $J=E+(1-\\varepsilon)G$ rises, while $q^{\\prime\\prime}=E-\\varepsilon G$ falls.",
      "known": "Irradiation increases while temperature, surface properties, relative spectrum, and directional distribution stay fixed.",
      "asked": "Find the changes in emission, radiosity, and net outward radiative flux.",
      "given": [
        "$0<\\varepsilon<1$; the surface is opaque, diffuse, and gray.",
        "$T$ remains fixed while $G$ increases."
      ],
      "assumptions": [
        "The gray and diffuse properties cover the full radiation range, so total absorptivity equals emissivity.",
        "Temperature control supplies or removes energy so the irradiation change does not change the temperature."
      ],
      "diagramCaption": "$E$ originates at the surface, while $(1-\\varepsilon)G$ is reflected. $J$ includes both parts.",
      "steps": [
        {
          "title": "Hold emission fixed",
          "content": "Gray-surface emission is $$E=\\varepsilon\\sigma T^4.$$ Since $\\varepsilon$ and $T$ stay fixed, $E$ does not change.",
          "formulaSources": [
            {
              "label": "MS3103_PindahPanasMassa-14-2024.pdf",
              "url": "https://drive.google.com/file/d/1Km_DDAlEDRP2WwcxUHOIftPFiUJlKuUi/view",
              "pages": [
                16,
                21
              ],
              "note": "The Stefan-Boltzmann law and the gray-property relation support the fixed-temperature conclusion."
            }
          ]
        },
        {
          "title": "Compare radiosity with net flux",
          "content": "For this surface, $$J=E+(1-\\varepsilon)G,\\qquad q^{\\prime\\prime}=J-G=E-\\varepsilon G.$$ Thus $\\Delta J=(1-\\varepsilon)\\Delta G>0$, but $\\Delta q^{\\prime\\prime}=-\\varepsilon\\Delta G<0$. I and II are true.",
          "formulaSources": [
            {
              "label": "MS3103_PindahPanasMassa-14-2024.pdf",
              "url": "https://drive.google.com/file/d/1Km_DDAlEDRP2WwcxUHOIftPFiUJlKuUi/view",
              "pages": [
                8,
                21
              ],
              "note": "The changes follow from the radiosity and net-flux relations on slide 15 with the gray-property assumption."
            }
          ]
        }
      ],
      "conclusion": "Emission stays constant, radiosity rises, and net outward heat flux falls.",
      "takeaway": "Reflection can increase radiosity without increasing net outward heat transfer.",
      "topic": "Radiation processes and properties",
      "sources": [
        {
          "label": "MS3103_PindahPanasMassa-14-2024.pdf",
          "url": "https://drive.google.com/file/d/1Km_DDAlEDRP2WwcxUHOIftPFiUJlKuUi/view",
          "pages": [
            16,
            21
          ],
          "note": "The Stefan-Boltzmann law and the gray-property relation support the fixed-temperature conclusion."
        },
        {
          "label": "MS3103_PindahPanasMassa-14-2024.pdf",
          "url": "https://drive.google.com/file/d/1Km_DDAlEDRP2WwcxUHOIftPFiUJlKuUi/view",
          "pages": [
            8,
            21
          ],
          "note": "The changes follow from the radiosity and net-flux relations on slide 15 with the gray-property assumption."
        },
        {
          "label": "UP1_Perpan_PG_2024.pdf",
          "url": "https://drive.google.com/file/d/1aber6SW5ThoW0OEh6Gfs5hYekLHMohFt/view",
          "pages": [
            8
          ],
          "note": "Pattern reference only: UP-1 2024 question 27, assessing the effect of changing one variable. The question is a new practice item, not an official UAS question or key."
        }
      ]
    }
  },
  {
    "number": 5,
    "module": 14,
    "difficulty": "menengah",
    "points": 3,
    "demand": "model",
    "correct": "c",
    "diagram": "spectrum",
    "id": {
      "title": "Lapisan selektif menerima radiasi surya",
      "prompt": "Lapisan opak dan difus memiliki sifat spektral yang berubah terhadap panjang gelombang. Lapisan menerima radiasi surya dan memancar pada suhu yang jauh lebih rendah dari suhu sumber surya. Hubungan Kirchhoff $\\alpha_\\lambda=\\varepsilon_\\lambda$ berlaku pada kondisi sifat yang ditinjau. Bagaimana menentukan absorptivitas total surya dan emisivitas total termal?",
      "options": [
        {
          "label": "Langsung samakan keduanya karena hukum Kirchhoff selalu menyamakan semua sifat total.",
          "feedback": "Kesetaraan spektral tidak langsung menyamakan dua rata-rata yang memakai pembobotan spektrum berbeda."
        },
        {
          "label": "Gunakan warna permukaan pada cahaya tampak sebagai satu-satunya data.",
          "feedback": "Warna tampak tidak menjelaskan seluruh spektrum surya dan radiasi termal inframerah."
        },
        {
          "label": "Integrasikan sifat spektral dengan spektrum datang untuk absorptivitas, dan dengan spektrum benda hitam pada suhu lapisan untuk emisivitas.",
          "feedback": "Kedua besaran memakai pembobotan berbeda. Nilai total dapat berbeda meskipun sifat spektral yang bersesuaian sama."
        },
        {
          "label": "Ambil emisivitas pada satu panjang gelombang puncak sebagai kedua nilai total.",
          "feedback": "Satu nilai di puncak tidak mewakili integral seluruh spektrum pada lapisan selektif."
        }
      ],
      "hint": "Periksa fungsi pembobot dalam definisi dua sifat total.",
      "explanation": "Hubungan Kirchhoff berlaku pada sifat spektral yang bersesuaian. Spektrum surya dan spektrum emisi lapisan memberi bobot yang berbeda, sehingga absorptivitas surya tidak harus sama dengan emisivitas termal.",
      "known": "Lapisan selektif menerima satu spektrum dan memancarkan pada suhu yang menghasilkan spektrum lain.",
      "asked": "Pilih cara menghitung dua sifat total tanpa memperluas hukum Kirchhoff melewati syaratnya.",
      "given": [
        "$\\alpha_\\lambda=\\varepsilon_\\lambda$ pada kondisi sifat yang sama.",
        "Sifat berubah terhadap $\\lambda$; spektrum datang $G_\\lambda$ berbeda dari $E_{b\\lambda}(T_s)$."
      ],
      "assumptions": [
        "Permukaan difus sehingga ketergantungan arah tidak masuk rata-rata ini.",
        "Sifat spektral memakai suhu dan kondisi permukaan yang sama; tidak ada luminesensi atau respons aktif."
      ],
      "diagramCaption": "Kurva selektif memakai satu sifat spektral, tetapi spektrum datang dan spektrum emisi memberi bobot yang berbeda.",
      "steps": [
        {
          "title": "Beri bobot pada radiasi datang",
          "content": "Absorptivitas total untuk spektrum yang datang adalah $$\\alpha_{\\mathrm{solar}}=\\frac{\\int_0^\\infty\\alpha_\\lambda G_\\lambda\\,d\\lambda}{\\int_0^\\infty G_\\lambda\\,d\\lambda}.$$ Pembobotnya berasal dari sumber radiasi.",
          "formulaSources": [
            {
              "label": "MS3103_PindahPanasMassa-14-2024.pdf",
              "url": "https://drive.google.com/file/d/1Km_DDAlEDRP2WwcxUHOIftPFiUJlKuUi/view",
              "pages": [
                20,
                21,
                23
              ],
              "note": "Hubungan Kirchhoff dan contoh kolektor selektif pada slide 39-42 serta integrasi spektral pada slide 45-46 mendasari model."
            }
          ]
        },
        {
          "title": "Beri bobot pada emisi termal",
          "content": "Emisivitas total lapisan adalah $$\\varepsilon(T_s)=\\frac{\\int_0^\\infty\\varepsilon_\\lambda E_{b\\lambda}(T_s)\\,d\\lambda}{\\sigma T_s^4}.$$ Walau $\\alpha_\\lambda=\\varepsilon_\\lambda$, bobot berbeda membuat $\\alpha_{\\mathrm{solar}}$ dan $\\varepsilon(T_s)$ dapat berbeda.",
          "formulaSources": [
            {
              "label": "MS3103_PindahPanasMassa-14-2024.pdf",
              "url": "https://drive.google.com/file/d/1Km_DDAlEDRP2WwcxUHOIftPFiUJlKuUi/view",
              "pages": [
                19,
                21,
                23
              ],
              "note": "Rata-rata spektral dan contoh sifat selektif menjadi dasar; ketidaksamaan sifat total merupakan hasil pembobotan yang berbeda."
            }
          ]
        }
      ],
      "conclusion": "Gunakan dua integral dengan pembobot masing-masing; jangan langsung menyamakan sifat total.",
      "takeaway": "Kesetaraan pada tiap panjang gelombang tidak selalu bertahan setelah dua pembobotan yang berbeda.",
      "topic": "Proses dan sifat radiasi",
      "sources": [
        {
          "label": "MS3103_PindahPanasMassa-14-2024.pdf",
          "url": "https://drive.google.com/file/d/1Km_DDAlEDRP2WwcxUHOIftPFiUJlKuUi/view",
          "pages": [
            20,
            21,
            23
          ],
          "note": "Hubungan Kirchhoff dan contoh kolektor selektif pada slide 39-42 serta integrasi spektral pada slide 45-46 mendasari model."
        },
        {
          "label": "MS3103_PindahPanasMassa-14-2024.pdf",
          "url": "https://drive.google.com/file/d/1Km_DDAlEDRP2WwcxUHOIftPFiUJlKuUi/view",
          "pages": [
            19,
            21,
            23
          ],
          "note": "Rata-rata spektral dan contoh sifat selektif menjadi dasar; ketidaksamaan sifat total merupakan hasil pembobotan yang berbeda."
        },
        {
          "label": "UP1_Perpan_PG_2024.pdf",
          "url": "https://drive.google.com/file/d/1aber6SW5ThoW0OEh6Gfs5hYekLHMohFt/view",
          "pages": [
            6
          ],
          "note": "Acuan pola saja: UP-1 2024 soal 22, menguji syarat hubungan sifat radiasi. Soal latihan ini baru, bukan soal atau kunci UAS resmi."
        }
      ]
    },
    "en": {
      "title": "A selective coating under solar irradiation",
      "prompt": "An opaque, diffuse coating has properties that vary with wavelength. It receives solar radiation and emits at a temperature far below the solar-source temperature. Kirchhoff’s relation $\\alpha_\\lambda=\\varepsilon_\\lambda$ holds under the stated material conditions. How should total solar absorptivity and total thermal emissivity be found?",
      "options": [
        {
          "label": "Set them equal directly because Kirchhoff’s law always equates all total properties.",
          "feedback": "Spectral equality does not directly equate two averages with different spectral weights."
        },
        {
          "label": "Use the visible color of the surface as the only input.",
          "feedback": "Visible color does not describe the full solar spectrum or thermal infrared emission."
        },
        {
          "label": "Weight the spectral property by the incident spectrum for absorptivity and by the blackbody spectrum at the coating temperature for emissivity.",
          "feedback": "The quantities use different weights. Their totals can differ even when the corresponding spectral properties are equal."
        },
        {
          "label": "Use emissivity at one peak wavelength as both total values.",
          "feedback": "A single value at a peak does not represent a full-spectrum integral for a selective coating."
        }
      ],
      "hint": "Check the weighting function in each total-property definition.",
      "explanation": "Kirchhoff’s relation applies to corresponding spectral properties. Solar radiation and the coating’s emission have different spectral weights, so solar absorptivity need not equal thermal emissivity.",
      "known": "A selective coating receives one spectrum and emits at a temperature that produces a different spectrum.",
      "asked": "Choose a method for finding the two total properties within the conditions of Kirchhoff’s law.",
      "given": [
        "$\\alpha_\\lambda=\\varepsilon_\\lambda$ under matching material conditions.",
        "Properties vary with $\\lambda$; incident $G_\\lambda$ differs from $E_{b\\lambda}(T_s)$."
      ],
      "assumptions": [
        "The surface is diffuse, so directional dependence does not enter these averages.",
        "Spectral properties use the same surface temperature and condition, with no luminescence or active response."
      ],
      "diagramCaption": "One selective spectral property receives different weights from the incident and emitted spectra.",
      "steps": [
        {
          "title": "Weight the incident radiation",
          "content": "Total absorptivity for the incident spectrum is $$\\alpha_{\\mathrm{solar}}=\\frac{\\int_0^\\infty\\alpha_\\lambda G_\\lambda\\,d\\lambda}{\\int_0^\\infty G_\\lambda\\,d\\lambda}.$$ The radiation source sets the weights.",
          "formulaSources": [
            {
              "label": "MS3103_PindahPanasMassa-14-2024.pdf",
              "url": "https://drive.google.com/file/d/1Km_DDAlEDRP2WwcxUHOIftPFiUJlKuUi/view",
              "pages": [
                20,
                21,
                23
              ],
              "note": "Kirchhoff’s relation and the selective-collector example on slides 39-42, with spectral integration on slides 45-46, support the model."
            }
          ]
        },
        {
          "title": "Weight the thermal emission",
          "content": "The coating’s total emissivity is $$\\varepsilon(T_s)=\\frac{\\int_0^\\infty\\varepsilon_\\lambda E_{b\\lambda}(T_s)\\,d\\lambda}{\\sigma T_s^4}.$$ Even when $\\alpha_\\lambda=\\varepsilon_\\lambda$, different weights allow $\\alpha_{\\mathrm{solar}}$ and $\\varepsilon(T_s)$ to differ.",
          "formulaSources": [
            {
              "label": "MS3103_PindahPanasMassa-14-2024.pdf",
              "url": "https://drive.google.com/file/d/1Km_DDAlEDRP2WwcxUHOIftPFiUJlKuUi/view",
              "pages": [
                19,
                21,
                23
              ],
              "note": "Spectral averaging and the selective-property examples provide the basis; different total properties follow from different weights."
            }
          ]
        }
      ],
      "conclusion": "Use two integrals with their respective weights; do not directly equate the total properties.",
      "takeaway": "Equality at each wavelength need not survive two different averaging procedures.",
      "topic": "Radiation processes and properties",
      "sources": [
        {
          "label": "MS3103_PindahPanasMassa-14-2024.pdf",
          "url": "https://drive.google.com/file/d/1Km_DDAlEDRP2WwcxUHOIftPFiUJlKuUi/view",
          "pages": [
            20,
            21,
            23
          ],
          "note": "Kirchhoff’s relation and the selective-collector example on slides 39-42, with spectral integration on slides 45-46, support the model."
        },
        {
          "label": "MS3103_PindahPanasMassa-14-2024.pdf",
          "url": "https://drive.google.com/file/d/1Km_DDAlEDRP2WwcxUHOIftPFiUJlKuUi/view",
          "pages": [
            19,
            21,
            23
          ],
          "note": "Spectral averaging and the selective-property examples provide the basis; different total properties follow from different weights."
        },
        {
          "label": "UP1_Perpan_PG_2024.pdf",
          "url": "https://drive.google.com/file/d/1aber6SW5ThoW0OEh6Gfs5hYekLHMohFt/view",
          "pages": [
            6
          ],
          "note": "Pattern reference only: UP-1 2024 question 22, checking the conditions of a radiation-property relation. The question is a new practice item, not an official UAS question or key."
        }
      ]
    },
    "diagramData": {
      "curve": "selective"
    }
  },
  {
    "number": 6,
    "module": 14,
    "difficulty": "menengah",
    "points": 3,
    "demand": "calculation",
    "correct": "a",
    "diagram": "spectrum",
    "id": {
      "title": "Daya pada satu pita panjang gelombang",
      "prompt": "Permukaan abu-abu dengan $\\varepsilon=0.80$, $A=0.020\\,\\mathrm{m^2}$, dan $T=1000\\,\\mathrm{K}$ memancarkan radiasi. Pada dua batas pita $\\lambda_1<\\lambda_2$, tabel fraksi benda hitam memberi $F_{0\\to\\lambda_1}=0.25$ dan $F_{0\\to\\lambda_2}=0.60$ pada suhu itu. Gunakan $\\sigma=5.67\\times10^{-8}\\,\\mathrm{W/(m^2K^4)}$. Berapa daya emisi hanya dalam pita tersebut?",
      "options": [
        {
          "label": "$317.5\\,\\mathrm{W}$",
          "feedback": "Fraksi pita adalah $0.60-0.25=0.35$. Daya total $907.2\\,\\mathrm W$ dikali fraksi itu memberi $317.52\\,\\mathrm W$."
        },
        {
          "label": "$907.2\\,\\mathrm{W}$",
          "feedback": "$\\varepsilon A\\sigma T^4=907.2\\,\\mathrm W$ menghitung seluruh panjang gelombang. Opsi ini belum membatasi emisi pada pita yang diminta."
        },
        {
          "label": "$544.3\\,\\mathrm{W}$",
          "feedback": "$0.60(907.2)=544.32\\,\\mathrm W$ memuat emisi dari nol sampai $\\lambda_2$. Kurangi bagian dari nol sampai $\\lambda_1$."
        },
        {
          "label": "$771.1\\,\\mathrm{W}$",
          "feedback": "Angka ini memakai $(0.60+0.25)(907.2)=771.12\\,\\mathrm W$. Dua fraksi kumulatif saling tumpang tindih, jadi pita memerlukan selisihnya."
        }
      ],
      "hint": "Fraksi dari nol sampai batas atas masih memuat bagian di bawah batas bawah.",
      "explanation": "Fraksi pita $=0.60-0.25=0.35$. Maka $q_{\\mathrm{band}}=0.80(5.67\\times10^{-8})(0.020)(1000)^4(0.35)=317.52\\,\\mathrm{W}$.",
      "known": "Permukaan memancarkan secara abu-abu; soal memberi dua fraksi kumulatif pada suhu permukaan.",
      "asked": "Hitung daya emisi dalam pita antara dua batas panjang gelombang, dalam watt.",
      "given": [
        "$\\varepsilon=0.80$, $A=0.020\\,\\mathrm{m^2}$, $T=1000\\,\\mathrm{K}$; data latihan.",
        "$F_{0\\to\\lambda_1}=0.25$, $F_{0\\to\\lambda_2}=0.60$; nilai tabel yang diberikan soal, tanpa menetapkan angka $\\lambda_1$ dan $\\lambda_2$.",
        "$\\sigma=5.67\\times10^{-8}\\,\\mathrm{W/(m^2K^4)}$; konstanta yang diberikan."
      ],
      "assumptions": [
        "Emisivitas tetap terhadap panjang gelombang sehingga satu faktor emisivitas dapat keluar dari integral.",
        "Targetnya emisi keluar, bukan pertukaran neto dengan lingkungan."
      ],
      "diagramCaption": "Pita $\\lambda_1$ sampai $\\lambda_2$ merupakan selisih dua luas kumulatif di bawah spektrum; batasnya simbolik.",
      "steps": [
        {
          "title": "Ambil selisih fraksi kumulatif",
          "content": "Fraksi dalam pita adalah $$f_{\\mathrm{band}}=F_{0\\to\\lambda_2}-F_{0\\to\\lambda_1}=0.60-0.25=0.35.$$ Fraksi ini tak berdimensi dan berada antara nol dan satu.",
          "formulaSources": [
            {
              "label": "MS3103_PindahPanasMassa-14-2024.pdf",
              "url": "https://drive.google.com/file/d/1Km_DDAlEDRP2WwcxUHOIftPFiUJlKuUi/view",
              "pages": [
                17,
                18
              ],
              "note": "Selisih fungsi fraksi tertulis pada slide 34; angka fraksi berasal dari soal latihan baru."
            }
          ]
        },
        {
          "title": "Hitung daya emisi pita",
          "content": "Daya total permukaan adalah $q=\\varepsilon A\\sigma T^4=907.2\\,\\mathrm{W}$. Maka $$q_{\\mathrm{band}}=f_{\\mathrm{band}}q=0.35(907.2)=317.52\\,\\mathrm{W}.$$ Hasil lebih kecil dari daya seluruh spektrum, sesuai batas pita.",
          "formulaSources": [
            {
              "label": "MS3103_PindahPanasMassa-14-2024.pdf",
              "url": "https://drive.google.com/file/d/1Km_DDAlEDRP2WwcxUHOIftPFiUJlKuUi/view",
              "pages": [
                16,
                17
              ],
              "note": "Hukum Stefan-Boltzmann dan fungsi fraksi mendasari perhitungan; hasil angka dihitung dari data latihan."
            }
          ]
        }
      ],
      "conclusion": "Daya emisi pita adalah sekitar $317.5\\,\\mathrm{W}$.",
      "takeaway": "Gunakan selisih fraksi kumulatif untuk pita, lalu bedakan fluks per luas dari daya total.",
      "topic": "Proses dan sifat radiasi",
      "sources": [
        {
          "label": "MS3103_PindahPanasMassa-14-2024.pdf",
          "url": "https://drive.google.com/file/d/1Km_DDAlEDRP2WwcxUHOIftPFiUJlKuUi/view",
          "pages": [
            17,
            18
          ],
          "note": "Selisih fungsi fraksi tertulis pada slide 34; angka fraksi berasal dari soal latihan baru."
        },
        {
          "label": "MS3103_PindahPanasMassa-14-2024.pdf",
          "url": "https://drive.google.com/file/d/1Km_DDAlEDRP2WwcxUHOIftPFiUJlKuUi/view",
          "pages": [
            16,
            17
          ],
          "note": "Hukum Stefan-Boltzmann dan fungsi fraksi mendasari perhitungan; hasil angka dihitung dari data latihan."
        },
        {
          "label": "UP1_Perpan_PG_2024.pdf",
          "url": "https://drive.google.com/file/d/1aber6SW5ThoW0OEh6Gfs5hYekLHMohFt/view",
          "pages": [
            4
          ],
          "note": "Acuan pola saja: UP-1 2024 soal 14, menggabungkan data lalu membedakan fluks dan laju panas. Soal latihan ini baru, bukan soal atau kunci UAS resmi."
        }
      ]
    },
    "en": {
      "title": "Power within a wavelength band",
      "prompt": "A gray surface with $\\varepsilon=0.80$, $A=0.020\\,\\mathrm{m^2}$, and $T=1000\\,\\mathrm{K}$ emits radiation. At band limits $\\lambda_1<\\lambda_2$, a blackbody-fraction table gives $F_{0\\to\\lambda_1}=0.25$ and $F_{0\\to\\lambda_2}=0.60$ at this temperature. Use $\\sigma=5.67\\times10^{-8}\\,\\mathrm{W/(m^2K^4)}$. What power is emitted only within this band?",
      "options": [
        {
          "label": "$317.5\\,\\mathrm{W}$",
          "feedback": "The band fraction is $0.60-0.25=0.35$. Multiplying total power $907.2\\,\\mathrm W$ by this fraction gives $317.52\\,\\mathrm W$."
        },
        {
          "label": "$907.2\\,\\mathrm{W}$",
          "feedback": "$\\varepsilon A\\sigma T^4=907.2\\,\\mathrm W$ includes every wavelength. It has not restricted emission to the requested band."
        },
        {
          "label": "$544.3\\,\\mathrm{W}$",
          "feedback": "$0.60(907.2)=544.32\\,\\mathrm W$ includes emission from zero to $\\lambda_2$. Subtract the portion from zero to $\\lambda_1$."
        },
        {
          "label": "$771.1\\,\\mathrm{W}$",
          "feedback": "This value uses $(0.60+0.25)(907.2)=771.12\\,\\mathrm W$. The cumulative intervals overlap, so the required band is their difference."
        }
      ],
      "hint": "The fraction from zero to the upper limit still contains the range below the lower limit.",
      "explanation": "The band fraction is $0.60-0.25=0.35$. Thus $q_{\\mathrm{band}}=0.80(5.67\\times10^{-8})(0.020)(1000)^4(0.35)=317.52\\,\\mathrm{W}$.",
      "known": "A gray surface emits radiation; the question supplies two cumulative fractions at the surface temperature.",
      "asked": "Calculate the emitted power between the two wavelength limits, in watts.",
      "given": [
        "$\\varepsilon=0.80$, $A=0.020\\,\\mathrm{m^2}$, $T=1000\\,\\mathrm{K}$; practice data.",
        "$F_{0\\to\\lambda_1}=0.25$, $F_{0\\to\\lambda_2}=0.60$; table values supplied by the question, without numerical values for $\\lambda_1$ and $\\lambda_2$.",
        "$\\sigma=5.67\\times10^{-8}\\,\\mathrm{W/(m^2K^4)}$; the supplied constant."
      ],
      "assumptions": [
        "Emissivity is independent of wavelength, so one emissivity factor can be taken outside the integral.",
        "The target is outgoing emission, not net exchange with the surroundings."
      ],
      "diagramCaption": "The band from $\\lambda_1$ to $\\lambda_2$ is the difference between two cumulative areas under the spectrum; the limits are symbolic.",
      "steps": [
        {
          "title": "Subtract the cumulative fractions",
          "content": "The band fraction is $$f_{\\mathrm{band}}=F_{0\\to\\lambda_2}-F_{0\\to\\lambda_1}=0.60-0.25=0.35.$$ It is dimensionless and lies between zero and one.",
          "formulaSources": [
            {
              "label": "MS3103_PindahPanasMassa-14-2024.pdf",
              "url": "https://drive.google.com/file/d/1Km_DDAlEDRP2WwcxUHOIftPFiUJlKuUi/view",
              "pages": [
                17,
                18
              ],
              "note": "The fraction difference appears on slide 34; the fraction values are new practice data."
            }
          ]
        },
        {
          "title": "Calculate band emission",
          "content": "The total emitted power is $q=\\varepsilon A\\sigma T^4=907.2\\,\\mathrm{W}$. Hence $$q_{\\mathrm{band}}=f_{\\mathrm{band}}q=0.35(907.2)=317.52\\,\\mathrm{W}.$$ The result is below full-spectrum emission, as a restricted band requires.",
          "formulaSources": [
            {
              "label": "MS3103_PindahPanasMassa-14-2024.pdf",
              "url": "https://drive.google.com/file/d/1Km_DDAlEDRP2WwcxUHOIftPFiUJlKuUi/view",
              "pages": [
                16,
                17
              ],
              "note": "The Stefan-Boltzmann law and fraction function provide the calculation; the numerical result follows from the practice data."
            }
          ]
        }
      ],
      "conclusion": "The band emission is approximately $317.5\\,\\mathrm{W}$.",
      "takeaway": "Use the difference of cumulative fractions for a band, then distinguish flux per unit area from total power.",
      "topic": "Radiation processes and properties",
      "sources": [
        {
          "label": "MS3103_PindahPanasMassa-14-2024.pdf",
          "url": "https://drive.google.com/file/d/1Km_DDAlEDRP2WwcxUHOIftPFiUJlKuUi/view",
          "pages": [
            17,
            18
          ],
          "note": "The fraction difference appears on slide 34; the fraction values are new practice data."
        },
        {
          "label": "MS3103_PindahPanasMassa-14-2024.pdf",
          "url": "https://drive.google.com/file/d/1Km_DDAlEDRP2WwcxUHOIftPFiUJlKuUi/view",
          "pages": [
            16,
            17
          ],
          "note": "The Stefan-Boltzmann law and fraction function provide the calculation; the numerical result follows from the practice data."
        },
        {
          "label": "UP1_Perpan_PG_2024.pdf",
          "url": "https://drive.google.com/file/d/1aber6SW5ThoW0OEh6Gfs5hYekLHMohFt/view",
          "pages": [
            4
          ],
          "note": "Pattern reference only: UP-1 2024 question 14, combining data and distinguishing heat flux from heat rate. The question is a new practice item, not an official UAS question or key."
        }
      ]
    }
  },
  {
    "number": 7,
    "module": 14,
    "difficulty": "menengah",
    "points": 2,
    "demand": "reasoning",
    "correct": "d",
    "diagram": "spectrum",
    "id": {
      "title": "Spektrum saat suhu naik dua kali",
      "prompt": "Suhu mutlak suatu benda hitam naik dari $T_1$ menjadi $T_2=2T_1$, sedangkan luasnya tetap. Bagaimana panjang gelombang puncak dan daya emisi totalnya berubah?",
      "options": [
        {
          "label": "Panjang gelombang puncak menjadi dua kali; daya menjadi empat kali.",
          "feedback": "Puncak bergeser ke panjang gelombang yang lebih pendek ketika suhu naik, dan daya mengikuti pangkat empat suhu."
        },
        {
          "label": "Panjang gelombang puncak menjadi setengah; daya menjadi dua kali.",
          "feedback": "Pergeseran puncaknya benar, tetapi daya tidak sebanding langsung dengan suhu."
        },
        {
          "label": "Panjang gelombang puncak tetap; daya menjadi enam belas kali.",
          "feedback": "Daya berubah dengan benar, tetapi hukum Wien juga mengharuskan puncaknya bergeser."
        },
        {
          "label": "Panjang gelombang puncak menjadi setengah; daya menjadi enam belas kali.",
          "feedback": "Hukum Wien memberi hubungan berbanding terbalik, sedangkan hukum Stefan-Boltzmann memberi pangkat empat suhu mutlak."
        }
      ],
      "hint": "Gunakan dua hukum terpisah: satu untuk lokasi puncak dan satu untuk luas seluruh spektrum.",
      "explanation": "$\\lambda_{\\max}T$ tetap, sehingga $\\lambda_{\\max,2}/\\lambda_{\\max,1}=1/2$. Luas tetap memberi $q_2/q_1=(T_2/T_1)^4=16$.",
      "known": "Satu benda hitam mengalami kenaikan suhu mutlak tanpa perubahan luas.",
      "asked": "Tentukan rasio panjang gelombang puncak dan daya emisi total.",
      "given": [
        "$T_2=2T_1$ pada skala kelvin.",
        "$A_2=A_1$ dan $\\varepsilon=1$."
      ],
      "assumptions": [
        "Suhu permukaan seragam pada setiap keadaan.",
        "Yang dibandingkan adalah emisi benda hitam, bukan panas neto ke lingkungan."
      ],
      "diagramCaption": "Kenaikan suhu menggeser puncak ke panjang gelombang pendek dan menaikkan luas spektrum; grafik memakai sumbu yang sama.",
      "steps": [
        {
          "title": "Bandingkan posisi puncak",
          "content": "Hukum Wien memberi $\\lambda_{\\max,1}T_1=\\lambda_{\\max,2}T_2$. Jadi, $$\\frac{\\lambda_{\\max,2}}{\\lambda_{\\max,1}}=\\frac{T_1}{T_2}=\\frac12.$$",
          "formulaSources": [
            {
              "label": "MS3103_PindahPanasMassa-14-2024.pdf",
              "url": "https://drive.google.com/file/d/1Km_DDAlEDRP2WwcxUHOIftPFiUJlKuUi/view",
              "pages": [
                16
              ],
              "note": "Hukum pergeseran Wien tertulis pada slide 31; rasio diturunkan dari dua keadaan."
            }
          ]
        },
        {
          "title": "Bandingkan daya total",
          "content": "Untuk benda hitam, $q=A\\sigma T^4$. Luas yang sama memberi $$\\frac{q_2}{q_1}=\\left(\\frac{T_2}{T_1}\\right)^4=2^4=16.$$ Kedua rasio tak berdimensi.",
          "formulaSources": [
            {
              "label": "MS3103_PindahPanasMassa-14-2024.pdf",
              "url": "https://drive.google.com/file/d/1Km_DDAlEDRP2WwcxUHOIftPFiUJlKuUi/view",
              "pages": [
                16
              ],
              "note": "Hukum Stefan-Boltzmann pada slide 32 mendasari rasio daya; suhu harus mutlak."
            }
          ]
        }
      ],
      "conclusion": "Puncak berada pada setengah panjang gelombang semula; daya menjadi enam belas kali.",
      "takeaway": "Pergeseran puncak dan perubahan daya total mengikuti hubungan suhu yang berbeda.",
      "topic": "Proses dan sifat radiasi",
      "sources": [
        {
          "label": "MS3103_PindahPanasMassa-14-2024.pdf",
          "url": "https://drive.google.com/file/d/1Km_DDAlEDRP2WwcxUHOIftPFiUJlKuUi/view",
          "pages": [
            16
          ],
          "note": "Hukum pergeseran Wien tertulis pada slide 31; rasio diturunkan dari dua keadaan."
        },
        {
          "label": "MS3103_PindahPanasMassa-14-2024.pdf",
          "url": "https://drive.google.com/file/d/1Km_DDAlEDRP2WwcxUHOIftPFiUJlKuUi/view",
          "pages": [
            16
          ],
          "note": "Hukum Stefan-Boltzmann pada slide 32 mendasari rasio daya; suhu harus mutlak."
        },
        {
          "label": "UP1_Perpan_PG_2024.pdf",
          "url": "https://drive.google.com/file/d/1aber6SW5ThoW0OEh6Gfs5hYekLHMohFt/view",
          "pages": [
            2
          ],
          "note": "Acuan pola saja: UP-1 2024 soal 8, menalar pengaruh perubahan parameter. Soal latihan ini baru, bukan soal atau kunci UAS resmi."
        }
      ]
    },
    "en": {
      "title": "The spectrum when temperature doubles",
      "prompt": "A blackbody’s absolute temperature rises from $T_1$ to $T_2=2T_1$, while its area stays fixed. How do its peak wavelength and total emitted power change?",
      "options": [
        {
          "label": "Peak wavelength doubles; power increases fourfold.",
          "feedback": "The peak shifts to shorter wavelengths as temperature rises, and power follows the fourth power of temperature."
        },
        {
          "label": "Peak wavelength halves; power doubles.",
          "feedback": "The peak shift is correct, but power is not directly proportional to temperature."
        },
        {
          "label": "Peak wavelength stays fixed; power increases sixteenfold.",
          "feedback": "The power change is correct, but Wien’s law also requires a peak shift."
        },
        {
          "label": "Peak wavelength halves; power increases sixteenfold.",
          "feedback": "Wien’s law gives an inverse relation, while the Stefan-Boltzmann law gives the fourth power of absolute temperature."
        }
      ],
      "hint": "Use one law for the peak location and another for the area under the full spectrum.",
      "explanation": "$\\lambda_{\\max}T$ stays constant, so $\\lambda_{\\max,2}/\\lambda_{\\max,1}=1/2$. Fixed area gives $q_2/q_1=(T_2/T_1)^4=16$.",
      "known": "One blackbody undergoes an increase in absolute temperature without a change in area.",
      "asked": "Find the ratios of peak wavelength and total emitted power.",
      "given": [
        "$T_2=2T_1$ on the kelvin scale.",
        "$A_2=A_1$ and $\\varepsilon=1$."
      ],
      "assumptions": [
        "The surface has a uniform temperature in each state.",
        "The comparison concerns blackbody emission, not net heat exchange with surroundings."
      ],
      "diagramCaption": "A temperature rise shifts the peak to shorter wavelengths and increases the spectral area; both curves use the same axes.",
      "steps": [
        {
          "title": "Compare peak locations",
          "content": "Wien’s law gives $\\lambda_{\\max,1}T_1=\\lambda_{\\max,2}T_2$. Hence $$\\frac{\\lambda_{\\max,2}}{\\lambda_{\\max,1}}=\\frac{T_1}{T_2}=\\frac12.$$",
          "formulaSources": [
            {
              "label": "MS3103_PindahPanasMassa-14-2024.pdf",
              "url": "https://drive.google.com/file/d/1Km_DDAlEDRP2WwcxUHOIftPFiUJlKuUi/view",
              "pages": [
                16
              ],
              "note": "Wien’s displacement law appears on slide 31; the ratio follows from the two states."
            }
          ]
        },
        {
          "title": "Compare total powers",
          "content": "For a blackbody, $q=A\\sigma T^4$. Equal areas give $$\\frac{q_2}{q_1}=\\left(\\frac{T_2}{T_1}\\right)^4=2^4=16.$$ Both ratios are dimensionless.",
          "formulaSources": [
            {
              "label": "MS3103_PindahPanasMassa-14-2024.pdf",
              "url": "https://drive.google.com/file/d/1Km_DDAlEDRP2WwcxUHOIftPFiUJlKuUi/view",
              "pages": [
                16
              ],
              "note": "The Stefan-Boltzmann law on slide 32 provides the power ratio; temperatures must be absolute."
            }
          ]
        }
      ],
      "conclusion": "The peak wavelength halves, and the total emitted power increases sixteenfold.",
      "takeaway": "Peak location and total emitted power follow different temperature relations.",
      "topic": "Radiation processes and properties",
      "sources": [
        {
          "label": "MS3103_PindahPanasMassa-14-2024.pdf",
          "url": "https://drive.google.com/file/d/1Km_DDAlEDRP2WwcxUHOIftPFiUJlKuUi/view",
          "pages": [
            16
          ],
          "note": "Wien’s displacement law appears on slide 31; the ratio follows from the two states."
        },
        {
          "label": "MS3103_PindahPanasMassa-14-2024.pdf",
          "url": "https://drive.google.com/file/d/1Km_DDAlEDRP2WwcxUHOIftPFiUJlKuUi/view",
          "pages": [
            16
          ],
          "note": "The Stefan-Boltzmann law on slide 32 provides the power ratio; temperatures must be absolute."
        },
        {
          "label": "UP1_Perpan_PG_2024.pdf",
          "url": "https://drive.google.com/file/d/1aber6SW5ThoW0OEh6Gfs5hYekLHMohFt/view",
          "pages": [
            2
          ],
          "note": "Pattern reference only: UP-1 2024 question 8, reasoning about a parameter change. The question is a new practice item, not an official UAS question or key."
        }
      ]
    },
    "diagramData": {
      "temperatureRatio": 2
    }
  },
  {
    "number": 8,
    "module": 14,
    "difficulty": "menengah",
    "points": 2,
    "demand": "reasoning",
    "correct": "b",
    "diagram": "surface",
    "id": {
      "title": "Apakah radiositas dibatasi emisi benda hitam?",
      "prompt": "Permukaan opak, difus, dan abu-abu dengan $0<\\varepsilon<1$ menerima iradiasi kuat. Suhu permukaan tetap $T$.\n\nI. Emisi permukaan $E\\leq E_b(T)$.\n\nII. Radiositas $J$ tidak mungkin melebihi $E_b(T)$.\n\nIII. Pantulan radiasi datang dapat membuat $J>E_b(T)$.\n\nKombinasi mana yang benar?",
      "options": [
        {
          "label": "I saja",
          "feedback": "Batas emisi benar, tetapi pantulan juga dapat membuat radiositas melebihi emisi benda hitam pada suhu permukaan."
        },
        {
          "label": "I dan III",
          "feedback": "Benda hitam membatasi emisi sendiri pada suhu yang sama. Radiositas juga memuat pantulan dari sumber luar."
        },
        {
          "label": "II dan III",
          "feedback": "Pernyataan II dan III saling bertentangan; hanya III yang benar untuk radiositas, sementara I juga benar untuk emisi."
        },
        {
          "label": "I, II, dan III",
          "feedback": "Pernyataan II salah karena menerapkan batas emisi pada besaran yang juga memuat pantulan."
        }
      ],
      "hint": "Periksa apakah $J$ hanya memuat energi yang permukaan hasilkan sendiri.",
      "explanation": "$E=\\varepsilon E_b\\leq E_b$, tetapi $J=\\varepsilon E_b+(1-\\varepsilon)G$. Jika $G>E_b$, maka $J>E_b$ tanpa melanggar batas emisi benda hitam.",
      "known": "Permukaan bersuhu tetap menerima energi radiasi dari luar dan memantulkan sebagian energi itu.",
      "asked": "Pisahkan batas emisi sendiri dari kemungkinan nilai radiositas.",
      "given": [
        "$0<\\varepsilon<1$; permukaan opak dan abu-abu.",
        "$T$ tetap; iradiasi $G$ dapat lebih besar dari $E_b(T)$."
      ],
      "assumptions": [
        "Permukaan difus abu-abu sehingga reflektivitas total sama dengan satu dikurangi emisivitas.",
        "Pengendali suhu menjaga suhu walau iradiasi kuat."
      ],
      "diagramCaption": "$J$ menjumlahkan emisi $E$ dan pantulan radiasi datang; batas emisi benda hitam hanya berlaku pada $E$.",
      "steps": [
        {
          "title": "Terapkan batas pada emisi",
          "content": "Benda hitam memberi emisi terbesar pada suhu yang sama. Karena $E=\\varepsilon E_b$ dan $0<\\varepsilon<1$, maka $E<E_b$. Pernyataan I benar.",
          "formulaSources": [
            {
              "label": "MS3103_PindahPanasMassa-14-2024.pdf",
              "url": "https://drive.google.com/file/d/1Km_DDAlEDRP2WwcxUHOIftPFiUJlKuUi/view",
              "pages": [
                14,
                16
              ],
              "note": "Batas emisi benda hitam pada slide 27-28 dan hukum Stefan-Boltzmann mendasari ketidaksamaan."
            }
          ]
        },
        {
          "title": "Masukkan pantulan ke radiositas",
          "content": "Radiositas adalah $J=\\varepsilon E_b+(1-\\varepsilon)G$. Kurangkan $E_b$ untuk memperoleh $$J-E_b=(1-\\varepsilon)(G-E_b).$$ Saat $G>E_b$, ruas kanan positif. Jadi, III benar dan II salah.",
          "formulaSources": [
            {
              "label": "MS3103_PindahPanasMassa-14-2024.pdf",
              "url": "https://drive.google.com/file/d/1Km_DDAlEDRP2WwcxUHOIftPFiUJlKuUi/view",
              "pages": [
                8,
                21
              ],
              "note": "Hasil selisih diturunkan dari radiositas permukaan opak dengan sifat abu-abu; tidak ada pelanggaran batas emisi."
            }
          ]
        }
      ],
      "conclusion": "Pernyataan I dan III benar.",
      "takeaway": "Batas benda hitam membatasi emisi pada suhu tertentu, bukan seluruh radiasi yang keluar setelah pantulan.",
      "topic": "Proses dan sifat radiasi",
      "sources": [
        {
          "label": "MS3103_PindahPanasMassa-14-2024.pdf",
          "url": "https://drive.google.com/file/d/1Km_DDAlEDRP2WwcxUHOIftPFiUJlKuUi/view",
          "pages": [
            14,
            16
          ],
          "note": "Batas emisi benda hitam pada slide 27-28 dan hukum Stefan-Boltzmann mendasari ketidaksamaan."
        },
        {
          "label": "MS3103_PindahPanasMassa-14-2024.pdf",
          "url": "https://drive.google.com/file/d/1Km_DDAlEDRP2WwcxUHOIftPFiUJlKuUi/view",
          "pages": [
            8,
            21
          ],
          "note": "Hasil selisih diturunkan dari radiositas permukaan opak dengan sifat abu-abu; tidak ada pelanggaran batas emisi."
        },
        {
          "label": "UP1_Perpan_PG_2024.pdf",
          "url": "https://drive.google.com/file/d/1aber6SW5ThoW0OEh6Gfs5hYekLHMohFt/view",
          "pages": [
            6
          ],
          "note": "Acuan pola saja: UP-1 2024 soal 22, memilah klaim sifat dan perpindahan radiasi. Soal latihan ini baru, bukan soal atau kunci UAS resmi."
        }
      ]
    },
    "en": {
      "title": "Does blackbody emission limit radiosity?",
      "prompt": "An opaque, diffuse, gray surface with $0<\\varepsilon<1$ receives strong irradiation. Its temperature remains fixed at $T$.\n\nI. Surface emission satisfies $E\\leq E_b(T)$.\n\nII. Radiosity $J$ can never exceed $E_b(T)$.\n\nIII. Reflected incident radiation can make $J>E_b(T)$.\n\nWhich combination is correct?",
      "options": [
        {
          "label": "I only",
          "feedback": "The emission bound is valid, but reflection can also make radiosity exceed blackbody emission at the surface temperature."
        },
        {
          "label": "I and III",
          "feedback": "A blackbody limits self-emission at the same temperature. Radiosity also includes reflection from an external source."
        },
        {
          "label": "II and III",
          "feedback": "Statements II and III conflict; only III is true for radiosity, while I is also true for emission."
        },
        {
          "label": "I, II, and III",
          "feedback": "Statement II incorrectly applies an emission bound to a quantity that also includes reflection."
        }
      ],
      "hint": "Check whether $J$ contains only energy generated by the surface itself.",
      "explanation": "$E=\\varepsilon E_b\\leq E_b$, but $J=\\varepsilon E_b+(1-\\varepsilon)G$. If $G>E_b$, then $J>E_b$ without violating the blackbody emission bound.",
      "known": "A surface at fixed temperature receives external radiant energy and reflects part of it.",
      "asked": "Distinguish the self-emission bound from the possible value of radiosity.",
      "given": [
        "$0<\\varepsilon<1$; the surface is opaque and gray.",
        "$T$ is fixed; irradiation $G$ can exceed $E_b(T)$."
      ],
      "assumptions": [
        "The surface is diffuse and gray, so total reflectivity equals one minus emissivity.",
        "Temperature control holds the temperature fixed despite strong irradiation."
      ],
      "diagramCaption": "$J$ combines emission $E$ with reflected incident radiation; the blackbody emission bound applies only to $E$.",
      "steps": [
        {
          "title": "Apply the bound to emission",
          "content": "A blackbody gives the greatest emission at a given temperature. Since $E=\\varepsilon E_b$ and $0<\\varepsilon<1$, $E<E_b$. Statement I is true.",
          "formulaSources": [
            {
              "label": "MS3103_PindahPanasMassa-14-2024.pdf",
              "url": "https://drive.google.com/file/d/1Km_DDAlEDRP2WwcxUHOIftPFiUJlKuUi/view",
              "pages": [
                14,
                16
              ],
              "note": "The blackbody emission bound on slides 27-28 and the Stefan-Boltzmann law support the inequality."
            }
          ]
        },
        {
          "title": "Include reflection in radiosity",
          "content": "Radiosity is $J=\\varepsilon E_b+(1-\\varepsilon)G$. Subtracting $E_b$ gives $$J-E_b=(1-\\varepsilon)(G-E_b).$$ If $G>E_b$, the right side is positive. Hence III is true and II is false.",
          "formulaSources": [
            {
              "label": "MS3103_PindahPanasMassa-14-2024.pdf",
              "url": "https://drive.google.com/file/d/1Km_DDAlEDRP2WwcxUHOIftPFiUJlKuUi/view",
              "pages": [
                8,
                21
              ],
              "note": "The difference follows from opaque-surface radiosity with gray properties; the emission bound remains intact."
            }
          ]
        }
      ],
      "conclusion": "Statements I and III are correct.",
      "takeaway": "The blackbody bound limits emission at a given temperature, not total outgoing radiation after reflection.",
      "topic": "Radiation processes and properties",
      "sources": [
        {
          "label": "MS3103_PindahPanasMassa-14-2024.pdf",
          "url": "https://drive.google.com/file/d/1Km_DDAlEDRP2WwcxUHOIftPFiUJlKuUi/view",
          "pages": [
            14,
            16
          ],
          "note": "The blackbody emission bound on slides 27-28 and the Stefan-Boltzmann law support the inequality."
        },
        {
          "label": "MS3103_PindahPanasMassa-14-2024.pdf",
          "url": "https://drive.google.com/file/d/1Km_DDAlEDRP2WwcxUHOIftPFiUJlKuUi/view",
          "pages": [
            8,
            21
          ],
          "note": "The difference follows from opaque-surface radiosity with gray properties; the emission bound remains intact."
        },
        {
          "label": "UP1_Perpan_PG_2024.pdf",
          "url": "https://drive.google.com/file/d/1aber6SW5ThoW0OEh6Gfs5hYekLHMohFt/view",
          "pages": [
            6
          ],
          "note": "Pattern reference only: UP-1 2024 question 22, selecting valid claims about radiation properties and transfer. The question is a new practice item, not an official UAS question or key."
        }
      ]
    }
  },
  {
    "number": 9,
    "module": 14,
    "difficulty": "menengah",
    "points": 3,
    "demand": "model",
    "correct": "b",
    "diagram": "surface",
    "id": {
      "title": "Menaksir emisivitas dari pengukuran radiositas",
      "prompt": "Detektor mengukur radiositas $J$ suatu permukaan opak, difus, dan abu-abu pada suhu seragam $T_s$. Kamu ingin mencari emisivitasnya. Rencana ukur mana yang cukup dan sah?",
      "options": [
        {
          "label": "Langsung gunakan $\\varepsilon=J/(\\sigma T_s^4)$.",
          "feedback": "Radiositas memuat pantulan. Pembagian ini hanya sah jika tidak ada kontribusi radiasi datang yang terpantul."
        },
        {
          "label": "Ukur juga $G$ dan pilih kondisi $G\\ne\\sigma T_s^4$, lalu gunakan $\\varepsilon=(J-G)/(\\sigma T_s^4-G)$.",
          "feedback": "Data tambahan menutup persamaan radiositas. Syarat penyebut tak nol mencegah kondisi ukur yang tidak dapat membedakan nilai emisivitas."
        },
        {
          "label": "Cukup ukur luas permukaan; iradiasi tidak diperlukan.",
          "feedback": "Luas mengubah fluks menjadi daya, tetapi tidak memisahkan emisi dari pantulan."
        },
        {
          "label": "Tetapkan absorptivitas nol karena detektor hanya melihat radiasi keluar.",
          "feedback": "Arah pengamatan detektor tidak menentukan absorptivitas material; asumsi itu tidak berasal dari data."
        }
      ],
      "hint": "Nyatakan radiasi keluar sebagai emisi ditambah pantulan sebelum mencari emisivitas.",
      "explanation": "$J=\\varepsilon\\sigma T_s^4+(1-\\varepsilon)G$. Karena itu, $J-G=\\varepsilon(\\sigma T_s^4-G)$. Pada $G=\\sigma T_s^4$, nilai $J$ sama untuk semua emisivitas dan pengukuran ini tidak cukup.",
      "known": "Detektor membaca radiositas, sementara suhu permukaan sudah diketahui.",
      "asked": "Pilih data tambahan dan persamaan untuk menentukan emisivitas.",
      "given": [
        "$J$ terukur dan $T_s$ diketahui.",
        "Permukaan opak, difus, dan abu-abu."
      ],
      "assumptions": [
        "Detektor dan pengukuran iradiasi merujuk pada permukaan serta rentang spektrum yang sama.",
        "Suhu, sifat, dan iradiasi cukup seragam untuk memakai satu nilai tiap besaran."
      ],
      "diagramCaption": "Detektor membaca $J$, bukan hanya $E$. Pengukuran $G$ memisahkan bagian emisi dan pantulan.",
      "steps": [
        {
          "title": "Susun persamaan pengukuran",
          "content": "Untuk permukaan opak abu-abu, $$J=\\varepsilon\\sigma T_s^4+(1-\\varepsilon)G.$$ Satu nilai $J$ dan $T_s$ saja belum menutup persamaan karena $G$ juga belum diketahui.",
          "formulaSources": [
            {
              "label": "MS3103_PindahPanasMassa-14-2024.pdf",
              "url": "https://drive.google.com/file/d/1Km_DDAlEDRP2WwcxUHOIftPFiUJlKuUi/view",
              "pages": [
                8,
                16,
                21
              ],
              "note": "Persamaan menggabungkan radiositas, emisi, dan hubungan sifat abu-abu dari materi."
            }
          ]
        },
        {
          "title": "Periksa apakah emisivitas dapat ditentukan",
          "content": "Atur ulang menjadi $$\\varepsilon=\\frac{J-G}{\\sigma T_s^4-G}.$$ Penyebut harus tak nol. Jika $G=\\sigma T_s^4$, persamaan awal menjadi $J=G$ untuk setiap $\\varepsilon$, sehingga eksperimen kehilangan kemampuan menentukan emisivitas.",
          "formulaSources": [
            {
              "label": "MS3103_PindahPanasMassa-14-2024.pdf",
              "url": "https://drive.google.com/file/d/1Km_DDAlEDRP2WwcxUHOIftPFiUJlKuUi/view",
              "pages": [
                8,
                20,
                21
              ],
              "note": "Bentuk inversi dan syarat penentuannya merupakan penurunan aljabar dari radiositas serta batas kesetimbangan."
            }
          ]
        }
      ],
      "conclusion": "Ukur iradiasi dan hindari kondisi iradiasi yang sama dengan emisi benda hitam pada suhu permukaan.",
      "takeaway": "Alat yang membaca radiasi keluar belum tentu mengukur emisi saja.",
      "topic": "Proses dan sifat radiasi",
      "sources": [
        {
          "label": "MS3103_PindahPanasMassa-14-2024.pdf",
          "url": "https://drive.google.com/file/d/1Km_DDAlEDRP2WwcxUHOIftPFiUJlKuUi/view",
          "pages": [
            8,
            16,
            21
          ],
          "note": "Persamaan menggabungkan radiositas, emisi, dan hubungan sifat abu-abu dari materi."
        },
        {
          "label": "MS3103_PindahPanasMassa-14-2024.pdf",
          "url": "https://drive.google.com/file/d/1Km_DDAlEDRP2WwcxUHOIftPFiUJlKuUi/view",
          "pages": [
            8,
            20,
            21
          ],
          "note": "Bentuk inversi dan syarat penentuannya merupakan penurunan aljabar dari radiositas serta batas kesetimbangan."
        },
        {
          "label": "UP2_Perpan_PG_2024.pdf",
          "url": "https://drive.google.com/file/d/1X2PoXKAw32RVOwfensjwveDN-F4JeSog/view",
          "pages": [
            5
          ],
          "note": "Acuan pola saja: UP-2 2024 soal 17, menentukan koefisien dari besaran yang terukur. Soal latihan ini baru, bukan soal atau kunci UAS resmi."
        }
      ]
    },
    "en": {
      "title": "Inferring emissivity from radiosity",
      "prompt": "A detector measures radiosity $J$ from an opaque, diffuse, gray surface at uniform temperature $T_s$. You want to find its emissivity. Which measurement plan is sufficient and valid?",
      "options": [
        {
          "label": "Directly use $\\varepsilon=J/(\\sigma T_s^4)$.",
          "feedback": "Radiosity includes reflection. This division is valid only when reflected incident radiation contributes nothing."
        },
        {
          "label": "Also measure $G$ and choose $G\\ne\\sigma T_s^4$, then use $\\varepsilon=(J-G)/(\\sigma T_s^4-G)$.",
          "feedback": "The additional measurement closes the radiosity equation. A nonzero denominator avoids a condition that cannot distinguish emissivity values."
        },
        {
          "label": "Only measure the surface area; irradiation is unnecessary.",
          "feedback": "Area converts flux to power, but it does not separate emission from reflection."
        },
        {
          "label": "Set absorptivity to zero because the detector sees only outgoing radiation.",
          "feedback": "The detector’s viewing direction does not determine material absorptivity; the data do not justify that assumption."
        }
      ],
      "hint": "Express outgoing radiation as emission plus reflection before solving for emissivity.",
      "explanation": "$J=\\varepsilon\\sigma T_s^4+(1-\\varepsilon)G$. Thus $J-G=\\varepsilon(\\sigma T_s^4-G)$. At $G=\\sigma T_s^4$, all emissivities give the same $J$, so the measurement cannot identify emissivity.",
      "known": "The detector reads radiosity, and the surface temperature is known.",
      "asked": "Select an additional measurement and an equation for emissivity.",
      "given": [
        "$J$ is measured and $T_s$ is known.",
        "The surface is opaque, diffuse, and gray."
      ],
      "assumptions": [
        "The detector and irradiation measurement refer to the same surface and spectral range.",
        "Temperature, properties, and irradiation are sufficiently uniform to use one value for each quantity."
      ],
      "diagramCaption": "The detector reads $J$, not just $E$. Measuring $G$ separates the emission and reflection contributions.",
      "steps": [
        {
          "title": "Write the measurement equation",
          "content": "For an opaque gray surface, $$J=\\varepsilon\\sigma T_s^4+(1-\\varepsilon)G.$$ Measurements of $J$ and $T_s$ alone do not close the equation because $G$ is also unknown.",
          "formulaSources": [
            {
              "label": "MS3103_PindahPanasMassa-14-2024.pdf",
              "url": "https://drive.google.com/file/d/1Km_DDAlEDRP2WwcxUHOIftPFiUJlKuUi/view",
              "pages": [
                8,
                16,
                21
              ],
              "note": "The equation combines the lecture’s radiosity, emission, and gray-property relations."
            }
          ]
        },
        {
          "title": "Check whether emissivity can be identified",
          "content": "Rearrange to obtain $$\\varepsilon=\\frac{J-G}{\\sigma T_s^4-G}.$$ The denominator must be nonzero. If $G=\\sigma T_s^4$, the original relation becomes $J=G$ for every $\\varepsilon$, so the experiment cannot identify emissivity.",
          "formulaSources": [
            {
              "label": "MS3103_PindahPanasMassa-14-2024.pdf",
              "url": "https://drive.google.com/file/d/1Km_DDAlEDRP2WwcxUHOIftPFiUJlKuUi/view",
              "pages": [
                8,
                20,
                21
              ],
              "note": "The inverse relation and its condition follow algebraically from radiosity and the equilibrium limit."
            }
          ]
        }
      ],
      "conclusion": "Measure irradiation and avoid irradiation equal to blackbody emission at the surface temperature.",
      "takeaway": "A detector of outgoing radiation does not necessarily measure emission alone.",
      "topic": "Radiation processes and properties",
      "sources": [
        {
          "label": "MS3103_PindahPanasMassa-14-2024.pdf",
          "url": "https://drive.google.com/file/d/1Km_DDAlEDRP2WwcxUHOIftPFiUJlKuUi/view",
          "pages": [
            8,
            16,
            21
          ],
          "note": "The equation combines the lecture’s radiosity, emission, and gray-property relations."
        },
        {
          "label": "MS3103_PindahPanasMassa-14-2024.pdf",
          "url": "https://drive.google.com/file/d/1Km_DDAlEDRP2WwcxUHOIftPFiUJlKuUi/view",
          "pages": [
            8,
            20,
            21
          ],
          "note": "The inverse relation and its condition follow algebraically from radiosity and the equilibrium limit."
        },
        {
          "label": "UP2_Perpan_PG_2024.pdf",
          "url": "https://drive.google.com/file/d/1X2PoXKAw32RVOwfensjwveDN-F4JeSog/view",
          "pages": [
            5
          ],
          "note": "Pattern reference only: UP-2 2024 question 17, inferring a coefficient from a measured quantity. The question is a new practice item, not an official UAS question or key."
        }
      ]
    }
  },
  {
    "number": 10,
    "module": 14,
    "difficulty": "lanjut",
    "points": 4,
    "demand": "model",
    "correct": "a",
    "diagram": "surface",
    "id": {
      "title": "Model pelat yang meneruskan radiasi",
      "prompt": "Sebuah pelat tipis semitransparan memiliki suhu tetap. Iradiasi dari sisi belakang meningkat, sedangkan iradiasi depan tetap. Sifat pelat, bentuk spektrum, dan sebaran arah radiasi tetap. Detektor mengamati seluruh radiasi yang meninggalkan sisi depan. Model mana yang harus dipakai?",
      "options": [
        {
          "label": "Jumlahkan emisi depan, pantulan iradiasi depan, dan transmisi iradiasi belakang; gunakan neraca energi pada kedua sisi.",
          "feedback": "Pelat meneruskan sebagian radiasi belakang ke depan. Neraca sisi depan dan neraca energi pelat harus memasukkan jalur tersebut."
        },
        {
          "label": "Gunakan $J_f=E_f+\\rho_fG_f$ karena semua pelat mengikuti model opak.",
          "feedback": "Model ini menghilangkan transmisi dari belakang, padahal pelat dinyatakan semitransparan."
        },
        {
          "label": "Gunakan $\\alpha+\\rho=1$ pada setiap sisi tanpa suku transmisi.",
          "feedback": "Untuk pelat semitransparan, neraca fraksi harus memuat transmisi sehingga jumlah tiga fraksi sama dengan satu."
        },
        {
          "label": "Anggap radiasi keluar depan hanya berupa emisi karena suhu tetap.",
          "feedback": "Suhu tetap menahan emisi tetap, tetapi pantulan dan transmisi tetap dapat menyumbang radiasi keluar."
        }
      ],
      "hint": "Ikuti setiap asal radiasi yang dapat keluar dari sisi depan.",
      "explanation": "Radiasi keluar depan adalah $J_f=E_f+\\rho_fG_f+\\tau_{b\\to f}G_b$. Kenaikan $G_b$ dapat menaikkan $J_f$ meskipun suhu dan emisi tetap.",
      "known": "Pelat semitransparan menerima radiasi dari dua sisi pada suhu tetap; hanya iradiasi belakang yang berubah.",
      "asked": "Pilih model radiasi depan dan neraca energi yang sesuai.",
      "given": [
        "$T$, $G_f$ tetap; $G_b$ meningkat.",
        "$\\tau_{b\\to f}>0$; indeks $f$ berarti depan dan $b$ belakang."
      ],
      "assumptions": [
        "Koefisien efektif absorpsi, refleksi, dan transmisi sudah mencakup lintasan di dalam pelat untuk distribusi radiasi yang ditinjau.",
        "Sifat pelat tetap dan tidak ada sumber radiasi aktif; pengendali menjaga suhu seragam."
      ],
      "diagramCaption": "Radiasi dari belakang dapat menembus pelat dan keluar di depan, selain emisi dan pantulan di sisi depan.",
      "steps": [
        {
          "title": "Masukkan jalur transmisi",
          "content": "Untuk berkas datang dari tiap sisi, neraca fraksinya adalah $$\\alpha+\\rho+\\tau=1.$$ Karena pelat semitransparan, kita tidak dapat menghapus $\\tau$.",
          "formulaSources": [
            {
              "label": "MS3103_PindahPanasMassa-14-2024.pdf",
              "url": "https://drive.google.com/file/d/1Km_DDAlEDRP2WwcxUHOIftPFiUJlKuUi/view",
              "pages": [
                7,
                8
              ],
              "note": "Neraca tiga fraksi tertulis pada slide 14-15; penghapusan transmisi hanya berlaku bagi permukaan opak."
            }
          ]
        },
        {
          "title": "Susun radiasi keluar depan",
          "content": "Jumlahkan tiga asal radiasi: $$J_f=E_f+\\rho_fG_f+\\tau_{b\\to f}G_b.$$ Dengan suhu dan sifat tetap, $\\Delta J_f=\\tau_{b\\to f}\\Delta G_b>0$.",
          "formulaSources": [
            {
              "label": "MS3103_PindahPanasMassa-14-2024.pdf",
              "url": "https://drive.google.com/file/d/1Km_DDAlEDRP2WwcxUHOIftPFiUJlKuUi/view",
              "pages": [
                7,
                8,
                11
              ],
              "note": "Persamaan sisi depan diturunkan dengan menambah jalur transmisi pada pembagian radiasi; bukan salinan persamaan radiositas opak."
            }
          ]
        },
        {
          "title": "Tutup neraca energi pelat",
          "content": "Per luas pelat, energi radiasi yang diserap adalah $\\alpha_fG_f+\\alpha_bG_b$. Emisi keluar mencakup $E_f+E_{\\mathrm{back}}$, dengan $E_{\\mathrm{back}}$ menyatakan emisi sisi belakang. Kontrol suhu menyeimbangkan selisih keduanya. Kedua sisi harus masuk neraca.",
          "formulaSources": [
            {
              "label": "MS3103_PindahPanasMassa-14-2024.pdf",
              "url": "https://drive.google.com/file/d/1Km_DDAlEDRP2WwcxUHOIftPFiUJlKuUi/view",
              "pages": [
                7,
                8
              ],
              "note": "Neraca dua sisi diturunkan dari pembagian radiasi datang dan emisi pada masing-masing muka; notasi sisi belakang dibedakan dari notasi benda hitam."
            }
          ]
        }
      ],
      "conclusion": "Model harus memuat transmisi dari belakang serta neraca energi dua sisi.",
      "takeaway": "Suhu tetap tidak menghilangkan perubahan radiasi keluar akibat pantulan atau transmisi.",
      "topic": "Proses dan sifat radiasi",
      "sources": [
        {
          "label": "MS3103_PindahPanasMassa-14-2024.pdf",
          "url": "https://drive.google.com/file/d/1Km_DDAlEDRP2WwcxUHOIftPFiUJlKuUi/view",
          "pages": [
            7,
            8
          ],
          "note": "Neraca tiga fraksi tertulis pada slide 14-15; penghapusan transmisi hanya berlaku bagi permukaan opak."
        },
        {
          "label": "MS3103_PindahPanasMassa-14-2024.pdf",
          "url": "https://drive.google.com/file/d/1Km_DDAlEDRP2WwcxUHOIftPFiUJlKuUi/view",
          "pages": [
            7,
            8,
            11
          ],
          "note": "Persamaan sisi depan diturunkan dengan menambah jalur transmisi pada pembagian radiasi; bukan salinan persamaan radiositas opak."
        },
        {
          "label": "MS3103_PindahPanasMassa-14-2024.pdf",
          "url": "https://drive.google.com/file/d/1Km_DDAlEDRP2WwcxUHOIftPFiUJlKuUi/view",
          "pages": [
            7,
            8
          ],
          "note": "Neraca dua sisi diturunkan dari pembagian radiasi datang dan emisi pada masing-masing muka; notasi sisi belakang dibedakan dari notasi benda hitam."
        },
        {
          "label": "UP1_Perpan_PG_2024.pdf",
          "url": "https://drive.google.com/file/d/1aber6SW5ThoW0OEh6Gfs5hYekLHMohFt/view",
          "pages": [
            4
          ],
          "note": "Acuan pola saja: UP-1 2024 soal 15, memilih model dari syarat fisiknya. Soal latihan ini baru, bukan soal atau kunci UAS resmi."
        }
      ]
    },
    "en": {
      "title": "Modeling a radiation-transmitting plate",
      "prompt": "A thin semitransparent plate remains at fixed temperature. Irradiation from the back increases while front irradiation stays fixed. Plate properties and the spectral and directional distributions stay fixed. A detector observes all radiation leaving the front face. Which model is required?",
      "options": [
        {
          "label": "Add front emission, reflection of front irradiation, and transmission of back irradiation; balance energy on both faces.",
          "feedback": "The plate transmits some back irradiation to the front. The front radiation balance and the plate energy balance must include this path."
        },
        {
          "label": "Use $J_f=E_f+\\rho_fG_f$ because every plate follows the opaque model.",
          "feedback": "This model omits back-to-front transmission even though the plate is semitransparent."
        },
        {
          "label": "Use $\\alpha+\\rho=1$ on each face without a transmission term.",
          "feedback": "For a semitransparent plate, the fraction balance must include transmission so all three fractions sum to one."
        },
        {
          "label": "Treat front outgoing radiation as emission alone because temperature is fixed.",
          "feedback": "Fixed temperature holds emission constant, but reflection and transmission can still contribute to outgoing radiation."
        }
      ],
      "hint": "Trace each source of radiation that can leave the front face.",
      "explanation": "Front outgoing radiation is $J_f=E_f+\\rho_fG_f+\\tau_{b\\to f}G_b$. Increasing $G_b$ can increase $J_f$ while temperature and emission remain fixed.",
      "known": "A semitransparent plate receives radiation on both faces at fixed temperature; only back irradiation changes.",
      "asked": "Choose a suitable front-radiation model and energy balance.",
      "given": [
        "$T$ and $G_f$ stay fixed; $G_b$ increases.",
        "$\\tau_{b\\to f}>0$; subscripts $f$ and $b$ denote front and back."
      ],
      "assumptions": [
        "Effective absorption, reflection, and transmission coefficients include paths within the plate for the radiation distributions considered.",
        "Plate properties remain fixed, with no active radiation source; temperature control keeps the plate isothermal."
      ],
      "diagramCaption": "Back irradiation can pass through the plate and leave the front, in addition to front emission and reflection.",
      "steps": [
        {
          "title": "Include the transmission path",
          "content": "For irradiation from either face, the fraction balance is $$\\alpha+\\rho+\\tau=1.$$ Since the plate is semitransparent, $\\tau$ cannot be removed.",
          "formulaSources": [
            {
              "label": "MS3103_PindahPanasMassa-14-2024.pdf",
              "url": "https://drive.google.com/file/d/1Km_DDAlEDRP2WwcxUHOIftPFiUJlKuUi/view",
              "pages": [
                7,
                8
              ],
              "note": "The three-fraction balance appears on slides 14-15; removing transmission applies only to opaque surfaces."
            }
          ]
        },
        {
          "title": "Write front outgoing radiation",
          "content": "Add the three contributions: $$J_f=E_f+\\rho_fG_f+\\tau_{b\\to f}G_b.$$ With temperature and properties fixed, $\\Delta J_f=\\tau_{b\\to f}\\Delta G_b>0$.",
          "formulaSources": [
            {
              "label": "MS3103_PindahPanasMassa-14-2024.pdf",
              "url": "https://drive.google.com/file/d/1Km_DDAlEDRP2WwcxUHOIftPFiUJlKuUi/view",
              "pages": [
                7,
                8,
                11
              ],
              "note": "The front-face relation adds transmission to the radiation partition; it is not a copied opaque-surface radiosity relation."
            }
          ]
        },
        {
          "title": "Close the plate energy balance",
          "content": "Per unit plate area, absorbed radiant power is $\\alpha_fG_f+\\alpha_bG_b$. Outgoing emission includes $E_f+E_{\\mathrm{back}}$, where $E_{\\mathrm{back}}$ denotes back-face emission. Temperature control balances the difference. Both faces must enter the energy balance.",
          "formulaSources": [
            {
              "label": "MS3103_PindahPanasMassa-14-2024.pdf",
              "url": "https://drive.google.com/file/d/1Km_DDAlEDRP2WwcxUHOIftPFiUJlKuUi/view",
              "pages": [
                7,
                8
              ],
              "note": "The two-face balance follows from incident-radiation partition and emission on each face; back-face notation is distinguished from blackbody notation."
            }
          ]
        }
      ],
      "conclusion": "The model must include back-to-front transmission and an energy balance on both faces.",
      "takeaway": "Fixed temperature does not remove changes in outgoing radiation caused by reflection or transmission.",
      "topic": "Radiation processes and properties",
      "sources": [
        {
          "label": "MS3103_PindahPanasMassa-14-2024.pdf",
          "url": "https://drive.google.com/file/d/1Km_DDAlEDRP2WwcxUHOIftPFiUJlKuUi/view",
          "pages": [
            7,
            8
          ],
          "note": "The three-fraction balance appears on slides 14-15; removing transmission applies only to opaque surfaces."
        },
        {
          "label": "MS3103_PindahPanasMassa-14-2024.pdf",
          "url": "https://drive.google.com/file/d/1Km_DDAlEDRP2WwcxUHOIftPFiUJlKuUi/view",
          "pages": [
            7,
            8,
            11
          ],
          "note": "The front-face relation adds transmission to the radiation partition; it is not a copied opaque-surface radiosity relation."
        },
        {
          "label": "MS3103_PindahPanasMassa-14-2024.pdf",
          "url": "https://drive.google.com/file/d/1Km_DDAlEDRP2WwcxUHOIftPFiUJlKuUi/view",
          "pages": [
            7,
            8
          ],
          "note": "The two-face balance follows from incident-radiation partition and emission on each face; back-face notation is distinguished from blackbody notation."
        },
        {
          "label": "UP1_Perpan_PG_2024.pdf",
          "url": "https://drive.google.com/file/d/1aber6SW5ThoW0OEh6Gfs5hYekLHMohFt/view",
          "pages": [
            4
          ],
          "note": "Pattern reference only: UP-1 2024 question 15, selecting a model from its physical conditions. The question is a new practice item, not an official UAS question or key."
        }
      ]
    },
    "diagramData": {
      "transmissive": 1
    }
  },
  {
    "number": 11,
    "module": 14,
    "difficulty": "menengah",
    "points": 2,
    "demand": "reasoning",
    "correct": "d",
    "diagram": "surface",
    "id": {
      "title": "Luas, waktu, dan arah emisi difus",
      "prompt": "Permukaan seragam memancarkan secara difus pada suhu dan sifat tetap. Bandingkan keadaan berikut.\n\nI. Melipatgandakan luas menggandakan daya emisi total, tetapi tidak mengubah $E$.\n\nII. Melipatgandakan durasi menggandakan energi emisi pada keadaan tunak.\n\nIII. Dua sudut ruang kecil yang sama menerima daya sama dari elemen luas yang sama. Arahnya normal dan $60^\\circ$ dari normal.\n\nKombinasi mana yang benar?",
      "options": [
        {
          "label": "I saja",
          "feedback": "Pengaruh luas benar, tetapi energi pada daya tetap juga sebanding dengan durasi."
        },
        {
          "label": "II dan III",
          "feedback": "Pengaruh waktu benar, tetapi daya ke sudut ruang kecil masih memuat faktor proyeksi arah."
        },
        {
          "label": "I dan III",
          "feedback": "Pengaruh luas benar, tetapi difus berarti intensitas tetap terhadap arah, bukan daya ke setiap sudut ruang sama."
        },
        {
          "label": "I dan II",
          "feedback": "Daya total sebanding dengan luas, energi sebanding dengan waktu, sedangkan daya arah memuat faktor kosinus."
        }
      ],
      "hint": "Bedakan fluks, daya, energi, dan intensitas arah sebelum membandingkan keadaan.",
      "explanation": "$q=EA$ dan $Q=q\\Delta t$. Untuk emisi difus, $I$ tetap terhadap arah, tetapi $dq=I\\,dA\\cos\\theta\\,d\\omega$ tetap memuat proyeksi luas.",
      "known": "Suhu, sifat, dan emisi per luas tetap; soal mengubah luas, durasi, atau arah pengamatan secara terpisah.",
      "asked": "Nilai tiga perubahan tanpa menyamakan intensitas dengan daya arah.",
      "given": [
        "Permukaan seragam dengan emisi difus dan tunak.",
        "Dua arah memakai $dA$ dan $d\\omega$ yang sama, pada $\\theta=0^\\circ$ dan $60^\\circ$."
      ],
      "assumptions": [
        "Perbandingan luas tidak mengubah suhu atau sifat permukaan.",
        "Sudut ruang cukup kecil untuk memakai satu sudut proyeksi pada setiap arah."
      ],
      "diagramCaption": "Radiasi keluar dapat diamati pada berbagai arah; daya ke sudut ruang kecil mengikuti luas permukaan yang terproyeksi.",
      "steps": [
        {
          "title": "Hubungkan fluks dengan daya dan energi",
          "content": "Pada emisi seragam, $q=EA$. Pada keadaan tunak, $Q=q\\Delta t$. Jadi, luas dua kali memberi daya dua kali, dan durasi dua kali memberi energi dua kali. I dan II benar.",
          "formulaSources": [
            {
              "label": "MS3103_PindahPanasMassa-14-2024.pdf",
              "url": "https://drive.google.com/file/d/1Km_DDAlEDRP2WwcxUHOIftPFiUJlKuUi/view",
              "pages": [
                10,
                24
              ],
              "note": "Definisi fluks, daya arah, dan contoh energi selama selang waktu mendasari dua hubungan integrasi."
            }
          ]
        },
        {
          "title": "Periksa proyeksi arah",
          "content": "Emisi difus berarti $I$ tidak bergantung pada arah. Namun, $$dq=I\\,dA\\cos\\theta\\,d\\omega.$$ Untuk sudut ruang dan luas yang sama, arah $60^\\circ$ memberi faktor $\\cos60^\\circ=1/2$ dibanding arah normal. III salah.",
          "formulaSources": [
            {
              "label": "MS3103_PindahPanasMassa-14-2024.pdf",
              "url": "https://drive.google.com/file/d/1Km_DDAlEDRP2WwcxUHOIftPFiUJlKuUi/view",
              "pages": [
                10,
                24,
                25
              ],
              "note": "Faktor proyeksi pada slide 19 dan contoh arah pada slide 47-49 mendasari perbandingan; nilai setengah dihitung dari kosinus."
            }
          ]
        }
      ],
      "conclusion": "Pernyataan I dan II benar; daya arah pada sudut ruang yang sama tidak harus sama.",
      "takeaway": "Emisi difus memiliki intensitas yang sama terhadap arah, tetapi luas proyeksi tetap bergantung pada arah.",
      "topic": "Proses dan sifat radiasi",
      "sources": [
        {
          "label": "MS3103_PindahPanasMassa-14-2024.pdf",
          "url": "https://drive.google.com/file/d/1Km_DDAlEDRP2WwcxUHOIftPFiUJlKuUi/view",
          "pages": [
            10,
            24
          ],
          "note": "Definisi fluks, daya arah, dan contoh energi selama selang waktu mendasari dua hubungan integrasi."
        },
        {
          "label": "MS3103_PindahPanasMassa-14-2024.pdf",
          "url": "https://drive.google.com/file/d/1Km_DDAlEDRP2WwcxUHOIftPFiUJlKuUi/view",
          "pages": [
            10,
            24,
            25
          ],
          "note": "Faktor proyeksi pada slide 19 dan contoh arah pada slide 47-49 mendasari perbandingan; nilai setengah dihitung dari kosinus."
        },
        {
          "label": "UP2_Perpan_PG_2024.pdf",
          "url": "https://drive.google.com/file/d/1X2PoXKAw32RVOwfensjwveDN-F4JeSog/view",
          "pages": [
            10
          ],
          "note": "Acuan pola saja: UP-2 2024 soal 36, membedakan besaran lokal dan besaran hasil integrasi. Soal latihan ini baru, bukan soal atau kunci UAS resmi."
        }
      ]
    },
    "en": {
      "title": "Area, time, and diffuse emission direction",
      "prompt": "A uniform surface emits diffusely at fixed temperature and properties. Consider the following changes.\n\nI. Doubling area doubles total emitted power but leaves $E$ unchanged.\n\nII. Doubling duration doubles emitted energy under steady emission.\n\nIII. Two equal small solid angles, one along the normal and one at $60^\\circ$ to the normal, receive equal power from the same area element.\n\nWhich combination is correct?",
      "options": [
        {
          "label": "I only",
          "feedback": "The area effect is correct, but energy at fixed power is also proportional to duration."
        },
        {
          "label": "II and III",
          "feedback": "The time effect is correct, but power into a small solid angle still includes a directional projection factor."
        },
        {
          "label": "I and III",
          "feedback": "The area effect is correct, but diffuse means direction-independent intensity, not equal power into every solid angle."
        },
        {
          "label": "I and II",
          "feedback": "Total power is proportional to area, energy is proportional to time, and directional power includes a cosine factor."
        }
      ],
      "hint": "Distinguish flux, power, energy, and directional intensity before comparing the changes.",
      "explanation": "$q=EA$ and $Q=q\\Delta t$. For diffuse emission, $I$ is direction-independent, but $dq=I\\,dA\\cos\\theta\\,d\\omega$ still contains an area-projection factor.",
      "known": "Temperature, properties, and emission per unit area stay fixed; area, duration, and viewing direction are changed separately.",
      "asked": "Assess the three changes without equating intensity with directional power.",
      "given": [
        "The uniform surface has diffuse, steady emission.",
        "Both directions use the same $dA$ and $d\\omega$, at $\\theta=0^\\circ$ and $60^\\circ$."
      ],
      "assumptions": [
        "Changing area does not change surface temperature or properties.",
        "Each solid angle is small enough to use one projection angle for that direction."
      ],
      "diagramCaption": "Outgoing radiation can be viewed in different directions; power into a small solid angle follows projected surface area.",
      "steps": [
        {
          "title": "Relate flux to power and energy",
          "content": "For uniform emission, $q=EA$. At steady state, $Q=q\\Delta t$. Thus, doubling area doubles power, and doubling duration doubles energy. I and II are true.",
          "formulaSources": [
            {
              "label": "MS3103_PindahPanasMassa-14-2024.pdf",
              "url": "https://drive.google.com/file/d/1Km_DDAlEDRP2WwcxUHOIftPFiUJlKuUi/view",
              "pages": [
                10,
                24
              ],
              "note": "The flux and directional-power definitions and the time-integrated energy example support these relations."
            }
          ]
        },
        {
          "title": "Check the directional projection",
          "content": "Diffuse emission means $I$ does not depend on direction. However, $$dq=I\\,dA\\cos\\theta\\,d\\omega.$$ For equal solid angles and area, the $60^\\circ$ direction gives a factor $\\cos60^\\circ=1/2$ relative to the normal. III is false.",
          "formulaSources": [
            {
              "label": "MS3103_PindahPanasMassa-14-2024.pdf",
              "url": "https://drive.google.com/file/d/1Km_DDAlEDRP2WwcxUHOIftPFiUJlKuUi/view",
              "pages": [
                10,
                24,
                25
              ],
              "note": "The projection factor on slide 19 and directional examples on slides 47-49 support the comparison; the half-factor follows from the cosine."
            }
          ]
        }
      ],
      "conclusion": "Statements I and II are correct; directional powers into equal solid angles need not be equal.",
      "takeaway": "Diffuse emission has direction-independent intensity, but projected area still depends on direction.",
      "topic": "Radiation processes and properties",
      "sources": [
        {
          "label": "MS3103_PindahPanasMassa-14-2024.pdf",
          "url": "https://drive.google.com/file/d/1Km_DDAlEDRP2WwcxUHOIftPFiUJlKuUi/view",
          "pages": [
            10,
            24
          ],
          "note": "The flux and directional-power definitions and the time-integrated energy example support these relations."
        },
        {
          "label": "MS3103_PindahPanasMassa-14-2024.pdf",
          "url": "https://drive.google.com/file/d/1Km_DDAlEDRP2WwcxUHOIftPFiUJlKuUi/view",
          "pages": [
            10,
            24,
            25
          ],
          "note": "The projection factor on slide 19 and directional examples on slides 47-49 support the comparison; the half-factor follows from the cosine."
        },
        {
          "label": "UP2_Perpan_PG_2024.pdf",
          "url": "https://drive.google.com/file/d/1X2PoXKAw32RVOwfensjwveDN-F4JeSog/view",
          "pages": [
            10
          ],
          "note": "Pattern reference only: UP-2 2024 question 36, distinguishing a local quantity from an integrated quantity. The question is a new practice item, not an official UAS question or key."
        }
      ]
    }
  },
  {
    "number": 12,
    "module": 14,
    "difficulty": "lanjut",
    "points": 3,
    "demand": "reasoning",
    "correct": "c",
    "diagram": "spectrum",
    "id": {
      "title": "Emisivitas total lapisan selektif",
      "prompt": "Permukaan difus memiliki $\\varepsilon_\\lambda=\\varepsilon_{<}$ untuk $\\lambda<\\lambda_c$ dan $\\varepsilon_\\lambda=\\varepsilon_{>}$ untuk $\\lambda>\\lambda_c$, dengan $\\varepsilon_{<}>\\varepsilon_{>}$. Kedua nilai spektral dan $\\lambda_c$ tidak berubah saat suhu naik. Apa yang terjadi pada emisivitas total?",
      "options": [
        {
          "label": "Tetap, karena semua nilai emisivitas spektral tetap.",
          "feedback": "Rata-rata total juga bergantung pada spektrum benda hitam yang menjadi pembobot, dan spektrum itu berubah terhadap suhu."
        },
        {
          "label": "Turun, karena kenaikan suhu menggeser emisi ke panjang gelombang lebih panjang.",
          "feedback": "Arah pergeserannya terbalik: kenaikan suhu menambah fraksi emisi pada panjang gelombang pendek."
        },
        {
          "label": "Naik, karena fraksi emisi yang mendapat emisivitas lebih tinggi bertambah.",
          "feedback": "Fraksi di bawah batas panjang gelombang tetap meningkat saat suhu naik; rata-rata mendapat bobot lebih besar pada nilai emisivitas tinggi."
        },
        {
          "label": "Selalu sama dengan emisivitas tepat pada panjang gelombang puncak.",
          "feedback": "Emisivitas total adalah rata-rata seluruh spektrum, bukan nilai pada satu titik."
        }
      ],
      "hint": "Tulis emisivitas total sebagai gabungan dua fraksi spektrum.",
      "explanation": "$\\varepsilon(T)=\\varepsilon_{>}+(\\varepsilon_{<}-\\varepsilon_{>})F_{0\\to\\lambda_c}(T)$. Pada $\\lambda_c$ tetap, fraksi $F$ naik saat suhu naik. Karena selisih emisivitas positif, emisivitas total ikut naik.",
      "known": "Sifat spektral berbentuk dua tingkat, dengan nilai lebih tinggi pada panjang gelombang pendek.",
      "asked": "Tentukan arah perubahan emisivitas total ketika suhu naik.",
      "given": [
        "$\\varepsilon_{<}>\\varepsilon_{>}$; kedua nilai dan $\\lambda_c$ tetap.",
        "Suhu mutlak $T$ meningkat."
      ],
      "assumptions": [
        "Sifat difus berlaku sehingga cukup memakai pembobotan spektral.",
        "Perubahan suhu tidak mengubah bahan atau keadaan permukaannya."
      ],
      "diagramCaption": "Sifat selektif bernilai tinggi di kiri $\\lambda_c$ dan rendah di kanan; kenaikan suhu mengubah bobot spektrum pada kedua daerah.",
      "steps": [
        {
          "title": "Tulis rata-rata dua daerah",
          "content": "Dengan $F=F_{0\\to\\lambda_c}(T)$, integrasi spektral memberi $$\\varepsilon(T)=\\varepsilon_{<}F+\\varepsilon_{>}(1-F)=\\varepsilon_{>}+(\\varepsilon_{<}-\\varepsilon_{>})F.$$ Kedua bobot berjumlah satu.",
          "formulaSources": [
            {
              "label": "MS3103_PindahPanasMassa-14-2024.pdf",
              "url": "https://drive.google.com/file/d/1Km_DDAlEDRP2WwcxUHOIftPFiUJlKuUi/view",
              "pages": [
                17,
                21,
                23
              ],
              "note": "Fungsi fraksi dan contoh sifat spektral dua tingkat mendasari bentuk rata-rata; aljabar diturunkan untuk data simbolik soal."
            }
          ]
        },
        {
          "title": "Ikuti perubahan bobot",
          "content": "Pada batas $\\lambda_c$ tetap, kenaikan $T$ menaikkan produk $\\lambda_cT$ dan fraksi $F$. Karena $\\varepsilon_{<}-\\varepsilon_{>}>0$, kenaikan $F$ menaikkan $\\varepsilon(T)$. Nilainya tetap di antara dua emisivitas spektral.",
          "formulaSources": [
            {
              "label": "MS3103_PindahPanasMassa-14-2024.pdf",
              "url": "https://drive.google.com/file/d/1Km_DDAlEDRP2WwcxUHOIftPFiUJlKuUi/view",
              "pages": [
                16,
                17,
                18
              ],
              "note": "Hukum pergeseran dan fungsi fraksi pada slide 31-36 mendasari perubahan bobot serta pemeriksaan batas."
            }
          ]
        }
      ],
      "conclusion": "Emisivitas total naik walaupun nilai emisivitas pada tiap panjang gelombang tetap.",
      "takeaway": "Sifat total dapat berubah karena bobot spektrumnya berubah, meski sifat spektralnya tetap.",
      "topic": "Proses dan sifat radiasi",
      "sources": [
        {
          "label": "MS3103_PindahPanasMassa-14-2024.pdf",
          "url": "https://drive.google.com/file/d/1Km_DDAlEDRP2WwcxUHOIftPFiUJlKuUi/view",
          "pages": [
            17,
            21,
            23
          ],
          "note": "Fungsi fraksi dan contoh sifat spektral dua tingkat mendasari bentuk rata-rata; aljabar diturunkan untuk data simbolik soal."
        },
        {
          "label": "MS3103_PindahPanasMassa-14-2024.pdf",
          "url": "https://drive.google.com/file/d/1Km_DDAlEDRP2WwcxUHOIftPFiUJlKuUi/view",
          "pages": [
            16,
            17,
            18
          ],
          "note": "Hukum pergeseran dan fungsi fraksi pada slide 31-36 mendasari perubahan bobot serta pemeriksaan batas."
        },
        {
          "label": "UP1_Perpan_PG_2024.pdf",
          "url": "https://drive.google.com/file/d/1aber6SW5ThoW0OEh6Gfs5hYekLHMohFt/view",
          "pages": [
            8
          ],
          "note": "Acuan pola saja: UP-1 2024 soal 29, menilai perubahan sifat efektif. Soal latihan ini baru, bukan soal atau kunci UAS resmi."
        }
      ]
    },
    "en": {
      "title": "Total emissivity of a selective coating",
      "prompt": "A diffuse surface has $\\varepsilon_\\lambda=\\varepsilon_{<}$ for $\\lambda<\\lambda_c$ and $\\varepsilon_\\lambda=\\varepsilon_{>}$ for $\\lambda>\\lambda_c$, with $\\varepsilon_{<}>\\varepsilon_{>}$. Both spectral values and $\\lambda_c$ remain fixed as temperature rises. What happens to total emissivity?",
      "options": [
        {
          "label": "It stays fixed because every spectral emissivity stays fixed.",
          "feedback": "The total average also depends on blackbody spectral weights, which change with temperature."
        },
        {
          "label": "It falls because a temperature rise shifts emission to longer wavelengths.",
          "feedback": "The shift is reversed: a temperature rise increases the emission fraction at shorter wavelengths."
        },
        {
          "label": "It rises because more emission receives the higher emissivity value.",
          "feedback": "The fraction below the fixed wavelength limit grows as temperature rises, giving the higher emissivity more weight."
        },
        {
          "label": "It always equals emissivity exactly at the peak wavelength.",
          "feedback": "Total emissivity averages the full spectrum; it is not a property value at one point."
        }
      ],
      "hint": "Write total emissivity as a combination of two spectral fractions.",
      "explanation": "$\\varepsilon(T)=\\varepsilon_{>}+(\\varepsilon_{<}-\\varepsilon_{>})F_{0\\to\\lambda_c}(T)$. At fixed $\\lambda_c$, fraction $F$ rises with temperature. Since the emissivity difference is positive, total emissivity also rises.",
      "known": "The spectral property has two levels, with the higher value at shorter wavelengths.",
      "asked": "Find the direction of the change in total emissivity as temperature rises.",
      "given": [
        "$\\varepsilon_{<}>\\varepsilon_{>}$; both values and $\\lambda_c$ stay fixed.",
        "Absolute temperature $T$ increases."
      ],
      "assumptions": [
        "The surface is diffuse, so spectral weighting is sufficient.",
        "The temperature change does not alter the material or surface condition."
      ],
      "diagramCaption": "The selective property is high to the left of $\\lambda_c$ and low to the right; a temperature rise changes the spectral weights in both regions.",
      "steps": [
        {
          "title": "Write the two-region average",
          "content": "Let $F=F_{0\\to\\lambda_c}(T)$. Spectral integration gives $$\\varepsilon(T)=\\varepsilon_{<}F+\\varepsilon_{>}(1-F)=\\varepsilon_{>}+(\\varepsilon_{<}-\\varepsilon_{>})F.$$ The two weights sum to one.",
          "formulaSources": [
            {
              "label": "MS3103_PindahPanasMassa-14-2024.pdf",
              "url": "https://drive.google.com/file/d/1Km_DDAlEDRP2WwcxUHOIftPFiUJlKuUi/view",
              "pages": [
                17,
                21,
                23
              ],
              "note": "The fraction function and two-level spectral-property examples support the average; the algebra is derived for the symbolic practice data."
            }
          ]
        },
        {
          "title": "Track the changing weight",
          "content": "At fixed $\\lambda_c$, increasing $T$ raises the product $\\lambda_cT$ and fraction $F$. Since $\\varepsilon_{<}-\\varepsilon_{>}>0$, a rise in $F$ raises $\\varepsilon(T)$. The result remains between the two spectral emissivities.",
          "formulaSources": [
            {
              "label": "MS3103_PindahPanasMassa-14-2024.pdf",
              "url": "https://drive.google.com/file/d/1Km_DDAlEDRP2WwcxUHOIftPFiUJlKuUi/view",
              "pages": [
                16,
                17,
                18
              ],
              "note": "The displacement law and fraction function on slides 31-36 support the change in weighting and the limiting-value check."
            }
          ]
        }
      ],
      "conclusion": "Total emissivity rises even though emissivity at each wavelength stays fixed.",
      "takeaway": "A total property can change through its spectral weights while its spectral values remain fixed.",
      "topic": "Radiation processes and properties",
      "sources": [
        {
          "label": "MS3103_PindahPanasMassa-14-2024.pdf",
          "url": "https://drive.google.com/file/d/1Km_DDAlEDRP2WwcxUHOIftPFiUJlKuUi/view",
          "pages": [
            17,
            21,
            23
          ],
          "note": "The fraction function and two-level spectral-property examples support the average; the algebra is derived for the symbolic practice data."
        },
        {
          "label": "MS3103_PindahPanasMassa-14-2024.pdf",
          "url": "https://drive.google.com/file/d/1Km_DDAlEDRP2WwcxUHOIftPFiUJlKuUi/view",
          "pages": [
            16,
            17,
            18
          ],
          "note": "The displacement law and fraction function on slides 31-36 support the change in weighting and the limiting-value check."
        },
        {
          "label": "UP1_Perpan_PG_2024.pdf",
          "url": "https://drive.google.com/file/d/1aber6SW5ThoW0OEh6Gfs5hYekLHMohFt/view",
          "pages": [
            8
          ],
          "note": "Pattern reference only: UP-1 2024 question 29, assessing a change in an effective property. The question is a new practice item, not an official UAS question or key."
        }
      ]
    },
    "diagramData": {
      "curve": "selective"
    }
  },
  {
    "number": 13,
    "module": 15,
    "difficulty": "dasar",
    "points": 2,
    "demand": "reasoning",
    "correct": "a",
    "diagram": "view-factor",
    "id": {
      "title": "Faktor pandang dua silinder sepusat",
      "prompt": "Dua silinder panjang sepusat membentuk ruang radiasi. Permukaan 1 adalah sisi luar silinder dalam; permukaan 2 adalah sisi dalam silinder luar. Abaikan ujung dan gunakan $A_2>A_1$.\n\nI. $F_{11}=0$.\n\nII. $F_{12}=1$.\n\nIII. $F_{22}=0$.\n\nKombinasi mana yang benar?",
      "options": [
        {
          "label": "I dan II",
          "feedback": "Permukaan luar silinder dalam bersifat cembung dan hanya melihat silinder luar. Permukaan dalam silinder luar juga melihat bagian lain dari dirinya."
        },
        {
          "label": "II dan III",
          "feedback": "Faktor dari permukaan 1 ke 2 benar, tetapi permukaan 2 cekung sehingga dapat melihat dirinya sendiri."
        },
        {
          "label": "I dan III",
          "feedback": "Permukaan 1 tidak melihat dirinya sendiri, tetapi permukaan 2 dapat melihat dirinya dan semua radiasi dari 1 mencapai 2."
        },
        {
          "label": "I, II, dan III",
          "feedback": "Pernyataan III salah. Sifat cekung memberi faktor pandang diri yang positif untuk geometri ini."
        }
      ],
      "hint": "Periksa permukaan mana yang cembung, lalu gunakan jumlah faktor pandang dari satu permukaan.",
      "explanation": "$F_{11}=0$ dan $F_{12}=1$. Resiprositas memberi $F_{21}=A_1/A_2<1$, sehingga $F_{22}=1-A_1/A_2>0$.",
      "known": "Dua silinder panjang sepusat membentuk ruang tertutup jika pengaruh ujung diabaikan.",
      "asked": "Pilih hubungan faktor pandang yang sesuai dengan geometri.",
      "given": [
        "1: sisi luar silinder dalam; 2: sisi dalam silinder luar.",
        "$A_2>A_1$; panjang efektif kedua silinder sama."
      ],
      "assumptions": [
        "Silinder cukup panjang sehingga radiasi melalui ujung dapat diabaikan.",
        "Faktor pandang memakai emisi difus dan hanya geometri ruang tersebut."
      ],
      "diagramCaption": "Permukaan 1 berada pada silinder dalam yang cembung; permukaan 2 mengelilinginya dan bersifat cekung.",
      "steps": [
        {
          "title": "Tentukan tujuan radiasi dari permukaan 1",
          "content": "Permukaan 1 cembung, sehingga $F_{11}=0$. Aturan jumlah untuk ruang tertutup memberi $F_{11}+F_{12}=1$, maka $F_{12}=1$.",
          "formulaSources": [
            {
              "label": "MS3103_PindahPanasMassa-15-2024.pdf",
              "url": "https://drive.google.com/file/d/1cHx4c4Ti8ahE2w0trnNAy92Cf8durxJj/view",
              "pages": [
                8,
                9
              ],
              "note": "Aturan jumlah pada slide 15 dan faktor pandang diri permukaan cembung pada slide 18 mendasari dua hasil pertama."
            }
          ]
        },
        {
          "title": "Periksa permukaan 2 dengan resiprositas",
          "content": "Resiprositas memberi $A_1F_{12}=A_2F_{21}$, sehingga $F_{21}=A_1/A_2<1$. Maka $$F_{22}=1-F_{21}=1-\\frac{A_1}{A_2}>0.$$ I dan II benar; III salah.",
          "formulaSources": [
            {
              "label": "MS3103_PindahPanasMassa-15-2024.pdf",
              "url": "https://drive.google.com/file/d/1cHx4c4Ti8ahE2w0trnNAy92Cf8durxJj/view",
              "pages": [
                7,
                8,
                19
              ],
              "note": "Hasil diturunkan dari resiprositas dan aturan jumlah; kasus silinder panjang juga masuk tabel dua permukaan."
            }
          ]
        }
      ],
      "conclusion": "Pernyataan I dan II benar; permukaan 2 memiliki faktor pandang diri positif.",
      "takeaway": "Sisi luar dan sisi dalam silinder memiliki perilaku pandang diri yang berbeda.",
      "topic": "Pertukaran radiasi",
      "sources": [
        {
          "label": "MS3103_PindahPanasMassa-15-2024.pdf",
          "url": "https://drive.google.com/file/d/1cHx4c4Ti8ahE2w0trnNAy92Cf8durxJj/view",
          "pages": [
            8,
            9
          ],
          "note": "Aturan jumlah pada slide 15 dan faktor pandang diri permukaan cembung pada slide 18 mendasari dua hasil pertama."
        },
        {
          "label": "MS3103_PindahPanasMassa-15-2024.pdf",
          "url": "https://drive.google.com/file/d/1cHx4c4Ti8ahE2w0trnNAy92Cf8durxJj/view",
          "pages": [
            7,
            8,
            19
          ],
          "note": "Hasil diturunkan dari resiprositas dan aturan jumlah; kasus silinder panjang juga masuk tabel dua permukaan."
        },
        {
          "label": "UP1_Perpan_PG_2024.pdf",
          "url": "https://drive.google.com/file/d/1aber6SW5ThoW0OEh6Gfs5hYekLHMohFt/view",
          "pages": [
            5
          ],
          "note": "Acuan pola saja: UP-1 2024 soal 19, menyimpulkan hubungan dari geometri. Soal latihan ini baru, bukan soal atau kunci UAS resmi."
        }
      ]
    },
    "en": {
      "title": "View factors for concentric cylinders",
      "prompt": "Two long concentric cylinders form a radiation enclosure. Surface 1 is the outer face of the inner cylinder; surface 2 is the inner face of the outer cylinder. Neglect the ends and take $A_2>A_1$.\n\nI. $F_{11}=0$.\n\nII. $F_{12}=1$.\n\nIII. $F_{22}=0$.\n\nWhich combination is correct?",
      "options": [
        {
          "label": "I and II",
          "feedback": "The outer face of the inner cylinder is convex and sees only the outer cylinder. The inner face of the outer cylinder also sees other parts of itself."
        },
        {
          "label": "II and III",
          "feedback": "The factor from surface 1 to 2 is correct, but concave surface 2 can see itself."
        },
        {
          "label": "I and III",
          "feedback": "Surface 1 cannot see itself, but surface 2 can, and all radiation from 1 reaches 2."
        },
        {
          "label": "I, II, and III",
          "feedback": "Statement III is false. Concavity produces a positive self-view factor in this geometry."
        }
      ],
      "hint": "Identify the convex surface, then use the sum of view factors leaving one surface.",
      "explanation": "$F_{11}=0$ and $F_{12}=1$. Reciprocity gives $F_{21}=A_1/A_2<1$, so $F_{22}=1-A_1/A_2>0$.",
      "known": "Two long concentric cylinders form a closed enclosure when end effects are neglected.",
      "asked": "Select the view-factor relations that match the geometry.",
      "given": [
        "1: outer face of the inner cylinder; 2: inner face of the outer cylinder.",
        "$A_2>A_1$; both cylinders have the same effective length."
      ],
      "assumptions": [
        "The cylinders are long enough to neglect radiation through the ends.",
        "View factors use diffuse emission and depend only on the enclosure geometry."
      ],
      "diagramCaption": "Surface 1 lies on the convex inner cylinder; concave surface 2 surrounds it.",
      "steps": [
        {
          "title": "Find where radiation from surface 1 goes",
          "content": "Surface 1 is convex, so $F_{11}=0$. The enclosure summation rule gives $F_{11}+F_{12}=1$, hence $F_{12}=1$.",
          "formulaSources": [
            {
              "label": "MS3103_PindahPanasMassa-15-2024.pdf",
              "url": "https://drive.google.com/file/d/1cHx4c4Ti8ahE2w0trnNAy92Cf8durxJj/view",
              "pages": [
                8,
                9
              ],
              "note": "The summation rule on slide 15 and the convex-surface self-view factor on slide 18 give the first two results."
            }
          ]
        },
        {
          "title": "Check surface 2 by reciprocity",
          "content": "Reciprocity gives $A_1F_{12}=A_2F_{21}$, so $F_{21}=A_1/A_2<1$. Therefore $$F_{22}=1-F_{21}=1-\\frac{A_1}{A_2}>0.$$ I and II are true; III is false.",
          "formulaSources": [
            {
              "label": "MS3103_PindahPanasMassa-15-2024.pdf",
              "url": "https://drive.google.com/file/d/1cHx4c4Ti8ahE2w0trnNAy92Cf8durxJj/view",
              "pages": [
                7,
                8,
                19
              ],
              "note": "The result follows from reciprocity and summation; the two-surface table also covers long cylinders."
            }
          ]
        }
      ],
      "conclusion": "Statements I and II are correct; surface 2 has a positive self-view factor.",
      "takeaway": "The outer and inner faces of a cylinder have different self-view behavior.",
      "topic": "Radiation exchange",
      "sources": [
        {
          "label": "MS3103_PindahPanasMassa-15-2024.pdf",
          "url": "https://drive.google.com/file/d/1cHx4c4Ti8ahE2w0trnNAy92Cf8durxJj/view",
          "pages": [
            8,
            9
          ],
          "note": "The summation rule on slide 15 and the convex-surface self-view factor on slide 18 give the first two results."
        },
        {
          "label": "MS3103_PindahPanasMassa-15-2024.pdf",
          "url": "https://drive.google.com/file/d/1cHx4c4Ti8ahE2w0trnNAy92Cf8durxJj/view",
          "pages": [
            7,
            8,
            19
          ],
          "note": "The result follows from reciprocity and summation; the two-surface table also covers long cylinders."
        },
        {
          "label": "UP1_Perpan_PG_2024.pdf",
          "url": "https://drive.google.com/file/d/1aber6SW5ThoW0OEh6Gfs5hYekLHMohFt/view",
          "pages": [
            5
          ],
          "note": "Pattern reference only: UP-1 2024 question 19, inferring relations from geometry. The question is a new practice item, not an official UAS question or key."
        }
      ]
    },
    "diagramData": {
      "geometry": "cylinders"
    }
  },
  {
    "number": 14,
    "module": 15,
    "difficulty": "dasar",
    "points": 2,
    "demand": "reasoning",
    "correct": "b",
    "diagram": "view-factor",
    "id": {
      "title": "Faktor pandang untuk luas berbeda",
      "prompt": "Dua permukaan saling melihat dengan $F_{12}>0$. Luasnya memenuhi $A_2>A_1$. Apa yang dapat kamu simpulkan tentang $F_{21}$?",
      "options": [
        {
          "label": "$F_{21}=F_{12}$ karena resiprositas selalu membuat kedua faktor sama.",
          "feedback": "Resiprositas menyamakan hasil kali luas dan faktor pandang, bukan faktor pandang saja."
        },
        {
          "label": "$F_{21}<F_{12}$ karena $A_1F_{12}=A_2F_{21}$.",
          "feedback": "Radiasi yang saling terhubung memiliki hasil kali luas dan faktor yang sama; luas 2 lebih besar sehingga fraksi baliknya lebih kecil."
        },
        {
          "label": "$F_{21}>F_{12}$ karena permukaan 2 lebih besar.",
          "feedback": "Faktor pandang adalah fraksi dari permukaan asal. Luas asal yang lebih besar justru menurunkan fraksi balik untuk hasil kali yang sama."
        },
        {
          "label": "Tanda perbandingan bergantung pada suhu kedua permukaan.",
          "feedback": "Suhu memengaruhi energi radiasi, tetapi tidak masuk hubungan geometris faktor pandang."
        }
      ],
      "hint": "Terapkan resiprositas sebelum membandingkan dua faktor.",
      "explanation": "$F_{21}=(A_1/A_2)F_{12}$. Karena $0<A_1/A_2<1$ dan $F_{12}>0$, faktor balik lebih kecil.",
      "known": "Dua permukaan saling terlihat, dengan luas permukaan 2 lebih besar.",
      "asked": "Bandingkan faktor pandang dari 2 ke 1 dengan faktor dari 1 ke 2.",
      "given": [
        "$A_2>A_1>0$ dan $F_{12}>0$.",
        "Bentuk dan posisi kedua permukaan tetap."
      ],
      "assumptions": [
        "Permukaan memakai model faktor pandang difus.",
        "Tidak ada perubahan geometri atau penghalang antara dua keadaan arah pandang."
      ],
      "diagramCaption": "Panah $1\\to2$ dan $2\\to1$ memakai luas asal yang berbeda; resiprositas menghubungkan hasil kali $AF$.",
      "steps": [
        {
          "title": "Tulis hubungan luas dan faktor pandang",
          "content": "Hubungan resiprositas adalah $$A_1F_{12}=A_2F_{21}.$$ Luas tetap harus ikut dalam hubungan ini.",
          "formulaSources": [
            {
              "label": "MS3103_PindahPanasMassa-15-2024.pdf",
              "url": "https://drive.google.com/file/d/1cHx4c4Ti8ahE2w0trnNAy92Cf8durxJj/view",
              "pages": [
                7
              ],
              "note": "Hubungan resiprositas tertulis pada slide 14."
            }
          ]
        },
        {
          "title": "Bandingkan faktor balik",
          "content": "Atur ulang menjadi $F_{21}=(A_1/A_2)F_{12}$. Karena rasio luas lebih kecil dari satu dan $F_{12}>0$, diperoleh $F_{21}<F_{12}$. Tidak ada suhu dalam perbandingan ini.",
          "formulaSources": [
            {
              "label": "MS3103_PindahPanasMassa-15-2024.pdf",
              "url": "https://drive.google.com/file/d/1cHx4c4Ti8ahE2w0trnNAy92Cf8durxJj/view",
              "pages": [
                2,
                7
              ],
              "note": "Ketidaksamaan diturunkan dari resiprositas dan definisi geometris faktor pandang."
            }
          ]
        }
      ],
      "conclusion": "$F_{21}<F_{12}$.",
      "takeaway": "Resiprositas menyamakan hasil kali luas dan faktor pandang, bukan selalu kedua faktornya.",
      "topic": "Pertukaran radiasi",
      "sources": [
        {
          "label": "MS3103_PindahPanasMassa-15-2024.pdf",
          "url": "https://drive.google.com/file/d/1cHx4c4Ti8ahE2w0trnNAy92Cf8durxJj/view",
          "pages": [
            7
          ],
          "note": "Hubungan resiprositas tertulis pada slide 14."
        },
        {
          "label": "MS3103_PindahPanasMassa-15-2024.pdf",
          "url": "https://drive.google.com/file/d/1cHx4c4Ti8ahE2w0trnNAy92Cf8durxJj/view",
          "pages": [
            2,
            7
          ],
          "note": "Ketidaksamaan diturunkan dari resiprositas dan definisi geometris faktor pandang."
        },
        {
          "label": "UP1_Perpan_PG_2024.pdf",
          "url": "https://drive.google.com/file/d/1aber6SW5ThoW0OEh6Gfs5hYekLHMohFt/view",
          "pages": [
            5
          ],
          "note": "Acuan pola saja: UP-1 2024 soal 17, memilih hubungan geometris yang sah. Soal latihan ini baru, bukan soal atau kunci UAS resmi."
        }
      ]
    },
    "en": {
      "title": "View factors for unequal areas",
      "prompt": "Two surfaces see each other with $F_{12}>0$. Their areas satisfy $A_2>A_1$. What can you conclude about $F_{21}$?",
      "options": [
        {
          "label": "$F_{21}=F_{12}$ because reciprocity always equates the factors.",
          "feedback": "Reciprocity equates area times view factor, not the view factors alone."
        },
        {
          "label": "$F_{21}<F_{12}$ because $A_1F_{12}=A_2F_{21}$.",
          "feedback": "The linked area-factor products are equal; the larger area of surface 2 requires a smaller reverse fraction."
        },
        {
          "label": "$F_{21}>F_{12}$ because surface 2 is larger.",
          "feedback": "A view factor is a fraction based on the emitting surface. A larger source area reduces the reverse fraction for the same area-factor product."
        },
        {
          "label": "The comparison depends on the surface temperatures.",
          "feedback": "Temperature affects radiant energy but does not enter the geometric view-factor relation."
        }
      ],
      "hint": "Apply reciprocity before comparing the factors.",
      "explanation": "$F_{21}=(A_1/A_2)F_{12}$. Since $0<A_1/A_2<1$ and $F_{12}>0$, the reverse factor is smaller.",
      "known": "Two surfaces see each other, and surface 2 has the larger area.",
      "asked": "Compare the view factor from 2 to 1 with the factor from 1 to 2.",
      "given": [
        "$A_2>A_1>0$ and $F_{12}>0$.",
        "Both surfaces keep the same shape and position."
      ],
      "assumptions": [
        "The surfaces use the diffuse view-factor model.",
        "Geometry and obstructions do not change between the two viewing directions."
      ],
      "diagramCaption": "Arrows $1\\to2$ and $2\\to1$ use different source areas; reciprocity relates the products $AF$.",
      "steps": [
        {
          "title": "Relate area and view factor",
          "content": "Reciprocity states $$A_1F_{12}=A_2F_{21}.$$ The areas must remain in this relation.",
          "formulaSources": [
            {
              "label": "MS3103_PindahPanasMassa-15-2024.pdf",
              "url": "https://drive.google.com/file/d/1cHx4c4Ti8ahE2w0trnNAy92Cf8durxJj/view",
              "pages": [
                7
              ],
              "note": "The reciprocity relation appears on slide 14."
            }
          ]
        },
        {
          "title": "Compare the reverse factor",
          "content": "Rearrange to $F_{21}=(A_1/A_2)F_{12}$. The area ratio is below one and $F_{12}>0$, so $F_{21}<F_{12}$. No temperature enters this comparison.",
          "formulaSources": [
            {
              "label": "MS3103_PindahPanasMassa-15-2024.pdf",
              "url": "https://drive.google.com/file/d/1cHx4c4Ti8ahE2w0trnNAy92Cf8durxJj/view",
              "pages": [
                2,
                7
              ],
              "note": "The inequality follows from reciprocity and the geometric definition of a view factor."
            }
          ]
        }
      ],
      "conclusion": "$F_{21}<F_{12}$.",
      "takeaway": "Reciprocity equates area-factor products, not necessarily the two factors.",
      "topic": "Radiation exchange",
      "sources": [
        {
          "label": "MS3103_PindahPanasMassa-15-2024.pdf",
          "url": "https://drive.google.com/file/d/1cHx4c4Ti8ahE2w0trnNAy92Cf8durxJj/view",
          "pages": [
            7
          ],
          "note": "The reciprocity relation appears on slide 14."
        },
        {
          "label": "MS3103_PindahPanasMassa-15-2024.pdf",
          "url": "https://drive.google.com/file/d/1cHx4c4Ti8ahE2w0trnNAy92Cf8durxJj/view",
          "pages": [
            2,
            7
          ],
          "note": "The inequality follows from reciprocity and the geometric definition of a view factor."
        },
        {
          "label": "UP1_Perpan_PG_2024.pdf",
          "url": "https://drive.google.com/file/d/1aber6SW5ThoW0OEh6Gfs5hYekLHMohFt/view",
          "pages": [
            5
          ],
          "note": "Pattern reference only: UP-1 2024 question 17, selecting a valid geometric relation. The question is a new practice item, not an official UAS question or key."
        }
      ]
    },
    "diagramData": {
      "geometry": "enclosure"
    }
  },
  {
    "number": 15,
    "module": 15,
    "difficulty": "dasar",
    "points": 2,
    "demand": "reasoning",
    "correct": "c",
    "diagram": "view-factor",
    "id": {
      "title": "Ganti lapisan tanpa mengubah geometri",
      "prompt": "Geometri ruang radiasi tetap, tetapi satu permukaan mendapat lapisan baru dan suhu-suhu permukaan berubah. Faktor pandang tetap memakai definisi geometris untuk emisi difus.\n\nI. Faktor pandang geometris tetap.\n\nII. Laju panas radiasi dapat berubah walau faktor pandang tetap.\n\nIII. Jumlah faktor pandang dari satu permukaan berubah ketika suhu berubah.\n\nKombinasi mana yang benar?",
      "options": [
        {
          "label": "I saja",
          "feedback": "Faktor pandang memang tetap, tetapi suhu dan emisivitas masih dapat mengubah laju panas."
        },
        {
          "label": "II dan III",
          "feedback": "Laju panas dapat berubah, tetapi jumlah faktor pandang ruang tertutup tetap satu dan tidak bergantung pada suhu."
        },
        {
          "label": "I dan II",
          "feedback": "Geometri menetapkan faktor pandang. Suhu dan sifat menetapkan radiositas serta pertukaran panas; aturan jumlah tetap berlaku."
        },
        {
          "label": "I, II, dan III",
          "feedback": "Pernyataan III salah. Perubahan suhu tidak mengubah pembagian geometris seluruh arah pandang."
        }
      ],
      "hint": "Pisahkan bagian model yang ditetapkan geometri dari bagian yang memakai suhu dan sifat.",
      "explanation": "$F_{ij}$ hanya mengikuti geometri dan $\\sum_jF_{ij}=1$ pada ruang tertutup. Laju pertukaran tetap dapat berubah karena suhu dan emisivitas masuk persamaan radiositas.",
      "known": "Lapisan dan suhu berubah tanpa perubahan bentuk, posisi, atau penghalang di dalam ruang.",
      "asked": "Tentukan besaran yang tetap dan besaran yang dapat berubah.",
      "given": [
        "Geometri ruang tertutup tetap.",
        "Suhu dan emisivitas dapat berubah; model emisi tetap difus."
      ],
      "assumptions": [
        "Lapisan baru tidak mengubah ukuran atau menambah penghalang yang berarti.",
        "Medium tetap tidak menyerap atau memancarkan radiasi."
      ],
      "diagramCaption": "Bentuk ruang dan arah pandang tetap; perubahan suhu atau sifat tidak mengubah ukuran sudut pandang antarpermukaan.",
      "steps": [
        {
          "title": "Pertahankan hubungan geometris",
          "content": "Faktor pandang berasal dari luas, orientasi, jarak, dan keterlihatan. Jika geometri tetap, $F_{ij}$ tetap. Untuk tiap permukaan dalam ruang tertutup, $$\\sum_jF_{ij}=1.$$",
          "formulaSources": [
            {
              "label": "MS3103_PindahPanasMassa-15-2024.pdf",
              "url": "https://drive.google.com/file/d/1cHx4c4Ti8ahE2w0trnNAy92Cf8durxJj/view",
              "pages": [
                2,
                8
              ],
              "note": "Definisi faktor pandang dan aturan jumlah pada slide 4 dan 15 mendasari kedua sifat tetap."
            }
          ]
        },
        {
          "title": "Periksa hubungan termal",
          "content": "Pada model abu-abu, $J_i=\\varepsilon_i\\sigma T_i^4+(1-\\varepsilon_i)G_i$. Perubahan suhu atau emisivitas dapat mengubah $J_i$ dan beda radiositas antarpermukaan walau $F_{ij}$ tetap. I dan II benar.",
          "formulaSources": [
            {
              "label": "MS3103_PindahPanasMassa-15-2024.pdf",
              "url": "https://drive.google.com/file/d/1cHx4c4Ti8ahE2w0trnNAy92Cf8durxJj/view",
              "pages": [
                18
              ],
              "note": "Persamaan radiositas dan jaringan permukaan abu-abu pada slide 35-36 menunjukkan peran sifat serta suhu."
            }
          ]
        }
      ],
      "conclusion": "Pernyataan I dan II benar; jumlah faktor pandang tetap satu.",
      "takeaway": "Geometri menentukan faktor pandang, sedangkan suhu dan sifat turut menentukan energi yang berpindah.",
      "topic": "Pertukaran radiasi",
      "sources": [
        {
          "label": "MS3103_PindahPanasMassa-15-2024.pdf",
          "url": "https://drive.google.com/file/d/1cHx4c4Ti8ahE2w0trnNAy92Cf8durxJj/view",
          "pages": [
            2,
            8
          ],
          "note": "Definisi faktor pandang dan aturan jumlah pada slide 4 dan 15 mendasari kedua sifat tetap."
        },
        {
          "label": "MS3103_PindahPanasMassa-15-2024.pdf",
          "url": "https://drive.google.com/file/d/1cHx4c4Ti8ahE2w0trnNAy92Cf8durxJj/view",
          "pages": [
            18
          ],
          "note": "Persamaan radiositas dan jaringan permukaan abu-abu pada slide 35-36 menunjukkan peran sifat serta suhu."
        },
        {
          "label": "UP1_Perpan_PG_2024.pdf",
          "url": "https://drive.google.com/file/d/1aber6SW5ThoW0OEh6Gfs5hYekLHMohFt/view",
          "pages": [
            4
          ],
          "note": "Acuan pola saja: UP-1 2024 soal 13, menentukan parameter yang memengaruhi hasil. Soal latihan ini baru, bukan soal atau kunci UAS resmi."
        }
      ]
    },
    "en": {
      "title": "Change the coating without changing geometry",
      "prompt": "A radiation enclosure keeps its geometry, but one surface receives a new coating and the surface temperatures change. View factors still use their geometric definition for diffuse emission.\n\nI. Geometric view factors stay fixed.\n\nII. Radiative heat rates can change while view factors stay fixed.\n\nIII. The sum of view factors from one surface changes when temperature changes.\n\nWhich combination is correct?",
      "options": [
        {
          "label": "I only",
          "feedback": "View factors stay fixed, but temperature and emissivity can still change heat rates."
        },
        {
          "label": "II and III",
          "feedback": "Heat rates can change, but the view-factor sum in a closed enclosure remains one and does not depend on temperature."
        },
        {
          "label": "I and II",
          "feedback": "Geometry sets view factors. Temperature and properties set radiosities and heat exchange; the summation rule remains valid."
        },
        {
          "label": "I, II, and III",
          "feedback": "Statement III is false. Temperature changes do not alter the geometric partition of all viewing directions."
        }
      ],
      "hint": "Separate the geometric part of the model from the part that uses temperature and properties.",
      "explanation": "$F_{ij}$ depends only on geometry, and $\\sum_jF_{ij}=1$ in a closed enclosure. Exchange rates can still change because temperature and emissivity enter the radiosity equation.",
      "known": "Coating and temperature change without changes to shape, position, or obstructions in the enclosure.",
      "asked": "Identify what remains fixed and what can change.",
      "given": [
        "The closed-enclosure geometry stays fixed.",
        "Temperature and emissivity can change; the emission model remains diffuse."
      ],
      "assumptions": [
        "The new coating does not appreciably change dimensions or add obstructions.",
        "The medium still neither absorbs nor emits radiation."
      ],
      "diagramCaption": "Enclosure shape and viewing directions stay fixed; temperature or property changes do not alter geometric visibility between surfaces.",
      "steps": [
        {
          "title": "Keep the geometric relations",
          "content": "View factors follow from area, orientation, separation, and visibility. Fixed geometry keeps $F_{ij}$ fixed. For each surface in a closed enclosure, $$\\sum_jF_{ij}=1.$$",
          "formulaSources": [
            {
              "label": "MS3103_PindahPanasMassa-15-2024.pdf",
              "url": "https://drive.google.com/file/d/1cHx4c4Ti8ahE2w0trnNAy92Cf8durxJj/view",
              "pages": [
                2,
                8
              ],
              "note": "The view-factor definition and summation rule on slides 4 and 15 support the fixed relations."
            }
          ]
        },
        {
          "title": "Check the thermal relation",
          "content": "In a gray model, $J_i=\\varepsilon_i\\sigma T_i^4+(1-\\varepsilon_i)G_i$. Temperature or emissivity changes can alter $J_i$ and radiosity differences while $F_{ij}$ remains fixed. I and II are true.",
          "formulaSources": [
            {
              "label": "MS3103_PindahPanasMassa-15-2024.pdf",
              "url": "https://drive.google.com/file/d/1cHx4c4Ti8ahE2w0trnNAy92Cf8durxJj/view",
              "pages": [
                18
              ],
              "note": "The radiosity equation and gray-surface network on slides 35-36 show the roles of temperature and properties."
            }
          ]
        }
      ],
      "conclusion": "Statements I and II are correct; the view-factor sum remains one.",
      "takeaway": "Geometry sets view factors, while temperature and properties also set transferred energy.",
      "topic": "Radiation exchange",
      "sources": [
        {
          "label": "MS3103_PindahPanasMassa-15-2024.pdf",
          "url": "https://drive.google.com/file/d/1cHx4c4Ti8ahE2w0trnNAy92Cf8durxJj/view",
          "pages": [
            2,
            8
          ],
          "note": "The view-factor definition and summation rule on slides 4 and 15 support the fixed relations."
        },
        {
          "label": "MS3103_PindahPanasMassa-15-2024.pdf",
          "url": "https://drive.google.com/file/d/1cHx4c4Ti8ahE2w0trnNAy92Cf8durxJj/view",
          "pages": [
            18
          ],
          "note": "The radiosity equation and gray-surface network on slides 35-36 show the roles of temperature and properties."
        },
        {
          "label": "UP1_Perpan_PG_2024.pdf",
          "url": "https://drive.google.com/file/d/1aber6SW5ThoW0OEh6Gfs5hYekLHMohFt/view",
          "pages": [
            4
          ],
          "note": "Pattern reference only: UP-1 2024 question 13, identifying the parameters that affect a result. The question is a new practice item, not an official UAS question or key."
        }
      ]
    },
    "diagramData": {
      "geometry": "enclosure"
    }
  },
  {
    "number": 16,
    "module": 15,
    "difficulty": "menengah",
    "points": 2,
    "demand": "model",
    "correct": "d",
    "diagram": "plates",
    "id": {
      "title": "Pelat terbatas di dalam ruang besar",
      "prompt": "Dua pelat datar terbatas saling berhadapan di dalam ruang besar. Diketahui $F_{12}<1$, dan sebagian radiasi dari masing-masing pelat mencapai dinding ruang. Rencana model mana yang tepat untuk menghitung panas neto pada pelat?",
      "options": [
        {
          "label": "Pakai langsung rumus dua pelat tak berhingga karena keduanya sejajar.",
          "feedback": "Kesejajaran saja tidak memberi faktor pandang satu. Ukuran terbatas menyisakan pertukaran dengan ruang."
        },
        {
          "label": "Tetapkan $F_{12}=1$ agar jumlah faktor pandang menjadi satu.",
          "feedback": "Mengubah faktor yang sudah diketahui menghapus jalur radiasi ke ruang, bukan menutup neraca secara sah."
        },
        {
          "label": "Abaikan ruang karena luas ruang jauh lebih besar dari luas pelat.",
          "feedback": "Luas ruang besar tidak menghilangkan iradiasinya; justru ruang dapat menjadi batas radiasi yang penting."
        },
        {
          "label": "Sertakan ruang sebagai permukaan atau batas radiasi tambahan, lalu tutup jumlah faktor pandang dan neraca tiap pelat.",
          "feedback": "Sisa fraksi radiasi memiliki tujuan fisik di ruang. Memasukkan batas ini menutup neraca radiasi pelat."
        }
      ],
      "hint": "Cari tujuan bagian radiasi yang tidak mencapai pelat lainnya.",
      "explanation": "Pelat datar memiliki $F_{11}=0$. Karena $F_{12}<1$, sisa $F_{1,\\mathrm{room}}=1-F_{12}$ harus masuk model. Suhu dan sifat ruang diperlukan untuk radiasi yang datang kembali.",
      "known": "Pelat saling melihat dan juga melihat dinding ruang karena ukurannya terbatas.",
      "asked": "Pilih model yang memasukkan semua jalur radiasi yang relevan.",
      "given": [
        "$F_{12}<1$; pelat datar dan berukuran terbatas.",
        "Ruang besar mengelilingi kedua pelat."
      ],
      "assumptions": [
        "Medium tidak ikut menyerap atau memancarkan radiasi.",
        "Dinding ruang dapat diwakili oleh batas yang suhu dan sifat radiasinya diketahui."
      ],
      "diagramCaption": "Dua pelat bertukar radiasi; bagian yang tidak mencapai pelat lain menuju ruang di sekitarnya. Tepi pelat tidak menutup ruang radiasi.",
      "steps": [
        {
          "title": "Tutup jumlah faktor pandang",
          "content": "Pelat datar tidak melihat dirinya sendiri, sehingga $F_{11}=0$. Maka $$F_{12}+F_{1,\\mathrm{room}}=1.$$ Karena $F_{12}<1$, jalur radiasi dari pelat ke ruang tetap ada.",
          "formulaSources": [
            {
              "label": "MS3103_PindahPanasMassa-15-2024.pdf",
              "url": "https://drive.google.com/file/d/1cHx4c4Ti8ahE2w0trnNAy92Cf8durxJj/view",
              "pages": [
                8,
                9,
                15
              ],
              "note": "Aturan jumlah, pandang diri permukaan datar, dan contoh pelat terbatas dalam ruang pada slide 30 mendasari pemilihan geometri."
            }
          ]
        },
        {
          "title": "Masukkan radiasi ruang ke neraca",
          "content": "Iradiasi pelat 1 memuat $$G_1=F_{12}J_2+F_{1,\\mathrm{room}}J_{\\mathrm{room}}.$$ Tanpa keadaan radiasi ruang, neraca panas neto belum tertutup. Rumus dua pelat tak berhingga hanya berlaku saat jalur ke ruang dapat diabaikan.",
          "formulaSources": [
            {
              "label": "MS3103_PindahPanasMassa-15-2024.pdf",
              "url": "https://drive.google.com/file/d/1cHx4c4Ti8ahE2w0trnNAy92Cf8durxJj/view",
              "pages": [
                15,
                18,
                19
              ],
              "note": "Iradiasi berjaringan diturunkan dari faktor pandang; contoh ruang dan batas rumus dua permukaan memberi dasar syarat pemakaian."
            }
          ]
        }
      ],
      "conclusion": "Sertakan ruang sebagai batas radiasi tambahan.",
      "takeaway": "Dua benda dalam soal belum tentu membentuk ruang radiasi yang hanya memiliki dua permukaan.",
      "topic": "Pertukaran radiasi",
      "sources": [
        {
          "label": "MS3103_PindahPanasMassa-15-2024.pdf",
          "url": "https://drive.google.com/file/d/1cHx4c4Ti8ahE2w0trnNAy92Cf8durxJj/view",
          "pages": [
            8,
            9,
            15
          ],
          "note": "Aturan jumlah, pandang diri permukaan datar, dan contoh pelat terbatas dalam ruang pada slide 30 mendasari pemilihan geometri."
        },
        {
          "label": "MS3103_PindahPanasMassa-15-2024.pdf",
          "url": "https://drive.google.com/file/d/1cHx4c4Ti8ahE2w0trnNAy92Cf8durxJj/view",
          "pages": [
            15,
            18,
            19
          ],
          "note": "Iradiasi berjaringan diturunkan dari faktor pandang; contoh ruang dan batas rumus dua permukaan memberi dasar syarat pemakaian."
        },
        {
          "label": "UP1_Perpan_PG_2024.pdf",
          "url": "https://drive.google.com/file/d/1aber6SW5ThoW0OEh6Gfs5hYekLHMohFt/view",
          "pages": [
            4
          ],
          "note": "Acuan pola saja: UP-1 2024 soal 15, memeriksa syarat penyederhanaan model. Soal latihan ini baru, bukan soal atau kunci UAS resmi."
        }
      ]
    },
    "en": {
      "title": "Finite plates inside a large room",
      "prompt": "Two finite flat plates face each other inside a large room. Their view factor satisfies $F_{12}<1$, and some radiation from each plate reaches the room walls. Which model should be used to find net plate heat transfer?",
      "options": [
        {
          "label": "Directly use the infinite-parallel-plate formula because the plates are parallel.",
          "feedback": "Parallel orientation alone does not give a view factor of one. Finite dimensions leave exchange with the room."
        },
        {
          "label": "Set $F_{12}=1$ so the view-factor sum becomes one.",
          "feedback": "Changing a known factor removes the radiation path to the room instead of closing the balance correctly."
        },
        {
          "label": "Ignore the room because its area is much larger than the plate areas.",
          "feedback": "A large room area does not remove its irradiation; the room can be an important radiation boundary."
        },
        {
          "label": "Include the room as an additional surface or radiation boundary, then close the view-factor sums and plate balances.",
          "feedback": "The remaining radiation fraction has a physical destination in the room. Including that boundary closes each plate’s radiation balance."
        }
      ],
      "hint": "Find where the radiation that misses the other plate goes.",
      "explanation": "A flat plate has $F_{11}=0$. Since $F_{12}<1$, the remaining $F_{1,\\mathrm{room}}=1-F_{12}$ must enter the model. The room temperature and properties determine returning radiation.",
      "known": "Finite plates see both each other and the room walls.",
      "asked": "Select a model that includes every relevant radiation path.",
      "given": [
        "$F_{12}<1$; both plates are flat and finite.",
        "A large room surrounds both plates."
      ],
      "assumptions": [
        "The medium neither absorbs nor emits radiation.",
        "The room walls can be represented by a boundary with known temperature and radiation properties."
      ],
      "diagramCaption": "The plates exchange radiation; radiation that misses the other plate reaches the surrounding room. Plate edges do not close the radiation enclosure.",
      "steps": [
        {
          "title": "Close the view-factor sum",
          "content": "A flat plate cannot see itself, so $F_{11}=0$. Thus $$F_{12}+F_{1,\\mathrm{room}}=1.$$ Since $F_{12}<1$, a radiation path from the plate to the room remains.",
          "formulaSources": [
            {
              "label": "MS3103_PindahPanasMassa-15-2024.pdf",
              "url": "https://drive.google.com/file/d/1cHx4c4Ti8ahE2w0trnNAy92Cf8durxJj/view",
              "pages": [
                8,
                9,
                15
              ],
              "note": "The summation rule, flat-surface self-view factor, and finite-plate example on slide 30 support the geometry choice."
            }
          ]
        },
        {
          "title": "Include room radiation in the balance",
          "content": "Irradiation on plate 1 includes $$G_1=F_{12}J_2+F_{1,\\mathrm{room}}J_{\\mathrm{room}}.$$ Without the room’s radiation state, the net heat balance is not closed. The infinite-plate formula applies only when the room path can be neglected.",
          "formulaSources": [
            {
              "label": "MS3103_PindahPanasMassa-15-2024.pdf",
              "url": "https://drive.google.com/file/d/1cHx4c4Ti8ahE2w0trnNAy92Cf8durxJj/view",
              "pages": [
                15,
                18,
                19
              ],
              "note": "Network irradiation follows from view factors; the room example and two-surface formula establish the conditions."
            }
          ]
        }
      ],
      "conclusion": "Include the room as an additional radiation boundary.",
      "takeaway": "Two objects in a question do not necessarily form a radiation enclosure with only two surfaces.",
      "topic": "Radiation exchange",
      "sources": [
        {
          "label": "MS3103_PindahPanasMassa-15-2024.pdf",
          "url": "https://drive.google.com/file/d/1cHx4c4Ti8ahE2w0trnNAy92Cf8durxJj/view",
          "pages": [
            8,
            9,
            15
          ],
          "note": "The summation rule, flat-surface self-view factor, and finite-plate example on slide 30 support the geometry choice."
        },
        {
          "label": "MS3103_PindahPanasMassa-15-2024.pdf",
          "url": "https://drive.google.com/file/d/1cHx4c4Ti8ahE2w0trnNAy92Cf8durxJj/view",
          "pages": [
            15,
            18,
            19
          ],
          "note": "Network irradiation follows from view factors; the room example and two-surface formula establish the conditions."
        },
        {
          "label": "UP1_Perpan_PG_2024.pdf",
          "url": "https://drive.google.com/file/d/1aber6SW5ThoW0OEh6Gfs5hYekLHMohFt/view",
          "pages": [
            4
          ],
          "note": "Pattern reference only: UP-1 2024 question 15, checking the conditions for a simplified model. The question is a new practice item, not an official UAS question or key."
        }
      ]
    }
  },
  {
    "number": 17,
    "module": 15,
    "difficulty": "menengah",
    "points": 2,
    "demand": "reasoning",
    "correct": "b",
    "diagram": "plates",
    "id": {
      "title": "Apa yang hilang pada permukaan hitam?",
      "prompt": "Dua permukaan hitam memiliki luas hingga dan saling melihat dengan $F_{12}>0$.\n\nI. $J_i=\\sigma T_i^4$.\n\nII. Tahanan permukaan $R_{s,i}$ bernilai nol.\n\nIII. Tahanan ruang $R_{12}=1/(A_1F_{12})$ bernilai nol.\n\nKombinasi mana yang benar?",
      "options": [
        {
          "label": "I saja",
          "feedback": "Radiositas benda hitam benar, tetapi emisivitas satu juga membuat tahanan permukaan nol."
        },
        {
          "label": "I dan II",
          "feedback": "Benda hitam tidak memantulkan radiasi, sehingga radiositas sama dengan emisi benda hitam dan tahanan permukaan nol. Tahanan ruang tetap ada."
        },
        {
          "label": "II dan III",
          "feedback": "Tahanan permukaan nol, tetapi hubungan geometris ruang tidak hilang saat emisivitas mencapai satu."
        },
        {
          "label": "I, II, dan III",
          "feedback": "Pernyataan III salah. Luas dan faktor pandang yang hingga memberi tahanan ruang positif."
        }
      ],
      "hint": "Periksa bagian tahanan yang memuat emisivitas dan bagian yang hanya memuat geometri.",
      "explanation": "Pada $\\varepsilon_i=1$, $J_i=E_{b,i}$ dan $R_{s,i}=(1-\\varepsilon_i)/(A_i\\varepsilon_i)=0$. Namun, $R_{12}=1/(A_1F_{12})>0$.",
      "known": "Kedua permukaan menyerap sempurna, tetapi ukuran dan jarak geometrisnya tetap hingga.",
      "asked": "Tentukan hubungan radiositas dan tahanan yang berlaku pada permukaan hitam.",
      "given": [
        "$\\varepsilon_1=\\varepsilon_2=1$.",
        "$0<A_1<\\infty$ dan $F_{12}>0$."
      ],
      "assumptions": [
        "Medium tidak ikut beradiasi.",
        "Permukaan isotermal dan memakai model emisi difus."
      ],
      "diagramCaption": "Dua permukaan hitam tetap memiliki hubungan geometris antarpermukaan, meski tidak memiliki hambatan akibat pantulan permukaan.",
      "steps": [
        {
          "title": "Ambil batas emisivitas satu",
          "content": "Pada $\\varepsilon_i=1$, tidak ada pantulan dan $$J_i=E_{b,i}=\\sigma T_i^4,\\qquad R_{s,i}=\\frac{1-\\varepsilon_i}{A_i\\varepsilon_i}=0.$$ Jadi, I dan II benar.",
          "formulaSources": [
            {
              "label": "MS3103_PindahPanasMassa-15-2024.pdf",
              "url": "https://drive.google.com/file/d/1cHx4c4Ti8ahE2w0trnNAy92Cf8durxJj/view",
              "pages": [
                11,
                13,
                18
              ],
              "note": "Jaringan benda hitam dan bentuk tahanan permukaan memberi batas emisivitas satu."
            }
          ]
        },
        {
          "title": "Pertahankan tahanan ruang",
          "content": "Tahanan ruang adalah $$R_{12}=\\frac{1}{A_1F_{12}}.$$ Luas hingga dan faktor pandang positif memberi tahanan positif. Sifat hitam tidak menghapus pembatasan geometris, sehingga III salah.",
          "formulaSources": [
            {
              "label": "MS3103_PindahPanasMassa-15-2024.pdf",
              "url": "https://drive.google.com/file/d/1cHx4c4Ti8ahE2w0trnNAy92Cf8durxJj/view",
              "pages": [
                18
              ],
              "note": "Tahanan ruang tertulis pada slide 36; kesimpulan positif mengikuti data luas dan faktor pandang."
            }
          ]
        }
      ],
      "conclusion": "Pernyataan I dan II benar; tahanan ruang tetap positif.",
      "takeaway": "Emisivitas mengubah tahanan permukaan, sedangkan geometri menetapkan tahanan ruang.",
      "topic": "Pertukaran radiasi",
      "sources": [
        {
          "label": "MS3103_PindahPanasMassa-15-2024.pdf",
          "url": "https://drive.google.com/file/d/1cHx4c4Ti8ahE2w0trnNAy92Cf8durxJj/view",
          "pages": [
            11,
            13,
            18
          ],
          "note": "Jaringan benda hitam dan bentuk tahanan permukaan memberi batas emisivitas satu."
        },
        {
          "label": "MS3103_PindahPanasMassa-15-2024.pdf",
          "url": "https://drive.google.com/file/d/1cHx4c4Ti8ahE2w0trnNAy92Cf8durxJj/view",
          "pages": [
            18
          ],
          "note": "Tahanan ruang tertulis pada slide 36; kesimpulan positif mengikuti data luas dan faktor pandang."
        },
        {
          "label": "UP1_Perpan_PG_2024.pdf",
          "url": "https://drive.google.com/file/d/1aber6SW5ThoW0OEh6Gfs5hYekLHMohFt/view",
          "pages": [
            10
          ],
          "note": "Acuan pola saja: UP-1 2024 soal 35, menafsirkan tahanan dan beda potensial termal. Soal latihan ini baru, bukan soal atau kunci UAS resmi."
        }
      ]
    },
    "en": {
      "title": "What vanishes for black surfaces?",
      "prompt": "Two black surfaces have finite areas and see each other with $F_{12}>0$.\n\nI. $J_i=\\sigma T_i^4$.\n\nII. Surface resistance $R_{s,i}$ is zero.\n\nIII. Space resistance $R_{12}=1/(A_1F_{12})$ is zero.\n\nWhich combination is correct?",
      "options": [
        {
          "label": "I only",
          "feedback": "Blackbody radiosity is correct, but emissivity one also makes surface resistance zero."
        },
        {
          "label": "I and II",
          "feedback": "A black surface reflects no radiation, so radiosity equals blackbody emission and surface resistance is zero. Space resistance remains."
        },
        {
          "label": "II and III",
          "feedback": "Surface resistance is zero, but the geometric space relation does not vanish when emissivity reaches one."
        },
        {
          "label": "I, II, and III",
          "feedback": "Statement III is false. Finite area and a positive view factor give a positive space resistance."
        }
      ],
      "hint": "Separate the resistance that contains emissivity from the resistance that contains only geometry.",
      "explanation": "At $\\varepsilon_i=1$, $J_i=E_{b,i}$ and $R_{s,i}=(1-\\varepsilon_i)/(A_i\\varepsilon_i)=0$. However, $R_{12}=1/(A_1F_{12})>0$.",
      "known": "Both surfaces absorb perfectly, while their geometric dimensions remain finite.",
      "asked": "Identify the radiosity and resistance relations for black surfaces.",
      "given": [
        "$\\varepsilon_1=\\varepsilon_2=1$.",
        "$0<A_1<\\infty$ and $F_{12}>0$."
      ],
      "assumptions": [
        "The medium does not participate in radiation.",
        "The surfaces are isothermal and use diffuse emission."
      ],
      "diagramCaption": "Black surfaces still have a geometric exchange relation even though reflection contributes no surface resistance.",
      "steps": [
        {
          "title": "Take the emissivity-one limit",
          "content": "At $\\varepsilon_i=1$, reflection vanishes and $$J_i=E_{b,i}=\\sigma T_i^4,\\qquad R_{s,i}=\\frac{1-\\varepsilon_i}{A_i\\varepsilon_i}=0.$$ Hence I and II are true.",
          "formulaSources": [
            {
              "label": "MS3103_PindahPanasMassa-15-2024.pdf",
              "url": "https://drive.google.com/file/d/1cHx4c4Ti8ahE2w0trnNAy92Cf8durxJj/view",
              "pages": [
                11,
                13,
                18
              ],
              "note": "The blackbody network and surface-resistance expression give the emissivity-one limit."
            }
          ]
        },
        {
          "title": "Retain the space resistance",
          "content": "The space resistance is $$R_{12}=\\frac{1}{A_1F_{12}}.$$ Finite area and a positive view factor give positive resistance. Blackness does not remove the geometric restriction, so III is false.",
          "formulaSources": [
            {
              "label": "MS3103_PindahPanasMassa-15-2024.pdf",
              "url": "https://drive.google.com/file/d/1cHx4c4Ti8ahE2w0trnNAy92Cf8durxJj/view",
              "pages": [
                18
              ],
              "note": "Space resistance appears on slide 36; its positive value follows from the stated area and view factor."
            }
          ]
        }
      ],
      "conclusion": "Statements I and II are correct; space resistance remains positive.",
      "takeaway": "Emissivity changes surface resistance, while geometry sets space resistance.",
      "topic": "Radiation exchange",
      "sources": [
        {
          "label": "MS3103_PindahPanasMassa-15-2024.pdf",
          "url": "https://drive.google.com/file/d/1cHx4c4Ti8ahE2w0trnNAy92Cf8durxJj/view",
          "pages": [
            11,
            13,
            18
          ],
          "note": "The blackbody network and surface-resistance expression give the emissivity-one limit."
        },
        {
          "label": "MS3103_PindahPanasMassa-15-2024.pdf",
          "url": "https://drive.google.com/file/d/1cHx4c4Ti8ahE2w0trnNAy92Cf8durxJj/view",
          "pages": [
            18
          ],
          "note": "Space resistance appears on slide 36; its positive value follows from the stated area and view factor."
        },
        {
          "label": "UP1_Perpan_PG_2024.pdf",
          "url": "https://drive.google.com/file/d/1aber6SW5ThoW0OEh6Gfs5hYekLHMohFt/view",
          "pages": [
            10
          ],
          "note": "Pattern reference only: UP-1 2024 question 35, interpreting resistance and thermal driving potential. The question is a new practice item, not an official UAS question or key."
        }
      ]
    },
    "diagramData": {
      "epsilon1": 1,
      "epsilon2": 1
    }
  },
  {
    "number": 18,
    "module": 15,
    "difficulty": "menengah",
    "points": 2,
    "demand": "reasoning",
    "correct": "a",
    "diagram": "plates",
    "id": {
      "title": "Lapisan berbeda pada suhu ruang yang sama",
      "prompt": "Semua permukaan suatu ruang tertutup berada pada suhu seragam $T_0$. Setiap permukaan opak, difus, dan abu-abu, dengan $0<\\varepsilon_i\\leq1$. Salah satu lapisan diganti sehingga emisivitasnya turun, tetapi semua suhu tetap $T_0$. Apa yang terjadi pada panas radiasi neto permukaan itu setelah setimbang?",
      "options": [
        {
          "label": "Tetap nol; seluruh ruang tetap pada kesetimbangan radiasi.",
          "feedback": "Pada suhu yang sama, semua radiositas sama dengan emisi benda hitam pada suhu ruang. Perubahan emisivitas tidak menciptakan beda potensial radiasi."
        },
        {
          "label": "Menjadi positif karena emisivitas rendah membuat permukaan memantulkan lebih banyak energi.",
          "feedback": "Pantulan lebih besar menyeimbangkan emisi yang lebih kecil; selisih radiasi keluar dan masuk tetap nol pada kesetimbangan."
        },
        {
          "label": "Panas pasti mengalir dari permukaan beremisivitas tinggi ke permukaan beremisivitas rendah.",
          "feedback": "Perbedaan emisivitas saja tidak menentukan arah panas ketika semua suhu sama."
        },
        {
          "label": "Menjadi nol hanya jika permukaan berhenti memancarkan radiasi.",
          "feedback": "Permukaan dengan emisivitas positif tetap memancarkan. Panas neto nol berasal dari keseimbangan, bukan hilangnya emisi."
        }
      ],
      "hint": "Periksa apakah perubahan tahanan saja dapat menghasilkan laju panas ketika beda potensialnya nol.",
      "explanation": "Keadaan $J_i=G_i=\\sigma T_0^4$ memenuhi semua neraca permukaan dan aturan jumlah faktor pandang. Maka $q_i=A_i(J_i-G_i)=0$ untuk setiap emisivitas yang memenuhi syarat.",
      "known": "Seluruh ruang tertutup tetap isotermal meskipun satu emisivitas berubah.",
      "asked": "Tentukan panas radiasi neto setelah ruang kembali setimbang.",
      "given": [
        "$T_i=T_0$ untuk seluruh permukaan.",
        "$0<\\varepsilon_i\\leq1$; satu emisivitas berkurang."
      ],
      "assumptions": [
        "Ruang tertutup tanpa sumber radiasi luar pada suhu lain.",
        "Medium tidak ikut beradiasi; keadaan akhir setimbang."
      ],
      "diagramCaption": "Kedua permukaan pada skema mewakili bagian ruang bersuhu sama, $T_1=T_2=T_0$, walau emisivitasnya berbeda.",
      "steps": [
        {
          "title": "Gunakan keadaan radiositas setimbang",
          "content": "Jika seluruh $J_j=\\sigma T_0^4$, aturan jumlah memberi $$G_i=\\sum_jF_{ij}J_j=\\sigma T_0^4.$$ Persamaan $J_i=\\varepsilon_i\\sigma T_0^4+(1-\\varepsilon_i)G_i$ kemudian memberi nilai $J_i$ yang sama.",
          "formulaSources": [
            {
              "label": "MS3103_PindahPanasMassa-15-2024.pdf",
              "url": "https://drive.google.com/file/d/1cHx4c4Ti8ahE2w0trnNAy92Cf8durxJj/view",
              "pages": [
                8,
                18
              ],
              "note": "Keadaan setimbang diturunkan dari aturan jumlah dan persamaan radiositas pada slide 35-36."
            }
          ]
        },
        {
          "title": "Hitung selisih neto",
          "content": "Panas keluar neto adalah $$q_i=A_i(J_i-G_i)=0.$$ Mengubah emisivitas mengubah proporsi emisi dan pantulan, tetapi tidak menimbulkan beda radiositas pada ruang isotermal.",
          "formulaSources": [
            {
              "label": "MS3103_PindahPanasMassa-15-2024.pdf",
              "url": "https://drive.google.com/file/d/1cHx4c4Ti8ahE2w0trnNAy92Cf8durxJj/view",
              "pages": [
                18,
                19
              ],
              "note": "Neraca panas dan jaringan abu-abu mendasari hasil nol; perbandingan ini memakai suhu yang sama."
            }
          ]
        }
      ],
      "conclusion": "Panas radiasi neto tetap nol setelah setimbang.",
      "takeaway": "Perbedaan sifat permukaan saja tidak menciptakan aliran panas dalam ruang pada kesetimbangan termal.",
      "topic": "Pertukaran radiasi",
      "sources": [
        {
          "label": "MS3103_PindahPanasMassa-15-2024.pdf",
          "url": "https://drive.google.com/file/d/1cHx4c4Ti8ahE2w0trnNAy92Cf8durxJj/view",
          "pages": [
            8,
            18
          ],
          "note": "Keadaan setimbang diturunkan dari aturan jumlah dan persamaan radiositas pada slide 35-36."
        },
        {
          "label": "MS3103_PindahPanasMassa-15-2024.pdf",
          "url": "https://drive.google.com/file/d/1cHx4c4Ti8ahE2w0trnNAy92Cf8durxJj/view",
          "pages": [
            18,
            19
          ],
          "note": "Neraca panas dan jaringan abu-abu mendasari hasil nol; perbandingan ini memakai suhu yang sama."
        },
        {
          "label": "UP1_Perpan_PG_2024.pdf",
          "url": "https://drive.google.com/file/d/1aber6SW5ThoW0OEh6Gfs5hYekLHMohFt/view",
          "pages": [
            10
          ],
          "note": "Acuan pola saja: UP-1 2024 soal 37, menerapkan neraca energi permukaan. Soal latihan ini baru, bukan soal atau kunci UAS resmi."
        }
      ]
    },
    "en": {
      "title": "Different coatings at one enclosure temperature",
      "prompt": "Every surface of a closed enclosure is at uniform temperature $T_0$. All surfaces are opaque, diffuse, and gray, with $0<\\varepsilon_i\\leq1$. One coating is replaced with a lower-emissivity coating, while all temperatures remain $T_0$. What happens to that surface’s net radiative heat transfer after equilibrium is restored?",
      "options": [
        {
          "label": "It remains zero; the enclosure stays in radiative equilibrium.",
          "feedback": "At one temperature, all radiosities equal blackbody emission at the enclosure temperature. Changing emissivity creates no radiation-potential difference."
        },
        {
          "label": "It becomes outward because lower emissivity causes more reflection.",
          "feedback": "Greater reflection balances lower emission; outgoing minus incoming radiation remains zero at equilibrium."
        },
        {
          "label": "Heat must flow from high-emissivity surfaces to low-emissivity surfaces.",
          "feedback": "Emissivity differences alone do not set a heat-flow direction when all temperatures are equal."
        },
        {
          "label": "It can be zero only if the surface stops emitting radiation.",
          "feedback": "A surface with positive emissivity still emits. Zero net heat transfer comes from balance, not absent emission."
        }
      ],
      "hint": "Check whether changing resistance alone produces heat flow when the driving-potential difference is zero.",
      "explanation": "The state $J_i=G_i=\\sigma T_0^4$ satisfies all surface balances and view-factor sums. Thus $q_i=A_i(J_i-G_i)=0$ for every permitted emissivity.",
      "known": "The whole closed enclosure remains isothermal while one emissivity changes.",
      "asked": "Determine net radiative heat transfer after equilibrium is restored.",
      "given": [
        "$T_i=T_0$ for every surface.",
        "$0<\\varepsilon_i\\leq1$; one emissivity decreases."
      ],
      "assumptions": [
        "The enclosure is closed, with no external radiation source at another temperature.",
        "The medium does not participate in radiation; the final state is equilibrium."
      ],
      "diagramCaption": "The two schematic surfaces represent parts of an enclosure with $T_1=T_2=T_0$, although their emissivities differ.",
      "steps": [
        {
          "title": "Use the equilibrium radiosity state",
          "content": "If all $J_j=\\sigma T_0^4$, summation gives $$G_i=\\sum_jF_{ij}J_j=\\sigma T_0^4.$$ The equation $J_i=\\varepsilon_i\\sigma T_0^4+(1-\\varepsilon_i)G_i$ then gives the same $J_i$.",
          "formulaSources": [
            {
              "label": "MS3103_PindahPanasMassa-15-2024.pdf",
              "url": "https://drive.google.com/file/d/1cHx4c4Ti8ahE2w0trnNAy92Cf8durxJj/view",
              "pages": [
                8,
                18
              ],
              "note": "The equilibrium state follows from the summation rule and radiosity equation on slides 35-36."
            }
          ]
        },
        {
          "title": "Find the net difference",
          "content": "Net outward heat transfer is $$q_i=A_i(J_i-G_i)=0.$$ Changing emissivity changes the emission and reflection shares, but creates no radiosity difference in the isothermal enclosure.",
          "formulaSources": [
            {
              "label": "MS3103_PindahPanasMassa-15-2024.pdf",
              "url": "https://drive.google.com/file/d/1cHx4c4Ti8ahE2w0trnNAy92Cf8durxJj/view",
              "pages": [
                18,
                19
              ],
              "note": "The heat balance and gray network support the zero result; the comparison uses equal temperatures."
            }
          ]
        }
      ],
      "conclusion": "Net radiative heat transfer remains zero at equilibrium.",
      "takeaway": "Surface-property differences alone cannot create heat flow in an enclosure at thermal equilibrium.",
      "topic": "Radiation exchange",
      "sources": [
        {
          "label": "MS3103_PindahPanasMassa-15-2024.pdf",
          "url": "https://drive.google.com/file/d/1cHx4c4Ti8ahE2w0trnNAy92Cf8durxJj/view",
          "pages": [
            8,
            18
          ],
          "note": "The equilibrium state follows from the summation rule and radiosity equation on slides 35-36."
        },
        {
          "label": "MS3103_PindahPanasMassa-15-2024.pdf",
          "url": "https://drive.google.com/file/d/1cHx4c4Ti8ahE2w0trnNAy92Cf8durxJj/view",
          "pages": [
            18,
            19
          ],
          "note": "The heat balance and gray network support the zero result; the comparison uses equal temperatures."
        },
        {
          "label": "UP1_Perpan_PG_2024.pdf",
          "url": "https://drive.google.com/file/d/1aber6SW5ThoW0OEh6Gfs5hYekLHMohFt/view",
          "pages": [
            10
          ],
          "note": "Pattern reference only: UP-1 2024 question 37, applying a surface energy balance. The question is a new practice item, not an official UAS question or key."
        }
      ]
    },
    "diagramData": {
      "leftLabel": "T_0",
      "rightLabel": "T_0"
    }
  },
  {
    "number": 19,
    "module": 15,
    "difficulty": "menengah",
    "points": 2,
    "demand": "reasoning",
    "correct": "d",
    "diagram": "view-factor",
    "id": {
      "title": "Dinding adiabatik yang memancar ulang",
      "prompt": "Tinjau satu muka dinding pembatas ruang yang memiliki permukaan panas dan dingin. Dinding isotermal, opak, difus, dan abu-abu, dengan $\\varepsilon_w>0$. Sisi belakang terisolasi sempurna. Pada keadaan tunak, muka dalam hanya bertukar panas lewat radiasi. Gunakan $J_w$ dan $G_w$ rata-rata luas muka dalam.\n\nI. $J_w=G_w$.\n\nII. $J_w=G_w=\\sigma T_w^4$.\n\nIII. $T_w$ harus sama dengan suhu permukaan panas.\n\nKombinasi mana yang benar?",
      "options": [
        {
          "label": "I saja",
          "feedback": "Panas neto nol memberi radiositas sama dengan iradiasi. Persamaan permukaan abu-abu dengan emisivitas positif juga memberi keduanya sama dengan emisi benda hitam pada suhu dinding."
        },
        {
          "label": "II dan III",
          "feedback": "Hubungan pada II benar, tetapi suhu dinding ditentukan seluruh iradiasi, bukan hanya permukaan panas."
        },
        {
          "label": "I dan III",
          "feedback": "Neraca radiasi memberi I, tetapi tidak memaksa suhu dinding sama dengan satu tetangganya."
        },
        {
          "label": "I dan II",
          "feedback": "Neraca adiabatik tunak memberi J sama dengan G; hubungan abu-abu lalu memberi keduanya sama dengan emisi benda hitam pada suhu dinding."
        }
      ],
      "hint": "Mulai dari panas neto dinding, lalu masukkan hasilnya ke persamaan radiositas.",
      "explanation": "$q_w=A_w(J_w-G_w)=0$ memberi $J_w=G_w$. Substitusi ke $J_w=\\varepsilon_w\\sigma T_w^4+(1-\\varepsilon_w)G_w$ memberi $G_w=\\sigma T_w^4$ karena $\\varepsilon_w>0$.",
      "known": "Muka dalam dinding ruang hanya bertukar radiasi, sedangkan sisi belakang terisolasi. Dinding mencapai keadaan tunak; permukaan lain memiliki suhu berbeda.",
      "asked": "Tentukan hubungan antara radiositas, iradiasi, dan suhu dinding.",
      "given": [
        "$\\varepsilon_w>0$; dinding opak, difus, dan abu-abu.",
        "Sisi belakang terisolasi sempurna. Tidak ada simpanan energi atau konveksi pada muka dalam."
      ],
      "assumptions": [
        "Dinding isotermal dan memakai satu nilai iradiasi rata-rata yang sesuai.",
        "Medium tidak ikut beradiasi."
      ],
      "diagramCaption": "Dinding ketiga memancar ulang dengan panas neto $q_3=0$; permukaan panas dan dingin sama-sama menentukan iradiasinya.",
      "steps": [
        {
          "title": "Tutup neraca dinding",
          "content": "Tanpa simpanan energi atau mode panas lain, $$q_w=A_w(J_w-G_w)=0.$$ Maka $J_w=G_w$. Dinding tetap menerima dan mengeluarkan radiasi meskipun selisihnya nol.",
          "formulaSources": [
            {
              "label": "MS3103_PindahPanasMassa-15-2024.pdf",
              "url": "https://drive.google.com/file/d/1cHx4c4Ti8ahE2w0trnNAy92Cf8durxJj/view",
              "pages": [
                18,
                20
              ],
              "note": "Neraca permukaan dan syarat reradiating pada slide 40 memberi hubungan radiositas dan iradiasi."
            }
          ]
        },
        {
          "title": "Tentukan kaitan dengan suhu",
          "content": "Masukkan $J_w=G_w$ ke hubungan abu-abu: $\\varepsilon_w(\\sigma T_w^4-G_w)=0$. Karena $\\varepsilon_w>0$, $$\\sigma T_w^4=G_w.$$ Seluruh permukaan yang terlihat menentukan $G_w$, sehingga suhu satu permukaan saja tidak cukup. I dan II benar.",
          "formulaSources": [
            {
              "label": "MS3103_PindahPanasMassa-15-2024.pdf",
              "url": "https://drive.google.com/file/d/1cHx4c4Ti8ahE2w0trnNAy92Cf8durxJj/view",
              "pages": [
                18,
                20
              ],
              "note": "Hubungan suhu diturunkan dari radiositas abu-abu dan syarat panas neto nol."
            }
          ]
        }
      ],
      "conclusion": "Pernyataan I dan II benar; suhu dinding mengikuti seluruh iradiasi yang diterima.",
      "takeaway": "Dinding adiabatik tunak memiliki panas neto nol, tetapi masih bertukar radiasi dua arah.",
      "topic": "Pertukaran radiasi",
      "sources": [
        {
          "label": "MS3103_PindahPanasMassa-15-2024.pdf",
          "url": "https://drive.google.com/file/d/1cHx4c4Ti8ahE2w0trnNAy92Cf8durxJj/view",
          "pages": [
            18,
            20
          ],
          "note": "Neraca permukaan dan syarat reradiating pada slide 40 memberi hubungan radiositas dan iradiasi."
        },
        {
          "label": "MS3103_PindahPanasMassa-15-2024.pdf",
          "url": "https://drive.google.com/file/d/1cHx4c4Ti8ahE2w0trnNAy92Cf8durxJj/view",
          "pages": [
            18,
            20
          ],
          "note": "Hubungan suhu diturunkan dari radiositas abu-abu dan syarat panas neto nol."
        },
        {
          "label": "UP1_Perpan_PG_2024.pdf",
          "url": "https://drive.google.com/file/d/1aber6SW5ThoW0OEh6Gfs5hYekLHMohFt/view",
          "pages": [
            6
          ],
          "note": "Acuan pola saja: UP-1 2024 soal 23, menilai dampak asumsi keadaan tunak. Soal latihan ini baru, bukan soal atau kunci UAS resmi."
        }
      ]
    },
    "en": {
      "title": "An adiabatic reradiating wall",
      "prompt": "Consider the inner face of a wall bounding an enclosure with hot and cold surfaces. The wall is isothermal, opaque, diffuse, and gray, with $\\varepsilon_w>0$. Its back face is perfectly insulated. At steady state, the inner face exchanges heat only by radiation. Use area-averaged $J_w$ and $G_w$ for that inner face.\n\nI. $J_w=G_w$.\n\nII. $J_w=G_w=\\sigma T_w^4$.\n\nIII. $T_w$ must equal the hot-surface temperature.\n\nWhich combination is correct?",
      "options": [
        {
          "label": "I only",
          "feedback": "Zero net heat transfer gives equal radiosity and irradiation. The gray-surface equation with positive emissivity also makes both equal blackbody emission at the wall temperature."
        },
        {
          "label": "II and III",
          "feedback": "Statement II is valid, but the wall temperature depends on all irradiation, not only the hot surface."
        },
        {
          "label": "I and III",
          "feedback": "The radiation balance gives I, but it does not force the wall to share one neighbor’s temperature."
        },
        {
          "label": "I and II",
          "feedback": "The steady adiabatic balance gives equal J and G; the gray relation then makes both equal blackbody emission at the wall temperature."
        }
      ],
      "hint": "Start with the wall’s net heat transfer, then substitute into the radiosity equation.",
      "explanation": "$q_w=A_w(J_w-G_w)=0$ gives $J_w=G_w$. Substitution into $J_w=\\varepsilon_w\\sigma T_w^4+(1-\\varepsilon_w)G_w$ gives $G_w=\\sigma T_w^4$ because $\\varepsilon_w>0$.",
      "known": "The enclosure wall’s inner face exchanges only radiation, while the back face is insulated. The wall reaches steady state; other surfaces have different temperatures.",
      "asked": "Relate wall radiosity, irradiation, and temperature.",
      "given": [
        "$\\varepsilon_w>0$; the wall is opaque, diffuse, and gray.",
        "The back face is perfectly insulated. There is no energy storage or convection at the inner face."
      ],
      "assumptions": [
        "The wall is isothermal and uses a suitable uniform or averaged irradiation.",
        "The medium does not participate in radiation."
      ],
      "diagramCaption": "The third wall reradiates with net heat transfer $q_3=0$; both hot and cold surfaces determine its irradiation.",
      "steps": [
        {
          "title": "Close the wall balance",
          "content": "With no energy storage or other heat-transfer modes, $$q_w=A_w(J_w-G_w)=0.$$ Hence $J_w=G_w$. The wall still receives and sends radiation even though the difference is zero.",
          "formulaSources": [
            {
              "label": "MS3103_PindahPanasMassa-15-2024.pdf",
              "url": "https://drive.google.com/file/d/1cHx4c4Ti8ahE2w0trnNAy92Cf8durxJj/view",
              "pages": [
                18,
                20
              ],
              "note": "The surface balance and reradiating condition on slide 40 give the radiosity-irradiation relation."
            }
          ]
        },
        {
          "title": "Relate the result to temperature",
          "content": "Substitute $J_w=G_w$ into the gray relation: $\\varepsilon_w(\\sigma T_w^4-G_w)=0$. Since $\\varepsilon_w>0$, $$\\sigma T_w^4=G_w.$$ All visible surfaces determine $G_w$, so one surface temperature is insufficient. I and II are true.",
          "formulaSources": [
            {
              "label": "MS3103_PindahPanasMassa-15-2024.pdf",
              "url": "https://drive.google.com/file/d/1cHx4c4Ti8ahE2w0trnNAy92Cf8durxJj/view",
              "pages": [
                18,
                20
              ],
              "note": "The temperature relation follows from gray radiosity and zero net heat transfer."
            }
          ]
        }
      ],
      "conclusion": "Statements I and II are correct; wall temperature follows the full received irradiation.",
      "takeaway": "A steady adiabatic wall has zero net heat transfer but still exchanges radiation in both directions.",
      "topic": "Radiation exchange",
      "sources": [
        {
          "label": "MS3103_PindahPanasMassa-15-2024.pdf",
          "url": "https://drive.google.com/file/d/1cHx4c4Ti8ahE2w0trnNAy92Cf8durxJj/view",
          "pages": [
            18,
            20
          ],
          "note": "The surface balance and reradiating condition on slide 40 give the radiosity-irradiation relation."
        },
        {
          "label": "MS3103_PindahPanasMassa-15-2024.pdf",
          "url": "https://drive.google.com/file/d/1cHx4c4Ti8ahE2w0trnNAy92Cf8durxJj/view",
          "pages": [
            18,
            20
          ],
          "note": "The temperature relation follows from gray radiosity and zero net heat transfer."
        },
        {
          "label": "UP1_Perpan_PG_2024.pdf",
          "url": "https://drive.google.com/file/d/1aber6SW5ThoW0OEh6Gfs5hYekLHMohFt/view",
          "pages": [
            6
          ],
          "note": "Pattern reference only: UP-1 2024 question 23, assessing the consequences of a steady-state assumption. The question is a new practice item, not an official UAS question or key."
        }
      ]
    },
    "diagramData": {
      "geometry": "enclosure",
      "wallMode": "reradiating"
    }
  },
  {
    "number": 20,
    "module": 15,
    "difficulty": "menengah",
    "points": 3,
    "demand": "calculation",
    "correct": "c",
    "diagram": "view-factor",
    "id": {
      "title": "Hitung faktor pandang balik",
      "prompt": "Dua permukaan memiliki $A_1=0.50\\,\\mathrm{m^2}$, $A_2=2.0\\,\\mathrm{m^2}$, dan $F_{12}=0.60$. Berapa $F_{21}$?",
      "options": [
        {
          "label": "$0.60$",
          "feedback": "$F_{21}=F_{12}$ hanya mengikuti resiprositas jika kedua luas sama. Di sini luas 2 empat kali luas 1, sehingga faktor balik hanya seperempatnya."
        },
        {
          "label": "$2.40$",
          "feedback": "Rasio luas terbalik memberi $(2.0/0.50)(0.60)=2.40$. Faktor pandang merupakan fraksi, sehingga nilai di atas satu tidak sah."
        },
        {
          "label": "$0.15$",
          "feedback": "$F_{21}=(0.50/2.0)(0.60)=0.15$. Cek kedua arah: $A_1F_{12}=A_2F_{21}=0.30\\,\\mathrm{m^2}$."
        },
        {
          "label": "$1.00$",
          "feedback": "Aturan jumlah menetapkan jumlah seluruh tujuan radiasi dari permukaan 2 sama dengan satu. Aturan itu tidak memaksa satu faktor $F_{21}$ bernilai satu."
        }
      ],
      "hint": "Pertahankan luas pada kedua sisi persamaan resiprositas.",
      "explanation": "$F_{21}=(A_1/A_2)F_{12}=(0.50/2.0)(0.60)=0.15$.",
      "known": "Geometri memberi satu faktor pandang dan dua luas; faktor arah balik belum diketahui.",
      "asked": "Hitung faktor pandang dari permukaan 2 ke permukaan 1.",
      "given": [
        "$A_1=0.50\\,\\mathrm{m^2}$ dan $A_2=2.0\\,\\mathrm{m^2}$; data latihan.",
        "$F_{12}=0.60$; data geometri latihan."
      ],
      "assumptions": [
        "Faktor pandang memakai model difus dan geometri yang sama pada kedua arah.",
        "Luas yang diberikan adalah luas permukaan yang membentuk faktor pandang tersebut."
      ],
      "diagramCaption": "Dua arah pandang memakai luas asal berbeda; angka luas dan $F_{12}$ tercantum pada data soal.",
      "steps": [
        {
          "title": "Tulis resiprositas",
          "content": "Kedua arah memenuhi $$A_1F_{12}=A_2F_{21}.$$ Hasil kali kiri adalah $(0.50\\,\\mathrm{m^2})(0.60)=0.30\\,\\mathrm{m^2}$.",
          "formulaSources": [
            {
              "label": "MS3103_PindahPanasMassa-15-2024.pdf",
              "url": "https://drive.google.com/file/d/1cHx4c4Ti8ahE2w0trnNAy92Cf8durxJj/view",
              "pages": [
                7
              ],
              "note": "Resiprositas tertulis pada slide 14; luas dan faktor berasal dari soal latihan baru."
            }
          ]
        },
        {
          "title": "Bagi dengan luas asal arah balik",
          "content": "$$F_{21}=\\frac{0.30\\,\\mathrm{m^2}}{2.0\\,\\mathrm{m^2}}=0.15.$$ Satuan luas saling menghapus. Nilai berada dalam rentang nol sampai satu dan lebih kecil dari $F_{12}$, sesuai luas asal yang lebih besar.",
          "formulaSources": [
            {
              "label": "MS3103_PindahPanasMassa-15-2024.pdf",
              "url": "https://drive.google.com/file/d/1cHx4c4Ti8ahE2w0trnNAy92Cf8durxJj/view",
              "pages": [
                2,
                7
              ],
              "note": "Nilai dihitung dari resiprositas; pemeriksaan batas mengikuti definisi faktor pandang sebagai fraksi."
            }
          ]
        }
      ],
      "conclusion": "$F_{21}=0.15$.",
      "takeaway": "Periksa rentang nol sampai satu setelah memakai hubungan resiprositas.",
      "topic": "Pertukaran radiasi",
      "sources": [
        {
          "label": "MS3103_PindahPanasMassa-15-2024.pdf",
          "url": "https://drive.google.com/file/d/1cHx4c4Ti8ahE2w0trnNAy92Cf8durxJj/view",
          "pages": [
            7
          ],
          "note": "Resiprositas tertulis pada slide 14; luas dan faktor berasal dari soal latihan baru."
        },
        {
          "label": "MS3103_PindahPanasMassa-15-2024.pdf",
          "url": "https://drive.google.com/file/d/1cHx4c4Ti8ahE2w0trnNAy92Cf8durxJj/view",
          "pages": [
            2,
            7
          ],
          "note": "Nilai dihitung dari resiprositas; pemeriksaan batas mengikuti definisi faktor pandang sebagai fraksi."
        },
        {
          "label": "UP1_Perpan_PG_2024.pdf",
          "url": "https://drive.google.com/file/d/1aber6SW5ThoW0OEh6Gfs5hYekLHMohFt/view",
          "pages": [
            5
          ],
          "note": "Acuan pola saja: UP-1 2024 soal 20, menghitung besaran dari satu hubungan dasar dan memeriksa satuan. Soal latihan ini baru, bukan soal atau kunci UAS resmi."
        }
      ]
    },
    "en": {
      "title": "Calculate the reverse view factor",
      "prompt": "Two surfaces have $A_1=0.50\\,\\mathrm{m^2}$, $A_2=2.0\\,\\mathrm{m^2}$, and $F_{12}=0.60$. What is $F_{21}$?",
      "options": [
        {
          "label": "$0.60$",
          "feedback": "$F_{21}=F_{12}$ follows from reciprocity only when the areas match. Here area 2 is four times area 1, so the reverse factor is one-quarter as large."
        },
        {
          "label": "$2.40$",
          "feedback": "The inverted area ratio gives $(2.0/0.50)(0.60)=2.40$. A view factor is a fraction, so a value above one is invalid."
        },
        {
          "label": "$0.15$",
          "feedback": "$F_{21}=(0.50/2.0)(0.60)=0.15$. Check both directions: $A_1F_{12}=A_2F_{21}=0.30\\,\\mathrm{m^2}$."
        },
        {
          "label": "$1.00$",
          "feedback": "The summation rule makes all destination factors from surface 2 add to one. It does not force the individual factor $F_{21}$ to equal one."
        }
      ],
      "hint": "Keep the areas on both sides of the reciprocity equation.",
      "explanation": "$F_{21}=(A_1/A_2)F_{12}=(0.50/2.0)(0.60)=0.15$.",
      "known": "The geometry supplies one view factor and both areas; the reverse-direction factor is unknown.",
      "asked": "Calculate the view factor from surface 2 to surface 1.",
      "given": [
        "$A_1=0.50\\,\\mathrm{m^2}$ and $A_2=2.0\\,\\mathrm{m^2}$; practice data.",
        "$F_{12}=0.60$; practice geometry data."
      ],
      "assumptions": [
        "Both view factors use the diffuse model and the same geometry.",
        "The stated areas belong to the surfaces that define these view factors."
      ],
      "diagramCaption": "The two directions use different source areas; the areas and $F_{12}$ are stated in the question data.",
      "steps": [
        {
          "title": "Write reciprocity",
          "content": "Both directions satisfy $$A_1F_{12}=A_2F_{21}.$$ The left product is $(0.50\\,\\mathrm{m^2})(0.60)=0.30\\,\\mathrm{m^2}$.",
          "formulaSources": [
            {
              "label": "MS3103_PindahPanasMassa-15-2024.pdf",
              "url": "https://drive.google.com/file/d/1cHx4c4Ti8ahE2w0trnNAy92Cf8durxJj/view",
              "pages": [
                7
              ],
              "note": "Reciprocity appears on slide 14; the areas and factor are new practice data."
            }
          ]
        },
        {
          "title": "Divide by the reverse source area",
          "content": "$$F_{21}=\\frac{0.30\\,\\mathrm{m^2}}{2.0\\,\\mathrm{m^2}}=0.15.$$ Area units cancel. The result lies between zero and one and is below $F_{12}$, consistent with the larger source area.",
          "formulaSources": [
            {
              "label": "MS3103_PindahPanasMassa-15-2024.pdf",
              "url": "https://drive.google.com/file/d/1cHx4c4Ti8ahE2w0trnNAy92Cf8durxJj/view",
              "pages": [
                2,
                7
              ],
              "note": "The value follows from reciprocity; the range check follows from the definition of view factor as a fraction."
            }
          ]
        }
      ],
      "conclusion": "$F_{21}=0.15$.",
      "takeaway": "Check the zero-to-one range after applying reciprocity.",
      "topic": "Radiation exchange",
      "sources": [
        {
          "label": "MS3103_PindahPanasMassa-15-2024.pdf",
          "url": "https://drive.google.com/file/d/1cHx4c4Ti8ahE2w0trnNAy92Cf8durxJj/view",
          "pages": [
            7
          ],
          "note": "Reciprocity appears on slide 14; the areas and factor are new practice data."
        },
        {
          "label": "MS3103_PindahPanasMassa-15-2024.pdf",
          "url": "https://drive.google.com/file/d/1cHx4c4Ti8ahE2w0trnNAy92Cf8durxJj/view",
          "pages": [
            2,
            7
          ],
          "note": "The value follows from reciprocity; the range check follows from the definition of view factor as a fraction."
        },
        {
          "label": "UP1_Perpan_PG_2024.pdf",
          "url": "https://drive.google.com/file/d/1aber6SW5ThoW0OEh6Gfs5hYekLHMohFt/view",
          "pages": [
            5
          ],
          "note": "Pattern reference only: UP-1 2024 question 20, calculating a quantity from one governing relation and checking units. The question is a new practice item, not an official UAS question or key."
        }
      ]
    },
    "diagramData": {
      "geometry": "enclosure"
    }
  },
  {
    "number": 21,
    "module": 15,
    "difficulty": "menengah",
    "points": 3,
    "demand": "model",
    "correct": "b",
    "diagram": "surface",
    "id": {
      "title": "Sensor suhu di antara gas dan dinding",
      "prompt": "Simpul termokopel kecil bersuhu $T_j$ berada dalam gas bersuhu $T_g$ dan melihat dinding ruang besar bersuhu $T_w<T_j$. Gas tidak menyerap atau memancarkan radiasi. Pada keadaan tunak, abaikan konduksi lewat kawat. Simpul opak abu-abu memiliki emisivitas $\\varepsilon>0$ dan koefisien konveksi $h>0$. Neraca mana yang tepat, dan bagaimana pembacaan dibanding suhu gas?",
      "options": [
        {
          "label": "$T_g=T_j$ karena keadaan tunak berarti seluruh suhu sama.",
          "feedback": "Keadaan tunak berarti energi tidak tersimpan. Konveksi masuk masih dapat menyeimbangkan radiasi keluar pada suhu yang berbeda."
        },
        {
          "label": "$h(T_g-T_j)=\\varepsilon\\sigma(T_j^4-T_w^4)$, sehingga $T_g>T_j$.",
          "feedback": "Dinding lebih dingin menerima panas radiasi dari simpul. Gas harus memasok panas lewat konveksi, sehingga suhunya lebih tinggi dari simpul."
        },
        {
          "label": "$h(T_j-T_g)=\\varepsilon\\sigma(T_j^4-T_w^4)$, sehingga $T_g<T_j$.",
          "feedback": "Tanda ini membuat konveksi dan radiasi sama-sama keluar dari simpul tanpa sumber atau penyimpanan energi."
        },
        {
          "label": "$h(T_g-T_j)=\\varepsilon\\sigma(T_j-T_w)^4$, dengan suhu dalam Celsius.",
          "feedback": "Radiasi memakai selisih pangkat empat suhu mutlak, bukan pangkat empat selisih suhu dan bukan pangkat empat Celsius."
        }
      ],
      "hint": "Tentukan arah panas radiasi dulu, lalu cari arah konveksi yang menutup neraca simpul.",
      "explanation": "Radiasi keluar karena $T_j>T_w$. Neraca tunak memerlukan konveksi masuk: $h(T_g-T_j)=\\varepsilon\\sigma(T_j^4-T_w^4)>0$. Jadi, termokopel membaca suhu lebih rendah dari suhu gas.",
      "known": "Simpul termokopel bertukar panas dengan gas lewat konveksi dan dengan dinding yang lebih dingin lewat radiasi.",
      "asked": "Pilih neraca energi dan arah selisih antara suhu gas dan pembacaan simpul.",
      "given": [
        "$T_w<T_j$; $h>0$ dan $\\varepsilon>0$.",
        "Dinding jauh lebih luas daripada simpul; keadaan tunak."
      ],
      "assumptions": [
        "Simpul isotermal, dan luas yang sama dipakai untuk konveksi serta radiasi.",
        "Dinding membentuk lingkungan isotermal besar; pengaruh simpul pada iradiasi dinding dapat diabaikan.",
        "Konduksi lewat kawat, penyerapan dan pancaran radiasi gas, serta simpanan energi diabaikan."
      ],
      "diagramCaption": "Gas pada $T_g$ bertukar panas lewat $h$ dengan simpul $T_j$; simpul juga bertukar radiasi dengan dinding $T_w$.",
      "steps": [
        {
          "title": "Tentukan arah radiasi",
          "content": "Benda kecil dalam ruang isotermal besar memiliki panas radiasi keluar per luas $$q_{\\mathrm{rad}}^{\\prime\\prime}=\\varepsilon\\sigma(T_j^4-T_w^4)>0.$$ Semua suhu pada suku pangkat empat memakai kelvin.",
          "formulaSources": [
            {
              "label": "MS3103_PindahPanasMassa-15-2024.pdf",
              "url": "https://drive.google.com/file/d/1cHx4c4Ti8ahE2w0trnNAy92Cf8durxJj/view",
              "pages": [
                18,
                19,
                28
              ],
              "note": "Batas benda kecil dalam lingkungan besar dan contoh termokopel pada slide 55 mendasari model radiasi."
            }
          ]
        },
        {
          "title": "Tutup neraca simpul",
          "content": "Tanpa simpanan atau konduksi kawat, konveksi masuk harus sama dengan radiasi keluar: $$h(T_g-T_j)=\\varepsilon\\sigma(T_j^4-T_w^4).$$ Ruas kanan positif dan $h>0$, sehingga $T_g>T_j$. Pembacaan simpul lebih rendah dari suhu gas.",
          "formulaSources": [
            {
              "label": "MS3103_PindahPanasMassa-15-2024.pdf",
              "url": "https://drive.google.com/file/d/1cHx4c4Ti8ahE2w0trnNAy92Cf8durxJj/view",
              "pages": [
                17,
                28
              ],
              "note": "Neraca gabungan konveksi dan radiasi mengikuti contoh termokopel pada slide 33 dan 55; tanda suhu diturunkan dari neraca."
            }
          ]
        }
      ],
      "conclusion": "Neraca yang benar memberi $T_g>T_j$; termokopel membaca terlalu rendah terhadap suhu gas.",
      "takeaway": "Sensor yang tunak tetap dapat memiliki suhu berbeda dari fluida bila ia juga bertukar panas dengan lingkungan.",
      "topic": "Pertukaran radiasi",
      "sources": [
        {
          "label": "MS3103_PindahPanasMassa-15-2024.pdf",
          "url": "https://drive.google.com/file/d/1cHx4c4Ti8ahE2w0trnNAy92Cf8durxJj/view",
          "pages": [
            18,
            19,
            28
          ],
          "note": "Batas benda kecil dalam lingkungan besar dan contoh termokopel pada slide 55 mendasari model radiasi."
        },
        {
          "label": "MS3103_PindahPanasMassa-15-2024.pdf",
          "url": "https://drive.google.com/file/d/1cHx4c4Ti8ahE2w0trnNAy92Cf8durxJj/view",
          "pages": [
            17,
            28
          ],
          "note": "Neraca gabungan konveksi dan radiasi mengikuti contoh termokopel pada slide 33 dan 55; tanda suhu diturunkan dari neraca."
        },
        {
          "label": "UP1_Perpan_PG_2024.pdf",
          "url": "https://drive.google.com/file/d/1aber6SW5ThoW0OEh6Gfs5hYekLHMohFt/view",
          "pages": [
            10
          ],
          "note": "Acuan pola saja: UP-1 2024 soal 37, menyusun neraca energi untuk mencari suhu. Soal latihan ini baru, bukan soal atau kunci UAS resmi."
        }
      ]
    },
    "en": {
      "title": "A temperature sensor between gas and walls",
      "prompt": "A small thermocouple junction at $T_j$ sits in gas at $T_g$ and sees the walls of a large enclosure at $T_w<T_j$. The gas neither absorbs nor emits radiation. At steady state, neglect conduction through the wires. The opaque gray junction has emissivity $\\varepsilon>0$ and convection coefficient $h>0$. Which balance is correct, and how does its reading compare with gas temperature?",
      "options": [
        {
          "label": "$T_g=T_j$ because steady state requires all temperatures to be equal.",
          "feedback": "Steady state means no energy storage. Incoming convection can still balance outgoing radiation at different temperatures."
        },
        {
          "label": "$h(T_g-T_j)=\\varepsilon\\sigma(T_j^4-T_w^4)$, so $T_g>T_j$.",
          "feedback": "The colder walls receive radiant heat from the junction. The gas must supply heat by convection, requiring a higher temperature than the junction."
        },
        {
          "label": "$h(T_j-T_g)=\\varepsilon\\sigma(T_j^4-T_w^4)$, so $T_g<T_j$.",
          "feedback": "This sign makes convection and radiation both leave the junction without an energy source or storage."
        },
        {
          "label": "$h(T_g-T_j)=\\varepsilon\\sigma(T_j-T_w)^4$, with temperatures in Celsius.",
          "feedback": "Radiation uses a difference of fourth powers of absolute temperatures, not the fourth power of a temperature difference or Celsius values."
        }
      ],
      "hint": "Find the direction of radiative heat transfer first, then choose the convection direction that closes the junction balance.",
      "explanation": "Radiation leaves because $T_j>T_w$. Steady balance requires incoming convection: $h(T_g-T_j)=\\varepsilon\\sigma(T_j^4-T_w^4)>0$. Thus the thermocouple reads below the gas temperature.",
      "known": "The junction exchanges heat with the gas by convection and with colder walls by radiation.",
      "asked": "Select the energy balance and the sign of the gas-temperature error.",
      "given": [
        "$T_w<T_j$; $h>0$ and $\\varepsilon>0$.",
        "The walls are much larger than the junction; the state is steady."
      ],
      "assumptions": [
        "The junction is isothermal, with the same area used for convection and radiation.",
        "The walls form a large isothermal enclosure; the junction’s effect on wall irradiation is negligible.",
        "Wire conduction, gas absorption and emission, and energy storage are neglected."
      ],
      "diagramCaption": "Gas at $T_g$ exchanges heat through $h$ with junction $T_j$; the junction also exchanges radiation with walls at $T_w$.",
      "steps": [
        {
          "title": "Find the radiation direction",
          "content": "A small object in a large isothermal enclosure has net outward radiation per unit area $$q_{\\mathrm{rad}}^{\\prime\\prime}=\\varepsilon\\sigma(T_j^4-T_w^4)>0.$$ All fourth-power temperatures use kelvin.",
          "formulaSources": [
            {
              "label": "MS3103_PindahPanasMassa-15-2024.pdf",
              "url": "https://drive.google.com/file/d/1cHx4c4Ti8ahE2w0trnNAy92Cf8durxJj/view",
              "pages": [
                18,
                19,
                28
              ],
              "note": "The small-object, large-surroundings limit and the thermocouple example on slide 55 support the radiation model."
            }
          ]
        },
        {
          "title": "Close the junction balance",
          "content": "With no storage or wire conduction, incoming convection must equal outgoing radiation: $$h(T_g-T_j)=\\varepsilon\\sigma(T_j^4-T_w^4).$$ The right side is positive and $h>0$, so $T_g>T_j$. The junction reads below the gas temperature.",
          "formulaSources": [
            {
              "label": "MS3103_PindahPanasMassa-15-2024.pdf",
              "url": "https://drive.google.com/file/d/1cHx4c4Ti8ahE2w0trnNAy92Cf8durxJj/view",
              "pages": [
                17,
                28
              ],
              "note": "The combined convection-radiation balance follows the thermocouple examples on slides 33 and 55; the temperature inequality follows from the balance."
            }
          ]
        }
      ],
      "conclusion": "The correct balance gives $T_g>T_j$; the thermocouple underreads the gas temperature.",
      "takeaway": "A steady sensor can differ from the fluid temperature when it also exchanges heat with its surroundings.",
      "topic": "Radiation exchange",
      "sources": [
        {
          "label": "MS3103_PindahPanasMassa-15-2024.pdf",
          "url": "https://drive.google.com/file/d/1cHx4c4Ti8ahE2w0trnNAy92Cf8durxJj/view",
          "pages": [
            18,
            19,
            28
          ],
          "note": "The small-object, large-surroundings limit and the thermocouple example on slide 55 support the radiation model."
        },
        {
          "label": "MS3103_PindahPanasMassa-15-2024.pdf",
          "url": "https://drive.google.com/file/d/1cHx4c4Ti8ahE2w0trnNAy92Cf8durxJj/view",
          "pages": [
            17,
            28
          ],
          "note": "The combined convection-radiation balance follows the thermocouple examples on slides 33 and 55; the temperature inequality follows from the balance."
        },
        {
          "label": "UP1_Perpan_PG_2024.pdf",
          "url": "https://drive.google.com/file/d/1aber6SW5ThoW0OEh6Gfs5hYekLHMohFt/view",
          "pages": [
            10
          ],
          "note": "Pattern reference only: UP-1 2024 question 37, using an energy balance to infer a temperature. The question is a new practice item, not an official UAS question or key."
        }
      ]
    },
    "diagramData": {
      "variant": "sensor"
    }
  },
  {
    "number": 22,
    "module": 15,
    "difficulty": "lanjut",
    "points": 4,
    "demand": "model",
    "correct": "a",
    "diagram": "surface",
    "id": {
      "title": "Model radiositas dinding",
      "prompt": "Dinding opak, difus, dan abu-abu memiliki suhu serta emisivitas seragam, dengan $0<\\varepsilon<1$. Iradiasinya sangat berbeda antara daerah dekat sumber dan daerah jauh. Kamu ingin memakai jaringan radiasi dengan satu nilai radiositas untuk seluruh dinding. Keputusan mana yang tepat?",
      "options": [
        {
          "label": "Bagi dinding menjadi daerah, atau buktikan bahwa pendekatan rata-ratanya cukup teliti; suhu seragam saja belum cukup.",
          "feedback": "Pantulan membuat radiositas bergantung pada iradiasi setempat. Pembagian daerah memberi tiap bagian nilai iradiasi dan radiositas yang sesuai."
        },
        {
          "label": "Langsung gunakan satu radiositas karena suhu seragam selalu membuat radiositas seragam.",
          "feedback": "Suhu seragam hanya membuat emisi seragam pada emisivitas tetap. Bagian pantulan masih mengikuti iradiasi setempat."
        },
        {
          "label": "Anggap iradiasi seragam karena permukaannya abu-abu.",
          "feedback": "Sifat abu-abu membatasi ketergantungan spektral, bukan variasi iradiasi sepanjang dinding."
        },
        {
          "label": "Ganti emisivitas menjadi satu supaya radiositas seragam.",
          "feedback": "Perubahan ini mengganti sifat fisik yang diberikan dan dapat mengubah hasil; data soal tidak memberi izin model benda hitam."
        }
      ],
      "hint": "Tulis radiositas sebagai fungsi posisi di sepanjang dinding.",
      "explanation": "$J(x)=\\varepsilon\\sigma T^4+(1-\\varepsilon)G(x)$. Karena $1-\\varepsilon>0$, iradiasi tak seragam menghasilkan radiositas tak seragam meskipun suhu tetap.",
      "known": "Dinding isotermal menerima iradiasi yang sangat tidak seragam, sementara emisivitasnya seragam dan di bawah satu.",
      "asked": "Nilai kelayakan satu simpul radiositas dan pilih perbaikan model.",
      "given": [
        "$T$ dan $\\varepsilon$ seragam; $0<\\varepsilon<1$.",
        "$G(x)$ sangat bervariasi sepanjang dinding."
      ],
      "assumptions": [
        "Permukaan difus dan medium tidak ikut beradiasi.",
        "Sifat radiasi lokal mengikuti hubungan abu-abu; variasi berasal dari geometri penyinaran."
      ],
      "diagramCaption": "Daerah kecil $dA$ pada posisi berbeda menerima $G(x)$ berbeda dan dapat memiliki $J(x)$ berbeda meskipun suhunya sama.",
      "steps": [
        {
          "title": "Pisahkan emisi seragam dari pantulan",
          "content": "Pada setiap posisi, $$J(x)=\\varepsilon\\sigma T^4+(1-\\varepsilon)G(x).$$ Suku emisi seragam, tetapi suku pantulan masih mengikuti $G(x)$.",
          "formulaSources": [
            {
              "label": "MS3103_PindahPanasMassa-15-2024.pdf",
              "url": "https://drive.google.com/file/d/1cHx4c4Ti8ahE2w0trnNAy92Cf8durxJj/view",
              "pages": [
                18
              ],
              "note": "Hubungan radiositas dan asumsi keseragaman pada slide 35-36 menjadi dasar pemeriksaan lokal."
            }
          ]
        },
        {
          "title": "Uji syarat satu simpul",
          "content": "Untuk dua posisi, $$J(x_1)-J(x_2)=(1-\\varepsilon)[G(x_1)-G(x_2)].$$ Karena $\\varepsilon<1$ dan iradiasi berbeda, radiositas juga berbeda. Satu simpul seragam belum mendapat dasar dari sifat isotermal saja.",
          "formulaSources": [
            {
              "label": "MS3103_PindahPanasMassa-15-2024.pdf",
              "url": "https://drive.google.com/file/d/1cHx4c4Ti8ahE2w0trnNAy92Cf8durxJj/view",
              "pages": [
                18
              ],
              "note": "Selisih lokal diturunkan dari persamaan radiositas; materi menyebut suhu, iradiasi, dan radiositas seragam sebagai asumsi yang terpisah."
            }
          ]
        },
        {
          "title": "Perbaiki pemodelan permukaan",
          "content": "Bagi dinding menjadi daerah yang cukup kecil agar setiap $G_k$ dan $J_k$ mendekati seragam, lalu susun faktor pandang antardaerah. Pendekatan satu rata-rata hanya boleh dipakai setelah galatnya dinilai terhadap tujuan hitungan.",
          "formulaSources": [
            {
              "label": "MS3103_PindahPanasMassa-15-2024.pdf",
              "url": "https://drive.google.com/file/d/1cHx4c4Ti8ahE2w0trnNAy92Cf8durxJj/view",
              "pages": [
                8,
                18
              ],
              "note": "Pembagian permukaan memakai aturan faktor pandang dan memenuhi kembali asumsi jaringan pada slide 35; ini pilihan pemodelan turunan, bukan data sumber."
            }
          ]
        }
      ],
      "conclusion": "Pembagian daerah atau pemeriksaan galat rata-rata diperlukan sebelum memakai satu radiositas.",
      "takeaway": "Suhu seragam menjamin emisi seragam pada sifat tetap; pantulan tetap dapat membuat radiositas berubah terhadap posisi.",
      "topic": "Pertukaran radiasi",
      "sources": [
        {
          "label": "MS3103_PindahPanasMassa-15-2024.pdf",
          "url": "https://drive.google.com/file/d/1cHx4c4Ti8ahE2w0trnNAy92Cf8durxJj/view",
          "pages": [
            18
          ],
          "note": "Hubungan radiositas dan asumsi keseragaman pada slide 35-36 menjadi dasar pemeriksaan lokal."
        },
        {
          "label": "MS3103_PindahPanasMassa-15-2024.pdf",
          "url": "https://drive.google.com/file/d/1cHx4c4Ti8ahE2w0trnNAy92Cf8durxJj/view",
          "pages": [
            18
          ],
          "note": "Selisih lokal diturunkan dari persamaan radiositas; materi menyebut suhu, iradiasi, dan radiositas seragam sebagai asumsi yang terpisah."
        },
        {
          "label": "MS3103_PindahPanasMassa-15-2024.pdf",
          "url": "https://drive.google.com/file/d/1cHx4c4Ti8ahE2w0trnNAy92Cf8durxJj/view",
          "pages": [
            8,
            18
          ],
          "note": "Pembagian permukaan memakai aturan faktor pandang dan memenuhi kembali asumsi jaringan pada slide 35; ini pilihan pemodelan turunan, bukan data sumber."
        },
        {
          "label": "UP1_Perpan_PG_2024.pdf",
          "url": "https://drive.google.com/file/d/1aber6SW5ThoW0OEh6Gfs5hYekLHMohFt/view",
          "pages": [
            4
          ],
          "note": "Acuan pola saja: UP-1 2024 soal 15, memeriksa apakah model memenuhi kondisi soal. Soal latihan ini baru, bukan soal atau kunci UAS resmi."
        }
      ]
    },
    "en": {
      "title": "A wall radiosity model",
      "prompt": "An opaque, diffuse, gray wall has uniform temperature and emissivity $0<\\varepsilon<1$. Irradiation differs strongly between regions near and far from a source. You want to represent the whole wall with one radiosity value in a radiation network. Which decision is sound?",
      "options": [
        {
          "label": "Split the wall into regions, or show that an averaged approximation is accurate enough; uniform temperature alone is insufficient.",
          "feedback": "Reflection makes radiosity depend on local irradiation. Subdivision gives each region a suitable irradiation and radiosity."
        },
        {
          "label": "Directly use one radiosity because uniform temperature always makes radiosity uniform.",
          "feedback": "Uniform temperature gives uniform emission at fixed emissivity. The reflected part still follows local irradiation."
        },
        {
          "label": "Assume irradiation is uniform because the wall is gray.",
          "feedback": "Gray behavior restricts spectral dependence, not spatial variation of irradiation along a wall."
        },
        {
          "label": "Set emissivity to one to make radiosity uniform.",
          "feedback": "This changes a stated physical property and can change the result; the data do not justify a blackbody model."
        }
      ],
      "hint": "Write radiosity as a function of position along the wall.",
      "explanation": "$J(x)=\\varepsilon\\sigma T^4+(1-\\varepsilon)G(x)$. Since $1-\\varepsilon>0$, nonuniform irradiation produces nonuniform radiosity even at fixed temperature.",
      "known": "An isothermal wall receives strongly nonuniform irradiation, while its uniform emissivity is below one.",
      "asked": "Assess a single radiosity node and select a model improvement.",
      "given": [
        "$T$ and $\\varepsilon$ are uniform; $0<\\varepsilon<1$.",
        "$G(x)$ varies strongly along the wall."
      ],
      "assumptions": [
        "The surface is diffuse and the medium does not participate in radiation.",
        "Local properties follow the gray relation; illumination geometry causes the spatial variation."
      ],
      "diagramCaption": "Small areas $dA$ at different positions receive different $G(x)$ and can have different $J(x)$ despite equal temperature.",
      "steps": [
        {
          "title": "Separate uniform emission from reflection",
          "content": "At each position, $$J(x)=\\varepsilon\\sigma T^4+(1-\\varepsilon)G(x).$$ The emission term is uniform, but reflection still follows $G(x)$.",
          "formulaSources": [
            {
              "label": "MS3103_PindahPanasMassa-15-2024.pdf",
              "url": "https://drive.google.com/file/d/1cHx4c4Ti8ahE2w0trnNAy92Cf8durxJj/view",
              "pages": [
                18
              ],
              "note": "The radiosity relation and uniformity assumptions on slides 35-36 provide the local check."
            }
          ]
        },
        {
          "title": "Test the single-node condition",
          "content": "For two positions, $$J(x_1)-J(x_2)=(1-\\varepsilon)[G(x_1)-G(x_2)].$$ Since $\\varepsilon<1$ and irradiation differs, radiosity differs too. Isothermal behavior alone does not justify one uniform node.",
          "formulaSources": [
            {
              "label": "MS3103_PindahPanasMassa-15-2024.pdf",
              "url": "https://drive.google.com/file/d/1cHx4c4Ti8ahE2w0trnNAy92Cf8durxJj/view",
              "pages": [
                18
              ],
              "note": "The local difference follows from radiosity; the lecture lists uniform temperature, irradiation, and radiosity as separate assumptions."
            }
          ]
        },
        {
          "title": "Improve the surface model",
          "content": "Split the wall into regions small enough for approximately uniform $G_k$ and $J_k$, then form view factors between regions. A single average is acceptable only after its error has been assessed for the intended calculation.",
          "formulaSources": [
            {
              "label": "MS3103_PindahPanasMassa-15-2024.pdf",
              "url": "https://drive.google.com/file/d/1cHx4c4Ti8ahE2w0trnNAy92Cf8durxJj/view",
              "pages": [
                8,
                18
              ],
              "note": "Subdivision uses view-factor rules to recover the network assumptions on slide 35; this is a derived modeling choice, not source data."
            }
          ]
        }
      ],
      "conclusion": "Subdivision or an error check on averaging is needed before using one radiosity.",
      "takeaway": "At fixed properties, uniform temperature makes emission uniform; reflection can still make radiosity vary with position.",
      "topic": "Radiation exchange",
      "sources": [
        {
          "label": "MS3103_PindahPanasMassa-15-2024.pdf",
          "url": "https://drive.google.com/file/d/1cHx4c4Ti8ahE2w0trnNAy92Cf8durxJj/view",
          "pages": [
            18
          ],
          "note": "The radiosity relation and uniformity assumptions on slides 35-36 provide the local check."
        },
        {
          "label": "MS3103_PindahPanasMassa-15-2024.pdf",
          "url": "https://drive.google.com/file/d/1cHx4c4Ti8ahE2w0trnNAy92Cf8durxJj/view",
          "pages": [
            18
          ],
          "note": "The local difference follows from radiosity; the lecture lists uniform temperature, irradiation, and radiosity as separate assumptions."
        },
        {
          "label": "MS3103_PindahPanasMassa-15-2024.pdf",
          "url": "https://drive.google.com/file/d/1cHx4c4Ti8ahE2w0trnNAy92Cf8durxJj/view",
          "pages": [
            8,
            18
          ],
          "note": "Subdivision uses view-factor rules to recover the network assumptions on slide 35; this is a derived modeling choice, not source data."
        },
        {
          "label": "UP1_Perpan_PG_2024.pdf",
          "url": "https://drive.google.com/file/d/1aber6SW5ThoW0OEh6Gfs5hYekLHMohFt/view",
          "pages": [
            4
          ],
          "note": "Pattern reference only: UP-1 2024 question 15, checking whether a model meets the stated conditions. The question is a new practice item, not an official UAS question or key."
        }
      ]
    },
    "diagramData": {
      "variant": "patch"
    }
  },
  {
    "number": 23,
    "module": 15,
    "difficulty": "menengah",
    "points": 2,
    "demand": "reasoning",
    "correct": "b",
    "diagram": "shield",
    "id": {
      "title": "Pilih sifat pelindung radiasi",
      "prompt": "Satu pelindung tipis dan isotermal dipasang di antara dua pelat sejajar yang sangat luas, pada suhu panas dan dingin yang tetap. Semua muka opak, difus, dan abu-abu. Bandingkan keadaan tunak dengan hanya radiasi yang memindahkan panas; kedua sisi pelindung memiliki emisivitas $\\varepsilon_s$ yang sama.\n\nI. Emisivitas pelindung yang lebih rendah menaikkan tahanan dan menurunkan laju panas.\n\nII. Pada keadaan tunak, panas yang masuk pelindung sama dengan panas yang keluar.\n\nIII. Pelindung hitam tidak memberi pengaruh karena tahanan permukaannya nol.\n\nKombinasi mana yang benar?",
      "options": [
        {
          "label": "I saja",
          "feedback": "Emisivitas rendah menambah tahanan, tetapi neraca energi pelindung tunak juga mengharuskan panas masuk sama dengan panas keluar."
        },
        {
          "label": "I dan II",
          "feedback": "Dua muka pelindung memberi tahanan tambahan; neraca tunak menyamakan laju panas kedua celah. Pelindung hitam pun menambah satu celah radiasi."
        },
        {
          "label": "II dan III",
          "feedback": "Neraca tunaknya benar, tetapi pelindung hitam tetap membagi pertukaran menjadi dua celah sehingga laju panas berubah."
        },
        {
          "label": "I, II, dan III",
          "feedback": "Pernyataan III mengabaikan tahanan ruang tambahan. Tahanan permukaan nol tidak berarti seluruh tahanan tambahan nol."
        }
      ],
      "hint": "Hitung jumlah celah radiasi sebelum dan sesudah pelindung masuk, lalu periksa neraca pelindung.",
      "explanation": "Tanpa pelindung, penyebut per luas adalah $D_0=1/\\varepsilon_1+1/\\varepsilon_2-1$. Satu pelindung menambah $2/\\varepsilon_s-1>0$. Nilai ini tetap positif saat pelindung hitam.",
      "known": "Pelindung hanya bertukar radiasi dengan dua pelat; tidak ada aliran panas lewat penyangga atau gas.",
      "asked": "Tentukan pengaruh emisivitas, neraca tunak, dan batas pelindung hitam.",
      "given": [
        "Dua pelat besar sejajar dengan suhu batas tetap.",
        "Satu pelindung isotermal; kedua muka memiliki $0<\\varepsilon_s\\leq1$."
      ],
      "assumptions": [
        "Permukaan opak, difus, dan abu-abu; faktor pandang antarpermukaan yang berhadapan sama dengan satu.",
        "Suhu kedua muka pelindung sama dan tidak ada simpanan energi pada keadaan tunak.",
        "Konduksi lewat penyangga dan perpindahan panas melalui gas diabaikan."
      ],
      "diagramCaption": "Pelindung memiliki dua muka dan membentuk dua celah radiasi; pada keadaan tunak laju panas melalui kedua celah sama.",
      "steps": [
        {
          "title": "Gabungkan tahanan dua celah",
          "content": "Tanpa pelindung, $q_0=A\\sigma(T_1^4-T_2^4)/D_0$, dengan $D_0=1/\\varepsilon_1+1/\\varepsilon_2-1$. Setelah satu pelindung masuk, penyebut menjadi $$D_1=D_0+\\left(\\frac{2}{\\varepsilon_s}-1\\right).$$ Penurunan $\\varepsilon_s$ memperbesar $D_1$ dan memperkecil laju panas.",
          "formulaSources": [
            {
              "label": "MS3103_PindahPanasMassa-15-2024.pdf",
              "url": "https://drive.google.com/file/d/1cHx4c4Ti8ahE2w0trnNAy92Cf8durxJj/view",
              "pages": [
                19,
                20
              ],
              "note": "Bentuk pelat sejajar dan pelindung pada slide 38-39 mendasari penjumlahan tahanan; notasi D dipakai untuk penyebut tak berdimensi."
            }
          ]
        },
        {
          "title": "Periksa neraca dan batas hitam",
          "content": "Pada keadaan tunak tanpa mode panas lain, $q_{1\\to s}=q_{s\\to2}$. Bahkan saat $\\varepsilon_s=1$, tambahan penyebut masih $2/1-1=1>0$ karena ada celah ruang tambahan. Jadi, I dan II benar, sedangkan III salah.",
          "formulaSources": [
            {
              "label": "MS3103_PindahPanasMassa-15-2024.pdf",
              "url": "https://drive.google.com/file/d/1cHx4c4Ti8ahE2w0trnNAy92Cf8durxJj/view",
              "pages": [
                18,
                20
              ],
              "note": "Neraca energi dan tahanan pelindung mendasari kesetaraan laju serta batas emisivitas satu."
            }
          ]
        }
      ],
      "conclusion": "Pernyataan I dan II benar; pelindung hitam pun mengurangi pertukaran pada model ini.",
      "takeaway": "Nilai emisivitas pelindung dan jumlah celah radiasi sama-sama memengaruhi tahanan total.",
      "topic": "Pertukaran radiasi",
      "sources": [
        {
          "label": "MS3103_PindahPanasMassa-15-2024.pdf",
          "url": "https://drive.google.com/file/d/1cHx4c4Ti8ahE2w0trnNAy92Cf8durxJj/view",
          "pages": [
            19,
            20
          ],
          "note": "Bentuk pelat sejajar dan pelindung pada slide 38-39 mendasari penjumlahan tahanan; notasi D dipakai untuk penyebut tak berdimensi."
        },
        {
          "label": "MS3103_PindahPanasMassa-15-2024.pdf",
          "url": "https://drive.google.com/file/d/1cHx4c4Ti8ahE2w0trnNAy92Cf8durxJj/view",
          "pages": [
            18,
            20
          ],
          "note": "Neraca energi dan tahanan pelindung mendasari kesetaraan laju serta batas emisivitas satu."
        },
        {
          "label": "UP1_Perpan_PG_2024.pdf",
          "url": "https://drive.google.com/file/d/1aber6SW5ThoW0OEh6Gfs5hYekLHMohFt/view",
          "pages": [
            2
          ],
          "note": "Acuan pola saja: UP-1 2024 soal 5, menilai perubahan tahanan dan laju panas. Soal latihan ini baru, bukan soal atau kunci UAS resmi."
        }
      ]
    },
    "en": {
      "title": "Choose radiation-shield properties",
      "prompt": "One thin isothermal shield is placed between two very large parallel plates at fixed hot and cold temperatures. All faces are opaque, diffuse, and gray. Compare steady states with heat transfer only by radiation; both shield faces have the same emissivity $\\varepsilon_s$.\n\nI. Lower shield emissivity increases resistance and reduces heat rate.\n\nII. At steady state, heat entering the shield equals heat leaving it.\n\nIII. A black shield has no effect because its surface resistance is zero.\n\nWhich combination is correct?",
      "options": [
        {
          "label": "I only",
          "feedback": "Low emissivity adds resistance, but the steady shield balance also requires equal entering and leaving heat rates."
        },
        {
          "label": "I and II",
          "feedback": "The two shield faces add resistance, and steady balance makes both gap heat rates equal. Even a black shield adds a radiation gap."
        },
        {
          "label": "II and III",
          "feedback": "The steady balance is valid, but a black shield still divides exchange into two gaps and changes the heat rate."
        },
        {
          "label": "I, II, and III",
          "feedback": "Statement III ignores the extra space resistance. Zero surface resistance does not imply zero added total resistance."
        }
      ],
      "hint": "Count radiation gaps before and after inserting the shield, then check the shield energy balance.",
      "explanation": "Without a shield, the per-area denominator is $D_0=1/\\varepsilon_1+1/\\varepsilon_2-1$. One shield adds $2/\\varepsilon_s-1>0$, which stays positive even for a black shield.",
      "known": "The shield exchanges radiation only with the two plates; supports and gas carry no heat.",
      "asked": "Assess emissivity effects, the steady balance, and the black-shield limit.",
      "given": [
        "Two large parallel plates have fixed boundary temperatures.",
        "One isothermal shield; both faces have $0<\\varepsilon_s\\leq1$."
      ],
      "assumptions": [
        "All surfaces are opaque, diffuse, and gray; facing-surface view factors equal one.",
        "Both shield faces share one temperature, with no steady-state energy storage.",
        "Support conduction and heat transfer through gas are neglected."
      ],
      "diagramCaption": "The shield has two faces and creates two radiation gaps; both gaps carry the same heat rate at steady state.",
      "steps": [
        {
          "title": "Combine the two gap resistances",
          "content": "Without a shield, $q_0=A\\sigma(T_1^4-T_2^4)/D_0$, where $D_0=1/\\varepsilon_1+1/\\varepsilon_2-1$. With one shield, the denominator becomes $$D_1=D_0+\\left(\\frac{2}{\\varepsilon_s}-1\\right).$$ Lowering $\\varepsilon_s$ raises $D_1$ and lowers the heat rate.",
          "formulaSources": [
            {
              "label": "MS3103_PindahPanasMassa-15-2024.pdf",
              "url": "https://drive.google.com/file/d/1cHx4c4Ti8ahE2w0trnNAy92Cf8durxJj/view",
              "pages": [
                19,
                20
              ],
              "note": "The parallel-plate and shield relations on slides 38-39 give the resistance sum; D denotes a dimensionless denominator."
            }
          ]
        },
        {
          "title": "Check the balance and black limit",
          "content": "At steady state with no other heat-transfer modes, $q_{1\\to s}=q_{s\\to2}$. Even when $\\varepsilon_s=1$, the added denominator remains $2/1-1=1>0$ because an extra space gap exists. Hence I and II are true, while III is false.",
          "formulaSources": [
            {
              "label": "MS3103_PindahPanasMassa-15-2024.pdf",
              "url": "https://drive.google.com/file/d/1cHx4c4Ti8ahE2w0trnNAy92Cf8durxJj/view",
              "pages": [
                18,
                20
              ],
              "note": "The energy balance and shield resistances support equal rates and the emissivity-one limit."
            }
          ]
        }
      ],
      "conclusion": "Statements I and II are correct; even a black shield reduces exchange in this model.",
      "takeaway": "Both shield emissivity and the number of radiation gaps affect total resistance.",
      "topic": "Radiation exchange",
      "sources": [
        {
          "label": "MS3103_PindahPanasMassa-15-2024.pdf",
          "url": "https://drive.google.com/file/d/1cHx4c4Ti8ahE2w0trnNAy92Cf8durxJj/view",
          "pages": [
            19,
            20
          ],
          "note": "The parallel-plate and shield relations on slides 38-39 give the resistance sum; D denotes a dimensionless denominator."
        },
        {
          "label": "MS3103_PindahPanasMassa-15-2024.pdf",
          "url": "https://drive.google.com/file/d/1cHx4c4Ti8ahE2w0trnNAy92Cf8durxJj/view",
          "pages": [
            18,
            20
          ],
          "note": "The energy balance and shield resistances support equal rates and the emissivity-one limit."
        },
        {
          "label": "UP1_Perpan_PG_2024.pdf",
          "url": "https://drive.google.com/file/d/1aber6SW5ThoW0OEh6Gfs5hYekLHMohFt/view",
          "pages": [
            2
          ],
          "note": "Pattern reference only: UP-1 2024 question 5, assessing changes in resistance and heat rate. The question is a new practice item, not an official UAS question or key."
        }
      ]
    }
  },
  {
    "number": 24,
    "module": 15,
    "difficulty": "lanjut",
    "points": 3,
    "demand": "reasoning",
    "correct": "c",
    "diagram": "shield",
    "id": {
      "title": "Banyak pelindung dengan emisivitas yang sama",
      "prompt": "Dua pelat sangat luas memiliki suhu batas tetap. Semua muka opak dan difus. Semua muka, termasuk pelat dan kedua sisi setiap pelindung, memiliki emisivitas abu-abu yang sama $\\varepsilon$. Ada $N\\geq1$ pelindung tipis isotermal pada keadaan tunak; hanya radiasi yang memindahkan panas dan setiap celah memiliki faktor pandang satu. Jika laju panas tanpa pelindung adalah $q_0$, hubungan mana yang berlaku untuk setiap jumlah pelindung $N$?",
      "options": [
        {
          "label": "$q_N=q_0/2^N$; tiap pelindung selalu membagi laju sebelumnya menjadi dua.",
          "feedback": "Pelindung menambah tahanan yang sama secara seri. Faktor pengurangan tidak selalu setengah dari laju sebelumnya."
        },
        {
          "label": "$q_N=q_0$; emisivitas yang sama membuat seluruh pelindung tidak berpengaruh.",
          "feedback": "Kesamaan emisivitas membuat tiap celah memiliki tahanan yang sama, tetapi jumlah celah tetap bertambah."
        },
        {
          "label": "$q_N=q_0/(N+1)$; setiap pelindung menambah satu tahanan celah yang sama.",
          "feedback": "Ada N+1 celah dengan tahanan identik. Penjumlahan seri memberi laju berbanding terbalik dengan jumlah celah."
        },
        {
          "label": "$q_N=q_0/N$; hanya jumlah pelindung yang menentukan jumlah celah.",
          "feedback": "N pelindung membentuk N+1 celah, termasuk celah antara pelindung ujung dan tiap pelat."
        }
      ],
      "hint": "Hitung jumlah celah, lalu jumlahkan tahanannya sebelum membandingkan laju panas.",
      "explanation": "Satu celah memberi $R_g=(2/\\varepsilon-1)/A$. Dengan $N$ pelindung, ada $N+1$ celah dan $R_N=(N+1)R_g$. Pada suhu batas tetap, $q_N/q_0=1/(N+1)$.",
      "known": "Pelindung membagi ruang menjadi beberapa celah identik dalam arti luas, emisivitas, dan faktor pandang.",
      "asked": "Tentukan hubungan laju panas dengan jumlah pelindung.",
      "given": [
        "$N\\geq1$; semua muka memiliki emisivitas yang sama $0<\\varepsilon\\leq1$.",
        "Luas $A$ dan suhu batas $T_1,T_2$ tetap; $q_0$ adalah laju tanpa pelindung."
      ],
      "assumptions": [
        "Setiap pelindung isotermal dan tunak, sehingga laju panas tiap celah sama.",
        "Permukaan opak dan difus; tidak ada konduksi penyangga atau konveksi gas.",
        "Pelindung tidak saling menyentuh dan pengaruh tepi diabaikan."
      ],
      "diagramCaption": "Skema satu pelindung menunjukkan dua celah; setiap tambahan pelindung membentuk satu celah lagi dengan tahanan yang sama.",
      "steps": [
        {
          "title": "Tentukan tahanan satu celah",
          "content": "Untuk dua muka beremisivitas sama dan faktor pandang satu, $$R_g=\\frac{1}{A}\\left(\\frac{2}{\\varepsilon}-1\\right).$$ Tahanan ini menghubungkan beda $E_b=\\sigma T^4$ dengan laju panas.",
          "formulaSources": [
            {
              "label": "MS3103_PindahPanasMassa-15-2024.pdf",
              "url": "https://drive.google.com/file/d/1cHx4c4Ti8ahE2w0trnNAy92Cf8durxJj/view",
              "pages": [
                18,
                19
              ],
              "note": "Tahanan permukaan dan ruang serta rumus pelat sejajar mendasari tahanan satu celah."
            }
          ]
        },
        {
          "title": "Jumlahkan celah secara seri",
          "content": "$N$ pelindung membentuk $N+1$ celah, sehingga $R_N=(N+1)R_g$. Karena beda suhu batas tetap, $$\\frac{q_N}{q_0}=\\frac{R_g}{(N+1)R_g}=\\frac{1}{N+1}.$$ Untuk $N=0$, bentuk ini kembali memberi $q_N=q_0$.",
          "formulaSources": [
            {
              "label": "MS3103_PindahPanasMassa-15-2024.pdf",
              "url": "https://drive.google.com/file/d/1cHx4c4Ti8ahE2w0trnNAy92Cf8durxJj/view",
              "pages": [
                20
              ],
              "note": "Aturan banyak pelindung pada slide 39 memberi hubungan; batas tanpa pelindung menjadi pemeriksaan aljabar."
            }
          ]
        }
      ],
      "conclusion": "$q_N=q_0/(N+1)$.",
      "takeaway": "Tahanan tambahan yang sama menghasilkan pengurangan laju panas yang makin kecil secara absolut.",
      "topic": "Pertukaran radiasi",
      "sources": [
        {
          "label": "MS3103_PindahPanasMassa-15-2024.pdf",
          "url": "https://drive.google.com/file/d/1cHx4c4Ti8ahE2w0trnNAy92Cf8durxJj/view",
          "pages": [
            18,
            19
          ],
          "note": "Tahanan permukaan dan ruang serta rumus pelat sejajar mendasari tahanan satu celah."
        },
        {
          "label": "MS3103_PindahPanasMassa-15-2024.pdf",
          "url": "https://drive.google.com/file/d/1cHx4c4Ti8ahE2w0trnNAy92Cf8durxJj/view",
          "pages": [
            20
          ],
          "note": "Aturan banyak pelindung pada slide 39 memberi hubungan; batas tanpa pelindung menjadi pemeriksaan aljabar."
        },
        {
          "label": "UP1_Perpan_PG_2024.pdf",
          "url": "https://drive.google.com/file/d/1aber6SW5ThoW0OEh6Gfs5hYekLHMohFt/view",
          "pages": [
            7
          ],
          "note": "Acuan pola saja: UP-1 2024 soal 24, menalar pengaruh lapisan pada tahanan total. Soal latihan ini baru, bukan soal atau kunci UAS resmi."
        }
      ]
    },
    "en": {
      "title": "Several shields with equal emissivity",
      "prompt": "Two very large plates have fixed boundary temperatures. All faces are opaque and diffuse. Every face, including the plates and both sides of every shield, has the same gray emissivity $\\varepsilon$. There are $N\\geq1$ thin isothermal shields at steady state; radiation is the only heat-transfer mode, and each gap has view factor one. If the heat rate without shields is $q_0$, which relation holds for every shield count $N$?",
      "options": [
        {
          "label": "$q_N=q_0/2^N$; every shield always halves the previous heat rate.",
          "feedback": "Shields add equal resistances in series. Each reduction is not necessarily half of the previous heat rate."
        },
        {
          "label": "$q_N=q_0$; equal emissivity makes all shields ineffective.",
          "feedback": "Equal emissivity makes each gap resistance equal, but the number of gaps still increases."
        },
        {
          "label": "$q_N=q_0/(N+1)$; each shield adds one equal gap resistance.",
          "feedback": "There are N+1 gaps with identical resistances. Their series sum makes heat rate inversely proportional to the number of gaps."
        },
        {
          "label": "$q_N=q_0/N$; only the number of shields sets the number of gaps.",
          "feedback": "N shields create N+1 gaps, including the gaps between the end shields and both plates."
        }
      ],
      "hint": "Count the gaps and add their resistances before comparing heat rates.",
      "explanation": "One gap gives $R_g=(2/\\varepsilon-1)/A$. With $N$ shields there are $N+1$ gaps, so $R_N=(N+1)R_g$. At fixed boundary temperatures, $q_N/q_0=1/(N+1)$.",
      "known": "Shields divide the space into gaps with equal area, emissivity, and view factor.",
      "asked": "Find how heat rate depends on the number of shields.",
      "given": [
        "$N\\geq1$; all faces share emissivity $0<\\varepsilon\\leq1$.",
        "Area $A$ and boundary temperatures $T_1,T_2$ stay fixed; $q_0$ is the rate without shields."
      ],
      "assumptions": [
        "Each shield is isothermal and steady, so all gaps carry the same heat rate.",
        "Surfaces are opaque and diffuse; support conduction and gas convection are absent.",
        "Shields do not touch, and edge effects are neglected."
      ],
      "diagramCaption": "The one-shield schematic shows two gaps; each additional shield creates another gap with the same resistance.",
      "steps": [
        {
          "title": "Find one gap resistance",
          "content": "For two faces with equal emissivity and view factor one, $$R_g=\\frac{1}{A}\\left(\\frac{2}{\\varepsilon}-1\\right).$$ This resistance relates a difference in $E_b=\\sigma T^4$ to heat rate.",
          "formulaSources": [
            {
              "label": "MS3103_PindahPanasMassa-15-2024.pdf",
              "url": "https://drive.google.com/file/d/1cHx4c4Ti8ahE2w0trnNAy92Cf8durxJj/view",
              "pages": [
                18,
                19
              ],
              "note": "Surface and space resistances and the parallel-plate relation give one gap resistance."
            }
          ]
        },
        {
          "title": "Add the gaps in series",
          "content": "$N$ shields create $N+1$ gaps, so $R_N=(N+1)R_g$. Fixed boundary temperatures give $$\\frac{q_N}{q_0}=\\frac{R_g}{(N+1)R_g}=\\frac{1}{N+1}.$$ At $N=0$, this returns $q_N=q_0$.",
          "formulaSources": [
            {
              "label": "MS3103_PindahPanasMassa-15-2024.pdf",
              "url": "https://drive.google.com/file/d/1cHx4c4Ti8ahE2w0trnNAy92Cf8durxJj/view",
              "pages": [
                20
              ],
              "note": "The multiple-shield relation on slide 39 supports the result; the no-shield limit checks the algebra."
            }
          ]
        }
      ],
      "conclusion": "$q_N=q_0/(N+1)$.",
      "takeaway": "Equal added resistances produce progressively smaller absolute reductions in heat rate.",
      "topic": "Radiation exchange",
      "sources": [
        {
          "label": "MS3103_PindahPanasMassa-15-2024.pdf",
          "url": "https://drive.google.com/file/d/1cHx4c4Ti8ahE2w0trnNAy92Cf8durxJj/view",
          "pages": [
            18,
            19
          ],
          "note": "Surface and space resistances and the parallel-plate relation give one gap resistance."
        },
        {
          "label": "MS3103_PindahPanasMassa-15-2024.pdf",
          "url": "https://drive.google.com/file/d/1cHx4c4Ti8ahE2w0trnNAy92Cf8durxJj/view",
          "pages": [
            20
          ],
          "note": "The multiple-shield relation on slide 39 supports the result; the no-shield limit checks the algebra."
        },
        {
          "label": "UP1_Perpan_PG_2024.pdf",
          "url": "https://drive.google.com/file/d/1aber6SW5ThoW0OEh6Gfs5hYekLHMohFt/view",
          "pages": [
            7
          ],
          "note": "Pattern reference only: UP-1 2024 question 24, reasoning about the effect of layers on total resistance. The question is a new practice item, not an official UAS question or key."
        }
      ]
    }
  },
  {
    "number": 25,
    "module": 15,
    "difficulty": "lanjut",
    "points": 3,
    "demand": "reasoning",
    "correct": "a",
    "diagram": "view-factor",
    "id": {
      "title": "Radiasi dalam ruang berisi gas",
      "prompt": "Ruang radiasi semula berisi vakum. Gas CO$_2$/H$_2$O kemudian mengisi ruang. Kondisinya membuat penyerapan dan pancaran radiasi gas berarti; tebal optiknya tidak kecil pada beberapa pita. Geometri tetap.\n\nI. Faktor pandang geometris antardinding tetap.\n\nII. Jaringan radiasi yang hanya memuat permukaan tetap sah tanpa perubahan.\n\nIII. Model harus memasukkan penyerapan dan pancaran di dalam volume gas.\n\nKombinasi mana yang benar?",
      "options": [
        {
          "label": "I dan III",
          "feedback": "Geometri tetap, tetapi energi sepanjang lintasan berubah karena gas menyerap dan memancar. Asumsi medium yang tidak ikut beradiasi gagal."
        },
        {
          "label": "I dan II",
          "feedback": "Faktor pandang tetap, tetapi model permukaan saja mengabaikan mekanisme gas yang soal nyatakan berarti."
        },
        {
          "label": "II dan III",
          "feedback": "Menambah penyerapan dan pancaran volume berarti model sudah berubah; jaringan permukaan semula tidak cukup tanpa perubahan."
        },
        {
          "label": "I, II, dan III",
          "feedback": "Pernyataan II bertentangan dengan adanya gas yang berperan berarti dalam radiasi."
        }
      ],
      "hint": "Pisahkan keterlihatan geometris dari perubahan energi sepanjang lintasan di dalam gas.",
      "explanation": "CO₂ dan H₂O dapat menyerap serta memancarkan dalam pita spektrum. Faktor pandang geometris tetap, tetapi tidak lagi cukup untuk menyatakan seluruh radiasi yang tiba di dinding lain; model harus memasukkan gas.",
      "known": "Vakum diganti gas yang memiliki penyerapan dan pancaran berarti pada lintasan radiasi yang sama.",
      "asked": "Tentukan bagian model yang tetap dan asumsi yang harus diubah.",
      "given": [
        "Geometri antardinding tetap.",
        "Gas CO₂/H₂O memiliki tebal optik yang tidak kecil pada beberapa pita; suhu dan keadaan gas memungkinkan pancaran berarti."
      ],
      "assumptions": [
        "Pernyataan tentang gas berlaku untuk kondisi yang soal tetapkan, bukan untuk setiap gas atau setiap ketebalan.",
        "Hamburan dapat diabaikan agar fokus pada penyerapan dan pancaran."
      ],
      "diagramCaption": "Gas di dalam ruang dapat menyerap energi sepanjang lintasan dan memancarkan energi dari volumenya; geometri dinding tetap.",
      "steps": [
        {
          "title": "Pertahankan geometri, periksa lintasan energi",
          "content": "$F_{ij}$ tetap karena geometri tidak berubah. Untuk komponen tanpa tambahan emisi, hukum Beer memberi $$I_\\lambda(L)=I_\\lambda(0)e^{-\\kappa_\\lambda L}.$$ Jika $\\kappa_\\lambda L$ tidak kecil, energi yang lolos tidak sama dengan energi pada vakum.",
          "formulaSources": [
            {
              "label": "MS3103_PindahPanasMassa-15-2024.pdf",
              "url": "https://drive.google.com/file/d/1cHx4c4Ti8ahE2w0trnNAy92Cf8durxJj/view",
              "pages": [
                2,
                21,
                22
              ],
              "note": "Definisi faktor pandang dan hukum Beer pada slide 43 mendasari pemisahan geometri dari pelemahan lintasan; persamaan ini hanya komponen tanpa tambahan emisi."
            }
          ]
        },
        {
          "title": "Tambahkan pancaran gas",
          "content": "Gas yang panas juga menambah radiasi sepanjang lintasan. Maka model harus memuat absorpsi dan emisi volume serta sifat spektral yang sesuai. Asumsi medium nonpartisipatif pada jaringan permukaan gagal. I dan III benar.",
          "formulaSources": [
            {
              "label": "MS3103_PindahPanasMassa-15-2024.pdf",
              "url": "https://drive.google.com/file/d/1cHx4c4Ti8ahE2w0trnNAy92Cf8durxJj/view",
              "pages": [
                18,
                21,
                22
              ],
              "note": "Asumsi medium pada slide 35 dan pembahasan CO₂/H₂O pada slide 41-44 mendasari keputusan model; tidak semua gas dianggap transparan."
            }
          ]
        }
      ],
      "conclusion": "Pernyataan I dan III benar; model harus memasukkan penyerapan dan pancaran gas.",
      "takeaway": "Faktor pandang tetap bersifat geometris meski medium mengubah transport energi radiasi.",
      "topic": "Pertukaran radiasi",
      "sources": [
        {
          "label": "MS3103_PindahPanasMassa-15-2024.pdf",
          "url": "https://drive.google.com/file/d/1cHx4c4Ti8ahE2w0trnNAy92Cf8durxJj/view",
          "pages": [
            2,
            21,
            22
          ],
          "note": "Definisi faktor pandang dan hukum Beer pada slide 43 mendasari pemisahan geometri dari pelemahan lintasan; persamaan ini hanya komponen tanpa tambahan emisi."
        },
        {
          "label": "MS3103_PindahPanasMassa-15-2024.pdf",
          "url": "https://drive.google.com/file/d/1cHx4c4Ti8ahE2w0trnNAy92Cf8durxJj/view",
          "pages": [
            18,
            21,
            22
          ],
          "note": "Asumsi medium pada slide 35 dan pembahasan CO₂/H₂O pada slide 41-44 mendasari keputusan model; tidak semua gas dianggap transparan."
        },
        {
          "label": "UP1_Perpan_PG_2024.pdf",
          "url": "https://drive.google.com/file/d/1aber6SW5ThoW0OEh6Gfs5hYekLHMohFt/view",
          "pages": [
            4
          ],
          "note": "Acuan pola saja: UP-1 2024 soal 16, mengidentifikasi mekanisme yang harus masuk model. Soal latihan ini baru, bukan soal atau kunci UAS resmi."
        }
      ]
    },
    "en": {
      "title": "Radiation in a gas-filled enclosure",
      "prompt": "A radiation enclosure initially contains a vacuum. It is then filled with CO$_2$/H$_2$O gas under conditions with significant gas absorption and emission; its optical thickness is not small in some bands. Geometry stays fixed.\n\nI. Geometric wall-to-wall view factors stay fixed.\n\nII. The surface-only radiation network remains valid without modification.\n\nIII. The model must include absorption and emission within the gas volume.\n\nWhich combination is correct?",
      "options": [
        {
          "label": "I and III",
          "feedback": "Geometry stays fixed, but energy changes along a path because the gas absorbs and emits. The nonparticipating-medium assumption fails."
        },
        {
          "label": "I and II",
          "feedback": "View factors stay fixed, but a surface-only model omits gas mechanisms stated to be significant."
        },
        {
          "label": "II and III",
          "feedback": "Adding volume absorption and emission changes the model; the original surface network is insufficient without modification."
        },
        {
          "label": "I, II, and III",
          "feedback": "Statement II conflicts with a gas that contributes significantly to radiation."
        }
      ],
      "hint": "Separate geometric visibility from energy changes along a path through the gas.",
      "explanation": "CO₂ and H₂O can absorb and emit within spectral bands. Geometric view factors stay fixed but no longer fully describe radiation reaching another wall; the model must include the gas.",
      "known": "A vacuum is replaced by a gas with significant absorption and emission along the same radiation paths.",
      "asked": "Identify which model part remains fixed and which assumption must change.",
      "given": [
        "Wall geometry stays fixed.",
        "CO₂/H₂O gas has non-negligible optical thickness in some bands; gas temperature and state allow significant emission."
      ],
      "assumptions": [
        "The gas statement applies to the stated conditions, not to every gas or every path length.",
        "Scattering is negligible, so the focus is absorption and emission."
      ],
      "diagramCaption": "Gas can absorb energy along a path and emit energy from its volume while wall geometry stays fixed.",
      "steps": [
        {
          "title": "Keep the geometry and check energy along the path",
          "content": "$F_{ij}$ stays fixed because geometry is unchanged. However, the radiation component subject only to absorption follows Beer’s form $$I_\\lambda(L)=I_\\lambda(0)e^{-\\kappa_\\lambda L}.$$ If $\\kappa_\\lambda L$ is not small, transmitted energy differs from its vacuum value.",
          "formulaSources": [
            {
              "label": "MS3103_PindahPanasMassa-15-2024.pdf",
              "url": "https://drive.google.com/file/d/1cHx4c4Ti8ahE2w0trnNAy92Cf8durxJj/view",
              "pages": [
                2,
                21,
                22
              ],
              "note": "The view-factor definition and Beer’s law on slide 43 separate geometry from path attenuation; the equation describes only the component without added emission."
            }
          ]
        },
        {
          "title": "Include gas emission",
          "content": "Hot gas also adds radiation along a path. The model must therefore include volume absorption and emission with suitable spectral properties. The surface network’s nonparticipating-medium assumption fails. I and III are true.",
          "formulaSources": [
            {
              "label": "MS3103_PindahPanasMassa-15-2024.pdf",
              "url": "https://drive.google.com/file/d/1cHx4c4Ti8ahE2w0trnNAy92Cf8durxJj/view",
              "pages": [
                18,
                21,
                22
              ],
              "note": "The medium assumption on slide 35 and the CO₂/H₂O discussion on slides 41-44 support the model decision; gases are not all treated as transparent."
            }
          ]
        }
      ],
      "conclusion": "Statements I and III are correct; gas absorption and emission must enter the model.",
      "takeaway": "View factors remain geometric even when the medium changes radiative energy transport.",
      "topic": "Radiation exchange",
      "sources": [
        {
          "label": "MS3103_PindahPanasMassa-15-2024.pdf",
          "url": "https://drive.google.com/file/d/1cHx4c4Ti8ahE2w0trnNAy92Cf8durxJj/view",
          "pages": [
            2,
            21,
            22
          ],
          "note": "The view-factor definition and Beer’s law on slide 43 separate geometry from path attenuation; the equation describes only the component without added emission."
        },
        {
          "label": "MS3103_PindahPanasMassa-15-2024.pdf",
          "url": "https://drive.google.com/file/d/1cHx4c4Ti8ahE2w0trnNAy92Cf8durxJj/view",
          "pages": [
            18,
            21,
            22
          ],
          "note": "The medium assumption on slide 35 and the CO₂/H₂O discussion on slides 41-44 support the model decision; gases are not all treated as transparent."
        },
        {
          "label": "UP1_Perpan_PG_2024.pdf",
          "url": "https://drive.google.com/file/d/1aber6SW5ThoW0OEh6Gfs5hYekLHMohFt/view",
          "pages": [
            4
          ],
          "note": "Pattern reference only: UP-1 2024 question 16, identifying the mechanisms a model must include. The question is a new practice item, not an official UAS question or key."
        }
      ]
    },
    "diagramData": {
      "variant": "participating-gas"
    }
  },
  {
    "number": 26,
    "module": 15,
    "difficulty": "menengah",
    "points": 3,
    "demand": "calculation",
    "correct": "d",
    "diagram": "plates",
    "id": {
      "title": "Laju radiasi dua pelat abu-abu",
      "prompt": "Dua pelat opak, difus, dan abu-abu saling berhadapan. Gunakan model pelat sangat luas dengan $F_{12}=1$ dan luas acuan $A=1.0\\,\\mathrm{m^2}$. Diketahui $T_1=600\\,\\mathrm{K}$, $T_2=300\\,\\mathrm{K}$, $\\varepsilon_1=0.80$, dan $\\varepsilon_2=0.60$. Medium tidak ikut beradiasi. Dengan $\\sigma=5.67\\times10^{-8}\\,\\mathrm{W/(m^2K^4)}$, berapa laju panas neto dari 1 ke 2 pada luas acuan?",
      "options": [
        {
          "label": "$6.89\\,\\mathrm{kW}$",
          "feedback": "Nilai ini adalah $A\\sigma(T_1^4-T_2^4)=6889.05\\,\\mathrm W$, hasil untuk dua permukaan hitam. Kedua emisivitas soal di bawah satu, sehingga pantulan menurunkan laju neto."
        },
        {
          "label": "$2.36\\,\\mathrm{kW}$",
          "feedback": "Membagi $6889.05$ dengan $1/0.80+1/0.60$ memberi sekitar $2361.96\\,\\mathrm W$. Penyebut yang benar mengurangkan satu agar tahanan ruang tidak terhitung berlebih."
        },
        {
          "label": "$5.51\\,\\mathrm{kW}$",
          "feedback": "$0.80(6889.05)=5511.24\\,\\mathrm W$ hanya memasukkan emisivitas pelat 1. Pelat 2 juga memantulkan radiasi karena $\\varepsilon_2=0.60$."
        },
        {
          "label": "$3.59\\,\\mathrm{kW}$",
          "feedback": "Dua tahanan permukaan dan satu tahanan ruang memberi penyebut $1/0.80+1/0.60-1=1.9167$. Hasil $3594.29\\,\\mathrm W$ positif dari pelat panas ke dingin dan di bawah batas benda hitam."
        }
      ],
      "hint": "Jumlahkan dua tahanan permukaan dan satu tahanan ruang sebelum memasukkan suhu.",
      "explanation": "$q=A\\sigma(T_1^4-T_2^4)/(1/\\varepsilon_1+1/\\varepsilon_2-1)=6889.05/1.9167\\approx3594.3\\,\\mathrm{W}$.",
      "known": "Dua pelat abu-abu bertukar radiasi pada suhu tetap melalui medium yang tidak ikut beradiasi.",
      "asked": "Hitung laju panas radiasi neto dari pelat 1 ke pelat 2 pada luas acuan.",
      "given": [
        "$T_1=600\\,\\mathrm{K}$ dan $T_2=300\\,\\mathrm{K}$; data latihan.",
        "$\\varepsilon_1=0.80$, $\\varepsilon_2=0.60$, $F_{12}=1$; model latihan.",
        "$A=1.0\\,\\mathrm{m^2}$ adalah luas acuan pada pelat sangat luas, bukan ukuran tepi pelat.",
        "$\\sigma=5.67\\times10^{-8}\\,\\mathrm{W/(m^2K^4)}$; konstanta yang diberikan."
      ],
      "assumptions": [
        "Kedua pelat isotermal, opak, difus, dan abu-abu.",
        "Efek tepi diabaikan; semua radiasi dari satu muka mencapai muka lainnya.",
        "Hanya pertukaran radiasi yang dihitung; suhu dinyatakan dalam kelvin."
      ],
      "diagramCaption": "Dua pelat berhadapan dengan arah panas positif dari 1 ke 2. $A$ menandai luas acuan untuk menghitung laju panas dari fluks seragam.",
      "steps": [
        {
          "title": "Susun tahanan seri",
          "content": "Jumlahkan dua tahanan permukaan dan satu tahanan ruang: $$R=\\frac{1-\\varepsilon_1}{A\\varepsilon_1}+\\frac{1}{AF_{12}}+\\frac{1-\\varepsilon_2}{A\\varepsilon_2}=\\frac{1}{A}\\left(\\frac1{\\varepsilon_1}+\\frac1{\\varepsilon_2}-1\\right).$$ Potensial yang dipakai adalah $E_b=\\sigma T^4$, sehingga satuan tahanan ini adalah $\\mathrm{m^{-2}}$.",
          "formulaSources": [
            {
              "label": "MS3103_PindahPanasMassa-15-2024.pdf",
              "url": "https://drive.google.com/file/d/1cHx4c4Ti8ahE2w0trnNAy92Cf8durxJj/view",
              "pages": [
                18,
                19
              ],
              "note": "Tahanan permukaan, tahanan ruang, dan kasus pelat sejajar tertulis pada slide 35-38; bentuk akhir diturunkan untuk luas yang sama dan F=1."
            }
          ]
        },
        {
          "title": "Masukkan data suhu dan sifat",
          "content": "Penyebut tak berdimensi adalah $D=1/0.80+1/0.60-1=1.9166667$. Pembilangnya $$A\\sigma(T_1^4-T_2^4)=(1.0)(5.67\\times10^{-8})(600^4-300^4)=6889.05\\,\\mathrm{W}.$$ Maka $q=6889.05/1.9166667=3594.29\\,\\mathrm{W}$.",
          "formulaSources": [
            {
              "label": "MS3103_PindahPanasMassa-15-2024.pdf",
              "url": "https://drive.google.com/file/d/1cHx4c4Ti8ahE2w0trnNAy92Cf8durxJj/view",
              "pages": [
                19
              ],
              "note": "Perhitungan memakai persamaan pelat sejajar pada slide 38; semua angka hasil merupakan hitungan latihan baru."
            }
          ]
        },
        {
          "title": "Periksa arah dan batas benda hitam",
          "content": "$T_1>T_2$ memberi $q>0$ pada arah 1 ke 2. Hasil $3.59\\,\\mathrm{kW}$ lebih kecil dari batas kedua permukaan hitam, $6.89\\,\\mathrm{kW}$, karena pantulan menambah tahanan.",
          "formulaSources": [
            {
              "label": "MS3103_PindahPanasMassa-15-2024.pdf",
              "url": "https://drive.google.com/file/d/1cHx4c4Ti8ahE2w0trnNAy92Cf8durxJj/view",
              "pages": [
                13,
                18,
                19
              ],
              "note": "Arah mengikuti beda emisi benda hitam; perbandingan batas memakai jaringan benda hitam dan abu-abu."
            }
          ]
        }
      ],
      "conclusion": "Laju panas neto adalah $3.59\\,\\mathrm{kW}$ dari pelat 1 ke pelat 2 pada luas acuan.",
      "takeaway": "Dua permukaan abu-abu memerlukan kedua emisivitas; satu faktor emisivitas saja umumnya tidak cukup.",
      "topic": "Pertukaran radiasi",
      "sources": [
        {
          "label": "MS3103_PindahPanasMassa-15-2024.pdf",
          "url": "https://drive.google.com/file/d/1cHx4c4Ti8ahE2w0trnNAy92Cf8durxJj/view",
          "pages": [
            18,
            19
          ],
          "note": "Tahanan permukaan, tahanan ruang, dan kasus pelat sejajar tertulis pada slide 35-38; bentuk akhir diturunkan untuk luas yang sama dan F=1."
        },
        {
          "label": "MS3103_PindahPanasMassa-15-2024.pdf",
          "url": "https://drive.google.com/file/d/1cHx4c4Ti8ahE2w0trnNAy92Cf8durxJj/view",
          "pages": [
            19
          ],
          "note": "Perhitungan memakai persamaan pelat sejajar pada slide 38; semua angka hasil merupakan hitungan latihan baru."
        },
        {
          "label": "MS3103_PindahPanasMassa-15-2024.pdf",
          "url": "https://drive.google.com/file/d/1cHx4c4Ti8ahE2w0trnNAy92Cf8durxJj/view",
          "pages": [
            13,
            18,
            19
          ],
          "note": "Arah mengikuti beda emisi benda hitam; perbandingan batas memakai jaringan benda hitam dan abu-abu."
        },
        {
          "label": "UP1_Perpan_PG_2024.pdf",
          "url": "https://drive.google.com/file/d/1aber6SW5ThoW0OEh6Gfs5hYekLHMohFt/view",
          "pages": [
            4
          ],
          "note": "Acuan pola saja: UP-1 2024 soal 14, menggabungkan tahanan seri dan menghitung laju panas. Soal latihan ini baru, bukan soal atau kunci UAS resmi."
        }
      ]
    },
    "en": {
      "title": "Radiative heat rate between gray plates",
      "prompt": "Two opaque, diffuse, gray plates face each other. Use the very-large-plate model with $F_{12}=1$ and reference area $A=1.0\\,\\mathrm{m^2}$. The data are $T_1=600\\,\\mathrm{K}$, $T_2=300\\,\\mathrm{K}$, $\\varepsilon_1=0.80$, and $\\varepsilon_2=0.60$. The medium does not participate in radiation. With $\\sigma=5.67\\times10^{-8}\\,\\mathrm{W/(m^2K^4)}$, what is the net heat rate from 1 to 2 over the reference area?",
      "options": [
        {
          "label": "$6.89\\,\\mathrm{kW}$",
          "feedback": "This power is $A\\sigma(T_1^4-T_2^4)=6889.05\\,\\mathrm W$, the result for two black surfaces. Both given emissivities are below one, so reflection lowers net transfer."
        },
        {
          "label": "$2.36\\,\\mathrm{kW}$",
          "feedback": "Dividing $6889.05$ by $1/0.80+1/0.60$ gives about $2361.96\\,\\mathrm W$. The correct denominator subtracts one to avoid overcounting space resistance."
        },
        {
          "label": "$5.51\\,\\mathrm{kW}$",
          "feedback": "$0.80(6889.05)=5511.24\\,\\mathrm W$ includes only plate 1 emissivity. Plate 2 also reflects radiation because $\\varepsilon_2=0.60$."
        },
        {
          "label": "$3.59\\,\\mathrm{kW}$",
          "feedback": "Two surface resistances and one space resistance give denominator $1/0.80+1/0.60-1=1.9167$. The result $3594.29\\,\\mathrm W$ flows from hot to cold and stays below the black-surface limit."
        }
      ],
      "hint": "Add two surface resistances and one space resistance before substituting temperatures.",
      "explanation": "$q=A\\sigma(T_1^4-T_2^4)/(1/\\varepsilon_1+1/\\varepsilon_2-1)=6889.05/1.9167\\approx3594.3\\,\\mathrm{W}$.",
      "known": "Two gray plates exchange radiation at fixed temperatures through a nonparticipating medium.",
      "asked": "Calculate net radiative heat transfer from plate 1 to plate 2 over the reference area.",
      "given": [
        "$T_1=600\\,\\mathrm{K}$ and $T_2=300\\,\\mathrm{K}$; practice data.",
        "$\\varepsilon_1=0.80$, $\\varepsilon_2=0.60$, $F_{12}=1$; practice model.",
        "$A=1.0\\,\\mathrm{m^2}$ is a reference area on very large plates, not a finite plate edge size.",
        "$\\sigma=5.67\\times10^{-8}\\,\\mathrm{W/(m^2K^4)}$; the supplied constant."
      ],
      "assumptions": [
        "Both plates are isothermal, opaque, diffuse, and gray.",
        "Edge effects are neglected; all radiation leaving one face reaches the other.",
        "Only radiative exchange is calculated; temperatures use kelvin."
      ],
      "diagramCaption": "Two plates face each other with positive heat transfer from 1 to 2. $A$ marks the reference area used to convert uniform flux to heat rate.",
      "steps": [
        {
          "title": "Form the series resistance",
          "content": "Add two surface resistances and one space resistance: $$R=\\frac{1-\\varepsilon_1}{A\\varepsilon_1}+\\frac{1}{AF_{12}}+\\frac{1-\\varepsilon_2}{A\\varepsilon_2}=\\frac{1}{A}\\left(\\frac1{\\varepsilon_1}+\\frac1{\\varepsilon_2}-1\\right).$$ The potential is $E_b=\\sigma T^4$, so this resistance has units $\\mathrm{m^{-2}}$.",
          "formulaSources": [
            {
              "label": "MS3103_PindahPanasMassa-15-2024.pdf",
              "url": "https://drive.google.com/file/d/1cHx4c4Ti8ahE2w0trnNAy92Cf8durxJj/view",
              "pages": [
                18,
                19
              ],
              "note": "Surface resistance, space resistance, and parallel plates appear on slides 35-38; the final form is derived for equal areas and F=1."
            }
          ]
        },
        {
          "title": "Substitute temperature and property data",
          "content": "The dimensionless denominator is $D=1/0.80+1/0.60-1=1.9166667$. The numerator is $$A\\sigma(T_1^4-T_2^4)=(1.0)(5.67\\times10^{-8})(600^4-300^4)=6889.05\\,\\mathrm{W}.$$ Thus $q=6889.05/1.9166667=3594.29\\,\\mathrm{W}$.",
          "formulaSources": [
            {
              "label": "MS3103_PindahPanasMassa-15-2024.pdf",
              "url": "https://drive.google.com/file/d/1cHx4c4Ti8ahE2w0trnNAy92Cf8durxJj/view",
              "pages": [
                19
              ],
              "note": "The calculation uses the parallel-plate relation on slide 38; all numerical results are new practice calculations."
            }
          ]
        },
        {
          "title": "Check direction and the blackbody limit",
          "content": "$T_1>T_2$ gives $q>0$ from 1 to 2. The result, $3.59\\,\\mathrm{kW}$, is below the two-blackbody limit of $6.89\\,\\mathrm{kW}$ because reflection adds resistance.",
          "formulaSources": [
            {
              "label": "MS3103_PindahPanasMassa-15-2024.pdf",
              "url": "https://drive.google.com/file/d/1cHx4c4Ti8ahE2w0trnNAy92Cf8durxJj/view",
              "pages": [
                13,
                18,
                19
              ],
              "note": "The direction follows the blackbody-emission difference; the limit comparison uses black and gray networks."
            }
          ]
        }
      ],
      "conclusion": "The net heat rate is $3.59\\,\\mathrm{kW}$ from plate 1 to plate 2 over the reference area.",
      "takeaway": "Two gray surfaces require both emissivities; a single emissivity multiplier is generally insufficient.",
      "topic": "Radiation exchange",
      "sources": [
        {
          "label": "MS3103_PindahPanasMassa-15-2024.pdf",
          "url": "https://drive.google.com/file/d/1cHx4c4Ti8ahE2w0trnNAy92Cf8durxJj/view",
          "pages": [
            18,
            19
          ],
          "note": "Surface resistance, space resistance, and parallel plates appear on slides 35-38; the final form is derived for equal areas and F=1."
        },
        {
          "label": "MS3103_PindahPanasMassa-15-2024.pdf",
          "url": "https://drive.google.com/file/d/1cHx4c4Ti8ahE2w0trnNAy92Cf8durxJj/view",
          "pages": [
            19
          ],
          "note": "The calculation uses the parallel-plate relation on slide 38; all numerical results are new practice calculations."
        },
        {
          "label": "MS3103_PindahPanasMassa-15-2024.pdf",
          "url": "https://drive.google.com/file/d/1cHx4c4Ti8ahE2w0trnNAy92Cf8durxJj/view",
          "pages": [
            13,
            18,
            19
          ],
          "note": "The direction follows the blackbody-emission difference; the limit comparison uses black and gray networks."
        },
        {
          "label": "UP1_Perpan_PG_2024.pdf",
          "url": "https://drive.google.com/file/d/1aber6SW5ThoW0OEh6Gfs5hYekLHMohFt/view",
          "pages": [
            4
          ],
          "note": "Pattern reference only: UP-1 2024 question 14, combining series resistances and calculating heat rate. The question is a new practice item, not an official UAS question or key."
        }
      ]
    },
    "diagramData": {
      "T1": 600,
      "T2": 300,
      "epsilon1": 0.8,
      "epsilon2": 0.6,
      "A": 1
    }
  }
];
